import{a as zl,b as _r,d as vr,e as kl,g as Vl}from"./chunk-VR4H7XXA.js";var lf=0,Ah=1,hf=2;var Eh=1,uf=2,bi=3,es=0,Dn=1,Qn=2,ss=0,Ws=1,Ch=2,Rh=3,Ih=4,ff=5,ws=100,df=101,pf=102,mf=103,gf=104,xf=200,yf=201,_f=202,vf=203,Ja=204,Qa=205,Mf=206,bf=207,Sf=208,wf=209,Tf=210,Af=211,Ef=212,Cf=213,Rf=214,bc=0,Sc=1,wc=2,Xs=3,Tc=4,Ac=5,Ec=6,Cc=7,Rc=0,If=1,Pf=2,rs=0,Df=1,Lf=2,Uf=3,Ic=4,Nf=5,Ff=6,Bf=7;var Ph=300,ir=301,sr=302,Pc=303,Dc=304,$o=306,Ts=1e3,Ss=1001,Ka=1002,Zn=1003,Of=1004;var ta=1005;var cn=1006,Lc=1007;var Fn=1008;var Pi=1009,Dh=1010,Lh=1011,Yr=1012,Uc=1013,Ds=1014,Di=1015,qr=1016,Nc=1017,Fc=1018,Zr=1020,Uh=35902,Nh=35899,Fh=1021,Bh=1022,Kn=1023,Fr=1026,Jr=1027,Bc=1028,Oc=1029,Oh=1030,zc=1031;var kc=1033,ea=33776,na=33777,ia=33778,sa=33779,Vc=35840,Gc=35841,Hc=35842,Wc=35843,Xc=36196,Yc=37492,qc=37496,Zc=37808,Jc=37809,Qc=37810,Kc=37811,jc=37812,$c=37813,tl=37814,el=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,al=37821,cl=36492,ll=36494,hl=36495,ul=36283,fl=36284,dl=36285,pl=36286;var Eo=2300,ja=2301,Za=2302,ph=2400,mh=2401,gh=2402;var zf=3200,kf=3201;var ml=0,Vf=1,os="",Fe="srgb",Ys="srgb-linear",Co="linear",Xe="srgb";var Hs=7680;var xh=519,Gf=512,Hf=513,Wf=514,zh=515,Xf=516,Yf=517,qf=518,Zf=519,yh=35044,gl=35048;var kh="300 es",Ei=2e3,Ro=2001;var ns=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lu=1234567,So=Math.PI/180,Br=180/Math.PI;function rr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function Vh(i,t){return(i%t+t)%t}function Zp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Jp(i,t,e){return i!==t?(e-i)/(t-i):0}function wo(i,t,e){return(1-e)*i+e*t}function Qp(i,t,e,n){return wo(i,t,1-Math.exp(-e*n))}function Kp(i,t=1){return t-Math.abs(Vh(i,t*2)-t)}function jp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function $p(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function t0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function e0(i,t){return i+Math.random()*(t-i)}function n0(i){return i*(.5-Math.random())}function i0(i){i!==void 0&&(Lu=i);let t=Lu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function s0(i){return i*So}function r0(i){return i*Br}function o0(i){return(i&i-1)===0&&i!==0}function a0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function c0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function l0(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),u=a((t+n)/2),h=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*u,c*h,c*f,o*l);break;case"YZY":i.set(c*f,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*f,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*d,o*l);break;case"YXY":i.set(c*d,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*d,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ur(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function zn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var te={DEG2RAD:So,RAD2DEG:Br,generateUUID:rr,clamp:ve,euclideanModulo:Vh,mapLinear:Zp,inverseLerp:Jp,lerp:wo,damp:Qp,pingpong:Kp,smoothstep:jp,smootherstep:$p,randInt:t0,randFloat:e0,randFloatSpread:n0,seededRandom:i0,degToRad:s0,radToDeg:r0,isPowerOfTwo:o0,ceilPowerOfTwo:a0,floorPowerOfTwo:c0,setQuaternionFromProperEuler:l0,normalize:zn,denormalize:Ur},kt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(h!==x||c!==f||l!==d||u!==g){let m=1-o,p=c*f+l*d+u*g+h*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let T=Math.sqrt(y),M=Math.atan2(T,p*v);m=Math.sin(m*M)/T,o=Math.sin(o*M)/T}let _=o*v;if(c=c*m+f*_,l=l*m+d*_,u=u*m+g*_,h=h*m+x*_,m===1-o){let T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+u*h+c*d-l*f,t[e+1]=c*g+u*f+l*h-o*d,t[e+2]=l*g+u*d+o*f-c*h,t[e+3]=u*g-o*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gl.copy(this).projectOnVector(t),this.sub(Gl)}reflect(t){return this.sub(Gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gl=new L,Uu=new en,xe=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],y=s[4],_=s[7],T=s[2],M=s[5],C=s[8];return r[0]=a*x+o*v+c*T,r[3]=a*m+o*y+c*M,r[6]=a*p+o*_+c*C,r[1]=l*x+u*v+h*T,r[4]=l*m+u*y+h*M,r[7]=l*p+u*_+h*C,r[2]=f*x+d*v+g*T,r[5]=f*m+d*y+g*M,r[8]=f*p+d*_+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=u*a-o*l,f=o*c-u*r,d=l*r-a*c,g=e*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(s*l-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Hl.makeScale(t,e)),this}rotate(t){return this.premultiply(Hl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Hl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hl=new xe;function Gh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jf(){let i=Io("canvas");return i.style.display="block",i}var Nu={};function Or(i){i in Nu||(Nu[i]=!0,console.warn(i))}function Qf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Fu=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bu=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function h0(){let i={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Xe&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Xe&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?Co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Or("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Or("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ys]:{primaries:t,whitePoint:n,transfer:Co,toXYZ:Fu,fromXYZ:Bu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:Xe,toXYZ:Fu,fromXYZ:Bu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),i}var Ne=h0();function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mr,$a=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Mr===void 0&&(Mr=Io("canvas")),Mr.width=t.width,Mr.height=t.height;let s=Mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Mr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Io("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ts(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ts(e[n]/255)*255):e[n]=ts(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},u0=0,zr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=rr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wl(s[a].image)):r.push(Wl(s[a]))}else r=Wl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var f0=0,Xl=new L,Vn=class i extends ns{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ss,s=Ss,r=cn,a=Fn,o=Kn,c=Pi,l=i.DEFAULT_ANISOTROPY,u=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=rr(),this.name="",this.source=new zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xl).x}get height(){return this.source.getSize(Xl).y}get depth(){return this.source.getSize(Xl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ts:t.x=t.x-Math.floor(t.x);break;case Ss:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ts:t.y=t.y-Math.floor(t.y);break;case Ss:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Ph;Vn.DEFAULT_ANISOTROPY=1;var We=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,_=(d+1)/2,T=(p+1)/2,M=(u+f)/4,C=(h+x)/4,R=(g+m)/4;return y>_&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=C/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=R/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=C/r,s=R/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tc=class extends ns{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Vn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zi=class extends tc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Po=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ec=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wi):wi.fromBufferAttribute(r,a),wi.applyMatrix4(t.matrixWorld),this.expandByPoint(wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Aa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Aa.copy(n.boundingBox)),Aa.applyMatrix4(t.matrixWorld),this.union(Aa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wi),wi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mo),Ea.subVectors(this.max,mo),br.subVectors(t.a,mo),Sr.subVectors(t.b,mo),wr.subVectors(t.c,mo),gs.subVectors(Sr,br),xs.subVectors(wr,Sr),zs.subVectors(br,wr);let e=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-zs.z,zs.y,gs.z,0,-gs.x,xs.z,0,-xs.x,zs.z,0,-zs.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-zs.y,zs.x,0];return!Yl(e,br,Sr,wr,Ea)||(e=[1,0,0,0,1,0,0,0,1],!Yl(e,br,Sr,wr,Ea))?!1:(Ca.crossVectors(gs,xs),e=[Ca.x,Ca.y,Ca.z],Yl(e,br,Sr,wr,Ea))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ji=[new L,new L,new L,new L,new L,new L,new L,new L],wi=new L,Aa=new pn,br=new L,Sr=new L,wr=new L,gs=new L,xs=new L,zs=new L,mo=new L,Ea=new L,Ca=new L,ks=new L;function Yl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ks.fromArray(i,r);let o=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),c=t.dot(ks),l=e.dot(ks),u=n.dot(ks);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var d0=new pn,go=new L,ql=new L,As=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):d0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;go.subVectors(t,this.center);let e=go.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(go,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ql.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(go.copy(t.center).add(ql)),this.expandByPoint(go.copy(t.center).sub(ql))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qi=new L,Zl=new L,Ra=new L,ys=new L,Jl=new L,Ia=new L,Ql=new L,Ci=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zl.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),ys.copy(this.origin).sub(Zl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ra),o=ys.dot(this.direction),c=-ys.dot(Ra),l=ys.lengthSq(),u=Math.abs(1-a*a),h,f,d,g;if(u>0)if(h=a*c-o,f=a*o-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Zl).addScaledVector(Ra,f),d}intersectSphere(t,e){Qi.subVectors(t.center,this.origin);let n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,n,s,r){Jl.subVectors(e,t),Ia.subVectors(n,t),Ql.crossVectors(Jl,Ia);let a=this.direction.dot(Ql),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ys.subVectors(this.origin,t);let c=o*this.direction.dot(Ia.crossVectors(ys,Ia));if(c<0)return null;let l=o*this.direction.dot(Jl.cross(ys));if(l<0||c+l>a)return null;let u=-o*ys.dot(Ql);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class i{constructor(t,e,n,s,r,a,o,c,l,u,h,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,u,h,f,d,g,x,m)}set(t,e,n,s,r,a,o,c,l,u,h,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Tr.setFromMatrixColumn(t,0).length(),r=1/Tr.setFromMatrixColumn(t,1).length(),a=1/Tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*u,d=a*h,g=o*u,x=o*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*u,d=c*h,g=l*u,x=l*h;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*u,d=c*h,g=l*u,x=l*h;e[0]=f-x*o,e[4]=-a*h,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*u,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*u,d=a*h,g=o*u,x=o*h;e[0]=c*u,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*h,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,g=o*c,x=o*l;e[0]=c*u,e[4]=x-f*h,e[8]=g*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=d*h+g,e[10]=f-x*h}else if(t.order==="XZY"){let f=a*c,d=a*l,g=o*c,x=o*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+x,e[5]=a*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=o*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(p0,t,m0)}lookAt(t,e,n){let s=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),_s.crossVectors(n,ri),_s.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),_s.crossVectors(n,ri)),_s.normalize(),Pa.crossVectors(ri,_s),s[0]=_s.x,s[4]=Pa.x,s[8]=ri.x,s[1]=_s.y,s[5]=Pa.y,s[9]=ri.y,s[2]=_s.z,s[6]=Pa.z,s[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],y=n[7],_=n[11],T=n[15],M=s[0],C=s[4],R=s[8],S=s[12],w=s[1],I=s[5],N=s[9],D=s[13],H=s[2],B=s[6],G=s[10],J=s[14],W=s[3],it=s[7],at=s[11],ft=s[15];return r[0]=a*M+o*w+c*H+l*W,r[4]=a*C+o*I+c*B+l*it,r[8]=a*R+o*N+c*G+l*at,r[12]=a*S+o*D+c*J+l*ft,r[1]=u*M+h*w+f*H+d*W,r[5]=u*C+h*I+f*B+d*it,r[9]=u*R+h*N+f*G+d*at,r[13]=u*S+h*D+f*J+d*ft,r[2]=g*M+x*w+m*H+p*W,r[6]=g*C+x*I+m*B+p*it,r[10]=g*R+x*N+m*G+p*at,r[14]=g*S+x*D+m*J+p*ft,r[3]=v*M+y*w+_*H+T*W,r[7]=v*C+y*I+_*B+T*it,r[11]=v*R+y*N+_*G+T*at,r[15]=v*S+y*D+_*J+T*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*h-s*l*h-r*o*f+n*l*f+s*o*d-n*c*d)+x*(+e*c*d-e*l*f+r*a*f-s*a*d+s*l*u-r*c*u)+m*(+e*l*h-e*o*d-r*a*h+n*a*d+r*o*u-n*l*u)+p*(-s*o*u-e*c*h+e*o*f+s*a*h-n*a*f+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=h*m*l-x*f*l+x*c*d-o*m*d-h*c*p+o*f*p,y=g*f*l-u*m*l-g*c*d+a*m*d+u*c*p-a*f*p,_=u*x*l-g*h*l+g*o*d-a*x*d-u*o*p+a*h*p,T=g*h*c-u*x*c-g*o*f+a*x*f+u*o*m-a*h*m,M=e*v+n*y+s*_+r*T;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/M;return t[0]=v*C,t[1]=(x*f*r-h*m*r-x*s*d+n*m*d+h*s*p-n*f*p)*C,t[2]=(o*m*r-x*c*r+x*s*l-n*m*l-o*s*p+n*c*p)*C,t[3]=(h*c*r-o*f*r-h*s*l+n*f*l+o*s*d-n*c*d)*C,t[4]=y*C,t[5]=(u*m*r-g*f*r+g*s*d-e*m*d-u*s*p+e*f*p)*C,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*p-e*c*p)*C,t[7]=(a*f*r-u*c*r+u*s*l-e*f*l-a*s*d+e*c*d)*C,t[8]=_*C,t[9]=(g*h*r-u*x*r-g*n*d+e*x*d+u*n*p-e*h*p)*C,t[10]=(a*x*r-g*o*r+g*n*l-e*x*l-a*n*p+e*o*p)*C,t[11]=(u*o*r-a*h*r-u*n*l+e*h*l+a*n*d-e*o*d)*C,t[12]=T*C,t[13]=(u*x*s-g*h*s+g*n*f-e*x*f-u*n*m+e*h*m)*C,t[14]=(g*o*s-a*x*s-g*n*c+e*x*c+a*n*m-e*o*m)*C,t[15]=(a*h*s-u*o*s+u*n*c-e*h*c-a*n*f+e*o*f)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,h=o+o,f=r*l,d=r*u,g=r*h,x=a*u,m=a*h,p=o*h,v=c*l,y=c*u,_=c*h,T=n.x,M=n.y,C=n.z;return s[0]=(1-(x+p))*T,s[1]=(d+_)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(f+p))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(g+y)*C,s[9]=(m-v)*C,s[10]=(1-(f+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Tr.set(s[0],s[1],s[2]).length(),a=Tr.set(s[4],s[5],s[6]).length(),o=Tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ti.copy(this);let l=1/r,u=1/a,h=1/o;return Ti.elements[0]*=l,Ti.elements[1]*=l,Ti.elements[2]*=l,Ti.elements[4]*=u,Ti.elements[5]*=u,Ti.elements[6]*=u,Ti.elements[8]*=h,Ti.elements[9]*=h,Ti.elements[10]*=h,e.setFromRotationMatrix(Ti),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ei,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===Ei)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ro)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ei,c=!1){let l=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===Ei)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ro)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Tr=new L,Ti=new ge,p0=new L(0,0,0),m0=new L(1,1,1),_s=new L,Pa=new L,ri=new L,Ou=new ge,zu=new en,_n=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zu.setFromEuler(this),this.setFromQuaternion(zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},g0=0,ku=new L,Ar=new en,Ki=new ge,Da=new L,xo=new L,x0=new L,y0=new en,Vu=new L(1,0,0),Gu=new L(0,1,0),Hu=new L(0,0,1),Wu={type:"added"},_0={type:"removed"},Er={type:"childadded",child:null},Kl={type:"childremoved",child:null},Pn=class i extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new _n,n=new en,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new xe}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ar.setFromAxisAngle(t,e),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(t,e){return Ar.setFromAxisAngle(t,e),this.quaternion.premultiply(Ar),this}rotateX(t){return this.rotateOnAxis(Vu,t)}rotateY(t){return this.rotateOnAxis(Gu,t)}rotateZ(t){return this.rotateOnAxis(Hu,t)}translateOnAxis(t,e){return ku.copy(t).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vu,t)}translateY(t){return this.translateOnAxis(Gu,t)}translateZ(t){return this.translateOnAxis(Hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Da.copy(t):Da.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(xo,Da,this.up):Ki.lookAt(Da,xo,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),Ar.setFromRotationMatrix(Ki),this.quaternion.premultiply(Ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wu),Er.child=t,this.dispatchEvent(Er),Er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_0),Kl.child=t,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wu),Er.child=t,this.dispatchEvent(Er),Er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,t,x0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,y0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Pn.DEFAULT_UP=new L(0,1,0);Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ai=new L,ji=new L,jl=new L,$i=new L,Cr=new L,Rr=new L,Xu=new L,$l=new L,th=new L,eh=new L,nh=new We,ih=new We,sh=new We,bs=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ai.subVectors(t,e),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ai.subVectors(s,e),ji.subVectors(n,e),jl.subVectors(t,e);let a=Ai.dot(Ai),o=Ai.dot(ji),c=Ai.dot(jl),l=ji.dot(ji),u=ji.dot(jl),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-o*u)*f,g=(a*u-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,$i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,$i.x),c.addScaledVector(a,$i.y),c.addScaledVector(o,$i.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return nh.setScalar(0),ih.setScalar(0),sh.setScalar(0),nh.fromBufferAttribute(t,e),ih.fromBufferAttribute(t,n),sh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(nh,r.x),a.addScaledVector(ih,r.y),a.addScaledVector(sh,r.z),a}static isFrontFacing(t,e,n,s){return Ai.subVectors(n,e),ji.subVectors(t,e),Ai.cross(ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),Ai.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Cr.subVectors(s,n),Rr.subVectors(r,n),$l.subVectors(t,n);let c=Cr.dot($l),l=Rr.dot($l);if(c<=0&&l<=0)return e.copy(n);th.subVectors(t,s);let u=Cr.dot(th),h=Rr.dot(th);if(u>=0&&h<=u)return e.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(Cr,a);eh.subVectors(t,r);let d=Cr.dot(eh),g=Rr.dot(eh);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Rr,o);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Xu.subVectors(r,s),o=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector(Xu,o);let p=1/(m+x+f);return a=x*p,o=f*p,e.copy(n).addScaledVector(Cr,a).addScaledVector(Rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},La={h:0,s:0,l:0};function rh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ue=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ne.workingColorSpace){if(t=Vh(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=rh(a,r,t+1/3),this.g=rh(a,r,t),this.b=rh(a,r,t-1/3)}return Ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=Kf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return Ne.workingToColorSpace(Nn.copy(this),t),Math.round(ve(Nn.r*255,0,255))*65536+Math.round(ve(Nn.g*255,0,255))*256+Math.round(ve(Nn.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(Nn.copy(this),e);let n=Nn.r,s=Nn.g,r=Nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=Fe){Ne.workingToColorSpace(Nn.copy(this),t);let e=Nn.r,n=Nn.g,s=Nn.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vs),this.setHSL(vs.h+t,vs.s+e,vs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vs),t.getHSL(La);let n=wo(vs.h,La.h,e),s=wo(vs.s,La.s,e),r=wo(vs.l,La.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new ue;ue.NAMES=Kf;var v0=0,is=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=Ws,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ja,this.blendDst=Qa,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(n.blending=this.blending),this.side!==es&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ja&&(n.blendSrc=this.blendSrc),this.blendDst!==Qa&&(n.blendDst=this.blendDst),this.blendEquation!==ws&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Mi=class extends is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var dn=new L,Ua=new kt,M0=0,wn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:M0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yh,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ua.fromBufferAttribute(this,e),Ua.applyMatrix3(t),this.setXY(e,Ua.x,Ua.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ur(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=zn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ur(e,this.array)),e}setX(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ur(e,this.array)),e}setY(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ur(e,this.array)),e}setZ(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ur(e,this.array)),e}setW(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),n=zn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),n=zn(n,this.array),s=zn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),n=zn(n,this.array),s=zn(s,this.array),r=zn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yh&&(t.usage=this.usage),t}};var Do=class extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lo=class extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},b0=0,vi=new ge,oh=new Pn,Ir=new L,oi=new pn,yo=new pn,Sn=new L,Ke=class i extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gh(t)?Lo:Do)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,n){return vi.makeTranslation(t,e,n),this.applyMatrix4(vi),this}scale(t,e,n){return vi.makeScale(t,e,n),this.applyMatrix4(vi),this}lookAt(t){return oh.lookAt(t),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new As);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];yo.setFromBufferAttribute(o),this.morphTargetsRelative?(Sn.addVectors(oi.min,yo.min),oi.expandByPoint(Sn),Sn.addVectors(oi.max,yo.max),oi.expandByPoint(Sn)):(oi.expandByPoint(yo.min),oi.expandByPoint(yo.max))}oi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Sn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Sn.fromBufferAttribute(o,l),c&&(Ir.fromBufferAttribute(t,l),Sn.add(Ir)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new L,c[R]=new L;let l=new L,u=new L,h=new L,f=new kt,d=new kt,g=new kt,x=new L,m=new L;function p(R,S,w){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,w),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,w),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(I),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(I),o[R].add(x),o[S].add(x),o[w].add(x),c[R].add(m),c[S].add(m),c[w].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,S=v.length;R<S;++R){let w=v[R],I=w.start,N=w.count;for(let D=I,H=I+N;D<H;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new L,_=new L,T=new L,M=new L;function C(R){T.fromBufferAttribute(s,R),M.copy(T);let S=o[R];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),_.crossVectors(M,S);let I=_.dot(c[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,I)}for(let R=0,S=v.length;R<S;++R){let w=v[R],I=w.start,N=w.count;for(let D=I,H=I+N;D<H;D+=3)C(t.getX(D+0)),C(t.getX(D+1)),C(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,u=new L,h=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new wn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yu=new ge,Vs=new Ci,Na=new As,qu=new L,Fa=new L,Ba=new L,Oa=new L,ah=new L,za=new L,Zu=new L,ka=new L,Re=class extends Pn{constructor(t=new Ke,e=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){za.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(ah.fromBufferAttribute(h,t),a?za.addScaledVector(ah,u):za.addScaledVector(ah.sub(e),u))}e.add(za)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(r),Vs.copy(t.ray).recast(t.near),!(Na.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(Na,qu)===null||Vs.origin.distanceToSquared(qu)>(t.far-t.near)**2))&&(Yu.copy(r).invert(),Vs.copy(t.ray).applyMatrix4(Yu),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,T=y;_<T;_+=3){let M=o.getX(_),C=o.getX(_+1),R=o.getX(_+2);s=Va(this,p,t,n,l,u,h,M,C,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=Va(this,a,t,n,l,u,h,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,T=y;_<T;_+=3){let M=_,C=_+1,R=_+2;s=Va(this,p,t,n,l,u,h,M,C,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,y=m+1,_=m+2;s=Va(this,a,t,n,l,u,h,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function S0(i,t,e,n,s,r,a,o){let c;if(t.side===Dn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===es,o),c===null)return null;ka.copy(o),ka.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ka);return l<e.near||l>e.far?null:{distance:l,point:ka.clone(),object:i}}function Va(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Fa),i.getVertexPosition(c,Ba),i.getVertexPosition(l,Oa);let u=S0(i,t,e,n,Fa,Ba,Oa,Zu);if(u){let h=new L;bs.getBarycoord(Zu,Fa,Ba,Oa,h),s&&(u.uv=bs.getInterpolatedAttribute(s,o,c,l,h,new kt)),r&&(u.uv1=bs.getInterpolatedAttribute(r,o,c,l,h,new kt)),a&&(u.normal=bs.getInterpolatedAttribute(a,o,c,l,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new L,materialIndex:0};bs.getNormal(Fa,Ba,Oa,f.normal),u.face=f,u.barycoord=h}return u}var Jn=class i extends Ke{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(h,2));function g(x,m,p,v,y,_,T,M,C,R,S){let w=_/C,I=T/R,N=_/2,D=T/2,H=M/2,B=C+1,G=R+1,J=0,W=0,it=new L;for(let at=0;at<G;at++){let ft=at*I-D;for(let Ot=0;Ot<B;Ot++){let Nt=Ot*w-N;it[x]=Nt*v,it[m]=ft*y,it[p]=H,l.push(it.x,it.y,it.z),it[x]=0,it[m]=0,it[p]=M>0?1:-1,u.push(it.x,it.y,it.z),h.push(Ot/C),h.push(1-at/R),J+=1}}for(let at=0;at<R;at++)for(let ft=0;ft<C;ft++){let Ot=f+ft+B*at,Nt=f+ft+B*(at+1),zt=f+(ft+1)+B*(at+1),Ct=f+(ft+1)+B*at;c.push(Ot,Nt,Ct),c.push(Nt,zt,Ct),W+=6}o.addGroup(d,W,S),d+=W,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function or(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Bn(i){let t={};for(let e=0;e<i.length;e++){let n=or(i[e]);for(let s in n)t[s]=n[s]}return t}function w0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}var jf={clone:or,merge:Bn},T0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ri=class extends is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T0,this.fragmentShader=A0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=or(t.uniforms),this.uniformsGroups=w0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Uo=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ms=new L,Ju=new kt,Qu=new kt,kn=class extends Uo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Br*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z)}getViewSize(t,e){return this.getViewBounds(t,Ju,Qu),e.subVectors(Qu,Ju)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(So*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Pr=-90,Dr=1,nc=class extends Pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(Pr,Dr,t,e);s.layers=this.layers,this.add(s);let r=new kn(Pr,Dr,t,e);r.layers=this.layers,this.add(r);let a=new kn(Pr,Dr,t,e);a.layers=this.layers,this.add(a);let o=new kn(Pr,Dr,t,e);o.layers=this.layers,this.add(o);let c=new kn(Pr,Dr,t,e);c.layers=this.layers,this.add(c);let l=new kn(Pr,Dr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},No=class extends Vn{constructor(t=[],e=ir,n,s,r,a,o,c,l,u){super(t,e,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ic=class extends zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new No(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jn(5,5,5),r=new Ri({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:ss});r.uniforms.tEquirect.value=e;let a=new Re(s,r),o=e.minFilter;return e.minFilter===Fn&&(e.minFilter=cn),new nc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ae=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},E0={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(E0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var qs=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Gn=class extends Vn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Zn,u=Zn,h,f){super(null,a,o,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gr=class extends wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Lr=new ge,Ku=new ge,Ga=[],ju=new pn,C0=new ge,_o=new Re,vo=new As,Fo=class extends Re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,C0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lr),ju.copy(t.boundingBox).applyMatrix4(Lr),this.boundingBox.union(ju)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new As),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lr),vo.copy(t.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(vo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vo.copy(this.boundingSphere),vo.applyMatrix4(n),t.ray.intersectsSphere(vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lr),Ku.multiplyMatrices(n,Lr),_o.matrixWorld=Ku,_o.raycast(t,Ga);for(let a=0,o=Ga.length;a<o;a++){let c=Ga[a];c.instanceId=r,c.object=this,e.push(c)}Ga.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gn(new Float32Array(s*this.count),s,this.count,Bc,Di));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ch=new L,R0=new L,I0=new xe,ai=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ch.subVectors(n,e).cross(R0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ch),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||I0.getNormalMatrix(t),s=this.coplanarPoint(ch).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gs=new As,P0=new kt(.5,.5),Ha=new L,Hr=class{constructor(t=new ai,e=new ai,n=new ai,s=new ai,r=new ai,a=new ai){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ei,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],y=r[13],_=r[14],T=r[15];if(s[0].setComponents(l-a,d-u,p-g,T-v).normalize(),s[1].setComponents(l+a,d+u,p+g,T+v).normalize(),s[2].setComponents(l+o,d+h,p+x,T+y).normalize(),s[3].setComponents(l-o,d-h,p-x,T-y).normalize(),n)s[4].setComponents(c,f,m,_).normalize(),s[5].setComponents(l-c,d-f,p-m,T-_).normalize();else if(s[4].setComponents(l-c,d-f,p-m,T-_).normalize(),e===Ei)s[5].setComponents(l+c,d+f,p+m,T+_).normalize();else if(e===Ro)s[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(t){Gs.center.set(0,0,0);let e=P0.distanceTo(t.center);return Gs.radius=.7071067811865476+e,Gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ha.x=s.normal.x>0?t.max.x:t.min.x,Ha.y=s.normal.y>0?t.max.y:t.min.y,Ha.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var mn=class extends Vn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bo=class extends Vn{constructor(t,e,n=Ds,s,r,a,o=Zn,c=Zn,l,u=Fr,h=1){if(u!==Fr&&u!==Jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Oo=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var zo=class i extends Ke{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new L,u=new kt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=n+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(o,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Es=class i extends Ke{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,x=[],m=n/2,p=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new me(h,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(d,2));function v(){let _=new L,T=new L,M=0,C=(e-t)/n;for(let R=0;R<=r;R++){let S=[],w=R/r,I=w*(e-t)+t;for(let N=0;N<=s;N++){let D=N/s,H=D*c+o,B=Math.sin(H),G=Math.cos(H);T.x=I*B,T.y=-w*n+m,T.z=I*G,h.push(T.x,T.y,T.z),_.set(B,C,G).normalize(),f.push(_.x,_.y,_.z),d.push(D,1-w),S.push(g++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){let w=x[S][R],I=x[S+1][R],N=x[S+1][R+1],D=x[S][R+1];(t>0||S!==0)&&(u.push(w,I,D),M+=3),(e>0||S!==r-1)&&(u.push(I,N,D),M+=3)}l.addGroup(p,M,0),p+=M}function y(_){let T=g,M=new kt,C=new L,R=0,S=_===!0?t:e,w=_===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),g++;let I=g;for(let N=0;N<=s;N++){let H=N/s*c+o,B=Math.cos(H),G=Math.sin(H);C.x=S*G,C.y=m*w,C.z=S*B,h.push(C.x,C.y,C.z),f.push(0,w,0),M.x=B*.5+.5,M.y=G*.5*w+.5,d.push(M.x,M.y),g++}for(let N=0;N<s;N++){let D=T+N,H=I+N;_===!0?u.push(H,H+1,D):u.push(H+1,H,D),R+=3}l.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new kt:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,c=new ge;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ve(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ve(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Wr=class extends ci{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new kt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sc=class extends Wr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Wh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,d=(o-a)/u-(c-a)/(u+h)+(c-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Wa=new L,lh=new Wh,hh=new Wh,uh=new Wh,Cs=class extends ci{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Wa.subVectors(s[0],s[1]).add(s[0]),l=Wa);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Wa.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Wa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),lh.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,x,m),hh.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,x,m),uh.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(lh.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),hh.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),uh.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(lh.calc(c),hh.calc(c),uh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $u(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function D0(i,t){let e=1-i;return e*e*t}function L0(i,t){return 2*(1-i)*i*t}function U0(i,t){return i*i*t}function To(i,t,e,n){return D0(i,t)+L0(i,e)+U0(i,n)}function N0(i,t){let e=1-i;return e*e*e*t}function F0(i,t){let e=1-i;return 3*e*e*i*t}function B0(i,t){return 3*(1-i)*i*i*t}function O0(i,t){return i*i*i*t}function Ao(i,t,e,n,s){return N0(i,t)+F0(i,e)+B0(i,n)+O0(i,s)}var ko=class extends ci{constructor(t=new kt,e=new kt,n=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new kt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ao(t,s.x,r.x,a.x,o.x),Ao(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rc=class extends ci{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ao(t,s.x,r.x,a.x,o.x),Ao(t,s.y,r.y,a.y,o.y),Ao(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vo=class extends ci{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oc=class extends ci{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends ci{constructor(t=new kt,e=new kt,n=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new kt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(To(t,s.x,r.x,a.x),To(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends ci{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(To(t,s.x,r.x,a.x),To(t,s.y,r.y,a.y),To(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set($u(o,c.x,l.x,u.x,h.x),$u(o,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new kt().fromArray(s))}return this}},ac=Object.freeze({__proto__:null,ArcCurve:sc,CatmullRomCurve3:Cs,CubicBezierCurve:ko,CubicBezierCurve3:rc,EllipseCurve:Wr,LineCurve:Vo,LineCurve3:oc,QuadraticBezierCurve:Go,QuadraticBezierCurve3:Ho,SplineCurve:Wo}),cc=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ac[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ac[s.type]().fromJSON(s))}return this}},Xo=class extends cc{constructor(t){super(),this.type="Path",this.currentPoint=new kt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Vo(this.currentPoint.clone(),new kt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Go(this.currentPoint.clone(),new kt(t,e),new kt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ko(this.currentPoint.clone(),new kt(t,e),new kt(n,s),new kt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Wo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Wr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ii=class extends Xo{constructor(t){super(t),this.uuid=rr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Xo().fromJSON(s))}return this}};function z0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=$f(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=W0(i,t,r,e)),i.length>80*e){o=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=e;f<s;f+=e){let d=i[f],g=i[f+1];d<o&&(o=d),g<c&&(c=g),d>u&&(u=d),g>h&&(h=g)}l=Math.max(u-o,h-c),l=l!==0?32767/l:0}return Yo(r,a,e,o,c,l,0),a}function $f(i,t,e,n,s){let r;if(s===em(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=tf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=tf(a/n|0,i[a],i[a+1],r);return r&&Xr(r,r.next)&&(Zo(r),r=r.next),r}function Zs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xr(e,e.next)||an(e.prev,e,e.next)===0)){if(Zo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Yo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&J0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?V0(i,n,s,r):k0(i)){t.push(c.i,i.i,l.i),Zo(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=G0(Zs(i),t),Yo(i,t,e,n,s,r,2)):a===2&&H0(i,t,e,n,s,r):Yo(Zs(i),t,e,n,s,r,1);break}}}function k0(i){let t=i.prev,e=i,n=i.next;if(an(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,u=Math.min(s,r,a),h=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l),g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&bo(s,o,r,c,a,l,g.x,g.y)&&an(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function V0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(an(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,h=r.y,f=a.y,d=Math.min(o,c,l),g=Math.min(u,h,f),x=Math.max(o,c,l),m=Math.max(u,h,f),p=_h(d,g,t,e,n),v=_h(x,m,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&bo(o,u,c,h,l,f,y.x,y.y)&&an(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&bo(o,u,c,h,l,f,_.x,_.y)&&an(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&bo(o,u,c,h,l,f,y.x,y.y)&&an(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&bo(o,u,c,h,l,f,_.x,_.y)&&an(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function G0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Xr(n,s)&&ed(n,e,e.next,s)&&qo(n,s)&&qo(s,n)&&(t.push(n.i,e.i,s.i),Zo(e),Zo(e.next),e=i=s),e=e.next}while(e!==i);return Zs(e)}function H0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&j0(a,o)){let c=nd(a,o);a=Zs(a,a.next),c=Zs(c,c.next),Yo(a,t,e,n,s,r,0),Yo(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function W0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=$f(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(K0(l))}s.sort(X0);for(let r=0;r<s.length;r++)e=Y0(s[r],e);return e}function X0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Y0(i,t){let e=q0(i,t);if(!e)return t;let n=nd(e,i);return Zs(n,n.next),Zs(e,e.next)}function q0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Xr(i,e))return e;do{if(Xr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&td(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);qo(e,i)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&Z0(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function Z0(i,t){return an(i.prev,i,t.prev)<0&&an(t.next,i,i.next)<0}function J0(i,t,e,n){let s=i;do s.z===0&&(s.z=_h(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Q0(s)}function Q0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function _h(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function K0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function td(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function bo(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&td(i,t,e,n,s,r,a,o)}function j0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!$0(i,t)&&(qo(i,t)&&qo(t,i)&&tm(i,t)&&(an(i.prev,i,t.prev)||an(i,t.prev,t))||Xr(i,t)&&an(i.prev,i,i.next)>0&&an(t.prev,t,t.next)>0)}function an(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xr(i,t){return i.x===t.x&&i.y===t.y}function ed(i,t,e,n){let s=Ya(an(i,t,e)),r=Ya(an(i,t,n)),a=Ya(an(e,n,i)),o=Ya(an(e,n,t));return!!(s!==r&&a!==o||s===0&&Xa(i,e,t)||r===0&&Xa(i,n,t)||a===0&&Xa(e,i,n)||o===0&&Xa(e,t,n))}function Xa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ya(i){return i>0?1:i<0?-1:0}function $0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ed(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qo(i,t){return an(i.prev,i,i.next)<0?an(i,t,i.next)>=0&&an(i,i.prev,t)>=0:an(i,t,i.prev)<0||an(i,i.next,t)<0}function tm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function nd(i,t){let e=vh(i.i,i.x,i.y),n=vh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function tf(i,t,e,n){let s=vh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Zo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function em(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Mh=class{static triangulate(t,e,n=2){return z0(t,e,n)}},Oi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ef(t),nf(n,t);let a=t.length;e.forEach(ef);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,nf(n,e[c]);let o=Mh.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function ef(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function nf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Js=class i extends Ke{constructor(t=new Ii([new kt(.5,.5),new kt(-.5,.5),new kt(-.5,-.5),new kt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:nm,y,_=!1,T,M,C,R;p&&(y=p.getSpacedPoints(u),_=!0,f=!1,T=p.computeFrenetFrames(u,!1),M=new L,C=new L,R=new L),f||(m=0,d=0,g=0,x=0);let S=o.extractPoints(l),w=S.shape,I=S.holes;if(!Oi.isClockWise(w)){w=w.reverse();for(let xt=0,gt=I.length;xt<gt;xt++){let ct=I[xt];Oi.isClockWise(ct)&&(I[xt]=ct.reverse())}}function D(xt){let ct=10000000000000001e-36,Q=xt[0];for(let pt=1;pt<=xt.length;pt++){let tt=pt%xt.length,ot=xt[tt],Pt=ot.x-Q.x,It=ot.y-Q.y,A=Pt*Pt+It*It,b=Math.max(Math.abs(ot.x),Math.abs(ot.y),Math.abs(Q.x),Math.abs(Q.y)),V=ct*b*b;if(A<=V){xt.splice(tt,1),pt--;continue}Q=ot}}D(w),I.forEach(D);let H=I.length,B=w;for(let xt=0;xt<H;xt++){let gt=I[xt];w=w.concat(gt)}function G(xt,gt,ct){return gt||console.error("THREE.ExtrudeGeometry: vec does not exist"),xt.clone().addScaledVector(gt,ct)}let J=w.length;function W(xt,gt,ct){let Q,pt,tt,ot=xt.x-gt.x,Pt=xt.y-gt.y,It=ct.x-xt.x,A=ct.y-xt.y,b=ot*ot+Pt*Pt,V=ot*A-Pt*It;if(Math.abs(V)>Number.EPSILON){let P=Math.sqrt(b),X=Math.sqrt(It*It+A*A),z=gt.x-Pt/P,ut=gt.y+ot/P,Y=ct.x-A/X,yt=ct.y+It/X,Tt=((Y-z)*A-(yt-ut)*It)/(ot*A-Pt*It);Q=z+ot*Tt-xt.x,pt=ut+Pt*Tt-xt.y;let st=Q*Q+pt*pt;if(st<=2)return new kt(Q,pt);tt=Math.sqrt(st/2)}else{let P=!1;ot>Number.EPSILON?It>Number.EPSILON&&(P=!0):ot<-Number.EPSILON?It<-Number.EPSILON&&(P=!0):Math.sign(Pt)===Math.sign(A)&&(P=!0),P?(Q=-Pt,pt=ot,tt=Math.sqrt(b)):(Q=ot,pt=Pt,tt=Math.sqrt(b/2))}return new kt(Q/tt,pt/tt)}let it=[];for(let xt=0,gt=B.length,ct=gt-1,Q=xt+1;xt<gt;xt++,ct++,Q++)ct===gt&&(ct=0),Q===gt&&(Q=0),it[xt]=W(B[xt],B[ct],B[Q]);let at=[],ft,Ot=it.concat();for(let xt=0,gt=H;xt<gt;xt++){let ct=I[xt];ft=[];for(let Q=0,pt=ct.length,tt=pt-1,ot=Q+1;Q<pt;Q++,tt++,ot++)tt===pt&&(tt=0),ot===pt&&(ot=0),ft[Q]=W(ct[Q],ct[tt],ct[ot]);at.push(ft),Ot=Ot.concat(ft)}let Nt;if(m===0)Nt=Oi.triangulateShape(B,I);else{let xt=[],gt=[];for(let ct=0;ct<m;ct++){let Q=ct/m,pt=d*Math.cos(Q*Math.PI/2),tt=g*Math.sin(Q*Math.PI/2)+x;for(let ot=0,Pt=B.length;ot<Pt;ot++){let It=G(B[ot],it[ot],tt);Mt(It.x,It.y,-pt),Q===0&&xt.push(It)}for(let ot=0,Pt=H;ot<Pt;ot++){let It=I[ot];ft=at[ot];let A=[];for(let b=0,V=It.length;b<V;b++){let P=G(It[b],ft[b],tt);Mt(P.x,P.y,-pt),Q===0&&A.push(P)}Q===0&&gt.push(A)}}Nt=Oi.triangulateShape(xt,gt)}let zt=Nt.length,Ct=g+x;for(let xt=0;xt<J;xt++){let gt=f?G(w[xt],Ot[xt],Ct):w[xt];_?(C.copy(T.normals[0]).multiplyScalar(gt.x),M.copy(T.binormals[0]).multiplyScalar(gt.y),R.copy(y[0]).add(C).add(M),Mt(R.x,R.y,R.z)):Mt(gt.x,gt.y,0)}for(let xt=1;xt<=u;xt++)for(let gt=0;gt<J;gt++){let ct=f?G(w[gt],Ot[gt],Ct):w[gt];_?(C.copy(T.normals[xt]).multiplyScalar(ct.x),M.copy(T.binormals[xt]).multiplyScalar(ct.y),R.copy(y[xt]).add(C).add(M),Mt(R.x,R.y,R.z)):Mt(ct.x,ct.y,h/u*xt)}for(let xt=m-1;xt>=0;xt--){let gt=xt/m,ct=d*Math.cos(gt*Math.PI/2),Q=g*Math.sin(gt*Math.PI/2)+x;for(let pt=0,tt=B.length;pt<tt;pt++){let ot=G(B[pt],it[pt],Q);Mt(ot.x,ot.y,h+ct)}for(let pt=0,tt=I.length;pt<tt;pt++){let ot=I[pt];ft=at[pt];for(let Pt=0,It=ot.length;Pt<It;Pt++){let A=G(ot[Pt],ft[Pt],Q);_?Mt(A.x,A.y+y[u-1].y,y[u-1].x+ct):Mt(A.x,A.y,h+ct)}}}O(),k();function O(){let xt=s.length/3;if(f){let gt=0,ct=J*gt;for(let Q=0;Q<zt;Q++){let pt=Nt[Q];mt(pt[2]+ct,pt[1]+ct,pt[0]+ct)}gt=u+m*2,ct=J*gt;for(let Q=0;Q<zt;Q++){let pt=Nt[Q];mt(pt[0]+ct,pt[1]+ct,pt[2]+ct)}}else{for(let gt=0;gt<zt;gt++){let ct=Nt[gt];mt(ct[2],ct[1],ct[0])}for(let gt=0;gt<zt;gt++){let ct=Nt[gt];mt(ct[0]+J*u,ct[1]+J*u,ct[2]+J*u)}}n.addGroup(xt,s.length/3-xt,0)}function k(){let xt=s.length/3,gt=0;nt(B,gt),gt+=B.length;for(let ct=0,Q=I.length;ct<Q;ct++){let pt=I[ct];nt(pt,gt),gt+=pt.length}n.addGroup(xt,s.length/3-xt,1)}function nt(xt,gt){let ct=xt.length;for(;--ct>=0;){let Q=ct,pt=ct-1;pt<0&&(pt=xt.length-1);for(let tt=0,ot=u+m*2;tt<ot;tt++){let Pt=J*tt,It=J*(tt+1),A=gt+Q+Pt,b=gt+pt+Pt,V=gt+pt+It,P=gt+Q+It;vt(A,b,V,P)}}}function Mt(xt,gt,ct){c.push(xt),c.push(gt),c.push(ct)}function mt(xt,gt,ct){Zt(xt),Zt(gt),Zt(ct);let Q=s.length/3,pt=v.generateTopUV(n,s,Q-3,Q-2,Q-1);U(pt[0]),U(pt[1]),U(pt[2])}function vt(xt,gt,ct,Q){Zt(xt),Zt(gt),Zt(Q),Zt(gt),Zt(ct),Zt(Q);let pt=s.length/3,tt=v.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);U(tt[0]),U(tt[1]),U(tt[3]),U(tt[1]),U(tt[2]),U(tt[3])}function Zt(xt){s.push(c[xt*3+0]),s.push(c[xt*3+1]),s.push(c[xt*3+2])}function U(xt){r.push(xt.x),r.push(xt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return im(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ac[s.type]().fromJSON(s)),new i(n,t.options)}},nm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new kt(r,a),new kt(o,c),new kt(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new kt(a,1-c),new kt(l,1-h),new kt(f,1-g),new kt(x,1-p)]:[new kt(o,1-c),new kt(u,1-h),new kt(d,1-g),new kt(m,1-p)]}};function im(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qs=class i extends Ke{constructor(t=[new kt(0,-.5),new kt(.5,0),new kt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ve(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/e,h=new L,f=new kt,d=new L,g=new L,x=new L,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=e;v++){let y=n+v*u*s,_=Math.sin(y),T=Math.cos(y);for(let M=0;M<=t.length-1;M++){h.x=t[M].x*_,h.y=t[M].y,h.z=t[M].x*T,a.push(h.x,h.y,h.z),f.x=v/e,f.y=M/(t.length-1),o.push(f.x,f.y);let C=c[3*M+0]*_,R=c[3*M+1],S=c[3*M+0]*T;l.push(C,R,S)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let _=y+v*t.length,T=_,M=_+t.length,C=_+t.length+1,R=_+1;r.push(T,M,R),r.push(C,R,M)}this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("uv",new me(o,2)),this.setAttribute("normal",new me(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var hn=class i extends Ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=t/o,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let v=p*f-a;for(let y=0;y<l;y++){let _=y*h-r;g.push(_,-v,0),x.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let y=v+l*p,_=v+l*(p+1),T=v+1+l*(p+1),M=v+1+l*p;d.push(y,_,M),d.push(_,T,M)}this.setIndex(d),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ks=class i extends Ke{constructor(t=new Ii([new kt(0,.5),new kt(-.5,-.5),new kt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new me(s,3)),this.setAttribute("normal",new me(r,3)),this.setAttribute("uv",new me(a,2));function l(u){let h=s.length/3,f=u.extractPoints(e),d=f.shape,g=f.holes;Oi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let v=g[m];Oi.isClockWise(v)===!0&&(g[m]=v.reverse())}let x=Oi.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let v=g[m];d=d.concat(v)}for(let m=0,p=d.length;m<p;m++){let v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,p=x.length;m<p;m++){let v=x[m],y=v[0]+h,_=v[1]+h,T=v[2]+h;n.push(y,_,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return sm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function sm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Rs=class i extends Ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new L,f=new L,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],y=p/n,_=0;p===0&&a===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let M=T/e;h.x=-t*Math.cos(s+M*r)*Math.sin(a+y*o),h.y=t*Math.cos(a+y*o),h.z=t*Math.sin(s+M*r)*Math.sin(a+y*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(M+_,1-y),v.push(l++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let y=u[p][v+1],_=u[p][v],T=u[p+1][v],M=u[p+1][v+1];(p!==0||a>0)&&d.push(y,_,M),(p!==n-1||c<Math.PI)&&d.push(_,T,M)}this.setIndex(d),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var li=class i extends Ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],u=new L,h=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(x),h.y=(t+e*Math.cos(m))*Math.sin(x),h.z=e*Math.sin(m),o.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;a.push(x,m,v),a.push(m,p,v)}this.setIndex(a),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var js=class i extends Ke{constructor(t=new Ho(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,c=new L,l=new kt,u=new L,h=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new me(h,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(d,2));function x(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),v(),p()}function m(y){u=t.getPointAt(y/e,u);let _=a.normals[y],T=a.binormals[y];for(let M=0;M<=s;M++){let C=M/s*Math.PI*2,R=Math.sin(C),S=-Math.cos(C);c.x=S*_.x+R*T.x,c.y=S*_.y+R*T.y,c.z=S*_.z+R*T.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,h.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let T=(s+1)*(y-1)+(_-1),M=(s+1)*y+(_-1),C=(s+1)*y+_,R=(s+1)*(y-1)+_;g.push(T,M,R),g.push(M,C,R)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)l.x=y/e,l.y=_/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ac[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Tn=class extends is{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ln=class extends Tn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new kt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ve(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Jo=class extends is{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},lc=class extends is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hc=class extends is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qa(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function rm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $s=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uc=class extends $s{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mh:r=t,o=2*e-n;break;case gh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case mh:a=t,c=2*n-e;break;case gh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let T=0;T!==o;++T)r[T]=p*a[u+T]+v*a[l+T]+y*a[c+T]+_*a[h+T];return r}},fc=class extends $s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}},dc=class extends $s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qa(e,this.TimeBufferType),this.values=qa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qa(t.times,Array),values:qa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Eo:e=this.InterpolantFactoryMethodDiscrete;break;case ja:e=this.InterpolantFactoryMethodLinear;break;case Za:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return Za}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&rm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Za,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let h=o*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=e[h+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=ja;var Is=class extends hi{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Eo;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};pc.prototype.ValueTypeName="color";var mc=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};mc.prototype.ValueTypeName="number";var gc=class extends $s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)en.slerpFlat(r,0,a,l-o,a,l,c);return r}},Qo=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new gc(this.times,this.values,this.getValueSize(),t)}};Qo.prototype.ValueTypeName="quaternion";Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends hi{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Eo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};xc.prototype.ValueTypeName="vector";var yc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},id=new yc,_c=class{constructor(t){this.manager=t!==void 0?t:id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};_c.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ko=class extends Pn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var fh=new ge,sf=new L,rf=new L,vc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=Pi,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;sf.setFromMatrixPosition(t.matrixWorld),e.position.copy(sf),rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rf),e.updateMatrixWorld(),fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var of=new ge,Mo=new L,dh=new L,bh=class extends vc{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new kt(4,2),this._viewportCount=6,this._viewports=[new We(2,1,1,1),new We(0,1,1,1),new We(3,1,1,1),new We(1,1,1,1),new We(3,0,1,1),new We(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Mo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Mo),dh.copy(n.position),dh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(dh),n.updateMatrixWorld(),s.makeTranslation(-Mo.x,-Mo.y,-Mo.z),of.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(of,n.coordinateSystem,n.reversedDepth)}},tr=class extends Ko{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},er=class extends Uo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sh=class extends vc{constructor(){super(new er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nr=class extends Ko{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new Sh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Mc=class extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Xh="\\[\\]\\.:\\/",om=new RegExp("["+Xh+"]","g"),Yh="[^"+Xh+"]",am="[^"+Xh.replace("\\.","")+"]",cm=/((?:WC+[\/:])*)/.source.replace("WC",Yh),lm=/(WCOD+)?/.source.replace("WCOD",am),hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),fm=new RegExp("^"+cm+lm+hm+um+"$"),dm=["material","materials","bones","map"],wh=class{constructor(t,e,n){let s=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(om,"")}static parseTrackName(t){let e=fm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=wh;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P_=new Float32Array(1);var af=new ge,jo=class{constructor(t,e,n=0,s=1/0){this.ray=new Ci(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return af.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(af),this}intersectObject(t,e=!0,n=[]){return Th(t,this,n,e),n.sort(cf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Th(t[s],this,n,e);return n.sort(cf),n}};function cf(i,t){return i.distance-t.distance}function Th(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Th(r[a],t,e,!0)}}function qh(i,t,e,n){let s=pm(n);switch(e){case Fh:return i*t;case Bc:return i*t/s.components*s.byteLength;case Oc:return i*t/s.components*s.byteLength;case Oh:return i*t*2/s.components*s.byteLength;case zc:return i*t*2/s.components*s.byteLength;case Bh:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case kc:return i*t*4/s.components*s.byteLength;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:case Wc:return Math.max(i,16)*Math.max(t,8)/4;case Vc:case Hc:return Math.max(i,8)*Math.max(t,8)/2;case Xc:case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case cl:case ll:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ul:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case dl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pm(i){switch(i){case Pi:case Dh:return{byteLength:1,components:1};case Yr:case Lh:case qr:return{byteLength:2,components:1};case Nc:case Fc:return{byteLength:2,components:4};case Ds:case Uc:case Di:return{byteLength:4,components:1};case Uh:case Nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ed(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Mm(i){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sm=`#ifdef USE_ALPHAHASH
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
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cm=`#ifdef USE_AOMAP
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
#endif`,Rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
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
#endif`,Pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nm=`#ifdef USE_IRIDESCENCE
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
#endif`,Fm=`#ifdef USE_BUMPMAP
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xm=`#define PI 3.141592653589793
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
} // validated`,Ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qm=`vec3 transformedNormal = objectNormal;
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
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",$m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lg=`#ifdef USE_GRADIENTMAP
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
}`,hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dg=`uniform bool receiveShadow;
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
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_g=`PhysicalMaterial material;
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
#endif`,vg=`struct PhysicalMaterial {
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
}`,Mg=`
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pg=`#if defined( USE_POINTS_UV )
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
#endif`,Dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ng=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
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
#endif`,Og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wg=`#ifdef USE_NORMALMAP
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
#endif`,Xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,s1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o1=`float getShadowMask() {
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
}`,a1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c1=`#ifdef USE_SKINNING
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
#endif`,l1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h1=`#ifdef USE_SKINNING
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
#endif`,u1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m1=`#ifdef USE_TRANSMISSION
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
#endif`,g1=`#ifdef USE_TRANSMISSION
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
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b1=`uniform sampler2D t2D;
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
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`#include <common>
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
}`,C1=`#if DEPTH_PACKING == 3200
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
}`,R1=`#define DISTANCE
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
}`,I1=`#define DISTANCE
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
}`,P1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`uniform float scale;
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
}`,U1=`uniform vec3 diffuse;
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
}`,N1=`#include <common>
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
}`,F1=`uniform vec3 diffuse;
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
}`,B1=`#define LAMBERT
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
}`,O1=`#define LAMBERT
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
}`,z1=`#define MATCAP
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
}`,k1=`#define MATCAP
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
}`,V1=`#define NORMAL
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
}`,G1=`#define NORMAL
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
}`,H1=`#define PHONG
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
}`,W1=`#define PHONG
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
}`,X1=`#define STANDARD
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
}`,Y1=`#define STANDARD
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
}`,q1=`#define TOON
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
}`,Z1=`#define TOON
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
}`,J1=`uniform float size;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,j1=`uniform vec3 color;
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
}`,$1=`uniform float rotation;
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
}`,tx=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:bm,alphahash_pars_fragment:Sm,alphamap_fragment:wm,alphamap_pars_fragment:Tm,alphatest_fragment:Am,alphatest_pars_fragment:Em,aomap_fragment:Cm,aomap_pars_fragment:Rm,batching_pars_vertex:Im,batching_vertex:Pm,begin_vertex:Dm,beginnormal_vertex:Lm,bsdfs:Um,iridescence_fragment:Nm,bumpmap_pars_fragment:Fm,clipping_planes_fragment:Bm,clipping_planes_pars_fragment:Om,clipping_planes_pars_vertex:zm,clipping_planes_vertex:km,color_fragment:Vm,color_pars_fragment:Gm,color_pars_vertex:Hm,color_vertex:Wm,common:Xm,cube_uv_reflection_fragment:Ym,defaultnormal_vertex:qm,displacementmap_pars_vertex:Zm,displacementmap_vertex:Jm,emissivemap_fragment:Qm,emissivemap_pars_fragment:Km,colorspace_fragment:jm,colorspace_pars_fragment:$m,envmap_fragment:tg,envmap_common_pars_fragment:eg,envmap_pars_fragment:ng,envmap_pars_vertex:ig,envmap_physical_pars_fragment:pg,envmap_vertex:sg,fog_vertex:rg,fog_pars_vertex:og,fog_fragment:ag,fog_pars_fragment:cg,gradientmap_pars_fragment:lg,lightmap_pars_fragment:hg,lights_lambert_fragment:ug,lights_lambert_pars_fragment:fg,lights_pars_begin:dg,lights_toon_fragment:mg,lights_toon_pars_fragment:gg,lights_phong_fragment:xg,lights_phong_pars_fragment:yg,lights_physical_fragment:_g,lights_physical_pars_fragment:vg,lights_fragment_begin:Mg,lights_fragment_maps:bg,lights_fragment_end:Sg,logdepthbuf_fragment:wg,logdepthbuf_pars_fragment:Tg,logdepthbuf_pars_vertex:Ag,logdepthbuf_vertex:Eg,map_fragment:Cg,map_pars_fragment:Rg,map_particle_fragment:Ig,map_particle_pars_fragment:Pg,metalnessmap_fragment:Dg,metalnessmap_pars_fragment:Lg,morphinstance_vertex:Ug,morphcolor_vertex:Ng,morphnormal_vertex:Fg,morphtarget_pars_vertex:Bg,morphtarget_vertex:Og,normal_fragment_begin:zg,normal_fragment_maps:kg,normal_pars_fragment:Vg,normal_pars_vertex:Gg,normal_vertex:Hg,normalmap_pars_fragment:Wg,clearcoat_normal_fragment_begin:Xg,clearcoat_normal_fragment_maps:Yg,clearcoat_pars_fragment:qg,iridescence_pars_fragment:Zg,opaque_fragment:Jg,packing:Qg,premultiplied_alpha_fragment:Kg,project_vertex:jg,dithering_fragment:$g,dithering_pars_fragment:t1,roughnessmap_fragment:e1,roughnessmap_pars_fragment:n1,shadowmap_pars_fragment:i1,shadowmap_pars_vertex:s1,shadowmap_vertex:r1,shadowmask_pars_fragment:o1,skinbase_vertex:a1,skinning_pars_vertex:c1,skinning_vertex:l1,skinnormal_vertex:h1,specularmap_fragment:u1,specularmap_pars_fragment:f1,tonemapping_fragment:d1,tonemapping_pars_fragment:p1,transmission_fragment:m1,transmission_pars_fragment:g1,uv_pars_fragment:x1,uv_pars_vertex:y1,uv_vertex:_1,worldpos_vertex:v1,background_vert:M1,background_frag:b1,backgroundCube_vert:S1,backgroundCube_frag:w1,cube_vert:T1,cube_frag:A1,depth_vert:E1,depth_frag:C1,distanceRGBA_vert:R1,distanceRGBA_frag:I1,equirect_vert:P1,equirect_frag:D1,linedashed_vert:L1,linedashed_frag:U1,meshbasic_vert:N1,meshbasic_frag:F1,meshlambert_vert:B1,meshlambert_frag:O1,meshmatcap_vert:z1,meshmatcap_frag:k1,meshnormal_vert:V1,meshnormal_frag:G1,meshphong_vert:H1,meshphong_frag:W1,meshphysical_vert:X1,meshphysical_frag:Y1,meshtoon_vert:q1,meshtoon_frag:Z1,points_vert:J1,points_frag:Q1,shadow_vert:K1,shadow_frag:j1,sprite_vert:$1,sprite_frag:tx},qt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},ki={basic:{uniforms:Bn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:Bn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new ue(0)}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:Bn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:Bn([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:Bn([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new ue(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:Bn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:Bn([qt.points,qt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:Bn([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:Bn([qt.common,qt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:Bn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:Bn([qt.sprite,qt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distanceRGBA:{uniforms:Bn([qt.common,qt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distanceRGBA_vert,fragmentShader:Me.distanceRGBA_frag},shadow:{uniforms:Bn([qt.lights,qt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};ki.physical={uniforms:Bn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var xl={r:0,b:0,g:0},ar=new _n,ex=new ge;function nx(i,t,e,n,s,r,a){let o=new ue(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,T=g(y);T===null?p(o,c):T&&T.isColor&&(p(T,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===$o)?(u===void 0&&(u=new Re(new Jn(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:or(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ar.copy(_.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ex.makeRotationFromEuler(ar)),u.material.toneMapped=Ne.getTransfer(T.colorSpace)!==Xe,(h!==T||f!==T.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=T,f=T.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Re(new hn(2,2),new Ri({name:"BackgroundMaterial",uniforms:or(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(T.colorSpace)!==Xe,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,f=T.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(xl,Hh(i)),n.buffers.color.setClear(xl.r,xl.g,xl.b,_,a)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:x,addToRenderList:m,dispose:v}}function ix(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(w,I,N,D,H){let B=!1,G=h(D,N,I);r!==G&&(r=G,l(r.object)),B=d(w,D,N,H),B&&g(w,D,N,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,_(w,I,N,D),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function h(w,I,N){let D=N.wireframe===!0,H=n[w.id];H===void 0&&(H={},n[w.id]=H);let B=H[I.id];B===void 0&&(B={},H[I.id]=B);let G=B[D];return G===void 0&&(G=f(c()),B[D]=G),G}function f(w){let I=[],N=[],D=[];for(let H=0;H<e;H++)I[H]=0,N[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:D,object:w,attributes:{},index:null}}function d(w,I,N,D){let H=r.attributes,B=I.attributes,G=0,J=N.getAttributes();for(let W in J)if(J[W].location>=0){let at=H[W],ft=B[W];if(ft===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(ft=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(ft=w.instanceColor)),at===void 0||at.attribute!==ft||ft&&at.data!==ft.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function g(w,I,N,D){let H={},B=I.attributes,G=0,J=N.getAttributes();for(let W in J)if(J[W].location>=0){let at=B[W];at===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(at=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(at=w.instanceColor));let ft={};ft.attribute=at,at&&at.data&&(ft.data=at.data),H[W]=ft,G++}r.attributes=H,r.attributesNum=G,r.index=D}function x(){let w=r.newAttributes;for(let I=0,N=w.length;I<N;I++)w[I]=0}function m(w){p(w,0)}function p(w,I){let N=r.newAttributes,D=r.enabledAttributes,H=r.attributeDivisors;N[w]=1,D[w]===0&&(i.enableVertexAttribArray(w),D[w]=1),H[w]!==I&&(i.vertexAttribDivisor(w,I),H[w]=I)}function v(){let w=r.newAttributes,I=r.enabledAttributes;for(let N=0,D=I.length;N<D;N++)I[N]!==w[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function y(w,I,N,D,H,B,G){G===!0?i.vertexAttribIPointer(w,I,N,H,B):i.vertexAttribPointer(w,I,N,D,H,B)}function _(w,I,N,D){x();let H=D.attributes,B=N.getAttributes(),G=I.defaultAttributeValues;for(let J in B){let W=B[J];if(W.location>=0){let it=H[J];if(it===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(it=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(it=w.instanceColor)),it!==void 0){let at=it.normalized,ft=it.itemSize,Ot=t.get(it);if(Ot===void 0)continue;let Nt=Ot.buffer,zt=Ot.type,Ct=Ot.bytesPerElement,O=zt===i.INT||zt===i.UNSIGNED_INT||it.gpuType===Uc;if(it.isInterleavedBufferAttribute){let k=it.data,nt=k.stride,Mt=it.offset;if(k.isInstancedInterleavedBuffer){for(let mt=0;mt<W.locationSize;mt++)p(W.location+mt,k.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let mt=0;mt<W.locationSize;mt++)m(W.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let mt=0;mt<W.locationSize;mt++)y(W.location+mt,ft/W.locationSize,zt,at,nt*Ct,(Mt+ft/W.locationSize*mt)*Ct,O)}else{if(it.isInstancedBufferAttribute){for(let k=0;k<W.locationSize;k++)p(W.location+k,it.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let k=0;k<W.locationSize;k++)m(W.location+k);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let k=0;k<W.locationSize;k++)y(W.location+k,ft/W.locationSize,zt,at,ft*Ct,ft/W.locationSize*k*Ct,O)}}else if(G!==void 0){let at=G[J];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(W.location,at);break;case 3:i.vertexAttrib3fv(W.location,at);break;case 4:i.vertexAttrib4fv(W.location,at);break;default:i.vertexAttrib1fv(W.location,at)}}}}v()}function T(){R();for(let w in n){let I=n[w];for(let N in I){let D=I[N];for(let H in D)u(D[H].object),delete D[H];delete I[N]}delete n[w]}}function M(w){if(n[w.id]===void 0)return;let I=n[w.id];for(let N in I){let D=I[N];for(let H in D)u(D[H].object),delete D[H];delete I[N]}delete n[w.id]}function C(w){for(let I in n){let N=n[I];if(N[w.id]===void 0)continue;let D=N[w.id];for(let H in D)u(D[H].object),delete D[H];delete N[w.id]}}function R(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function sx(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function o(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function rx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Kn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let R=C===qr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Pi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Di&&!R)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:T,maxSamples:M}}function ox(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ai,o=new xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let v=r?0:n,y=v*4,_=p.clippingState||null;c.value=_,_=u(g,f,y,d);for(let T=0;T!==y;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)a.copy(h[y]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function ax(i){let t=new WeakMap;function e(a,o){return o===Pc?a.mapping=ir:o===Dc&&(a.mapping=sr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Pc||o===Dc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ic(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Kr=4,sd=[.125,.215,.35,.446,.526,.582],hr=20,Zh=new er,rd=new ue,Jh=null,Qh=0,Kh=0,jh=!1,lr=(1+Math.sqrt(5))/2,Qr=1/lr,od=[new L(-lr,Qr,0),new L(lr,Qr,0),new L(-Qr,0,lr),new L(Qr,0,lr),new L(0,lr,-Qr),new L(0,lr,Qr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],cx=new L,$r=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=cx}=r;Jh=this._renderer.getRenderTarget(),Qh=this._renderer.getActiveCubeFace(),Kh=this._renderer.getActiveMipmapLevel(),jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Jh,Qh,Kh),this._renderer.xr.enabled=jh,t.scissorTest=!1,yl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ir||t.mapping===sr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jh=this._renderer.getRenderTarget(),Qh=this._renderer.getActiveCubeFace(),Kh=this._renderer.getActiveMipmapLevel(),jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:qr,format:Kn,colorSpace:Ys,depthBuffer:!1},s=ad(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ad(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lx(r)),this._blurMaterial=hx(r,t,e)}return s}_compileMaterial(t){let e=new Re(this._lodPlanes[0],t);this._renderer.compile(e,Zh)}_sceneToCubeUV(t,e,n,s,r){let c=new kn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(rd),h.toneMapping=rs,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Mi({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),m=new Re(new Jn,x),p=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,p=!0):(x.color.copy(rd),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let T=this._cubeSize;yl(s,_*T,y>2?T:0,T,T),h.setRenderTarget(s),p&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ir||t.mapping===sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Re(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;yl(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Zh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=od[(s-r-1)%od.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Re(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*hr-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):hr;m>hr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hr}`);let p=[],v=0;for(let C=0;C<hr;++C){let R=C/x,S=Math.exp(-R*R/2);p.push(S),C===0?v+=S:C<m&&(v+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let _=this._sizeLods[s],T=3*_*(s>y-Kr?s-y+Kr:0),M=4*(this._cubeSize-_);yl(e,T,M,3*_,2*_),c.setRenderTarget(e),c.render(h,Zh)}};function lx(i){let t=[],e=[],n=[],s=i,r=i-Kr+1+sd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Kr?c=sd[a-i+Kr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let M=0;M<d;M++){let C=M%3*2/3-1,R=M>2?0:-1,S=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];v.set(S,x*g*M),y.set(f,m*g*M);let w=[M,M,M,M,M,M];_.set(w,p*g*M)}let T=new Ke;T.setAttribute("position",new wn(v,x)),T.setAttribute("uv",new wn(y,m)),T.setAttribute("faceIndex",new wn(_,p)),t.push(T),s>Kr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ad(i,t,e){let n=new zi(i,t,e);return n.texture.mapping=$o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function hx(i,t,e){let n=new Float32Array(hr),s=new L(0,1,0);return new Ri({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cu(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function cd(){return new Ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cu(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function ld(){return new Ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function cu(){return`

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
	`}function ux(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Pc||c===Dc,u=c===ir||c===sr;if(l||u){let h=t.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new $r(i)),h=l?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{let d=o.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new $r(i)),h=l?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function fx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Or("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function dx(i,t,e,n){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let T=v[y+0],M=v[y+1],C=v[y+2];f.push(T,M,M,C,C,T)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let T=y+0,M=y+1,C=y+2;f.push(T,M,M,C,C,T)}}else return;let m=new(Gh(f)?Lo:Do)(f,1);m.version=x;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function px(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function h(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function mx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gx(i,t,e){let n=new WeakMap,s=new We;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*T*4*h),C=new Po(M,_,T,h);C.type=Di,C.needsUpdate=!0;let R=y*4;for(let w=0;w<h;w++){let I=m[w],N=p[w],D=v[w],H=_*T*4*w;for(let B=0;B<I.count;B++){let G=B*R;d===!0&&(s.fromBufferAttribute(I,B),M[H+G+0]=s.x,M[H+G+1]=s.y,M[H+G+2]=s.z,M[H+G+3]=0),g===!0&&(s.fromBufferAttribute(N,B),M[H+G+4]=s.x,M[H+G+5]=s.y,M[H+G+6]=s.z,M[H+G+7]=0),x===!0&&(s.fromBufferAttribute(D,B),M[H+G+8]=s.x,M[H+G+9]=s.y,M[H+G+10]=s.z,M[H+G+11]=D.itemSize===4?s.w:1)}}f={count:h,texture:C,size:new kt(_,T)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function xx(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Cd=new Vn,hd=new Bo(1,1),Rd=new Po,Id=new ec,Pd=new No,ud=[],fd=[],dd=new Float32Array(16),pd=new Float32Array(9),md=new Float32Array(4);function to(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ud[s];if(r===void 0&&(r=new Float32Array(s),ud[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ml(i,t){let e=fd[t];e===void 0&&(e=new Int32Array(t),fd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function yx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2fv(this.addr,t),Mn(e,t)}}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;i.uniform3fv(this.addr,t),Mn(e,t)}}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4fv(this.addr,t),Mn(e,t)}}function bx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,n))return;md.set(n),i.uniformMatrix2fv(this.addr,!1,md),Mn(e,n)}}function Sx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,n))return;pd.set(n),i.uniformMatrix3fv(this.addr,!1,pd),Mn(e,n)}}function wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,n))return;dd.set(n),i.uniformMatrix4fv(this.addr,!1,dd),Mn(e,n)}}function Tx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2iv(this.addr,t),Mn(e,t)}}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3iv(this.addr,t),Mn(e,t)}}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4iv(this.addr,t),Mn(e,t)}}function Rx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2uiv(this.addr,t),Mn(e,t)}}function Px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3uiv(this.addr,t),Mn(e,t)}}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4uiv(this.addr,t),Mn(e,t)}}function Lx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hd.compareFunction=zh,r=hd):r=Cd,e.setTexture2D(t||r,s)}function Ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Id,s)}function Nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Pd,s)}function Fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Rd,s)}function Bx(i){switch(i){case 5126:return yx;case 35664:return _x;case 35665:return vx;case 35666:return Mx;case 35674:return bx;case 35675:return Sx;case 35676:return wx;case 5124:case 35670:return Tx;case 35667:case 35671:return Ax;case 35668:case 35672:return Ex;case 35669:case 35673:return Cx;case 5125:return Rx;case 36294:return Ix;case 36295:return Px;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Lx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Fx}}function Ox(i,t){i.uniform1fv(this.addr,t)}function zx(i,t){let e=to(t,this.size,2);i.uniform2fv(this.addr,e)}function kx(i,t){let e=to(t,this.size,3);i.uniform3fv(this.addr,e)}function Vx(i,t){let e=to(t,this.size,4);i.uniform4fv(this.addr,e)}function Gx(i,t){let e=to(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hx(i,t){let e=to(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wx(i,t){let e=to(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xx(i,t){i.uniform1iv(this.addr,t)}function Yx(i,t){i.uniform2iv(this.addr,t)}function qx(i,t){i.uniform3iv(this.addr,t)}function Zx(i,t){i.uniform4iv(this.addr,t)}function Jx(i,t){i.uniform1uiv(this.addr,t)}function Qx(i,t){i.uniform2uiv(this.addr,t)}function Kx(i,t){i.uniform3uiv(this.addr,t)}function jx(i,t){i.uniform4uiv(this.addr,t)}function $x(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Cd,r[a])}function ty(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Id,r[a])}function ey(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Pd,r[a])}function ny(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Rd,r[a])}function iy(i){switch(i){case 5126:return Ox;case 35664:return zx;case 35665:return kx;case 35666:return Vx;case 35674:return Gx;case 35675:return Hx;case 35676:return Wx;case 5124:case 35670:return Xx;case 35667:case 35671:return Yx;case 35668:case 35672:return qx;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return Qx;case 36295:return Kx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return ty;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return ny}}var tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bx(e.type)}},eu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iy(e.type)}},nu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},$h=/(\w+)(\])?(\[|\.)?/g;function gd(i,t){i.seq.push(t),i.map[t.id]=t}function sy(i,t,e){let n=i.name,s=n.length;for($h.lastIndex=0;;){let r=$h.exec(n),a=$h.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){gd(e,l===void 0?new tu(o,i,t):new eu(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new nu(o),gd(e,h)),e=h}}}var jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);sy(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function xd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ry=37297,oy=0;function ay(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var yd=new xe;function cy(i){Ne._getMatrix(yd,Ne.workingColorSpace,i);let t=`mat3( ${yd.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(i)){case Co:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _d(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ay(i.getShaderSource(t),o)}else return r}function ly(i,t){let e=cy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hy(i,t){let e;switch(t){case Df:e="Linear";break;case Lf:e="Reinhard";break;case Uf:e="Cineon";break;case Ic:e="ACESFilmic";break;case Ff:e="AgX";break;case Bf:e="Neutral";break;case Nf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _l=new L;function uy(){Ne.getLuminanceCoefficients(_l);let i=_l.x.toFixed(4),t=_l.y.toFixed(4),e=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function dy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function py(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ra(i){return i!==""}function vd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Md(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var my=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(i){return i.replace(my,xy)}var gy=new Map;function xy(i,t){let e=Me[t];if(e===void 0){let n=gy.get(t);if(n!==void 0)e=Me[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return iu(e)}var yy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bd(i){return i.replace(yy,_y)}function _y(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function vy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Eh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===uf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function My(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ir:case sr:t="ENVMAP_TYPE_CUBE";break;case $o:t="ENVMAP_TYPE_CUBE_UV";break}return t}function by(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case sr:t="ENVMAP_MODE_REFRACTION";break}return t}function Sy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Rc:t="ENVMAP_BLENDING_MULTIPLY";break;case If:t="ENVMAP_BLENDING_MIX";break;case Pf:t="ENVMAP_BLENDING_ADD";break}return t}function wy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ty(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=vy(e),l=My(e),u=by(e),h=Sy(e),f=wy(e),d=fy(e),g=dy(r),x=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ra).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ra).join(`
`),p.length>0&&(p+=`
`)):(m=[Sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),p=[Sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==rs?"#define TONE_MAPPING":"",e.toneMapping!==rs?Me.tonemapping_pars_fragment:"",e.toneMapping!==rs?hy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,ly("linearToOutputTexel",e.outputColorSpace),uy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ra).join(`
`)),a=iu(a),a=vd(a,e),a=Md(a,e),o=iu(o),o=vd(o,e),o=Md(o,e),a=bd(a),o=bd(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+a,_=v+p+o,T=xd(s,s.VERTEX_SHADER,y),M=xd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,M),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(I){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(T)||"",H=s.getShaderInfoLog(M)||"",B=N.trim(),G=D.trim(),J=H.trim(),W=!0,it=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,M);else{let at=_d(s,T,"vertex"),ft=_d(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+at+`
`+ft)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(G===""||J==="")&&(it=!1);it&&(I.diagnostics={runnable:W,programLog:B,vertexShader:{log:G,prefix:m},fragmentShader:{log:J,prefix:p}})}s.deleteShader(T),s.deleteShader(M),R=new jr(s,x),S=py(s,x)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,ry)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=oy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=M,this}var Ay=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ru(t),e.set(t,n)),n}},ru=class{constructor(t){this.id=Ay++,this.code=t,this.usedTimes=0}};function Ey(i,t,e,n,s,r,a){let o=new kr,c=new su,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,w,I,N,D){let H=N.fog,B=D.geometry,G=S.isMeshStandardMaterial?N.environment:null,J=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),W=J&&J.mapping===$o?J.image.height:null,it=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let at=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ft=at!==void 0?at.length:0,Ot=0;B.morphAttributes.position!==void 0&&(Ot=1),B.morphAttributes.normal!==void 0&&(Ot=2),B.morphAttributes.color!==void 0&&(Ot=3);let Nt,zt,Ct,O;if(it){let Ft=ki[it];Nt=Ft.vertexShader,zt=Ft.fragmentShader}else Nt=S.vertexShader,zt=S.fragmentShader,c.update(S),Ct=c.getVertexShaderID(S),O=c.getFragmentShaderID(S);let k=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),Mt=D.isInstancedMesh===!0,mt=D.isBatchedMesh===!0,vt=!!S.map,Zt=!!S.matcap,U=!!J,xt=!!S.aoMap,gt=!!S.lightMap,ct=!!S.bumpMap,Q=!!S.normalMap,pt=!!S.displacementMap,tt=!!S.emissiveMap,ot=!!S.metalnessMap,Pt=!!S.roughnessMap,It=S.anisotropy>0,A=S.clearcoat>0,b=S.dispersion>0,V=S.iridescence>0,P=S.sheen>0,X=S.transmission>0,z=It&&!!S.anisotropyMap,ut=A&&!!S.clearcoatMap,Y=A&&!!S.clearcoatNormalMap,yt=A&&!!S.clearcoatRoughnessMap,Tt=V&&!!S.iridescenceMap,st=V&&!!S.iridescenceThicknessMap,_t=P&&!!S.sheenColorMap,Vt=P&&!!S.sheenRoughnessMap,Ut=!!S.specularMap,bt=!!S.specularColorMap,wt=!!S.specularIntensityMap,F=X&&!!S.transmissionMap,At=X&&!!S.thicknessMap,Et=!!S.gradientMap,K=!!S.alphaMap,lt=S.alphaTest>0,dt=!!S.alphaHash,Ht=!!S.extensions,Xt=rs;S.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Xt=i.toneMapping);let _e={shaderID:it,shaderType:S.type,shaderName:S.name,vertexShader:Nt,fragmentShader:zt,defines:S.defines,customVertexShaderID:Ct,customFragmentShaderID:O,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:mt,batchingColor:mt&&D._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&D.instanceColor!==null,instancingMorph:Mt&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ys,alphaToCoverage:!!S.alphaToCoverage,map:vt,matcap:Zt,envMap:U,envMapMode:U&&J.mapping,envMapCubeUVHeight:W,aoMap:xt,lightMap:gt,bumpMap:ct,normalMap:Q,displacementMap:f&&pt,emissiveMap:tt,normalMapObjectSpace:Q&&S.normalMapType===Vf,normalMapTangentSpace:Q&&S.normalMapType===ml,metalnessMap:ot,roughnessMap:Pt,anisotropy:It,anisotropyMap:z,clearcoat:A,clearcoatMap:ut,clearcoatNormalMap:Y,clearcoatRoughnessMap:yt,dispersion:b,iridescence:V,iridescenceMap:Tt,iridescenceThicknessMap:st,sheen:P,sheenColorMap:_t,sheenRoughnessMap:Vt,specularMap:Ut,specularColorMap:bt,specularIntensityMap:wt,transmission:X,transmissionMap:F,thicknessMap:At,gradientMap:Et,opaque:S.transparent===!1&&S.blending===Ws&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:lt,alphaHash:dt,combine:S.combine,mapUv:vt&&x(S.map.channel),aoMapUv:xt&&x(S.aoMap.channel),lightMapUv:gt&&x(S.lightMap.channel),bumpMapUv:ct&&x(S.bumpMap.channel),normalMapUv:Q&&x(S.normalMap.channel),displacementMapUv:pt&&x(S.displacementMap.channel),emissiveMapUv:tt&&x(S.emissiveMap.channel),metalnessMapUv:ot&&x(S.metalnessMap.channel),roughnessMapUv:Pt&&x(S.roughnessMap.channel),anisotropyMapUv:z&&x(S.anisotropyMap.channel),clearcoatMapUv:ut&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Y&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(S.sheenRoughnessMap.channel),specularMapUv:Ut&&x(S.specularMap.channel),specularColorMapUv:bt&&x(S.specularColorMap.channel),specularIntensityMapUv:wt&&x(S.specularIntensityMap.channel),transmissionMapUv:F&&x(S.transmissionMap.channel),thicknessMapUv:At&&x(S.thicknessMap.channel),alphaMapUv:K&&x(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Q||It),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(vt||K),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:nt,skinning:D.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Ot,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:vt&&S.map.isVideoTexture===!0&&Ne.getTransfer(S.map.colorSpace)===Xe,decodeVideoTextureEmissive:tt&&S.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(S.emissiveMap.colorSpace)===Xe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Qn,flipSided:S.side===Dn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ht&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&S.extensions.multiDraw===!0||mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return _e.vertexUv1s=l.has(1),_e.vertexUv2s=l.has(2),_e.vertexUv3s=l.has(3),l.clear(),_e}function p(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)w.push(I),w.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(v(w,S),y(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function v(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function y(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let w=g[S.type],I;if(w){let N=ki[w];I=jf.clone(N.uniforms)}else I=S.uniforms;return I}function T(S,w){let I;for(let N=0,D=u.length;N<D;N++){let H=u[N];if(H.cacheKey===w){I=H,++I.usedTimes;break}}return I===void 0&&(I=new Ty(i,w,S,r),u.push(I)),I}function M(S){if(--S.usedTimes===0){let w=u.indexOf(S);u[w]=u[u.length-1],u.pop(),S.destroy()}}function C(S){c.remove(S)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:M,releaseShaderCache:C,programs:u,dispose:R}}function Cy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ry(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function wd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Td(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),t++,p}function o(h,f,d,g,x,m){let p=a(h,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,f,d,g,x,m){let p=a(h,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,f){e.length>1&&e.sort(h||Ry),n.length>1&&n.sort(f||wd),s.length>1&&s.sort(f||wd)}function u(){for(let h=t,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function Iy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Td,i.set(n,[a])):s>=r.length?(a=new Td,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Py(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new ue};break;case"SpotLight":e={position:new L,direction:new L,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Dy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ly=0;function Uy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ny(i){let t=new Py,e=Dy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new ge,a=new ge;function o(l){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,y=0,_=0,T=0,M=0,C=0;l.sort(Uy);for(let S=0,w=l.length;S<w;S++){let I=l[S],N=I.color,D=I.intensity,H=I.distance,B=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=N.r*D,h+=N.g*D,f+=N.b*D;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],D);C++}else if(I.isDirectionalLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,W=e.get(I);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=I.shadow.matrix,v++}n.directional[d]=G,d++}else if(I.isSpotLight){let G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(N).multiplyScalar(D),G.distance=H,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[x]=G;let J=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,J.updateMatrices(I),I.castShadow&&M++),n.spotLightMatrix[x]=J.matrix,I.castShadow){let W=e.get(I);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=B,_++}x++}else if(I.isRectAreaLight){let G=t.get(I);G.color.copy(N).multiplyScalar(D),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=G,m++}else if(I.isPointLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let J=I.shadow,W=e.get(I);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=G,g++}else if(I.isHemisphereLight){let G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(D),G.groundColor.copy(I.groundColor).multiplyScalar(D),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qt.LTC_FLOAT_1,n.rectAreaLTC2=qt.LTC_FLOAT_2):(n.rectAreaLTC1=qt.LTC_HALF_1,n.rectAreaLTC2=qt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==T||R.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+T-M,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=C,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=T,R.numLightProbes=C,n.version=Ly++)}function c(l,u){let h=0,f=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let y=l[p];if(y.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function Ad(i){let t=new Ny(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Fy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ad(i),t.set(s,[o])):r>=a.length?(o=new Ad(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var By=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Oy=`uniform sampler2D shadow_pass;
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
}`;function zy(i,t,e){let n=new Hr,s=new kt,r=new kt,a=new We,o=new lc({depthPacking:kf}),c=new hc,l={},u=e.maxTextureSize,h={[es]:Dn,[Dn]:es,[Qn]:Qn},f=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:By,fragmentShader:Oy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ke;g.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Re(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eh;let p=this.type;this.render=function(M,C,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let S=i.getRenderTarget(),w=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ss),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=p!==bi&&this.type===bi,H=p===bi&&this.type!==bi;for(let B=0,G=M.length;B<G;B++){let J=M[B],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let it=W.getFrameExtents();if(s.multiply(it),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/it.x),s.x=r.x*it.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/it.y),s.y=r.y*it.y,W.mapSize.y=r.y)),W.map===null||D===!0||H===!0){let ft=this.type!==bi?{minFilter:Zn,magFilter:Zn}:{};W.map!==null&&W.map.dispose(),W.map=new zi(s.x,s.y,ft),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let at=W.getViewportCount();for(let ft=0;ft<at;ft++){let Ot=W.getViewport(ft);a.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),N.viewport(a),W.updateMatrices(J,ft),n=W.getFrustum(),_(C,R,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===bi&&v(W,R),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,w,I)};function v(M,C){let R=t.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new zi(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(C,null,R,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(C,null,R,d,x,null)}function y(M,C,R,S){let w=null,I=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)w=I;else if(w=R.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let N=w.uuid,D=C.uuid,H=l[N];H===void 0&&(H={},l[N]=H);let B=H[D];B===void 0&&(B=w.clone(),H[D]=B,C.addEventListener("dispose",T)),w=B}if(w.visible=C.visible,w.wireframe=C.wireframe,S===bi?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:h[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,R.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let N=i.properties.get(w);N.light=R}return w}function _(M,C,R,S,w){if(M.visible===!1)return;if(M.layers.test(C.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===bi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let D=t.update(M),H=M.material;if(Array.isArray(H)){let B=D.groups;for(let G=0,J=B.length;G<J;G++){let W=B[G],it=H[W.materialIndex];if(it&&it.visible){let at=y(M,it,S,w);M.onBeforeShadow(i,M,C,R,D,at,W),i.renderBufferDirect(R,null,D,at,M,W),M.onAfterShadow(i,M,C,R,D,at,W)}}}else if(H.visible){let B=y(M,H,S,w);M.onBeforeShadow(i,M,C,R,D,B,null),i.renderBufferDirect(R,null,D,B,M,null),M.onAfterShadow(i,M,C,R,D,B,null)}}let N=M.children;for(let D=0,H=N.length;D<H;D++)_(N[D],C,R,S,w)}function T(M){M.target.removeEventListener("dispose",T);for(let R in l){let S=l[R],w=M.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var ky={[bc]:Sc,[wc]:Ec,[Tc]:Cc,[Xs]:Ac,[Sc]:bc,[Ec]:wc,[Cc]:Tc,[Ac]:Xs};function Vy(i,t){function e(){let F=!1,At=new We,Et=null,K=new We(0,0,0,0);return{setMask:function(lt){Et!==lt&&!F&&(i.colorMask(lt,lt,lt,lt),Et=lt)},setLocked:function(lt){F=lt},setClear:function(lt,dt,Ht,Xt,_e){_e===!0&&(lt*=Xt,dt*=Xt,Ht*=Xt),At.set(lt,dt,Ht,Xt),K.equals(At)===!1&&(i.clearColor(lt,dt,Ht,Xt),K.copy(At))},reset:function(){F=!1,Et=null,K.set(-1,0,0,0)}}}function n(){let F=!1,At=!1,Et=null,K=null,lt=null;return{setReversed:function(dt){if(At!==dt){let Ht=t.get("EXT_clip_control");dt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),At=dt;let Xt=lt;lt=null,this.setClear(Xt)}},getReversed:function(){return At},setTest:function(dt){dt?k(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(dt){Et!==dt&&!F&&(i.depthMask(dt),Et=dt)},setFunc:function(dt){if(At&&(dt=ky[dt]),K!==dt){switch(dt){case bc:i.depthFunc(i.NEVER);break;case Sc:i.depthFunc(i.ALWAYS);break;case wc:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case Tc:i.depthFunc(i.EQUAL);break;case Ac:i.depthFunc(i.GEQUAL);break;case Ec:i.depthFunc(i.GREATER);break;case Cc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=dt}},setLocked:function(dt){F=dt},setClear:function(dt){lt!==dt&&(At&&(dt=1-dt),i.clearDepth(dt),lt=dt)},reset:function(){F=!1,Et=null,K=null,lt=null,At=!1}}}function s(){let F=!1,At=null,Et=null,K=null,lt=null,dt=null,Ht=null,Xt=null,_e=null;return{setTest:function(Ft){F||(Ft?k(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(Ft){At!==Ft&&!F&&(i.stencilMask(Ft),At=Ft)},setFunc:function(Ft,Te,ee){(Et!==Ft||K!==Te||lt!==ee)&&(i.stencilFunc(Ft,Te,ee),Et=Ft,K=Te,lt=ee)},setOp:function(Ft,Te,ee){(dt!==Ft||Ht!==Te||Xt!==ee)&&(i.stencilOp(Ft,Te,ee),dt=Ft,Ht=Te,Xt=ee)},setLocked:function(Ft){F=Ft},setClear:function(Ft){_e!==Ft&&(i.clearStencil(Ft),_e=Ft)},reset:function(){F=!1,At=null,Et=null,K=null,lt=null,dt=null,Ht=null,Xt=null,_e=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,T=null,M=null,C=new ue(0,0,0),R=0,S=!1,w=null,I=null,N=null,D=null,H=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,J=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=J>=2);let it=null,at={},ft=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),Nt=new We().fromArray(ft),zt=new We().fromArray(Ot);function Ct(F,At,Et,K){let lt=new Uint8Array(4),dt=i.createTexture();i.bindTexture(F,dt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<Et;Ht++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(At+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return dt}let O={};O[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),k(i.DEPTH_TEST),a.setFunc(Xs),ct(!1),Q(Ah),k(i.CULL_FACE),xt(ss);function k(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function nt(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Mt(F,At){return h[F]!==At?(i.bindFramebuffer(F,At),h[F]=At,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=At),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=At),!0):!1}function mt(F,At){let Et=d,K=!1;if(F){Et=f.get(At),Et===void 0&&(Et=[],f.set(At,Et));let lt=F.textures;if(Et.length!==lt.length||Et[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Ht=lt.length;dt<Ht;dt++)Et[dt]=i.COLOR_ATTACHMENT0+dt;Et.length=lt.length,K=!0}}else Et[0]!==i.BACK&&(Et[0]=i.BACK,K=!0);K&&i.drawBuffers(Et)}function vt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let Zt={[ws]:i.FUNC_ADD,[df]:i.FUNC_SUBTRACT,[pf]:i.FUNC_REVERSE_SUBTRACT};Zt[mf]=i.MIN,Zt[gf]=i.MAX;let U={[xf]:i.ZERO,[yf]:i.ONE,[_f]:i.SRC_COLOR,[Ja]:i.SRC_ALPHA,[Tf]:i.SRC_ALPHA_SATURATE,[Sf]:i.DST_COLOR,[Mf]:i.DST_ALPHA,[vf]:i.ONE_MINUS_SRC_COLOR,[Qa]:i.ONE_MINUS_SRC_ALPHA,[wf]:i.ONE_MINUS_DST_COLOR,[bf]:i.ONE_MINUS_DST_ALPHA,[Af]:i.CONSTANT_COLOR,[Ef]:i.ONE_MINUS_CONSTANT_COLOR,[Cf]:i.CONSTANT_ALPHA,[Rf]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(F,At,Et,K,lt,dt,Ht,Xt,_e,Ft){if(F===ss){x===!0&&(nt(i.BLEND),x=!1);return}if(x===!1&&(k(i.BLEND),x=!0),F!==ff){if(F!==m||Ft!==S){if((p!==ws||_!==ws)&&(i.blendEquation(i.FUNC_ADD),p=ws,_=ws),Ft)switch(F){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ch:i.blendFunc(i.ONE,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ch:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}v=null,y=null,T=null,M=null,C.set(0,0,0),R=0,m=F,S=Ft}return}lt=lt||At,dt=dt||Et,Ht=Ht||K,(At!==p||lt!==_)&&(i.blendEquationSeparate(Zt[At],Zt[lt]),p=At,_=lt),(Et!==v||K!==y||dt!==T||Ht!==M)&&(i.blendFuncSeparate(U[Et],U[K],U[dt],U[Ht]),v=Et,y=K,T=dt,M=Ht),(Xt.equals(C)===!1||_e!==R)&&(i.blendColor(Xt.r,Xt.g,Xt.b,_e),C.copy(Xt),R=_e),m=F,S=!1}function gt(F,At){F.side===Qn?nt(i.CULL_FACE):k(i.CULL_FACE);let Et=F.side===Dn;At&&(Et=!Et),ct(Et),F.blending===Ws&&F.transparent===!1?xt(ss):xt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let K=F.stencilWrite;o.setTest(K),K&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),tt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(F){w!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),w=F)}function Q(F){F!==lf?(k(i.CULL_FACE),F!==I&&(F===Ah?i.cullFace(i.BACK):F===hf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),I=F}function pt(F){F!==N&&(G&&i.lineWidth(F),N=F)}function tt(F,At,Et){F?(k(i.POLYGON_OFFSET_FILL),(D!==At||H!==Et)&&(i.polygonOffset(At,Et),D=At,H=Et)):nt(i.POLYGON_OFFSET_FILL)}function ot(F){F?k(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function Pt(F){F===void 0&&(F=i.TEXTURE0+B-1),it!==F&&(i.activeTexture(F),it=F)}function It(F,At,Et){Et===void 0&&(it===null?Et=i.TEXTURE0+B-1:Et=it);let K=at[Et];K===void 0&&(K={type:void 0,texture:void 0},at[Et]=K),(K.type!==F||K.texture!==At)&&(it!==Et&&(i.activeTexture(Et),it=Et),i.bindTexture(F,At||O[F]),K.type=F,K.texture=At)}function A(){let F=at[it];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function P(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function z(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(F){Nt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Nt.copy(F))}function Vt(F){zt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),zt.copy(F))}function Ut(F,At){let Et=l.get(At);Et===void 0&&(Et=new WeakMap,l.set(At,Et));let K=Et.get(F);K===void 0&&(K=i.getUniformBlockIndex(At,F.name),Et.set(F,K))}function bt(F,At){let K=l.get(At).get(F);c.get(At)!==K&&(i.uniformBlockBinding(At,K,F.__bindingPointIndex),c.set(At,K))}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},it=null,at={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,T=null,M=null,C=new ue(0,0,0),R=0,S=!1,w=null,I=null,N=null,D=null,H=null,Nt.set(0,0,i.canvas.width,i.canvas.height),zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:k,disable:nt,bindFramebuffer:Mt,drawBuffers:mt,useProgram:vt,setBlending:xt,setMaterial:gt,setFlipSided:ct,setCullFace:Q,setLineWidth:pt,setPolygonOffset:tt,setScissorTest:ot,activeTexture:Pt,bindTexture:It,unbindTexture:A,compressedTexImage2D:b,compressedTexImage3D:V,texImage2D:Tt,texImage3D:st,updateUBOMapping:Ut,uniformBlockBinding:bt,texStorage2D:Y,texStorage3D:yt,texSubImage2D:P,texSubImage3D:X,compressedTexSubImage2D:z,compressedTexSubImage3D:ut,scissor:_t,viewport:Vt,reset:wt}}function Gy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new kt,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return d?new OffscreenCanvas(A,b):Io("canvas")}function x(A,b,V){let P=1,X=It(A);if((X.width>V||X.height>V)&&(P=V/Math.max(X.width,X.height)),P<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let z=Math.floor(P*X.width),ut=Math.floor(P*X.height);h===void 0&&(h=g(z,ut));let Y=b?g(z,ut):h;return Y.width=z,Y.height=ut,Y.getContext("2d").drawImage(A,0,0,z,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+z+"x"+ut+")."),Y}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(A,b,V,P,X=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let z=b;if(b===i.RED&&(V===i.FLOAT&&(z=i.R32F),V===i.HALF_FLOAT&&(z=i.R16F),V===i.UNSIGNED_BYTE&&(z=i.R8)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(z=i.R8UI),V===i.UNSIGNED_SHORT&&(z=i.R16UI),V===i.UNSIGNED_INT&&(z=i.R32UI),V===i.BYTE&&(z=i.R8I),V===i.SHORT&&(z=i.R16I),V===i.INT&&(z=i.R32I)),b===i.RG&&(V===i.FLOAT&&(z=i.RG32F),V===i.HALF_FLOAT&&(z=i.RG16F),V===i.UNSIGNED_BYTE&&(z=i.RG8)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(z=i.RG8UI),V===i.UNSIGNED_SHORT&&(z=i.RG16UI),V===i.UNSIGNED_INT&&(z=i.RG32UI),V===i.BYTE&&(z=i.RG8I),V===i.SHORT&&(z=i.RG16I),V===i.INT&&(z=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(z=i.RGB16UI),V===i.UNSIGNED_INT&&(z=i.RGB32UI),V===i.BYTE&&(z=i.RGB8I),V===i.SHORT&&(z=i.RGB16I),V===i.INT&&(z=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(z=i.RGBA16UI),V===i.UNSIGNED_INT&&(z=i.RGBA32UI),V===i.BYTE&&(z=i.RGBA8I),V===i.SHORT&&(z=i.RGBA16I),V===i.INT&&(z=i.RGBA32I)),b===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(z=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(z=i.R11F_G11F_B10F)),b===i.RGBA){let ut=X?Co:Ne.getTransfer(P);V===i.FLOAT&&(z=i.RGBA32F),V===i.HALF_FLOAT&&(z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(z=ut===Xe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(z=i.RGB5_A1)}return(z===i.R16F||z===i.R32F||z===i.RG16F||z===i.RG32F||z===i.RGBA16F||z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function _(A,b){let V;return A?b===null||b===Ds||b===Zr?V=i.DEPTH24_STENCIL8:b===Di?V=i.DEPTH32F_STENCIL8:b===Yr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ds||b===Zr?V=i.DEPTH_COMPONENT24:b===Di?V=i.DEPTH_COMPONENT32F:b===Yr&&(V=i.DEPTH_COMPONENT16),V}function T(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Zn&&A.minFilter!==cn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function M(A){let b=A.target;b.removeEventListener("dispose",M),R(b),b.isVideoTexture&&u.delete(b)}function C(A){let b=A.target;b.removeEventListener("dispose",C),w(b)}function R(A){let b=n.get(A);if(b.__webglInit===void 0)return;let V=A.source,P=f.get(V);if(P){let X=P[b.__cacheKey];X.usedTimes--,X.usedTimes===0&&S(A),Object.keys(P).length===0&&f.delete(V)}n.remove(A)}function S(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let V=A.source,P=f.get(V);delete P[b.__cacheKey],a.memory.textures--}function w(A){let b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let P=0;P<6;P++){if(Array.isArray(b.__webglFramebuffer[P]))for(let X=0;X<b.__webglFramebuffer[P].length;X++)i.deleteFramebuffer(b.__webglFramebuffer[P][X]);else i.deleteFramebuffer(b.__webglFramebuffer[P]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[P])}else{if(Array.isArray(b.__webglFramebuffer))for(let P=0;P<b.__webglFramebuffer.length;P++)i.deleteFramebuffer(b.__webglFramebuffer[P]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let P=0;P<b.__webglColorRenderbuffer.length;P++)b.__webglColorRenderbuffer[P]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[P]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let V=A.textures;for(let P=0,X=V.length;P<X;P++){let z=n.get(V[P]);z.__webglTexture&&(i.deleteTexture(z.__webglTexture),a.memory.textures--),n.remove(V[P])}n.remove(A)}let I=0;function N(){I=0}function D(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function H(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function B(A,b){let V=n.get(A);if(A.isVideoTexture&&ot(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let P=A.image;if(P===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(P.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(V,A,b);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function G(A,b){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){O(V,A,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function J(A,b){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){O(V,A,b);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function W(A,b){let V=n.get(A);if(A.version>0&&V.__version!==A.version){k(V,A,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}let it={[Ts]:i.REPEAT,[Ss]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},at={[Zn]:i.NEAREST,[Of]:i.NEAREST_MIPMAP_NEAREST,[ta]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Lc]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},ft={[Gf]:i.NEVER,[Zf]:i.ALWAYS,[Hf]:i.LESS,[zh]:i.LEQUAL,[Wf]:i.EQUAL,[qf]:i.GEQUAL,[Xf]:i.GREATER,[Yf]:i.NOTEQUAL};function Ot(A,b){if(b.type===Di&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===cn||b.magFilter===Lc||b.magFilter===ta||b.magFilter===Fn||b.minFilter===cn||b.minFilter===Lc||b.minFilter===ta||b.minFilter===Fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,it[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,it[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,it[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,at[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,at[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ft[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Zn||b.minFilter!==ta&&b.minFilter!==Fn||b.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Nt(A,b){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",M));let P=b.source,X=f.get(P);X===void 0&&(X={},f.set(P,X));let z=H(b);if(z!==A.__cacheKey){X[z]===void 0&&(X[z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),X[z].usedTimes++;let ut=X[A.__cacheKey];ut!==void 0&&(X[A.__cacheKey].usedTimes--,ut.usedTimes===0&&S(b)),A.__cacheKey=z,A.__webglTexture=X[z].texture}return V}function zt(A,b,V){return Math.floor(Math.floor(A/V)/b)}function Ct(A,b,V,P){let z=A.updateRanges;if(z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,V,P,b.data);else{z.sort((st,_t)=>st.start-_t.start);let ut=0;for(let st=1;st<z.length;st++){let _t=z[ut],Vt=z[st],Ut=_t.start+_t.count,bt=zt(Vt.start,b.width,4),wt=zt(_t.start,b.width,4);Vt.start<=Ut+1&&bt===wt&&zt(Vt.start+Vt.count-1,b.width,4)===bt?_t.count=Math.max(_t.count,Vt.start+Vt.count-_t.start):(++ut,z[ut]=Vt)}z.length=ut+1;let Y=i.getParameter(i.UNPACK_ROW_LENGTH),yt=i.getParameter(i.UNPACK_SKIP_PIXELS),Tt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let st=0,_t=z.length;st<_t;st++){let Vt=z[st],Ut=Math.floor(Vt.start/4),bt=Math.ceil(Vt.count/4),wt=Ut%b.width,F=Math.floor(Ut/b.width),At=bt,Et=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,wt,F,At,Et,V,P,b.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Y),i.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function O(A,b,V){let P=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(P=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(P=i.TEXTURE_3D);let X=Nt(A,b),z=b.source;e.bindTexture(P,A.__webglTexture,i.TEXTURE0+V);let ut=n.get(z);if(z.version!==ut.__version||X===!0){e.activeTexture(i.TEXTURE0+V);let Y=Ne.getPrimaries(Ne.workingColorSpace),yt=b.colorSpace===os?null:Ne.getPrimaries(b.colorSpace),Tt=b.colorSpace===os||Y===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let st=x(b.image,!1,s.maxTextureSize);st=Pt(b,st);let _t=r.convert(b.format,b.colorSpace),Vt=r.convert(b.type),Ut=y(b.internalFormat,_t,Vt,b.colorSpace,b.isVideoTexture);Ot(P,b);let bt,wt=b.mipmaps,F=b.isVideoTexture!==!0,At=ut.__version===void 0||X===!0,Et=z.dataReady,K=T(b,st);if(b.isDepthTexture)Ut=_(b.format===Jr,b.type),At&&(F?e.texStorage2D(i.TEXTURE_2D,1,Ut,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Ut,st.width,st.height,0,_t,Vt,null));else if(b.isDataTexture)if(wt.length>0){F&&At&&e.texStorage2D(i.TEXTURE_2D,K,Ut,wt[0].width,wt[0].height);for(let lt=0,dt=wt.length;lt<dt;lt++)bt=wt[lt],F?Et&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,bt.width,bt.height,_t,Vt,bt.data):e.texImage2D(i.TEXTURE_2D,lt,Ut,bt.width,bt.height,0,_t,Vt,bt.data);b.generateMipmaps=!1}else F?(At&&e.texStorage2D(i.TEXTURE_2D,K,Ut,st.width,st.height),Et&&Ct(b,st,_t,Vt)):e.texImage2D(i.TEXTURE_2D,0,Ut,st.width,st.height,0,_t,Vt,st.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){F&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,K,Ut,wt[0].width,wt[0].height,st.depth);for(let lt=0,dt=wt.length;lt<dt;lt++)if(bt=wt[lt],b.format!==Kn)if(_t!==null)if(F){if(Et)if(b.layerUpdates.size>0){let Ht=qh(bt.width,bt.height,b.format,b.type);for(let Xt of b.layerUpdates){let _e=bt.data.subarray(Xt*Ht/bt.data.BYTES_PER_ELEMENT,(Xt+1)*Ht/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,Xt,bt.width,bt.height,1,_t,_e)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,bt.width,bt.height,st.depth,_t,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,Ut,bt.width,bt.height,st.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,bt.width,bt.height,st.depth,_t,Vt,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,Ut,bt.width,bt.height,st.depth,0,_t,Vt,bt.data)}else{F&&At&&e.texStorage2D(i.TEXTURE_2D,K,Ut,wt[0].width,wt[0].height);for(let lt=0,dt=wt.length;lt<dt;lt++)bt=wt[lt],b.format!==Kn?_t!==null?F?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,bt.width,bt.height,_t,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,Ut,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Et&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,bt.width,bt.height,_t,Vt,bt.data):e.texImage2D(i.TEXTURE_2D,lt,Ut,bt.width,bt.height,0,_t,Vt,bt.data)}else if(b.isDataArrayTexture)if(F){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,K,Ut,st.width,st.height,st.depth),Et)if(b.layerUpdates.size>0){let lt=qh(st.width,st.height,b.format,b.type);for(let dt of b.layerUpdates){let Ht=st.data.subarray(dt*lt/st.data.BYTES_PER_ELEMENT,(dt+1)*lt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,dt,st.width,st.height,1,_t,Vt,Ht)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,_t,Vt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,st.width,st.height,st.depth,0,_t,Vt,st.data);else if(b.isData3DTexture)F?(At&&e.texStorage3D(i.TEXTURE_3D,K,Ut,st.width,st.height,st.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,_t,Vt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,st.width,st.height,st.depth,0,_t,Vt,st.data);else if(b.isFramebufferTexture){if(At)if(F)e.texStorage2D(i.TEXTURE_2D,K,Ut,st.width,st.height);else{let lt=st.width,dt=st.height;for(let Ht=0;Ht<K;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,Ut,lt,dt,0,_t,Vt,null),lt>>=1,dt>>=1}}else if(wt.length>0){if(F&&At){let lt=It(wt[0]);e.texStorage2D(i.TEXTURE_2D,K,Ut,lt.width,lt.height)}for(let lt=0,dt=wt.length;lt<dt;lt++)bt=wt[lt],F?Et&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,_t,Vt,bt):e.texImage2D(i.TEXTURE_2D,lt,Ut,_t,Vt,bt);b.generateMipmaps=!1}else if(F){if(At){let lt=It(st);e.texStorage2D(i.TEXTURE_2D,K,Ut,lt.width,lt.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Vt,st)}else e.texImage2D(i.TEXTURE_2D,0,Ut,_t,Vt,st);m(b)&&p(P),ut.__version=z.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function k(A,b,V){if(b.image.length!==6)return;let P=Nt(A,b),X=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+V);let z=n.get(X);if(X.version!==z.__version||P===!0){e.activeTexture(i.TEXTURE0+V);let ut=Ne.getPrimaries(Ne.workingColorSpace),Y=b.colorSpace===os?null:Ne.getPrimaries(b.colorSpace),yt=b.colorSpace===os||ut===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Tt=b.isCompressedTexture||b.image[0].isCompressedTexture,st=b.image[0]&&b.image[0].isDataTexture,_t=[];for(let dt=0;dt<6;dt++)!Tt&&!st?_t[dt]=x(b.image[dt],!0,s.maxCubemapSize):_t[dt]=st?b.image[dt].image:b.image[dt],_t[dt]=Pt(b,_t[dt]);let Vt=_t[0],Ut=r.convert(b.format,b.colorSpace),bt=r.convert(b.type),wt=y(b.internalFormat,Ut,bt,b.colorSpace),F=b.isVideoTexture!==!0,At=z.__version===void 0||P===!0,Et=X.dataReady,K=T(b,Vt);Ot(i.TEXTURE_CUBE_MAP,b);let lt;if(Tt){F&&At&&e.texStorage2D(i.TEXTURE_CUBE_MAP,K,wt,Vt.width,Vt.height);for(let dt=0;dt<6;dt++){lt=_t[dt].mipmaps;for(let Ht=0;Ht<lt.length;Ht++){let Xt=lt[Ht];b.format!==Kn?Ut!==null?F?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,0,0,Xt.width,Xt.height,Ut,Xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,wt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,0,0,Xt.width,Xt.height,Ut,bt,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,wt,Xt.width,Xt.height,0,Ut,bt,Xt.data)}}}else{if(lt=b.mipmaps,F&&At){lt.length>0&&K++;let dt=It(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,K,wt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(st){F?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,_t[dt].width,_t[dt].height,Ut,bt,_t[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,wt,_t[dt].width,_t[dt].height,0,Ut,bt,_t[dt].data);for(let Ht=0;Ht<lt.length;Ht++){let _e=lt[Ht].image[dt].image;F?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,0,0,_e.width,_e.height,Ut,bt,_e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,wt,_e.width,_e.height,0,Ut,bt,_e.data)}}else{F?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Ut,bt,_t[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,wt,Ut,bt,_t[dt]);for(let Ht=0;Ht<lt.length;Ht++){let Xt=lt[Ht];F?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,0,0,Ut,bt,Xt.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,wt,Ut,bt,Xt.image[dt])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),z.__version=X.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function nt(A,b,V,P,X,z){let ut=r.convert(V.format,V.colorSpace),Y=r.convert(V.type),yt=y(V.internalFormat,ut,Y,V.colorSpace),Tt=n.get(b),st=n.get(V);if(st.__renderTarget=b,!Tt.__hasExternalTextures){let _t=Math.max(1,b.width>>z),Vt=Math.max(1,b.height>>z);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?e.texImage3D(X,z,yt,_t,Vt,b.depth,0,ut,Y,null):e.texImage2D(X,z,yt,_t,Vt,0,ut,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),tt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,P,X,st.__webglTexture,0,pt(b)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,P,X,st.__webglTexture,z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(A,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){let P=b.depthTexture,X=P&&P.isDepthTexture?P.type:null,z=_(b.stencilBuffer,X),ut=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=pt(b);tt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Y,z,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,z,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,A)}else{let P=b.textures;for(let X=0;X<P.length;X++){let z=P[X],ut=r.convert(z.format,z.colorSpace),Y=r.convert(z.type),yt=y(z.internalFormat,ut,Y,z.colorSpace),Tt=pt(b);V&&tt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,yt,b.width,b.height):tt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,yt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,yt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let P=n.get(b.depthTexture);P.__renderTarget=b,(!P.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),B(b.depthTexture,0);let X=P.__webglTexture,z=pt(b);if(b.depthTexture.format===Fr)tt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0);else if(b.depthTexture.format===Jr)tt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0);else throw new Error("Unknown depthTexture format")}function vt(A){let b=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let P=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),P){let X=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,P.removeEventListener("dispose",X)};P.addEventListener("dispose",X),b.__depthDisposeCallback=X}b.__boundDepthTexture=P}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let P=A.texture.mipmaps;P&&P.length>0?mt(b.__webglFramebuffer[0],A):mt(b.__webglFramebuffer,A)}else if(V){b.__webglDepthbuffer=[];for(let P=0;P<6;P++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[P]),b.__webglDepthbuffer[P]===void 0)b.__webglDepthbuffer[P]=i.createRenderbuffer(),Mt(b.__webglDepthbuffer[P],A,!1);else{let X=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=b.__webglDepthbuffer[P];i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,z)}}else{let P=A.texture.mipmaps;if(P&&P.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Mt(b.__webglDepthbuffer,A,!1);else{let X=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,z)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(A,b,V){let P=n.get(A);b!==void 0&&nt(P.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&vt(A)}function U(A){let b=A.texture,V=n.get(A),P=n.get(b);A.addEventListener("dispose",C);let X=A.textures,z=A.isWebGLCubeRenderTarget===!0,ut=X.length>1;if(ut||(P.__webglTexture===void 0&&(P.__webglTexture=i.createTexture()),P.__version=b.version,a.memory.textures++),z){V.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[Y]=[];for(let yt=0;yt<b.mipmaps.length;yt++)V.__webglFramebuffer[Y][yt]=i.createFramebuffer()}else V.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let Y=0;Y<b.mipmaps.length;Y++)V.__webglFramebuffer[Y]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ut)for(let Y=0,yt=X.length;Y<yt;Y++){let Tt=n.get(X[Y]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&tt(A)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Y=0;Y<X.length;Y++){let yt=X[Y];V.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Y]);let Tt=r.convert(yt.format,yt.colorSpace),st=r.convert(yt.type),_t=y(yt.internalFormat,Tt,st,yt.colorSpace,A.isXRRenderTarget===!0),Vt=pt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,_t,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,V.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Mt(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(z){e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture),Ot(i.TEXTURE_CUBE_MAP,b);for(let Y=0;Y<6;Y++)if(b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)nt(V.__webglFramebuffer[Y][yt],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,yt);else nt(V.__webglFramebuffer[Y],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ut){for(let Y=0,yt=X.length;Y<yt;Y++){let Tt=X[Y],st=n.get(Tt),_t=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(_t=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,st.__webglTexture),Ot(_t,Tt),nt(V.__webglFramebuffer,A,Tt,i.COLOR_ATTACHMENT0+Y,_t,0),m(Tt)&&p(_t)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,P.__webglTexture),Ot(Y,b),b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)nt(V.__webglFramebuffer[yt],A,b,i.COLOR_ATTACHMENT0,Y,yt);else nt(V.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,Y,0);m(b)&&p(Y),e.unbindTexture()}A.depthBuffer&&vt(A)}function xt(A){let b=A.textures;for(let V=0,P=b.length;V<P;V++){let X=b[V];if(m(X)){let z=v(A),ut=n.get(X).__webglTexture;e.bindTexture(z,ut),p(z),e.unbindTexture()}}}let gt=[],ct=[];function Q(A){if(A.samples>0){if(tt(A)===!1){let b=A.textures,V=A.width,P=A.height,X=i.COLOR_BUFFER_BIT,z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(A),Y=b.length>1;if(Y)for(let Tt=0;Tt<b.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer);let yt=A.texture.mipmaps;yt&&yt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let Tt=0;Tt<b.length;Tt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[Tt]);let st=n.get(b[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,V,P,0,0,V,P,X,i.NEAREST),c===!0&&(gt.length=0,ct.length=0,gt.push(i.COLOR_ATTACHMENT0+Tt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(gt.push(z),ct.push(z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ct)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let Tt=0;Tt<b.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[Tt]);let st=n.get(b[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function pt(A){return Math.min(s.maxSamples,A.samples)}function tt(A){let b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ot(A){let b=a.render.frame;u.get(A)!==b&&(u.set(A,b),A.update())}function Pt(A,b){let V=A.colorSpace,P=A.format,X=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==Ys&&V!==os&&(Ne.getTransfer(V)===Xe?(P!==Kn||X!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function It(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=N,this.setTexture2D=B,this.setTexture2DArray=G,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=Zt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=tt}function Hy(i,t){function e(n,s=os){let r,a=Ne.getTransfer(s);if(n===Pi)return i.UNSIGNED_BYTE;if(n===Nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dh)return i.BYTE;if(n===Lh)return i.SHORT;if(n===Yr)return i.UNSIGNED_SHORT;if(n===Uc)return i.INT;if(n===Ds)return i.UNSIGNED_INT;if(n===Di)return i.FLOAT;if(n===qr)return i.HALF_FLOAT;if(n===Fh)return i.ALPHA;if(n===Bh)return i.RGB;if(n===Kn)return i.RGBA;if(n===Fr)return i.DEPTH_COMPONENT;if(n===Jr)return i.DEPTH_STENCIL;if(n===Bc)return i.RED;if(n===Oc)return i.RED_INTEGER;if(n===Oh)return i.RG;if(n===zc)return i.RG_INTEGER;if(n===kc)return i.RGBA_INTEGER;if(n===ea||n===na||n===ia||n===sa)if(a===Xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Gc||n===Hc||n===Wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xc||n===Yc||n===qc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xc||n===Yc)return a===Xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zc||n===Jc||n===Qc||n===Kc||n===jc||n===$c||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$c)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cl||n===ll||n===hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===cl)return a===Xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ul||n===fl||n===dl||n===pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xy=`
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

}`,ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Oo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ri({vertexShader:Wy,fragmentShader:Xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},au=class extends ns{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new ou,p={},v=e.getContextAttributes(),y=null,_=null,T=[],M=[],C=new kt,R=null,S=new kn;S.viewport=new We;let w=new kn;w.viewport=new We;let I=[S,w],N=new Mc,D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let k=T[O];return k===void 0&&(k=new Vr,T[O]=k),k.getTargetRaySpace()},this.getControllerGrip=function(O){let k=T[O];return k===void 0&&(k=new Vr,T[O]=k),k.getGripSpace()},this.getHand=function(O){let k=T[O];return k===void 0&&(k=new Vr,T[O]=k),k.getHandSpace()};function B(O){let k=M.indexOf(O.inputSource);if(k===-1)return;let nt=T[k];nt!==void 0&&(nt.update(O.inputSource,O.frame,l||a),nt.dispatchEvent({type:O.type,data:O.inputSource}))}function G(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",J);for(let O=0;O<T.length;O++){let k=M[O];k!==null&&(M[O]=null,T[O].disconnect(k))}D=null,H=null,m.reset();for(let O in p)delete p[O];t.setRenderTarget(y),d=null,f=null,h=null,s=null,_=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",G),s.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,Mt=null,mt=null;v.depth&&(mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=v.stencil?Jr:Fr,Mt=v.stencil?Zr:Ds);let vt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(vt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new zi(f.textureWidth,f.textureHeight,{format:Kn,type:Pi,depthTexture:new Bo(f.textureWidth,f.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let nt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new zi(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(O){for(let k=0;k<O.removed.length;k++){let nt=O.removed[k],Mt=M.indexOf(nt);Mt>=0&&(M[Mt]=null,T[Mt].disconnect(nt))}for(let k=0;k<O.added.length;k++){let nt=O.added[k],Mt=M.indexOf(nt);if(Mt===-1){for(let vt=0;vt<T.length;vt++)if(vt>=M.length){M.push(nt),Mt=vt;break}else if(M[vt]===null){M[vt]=nt,Mt=vt;break}if(Mt===-1)break}let mt=T[Mt];mt&&mt.connect(nt)}}let W=new L,it=new L;function at(O,k,nt){W.setFromMatrixPosition(k.matrixWorld),it.setFromMatrixPosition(nt.matrixWorld);let Mt=W.distanceTo(it),mt=k.projectionMatrix.elements,vt=nt.projectionMatrix.elements,Zt=mt[14]/(mt[10]-1),U=mt[14]/(mt[10]+1),xt=(mt[9]+1)/mt[5],gt=(mt[9]-1)/mt[5],ct=(mt[8]-1)/mt[0],Q=(vt[8]+1)/vt[0],pt=Zt*ct,tt=Zt*Q,ot=Mt/(-ct+Q),Pt=ot*-ct;if(k.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Pt),O.translateZ(ot),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),mt[10]===-1)O.projectionMatrix.copy(k.projectionMatrix),O.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let It=Zt+ot,A=U+ot,b=pt-Pt,V=tt+(Mt-Pt),P=xt*U/A*It,X=gt*U/A*It;O.projectionMatrix.makePerspective(b,V,P,X,It,A),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function ft(O,k){k===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(k.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let k=O.near,nt=O.far;m.texture!==null&&(m.depthNear>0&&(k=m.depthNear),m.depthFar>0&&(nt=m.depthFar)),N.near=w.near=S.near=k,N.far=w.far=S.far=nt,(D!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),D=N.near,H=N.far),N.layers.mask=O.layers.mask|6,S.layers.mask=N.layers.mask&3,w.layers.mask=N.layers.mask&5;let Mt=O.parent,mt=N.cameras;ft(N,Mt);for(let vt=0;vt<mt.length;vt++)ft(mt[vt],Mt);mt.length===2?at(N,S,w):N.projectionMatrix.copy(S.projectionMatrix),Ot(O,N,Mt)};function Ot(O,k,nt){nt===null?O.matrix.copy(k.matrixWorld):(O.matrix.copy(nt.matrixWorld),O.matrix.invert(),O.matrix.multiply(k.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(k.projectionMatrix),O.projectionMatrixInverse.copy(k.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Br*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(O){c=O,f!==null&&(f.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(O){return p[O]};let Nt=null;function zt(O,k){if(u=k.getViewerPose(l||a),g=k,u!==null){let nt=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Mt=!1;nt.length!==N.cameras.length&&(N.cameras.length=0,Mt=!0);for(let U=0;U<nt.length;U++){let xt=nt[U],gt=null;if(d!==null)gt=d.getViewport(xt);else{let Q=h.getViewSubImage(f,xt);gt=Q.viewport,U===0&&(t.setRenderTargetTextures(_,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(_))}let ct=I[U];ct===void 0&&(ct=new kn,ct.layers.enable(U),ct.viewport=new We,I[U]=ct),ct.matrix.fromArray(xt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(xt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(gt.x,gt.y,gt.width,gt.height),U===0&&(N.matrix.copy(ct.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Mt===!0&&N.cameras.push(ct)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let U=h.getDepthInformation(nt[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let U=0;U<nt.length;U++){let xt=nt[U].camera;if(xt){let gt=p[xt];gt||(gt=new Oo,p[xt]=gt);let ct=h.getCameraImage(xt);gt.sourceTexture=ct}}}}for(let nt=0;nt<T.length;nt++){let Mt=M[nt],mt=T[nt];Mt!==null&&mt!==void 0&&mt.update(Mt,k,l||a)}Nt&&Nt(O,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),g=null}let Ct=new Ed;Ct.setAnimationLoop(zt),this.setAnimationLoop=function(O){Nt=O},this.dispose=function(){}}},cr=new _n,Yy=new ge;function qy(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Hh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,v,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Dn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Dn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,cr.copy(_),cr.x*=-1,cr.y*=-1,cr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),m.envMapRotation.value.setFromMatrix4(Yy.makeRotationFromEuler(cr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Dn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zy(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function l(v,y){let _=s[v.id];_===void 0&&(g(v),_=u(v),s[v.id]=_,v.addEventListener("dispose",m));let T=y.program;n.updateUBOMapping(v,T);let M=t.render.frame;r[v.id]!==M&&(f(v),r[v.id]=M)}function u(v){let y=h();v.__bindingPointIndex=y;let _=i.createBuffer(),T=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function h(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,C=_.length;M<C;M++){let R=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,w=R.length;S<w;S++){let I=R[S];if(d(I,M,S,T)===!0){let N=I.__offset,D=Array.isArray(I.value)?I.value:[I.value],H=0;for(let B=0;B<D.length;B++){let G=D[B],J=x(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,N+H,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,H),H+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,_,T){let M=v.value,C=y+"_"+_;if(T[C]===void 0)return typeof M=="number"||typeof M=="boolean"?T[C]=M:T[C]=M.clone(),!0;{let R=T[C];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return T[C]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function g(v){let y=v.uniforms,_=0,T=16;for(let C=0,R=y.length;C<R;C++){let S=Array.isArray(y[C])?y[C]:[y[C]];for(let w=0,I=S.length;w<I;w++){let N=S[w],D=Array.isArray(N.value)?N.value:[N.value];for(let H=0,B=D.length;H<B;H++){let G=D[H],J=x(G),W=_%T,it=W%J.boundary,at=W+it;_+=it,at!==0&&T-at<J.storage&&(_+=T-at),N.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=J.storage}}}let M=_%T;return M>0&&(_+=T-M),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var vl=class{constructor(t={}){let{canvas:e=Jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=Fe;let M=0,C=0,R=null,S=-1,w=null,I=new We,N=new We,D=null,H=new ue(0),B=0,G=e.width,J=e.height,W=1,it=null,at=null,ft=new We(0,0,G,J),Ot=new We(0,0,G,J),Nt=!1,zt=new Hr,Ct=!1,O=!1,k=new ge,nt=new L,Mt=new We,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function Zt(){return R===null?W:1}let U=n;function xt(E,q){return e.getContext(E,q)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",K,!1),e.addEventListener("webglcontextcreationerror",lt,!1),U===null){let q="webgl2";if(U=xt(q,E),U===null)throw xt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let gt,ct,Q,pt,tt,ot,Pt,It,A,b,V,P,X,z,ut,Y,yt,Tt,st,_t,Vt,Ut,bt,wt;function F(){gt=new fx(U),gt.init(),Ut=new Hy(U,gt),ct=new rx(U,gt,t,Ut),Q=new Vy(U,gt),ct.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),pt=new mx(U),tt=new Cy,ot=new Gy(U,gt,Q,tt,ct,Ut,pt),Pt=new ax(_),It=new ux(_),A=new Mm(U),bt=new ix(U,A),b=new dx(U,A,pt,bt),V=new xx(U,b,A,pt),st=new gx(U,ct,ot),Y=new ox(tt),P=new Ey(_,Pt,It,gt,ct,bt,Y),X=new qy(_,tt),z=new Iy,ut=new Fy(gt),Tt=new nx(_,Pt,It,Q,V,d,c),yt=new zy(_,V,ct),wt=new Zy(U,pt,ct,Q),_t=new sx(U,gt,pt),Vt=new px(U,gt,pt),pt.programs=P.programs,_.capabilities=ct,_.extensions=gt,_.properties=tt,_.renderLists=z,_.shadowMap=yt,_.state=Q,_.info=pt}F();let At=new au(_,U);this.xr=At,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=gt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=gt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(G,J,!1))},this.getSize=function(E){return E.set(G,J)},this.setSize=function(E,q,rt=!0){if(At.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,J=q,e.width=Math.floor(E*W),e.height=Math.floor(q*W),rt===!0&&(e.style.width=E+"px",e.style.height=q+"px"),this.setViewport(0,0,E,q)},this.getDrawingBufferSize=function(E){return E.set(G*W,J*W).floor()},this.setDrawingBufferSize=function(E,q,rt){G=E,J=q,W=rt,e.width=Math.floor(E*rt),e.height=Math.floor(q*rt),this.setViewport(0,0,E,q)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(ft)},this.setViewport=function(E,q,rt,ht){E.isVector4?ft.set(E.x,E.y,E.z,E.w):ft.set(E,q,rt,ht),Q.viewport(I.copy(ft).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(Ot)},this.setScissor=function(E,q,rt,ht){E.isVector4?Ot.set(E.x,E.y,E.z,E.w):Ot.set(E,q,rt,ht),Q.scissor(N.copy(Ot).multiplyScalar(W).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(E){Q.setScissorTest(Nt=E)},this.setOpaqueSort=function(E){it=E},this.setTransparentSort=function(E){at=E},this.getClearColor=function(E){return E.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(E=!0,q=!0,rt=!0){let ht=0;if(E){let j=!1;if(R!==null){let Dt=R.texture.format;j=Dt===kc||Dt===zc||Dt===Oc}if(j){let Dt=R.texture.type,Yt=Dt===Pi||Dt===Ds||Dt===Yr||Dt===Zr||Dt===Nc||Dt===Fc,Gt=Tt.getClearColor(),Wt=Tt.getClearAlpha(),Kt=Gt.r,re=Gt.g,ie=Gt.b;Yt?(g[0]=Kt,g[1]=re,g[2]=ie,g[3]=Wt,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Kt,x[1]=re,x[2]=ie,x[3]=Wt,U.clearBufferiv(U.COLOR,0,x))}else ht|=U.COLOR_BUFFER_BIT}q&&(ht|=U.DEPTH_BUFFER_BIT),rt&&(ht|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",K,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),Tt.dispose(),z.dispose(),ut.dispose(),tt.dispose(),Pt.dispose(),It.dispose(),V.dispose(),bt.dispose(),wt.dispose(),P.dispose(),At.dispose(),At.removeEventListener("sessionstart",ee),At.removeEventListener("sessionend",rn),En.stop()};function Et(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function K(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=pt.autoReset,q=yt.enabled,rt=yt.autoUpdate,ht=yt.needsUpdate,j=yt.type;F(),pt.autoReset=E,yt.enabled=q,yt.autoUpdate=rt,yt.needsUpdate=ht,yt.type=j}function lt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function dt(E){let q=E.target;q.removeEventListener("dispose",dt),Ht(q)}function Ht(E){Xt(E),tt.remove(E)}function Xt(E){let q=tt.get(E).programs;q!==void 0&&(q.forEach(function(rt){P.releaseProgram(rt)}),E.isShaderMaterial&&P.releaseShaderCache(E))}this.renderBufferDirect=function(E,q,rt,ht,j,Dt){q===null&&(q=mt);let Yt=j.isMesh&&j.matrixWorld.determinant()<0,Gt=Bt(E,q,rt,ht,j);Q.setMaterial(ht,Yt);let Wt=rt.index,Kt=1;if(ht.wireframe===!0){if(Wt=b.getWireframeAttribute(rt),Wt===void 0)return;Kt=2}let re=rt.drawRange,ie=rt.attributes.position,pe=re.start*Kt,Ce=(re.start+re.count)*Kt;Dt!==null&&(pe=Math.max(pe,Dt.start*Kt),Ce=Math.min(Ce,(Dt.start+Dt.count)*Kt)),Wt!==null?(pe=Math.max(pe,0),Ce=Math.min(Ce,Wt.count)):ie!=null&&(pe=Math.max(pe,0),Ce=Math.min(Ce,ie.count));let Oe=Ce-pe;if(Oe<0||Oe===1/0)return;bt.setup(j,ht,Gt,rt,Wt);let qe,He=_t;if(Wt!==null&&(qe=A.get(Wt),He=Vt,He.setIndex(qe)),j.isMesh)ht.wireframe===!0?(Q.setLineWidth(ht.wireframeLinewidth*Zt()),He.setMode(U.LINES)):He.setMode(U.TRIANGLES);else if(j.isLine){let se=ht.linewidth;se===void 0&&(se=1),Q.setLineWidth(se*Zt()),j.isLineSegments?He.setMode(U.LINES):j.isLineLoop?He.setMode(U.LINE_LOOP):He.setMode(U.LINE_STRIP)}else j.isPoints?He.setMode(U.POINTS):j.isSprite&&He.setMode(U.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Or("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),He.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))He.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let se=j._multiDrawStarts,je=j._multiDrawCounts,Pe=j._multiDrawCount,fn=Wt?A.get(Wt).bytesPerElement:1,Bi=tt.get(ht).currentProgram.getUniforms();for(let In=0;In<Pe;In++)Bi.setValue(U,"_gl_DrawID",In),He.render(se[In]/fn,je[In])}else if(j.isInstancedMesh)He.renderInstances(pe,Oe,j.count);else if(rt.isInstancedBufferGeometry){let se=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,je=Math.min(rt.instanceCount,se);He.renderInstances(pe,Oe,je)}else He.render(pe,Oe)};function _e(E,q,rt){E.transparent===!0&&E.side===Qn&&E.forceSinglePass===!1?(E.side=Dn,E.needsUpdate=!0,Ue(E,q,rt),E.side=es,E.needsUpdate=!0,Ue(E,q,rt),E.side=Qn):Ue(E,q,rt)}this.compile=function(E,q,rt=null){rt===null&&(rt=E),p=ut.get(rt),p.init(q),y.push(p),rt.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),E!==rt&&E.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let ht=new Set;return E.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Dt=j.material;if(Dt)if(Array.isArray(Dt))for(let Yt=0;Yt<Dt.length;Yt++){let Gt=Dt[Yt];_e(Gt,rt,j),ht.add(Gt)}else _e(Dt,rt,j),ht.add(Dt)}),p=y.pop(),ht},this.compileAsync=function(E,q,rt=null){let ht=this.compile(E,q,rt);return new Promise(j=>{function Dt(){if(ht.forEach(function(Yt){tt.get(Yt).currentProgram.isReady()&&ht.delete(Yt)}),ht.size===0){j(E);return}setTimeout(Dt,10)}gt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Ft=null;function Te(E){Ft&&Ft(E)}function ee(){En.stop()}function rn(){En.start()}let En=new Ed;En.setAnimationLoop(Te),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(E){Ft=E,At.setAnimationLoop(E),E===null?En.stop():En.start()},At.addEventListener("sessionstart",ee),At.addEventListener("sessionend",rn),this.render=function(E,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(At.cameraAutoUpdate===!0&&At.updateCamera(q),q=At.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,q,R),p=ut.get(E,y.length),p.init(q),y.push(p),k.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),zt.setFromProjectionMatrix(k,Ei,q.reversedDepth),O=this.localClippingEnabled,Ct=Y.init(this.clippingPlanes,O),m=z.get(E,v.length),m.init(),v.push(m),At.enabled===!0&&At.isPresenting===!0){let Dt=_.xr.getDepthSensingMesh();Dt!==null&&gn(Dt,q,-1/0,_.sortObjects)}gn(E,q,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(it,at),vt=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,vt&&Tt.addToRenderList(m,E),this.info.render.frame++,Ct===!0&&Y.beginShadows();let rt=p.state.shadowsArray;yt.render(rt,E,q),Ct===!0&&Y.endShadows(),this.info.autoReset===!0&&this.info.reset();let ht=m.opaque,j=m.transmissive;if(p.setupLights(),q.isArrayCamera){let Dt=q.cameras;if(j.length>0)for(let Yt=0,Gt=Dt.length;Yt<Gt;Yt++){let Wt=Dt[Yt];Wi(ht,j,E,Wt)}vt&&Tt.render(E);for(let Yt=0,Gt=Dt.length;Yt<Gt;Yt++){let Wt=Dt[Yt];Cn(m,E,Wt,Wt.viewport)}}else j.length>0&&Wi(ht,j,E,q),vt&&Tt.render(E),Cn(m,E,q);R!==null&&C===0&&(ot.updateMultisampleRenderTarget(R),ot.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(_,E,q),bt.resetDefaultState(),S=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],Ct===!0&&Y.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function gn(E,q,rt,ht){if(E.visible===!1)return;if(E.layers.test(q.layers)){if(E.isGroup)rt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(q);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||zt.intersectsSprite(E)){ht&&Mt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(k);let Yt=V.update(E),Gt=E.material;Gt.visible&&m.push(E,Yt,Gt,rt,Mt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||zt.intersectsObject(E))){let Yt=V.update(E),Gt=E.material;if(ht&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Mt.copy(E.boundingSphere.center)):(Yt.boundingSphere===null&&Yt.computeBoundingSphere(),Mt.copy(Yt.boundingSphere.center)),Mt.applyMatrix4(E.matrixWorld).applyMatrix4(k)),Array.isArray(Gt)){let Wt=Yt.groups;for(let Kt=0,re=Wt.length;Kt<re;Kt++){let ie=Wt[Kt],pe=Gt[ie.materialIndex];pe&&pe.visible&&m.push(E,Yt,pe,rt,Mt.z,ie)}}else Gt.visible&&m.push(E,Yt,Gt,rt,Mt.z,null)}}let Dt=E.children;for(let Yt=0,Gt=Dt.length;Yt<Gt;Yt++)gn(Dt[Yt],q,rt,ht)}function Cn(E,q,rt,ht){let j=E.opaque,Dt=E.transmissive,Yt=E.transparent;p.setupLightsView(rt),Ct===!0&&Y.setGlobalState(_.clippingPlanes,rt),ht&&Q.viewport(I.copy(ht)),j.length>0&&he(j,q,rt),Dt.length>0&&he(Dt,q,rt),Yt.length>0&&he(Yt,q,rt),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Wi(E,q,rt,ht){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ht.id]===void 0&&(p.state.transmissionRenderTarget[ht.id]=new zi(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?qr:Pi,minFilter:Fn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));let Dt=p.state.transmissionRenderTarget[ht.id],Yt=ht.viewport||I;Dt.setSize(Yt.z*_.transmissionResolutionScale,Yt.w*_.transmissionResolutionScale);let Gt=_.getRenderTarget(),Wt=_.getActiveCubeFace(),Kt=_.getActiveMipmapLevel();_.setRenderTarget(Dt),_.getClearColor(H),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),vt&&Tt.render(rt);let re=_.toneMapping;_.toneMapping=rs;let ie=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),p.setupLightsView(ht),Ct===!0&&Y.setGlobalState(_.clippingPlanes,ht),he(E,rt,ht),ot.updateMultisampleRenderTarget(Dt),ot.updateRenderTargetMipmap(Dt),gt.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let Ce=0,Oe=q.length;Ce<Oe;Ce++){let qe=q[Ce],He=qe.object,se=qe.geometry,je=qe.material,Pe=qe.group;if(je.side===Qn&&He.layers.test(ht.layers)){let fn=je.side;je.side=Dn,je.needsUpdate=!0,ce(He,rt,ht,se,je,Pe),je.side=fn,je.needsUpdate=!0,pe=!0}}pe===!0&&(ot.updateMultisampleRenderTarget(Dt),ot.updateRenderTargetMipmap(Dt))}_.setRenderTarget(Gt,Wt,Kt),_.setClearColor(H,B),ie!==void 0&&(ht.viewport=ie),_.toneMapping=re}function he(E,q,rt){let ht=q.isScene===!0?q.overrideMaterial:null;for(let j=0,Dt=E.length;j<Dt;j++){let Yt=E[j],Gt=Yt.object,Wt=Yt.geometry,Kt=Yt.group,re=Yt.material;re.allowOverride===!0&&ht!==null&&(re=ht),Gt.layers.test(rt.layers)&&ce(Gt,q,rt,Wt,re,Kt)}}function ce(E,q,rt,ht,j,Dt){E.onBeforeRender(_,q,rt,ht,j,Dt),E.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(_,q,rt,ht,E,Dt),j.transparent===!0&&j.side===Qn&&j.forceSinglePass===!1?(j.side=Dn,j.needsUpdate=!0,_.renderBufferDirect(rt,q,ht,j,E,Dt),j.side=es,j.needsUpdate=!0,_.renderBufferDirect(rt,q,ht,j,E,Dt),j.side=Qn):_.renderBufferDirect(rt,q,ht,j,E,Dt),E.onAfterRender(_,q,rt,ht,j,Dt)}function Ue(E,q,rt){q.isScene!==!0&&(q=mt);let ht=tt.get(E),j=p.state.lights,Dt=p.state.shadowsArray,Yt=j.state.version,Gt=P.getParameters(E,j.state,Dt,q,rt),Wt=P.getProgramCacheKey(Gt),Kt=ht.programs;ht.environment=E.isMeshStandardMaterial?q.environment:null,ht.fog=q.fog,ht.envMap=(E.isMeshStandardMaterial?It:Pt).get(E.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&E.envMap===null?q.environmentRotation:E.envMapRotation,Kt===void 0&&(E.addEventListener("dispose",dt),Kt=new Map,ht.programs=Kt);let re=Kt.get(Wt);if(re!==void 0){if(ht.currentProgram===re&&ht.lightsStateVersion===Yt)return Ye(E,Gt),re}else Gt.uniforms=P.getUniforms(E),E.onBeforeCompile(Gt,_),re=P.acquireProgram(Gt,Wt),Kt.set(Wt,re),ht.uniforms=Gt.uniforms;let ie=ht.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ie.clippingPlanes=Y.uniform),Ye(E,Gt),ht.needsLights=Rn(E),ht.lightsStateVersion=Yt,ht.needsLights&&(ie.ambientLightColor.value=j.state.ambient,ie.lightProbe.value=j.state.probe,ie.directionalLights.value=j.state.directional,ie.directionalLightShadows.value=j.state.directionalShadow,ie.spotLights.value=j.state.spot,ie.spotLightShadows.value=j.state.spotShadow,ie.rectAreaLights.value=j.state.rectArea,ie.ltc_1.value=j.state.rectAreaLTC1,ie.ltc_2.value=j.state.rectAreaLTC2,ie.pointLights.value=j.state.point,ie.pointLightShadows.value=j.state.pointShadow,ie.hemisphereLights.value=j.state.hemi,ie.directionalShadowMap.value=j.state.directionalShadowMap,ie.directionalShadowMatrix.value=j.state.directionalShadowMatrix,ie.spotShadowMap.value=j.state.spotShadowMap,ie.spotLightMatrix.value=j.state.spotLightMatrix,ie.spotLightMap.value=j.state.spotLightMap,ie.pointShadowMap.value=j.state.pointShadowMap,ie.pointShadowMatrix.value=j.state.pointShadowMatrix),ht.currentProgram=re,ht.uniformsList=null,re}function Ze(E){if(E.uniformsList===null){let q=E.currentProgram.getUniforms();E.uniformsList=jr.seqWithValue(q.seq,E.uniforms)}return E.uniformsList}function Ye(E,q){let rt=tt.get(E);rt.outputColorSpace=q.outputColorSpace,rt.batching=q.batching,rt.batchingColor=q.batchingColor,rt.instancing=q.instancing,rt.instancingColor=q.instancingColor,rt.instancingMorph=q.instancingMorph,rt.skinning=q.skinning,rt.morphTargets=q.morphTargets,rt.morphNormals=q.morphNormals,rt.morphColors=q.morphColors,rt.morphTargetsCount=q.morphTargetsCount,rt.numClippingPlanes=q.numClippingPlanes,rt.numIntersection=q.numClipIntersection,rt.vertexAlphas=q.vertexAlphas,rt.vertexTangents=q.vertexTangents,rt.toneMapping=q.toneMapping}function Bt(E,q,rt,ht,j){q.isScene!==!0&&(q=mt),ot.resetTextureUnits();let Dt=q.fog,Yt=ht.isMeshStandardMaterial?q.environment:null,Gt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ys,Wt=(ht.isMeshStandardMaterial?It:Pt).get(ht.envMap||Yt),Kt=ht.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,re=!!rt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),ie=!!rt.morphAttributes.position,pe=!!rt.morphAttributes.normal,Ce=!!rt.morphAttributes.color,Oe=rs;ht.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Oe=_.toneMapping);let qe=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,He=qe!==void 0?qe.length:0,se=tt.get(ht),je=p.state.lights;if(Ct===!0&&(O===!0||E!==w)){let et=E===w&&ht.id===S;Y.setState(ht,E,et)}let Pe=!1;ht.version===se.__version?(se.needsLights&&se.lightsStateVersion!==je.state.version||se.outputColorSpace!==Gt||j.isBatchedMesh&&se.batching===!1||!j.isBatchedMesh&&se.batching===!0||j.isBatchedMesh&&se.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&se.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&se.instancing===!1||!j.isInstancedMesh&&se.instancing===!0||j.isSkinnedMesh&&se.skinning===!1||!j.isSkinnedMesh&&se.skinning===!0||j.isInstancedMesh&&se.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&se.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&se.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&se.instancingMorph===!1&&j.morphTexture!==null||se.envMap!==Wt||ht.fog===!0&&se.fog!==Dt||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==Y.numPlanes||se.numIntersection!==Y.numIntersection)||se.vertexAlphas!==Kt||se.vertexTangents!==re||se.morphTargets!==ie||se.morphNormals!==pe||se.morphColors!==Ce||se.toneMapping!==Oe||se.morphTargetsCount!==He)&&(Pe=!0):(Pe=!0,se.__version=ht.version);let fn=se.currentProgram;Pe===!0&&(fn=Ue(ht,q,j));let Bi=!1,In=!1,Bs=!1,Je=fn.getUniforms(),On=se.uniforms;if(Q.useProgram(fn.program)&&(Bi=!0,In=!0,Bs=!0),ht.id!==S&&(S=ht.id,In=!0),Bi||w!==E){Q.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Je.setValue(U,"projectionMatrix",E.projectionMatrix),Je.setValue(U,"viewMatrix",E.matrixWorldInverse);let St=Je.map.cameraPosition;St!==void 0&&St.setValue(U,nt.setFromMatrixPosition(E.matrixWorld)),ct.logarithmicDepthBuffer&&Je.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&Je.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,In=!0,Bs=!0)}if(j.isSkinnedMesh){Je.setOptional(U,j,"bindMatrix"),Je.setOptional(U,j,"bindMatrixInverse");let et=j.skeleton;et&&(et.boneTexture===null&&et.computeBoneTexture(),Je.setValue(U,"boneTexture",et.boneTexture,ot))}j.isBatchedMesh&&(Je.setOptional(U,j,"batchingTexture"),Je.setValue(U,"batchingTexture",j._matricesTexture,ot),Je.setOptional(U,j,"batchingIdTexture"),Je.setValue(U,"batchingIdTexture",j._indirectTexture,ot),Je.setOptional(U,j,"batchingColorTexture"),j._colorsTexture!==null&&Je.setValue(U,"batchingColorTexture",j._colorsTexture,ot));let qn=rt.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&st.update(j,rt,fn),(In||se.receiveShadow!==j.receiveShadow)&&(se.receiveShadow=j.receiveShadow,Je.setValue(U,"receiveShadow",j.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(On.envMap.value=Wt,On.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&q.environment!==null&&(On.envMapIntensity.value=q.environmentIntensity),In&&(Je.setValue(U,"toneMappingExposure",_.toneMappingExposure),se.needsLights&&Fi(On,Bs),Dt&&ht.fog===!0&&X.refreshFogUniforms(On,Dt),X.refreshMaterialUniforms(On,ht,W,J,p.state.transmissionRenderTarget[E.id]),jr.upload(U,Ze(se),On,ot)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(jr.upload(U,Ze(se),On,ot),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&Je.setValue(U,"center",j.center),Je.setValue(U,"modelViewMatrix",j.modelViewMatrix),Je.setValue(U,"normalMatrix",j.normalMatrix),Je.setValue(U,"modelMatrix",j.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){let et=ht.uniformsGroups;for(let St=0,Jt=et.length;St<Jt;St++){let Ie=et[St];wt.update(Ie,fn),wt.bind(Ie,fn)}}return fn}function Fi(E,q){E.ambientLightColor.needsUpdate=q,E.lightProbe.needsUpdate=q,E.directionalLights.needsUpdate=q,E.directionalLightShadows.needsUpdate=q,E.pointLights.needsUpdate=q,E.pointLightShadows.needsUpdate=q,E.spotLights.needsUpdate=q,E.spotLightShadows.needsUpdate=q,E.rectAreaLights.needsUpdate=q,E.hemisphereLights.needsUpdate=q}function Rn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,q,rt){let ht=tt.get(E);ht.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),tt.get(E.texture).__webglTexture=q,tt.get(E.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:rt,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,q){let rt=tt.get(E);rt.__webglFramebuffer=q,rt.__useDefaultFramebuffer=q===void 0};let pi=U.createFramebuffer();this.setRenderTarget=function(E,q=0,rt=0){R=E,M=q,C=rt;let ht=!0,j=null,Dt=!1,Yt=!1;if(E){let Wt=tt.get(E);if(Wt.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(U.FRAMEBUFFER,null),ht=!1;else if(Wt.__webglFramebuffer===void 0)ot.setupRenderTarget(E);else if(Wt.__hasExternalTextures)ot.rebindTextures(E,tt.get(E.texture).__webglTexture,tt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ie=E.depthTexture;if(Wt.__boundDepthTexture!==ie){if(ie!==null&&tt.has(ie)&&(E.width!==ie.image.width||E.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(E)}}let Kt=E.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Yt=!0);let re=tt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(re[q])?j=re[q][rt]:j=re[q],Dt=!0):E.samples>0&&ot.useMultisampledRTT(E)===!1?j=tt.get(E).__webglMultisampledFramebuffer:Array.isArray(re)?j=re[rt]:j=re,I.copy(E.viewport),N.copy(E.scissor),D=E.scissorTest}else I.copy(ft).multiplyScalar(W).floor(),N.copy(Ot).multiplyScalar(W).floor(),D=Nt;if(rt!==0&&(j=pi),Q.bindFramebuffer(U.FRAMEBUFFER,j)&&ht&&Q.drawBuffers(E,j),Q.viewport(I),Q.scissor(N),Q.setScissorTest(D),Dt){let Wt=tt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+q,Wt.__webglTexture,rt)}else if(Yt){let Wt=q;for(let Kt=0;Kt<E.textures.length;Kt++){let re=tt.get(E.textures[Kt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Kt,re.__webglTexture,rt,Wt)}}else if(E!==null&&rt!==0){let Wt=tt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Wt.__webglTexture,rt)}S=-1},this.readRenderTargetPixels=function(E,q,rt,ht,j,Dt,Yt,Gt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Yt!==void 0&&(Wt=Wt[Yt]),Wt){Q.bindFramebuffer(U.FRAMEBUFFER,Wt);try{let Kt=E.textures[Gt],re=Kt.format,ie=Kt.type;if(!ct.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=E.width-ht&&rt>=0&&rt<=E.height-j&&(E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Gt),U.readPixels(q,rt,ht,j,Ut.convert(re),Ut.convert(ie),Dt))}finally{let Kt=R!==null?tt.get(R).__webglFramebuffer:null;Q.bindFramebuffer(U.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(E,q,rt,ht,j,Dt,Yt,Gt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Yt!==void 0&&(Wt=Wt[Yt]),Wt)if(q>=0&&q<=E.width-ht&&rt>=0&&rt<=E.height-j){Q.bindFramebuffer(U.FRAMEBUFFER,Wt);let Kt=E.textures[Gt],re=Kt.format,ie=Kt.type;if(!ct.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,pe),U.bufferData(U.PIXEL_PACK_BUFFER,Dt.byteLength,U.STREAM_READ),E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Gt),U.readPixels(q,rt,ht,j,Ut.convert(re),Ut.convert(ie),0);let Ce=R!==null?tt.get(R).__webglFramebuffer:null;Q.bindFramebuffer(U.FRAMEBUFFER,Ce);let Oe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Qf(U,Oe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,pe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Dt),U.deleteBuffer(pe),U.deleteSync(Oe),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,q=null,rt=0){let ht=Math.pow(2,-rt),j=Math.floor(E.image.width*ht),Dt=Math.floor(E.image.height*ht),Yt=q!==null?q.x:0,Gt=q!==null?q.y:0;ot.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,rt,0,0,Yt,Gt,j,Dt),Q.unbindTexture()};let ti=U.createFramebuffer(),mi=U.createFramebuffer();this.copyTextureToTexture=function(E,q,rt=null,ht=null,j=0,Dt=null){Dt===null&&(j!==0?(Or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Dt=j,j=0):Dt=0);let Yt,Gt,Wt,Kt,re,ie,pe,Ce,Oe,qe=E.isCompressedTexture?E.mipmaps[Dt]:E.image;if(rt!==null)Yt=rt.max.x-rt.min.x,Gt=rt.max.y-rt.min.y,Wt=rt.isBox3?rt.max.z-rt.min.z:1,Kt=rt.min.x,re=rt.min.y,ie=rt.isBox3?rt.min.z:0;else{let qn=Math.pow(2,-j);Yt=Math.floor(qe.width*qn),Gt=Math.floor(qe.height*qn),E.isDataArrayTexture?Wt=qe.depth:E.isData3DTexture?Wt=Math.floor(qe.depth*qn):Wt=1,Kt=0,re=0,ie=0}ht!==null?(pe=ht.x,Ce=ht.y,Oe=ht.z):(pe=0,Ce=0,Oe=0);let He=Ut.convert(q.format),se=Ut.convert(q.type),je;q.isData3DTexture?(ot.setTexture3D(q,0),je=U.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ot.setTexture2DArray(q,0),je=U.TEXTURE_2D_ARRAY):(ot.setTexture2D(q,0),je=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,q.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,q.unpackAlignment);let Pe=U.getParameter(U.UNPACK_ROW_LENGTH),fn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Bi=U.getParameter(U.UNPACK_SKIP_PIXELS),In=U.getParameter(U.UNPACK_SKIP_ROWS),Bs=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,qe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,qe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Kt),U.pixelStorei(U.UNPACK_SKIP_ROWS,re),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ie);let Je=E.isDataArrayTexture||E.isData3DTexture,On=q.isDataArrayTexture||q.isData3DTexture;if(E.isDepthTexture){let qn=tt.get(E),et=tt.get(q),St=tt.get(qn.__renderTarget),Jt=tt.get(et.__renderTarget);Q.bindFramebuffer(U.READ_FRAMEBUFFER,St.__webglFramebuffer),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Ie=0;Ie<Wt;Ie++)Je&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,tt.get(E).__webglTexture,j,ie+Ie),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,tt.get(q).__webglTexture,Dt,Oe+Ie)),U.blitFramebuffer(Kt,re,Yt,Gt,pe,Ce,Yt,Gt,U.DEPTH_BUFFER_BIT,U.NEAREST);Q.bindFramebuffer(U.READ_FRAMEBUFFER,null),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(j!==0||E.isRenderTargetTexture||tt.has(E)){let qn=tt.get(E),et=tt.get(q);Q.bindFramebuffer(U.READ_FRAMEBUFFER,ti),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,mi);for(let St=0;St<Wt;St++)Je?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qn.__webglTexture,j,ie+St):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,qn.__webglTexture,j),On?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,et.__webglTexture,Dt,Oe+St):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,et.__webglTexture,Dt),j!==0?U.blitFramebuffer(Kt,re,Yt,Gt,pe,Ce,Yt,Gt,U.COLOR_BUFFER_BIT,U.NEAREST):On?U.copyTexSubImage3D(je,Dt,pe,Ce,Oe+St,Kt,re,Yt,Gt):U.copyTexSubImage2D(je,Dt,pe,Ce,Kt,re,Yt,Gt);Q.bindFramebuffer(U.READ_FRAMEBUFFER,null),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else On?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(je,Dt,pe,Ce,Oe,Yt,Gt,Wt,He,se,qe.data):q.isCompressedArrayTexture?U.compressedTexSubImage3D(je,Dt,pe,Ce,Oe,Yt,Gt,Wt,He,qe.data):U.texSubImage3D(je,Dt,pe,Ce,Oe,Yt,Gt,Wt,He,se,qe):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Dt,pe,Ce,Yt,Gt,He,se,qe.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Dt,pe,Ce,qe.width,qe.height,He,qe.data):U.texSubImage2D(U.TEXTURE_2D,Dt,pe,Ce,Yt,Gt,He,se,qe);U.pixelStorei(U.UNPACK_ROW_LENGTH,Pe),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,fn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Bi),U.pixelStorei(U.UNPACK_SKIP_ROWS,In),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Bs),Dt===0&&q.generateMipmaps&&U.generateMipmap(je),Q.unbindTexture()},this.initRenderTarget=function(E){tt.get(E).__webglFramebuffer===void 0&&ot.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ot.setTextureCube(E,0):E.isData3DTexture?ot.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ot.setTexture2DArray(E,0):ot.setTexture2D(E,0),Q.unbindTexture()},this.resetState=function(){M=0,C=0,R=null,Q.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}};var Dd=3415339,oa=()=>(Dd=Math.imul(Dd,1664525)+1013904223>>>0)/4294967296;function Ld(i){let e=new Uint8Array(1048576),n=Array.from({length:512},()=>oa());for(let r=0;r<512*512;r++){let a=r%512,o=Math.floor(r/512),c=i?n[o]*.8+oa()*.2:(oa()+oa()+oa())/3;e.set([c*255,144+c*111,c*255,255],r*4)}let s=new Gn(e,512,512,Kn);return s.wrapS=s.wrapT=Ts,s.generateMipmaps=!0,s.minFilter=Fn,s.magFilter=cn,s.repeat.set(i?2:4,i?1:4),s.anisotropy=4,s.needsUpdate=!0,s}function Ud(){let t=new Uint8Array(262144);for(let s=0;s<256*256;s++){let r=((s%256+.5)/256-.5)*7,a=((Math.floor(s/256)+.5)/256-.5)*7,o=Math.hypot(r,a)-2.45,c=Math.exp(-(Math.max(0,o)**2)/.075),l=Math.exp(-(Math.max(0,Math.hypot(r-.15,a-.08)-2.5)**2)/.168);t.set([255,255,255,Math.round((.34*c+.24*l)*255)],s*4)}let e=new Gn(t,256,256);e.needsUpdate=!0,e.magFilter=cn,e.minFilter=cn;let n=new Re(new hn(7,7),new Mi({map:e,transparent:!0,color:3744531,depthWrite:!1,toneMapped:!1}));return n.rotation.x=-Math.PI/2,n.position.y=-.68,n}var Jy,Qy;function ze(i,t,e,n=!1){let s=n?Qy??=Ld(!0):Jy??=Ld(!1);return new ln({color:i,roughness:t,metalness:e,roughnessMap:s,bumpMap:s,bumpScale:n?38e-5:65e-5,clearcoat:n?.16:.19,clearcoatRoughness:.34})}function Nd(i){function t(e,n,s,r,a,o,c){let l=new Re(new hn(r,a),new Mi({color:new ue(o).multiplyScalar(c),toneMapped:!1,side:Qn}));l.position.set(e,n,s),l.lookAt(0,0,0),i.add(l)}t(-3,2,2.8,1.25,5.2,16772567,6.4),t(-2.1,2,3.55,.19,5.2,16776437,4.1),t(2.92,1.2,-1.42,.62,4.5,14019327,6.5),t(2.74,1.2,-2.04,.16,4.5,12969471,4.6),t(.34,3.48,.28,4,.44,16774628,4.2)}var aa=new L;function Si(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;aa.copy(t),aa[n]=0,aa.normalize();let l=.5*a/(a+o),u=1-aa.angleTo(i)/c;return Math.sign(aa[e])===1?u*l:o/(a+o)+l+l*(1-u)}var as=class i extends Jn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new L,l=new L,u=new L(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,x=new L,m=.5/a;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[v+0]=Si(x,l,"z","y",r,n),d[v+1]=1-Si(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[v+0]=1-Si(x,l,"z","y",r,n),d[v+1]=1-Si(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[v+0]=1-Si(x,l,"x","z",r,t),d[v+1]=Si(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-Si(x,l,"x","z",r,t),d[v+1]=1-Si(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-Si(x,l,"x","y",r,t),d[v+1]=1-Si(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[v+0]=Si(x,l,"x","y",r,t),d[v+1]=1-Si(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function eo(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Ke,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Fd(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<a[u].length;++x)d.push(a[u][x][f]);let g=Fd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Fd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new wn(a,e,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/e;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<e;g++){let x=u.getComponent(f,g);o.setComponent(f+h,g,x)}}else a.set(u.array,c);c+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var Li=Math.PI,Bd=2*Li,lu=new Map;function ne(i,t=.43,e=.02,n={}){if(i?.isMaterial)return i;let s=i+"-"+t+"-"+e;if(!Object.keys(n).length&&lu.has(s))return lu.get(s);let r=new Tn({color:i,roughness:t,metalness:e,...n});return Object.keys(n).length||lu.set(s,r),r}var $t=ne("#28292b"),ke=ne("#1a2022",.64),Ui=ne("#121617",.37),cs=ne("#f84c1e",.29),ye=ne("#ff5929",.33),la=ne("#fffaeb",.37),sn=ne("#eee6d2",.4),be=ne("#f1f1eb",.18,.94),oe=ne("#c7c5bd",.35,.73),Ve=ne("#e2ac67",.28,.7),Od=ne("#b6afa2",.6),hu=ne("#638383",.37),Se=ne("#183c45",.36),uu=ne("#ff5121",.32,.08,{emissive:"#ff5121",emissiveIntensity:.55});function Vi(i,t,e=0,n=0,s=0){return i.add(t),t.position.set(e,n,s),t}function Rt(i,t,e,n){return Vi(i,new Ae,t,e,n)}function Ge(i,t,e,n,s,r){let a=new Re(t,ne(e));return a.castShadow=a.receiveShadow=!0,Vi(i,a,n,s,r)}var Z=(i,t,e,n,s,r,a,o,c=.01,l=2)=>Ge(i,c>0?new as(r,a,o,l,c):new Jn(r,a,o),t,e,n,s);function Be(i,t,e,n,s,r,a=r,o=r,c=24){let l=Ge(i,new Rs(1,c,Math.max(8,c/2)),t,e,n,s);return l.scale.set(r,a,o),l}function Hn(i,t,e,n,s,r,a,o=r,c=40){return Ge(i,new Es(o,r,a,c),t,e,n,s)}function Le(i,t,e,n,s,r,a,o=r,c=48){let l=Hn(i,t,e,n,s,r,a,o,c);return l.rotation.x=Li/2,l}function jn(i,t,e,n,s=30,r=8){return Ge(i,new js(new Cs(n.map(a=>new L(...a))),s,e,r,!1),t,0,0,0)}function ui(i,t,e,n,s){let r=new L(...n),a=new L(...s),o=r.clone().lerp(a,.5),c=Hn(i,t,...o.toArray(),e,r.distanceTo(a),e,18);return c.quaternion.setFromUnitVectors(new L(0,1,0),a.sub(r).normalize()),c}function Ln(i,t,e,n,s,r,a=64){let o=new Qs(r.map(l=>new kt(...l)),a);return Ge(i,o,t,e,n,s)}function Lt(i,t,e,n,s,r,a,o=.012,c=64){o=Math.min(o,a*.499,r*.5);let l=[[0,0],[r-o,0]];for(let u=0;u<=4;u++)l.push([r-o+o*Math.sin(u*Li/8),o-o*Math.cos(u*Li/8)]);for(let u=0;u<=4;u++)l.push([r-o+o*Math.cos(u*Li/8),a-o+o*Math.sin(u*Li/8)]);return l.push([0,a]),Ln(i,t,e,n,s,l,c)}function fe(i){let t=new Map;i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert();i.traverse(n=>{if(!n.isMesh||n.material.transparent||n.name==="skip")return;let s=t.get(n.material);s||(s=[],t.set(n.material,s)),s.push(n)});for(let[n,s]of t){if(s.length<2)continue;let r=s.map(o=>{let c=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();return c.applyMatrix4(new ge().multiplyMatrices(e,o.matrixWorld)),o.removeFromParent(),c}),a=eo(r);Ge(i,a,n,0,0,0),r.forEach(o=>o.dispose())}return i}var ca;function we(i,t,e,n,s,r=.7,a=.006){if(!ca){let l=new Uint8Array(65536);for(let u=0;u<16384;u++){let h=Math.hypot(u%128-63.5,Math.floor(u/128)-63.5)/64;l[u*4]=l[u*4+1]=l[u*4+2]=255,l[u*4+3]=Math.round(255*Math.pow(Math.max(0,1-h*h),3))}ca=new Gn(l,128,128),ca.magFilter=cn,ca.needsUpdate=!0}let o=Vi(i,new Re(new hn(n,s),new Mi({map:ca,color:"#402519",transparent:!0,opacity:r,depthWrite:!1,toneMapped:!1})),t,a,e);return o.rotation.x=-Li/2,o}function bn(i,t,e,n,s,r,a,o="",c=!1){let l=document.createElement("canvas");l.width=768,l.height=Math.max(60,Math.round(768*r/s));let u=l.getContext("2d");o&&(u.fillStyle=o,u.fillRect(0,0,l.width,l.height));for(let[d,g,x,m,p="#19232d",v="left",y="Arial"]of a)u.font="bold "+l.height*m+"px "+y,u.fillStyle=p,u.textAlign=v,u.textBaseline="middle",u.fillText(d,l.width*g,l.height*x);let h=new mn(l);h.colorSpace=Fe,h.anisotropy=4;let f=Ge(i,new hn(s,r),ne("white",.58,0,{map:h,transparent:!0,depthWrite:!1}),t,e,n);return c&&(f.rotation.x=-Li/2),f.castShadow=!1,f}function zd(){let i=new Ae;Lt(i,ke,0,-.578,0,2.42,.067,.022,112),Lt(i,$t,0,-.529,0,2.62,.099,.029,144),Lt(i,ye,0,-.47,0,2.738,.115,.038,160),Lt(i,ke,0,-.39,0,2.69,.095,.017,144);let t=ze("#cbbeaa",.365,.68,!0),e=ze("#f3ecdf",.56,.09);Lt(i,t,0,-.352,0,2.787,.313,.052,196),Ln(i,be,0,0,0,[[2.768,-.332],[2.783,-.325],[2.784,-.314],[2.782,-.309]],196),Ln(i,t,0,0,0,[[2.77,-.089],[2.794,-.084],[2.794,-.069],[2.778,-.055]],196),Ln(i,be,0,0,0,[[2.779,-.065],[2.77,-.047],[2.754,-.04],[2.717,-.04]],196),Lt(i,ne("#b6a993",.54),0,-.068,0,2.69,.052,.016,160),Lt(i,e,0,-.051,0,2.65,.051,.018,168);for(let[n,s]of[[2.632,oe],[2.47,ne("#c6b99f")]])Ln(i,s,0,0,0,[[n,4e-4],[n-.009,4e-4]],224);for(let n=0;n<124;n++){let s=n*Bd/124,r=Rt(i);if(r.rotation.y=s,n%31>6&&n%31<26&&Z(r,ne("#423d35",.6),0,-.195,2.784,.032,.107,.012,.006,1),n%31===0){Z(r,ne("#b8af9b"),0,-.199,2.778,.45,.142,.012,.005),Z(r,ke,0,-.199,2.789,.43,.121,.021,.01),Z(r,uu,0,-.199,2.802,.264,.036,.012,.006);for(let a=-3;a<=3;a++)Z(r,a===0?la:cs,.032*a,-.199,2.809,.009,.03,.004,0);for(let a of[-1,1])Le(r,oe,a*.395,-.2,2.761,.038,.018,.038,12),Z(r,$t,a*.395,-.2,2.772,.045,.008,.004,0).rotation.z=Li*.23}Z(r,n%31===0?ye:n%4===0?"#877f6d":"#bcb5a8",0,.001,2.552,n%31===0?.058:.011,.004,n%31===0?.139:n%4===0?.081:.044,0)}return fe(i)}function kd(){let i=new Ae,t=new ln({color:16073483,roughness:.26,metalness:.14,clearcoat:.65,clearcoatRoughness:.21});Lt(i,ke,0,.004,0,.395,.043),Lt(i,cs,0,.044,0,.403,.1,.04),Lt(i,be,0,.14,0,.158,.092);let e=[0,.2,0],n=[-.38,1.75,0],s=[.56,3,.08];for(let o of[-.068,.068])ui(i,ye,.045,[0,.18,o],[-.38,1.75,o]),ui(i,ye,.047,[-.38,1.75,o],[.56,3,.08+o]);ui(i,be,.018,[.06,.22,0],[-.26,1.67,0]);for(let[o,c,l]of[e,n,s])Le(i,cs,o,c,l,.147,.2),Le(i,oe,o,c,l,.098,.235),Le(i,$t,o,c,l,.054,.248);let r=Rt(i,.745,3.01,.24);r.rotation.z=.54,r.rotation.x=-.5,Hn(r,$t,0,.12,0,.111,.2),Lt(r,cs,0,-.13,0,.16,.31,.017),Lt(r,cs,0,-.21,0,.25,.1),Ln(r,t,0,0,0,[[.55,-.62],[.565,-.61],[.562,-.587],[.325,-.235],[.285,-.19],[.22,-.162],[.02,-.162]]),Ln(r,ne("#ffd896",.48,.15,{emissive:"#ffbc66",emissiveIntensity:.56}),0,0,0,[[0,-.179],[.259,-.2],[.31,-.24],[.54,-.62],[.55,-.62]]);let a=ne("#fff7cc",.28,0,{emissive:"#ffe9b6",emissiveIntensity:1.3});Be(r,a,0,-.51,0,.23,.245,.23),Ln(r,be,0,0,0,[[.54,-.623],[.555,-.629],[.567,-.626],[.571,-.613],[.567,-.599]],96);for(let o=0;o<14;o++){let c=Rt(r);c.rotation.y=o*Bd/14,Z(c,$t,0,-.049,.158,.021,.085,.008,.004)}for(let o of[-.068,.068]){let c=[];for(let l=0;l<=128;l++){let u=l/128;c.push([-.285+.22*u+.025*Math.cos(l*.89),1.19+.41*u,o+.025*Math.sin(l*.89)])}jn(i,oe,.008,c,135,6),ui(i,oe,.012,c[0],[-.33,1.19,o]),ui(i,oe,.012,c[128],[-.37,1.73,o])}return jn(i,ke,.025,[[.57,3.05,.08],[.62,3.35,.03],[.99,3.28,.05],[.87,3.11,.19]]),jn(i,$t,.021,[[-.08,.13,0],[-.43,.58,-.15],[-.56,1.8,-.15],[-.2,2.45,-.16],[.5,3,-.04]]),we(i,0,0,1.6,1.5,.48),fe(i)}function Vd(){let i=new Ae;Lt(i,Se,0,.011,0,.301,.05,.02),Ln(i,hu,0,0,0,[[.02,.06],[.28,.05],[.315,.065],[.33,.12],[.388,.536],[.38,.56],[.32,.56],[.32,.45]]),Lt(i,ne("#739b9b",.32),0,.505,0,.407,.095,.022),Lt(i,"#432e21",0,.585,0,.369,.022);for(let e=0;e<37;e++){let n=e*2.399963,s=.05+.289*Math.sqrt(e/37);Be(i,e%2?"#613f27":"#8d653e",s*Math.cos(n),.597,s*Math.sin(n),.037,.022,.04,10)}let t=["#355c43","#4d8349","#6a943e","#8eb64d","#4c7141","#3d6955"];for(let e=0;e<15;e++){let n=Rt(i,0,.56,0),s=e%4===0?1.03:e%3===0?.88:.48+e*.37%.24;n.rotation.y=e*2.3999;let r=(1.23-s)*.64+.16,a=[];for(let u=0;u<=10;u++){let h=u/10,f=.142*Math.sin(h*Li)**.72,d=h*s+Math.sin(h*Li*.91)*(.57-.39*s);for(let g of[-1,0,1])a.push(g*f,d+g*f*.23,r*h**1.42+Math.abs(g*f*.29))}let o=new Ke;o.setAttribute("position",new me(a,3));let c=[];for(let u=0;u<10;u++)for(let h=0;h<2;h++){let f=u*3+h;c.push(f,f+1,f+3,f+1,f+4,f+3)}o.setIndex(c),o.computeVertexNormals();let l=ne(t[e%6],.55);l.side=Qn,Ge(n,o,l,0,0,0),ui(n,t[e%6],.012,[0,0,0],[0,.27,.04])}return we(i,0,0,1.52,1.45,.55),fe(i)}function Ky(i){let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d"),n=new mn(t);n.colorSpace=Fe,n.anisotropy=4;let s=new Mi({map:n,toneMapped:!1,transparent:!0,depthWrite:!1}),r=Ge(i,new hn(1.05,.525),s,0,0,.101);r.castShadow=r.receiveShadow=!1;let a=e.createRadialGradient(235,114,13,248,123,270);a.addColorStop(0,"#125050"),a.addColorStop(.79,"#103037"),a.addColorStop(1,"#0b1c23");let o=[14,25,49,81,113,62,36,48,107,158,184,128,59,35,50,27,78,130,106,56,31,38,80,110,67,28,12],c=-1;return l=>{let u=Math.round(l*72);if(c===u)return;c=u,e.clearRect(0,0,512,256),e.save(),e.beginPath(),e.roundRect(0,0,512,256,38),e.clip(),e.fillStyle=a,e.fillRect(0,0,512,256),e.fillStyle="rgba(139,247,206,0.09)";for(let f=0;f<16;f++)e.fillRect(f*32,0,2,256);for(let f=0;f<8;f++)e.fillRect(0,f*32,512,2);let h=te.smoothstep(l,.11,.97);e.save(),e.globalAlpha=1-te.smoothstep(l,.04,.43),e.translate(256-130*h,123),e.scale(1-.45*h,1-.45*h),e.fillStyle=e.strokeStyle="#a4ffcc",e.beginPath(),e.roundRect(-27,-79,54,96,26),e.fill(),e.lineWidth=13,e.lineCap="round",e.beginPath(),e.moveTo(-53,-19),e.lineTo(-53,-6),e.arc(0,-6,53,Math.PI,0,!0),e.lineTo(53,-19),e.moveTo(0,47),e.lineTo(0,77),e.moveTo(-30,77),e.lineTo(30,77),e.stroke();for(let f of[-1,1])for(let d=0;d<3;d++)e.fillStyle=d===0?"#9cd9ad":"#6c9687",e.beginPath(),e.arc(f*(109+d*33),0,7-d,0,2*Math.PI),e.fill();e.restore(),e.shadowColor="#4ee6ae",e.shadowBlur=9,o.forEach((f,d)=>{let g=te.smoothstep(h*33-d,0,6);if(!g)return;let x=(f+26*Math.sin(3.4*g))*g;e.fillStyle=d<14?"#9effc5":"#5be5d7",e.beginPath(),e.roundRect(29+d*17,128-x/2,11,x,5),e.fill()}),e.shadowBlur=0,e.fillStyle="#ffcb71",e.globalAlpha=Math.min(1,h*7),e.fillRect(23+461*h,34,4,188),e.restore(),n.needsUpdate=!0}}function Gd(i){let t=new Ae,e=Rt(t);t.name="Voice Bridge";let n=ze("#087475",.324,.12),s=ze("#ffe8ba",.432,.035),r=ne("#123d41",.36,.08),a=.142;for(let x of[-1,1])for(let m of[-1,1])Lt(e,ke,x*.618,0,m*.335,.096,.09,.022,32);Z(e,r,0,.114,.021,1.625,.116,.919,.054,3),Z(e,n,0,.203,.031,1.656,.173,.955,.071,4),Z(e,Ve,0,.149,.031,1.627,.018,.943,.008),Z(e,n,a,.703,-.092,1.346,1.002,.719,.118,5),Z(e,r,a,.714,.043,1.345,.979,.36,.101,4),Z(e,s,a,.714,.126,1.366,.988,.352,.115,5),Z(e,r,a,.728,-.45,1.041,.701,.036,.018),Z(e,n,a,.728,-.466,1.006,.669,.046,.023);for(let x of[-1,1])for(let m of[-1,1])Le(e,oe,a+.451*x,.728+.276*m,-.49,.023,.009,.023,16),Z(e,$t,a+.451*x,.728+.276*m,-.496,.029,.006,.004,0).rotation.z=.67;for(let x=-5;x<=5;x++)Z(e,$t,a+x*.061,.763,-.491,.024,.266,.011,.005),Z(e,$t,a-.227+x*.049,1.204,-.19,.025,.009,.189,.004);for(let x=0;x<5;x++)Z(e,r,.815,.912-.069*x,-.212,.012,.026,.224,.006);let o=Rt(e,a,.802,.314);o.rotation.x=-.158,Z(o,r,0,0,-.03,1.218,.684,.151,.073,5),Z(o,Ve,0,0,.024,1.183,.652,.082,.041,4),Z(o,ke,0,0,.038,1.159,.638,.118,.058,5);let c=Ky(o);for(let x=0;x<10;x++)Z(e,r,a-.25+x*.056,.409,.302,.027,.061,.012,.006);bn(e,.455,1.21,-.19,.458,.136,[[i?"\u58F0 \u6865":"VOICE BRIDGE",.5,.53,i?.9:.43,"#fff4d8","center"]],"",!0);let l=Rt(e,a,.284,.428);l.rotation.x=.27,Z(l,r,0,-.024,0,1.261,.095,.291,.046,3);for(let x=0;x<3;x++){let m=Rt(l,-.472+x*.243,.049,0);if(Z(m,sn,0,-.011,0,.225,.098,.239,.026),x===0&&Z(m,r,0,.039,0,.075,.006,.075,.003),x===1)for(let p of[-1,1])Z(m,r,p*.026,.039,0,.026,.006,.085,.003);if(x===2)for(let p of[-1,1])Z(m,r,0,.039,p*.026,.091,.006,.016,.003)}let u=Rt(t);u.position.copy(l.position),u.rotation.copy(l.rotation);let h=Rt(u,.337,.073,0);Z(h,ye,0,-.033,0,.478,.135,.244,.035,3),Lt(h,la,0,.034,0,.062,.005,.002,28);let f=Rt(e,-.657,.283,-.012);Lt(f,r,0,0,0,.15,.077),Lt(f,Ve,0,.064,0,.126,.039),Lt(f,ke,0,.096,0,.092,.186),Lt(f,be,0,.275,0,.048,.439),jn(f,ke,.018,[[0,.111,-.014],[-.078,.121,-.246],[-.085,.333,-.287],[-.026,.476,-.196],[0,.652,-.027]],24),Lt(f,Ve,0,.632,0,.074,.092);let d=Rt(t,-.657,1.001,-.012),g=Rt(d,0,.218,0);Z(g,oe,0,0,0,.313,.52,.274,.128,5),Z(g,ke,0,.026,.049,.297,.427,.266,.126,5);for(let x=-3;x<=3;x++)Z(g,oe,0,.022+x*.051,.065,.31-.007*x*x,.022,.267-.009*x*x,.011);return Z(g,be,0,.027,.188,.042,.372,.027,.013),Le(g,Ve,0,-.135,.205,.048,.026),Le(g,ye,0,-.135,.22,.027,.009),Le(d,$t,0,0,.096,.054,.058),Le(d,Ve,0,0,.131,.036,.021),fe(e),fe(d),t.userData.play=x=>{let m=te.smoothstep(x,0,.223);h.position.y=.073-.055*m+.019*te.smoothstep(x,.25,.53),d.rotation.x=-.14-.27*x-.102*Math.sin(x*Math.PI),d.rotation.z=.078-.05*x,d.rotation.y=.2+.22*x,c(x)},t.userData.play(0),t}var ur=Math.PI,bl=1.532,no=1.15,ha=.242,Sl=.128,io=1.25,ua="#0c4148",Hd="#e64013",so="#fff5d9";function Wd(i,t){let e=document.createElement("canvas");e.width=1024,e.height=768;let n=e.getContext("2d"),s=(c,l,u,h)=>{n.beginPath(),n.arc(c,l,u,0,2*ur),n.fillStyle=h,n.fill()},r=(c,l,u,h,f)=>{n.fillStyle=f,n.fillRect(c,l,u,h)},a=(c,l,u,h,f,d="left",g="Arial")=>{n.fillStyle=f,n.font="bold "+h+"px "+g,n.textBaseline="middle",n.textAlign=d,n.fillText(c,l,u)};if(n.beginPath(),n.roundRect(0,0,1024,768,26),n.clip(),r(0,0,1024,768,so),t){r(0,0,1024,768,"#e64416"),n.save(),n.translate(512,383);for(let c=0;c<36;c++)n.rotate(ur/18),r(0,269,5,c%3===0?36:16,"#ffac63");n.restore();for(let[c,l]of[[18,"#a2270e"],[0,so]])n.save(),n.translate(0,c),n.lineWidth=86,n.lineCap="round",n.strokeStyle=l,n.beginPath(),n.moveTo(380,295),n.bezierCurveTo(394,153,639,159,639,289),n.bezierCurveTo(639,392,508,372,508,449),n.stroke(),s(508,580,49,l),n.restore();a("InternLM",54,698,49,so),a("01",965,701,47,so,"right","monospace");for(let c=0;c<4;c++)r(855+c*10,680,4,40,so)}else{a("OpenCompass",53,185,119,ua),r(55,270,912,8,ua),r(55,270,182,8,Hd);let c=252,l=509;s(c,l,192,ua),s(c,l,177,so),n.save(),n.translate(c,l);for(let h=0;h<32;h++)n.rotate(ur/16),r(-3,-167,6,h%4===3?31:13,ua);n.restore(),s(c,l,124,"#efdeb5"),(i?["\u9009\u6A21\u578B","\u6311\u9898\u76EE","\u770B\u7ED3\u679C"]:["Model","Test set","Results"]).forEach((h,f)=>{let d=368+f*142;a("0"+(f+1),502,d,54,Hd,"left","monospace"),a(h,619,d,i?78:77,ua),f<2&&r(500,d+68,465,3,"#d6c9ac")})}let o=new mn(e);return o.anisotropy=4,o.colorSpace=Fe,ne("#fffcf2",.72,0,{map:o,alphaTest:.45,emissive:"#ffffff",emissiveMap:o,emissiveIntensity:.15})}function Xd(i){let t=new Ae,e=Rt(t),n=ze("#10414b",.35,.18);Z(e,$t,0,.036,0,1.67,.072,.89,.031),Z(e,n,0,.097,0,1.712,.114,.929,.046),Z(e,Ve,0,.093,0,1.717,.017,.93,.008);let s=Rt(e,0,io,0);s.rotation.x=-ha;for(let m of[-1,1]){let p=m===1?s:Rt(e,0,io,0);p.rotation.x=-ha*m,Z(p,n,0,-.531,.028*m,1.645,1.25,.056,.027),Z(p,"#ba9969",0,-.535,.081*m,1.566,1.178,.056,.027);for(let v=0;v<4;v++)Z(p,v%2?sn:"#d8bf93",0,-.535,m*(.065+.014*v),1.57,1.174,.011,.005);Z(p,sn,0,-.54,m*.108,1.552,1.16,.013,.006);for(let v=0;v<2;v++)Z(p,v?ye:Ve,.792,-.25-.218*v,.072*m,.101,.174,.011,.005)}let r=Ge(s,new hn(bl,no),Wd(i,!1),0,-no/2,.115);r.castShadow=!1;for(let m of[-.58,-.465,-.35,.35,.465,.58]){Ge(e,new li(.151,.021,10,36),Ve,m,io,0).rotation.y=ur/2;for(let p of[-1,1])Le(e,Se,m,io-.053,p*.142,.035,.012,.035,20)}let a=Rt(e,0,.17,.49);a.rotation.z=-ur/2,Hn(a,ye,0,0,0,.038,1.01,.038,6),Hn(a,oe,0,.527,0,.04,.095),Hn(a,"#eba080",0,.605,0,.038,.06),Hn(a,"#e1b36b",0,-.554,0,.011,.1,.04,8),Hn(a,$t,0,-.624,0,.002,.04,.012,8);for(let m of[-.39,.39])Z(e,Ve,m,.141,.499,.072,.094,.097,.018);fe(e);let o=Rt(t,0,io,0);o.rotation.x=-ha;let c=Rt(o,bl*(252/1024-.5),-no*509/768,.119);for(let m of[-1,1]){let p=new Ii;p.moveTo(-.06,0),p.lineTo(0,.22*m),p.lineTo(.06,0),Ge(c,new Ks(p),m===1?ye:Se)}Le(c,Ve,0,0,.001,.027,.006);let l=Sl*(ur-2*ha),u=60,h=new hn(bl,no,1,u),f=Ge(t,h,Wd(i,!0));f.frustumCulled=!1;let{position:d,normal:g}=h.attributes;d.setUsage(gl),g.setUsage(gl);let x=-1;return t.userData.play=m=>{if(m!==x){x=m;for(let p=0;p<=u;p++){let v=m*(no+l)-no*p/u,y=ha+Math.max(0,Math.min(l,v))/Sl,_=Math.cos(y),T=Math.sin(y),M=v<0?v:Math.max(0,v-l),C=io+Sl*T+M*_,R=Sl*_-M*T;for(let S=0;S<2;S++)d.setXYZ(p*2+S,(S-.5)*bl,C,R),g.setXYZ(p*2+S,0,T,_)}d.needsUpdate=g.needsUpdate=!0,h.computeBoundingBox(),h.computeBoundingSphere(),c.rotation.z=1.18-1.84*m+.37*Math.sin(ur*m*2)}},t.userData.play(0),t}function jy(i,t){let e=document.createElement("canvas");e.width=900,e.height=1030;let n=e.getContext("2d"),s="#122737",r="#fff5d9",a=t?"#db390e":"#006469",o=t?"#ffb452":"#52ded2",c=(g,x,m,p,v,y=0)=>{if(n.fillStyle=v,!y)return n.fillRect(g,x,m,p);n.beginPath(),n.roundRect(g,x,m,p,y),n.fill()},l=(g,x,m,p,v)=>{n.beginPath(),n.ellipse(g,x,m,p,0,0,Math.PI*2),n.fillStyle=v,n.fill()},u=(g,x,m,p,v,y)=>{n.fillStyle=v,n.font="900 "+p+'px "Arial Black", Arial, "PingFang SC", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(g,x,m,y)};c(0,0,900,1030,a),u("PaddlePaddle",165,59,41,r,264),u("HACKATHON",735,59,41,r,262),n.save(),n.beginPath(),n.rect(0,116,900,442),n.clip(),c(0,116,900,442,r),n.translate(450,350),n.strokeStyle=t?"#f5bc87":"#9bcfc9",n.lineWidth=4;for(let g=-10;g<=10;g++)n.beginPath(),n.ellipse(0,0,515,97+3*g,.048*g-.07,0,Math.PI*2),n.stroke();for(let g of[-1,1])n.save(),n.scale(g,1),n.beginPath(),n.moveTo(278,-44),n.lineTo(324,0),n.lineTo(278,44),n.lineWidth=22,n.strokeStyle=a,n.stroke(),n.restore();n.rotate(t?.083:-.083),l(0,0,201,199,s),l(0,0,189,187,"#3886e5");for(let g of[-1,1])c(192*g-28,-30,56,90,s,22),c(192*g-17,-17,34,64,"#ff7a25",13);l(0,45,159,154,s),l(0,45,148,143,"#ffbf83"),c(-188,-108,376,78,s,33),c(-177,-98,354,58,r,22),c(-65,-80,130,22,"#f25823",9),t||c(-80,7,160,18,s);for(let g of[-1,1])t?(l(63*g,40,24,37,s),l(63*g+4,33,10,17,"#8be8f8"),l(63*g+6,26,6,7,r)):(c(80*g-69,-5,138,88,s,[12,12,45,45]),c(80*g-53,9,73,10,"#718999",5));n.beginPath(),n.arc(0,80,45,.68,Math.PI-.68),n.strokeStyle=s,n.lineWidth=13,n.lineCap="round",n.stroke(),n.restore(),u(i?t?"\u5DE5\u4F5C\u4EBA\u5458":"\u53C2\u8D5B\u8BC1":t?"STAFF":"HACKER",450,718,i?220:203,r,806),c(0,870,900,160,s),c(0,870,900,10,o),u("LEON LIU",232,959,79,r,366);let f=519;for(let g of"311241123124231112412311"){let x=Number(g)*4;c(f,917,x,80,r),f+=x+6}let d=new mn(e);return d.anisotropy=8,d.colorSpace=Fe,new ln({map:d,roughness:.52,clearcoat:.24,clearcoatRoughness:.32,emissive:16777215,emissiveMap:d,emissiveIntensity:.14,specularIntensity:.32})}function Yd(i,t,e){let n=i/2,s=t/2,r=Math.PI/2,a=new Ii;return a.absarc(n-e,s-e,e,0,r,!1),a.absarc(e-n,s-e,e,r,2*r,!1),a.absarc(e-n,e-s,e,2*r,3*r,!1),a.absarc(n-e,e-s,e,3*r,4*r,!1),a.closePath(),a}function qd(i){let t=new Ae;t.name="Hackathon pass";let e=Rt(t,0,.93,0);e.rotation.x=-.28;let n=Rt(e,0,-.113,0),s=(h,f,d,g,x,m)=>{Ge(n,new Js(Yd(f,d,g),{depth:x,bevelThickness:m,bevelSize:m,bevelSegments:3,curveSegments:7}),h,0,0,-x/2)};s(ze("#233746",.39,.38),1.46,1.64,.084,.068,.025),s(ze("#ddd6c4",.31,.67),1.418,1.604,.063,.121,.012),s(Se,1.379,1.57,.049,.143,.006);let r=1.355,a=r*1030/900,o=new Ks(Yd(r,a,.042)),{position:c,uv:l}=o.attributes;for(let h=0;h<c.count;h++)l.setXY(h,c.getX(h)/r+.5,c.getY(h)/a+.5);for(let h of[!1,!0]){let f=Rt(n);h&&(f.rotation.y=Math.PI);let d=Ge(f,o,jy(i,h),0,0,.079);d.castShadow=!1,Z(f,$t,0,.705,.081,.35,.082,.016,.008),Z(f,oe,0,.76,.107,.228,.171,.044,.02),Z(f,be,0,.839,.077,.247,.064,.12,.022),Le(f,Se,0,.75,.128,.055,.012),Le(f,Ve,0,.75,.133,.04,.018),Le(f,be,0,.75,.143,.017,.003);for(let g=-3;g<=3;g++)Z(f,be,g*.027,.692,.132,.011,.027,.009,.003)}Z(n,oe,0,.864,0,.238,.059,.161,.02),Lt(n,Ve,0,.889,0,.084,.024,.009),fe(n);let u=Rt(e,0,.797,0);Lt(u,be,0,-.016,0,.051,.079,.01),jn(u,oe,.024,[[-.135,.166,0],[-.132,.082,0],[0,.044,0],[.132,.082,0],[.135,.166,0]],28),ui(u,be,.028,[-.156,.164,0],[.156,.164,0]),Z(u,Se,0,.204,0,.215,.146,.09,.044);for(let h=-5;h<=5;h++)Z(u,Math.abs(h)===4?ye:Se,h*.017,.209,.044,.014,.128,.011,.004);return Z(u,oe,0,.272,0,.218,.025,.104,.01),fe(u),t.userData.play=h=>{let f=Math.sin(Math.PI*h);n.rotation.y=-Math.PI*h,e.rotation.z=-.125*f,e.position.y=.93+.315*f},t}function Zd(){let i=new Ae,t=Rt(i),e=ze("#e1dac7",.37,.13),n=ze("#075766",.32,.17),s=ne("#18262b");for(let x of[-.59,.54])for(let m of[-.193,.193])Lt(t,ke,x,0,m,.103,.122);Z(t,Se,-.06,.163,0,1.54,.192,.751,.067),Z(t,e,-.06,.58,0,1.59,.899,.75,.09,4),Z(t,n,-.06,.926,-.06,1.595,.312,.66,.063);for(let x=0;x<10;x++)Z(t,s,-.54+x*.107,1.08,-.14,.05,.01,.288,.005);for(let x=0;x<3;x++)Z(t,oe,-.32,.65-x*.096,-.377,.66,.044,.026);bn(t,.343,.55,-.378,.4,.28,[["BAIDU",.5,.27,.294,"#183038","center"],["LAB",.5,.68,.32,"#183038","center"]]).rotation.y=Math.PI;let r=Rt(t,-.07,.676,.323);r.rotation.x=-.23,Z(r,n,0,0,0,1.56,.719,.212,.068),Z(r,be,0,0,.105,1.456,.544,.038,.018),Z(r,s,0,0,.125,1.426,.506,.067,.032);for(let x=0;x<4;x++)Le(r,Ve,(x%2-.5)*1.412,(x<2?1:-1)*.3,.107,.021,.013);let a=ze("#fc5432",.35,.24),o=ne("#76ffbd",.42,.05,{emissive:5570497,emissiveIntensity:.32});function c(x,m,p){Z(x,ne("#111c21"),m,0,0,.395,.388,.055,.024);let v=(y,_,T,M,C)=>{Z(x,y,m+_,T,.038,M,.064,.021,.01).rotation.z=C};p==="ok"&&(v(o,-.07,-.036,.147,-.81),v(o,.035,.012,.266,.913)),p==="no"&&(v(a,0,0,.306,.75),v(a,0,0,.306,-.75)),p==="wait"&&v(sn,0,0,.182,0)}let l=Rt(i);l.position.copy(r.position),l.rotation.x=r.rotation.x;let u=Rt(l,.462,0,.029);for(let x of[-.462,0]){let m=Rt(r,x,0,.14);c(m,0,"ok")}for(let[x,m]of["wait","no","wait"].entries()){let p=Rt(u);p.rotation.x=-x*2*Math.PI/3,c(Rt(p,0,0,.125),0,m)}for(let[x,m,p]of[[.706,.216,$t],[.767,.182,oe],[.818,.127,Se],[.894,.072,be]])Lt(t,p,x,.65,-.109,m,.093).rotation.z=-Math.PI/2;let h=Rt(i,.881,.65,-.109);Z(h,Ve,0,.354,0,.066,.706,.087,.026),Lt(h,be,0,.594,0,.069,.14),Be(h,a,0,.759,0,.148),Le(h,be,.043,0,0,.065,.078).rotation.y=Math.PI/2,Z(t,$t,-.31,.248,.384,.838,.149,.032,.014);let f=Rt(i,-.31,.248,.402),d=bn(f,0,0,0,.78,.109,[["BUILD     START",.5,.52,.72,"#ffdda7","center","monospace"]]),g=bn(f,0,0,0,.79,.109,[["PLAYTEST   \u2192   BUG",.5,.52,.69,"#ffba8b","center","monospace"]]);for(let x=0;x<4;x++)Z(t,x===3?ye:Se,.22+x*.098,.245,.389,.072,.14,.081,.022);return fe(t),i.userData.play=x=>{h.rotation.x=.13+1.859*x,u.rotation.x=2*Math.PI/3*te.smoothstep(x,.29,.91),g.visible=x>.57,d.visible=!g.visible},i.userData.play(0),i}function Jd(){let i=new Ae,t=Rt(i),e=ze("#2a7684",.31,.2),n=ze("#fd6336",.29,.11);Lt(t,ke,0,0,0,.844,.104,.026),Lt(t,e,0,.075,0,.888,.148,.05),Lt(t,Ve,0,.209,0,.865,.035,.015),Lt(t,sn,0,.242,0,.839,.053,.018);for(let c of[-1,0,1])Le(t,c===0?ye:sn,c*.096,.147,.886,.021,.012);for(let c of[-1,1]){let l=.485*c;Lt(t,Ve,l,.286,.014,.238,.027,.007),Lt(t,$t,l,.301,.014,.21,.024,.005)}let s=[-1,1].map((c,l)=>{let u=Rt(i,c*.485,.308,.014);Be(u,c===-1?n:e,0,.144,0,.184,.165,.168),Lt(u,sn,0,.232,0,.124,.057),Be(u,ne(l?"#d78955":"#ffc688"),0,.41,0,.18,.185,.174),Be(u,$t,0,.462,-.05,.188,.169,.151);for(let h of[-1,1])Be(u,$t,.06*h,.42,.161,.019,.026,.016,12),Be(u,l?Ve:Se,.172*h,.426,0,.039,.061,.041,12);if(!l)Lt(u,Se,0,.535,.04,.201,.038),Be(u,Se,0,.548,-.01,.164,.111,.157),Be(u,ye,0,.658,-.01,.03);else{Be(u,$t,.115,.605,-.04,.087);for(let h of[-1,1])Ge(u,new li(.053,.009,6,24),Se,.061*h,.411,.176)}return fe(u)}),r=Rt(i,0,.304,-.119);Lt(r,Se,0,0,0,.187,.087,.03),Lt(r,Ve,0,.067,0,.135,.036),Lt(r,be,0,.085,0,.056,.584),Lt(r,$t,0,.52,0,.105,.096);let a=Rt(r,0,.619,0);Z(a,Ve,0,0,0,.65,.088,.123,.04);for(let c of[-1,1])Z(a,Ve,c*.322,.2,0,.065,.452,.135,.031),Lt(a,oe,c*.255,.418,0,.081,.113,.016).rotation.z=-c*Math.PI/2;let o=Rt(a,0,.421,0);Z(o,oe,0,0,0,.509,.68,.39,.156,5);for(let c of[-1,1]){for(let l=-2;l<=2;l++)Z(o,$t,0,l*.083,c*.181,.43-.014*l*l,.053,.036,.018,3);Z(o,be,0,0,.2*c,.054,.491,.023,.011)}return Z(o,Se,0,0,.214,.169,.161,.03,.015),Le(o,n,0,0,.235,.057,.026),fe(o),fe(t),i.userData.play=c=>{s.forEach((l,u)=>{let h=te.smoothstep(c,u*.19,.72+u*.23);l.scale.set(.87+.13*h,.001+h,.87+.13*h),l.rotation.y=(u?-1:1)*(.42-.24*h),l.rotation.z=(u?-1:1)*Math.sin(h*Math.PI)*.2}),r.rotation.y=.22-1.1*c,a.rotation.z=-.08+.59*c,o.rotation.x=-.16+.26*c},i.userData.play(0),i}var Ls=Math.PI,wl=2*Ls,Us=kl.length,Ns=wl/Us,Fs=i=>(i%Us+Us)%Us,Qd=kl,$y={bridge:Gd,internlm:Xd,hackathon:qd,agent:Zd,aaif:Jd};function t_(i,t,e,n,s,r,a){let o=new Ii;o.absarc(0,0,r,e,n,!1),o.absarc(0,0,s,n,e,!0),o.closePath();let c=new Js(o,{depth:a,bevelSize:.008,bevelThickness:.011,bevelSegments:2,curveSegments:20}),l=Ge(i,c,t,0,0,0);return l.rotation.x=-Ls/2,l}function e_(i){let t=ze("#183e46",.355,.34);Lt(i,$t,0,.014,0,1.873,.064,.018,152),Lt(i,t,0,.075,0,1.838,.113,.032,160),Lt(i,ne("#e3b774",.29,.71),0,.15,0,1.787,.074,.017,150),Lt(i,ze("#f2e8d2",.59,.025),0,.207,0,1.751,.064,.024,140);for(let n=0;n<3;n++)Ln(i,n===0?oe:"#c4ad8d",0,.272,0,[[1.63+n*.036,0],[1.62+n*.036,0]],152);for(let n=0;n<3;n++){let s=Rt(i);s.rotation.y=wl*n/3+Ls,Lt(s,oe,0,.27,1.545,.055,.009,.001,20),Z(s,$t,0,.282,1.545,.058,.002,.01,0).rotation.y=.7}we(i,-.92,-.18,2.17,1.91,.42,.279);for(let n of[-1,1])we(i,-.92+n*.269,-.179-n*.055,.924,1.19,.85,.281);we(i,.7,.303,2.18,1.502,.21,.279),Lt(i,ne("#bead8c",.42,.55),.74,.272,.213,.662,.018,.009),Lt(i,Se,.74,.289,.213,.639,.036,.016),Lt(i,ne("#426262",.39,.22),.74,.323,.213,.559,.011,.005),Lt(i,$t,.74,.329,.213,.528,.009,.003),Lt(i,ne("#253a43",.305,.205),.74,.337,.213,.488,.012,.004);let e=Rt(i,.74,.355,.213);e.rotation.y=.46;for(let[n,s]of[[.307,.134],[.177,.268]]){let r=new Re(new li(1,.058,8,48),oe);r.rotation.x=Ls*.5,r.scale.set(n,s,.145),e.add(r)}Lt(e,ye,0,0,0,.061,.013,.002);for(let n=0;n<13;n++){let s=wl*n/13;Lt(i,n%3?oe:ye,.74+.602*Math.cos(s),.324,.213+.602*Math.sin(s),.021,.005,.002,12)}}function n_(){let i=new Ae;Lt(i,ke,-.728,-.024,0,.205,.091,.033),Lt(i,be,-.728,.063,0,.159,.037,.011),Lt(i,Se,0,.075,0,.788,.09,.031,96),Lt(i,ye,0,.133,0,.811,.042,.011,96),Lt(i,oe,0,.166,0,.826,.045,.022,96),Lt(i,sn,0,.202,0,.79,.018,.008,96),we(i,.055,0,1.65,1.28,.38,.222),we(i,0,0,1.29,.965,.5,.223);for(let t=-1;t<=1;t++)Z(i,t?la:ye,t*.064,.119,.788,.034,.024,.012,.004);return fe(i)}function Kd(i,t){let e=Rt(i),n=Rt(e),s=Rt(e),r=Rt(e,0,.276,0),a=Rt(e),o=Rt(e),c=n_();o.add(c);let l=ze("#e1d5c0",.365,.55,!0);Lt(a,ke,0,.001,0,2.592,.043,.022,164),Lt(a,l,0,.006,0,2.58,.052,.017,176),Lt(a,Se,0,.045,0,2.536,.026,.012,176),e_(s),fe(s);let u=Rt(a,0,0,0);Z(u,ke,0,.008,2.638,.344,.092,.252,.037,3),Z(u,ye,0,.066,2.618,.282,.089,.282,.03,3),Z(u,sn,0,.114,2.618,.025,.007,.234,.003);let h=ne("#ce3908",.37,.11),f=[],d=ze("#f3eee3",.51,.09);for(let at=0;at<Us;at++){let ft=Rt(n);ft.rotation.y=at*Ns;let Ot=Ns*.477,Nt=Rt(ft,0,.075,0),zt=t_(Nt,d,-Ls/2-Ot,-Ls/2+Ot,1.921,2.502,.06),Ct=String(at+1).padStart(2,"0"),O=bn(Nt,0,.074,2.206,.48,.315,[[Ct,.5,.52,.91,"#ffffff","center","Arial"]],"",!0),k=Rt(Nt);for(let nt of[-1,1]){let Mt=Rt(k);Mt.rotation.y=nt*.356;let mt=bn(Mt,0,.074,2.2,.825,.204,[[nt<0?Qd[at].mark:["VOICE","NOTES","PASS","TEST","MIC"][at],.5,.52,.76,"#ffffff","center","monospace"]],"",!0);O.material.color.set("#203035"),mt.material.color=O.material.color}for(let nt=-11;nt<=11;nt++){let Mt=Rt(k);Mt.rotation.y=nt*Ns/24,Z(Mt,nt===0?ye:"#84796a",0,.073,2.44,nt%4===0?.023:.011,.004,nt%4===0?.082:.04,.001,1)}for(let nt of[-1,1]){let Mt=Rt(k);Mt.rotation.y=nt*.541,Lt(Mt,oe,0,.067,2.174,.047,.012,.004,16),Z(Mt,$t,0,.08,2.174,.054,.003,.011,.001,1).rotation.y=.55}fe(k),f.push({cap:zt,tile:Nt,text:O})}for(let at=0;at<Us*10;at++){let ft=Rt(a);ft.rotation.y=at*wl/(Us*10),Z(ft,at%10===0?$t:oe,0,.056,2.567,.013,.014,.045,.002,1)}fe(a);let g=Rt(e,.74,.342,.213);Lt(g,Se,0,0,0,.334,.63,.024),Lt(g,be,0,.57,0,.318,.37,.013),Lt(g,ye,0,.859,0,.36,.06,.01),Lt(g,$t,0,.918,0,.397,.082,.022),fe(g);let x=new Map;function m(at){let ft=Qd[at].id;if(x.has(ft))return x.get(ft);let Ot=Rt(r),Nt=$y[ft](t);Ot.add(Nt);let zt=new pn;Nt.updateWorldMatrix(!0,!0),Nt.traverseVisible(vt=>{vt.isMesh&&(vt.geometry.boundingBox||vt.geometry.computeBoundingBox(),zt.union(vt.geometry.boundingBox.clone().applyMatrix4(vt.matrixWorld)))}),zt.applyMatrix4(new ge().copy(Ot.matrixWorld).invert());let Ct=zt.getSize(new L),O=zt.getCenter(new L),k=Math.min(2.38/Ct.y,2.7/Ct.x,2.55/Ct.z);Nt.position.sub(new L(O.x,zt.min.y,O.z)),Ot.scale.setScalar(k);let nt={bridge:-.235,internlm:-.167,hackathon:-.136,agent:-.19,aaif:-.31}[ft],Mt=Math.min(1.68/Ct.y,1.824/Ct.x,1.555/Ct.z),mt={obj:Ot,orientation:nt,scale:k,handSize:Mt,height:Ct.y*k};return x.set(ft,mt),mt}let p=-1,v=null,y=0,_=-1,T=0,M=0,C=at=>at*at*(3-2*at),R=new L,S=new L,w=0,I=0,N=0,D=0,H=0,B=0,G=0,J={carry:0,reach:1,turn:0,offer:0,walk:0,hello:0};function W(at,ft,Ot,Nt,zt,Ct,O,k,nt){if(e.visible=Ot>1e-4,!e.visible)return y=0,p=-1,J.carry=0,v&&(v.obj.visible=!1),_=-1,v=null,null;e.position.y=-(1-Ot)*.53,s.position.y=n.position.y=a.position.y=-k*4,s.visible=n.visible=a.visible=k<.98,n.rotation.y=-at*Ns;let Mt=Fs(ft);if(p!==Mt&&(p>=0?T=Fs(Mt-p)<=Us/2?1:-1:y=1,p=Mt,f.forEach(({cap:mt,text:vt,tile:Zt},U)=>{mt.material=U===Mt?h:d,vt.material.color.set(U===Mt?"#fffbeb":"#202d34"),Zt.position.y=U===Mt?.121:.075})),Nt?(y=1,T=0):v&&_!==p?y=Math.max(0,y-zt*3.26):y=Math.min(1,y+zt*2.04),(!v||_!==p&&(y===0||Nt))&&(v&&(v.obj.visible=!1),_=p,v=m(p),v.obj.visible=!0,H=+nt,M=Nt?0:1),B=+nt,_===p){let mt=_===2?1.16:1.34,vt=B-H;H=Nt?B:H+Math.sign(vt)*Math.min(Math.abs(vt),mt*zt)}return G=4*H*(1-H),v.obj.children[0].userData.play(C(H)),Nt&&(M=0),M=Math.max(0,M-zt*1.08),I=C(te.clamp((Ot-.36)/.64,0,1)),w=C(y)*I,N=k,J.reach=w,J.carry=Ot,J.turn=T*Math.sin(y*Ls),J.offer=k+.47*G*(1-k),J.cue=G*(1-k),J.walk=Ot,D=O+Ct*.14+J.turn*.6,J}function it(at){if(!e.visible||!v)return;at.getWorldPosition(R),e.worldToLocal(R);let ft=C(Math.min(1,I*1.8));o.position.copy(R),o.position.x+=.728*ft,o.position.z+=.133,o.position.y+=.145,o.scale.setScalar(Math.max(.001,ft)),o.visible=ft>.01&&N<.99,g.scale.y=.002+Math.max(0,o.position.y-.269)*C(Math.min(1,(1-w)*1.32))*ft*(1-N),g.visible=g.scale.y>.008;let{obj:Ot,scale:Nt,handSize:zt,orientation:Ct,height:O}=v,k=C(Math.min(1,w*1.72));for(let nt of c.children)nt.material?.transparent&&(nt.material.opacity=.47*k*(1-N));r.position.copy(o.position),r.position.y+=.221*ft+.042*Math.sin(w*Ls),S.set(0,1.294-.5*O,.03),r.position.lerp(S,N),Ot.rotation.y=Ct*(1-.67*N)+D,Ot.scale.setScalar(Math.max(.001,te.lerp(zt,Nt,N)*k))}return{root:e,update:W,present:it,busy:at=>B!==+at||y<1||_!==p||H!==B||M>0,touches(at){if(!v||!e.visible)return!1;let ft=[];return v.obj.traverseVisible(Ot=>{Ot.isMesh&&ft.push(Ot)}),at.intersectObjects(ft,!1).length>0}}}var Tl=class extends qs{constructor(){super();let t=new Jn;t.deleteAttribute("uv");let e=new Tn({side:Dn}),n=new Tn,s=new tr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Re(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Fo(t,n,6),o=new Pn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new Re(t,ro(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Re(t,ro(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new Re(t,ro(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Re(t,ro(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new Re(t,ro(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Re(t,ro(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ro(i){return new Jo({color:0,emissive:16777215,emissiveIntensity:i})}function jd(){let i=new Ae;i.name="Pilot";let t=Math.PI,e=(P,X=.5,z=0,ut={})=>new Tn({color:P,roughness:X,metalness:z,...ut}),n=new ln({color:16732698,roughness:.285,metalness:.04,clearcoat:.45,clearcoatRoughness:.24,specularIntensity:.68}),s=e(16774887,.57),r=e(16775657,.3,.025),a=e(16734753,.42),o=e(2369847,.46,.09),c=e(10267053,.32,.54),l=e(4538698,.66),u=e(13959167,.28,0,{emissive:9961471,emissiveIntensity:2.55}),h=e(2737121,.27,.07,{emissive:4841214,emissiveIntensity:1.07}),f=e(16756013,.34,.11,{emissive:16751895,emissiveIntensity:.34}),d=new Rs(1,28,18),g=new Rs(1,20,12);function x(P,X,z,ut,Y,yt){let Tt=new Re(X,z);return Tt.position.set(ut,Y,yt),Tt.castShadow=Tt.receiveShadow=!0,P.add(Tt),Tt}function m(P,X,z,ut,Y){let yt=new Ae;return yt.name=X,yt.position.set(z,ut,Y),P.add(yt),yt}function p(P,X,z,ut,Y,yt,Tt,st,_t=d){let Vt=x(P,_t,X,z,ut,Y);return Vt.scale.set(yt/2,Tt/2,st/2),Vt}function v(P,X,z,ut,Y,yt,Tt,st,_t,Vt=3){return x(P,_t?new as(yt,Tt,st,Vt,_t):new Jn(yt,Tt,st),X,z,ut,Y)}function y(P,X,z,ut,Y,yt,Tt,st=.008,_t="y",Vt=32){let Ut=Math.min(st,Tt*.48,yt*.48),bt=Tt/2,wt=[new kt(0,-bt)];for(let At of[-1,1])for(let Et=0;Et<=3;Et++){let K=(At===1?Et:Et-3)*t/6;wt.push(new kt(yt-Ut+Ut*Math.cos(K),At*(bt-Ut)+Ut*Math.sin(K)))}wt.push(new kt(0,bt));let F=x(P,new Qs(wt,Vt),X,z,ut,Y);return _t==="x"&&(F.rotation.z=t/2),_t==="z"&&(F.rotation.x=t/2),F}let _=(P,X)=>Math.sign(P)*Math.pow(Math.abs(P),X);function T(P,X,z,ut,Y=80){let yt=[],Tt=[];for(let _t=0;_t<P.length;_t++){let[Vt,Ut,bt=0]=P[_t];for(let wt=0;wt<Y;wt++){let F=wt*t*2/Y,At=_(Math.cos(F),ut),Et=_(Math.sin(F),ut);if(yt.push(At*Vt*X,Et*Vt*z,Ut-bt*At*At*Vt*Vt),_t>0){let K=_t*Y+wt,lt=_t*Y+(wt+1)%Y;Tt.push(K-Y,lt-Y,K,lt-Y,lt,K)}}}let st=new Ke;return st.setAttribute("position",new me(yt,3)),st.setIndex(Tt),st.computeVertexNormals(),st}let M=new ln({color:3770846,roughness:.4,metalness:.04,clearcoat:.23,clearcoatRoughness:.29}),C=e(1394825,.46),R=e(2110804,.47,.13),S=e(16775142,.56),w=e(16169087,.58,0,{emissive:9846039,emissiveIntensity:.1}),I=e(15245161,.55,0,{emissive:12083762,emissiveIntensity:.085}),N=e(5253924,.49),D=e(1185568,.23,.14),H=e(593690,.32,0),B=new ln({color:16777215,vertexColors:!0,roughness:.187,metalness:.085,transparent:!0,opacity:.865,clearcoat:.85,clearcoatRoughness:.142,specularIntensity:.64,envMapIntensity:.63});function G(P,X,z,ut=.86,Y=64){let yt=[],Tt=[];z.forEach(([_t,Vt,Ut,bt=0],wt)=>{for(let F=0;F<Y;F++){let At=F*2*t/Y;if(yt.push(Vt*_(Math.cos(At),ut),_t,bt+Ut*_(Math.sin(At),ut)),wt){let Et=wt*Y+F,K=wt*Y+(F+1)%Y;Tt.push(Et-Y,Et,K,K,K-Y,Et-Y)}}});let st=new Ke;return st.setAttribute("position",new me(yt,3)),st.setIndex(Tt),st.computeVertexNormals(),x(P,st,X,0,0,0)}function J(P,X,z,ut,Y=16,yt=10,Tt=!0){let st=new Cs(ut.map(Vt=>new L(...Vt))),_t=x(P,new js(st,Y,z,yt,!1),X,0,0,0);if(Tt)for(let Vt of[ut[0],ut.at(-1)])p(P,X,...Vt,2*z,2*z,2*z,g);return _t}let W=m(i,"Suit",0,0,0),it=m(W,"Helmet",0,1.433,0);G(it,M,[[-.387,0,0,-.142],[-.377,.205,.18,-.159],[-.34,.33,.272,-.168],[-.289,.417,.345,-.158],[-.187,.507,.415,-.137],[-.085,.553,.465,-.103],[.095,.575,.497,-.077],[.265,.562,.497,-.05],[.4,.502,.425],[.49,.37,.325],[.56,.155,.14],[.565,0,0]]),G(it,M,[[.138,0,0],[.139,.49,.415],[.152,.551,.5,-.021],[.169,.577,.542,-.041],[.2,.59,.552,-.041],[.262,.591,.55,-.033],[.329,.577,.541,-.028],[.39,.55,.518,-.022],[.459,.513,.478,-.015],[.514,.463,.427,-.008],[.556,.406,.371],[.592,.34,.309],[.614,.264,.246],[.63,.182,.168],[.638,.092,.088],[.641,0,0]],.76),G(it,w,[[-.475,0,0,.125],[-.47,.092,.102,.126],[-.45,.184,.195,.125],[-.415,.265,.266,.113],[-.365,.333,.323,.1],[-.306,.39,.371,.096],[-.24,.431,.403,.093],[-.17,.454,.426,.09],[-.099,.465,.438,.086],[-.025,.467,.445,.082],[.083,.466,.448,.078],[.176,.459,.437,.071],[.249,.438,.426,.065],[.328,.412,.392,.062],[.393,.367,.354,.053],[.457,.309,.301,.042],[.509,.221,.207,.032],[.543,.12,.116,.02],[.551,0,0]],.845);let at=[];for(let P=0;P<=36;P++){let X=P*t/36-t/2,z=.498*Math.sin(X),ut=Math.sqrt(Math.max(0,1-Math.pow(Math.abs(z)/.498,10)));at.push([z,.119*ut,.073*ut,.502-.635*z*z])}let ft=G(it,S,at,.488,44);ft.rotation.z=t/2,ft.position.y=.3,J(it,N,.0155,[[-.094,-.24,.49],[-.066,-.275,.482],[0,-.286,.482],[.066,-.275,.482],[.094,-.24,.49]],22);let Ot=m(it,"Voice",0,-.264,.486),Nt=p(Ot,N,0,0,.006,.151,.085,.027);Ot.visible=!1,p(it,I,0,-.155,.516,.13,.071,.073);let zt=m(it,"Shades",0,.004,.034),Ct=m(zt,"Frame",0,0,0);function O(P,X,z,ut){let Y=[],yt=[],Tt=[];for(let Vt=0;Vt<ut.length;Vt++){let[Ut,bt]=ut[Vt];for(let wt=0;wt<56;wt++){let F=wt*t*2/56,At=Math.sin(F),Et=Math.cos(F),K=_(At,At>0?.46:.88)*.144*Ut,lt=_(Et,At>0?.57:.84)*.193*Ut,dt=X*(.216+lt*(1+K*.51));if(Y.push(dt,K-.017,.598+bt-dt*dt*.72-.37*K*K),z===B){let Ht=te.smoothstep(K,-.022,.133);Tt.push(.009+Ht*.106,.015+Ht*.129,.024+Ht*.142)}if(Vt){let Ht=Vt*56+wt,Xt=Vt*56+(wt+1)%56;X>0?yt.push(Ht-56,Xt-56,Ht,Xt-56,Xt,Ht):yt.push(Ht-56,Ht,Xt-56,Xt-56,Ht,Xt)}}}let _t=new Ke;return _t.setAttribute("position",new me(Y,3)),Tt.length&&_t.setAttribute("color",new me(Tt,3)),_t.setIndex(yt),_t.computeVertexNormals(),x(P,_t,z,0,0,0)}J(Ct,D,.023,[[-.062,.047,.594],[0,.063,.59],[.062,.047,.594]],16,12,!1);let k=[];for(let P of[-1,1]){let X=m(it,"Eye",0,0,0);p(X,D,0,0,0,.174,.209,.059),p(X,H,0,0,.008,.15,.188,.056);let z=m(X,"Optical sensor",0,0,.034);p(z,h,0,0,0,.074,.105,.024),p(z,u,-.013,.026,.011,.036,.039,.012,g),k.push({sign:P,eye:X,pupil:z}),J(it,N,.014,[[P*.105,.131,.527],[P*.174,.149,.513],[P*.243,.142,.49],[P*.295,.116,.459]],20),O(Ct,P,D,[[.86,-.034],[.952,-.033],[.981,-.029],[1,-.018],[1,.002],[.981,.013],[.944,.018],[.87,.018],[.831,.011],[.818,.004],[.82,-.023],[.86,-.034]]),O(Ct,P,B,[[.872,.001],[.761,.006],[.591,.012],[.402,.017],[.16,.021],[0,.022]]).castShadow=!1,J(Ct,D,.025,[[P*.388,.062,.482],[P*.492,.061,.417],[P*.578,.061,.368],[P*.609,.05,.295],[P*.613,.008,-.037]],18,12),p(Ct,c,P*.384,.075,.501,.025,.015,.014,g);let ut=m(it,"Ear flap",P*.493,-.061,.072);ut.rotation.z=P*.027,v(ut,S,-.018*P,-.022,.054,.204,.717,.513,.101,6),v(ut,M,.013*P,0,.043,.185,.74,.557,.092,6);let Y=m(it,"Comms",P*.577,-.035,.014);y(Y,R,P*.01,0,0,.193,.104,.018,"x",48),y(Y,r,P*.07,0,0,.176,.068,.018,"x",48),y(Y,c,P*.1,0,0,.145,.035,.01,"x",48),y(Y,n,P*.118,0,0,.126,.038,.012,"x",48),y(Y,o,P*.139,0,0,.067,.014,.005,"x",32),y(Y,f,P*.149,0,0,.029,.014,.005,"x",24);for(let yt=0;yt<3;yt++)y(Y,R,P*.012,-.247+yt*.022,-.002,.006,.049,.003,"x",12)}let nt=m(it,"Service hatch",0,-.038,-.586);nt.rotation.y=t,nt.rotation.x=.072,y(nt,C,0,0,-.017,.161,.035,.009,"z",56),y(nt,M,0,0,-.003,.153,.029,.008,"z",56);let Mt=m(nt,"Orbit",0,0,.013);Mt.rotation.z=.566;for(let[P,X]of[[.121,.051],[.074,.111]])x(Mt,new li(1,.068,8,56),S,0,0,0).scale.set(P,X,.079);p(Mt,S,0,0,0,.042,.042,.026);for(let P of[-1,1]){let X=m(it,"Fasteners",P*.31,-.039,-.517);X.rotation.y=t-.42*P;for(let z of[-.072,.072])y(X,C,0,z,-.018,.019,.048,.006,"z",20),y(X,c,0,z,.004,.014,.012,.002,"z",16),v(X,o,0,z,.01,.018,.003,.001,0,1).rotation.z=.6}let mt=m(it,"Radio",-.406,.433,-.095);mt.rotation.z=.32,y(mt,R,0,.04,0,.064,.069,.01,"y",24),y(mt,r,0,.078,0,.047,.055,.01,"y",24),y(mt,c,0,.168,0,.017,.196,.003,"y",16),y(mt,r,0,.259,0,.033,.037,.007,"y",20),p(mt,n,0,.306,0,.133,.133,.133);let vt=m(W,"Pack",0,.676,-.264);v(vt,o,0,0,.012,.744,.596,.194,.081),v(vt,a,0,.009,-.064,.69,.546,.149,.063),v(vt,r,0,.008,-.117,.46,.47,.088,.043);for(let P of[-1,1])v(vt,r,P*.336,.014,-.041,.145,.493,.166,.07),y(vt,a,P*.336,-.046,-.041,.086,.065,.011);v(vt,R,0,.074,-.162,.308,.136,.021,.008,2);for(let P=0;P<4;P++)v(vt,[n,f,h,h][P],.1-.067*P,.074,-.174,.041,.063,.009,.004,2);for(let P=0;P<3;P++)v(vt,c,0,-.017-P*.053,-.161,.237,.028,.024,.01,2);v(W,s,0,.64,0,.644,.645,.51,.223,5),y(W,o,0,.94,0,.312,.115,.031).scale.z=.92,y(W,c,0,.9,0,.305,.052,.017).scale.z=.93,v(W,o,0,.463,0,.635,.093,.498,.045),v(W,c,0,.465,.248,.151,.089,.042,.02),v(W,o,0,.466,.268,.089,.043,.016,.007,2),v(W,n,0,.71,.248,.316,.213,.068,.034),v(W,r,0,.714,.28,.277,.169,.028,.014),v(W,o,0,.738,.297,.214,.066,.017,.008,2),v(W,h,-.037,.738,.308,.102,.022,.008,.004,2);for(let P=0;P<3;P++)y(W,[a,f,c][P],P*.065-.065,.674,.3,.018,.011,.004,"z",16);let Zt=[],U=[],xt=T([[0,0],[.85,0],[.935,.003],[.98,.014],[1,.029],[1,.059],[.985,.071],[.94,.077],[0,.077]],.165,.224,.54,48),gt=T([[0,.065],[.983,.065],[1,.07],[1.004,.079],[1,.088],[.985,.094],[.9,.096],[0,.096]],.165,.224,.54,48),ct=T([[0,.086],[.97,.086],[.976,.1],[.968,.134],[.94,.158],[.895,.184],[.836,.202],[.705,.222],[.55,.235],[.4,.242],[0,.25]],.165,.224,.55,48);for(let P of[-1,1]){let X=m(i,"Boot",P*.188,0,0);X.rotation.y=P*.115,U.push(X),p(X,s,0,.343,0,.309,.425,.343),y(X,a,0,.249,.012,.153,.097,.017).scale.z=1.058,x(X,ct,r,0,0,.06).rotation.x=-t/2,x(X,xt,l,0,0,.06).rotation.x=-t/2,x(X,gt,a,0,0,.06).rotation.x=-t/2,v(X,s,0,.206,.14,.221,.064,.105,.03);let z=m(W,"Sleeve",0,0,0),ut=m(W,"Glove",0,0,0);p(z,s,0,-.091,0,.265,.388,.29),y(z,a,0,-.081,0,.138,.083,.012).scale.z=1.077,p(ut,s,0,-.012,0,.222,.278,.235),y(ut,o,0,-.068,0,.121,.088,.018),y(ut,a,0,-.101,0,.126,.064,.013),p(ut,r,0,-.211,0,.218,.248,.214),p(ut,r,-P*.081,-.182,.059,.115,.147,.127,g);let Y=m(z,"Telescopic elbow",0,-.258,0);y(Y,c,0,-.084,0,.082,.183,.014),y(Y,o,0,-.153,0,.097,.039,.006),y(Y,n,0,-.122,0,.085,.018,.004);let yt=m(ut,"Palm contact",0,-.218,0);Zt.push({sign:P,upper:z,lower:ut,palm:yt,piston:Y})}function Q(P,X=[]){let z=new Map;P.updateWorldMatrix(!0,!0);let ut=P.matrixWorld.clone().invert();function Y(yt){if(!X.includes(yt)){if(yt.isMesh&&!yt.material.transparent){let Tt=[yt.material.id,!!yt.geometry.index,!!yt.geometry.attributes.uv].join("/");z.has(Tt)||z.set(Tt,[]),z.get(Tt).push(yt)}yt.children.forEach(Y)}}Y(P);for(let yt of z.values()){if(yt.length<2)continue;let Tt=yt.map(_t=>_t.geometry.clone().applyMatrix4(new ge().multiplyMatrices(ut,_t.matrixWorld))),st=eo(Tt);Tt.forEach(_t=>_t.dispose()),st&&(x(P,st,yt[0].material,0,0,0),yt.forEach(_t=>_t.removeFromParent()))}}Q(it,[Ot,zt,...k.map(({eye:P})=>P)]),Q(Ct),Q(W,[it,...Zt.flatMap(({upper:P,lower:X})=>[P,X])]),Q(i,[W,...U]);let pt=new L,tt=new L(0,-1,0),ot=new L,Pt=new L,It=new en,A=0,b=0;function V(P=0,X=0,z=0,ut=0,Y=!1,yt=!1,Tt={},st=null){let{carry:_t=0,reach:Vt=1,turn:Ut=0,offer:bt=0,walk:wt=0,hello:F=0,point:At=0}=Tt,Et=1-Vt,K=te.lerp,lt=Tt.action,dt=lt?.power||0;i.position.y=lt?.jump||0;let Ht=yt?0:lt?.mouth||0;Ot.visible=Ht>.02,Ot.visible&&(Nt.scale.y=.011+.041*Ht,Nt.scale.x=.084-.017*Ht);let Xt=Tt.gait?.weight||0,_e=Tt.gait?.phase||0,Ft=Tt.gait?.speed>2,Te=wt>0&&wt<1?Math.sin(wt*2*t)*Math.sin(t*wt):0;U.forEach((he,ce)=>{let Ue=(ce===0?1:-1)*Te;he.position.y=.176*Math.max(0,Ue),he.position.z=.154*Ue,he.rotation.x=-.17*Ue;let Ze=dt*Math.max(0,(ce===0?1:-1)*(lt?.knee||0));if(he.position.y+=Ze,he.position.z+=Ze*.9,he.rotation.x-=Ze*2.26,Xt){let Ye=_e+Math.PI*ce,Bt=Math.max(0,Math.sin(Ye))*Xt;he.position.y+=Bt*(Ft?.203:.145),he.position.z-=Xt*Math.cos(Ye)*(Ft?.185:.159),he.rotation.x+=.327*Bt*Math.cos(Ye)}}),W.position.y=.007*Math.sin(P*2.05)+Math.abs(Te)*.06-.042*Et*_t,W.rotation.set(.042*_t*Et,_t*(.012+Et*.18),-.056*_t*Et),Xt&&(W.position.y+=Xt*(.073*Math.abs(Math.sin(_e))-.021),W.rotation.x+=(Ft?.143:.06)*Xt,W.rotation.z+=.064*Math.sin(_e)*Xt,W.rotation.y+=.145*Math.cos(_e)*Xt),it.rotation.order="YXZ",it.rotation.set(-.249-.109*z-.012*Math.sin(P*1.71),.19*X,.014*Math.sin(P*1.48)+.075*ut),it.rotation.x=K(it.rotation.x,-.327+.448*Et+.078*z+.03*Math.sin(P*2.1)-.085*F,_t),it.rotation.y=K(it.rotation.y,.029+X*.135+Et*.52+Ut*.09+.18*bt-.132*F,_t),it.rotation.z=K(it.rotation.z,-.039-.021*Math.cos(P*2.7)+Ut*.036+.12*F,_t),lt&&(W.position.y+=(lt.height||0)*dt,W.rotation.y+=(lt.turn||0)*dt,W.rotation.z+=(lt.lean||0)*dt,it.rotation.x=K(it.rotation.x,lt.pitch??it.rotation.x,dt),it.rotation.y=K(it.rotation.y,lt.yaw??it.rotation.y,dt),it.rotation.z=K(it.rotation.z,lt.roll??0,dt),X=K(X,lt.eyesX||0,dt),z=K(z,lt.eyesY||0,dt));let ee=st&&!yt?st.weight*(1-(Tt.staging??dt))*(1-(Tt.cue||0))*(1-.83*F):0;Tt.cue&&(it.rotation.y+=.53*Tt.cue,it.rotation.x+=.165*Tt.cue,it.rotation.z-=.086*Tt.cue,X+=.69*Tt.cue),ee>1e-4&&(it.rotation.y=K(it.rotation.y,st.yaw,ee),it.rotation.x=K(it.rotation.x,st.pitch,ee),it.rotation.z=K(it.rotation.z,-.062*st.x,ee*.82),X=K(X,st.x,ee),z=K(z,st.y,ee));let rn=Math.max(.001,Math.min(P-b,.09));b=P;let En=Math.max(Number(Y),st?.glasses||0),gn=lt?K(En,lt.open??En,dt):En;A=yt?gn:te.damp(A,gn,8,rn);let Cn=A*A*(3-2*A);zt.rotation.x=-Cn*.77,Ct.position.z=.104*Cn+.047*Math.sin(t*Cn);let Wi=yt?1:1-.9*Math.pow(Math.max(0,Math.cos(P*1.56)),410);for(let{sign:he,eye:ce,pupil:Ue}of k){let Ze=te.clamp(X,-1,1),Ye=te.clamp(z,-1,1),Bt=he*.19+.015*Ze+_t*(.009+.011*Et+.009*bt),Fi=-.018+.016*Ye-.022*Et*_t;Ue.position.set(.036*Ze,-.003+.034*Ye,.035-.004*Ze*Ze-.003*Ye*Ye),ce.position.set(Bt,Fi,.527-.59*Bt*Bt),ce.rotation.set(0,.95*Bt,0);let Rn=he===1?lt?.wink:0;ce.scale.y=K(Wi,1-.92*Math.max(Rn||0,lt?.shut||0),dt)}for(let{sign:he,upper:ce,lower:Ue,piston:Ze}of Zt){let Ye=he>0?ut:0,Bt=At*he>0?Math.abs(At):0,Fi=.024*Math.sin(P*2.1+he);if(ce.position.set(he*(.318+.066*Ye**3),.786+.073*Ye,.016),ce.rotation.set(-.131-.265*Ye,0,he*(.356+Fi+1.375*Ye),"ZXY"),Bt>0&&(ce.rotation.x-=.22*Bt,ce.rotation.z+=he*.85*Bt),_t>0){let E=he>0;ce.position.x=K(ce.position.x,he*.359,_t),ce.position.y=K(ce.position.y,.793,_t),ce.rotation.x=K(ce.rotation.x,E?-.45-.17*bt:-.22-.17*F,_t),ce.rotation.z=K(ce.rotation.z,E?1.256-.81*Et+.082*bt:-.36-.085*Et-1.47*F,_t)}let Rn=he>0?lt?.right:lt?.left,pi=he===1?.162*Vt*_t:0;Rn&&(ce.position.x=K(ce.position.x,he*.352,dt),ce.position.y=K(ce.position.y,.818,dt),ce.rotation.x=K(ce.rotation.x,Rn[2],dt),ce.rotation.z=K(ce.rotation.z,Rn[0]*he,dt),pi=K(pi,Rn[4]||0,dt)),Xt&&(ce.rotation.x=K(ce.rotation.x,-.255+.71*he*Math.cos(_e),Xt),ce.rotation.z=K(ce.rotation.z,he*.367,Xt)),Ze.visible=pi>.006,Ze.scale.y=Math.max(.001,pi/.162),pt.set(0,-.26-pi,0).applyQuaternion(ce.quaternion),Ue.position.copy(ce.position).add(pt),Ue.rotation.set(-.235-.097*Ye,0,he*(.225+2.036*Ye+.236*Ye*Math.sin(P*5.5)-Fi),"ZXY"),Bt>0&&(Ue.rotation.x-=.17*Bt,Ue.rotation.z+=he*1.57*Bt),Rn&&(Ue.rotation.x=K(Ue.rotation.x,Rn[3],dt),Ue.rotation.z=K(Ue.rotation.z,Rn[1]*he,dt)),Xt&&(Ue.rotation.x=K(Ue.rotation.x,-.508+.618*he*Math.cos(_e),Xt));let ti=he===1?lt?.rightTarget:lt?.leftTarget,mi=(lt?.grip||0)*(he===1?1:lt?.support??1);if(ti&&mi>0){if(W.worldToLocal(ot.copy(ti)),lt.prop==="photos")Pt.set(he*.092,-.02,-.19).normalize();else if(lt.prop==="jam"){let rt=he===1&&lt.pin||0;ce.position.y+=rt*mi*.044,ce.position.x+=rt*mi*.045,ce.position.z+=rt*mi*.124,Pt.set(.218-.338*rt,.135+.065*rt,-.061-.022*rt).normalize()}else Pt.set(-.069,.203,.027).normalize();ot.addScaledVector(Pt,.218).sub(ce.position);let E=ot.length();ce.quaternion.slerp(It.setFromUnitVectors(tt,ot.normalize()),mi),Ue.quaternion.slerp(It.setFromUnitVectors(tt,Pt.negate()),mi);let q=K(pi,Math.max(0,E-.26),mi);Ze.visible=q>.006,Ze.scale.y=Math.max(.001,q/.162),Ue.position.copy(ce.position).add(pt.set(0,-.26-q,0).applyQuaternion(ce.quaternion))}if(_t>0){let E=he>0;Ue.rotation.x=K(Ue.rotation.x,E?-.48-.19*bt:-.23,_t),Ue.rotation.z=K(Ue.rotation.z,E?1.68-.865*Et+.2*bt:-.25-.18*Et-(2.24+Math.sin(P*12)*.3)*F,_t)}}}return V(),{root:i,update:V,palm:Zt[1].palm}}var $d=i=>Math.min(1,Math.max(0,i)),$=(i,t,e)=>{let n=$d((i-t)/(e-t));return n*n*(3-2*n)},Wn=(i,t,e)=>$(Math.abs(i-t),e,0),i_=(i,t,e)=>{let n=$d((i-t)/e);return 4*n*(1-n)},s_={about:[1.38,.23],mic:[1.46,.29],photos:[2.986,.266],code:[1.31,.21],jam:[3.06,.235],light:[2.14,.45],day:[1.67,.27],plant:[3.36,.68],koi:[4.72,.66],nap:[4.11,.94],archive:[1.16,.24],music:[2.36,.26],lamp:[1.56,.37]};function tp(){let i=null,t=null,e=new Map;function n(s){i?.preview&&!i.end&&(i.end=s)}return{get live(){return!!i||!!t},clear(){i=t=null},interrupt(){i?.solo&&!i.end&&(i.end=performance.now())},preview(s){let r=performance.now();n(r),t=s?{key:s==="light"?"lamp":s,at:r+102}:null},play(s,r=!1,a=performance.now(),o=!1){t=null;let c=e.get(s)||0;o||e.set(s,c+1),i={key:s,t:0,power:0,start:a,alt:c%2,nth:c,preview:r,solo:o,fade:1}},sample(s){if(t&&s>=t.at&&(t.key?this.play(t.key,!0,s,!1):this.clear()),!i)return null;let r=i.key==="code"?.58:1,[a,o]=s_[i.key],c=i.t=Math.max(0,(s-i.start)*.001*r);return i.fade=i.end?$(s,i.end+(i.solo?218:112),i.end):1,c>=a||!i.fade?(i=null,null):(i.power=$(c,0,o)*$(c,a,a-(i.solo?.658:i.key==="plant"?.64:.38))*i.fade,i)}}}function fu({t:i,key:t,power:e,alt:n,stroke:s,depart:r,cameraLift:a}){let o={power:e,pitch:-.31,yaw:-.17,roll:0,open:1},c=Math.sin(12*i),l=1-$(i,.51,.86),u=n?-1:1;switch(t){case"koi":{let h=$(i,.24,1.25)*$(i,4.46,3.47),f=Wn(i,2.225,.373),d=Wn(i,2.58,.443),g=Wn(i,3.25,.74);o.yaw=.747-.799*g,o.pitch=.233-.357*f-.55*g,o.roll=-.174+.228*f+.087*g,o.turn=.034+.085*h,o.eyesX=1-g,o.eyesY=-.91+.83*f+.91*g,o.height=-.057+.091*h-.069*d,o.lean=-.066+.122*f,o.right=[.59+.818*h+.19*f-.21*d,1+1.01*h-.103*d,-.483,-.575,.182*h],o.left=[.52+.835*f+.38*d,.503+.973*f,-.294,-.39],o.wink=Wn(i,3.315,.172);break}case"nap":{let h=$(i,.64,1.61)*$(i,3.51,2.88);o.pitch=-.677+.916*h+.061*Math.sin(i*5.7),o.roll=.21*h,o.height=-.109*h+.041*(1-h),o.shut=$(i,.547,.984)*$(i,3.5,3.09),o.left=[1.91-.91*h,2.331+.48*h,-.21,-.49,.09],o.right=[1.91-.91*h,2.219+.55*h,-.25,-.47,.091];break}case"about":{let h=i_(i,.16,.47);o.jump=.212*h*e,o.knee=.11*h,o.height=-.083*Wn(i,.14,.135)-.06*Wn(i,.664,.114),o.roll=.139*u,o.pitch=-.39+.17*Wn(i,.7,.17),o.lean=.064*u,o.wink=Wn(i,.63,.14),o[n?"left":"right"]=[1.76,2.53+c*.53,-.21,-.22,.094],o[n?"right":"left"]=[.68+.58*h,.97+.5*h,-.19,-.46];break}case"photos":{let h=a??$(i,.296,.897)*$(i,1.963,1.267),f=$(i,1.43,2.03),d=$(i,0,.28)*$(i,2.19,1.9)*(1-h);o.height=-.132*d+.029*h,o.turn=.164*d,o.lean=-.103*d+.045*h,o.pitch=.49*d-.18*h-.185*f,o.yaw=.21*d-.082*h+.22*f,o.eyesX=.45*d,o.eyesY=-d,o.wink=Wn(i,1.038,.198),o.roll=-.086*h+.142*f,o.left=[.534,.717,-.59,-.49],o.right=[.697,.746,-.47,-.42];break}case"mic":o.yaw=-.329+.552*(1-l),o.roll=.247,o.pitch=-.19+.116*Math.sin(9*i-.84),o.lean=.091,o.turn=-.192,o.right=[1.746,2.866,-.215,-.43,.052],o.left=[.74,1.03+.21*c,-.21,-.41],o.shut=n?Wn(i,.51,.36):0,o.eyesX=-.9;break;case"code":{let h=Math.max(...[.22,.4,.6].map(d=>Wn(i,d,.092))),f=1-$(i,.615,.845);o.turn=.16*f,o.lean=-.17*f,o.yaw=-1.19+1.538*f,o.pitch=-.352+(.735+.061*h)*f,o.eyesX=-.6+.96*f,o.eyesY=-f,o.height=-.065*f+.026*(1-f),o.right=[1.63-(.79+.225*h)*f,2.41-(1.97+.454*h)*f,-.16+.19*f,-.28+.5*f,.126],o.left=[.616,.547,-.36,-.39],o.wink=Wn(i,.95,.15);break}case"jam":{let h=$(i,0,.38)*$(i,2.78,2.28);o.pitch=.318*h,o.yaw=-.17*h,o.lean=.038*h,o.height=-.094*h,o.roll=.096*h,o.eyesY=-.83*h,o.wink=Wn(i,1.47,.157),o.right=[.64,.95,-.264,-.467],o.left=[.64+.2*h,.57,-.265,-.317];break}case"plant":{let h=$(i,.32,1.22)*$(i,2.98,2.04);o.yaw=1.19-.64*h,o.pitch=-.17-.26*Math.sin(Math.PI*h)-.06*h,o.eyesX=.91,o.eyesY=.44-.92*h,o.lean=.058,o.roll=-.145*h,o.right=[1.35,2.12,-.42,-.58,.162],o.left=[.53,.36,-.33,-.42];break}case"lamp":o.yaw=-.51,o.pitch=-.89,o.roll=.095,o.eyesY=1,o.eyesX=-1,o.left=[2.21,2.6,-.36,-.41,.143],o.right=[.65,.38,-.22,-.33];break;case"light":{let h=$(i,.12,.64)*$(i,1.8,1.36);o.shut=h,o.pitch=-.605+.64*h,o.roll=.174*h,o.height=-.076*h,o.left=[1.87,2.33,-.16,-.35,.09],o.right=[1.85,2.25,-.13,-.38,.08];break}case"day":o.yaw=-.54,o.pitch=-.655+.25*Wn(i,.53,.19),o.roll=-.125,o.shut=.75*Wn(i,.44,.33),o.left=[2.4,3.36,-.82,-.77,.214],o.right=[.94,.66,-.24,-.21];break;case"archive":o.pitch=.15,o.yaw=.28,o.right=[1.31,.73,-.66,-.85,.15],o.left=[.729,.83,-.22,-.24],o.height=-.089;break;case"music":{let h=Math.sin(i*Math.PI*4);o.open=0,o.height=.047*Math.abs(h),o.lean=.084*h,o.roll=.124*h,o.pitch=-.34+.136*Math.cos(i*Math.PI*8),o.knee=.07*h,o.left=[1.38+.33*h,2.21+.48*h,-.31,-.29,.05],o.right=[1.38-.33*h,2.21-.48*h,-.31,-.29,.05];break}}return o}function du(i,t){return fu({key:"photos",t:1,power:t,cameraLift:i})}function ep(i){let t=Rt(i),e=[],n=ne("#ffb015",.25,.16),s=ne("#fff3bd",.32,.08);for(let o of[-1,1]){let c=Rt(t),l=Rt(c);l.scale.x=o;for(let[u,h,f,d,g]of[[.156,.097,.147,.095,.65],[.106,-.074,.105,.092,-.48]]){let x=Rt(l,u,h);x.rotation.z=g,Be(x,Se,0,0,0,f,d,.025,20),Be(x,ye,-.013,0,0,f*.755,d*.81,.028,20),Be(x,n,-.026,0,0,f*.49,d*.62,.03,20);for(let m=-1;m<=1;m++)Be(x,s,f*(.81-.103*Math.abs(m)),d*m*.43,.012,.011,.011,.01,10)}fe(l),e.push([o,c]),ui(t,oe,.006,[0,.137,0],[o*.064,.219,.016]),Be(t,Ve,o*.064,.219,.016,.018,.018,.018,12)}Be(t,Ve,0,0,0,.035,.143,.037),Be(t,Se,0,.125,0,.045,.048,.046),t.traverse(o=>o.raycast=()=>{});let r=new L,a=new L(2.09,1.32,-1.09);return t.visible=!1,(o,c)=>{if(t.visible=o?.key==="plant",!t.visible)return;let{t:l}=o,u=$(l,.024,1.34)*$(l,3.31,2.07),h=Math.sin(Math.PI*u);i.worldToLocal(c.getWorldPosition(r)),r.y+=.255,t.position.lerpVectors(a,r,u),t.position.y+=h*(.847+.102*Math.sin(l*9)),t.position.z+=h*.836,t.rotation.set(-.425+.18*h,-.14+.29*Math.sin(l*4),.125+.36*Math.cos(l*5)*h),t.scale.setScalar(.96*(o.fade??1)*$(l,0,.31)*$(l,3.35,3.08));let f=.34+.222*Math.cos(l*6)+h*(.22+.496*Math.sin(l*19));for(let[d,g]of e)g.rotation.y=-d*f}}var{lerp:oo,damp:np,clamp:r_}=te,Gi=(i,t,e)=>i+Math.sign(t-i)*Math.min(e,Math.abs(t-i));function ip(i,t,e){let{root:n,slots:s,disks:r}=i,a=new L,o=new L,c=new L,l=new L,u=new en().setFromAxisAngle(new L(0,1,0),Math.PI),h=new en,f=new en,d=new ge,g=new Ci,x=new L,m=new pn(new L(-.54,-.06,-.51),new L(.54,.072,.49)),p=.107,v={speed:1.96,weight:0,phase:0},y=-1,_=-1,T=0,M=0,C="rest",R=-1,S=0,w=0,I=0,N=0,D=-1,H=0,B=0,G=-1,J=0;function W(k){R!==k&&(R=k,H=0)}let it=()=>D>=0?D:_<0?y:_,at=()=>D>=0?B:T;function ft(k){_=y=k,T=k<0?0:1,C="rest",R=D=G=-1,J=H=B=0,S=w=I=M=v.weight=0}function Ot(k,nt){if(nt){ft(k),e(k);return}y=k,W(-1),D===k&&k>=0?_<0?(B>0?(_=k,T=B,C="carry"):C="reach",B=0,D=-1):(G=k,J=B,B=0,C="release"):C==="rest"&&_!==y&&(C=D>=0?"release":"reach"),_===k&&(k<0&&C!=="cross"||T===1)&&e(k)}function Nt(k,nt,Mt){if(!nt)return;if(Mt){let It=C!=="rest";(It||D>=0)&&ft(y),It&&e(y);return}let mt=Math.min(k,.105);G>=0&&G!==y&&(J=Gi(J,0,mt*.63),J||(G=-1)),C==="rest"&&(H+=mt);let vt=R!==_&&H>=.096?R:-1;switch(C){case"rest":if(D<0&&vt>=0&&(D=vt),D>=0&&D===R){M<1?M=Gi(M,1,mt/.318):B=Gi(B,p,mt*.562);break}if(D<0){M=Gi(M,0,mt/.299);break}case"release":B>0?B=Gi(B,0,mt*.725):(M=Gi(M,0,mt/.224),M<=.42&&(D=-1,C==="release"&&(C=_===y?"finish":"reach")));break;case"reach":if(_===y){C="finish";break}M=Gi(M,1,mt/.45),M===1&&(_<0&&(_=y,_===G&&(T=J,J=0,G=-1)),C="carry");break;case"carry":T=Gi(T,_===y?1:0,mt/(_===y?1.14:.87)),T===0?(_=-1,C="cross"):T===1&&(C="finish",e(_));break;case"cross":if(y<0){C="finish",e(-1);break}M=Gi(M,.61,mt/.4),M===.61&&(C="reach");break;case"finish":if(_!==y){C="reach";break}M=Gi(M,0,mt/.48),M||(C="rest");break}let Zt=it(),U=s[Zt]?.pos,xt=$(M,0,.87),gt=$(at(),.177,.682),ct=oo(r_((U?.x||0)*.765-.882,-2.013,-.148),-.028,gt),Q=oo(-.168+(U?.z||0)*.357,.076,gt),pt=M?1-Math.exp(-mt*16):1,tt=(xt*(ct+1.256)-S)*pt,ot=(xt*(Q+.869)-w)*pt;S+=tt,w+=ot,I=oo(I,xt*oo(-.316+.073*(U?.x||0),1.78,gt),pt);let Pt=Math.hypot(tt,ot);v.phase+=Pt*Math.PI/.314,v.weight=np(v.weight,Math.min(1,Pt/mt/1.53),18,mt),v.weight<.004&&(v.weight=0)}function zt(k,nt,Mt,mt,vt,Zt){let U=vt?.atDisk?$(vt.t,.07,.51)*$(vt.t,2.7,2.19)*vt.fade:0;if(N=Mt?0:np(N,U,21,mt),i.open(k,N,t),!k)return Zt&&N>.01&&(Zt.prop="jam",Zt.grip=N,Zt.rightTarget=n.localToWorld(a.set(-.37,.54+.52*N,.791))),{number:-1,amount:N};let xt=it(),gt=at();for(let ct=0;ct<r.length;ct++){let Q=s[ct],pt=r[ct],tt=ct===_?T:ct===D?B:ct===G?J:0;Q.used.visible=ct===_&&tt>.146;let ot=Q.title,Pt=$(tt,.012,.089)*$(tt,.326,.199);if(ot.visible=Pt>0,ot.material.opacity=Pt,!tt)continue;let It=$(tt,0,.305),A=$(tt,.219,.723),b=$(tt,.735,1);n.getWorldQuaternion(f).invert(),t.wrap.getWorldQuaternion(h).premultiply(f).multiply(u),n.worldToLocal(t.wrap.localToWorld(c.set(.317,.351,1.258-.948*b))),l.copy(pt.position),l.y+=.956*It,l.z-=.14*It,l.lerp(c,A),l.y+=.384*Math.sin(A*Math.PI),pt.position.lerp(l,k),pt.quaternion.slerp(h,$(tt,.263,.72)*k),pt.visible=b<.999||k<.98}if(xt>=0&&M){let ct=$(gt,.264,.684);r[xt].localToWorld(a.set(-.509+.791*ct,.079,-.315-.204*ct)),r[xt].localToWorld(o.set(-.47+.141*ct,.068,.151-.635*ct))}return{number:nt,amount:$(k,.12,.779)}}function Ct(k){let nt=k.action;k.gait=v;let Mt=at();if(!M){R>=0&&(nt.eyesX=.31+.4*(R%4-1),nt.eyesY=-.69,nt.yaw=.093+.102*(R%4),nt.pitch=.091);return}let mt=1-$(Mt,.028,.31);k.staging=Math.max(k.staging,M),nt.yaw=oo(nt.yaw,-.329+.415*mt,M),nt.pitch=oo(nt.pitch,.12+.331*mt+.225*$(Mt,.62,.99),M),nt.turn=.077*M,nt.height=-.078*M,nt.lean=-.087*M,nt.eyesY=(-.922+.744*Math.sin(Mt*Math.PI))*M,D>=0&&(nt.eyesX=.055+.268*(D%4),nt.roll=-.078*M,nt.height+=.124*M,nt.pitch-=.118*M,nt.yaw+=(.169+.093*(D%4))*M,nt.turn=-.107*M,nt.lean=-.042*M),nt.prop="jam",nt.pin=$(Mt,.309,.16),nt.grip=it()<0?0:$(M,.45,1),nt.rightTarget=a,nt.leftTarget=o,nt.support=$(Mt,.12,.28)*$(Mt,.739,.484)}function O(k){let nt=1/0,Mt=-1;for(let mt=0;mt<s.length;mt++)if(g.copy(k).applyMatrix4(d.copy(s[mt].slot.matrixWorld).invert()),g.intersectBox(m,x)){let vt=g.origin.distanceToSquared(x);vt<nt&&(nt=vt,Mt=mt)}return D>=0&&B>0&&Mt!==D&&(g.copy(k).applyMatrix4(d.copy(r[D].matrixWorld).invert()),g.intersectBox(m,x)&&x.z<-.105&&(Mt<0||x.z>-.402))?D:Mt}return{reset:ft,swap:Ot,place:zt,pose:Ct,pick:O,tick:Nt,hover:W,get x(){return S},get z(){return w},get yaw(){return I},get busy(){return C!=="rest"||D>=0&&B<p||M>0&&D<0}}}var o_=ne("#fff6de",.7),fa=ze("#ede4cc",.39,.06),{lerp:pu}=te,mu=i=>String(i+1).padStart(2,"0");function a_(i,t){let e=Rt(i),n=vr[t];e.name="disk-"+n.id;let s=ze(n.color,.39,.04);Z(e,s,0,0,0,.974,.081,.974,.031).name="skip",Z(e,$t,.013,.042,.31,.586,.012,.317,.005),Z(e,oe,.027,.051,.312,.439,.01,.318,.004),Z(e,Ui,-.048,.058,.314,.108,.005,.236,.002);for(let r=0;r<4;r++)Z(e,be,.157+r*.018,.057,.314,.006,.002,.222,0);for(let r of[-1,1])Z(e,$t,.416*r,.043,-.389,.056,.007,.062,.002),Z(e,oe,.416*r,.048,-.406,.049,.004,.025,.001);Z(e,ke,0,.041,-.145,.767,.006,.541,.003),Z(e,o_,0,.047,-.145,.751,.01,.522,.004),bn(e,0,.054,-.208,.71,.376,[[mu(t),.02,.361,.535,"#102429"],[n.id==="past"?document.documentElement.lang.startsWith("zh")?"\u4EE5\u524D\u7684\u6211":"PAST ME":n.short,.982,.351,Math.min(.261,1.49/n.short.length),"#162f39","right"],["L.LIU     /     "+n.year,.982,.801,.161,"#6c5144","right"]],"",!0),Z(e,s,0,.054,.051,.75,.005,.053,.002);for(let r=0;r<12;r++)Z(e,$t,-.34+r*.018,.055,-.098,r%3?.007:.012,.003,.054,0);return Le(e,Ui,0,-.045,-.04,.159,.006).rotation.x=0,Le(e,oe,0,-.052,-.04,.136,.01).rotation.x=0,Z(e,Ui,0,-.06,-.04,.045,.005,.045,0),Z(e,ke,.024,-.059,-.132,.054,.004,.023,0),fe(e)}function c_(i){let t=Rt(i,0,.493,-.771),e=ne("#466e76",.16,.19,{transparent:!0,opacity:.33,depthWrite:!1}),n=ne("#41616a",.26,.55);Z(t,e,0,.608,.773,1.283,.063,1.586,.031,5),Z(t,e,0,.311,1.533,1.263,.579,.052,.025),Z(t,e,0,.298,.015,1.252,.562,.048,.02);for(let s of[-1,1]){Z(t,e,s*.616,.291,.774,.052,.614,1.5,.024),Z(t,n,s*.611,.602,.773,.046,.055,1.503,.022),Z(t,n,s*.614,.321,1.527,.041,.592,.052,.02),Z(t,n,s*.607,.039,.774,.072,.061,1.515,.023);let r=Hn(t,oe,s*.611,.031,.015,.093,.142);r.rotation.z=Math.PI/2}Z(t,n,0,.596,1.528,1.26,.066,.073,.031),Z(t,n,0,.034,1.529,1.26,.062,.062,.023),Z(t,ke,0,.023,1.566,.368,.185,.048,.022),Z(t,ye,0,.018,1.592,.277,.139,.046,.021);for(let s=-1;s<=1;s++)Z(t,sn,.057*s,.018,1.617,.014,.066,.006,.002);return Z(t,sn,0,.649,.727,1.034,.016,.583,.008),bn(t,0,.66,.731,.941,.51,[["DISKS",.017,.365,.422],[String(vr.length),.978,.367,.433,"#d94208","right"],['L. LIU    /    3.5"   HD',.013,.825,.219]],"",!0),fe(t)}function sp(){let i=new Ae,t=vr.map((x,m)=>a_(i,m)),e=Rt(i),n=Rt(i),s=c_(i);Z(e,Se,0,.058,0,1.291,.095,1.566,.041),Z(e,fa,0,.13,0,1.329,.119,1.604,.054),Z(e,$t,0,.188,0,1.244,.062,1.53,.028),Z(e,fa,0,.315,-.759,1.287,.358,.09,.032),Z(n,fa,0,.308,.764,1.309,.374,.091,.043),Z(n,Se,0,.235,.812,1.165,.157,.012,.006),Z(n,ye,-.429,.244,.822,.19,.082,.021,.01);let r=Rt(n,.134,.235,.823);bn(r,0,0,0,.76,.13,[['PROJECTS    /   3.5"',.49,.54,.554,"#fbedcc","center"]]);let a=[-1,1].map(x=>{let m=Rt(i);Z(m,fa,0,.31,0,.119,.376,1.557,.051);for(let p=-3;p<=3;p++)Z(m,oe,.061*x,.317,.091*p,.009,.134,.026,.004);return fe(m)});fe(e);let o=we(i,0,.055,2.67,2.98,.76),c=we(i,0,.05,2.27,2.67,.54,.011),l=Rt(i),u=vr.map((x,m)=>{let p=Math.floor(m/4),v=m%4,y=x.id==="past",_=p===2?Math.max(1,vr.length-1-8):4,T=y?new L(0,.32,1.338):new L((v-(_-1)/2)*1.087,.792-.164*p,(p-1)*.566),M=Rt(l,...T.toArray());M.rotation.set(y?.396:.826,y?-.098:0,0);let C=Rt(M,0,-.081,0);Z(C,Se,0,0,0,1.049,.049,.992,.024),Z(C,ke,0,.027,0,.93,.012,.881,.006);for(let D of[-1,1])Z(C,oe,.509*D,.026,-.04,.026,.056,.761,.012);Z(C,ne(x.color),0,.032,-.434,.378,.012,.038,.005),fe(C);let R=Rt(C);bn(R,0,.042,-.246,.81,.28,[[mu(m),.04,.51,.635,"#fff5d4"],[document.documentElement.lang.startsWith("zh")?"\u4F7F\u7528\u4E2D":"IN USE",.956,.524,.33,"#ffba77","right"]],"",!0),Z(R,ye,-.047,.04,-.248,.045,.01,.045,.003);let S=document.documentElement.lang.startsWith("zh")?x.cn:x.en,I={RiskChainBench:["RiskChain","Bench"],"DSH Accessibility":["DSH","Accessibility"],"Apache OpenDAL":["Apache","OpenDAL"],"Voice Bridge":["Voice","Bridge"]}[S]||[S],N=bn(t[m],0,.061,-.145,.75,.52,[[mu(m),.137,.211,.228,"#203339"],[x.year,.94,.211,.169,"#704936","right"],...I.map((D,H)=>{let B=Array.from(D).reduce((G,J)=>G+(J.charCodeAt(0)>255?1.75:1),0);return[D,.5,I.length===1?.636:.514+H*.275,Math.min(I.length===1?.346:.231,2.18/B),"#111b24","center"]})],"#fff7e6",!0);return N.renderOrder=1,N.visible=!1,N.name="Full title",{pos:T,slot:M,used:R,title:N,extra:y}}),h=Rt(i);Z(h,Se,0,-.369,0,2.018,.121,1.485,.055),Z(h,fa,0,-.204,0,2.127,.334,1.571,.066),Z(h,ke,0,-.056,0,2.078,.046,1.501,.017),Z(h,oe,0,-.183,.788,1.853,.091,.017,.008);for(let x=0;x<6;x++)Z(h,Se,-.838+.069*x,-.177,.798,.036,.049,.009,.004);Z(h,ye,.743,-.183,.802,.164,.055,.019,.009),fe(h);let f=null;function d(x,m,p){let v=x<.056;if(f!==v){f=v;for(let T of t.slice(1))for(let M of T.children)M.visible=!v||M.name==="skip"}let y=$(x,.29,.95),_=1+y*2.51;l.visible=y>.026,l.scale.set(Math.max(.001,y),Math.max(.001,y),1),n.scale.x=e.scale.x=o.scale.x=c.scale.x=_,n.scale.y=pu(1,.676,y),r.scale.x=pu(1,.248,y),e.scale.z=n.scale.z=1+.21*y,a.forEach((T,M)=>{T.position.x=(M?1:-1)*(.596+y*1.617),T.scale.z=1+.21*y}),s.visible=x<.73,s.rotation.x=-.365*m-1.79*$(x,.035,.69),s.scale.setScalar(Math.max(.001,1-$(x,.396,.738))),h.visible=x>.03,h.visible&&(i.worldToLocal(p.wrap.localToWorld(h.position.set(0,0,0))),i.getWorldQuaternion(h.quaternion).invert().multiply(p.wrap.getWorldQuaternion(g)),h.scale.setScalar(p.wrap.scale.x/i.parent.scale.x*$(x,.03,.915)),h.scale.y*=1.81),u.forEach(({pos:T,slot:M,extra:C},R)=>{let S=t[R],w=$(x,.285+.01*(R%4),.934+.014*(R%4));S.position.set(0,.565+.28*m*(R===0),.598-.104*R),S.position.lerp(T,w),S.rotation.set(pu(1.537,M.rotation.x,w),M.rotation.y*w,0),C&&(S.position.y+=.65*Math.sin(Math.PI*w)),S.visible=!0})}let g=new en;return{root:i,open:d,slots:u,disks:t}}var l_={mic:.579,jam:.476,photos:.643},h_={mic:.4,jam:.286,photos:.29},u_=new L(0,1,0);function rp(i,t){let e=Rt(i),n=Rt(e),s=ze("#ede7d9",.46,.08),r=ze("#c7bda9",.365,.71,!0),a=Rt(e);Z(a,Se,-t*.493,-.121,.067,.722,.087,.326,.042),Z(a,oe,-t*.528,-.083,.067,.67,.041,.281,.017),fe(a),Lt(n,$t,0,-.181,0,.542,.061,.019,80),Lt(n,ye,0,-.132,0,.558,.033,.009,80),Lt(n,r,0,-.105,0,.579,.077,.02,88),Lt(n,s,0,-.039,0,.566,.039,.015,88),Ln(n,be,0,0,0,[[.569,-.039],[.579,-.024],[.564,-.019]],88),Ln(n,oe,0,0,0,[[.516,3e-4],[.508,3e-4]],80);for(let c of[-1,1])Lt(n,oe,c*.484,.001,0,.025,.009,.003,12),Z(n,$t,c*.484,.011,0,.034,.004,.007,0).rotation.y=-.62;let o=Rt(n,0,-.075,.565);Z(o,Se,0,0,0,.29,.124,.056,.024);for(let c of[-1,1])Z(o,ye,.051*c,0,.029,.052,.066,.012,.004);return Z(o,sn,0,0,.029,.016,.069,.01,0),fe(n),we(e,0,.021,1.68,1.42,.56,-.201),we(e,0,.029,2.15,2.02,.27,-.221),we(e,0,.01,1.21,1.12,.53,.004),e.visible=!1,{root:e,side:t,support:a,heat:0}}var gu={photos:[2.553,-.88,1],mic:[2.566,-.88,1],jam:[2.787,-.918,1],code:[2.543,-.613,1],about:[1.5,-.33,.77]};function op(i,t,e,n){let s=[rp(i,-1),rp(i,1)],r=new L,a="",o=0;function c(h,f,d,g,x,m){let p=gu[h],v=g&&gu[g.from],y=g?$(g.t,.656,.96):$(f,.644,.995);o=0;for(let[_,T]of s.entries()){let{root:M,side:C,support:R}=T,S=zl[h]?.[_],w=g?1-$(g.t,.075,g.side===C?.529:.321):0,I=v&&w>0,N=I?v:p,D=I?w:y,H=T.heat=x?0:te.damp(T.heat,S&&S===a?1:0,14,m);if(o+=H*C,M.visible=!!N&&D>.001,M.visible){let[at,ft,Ot]=N,Nt=.073*H,zt=I&&g.from!=="about"?g.stage.y:0;M.position.set(C*at,(I?zt:d)+Nt,ft),I&&g.side===C&&(M.position.x-=C*.228*g.approach),M.scale.setScalar(Ot*D),R.visible=(I?g.from:h)!=="about"}if(!p)continue;let[B,G,J]=p,W=g?1:y;if(W<=.001)continue;let it=e[S].wrap;it.visible=!0,it.position.set(C*B,d+.073*H,G).applyAxisAngle(u_,-t.rotation.y),it.rotation.set(0,-C*h_[S]*(1-.66*H)-t.rotation.y,0,"YXZ"),it.scale.setScalar(l_[S]*W*J*(1+.084*H))}}function l(h,f,d,g,x){if(!n.childElementCount)return;let m=!!(x&&zl[g]&&s.every(v=>v.root.visible));if(n.classList.toggle("landed",m),!m)return;let p=d/(h.top-h.bottom);h.updateMatrixWorld();for(let[v,y]of s.entries()){let _=n.children[v],T=_.dataset.open,[M,C,R]=gu[g],S=(T==="mic"?1.185:T==="photos"?.79:.855)*R;r.set(y.side*M,y.root.position.y-.073*y.heat,C).project(h);let w=Math.max(44,1.164*R*p),I=(1-r.y)*d*.5-S*p,N=(1+r.x)*f*.5-w*.5,D=_.style,H=Math.round(te.clamp(N,0,f-w)),B=Math.round(I),G=Math.round(w),J=Math.max(44,Math.round((S+.425*R)*p)),W=H+" "+B+" "+G+" "+J;y.box===W&&y.link===_||(y.box=W,y.link=_,D.left=H+"px",D.top=B+"px",D.width=G+"px",D.height=J+"px")}}function u(h){if(!h||!h.action||!o)return;let f=h.action,d=1-.73*(f.grip||0);f.yaw+=o*.458*d,f.eyesX=te.lerp(f.eyesX||0,Math.sign(o),Math.abs(o)),f.roll-=o*.075,h.staging=Math.max(h.staging||0,Math.abs(o))}return{arrange:c,links:l,attend:u,point(h){a=h},reset(){a="";for(let h of s)h.heat=0}}}var fi={code:{rx:2.32,rz:1.65,object:[.603,0,-.55],yaw:-.203,scale:1,actor:[-1.234,.28,.824,.5],height:3.57,width:6.57,eye:.81},mic:{rx:2.463,rz:1.856,object:[-1.039,0,-.196],yaw:.489,scale:1.016,actor:[.694,-.542,1.013,-.16],height:3.964,width:6.57,eye:.789},jam:{rx:2.76,rz:2.606,object:[-.042,.005,1.279],yaw:.01,scale:.85,actor:[-1.256,-.869,.963,.346],height:4.875,width:7.04,eye:1.04},photos:{rx:2.4,rz:1.915,object:[1.115,0,-.636],yaw:-.237,scale:1.12,actor:[-1.104,-.441,.939,.093],height:3.94,width:6.57,eye:.748}},ls=te.lerp;function f_(i){let t=Rt(i),e=Rt(t),n=ze("#d3c9b8",.355,.68,!0),s=ze("#f1ebde",.51,.043),r=ne("#224953",.29,.32);Lt(e,$t,0,-.185,0,.948,.099,.025,128),Lt(e,ye,0,-.138,0,.969,.041,.009,128),Lt(e,n,0,-.104,0,1,.088,.022,160),Lt(e,s,0,-.037,0,.984,.037,.015,160),Ln(e,be,0,0,0,[[.982,-.036],[.993,-.029],[.985,-.021]],158),Ln(e,ne("#c9bda4",.56),0,0,0,[[.941,2e-4],[.936,2e-4]],158);for(let d=-6;d<=6;d++){let g=d*.064,x=Rt(e);x.rotation.y=g,Z(x,d===0?ye:r,0,.001,.909,d===0?.014:.005,.002,d%3===0?.053:.028,0)}fe(e);let a=Rt(t);we(a,.02,.05,2.32,3.18,.265,-.228),we(a,0,0,2.14,2.85,.44,-.211);let o=Rt(i);for(let d of[-1,1])we(o,d*.19,0,.807,1.02,.85,.012);we(o,0,-.043,1.83,1.009,.48,.008);let c=Rt(i);we(c,0,0,2.6,2.42,.52,.009),we(c,0,0,2.3,1.79,.47,.013);function l(){return{rx:t.visible?t.scale.x:0,rz:t.scale.z,y:t.position.y,height:t.scale.y,shadow:c.position.clone(),width:c.visible?c.scale.x:0}}function u(d,g,x,m,p,v,y){if(y){let{stage:w,blend:I,x:N,z:D,size:H,appear:B,retire:G}=y,J=d?w.rx?I:$(y.t,.056,.582):$(y.t,.398,.899),W=ls(w.rx?w.height:0,d?1:0,J),it=y.y;t.visible=o.visible=c.visible=W>.001;let at=ls(w.rx,d?.rx||0,J),ft=ls(w.rx?w.rz:0,d?.rz||0,J),Ot=w.rx&&d?.rx?1-.092*y.turn:1;if(y.radius=Math.max(at*Ot,ft),!t.visible)return;t.scale.set(at*Ot,W,ft),t.position.y=it,o.position.set(N,it,D),o.scale.setScalar(H*W);let Nt=G>B,zt=y.side?Nt?1-$(y.t,.02,.347):$(y.t,.656,.923):Nt?G:B,Ct=["jam","code"].includes(y.from)&&["jam","code"].includes(y.to);d&&f(d,it),Ct?c.position.lerp(w.shadow,1-I):Nt&&c.position.copy(w.shadow),c.position.y=it;let O=Ct?ls(w.width,1.21,I):Nt?w.width*zt:d?h(d)*zt:0;c.scale.set(O,1,O*.779);return}let _=v?$(g,0,.678):$(g,.16,.96),T=!!d&&_>.001;if(t.visible=o.visible=c.visible=T,!T)return;t.scale.set(d.rx*_,_,d.rz*_),t.position.y=v?x*g-.035*(1-_):x-(1-_)*2;let[M,C,R]=d.actor;o.position.set(M+m,t.position.y,C+p),o.scale.setScalar(R*_),o.scale.multiplyScalar(v?$(g,.65,.955):1),f(d,t.position.y);let S=h(d)*_*(v?$(g,.66,.948):1);c.scale.set(S,1,S*.779)}function h(d){return d===fi.code||d===fi.jam?1.21:d===fi.photos?.8:.55}function f(d,g){d===fi.jam?c.position.set(1.054,g,-1.123):c.position.set(d.object[0],g,d.object[2]*(d===fi.photos?.91:.55))}return{show:u,snapshot:l}}function ap(i){let t=f_(i),e=null,n=!1,s={power:0,t:0};function r(c,l){e={key:c,value:l,start:performance.now(),t:0,power:0}}function a(c){if(!e)return s;let l=e.t=Math.max(0,(c-e.start)*.001);return l>=1.275?(e=null,s):(e.power=$(l,0,.219)*$(l,1.275,.725),e)}function o(c,l,u,h,f,d){let{t:g,power:x,value:m,key:p}=a(u),v=n?1:p==="hello"?x:0,y=p===c?x:0,_=Math.sin(g*9)*y,T=Math.sin(l*Math.PI),M={pitch:-.285-.103*f,yaw:-.098+.21*h,roll:.055*h,open:1,power:l,eyesX:h,eyesY:f,knee:T*.091};switch(c){case"code":{M.yaw=.227+.423*y+.183*h,M.pitch=-.16+.1*_,M.eyesX=.72,M.roll=-.082+.18*y,M.right=[1.06+.46*y,1.72+.57*y,-.28,-.42,.09],m?(M.jump=.145*Math.sin(Math.PI*$(g,.165,.617))*y,M.left=[.56+1.28*y,.63+1.84*y,-.27,-.26],M.wink=$(g,.43,.61)*$(g,.83,.64)*y):(M.left=[.47+1.69*y,.36+2.55*y,-.28,-.32,.095*y],M.lean=-.11*y);break}case"mic":M.yaw=.032+.181*h,M.pitch=-.331-.071*f,M.roll=.055-.066*h,M.left=[.48,.59,-.247,-.338],M.right=[.62,.64,-.366,-.404];break;case"jam":M.pitch=-.237+.126*y-.05*f,M.yaw=.13+.18*h+.586*y,M.right=[1.156-.42*y,1.59-.29*y,-.315,-.42,.144],M.left=[.55+.83*y,.38+1.24*y,-.25,-.26],M.lean=-.095*y,M.eyesX=.72;break;case"photos":M.pitch=-.372-.08*f,M.yaw=-.088+.22*h,M.roll=-.086+.054*h,M.right=[.59,.71,-.31,-.58],M.left=[.48,.64,-.32,-.49];break}if(d&&c!=="photos"&&c!=="mic"){let C=c==="mic"?"left":"right",R=M[C],S=[.566,.457,-.25,-.37,0];M[C]=S.map((w,I)=>ls(R[I]||0,w,d)),M.eyesX=ls(M.eyesX,c==="mic"?-.97:.97,d),M.yaw+=d*(c==="mic"?-.25:.153)}if(v){let C="left",R=M[C]||[.38,.235,-.131,-.235];M[C]=[1.71,2.56+.36*Math.sin(13*g),-.24,-.35,.08].map((S,w)=>ls(R[w]||0,S,v)),M.yaw=ls(M.yaw,c==="mic"?.32:-.27,v),M.roll=ls(M.roll,c==="mic"?.18:-.18,v),M.wink=$(g,.417,.582)*$(g,.82,.61)}return{action:M,walk:l,staging:Math.max(x,v,d,T)*l}}return{respond:r,pose:o,present:t.show,snapshot:t.snapshot,salute(){n=!n},reset(){e=null,n=!1}}}var{lerp:An,clamp:Al}=te,hs=()=>new L,d_=new L(0,1,0),cp=i=>Math.atan2(Math.sin(i),Math.cos(i)),lp=i=>i==="photos"||i==="mic";function hp(i,t,{cam:e,deck:n,props:s,hero:r,album:a,qa:o,partner:c,keyboard:l,previous:u}){let h=new Map;for(let Q of s){let{position:pt,quaternion:tt,scale:ot,visible:Pt}=Q.wrap;Pt&&h.set(Q,{pos:pt.clone().applyQuaternion(n.quaternion),rot:tt.clone().premultiply(n.quaternion),size:ot.x})}let f=h.get(r),d=f?.pos.clone()||hs().set(-2.9,.28,-.58),g=f?new _n().setFromQuaternion(f.rot,"YXZ").y:0,x=e.getWorldDirection(hs()),m=Math.asin(-x.y),p=Math.atan2(-x.x,-x.z);x.multiplyScalar(14).add(e.position);let v=2*e.top,y=l.visible?l.scale.x:0,_=l.position.clone(),T=c.snapshot(),M=fi[i],C=i==="photos"?a:i==="mic"?o:null,R=i!==t?C?.stow():null,S=Math.min(R?.duration||0,u?.from===i?.285:1/0),w=C&&{x:C.x,z:C.z,yaw:C.yaw},I=s.find(Q=>Q.key===t),N=h.has(I)&&!u?_r(i,t):0,D=N*d.x>.52,H=i==="about"?.594:D?1.364:.964,B=N?hs().set(N*H,0,-.303):null,G=hs(),J=hs(),it=S+(i===t?.52:u?.821:N?1.254:i==="mic"||t==="mic"?1.14:.96),at=lp(i)&&lp(t)&&i!==t,ft=hs(),Ot=hs(),Nt=hs(),zt=hs(),Ct=new en,O=new en,k=new en,nt=new _n(0,0,0,"YXZ"),Mt=u?.dial??+(i==="archive"),mt=u?.wheel??Mt,vt={from:i,to:t,side:N,stage:T,duration:it,move:xt,frame:gt,pose:ct,pages:U,sample:Zt,release:S?0:1,dial:Mt,wheel:mt};function Zt(Q){let pt=vt.t=Al((Q-S)/(it-S),0,1),tt=vt.blend=$(pt,.02,.975);return vt.walk=$(pt,.113,.89),vt.appear=$(pt,at?.282:.369,.832),vt.retire=1-$(pt,.051,at?.452:.516),vt.caseOpen=i==="jam"?1-$(pt,.016,.426):$(pt,N?.531:.227,.866),vt.approach=$(pt,.074,.494),vt.arrival=$(pt,.438,.939),vt.reach=$(pt,.323,.486)*$(pt,.699,.549),vt.release=S?Math.min(1,Q/S):1,vt.dial=An(Mt,+(t==="archive"),tt),vt.wheel=An(mt,+(t==="archive"),t==="archive"?$(pt,.144,.745):$(pt,.28,.87)),S&&R.sample(vt.release),vt}function U(Q){return i===t||Q!==i&&Q!==t?null:{out:Q===i,flip:at,t:vt.t,pitch:vt.pitch,reverse:i==="mic"}}function xt(){let{walk:Q,blend:pt,retire:tt,appear:ot,t:Pt}=vt,It=An(d.y,r.wrap.position.y,Q);O.copy(n.quaternion).invert();for(let Ut of s){if(Ut===r)continue;let bt=Ut.wrap,wt=h.get(Ut),F=bt.visible;if(wt){let At=_r(i,Ut.key),Et=_r(t,Ut.key);if(F&&N&&Ut===I){let K=vt.approach,lt=vt.arrival,dt=t==="mic"?.735:.838,Ht=An(wt.size,t==="jam"?.587:t==="photos"?.83:.744,K);G.set(B.x+dt*N,It,-.377),G.lerp(wt.pos,1-K),J.copy(bt.position).applyQuaternion(n.quaternion),G.lerp(J,lt),t==="photos"&&N<0&&(G.z-=1.037*Math.sin(Math.PI*lt)),t==="mic"&&N>0&&(G.z-=1.214*Math.sin(Math.PI*lt)),t==="jam"&&(G.z+=.242*Math.sin(Math.PI*lt)),bt.position.copy(G).applyQuaternion(O),bt.quaternion.slerp(Ct.copy(wt.rot).premultiply(O),1-An(K*.17,1,lt)),bt.scale.setScalar(An(Ht,bt.scale.x,lt))}else if(F&&At&&Et&&At===Et)bt.position.lerp(ft.copy(wt.pos).applyQuaternion(O),1-pt),bt.quaternion.slerp(Ct.copy(wt.rot).premultiply(O),1-pt),bt.scale.setScalar(An(wt.size,bt.scale.x,pt));else if(F&&Et){let K=1-$(Pt,.024,i===Ut.key?.378:.275),lt=$(Pt,.673,.966);K>0?(bt.position.copy(wt.pos).applyQuaternion(O),bt.quaternion.copy(wt.rot).premultiply(O),bt.scale.setScalar(wt.size*K)):bt.scale.multiplyScalar(Math.max(1e-4,lt)),bt.visible=K+lt>.006}else if(F)bt.position.lerp(ft.copy(wt.pos).applyQuaternion(O),1-pt),bt.quaternion.slerp(Ct.copy(wt.rot).premultiply(O),1-pt),bt.scale.setScalar(An(wt.size,bt.scale.x,pt));else{bt.position.copy(wt.pos).applyQuaternion(O),bt.quaternion.copy(wt.rot).premultiply(O);let K=i==="jam"&&Ut.key==="code"?1-$(Pt,.016,.353):tt;bt.position.y=It+(wt.pos.y-d.y)*K,bt.scale.setScalar(Math.max(1e-4,wt.size*K)),bt.visible=K>.002}}else if(F){let At=_r(t,Ut.key)?$(Pt,.668,.965):N&&t==="jam"?$(Pt,.63,.919):ot;bt.position.y=It+(bt.position.y-r.wrap.position.y)*At,bt.scale.multiplyScalar(Math.max(1e-4,At)),bt.visible=At>.002}}let A=An(y,+l.visible,pt);l.position.lerp(_,1-pt),l.visible=A>.002,l.scale.setScalar(Math.max(1e-4,A));let b=r.wrap;Ot.copy(b.position).applyQuaternion(n.quaternion),k.copy(b.quaternion);let V=nt.setFromQuaternion(Ct.copy(k).premultiply(n.quaternion)).y;ft.copy(d);let P=g;w&&S&&(ft.x+=C.x-w.x,ft.z+=C.z-w.z,P+=C.yaw-w.yaw);let X=B||Ot,z=X.x-ft.x,ut=X.z-ft.z,Y=Math.hypot(z,ut),yt=vt.stride=Math.min(1,Y/.544),Tt=vt.turn=$(Pt,0,.221)*$(Pt,N?.747:.883,N?.364:.519)*(N?1:yt),st=N?N*1.136:Al(Math.atan2(z,Math.max(.14,ut)),-1.33,1.33);vt.direction=N||Math.sign(z);let _t=cp(V-P);P+=_t*Q,P+=cp(st-P)*Tt;let Vt=vt.step=N?vt.approach:Q;N&&(B.y=It),ft.lerp(X,Vt),ft.z+=.306*Math.sin(Vt*Math.PI)*yt,N&&(ft.lerp(Ot,vt.arrival),ft.z+=.112*Math.sin(vt.arrival*Math.PI)),vt.x=ft.x,vt.y=ft.y,vt.z=ft.z,vt.steps=Vt*Math.max(2,Math.round(Y/.391))*Math.PI,vt.size=An(f?.size||1.16,b.scale.x,pt),b.position.copy(ft).applyQuaternion(O),b.rotation.set(0,P-n.rotation.y,0,"YXZ"),f&&i==="about"&&b.quaternion.slerp(Ct.copy(f.rot).premultiply(O),1-$(Pt,0,.242)),t==="about"&&b.quaternion.slerp(k,$(Pt,.782,1)),b.scale.setScalar(vt.size),b.visible=!0}function gt(Q,pt,tt,ot,Pt){let{blend:It,t:A,release:b}=vt,V=$(A,.028,N?.445:.312)*$(A,.981,N?.501:.65),P=S?Math.sin(Math.PI*b):0;r.wrap.localToWorld(zt.set(0,1.16,.036));let X=vt.pitch=An(m,ot,It)-.049*V,z=An(p,0,It)+vt.direction*(N?.195:.316)*V*(N?1:vt.stride);Nt.set(0,pt,0).lerp(x,1-It);let ut=An(v,tt,It)/Pt,Y=Math.max(vt.radius||0,vt.wheel*2.81),yt=Math.max(0,ut/2-Y-.084);zt.x=N?Al(An(zt.x*.59,G.x,.248),-.756,.756):Al(zt.x*.69,-yt,yt),Nt.lerp(zt,V*.79),Nt.y-=.047*P,Q.position.set(0,14*Math.sin(X),14*Math.cos(X)).applyAxisAngle(d_,z).add(Nt),Q.lookAt(Nt);let Tt=(N?.126:.066)*V+.019*P,st=Math.abs(Nt.x*Math.cos(z)-Nt.z*Math.sin(z));return Math.max(An(v,tt,It)*(1-Tt),Pt*2*(Y+st+.063))}function ct(Q,pt,tt,ot,Pt){let{t:It,step:A,turn:b,stride:V,steps:P,direction:X}=vt,z=1-$(It,0,.214),ut=$(It,.698,1),Y=M&&z?c.pose(i,1,pt,tt,ot,0):null;if(Y&&C&&C.pose(Y,1),z===1&&Y)return Y;let yt=$(It,0,.126)*$(It,.864,.571),Tt=Math.sin(Math.PI*$(It,.765,.995)),st={power:1,open:1,pitch:-.217+.122*Tt,yaw:.21*X*yt-.235*X*b,roll:-.058*X*b,eyesX:X*yt,eyesY:-.36*Tt};if(t==="mic"){let wt=$(It,N>0?.636:.493,.794)*$(It,1,.794);st.yaw-=.59*wt,st.eyesX-=.91*wt}if(t==="photos"){let wt=$(It,N<0?.661:.554,.803)*$(It,1,.803);st.yaw+=.48*wt,st.eyesX+=.84*wt}let _t={phase:P,speed:1.85,weight:V*$(A,0,.103)*$(A,1,.805)},Vt=z>0?Y:Q,Ut=z||ut;if(Vt?.action&&Ut>0){let wt=Vt.action;for(let F of["pitch","yaw","roll","eyesX","eyesY","turn","height","lean","mouth","grip","wink"])st[F]=An(st[F]||0,wt[F]||0,Ut);for(let F of["left","right"])wt[F]&&(st[F]=[.43,.51,-.24,-.36,0].map((At,Et)=>An(At,wt[F][Et]||0,Ut)));if(st.prop=wt.prop,st.rightTarget=wt.rightTarget,st.leftTarget=wt.leftTarget,ut===1)return Vt}else st.power=1-Ut;if(N&&vt.reach){let wt=vt.reach;st[N<0?"left":"right"]=[.44+.56*wt,.53+.827*wt,-.24-.721*wt,-.367-.687*wt,.078*wt],st.pitch+=(t==="mic"?.11:.32)*wt,st.eyesY-=.74*wt,st.lean=-N*.082*wt,st.height=-.061*wt}return{...Pt&&{...Pt,walk:1,carry:Pt.carry*Ut},action:st,gait:_t,walk:1,staging:An(1,Vt?.staging||0,Ut)}}return vt}var{lerp:fr,clamp:p_}=te,da=new L,pa=new L,m_=(i,t,e)=>p_((i-t)/(e-t),0,1);function up(i,t){let e=i.parentElement,n=document.querySelector(".gestures"),s=matchMedia("(max-width:760px),(max-aspect-ratio:11/10)"),r=null,a=[],o=null;function c(m){l();let p=i.getBoundingClientRect(),v=document.querySelector(m?"#reader":".lede"),y=v.getBoundingClientRect(),_=getComputedStyle(document.querySelector("main")).gridTemplateRows;return{bounds:p,subject:m,el:v,rect:y,rows:_,view:document.body.dataset.view}}function l(){if(!o)return;let m=o;o=null,m.inert=!1,m.classList.remove("departing"),m.removeAttribute("data-view");for(let p of["left","top","width","height","grid-template-rows","opacity"])m.style.removeProperty(p)}function u({el:m,rect:p,rows:v,view:y},_){o=m,m.inert=!0,m.classList.add("departing"),y&&(m.dataset.view=y),Object.assign(m.style,{left:p.x+"px",top:p.y+"px",width:p.width+"px",height:p.height+"px"}),y&&_&&(m.style.gridTemplateRows=v)}document.addEventListener("focusin",m=>{for(let p of a)p.effect?.target?.contains(m.target)&&p.finish()});function h(){l(),e.style.removeProperty("transform"),e.style.removeProperty("will-change"),n.style.removeProperty("opacity");for(let m of a)m.cancel();a=[],r=null}function f(m,p,v,y=null){let _=!y&&!r?.crossing&&r?.key===m?r:null;h();let T=v.bounds,M=i.getBoundingClientRect(),C=m==="photos",R=_?.taking||(C&&!y?t.pickup(p):null),S=R?Math.max(.36,R.duration):0,w=S+(C?.783:m==="archive"?.902:.838),I=_?.t??(p?0:w),N=y?.duration??Math.max(.1,(p?w-I:I)*(p?1:1.13));r={key:m,enter:p,crossing:y,taking:R,hold:S,length:w,t:I,duration:N,from:I,start:performance.now(),source:T,target:M,returning:_?.returning??!p},e.style.willChange="transform";let D=s.matches;!_&&!y&&u(v,D);let H=p?[".reader-top","#title","#content","#turn"]:[".field","#name",".intro",".invite",".actions"],B=N*1e3;for(let[G,J]of H.entries()){let W=document.querySelector(J);if(W.contains(document.activeElement)&&document.activeElement.matches(":focus-visible")&&W.id!=="title"||_&&N<.28)continue;let it=D?p?G>1?.59:.133:.37:.11,at=y?G*38:B*(Math.max(it,C&&p&&G>1?.43:0)+G*.045),ft=W.animate([{opacity:0,transform:"translateY("+(p?10:-8)+"px)"},{opacity:1,transform:"translateY(0)"}],{duration:Math.min(y?365:470,B*.45,B-at),delay:at,easing:"cubic-bezier(.22,.68,.24,1)",fill:"backwards"});a.push(ft)}d(0)}function d(m){let{source:p,target:v}=r,y=$(m,0,r.enter?.87:1),_=(p.left+p.width/2-v.left-v.width/2)*(1-y),T=(p.top+p.height/2-v.top-v.height/2)*(1-y),M=fr(p.width/v.width,1,y),C=fr(p.height/v.height,1,y);e.style.transform=`translate3d(${_}px,${T}px,0) scale(${M},${C})`,n.style.opacity=$(m,.64,.96),r.ratio=fr(p.height,v.height,y)/fr(p.width,v.width,y)}function g(m,p){if(!r)return null;if(p)return h(),null;let v=r,y=Math.max(0,m-v.start)*.001,_=Math.min(1,y/v.duration);if(o){let N=$(y,0,.178);o.style.opacity=1-N,N===1&&l()}if(v.crossing){d(Math.min(1,y/.46));let N=v.crossing.sample(y);return _===1&&h(),{between:N,ratio:v.ratio}}v.t=fr(v.from,v.enter?v.length:0,_);let T=v.t/v.length,M=m_(v.t,v.hold,v.length);d(_),v.taking?.sample(v.t);let C=(v.hold+(v.length-v.hold)*(v.taking?.184:.44))/v.length,R=$(T,0,C)*$(T,.97,C),S=$(T,0,C),w=v.taking?$(v.t-v.hold,-.095,.035)*$(v.t-v.hold,.242,.086):0,I={key:v.key,stage:M,p:T,ratio:v.ratio,weight:R,approach:S,shutter:w,returning:v.returning,taking:!!v.taking};return _===1&&h(),I}function x(m,p,v,y,_,T){let{weight:M,p:C,returning:R}=m;return pa.set(0,y,0),m.taking?(v.model.userData.opticalCentre(da),da.y+=.22,pa.lerp(da,M*(R?.48:.92)),R?_=fr(Math.max(5.94,6.43*m.ratio),Math.max(3.94,6.57*m.ratio),$(C,.06,1)):_=fr(_,Math.max(3.44,3.97*m.ratio),M)):v&&(v.wrap.localToWorld(da.set(0,v.cy,v.depth)),pa.lerp(da,M*(R?.14:v.key==="about"?.31:.29)),_*=1-(R?.026:.114)*M),p.position.set(0,14*Math.sin(T),14*Math.cos(T)).add(pa),p.lookAt(pa),_}return{measure:c,begin:f,advance:g,frame:x,clear:h,get crossing(){return r?.crossing},get live(){return!!r}}}var dr={photos:{x:.397,z:1.066,yaw:.282,speed:1.76},code:{x:-.418,z:1.436,yaw:1.527,speed:2.35},mic:{x:-1.105,z:.481,yaw:-.888,speed:1.71},jam:{x:.942,z:.897,yaw:1.52,speed:2.195},koi:{x:-.84,z:1.644,yaw:.06,speed:1.22}},{damp:g_,lerp:ao}=te,El=(i,t,e)=>i+Math.sign(t-i)*Math.min(Math.abs(t-i),e),co=(i,t)=>Math.atan2(Math.sin(t-i),Math.cos(t-i));function fp(i,t,e){let n={x:i.origin.x,z:i.origin.z,yaw:i.angle,speed:1.72},s=e.children.slice(0,4).map(N=>[N,N.position.clone()]),r=e.children[6],a=new L,o=new L,c=new L,l=new ge,u=new Ci,h=new pn(new L(-.65,0,-.24),new L(.65,.9,.24)),f=new pn(new L(-.284,.082,.24),new L(.36,.675,.695)),d=new ge().makeRotationY(t.angle).setPosition(t.origin),g={phase:0,weight:0,speed:0},x=n.x,m=n.z,p=n.yaw,v=0,y=0,_=!1;function T(){x=n.x,m=n.z,p=n.yaw,g.phase=g.weight=v=y=0,_=!1}function M(N,D,H,B,G){if(G)return T(),H;if(!B)return null;let J=H&&!H.end&&!H.depart&&dr[H.key],W=J===dr.photos;!W&&y>0&&(v=El(v,0,D*3.65),v||(y=El(y,0,D*7)));let it=!W&&y>.01,at=it?dr.photos:J||n,ft=(at===dr.jam||x>1.2)&&Math.abs(at.x-x)>.92,Nt=(ft?Math.min(1.46,Math.max(.025,x+Math.sign(at.x-x)*.522)):at.x)-x,zt=(ft?.985:at.z)-m,Ct=Math.hypot(Nt,zt),O=at.speed,k=at===n&&zt<-.3*Math.abs(Nt),nt=Math.min(Ct,D*Math.min(O,.46+Ct*9));nt>0&&(x+=Nt*nt/Ct,m+=zt*nt/Ct,g.phase+=(k?-1:1)*nt*Math.PI/(O>2?.319:.36));let Mt=Ct>0?Math.min(1,nt/D/O):0;g.speed=O,g.weight=g_(g.weight,Mt,18,D),g.weight<.006&&(g.weight=0);let mt=k?Math.atan2(-Nt,-zt):Math.atan2(Nt,zt),vt=at.yaw+co(at.yaw,mt)*$(Ct,.022,.415);if(p+=co(p,vt)*(1-Math.exp(-D*12)),H&&(it||J&&(ft||Ct>nt+.001))?(H.start=N,H.power=H.t=0):J===dr.jam&&(H.atDisk=!0),W){let Zt=H.t,U=$(Zt,.296,.897)*$(Zt,1.963,1.267);v=El(v,U,D*3.65),y=El(y,$(Zt,0,.288)*$(Zt,2.173,1.956),D*7),Zt>2.22&&(H.depart=!0)}return J===dr.code&&H.t>1.025&&(H.depart=!0),_=g.weight>0||at!==n||Ct>.001||y>0||Math.abs(co(p,n.yaw))>.005,_||T(),it?null:H}function C(N){N||T();let D=dr.photos,H={x,z:m,yaw:p,carry:v,hold:y,phase:g.phase,weight:g.weight},B=D.x-x,G=D.z-m,J=Math.hypot(B,G),W=Math.min(.425,J*.264),it=W+.112*(1-y),at=it+.339*(1-v),ft=Math.atan2(B,G);function Ot(Nt){let zt=W>0?$(Nt,0,W):1,Ct=Math.sin(Math.PI*zt)*Math.min(1,J*2.9);x=ao(H.x,D.x,zt),m=ao(H.z,D.z,zt);let O=H.yaw+co(H.yaw,D.yaw)*zt;p=O+co(O,ft)*Ct*.77,g.speed=2.2,g.weight=H.weight*(1-zt)+Ct*(1-H.weight*(1-zt)),g.phase=H.phase+zt*J*Math.PI/.316,y=ao(H.hold,1,it>0?$(Nt,W*.59,it):1),v=ao(H.carry,1,at>it?$(Nt,it,at):1),_=!0}return{duration:at,sample:Ot}}function R(N,D){if(!_)return;let H=N.wrap;if(N===i)H.position.x=ao(n.x,x,D),H.position.z=ao(n.z,m,D),H.rotation.y+=co(n.yaw,p)*D;else if(N===t&&v){let B=v*D;H.position.lerp(c.set(.583,1.184,1.98),B),H.position.z+=.125*Math.sin(B*Math.PI),H.rotation.y+=.497*B,H.rotation.x=-.25*B,H.rotation.z=-.048*B}}function S(){let N=x-n.x,D=m-n.z;for(let[H,B]of s)H.position.set(B.x+N,B.y,B.z+D);r.material.opacity=.28*(1-.83*v)}function w(N,D=1){y&&(N.grip=y*D,N.prop="photos",N.rightTarget=t.model.localToWorld(a.set(.669,.49,.053)),N.leftTarget=t.model.localToWorld(o.set(-.669,.49,.053)))}function I(N,D){return v?(u.copy(N).applyMatrix4(l.multiplyMatrices(D.matrixWorld,d).invert()),u.intersectsBox(h)||u.intersectsBox(f)):!1}return{walk:M,pickup:C,place:R,grasp:w,shadows:S,overCradle:I,gait:g,reset:T,get active(){return _},get lift(){return v},get grip(){return y}}}function dp(i){let t=Rt(i),e=Rt(t);t.visible=!1;let n=new ln({vertexColors:!0,roughness:.33,clearcoat:.31,clearcoatRoughness:.28}),s=new Tn({color:15577429,roughness:.315,metalness:.73}),r=new ue(16775397),a=new ue(15874834),o=new ue(16739872),c=new ue(1451064),l=te.smoothstep,u=new ue;function h(_,T){let M=_.geometry,C=M.attributes.position,R=new wn(new Float32Array(3*C.count),3);for(let S=0;S<C.count;S++){let w=C.getX(S),I=C.getY(S),N=C.getZ(S),D=T.isColor?T:T(w,I,N,C,S);R.setXYZ(S,D.r,D.g,D.b)}return M.setAttribute("color",R),T.isColor||M.computeVertexNormals(),_}let f=Be(e,n,0,0,0,.28,.153,.133,80);h(f,(_,T,M,C,R)=>{let S=.935+.402*_;C.setXYZ(R,_,T*S+.113*_*_-.065*_,M*S);let w=((_-.65)/.262)**2+((T-.64)/.405)**2,I=((_+.024+.115*T)/.342)**2+((T-.554)/.756)**2,N=((_+.302)/.177)**2+((T-.17)/.384)**2,D=((_+.702-.065*T)/.209)**2+((T-.27)/.774)**2,H=Math.min(w,I,N,D)+.066*Math.sin(21*_+4*T+M);return u.copy(a).lerp(r,l(H,.85,1.076))});let d=(_,T,M,C,R)=>h(Be(e,n,_,T,M,C,C,C,16),R);for(let _ of[-1,1])Be(e,s,.177,.011,_*.115,.044,.045,.015,20),d(.179,.011,_*.122,.036,c),d(.19,.026,_*.15,.009,r),h(jn(e,n,.005,[[.278,-.025,_*.001],[.269,-.038,_*.035],[.254,-.043,_*.061],[.24,-.033,_*.084]],12),c),Be(e,s,.059,-.041,_*.125,.026,.026,.015,16);let g=h(Be(e,n,-.103,.107,0,.082,.043,.022,20),o);g.rotation.z=.22;let x=Lt(e,s,-.265,.021,0,.049,.027,.007,24);x.rotation.z=-Math.PI/2,Lt(e,s,.048,.14,0,.044,.027,.006,32),Lt(e,s,.048,.163,0,.026,.013,.004,24),fe(e);let m=Rt(t,.048,.171,0);Lt(m,s,0,0,0,.014,.092,.003,18);for(let _ of[-1,1])Ge(m,new li(.047,.013,10,32),s,_*.048,.108,0);fe(m);let p=Rt(t,-.257,.021,0),v=[];for(let _ of[-1,1]){let T=Be(p,n,-.132,_*.062,0,.16,.067,.029,34);h(T,(R,S,w,I,N)=>(I.setXYZ(N,R,S*(.956-.3*R)+_*.529*R*R,w*(1+.32*R)),u.copy(a).lerp(o,.48*(1-R)).lerp(r,l(-R,.619,.754)))),T.rotation.z=-_*.475;let M=Rt(t,.059,-.043,_*.13),C=Be(M,n,-.055,-.031,0,.081,.041,.018,24);h(C,(R,S,w,I,N)=>(I.setXYZ(N,R,S*(.925-.38*R),w),u.copy(o).lerp(r,l(-R,.42,.62)))),C.rotation.z=.53,v.push({fin:M,side:_})}fe(p),t.traverse(_=>{_.raycast=()=>{}});function y(_){let T=7.8*_+.48*Math.sin(3.2*_),M=.75+.25*Math.cos(2.73*_);p.rotation.y=.466*Math.sin(T)*M,p.rotation.z=.081*Math.cos(T-.45);for(let{fin:C,side:R}of v)C.rotation.y=R*(.526+.194*Math.sin(T-1.13)),C.rotation.z=.127*Math.cos(T-.75);m.rotation.y=.29+2.79*_+.085*Math.sin(T)}return y(0),{root:t,update:y}}function pp(i,t,e,n,s,r){let{damp:a,clamp:o}=te,c=new L,l=new L,u=new L,h=dp(n),f={x:0,y:0,yaw:0,pitch:0,weight:0,glasses:0},d=8400,g=0,x=0,m=!1,p=!1,v=0,y=!0,_=!1,T=performance.now()+d,M=-1/0,C=["koi","code","plant","photos","mic","nap"],R=[14600,13400,17500,15400,13600,21300];function S(){T=performance.now()+d,s.interrupt()}function w(){m=!1,_=!1,S()}function I(B){if(B.isPrimary){if(B.pointerType==="touch"){w();return}B.clientX===g&&B.clientY===x&&m&&B.type==="pointermove"||(g=B.clientX,x=B.clientY,m=!0,S(),M=performance.now(),p||(_=!0,r()))}}window.addEventListener("pointermove",I,{passive:!0,capture:!0}),window.addEventListener("pointerdown",I,{passive:!0,capture:!0}),document.addEventListener("pointerout",B=>{B.relatedTarget==null&&w()});for(let B of["keydown","wheel","scroll","pointerup","focusin"])window.addEventListener(B,S,{passive:!0,capture:!0});window.addEventListener("blur",w),window.addEventListener("focus",S),document.addEventListener("visibilitychange",w),window.IntersectionObserver&&new IntersectionObserver(B=>{y=B[0].isIntersecting,S()},{threshold:0}).observe(i);function N(B,G){if(!G||p||!y||document.hidden||B<T||s.live)return;let J=v++%C.length;s.play(C[J],!1,B,!0),T=B+R[J]+Math.random()*1850}function D(B,G,J,W,it){let at=B-M,ft=0,Ot=0,Nt=0,zt=0,Ct=m&&y&&!p&&W&&at<9250,O=p?1:Math.min(G,.065);if(Ct){e.updateMatrixWorld(),t.wrap.localToWorld(c.set(0,1.53,.34)).project(e),t.wrap.getWorldDirection(l);let k=i.getBoundingClientRect(),nt=Math.max(68,k.height*t.wrap.scale.x/(e.top-e.bottom)),Mt=g-k.left-(c.x+1)*.5*k.width,mt=k.top+(1-c.y)*.5*k.height-x,vt=Math.hypot(Mt,mt),Zt=Math.atan2(l.x,l.z),U=o(Zt,-1.08,1.08),xt=Math.sqrt(nt*nt*.28+vt*vt);ft=Mt/xt,Ot=mt/xt,Nt=o(.642*ft-U*.85,-.91,.91),zt=o(-J-.385*Ot,-.873,.105)}return f.x=a(f.x,ft,23,O),f.y=a(f.y,Ot,23,O),f.yaw=a(f.yaw,Nt,7.9,O),f.pitch=a(f.pitch,zt,7.1,O),f.weight=p?0:a(f.weight,Ct?1:0,Ct?12:5,O),f.glasses=p?0:a(f.glasses,Ct&&it?1:0,10,O),_=!p&&m&&(at<650||at>9180&&at<10220),f}function H(B){let G=B?.key==="koi";if(h.root.visible=G,!G)return;let{t:J,fade:W}=B,it=$(J,.16,.795)*$(J,4.48,3.72),at=o((J-1.88)/.686,0,1),ft=4*at*(1-at);n.worldToLocal(t.model.palm.getWorldPosition(u)),h.root.position.copy(u),h.root.position.y+=.278+.431*ft-.071*Math.sin(J*4.93)*(1-ft)*.32,h.root.position.z+=.09+.08*ft,h.root.position.x+=.125+.046*ft+.025*Math.sin(at*2*Math.PI),h.root.scale.setScalar(Math.max(.001,1.055*it*W)),h.root.rotation.set(-.154,.135+.174*Math.sin(J*3),.106*Math.sin(J*4.83)+.367*Math.sin(2*Math.PI*at)),h.update(J)}return{wake:S,idle:N,follow:D,present:H,get moving(){return _},pause(B){p=B,w()}}}function mp(i,t,e){let n=Rt(i);n.name=Vl[t][0];let s=1.036,r=1.145,a=Z(n,ne("#e3d6bd",.67,0),0,0,0,s,r,.023,.011,3);a.receiveShadow=!1;let o=document.createElement("canvas");o.width=282,o.height=312;let c=o.getContext("2d");c.fillStyle="#fff9eb",c.fillRect(0,0,282,312);let l=new mn(o);l.colorSpace=Fe,l.anisotropy=8;let u=new ln({map:l,color:14539992,roughness:.69,specularIntensity:.14,emissive:16777215,emissiveMap:l,emissiveIntensity:.21}),h=Ge(n,new hn(s-.012,r-.012),u,0,0,.012);h.castShadow=!1;let f=new Image;return f.onload=()=>{c.save(),c.beginPath(),c.roundRect?c.roundRect(14,14,254,254,3):c.rect(14,14,254,254),c.clip(),c.drawImage(f,14,14,254,254),c.restore(),c.fillStyle="#dc4720",c.fill(new Path2D("M141 301C135 296 122 288 128 281C132 275 138 278 141 282C144 278 150 275 154 281C160 288 147 296 141 301Z")),c.fillStyle="#373335",c.font="bold 21px monospace",c.textAlign="right",c.fillText(String(t+1).padStart(2,"0"),244,297),l.needsUpdate=!0,e()},f.src="data:image/jpeg;base64,"+x_[Vl[t][0]],n}var x_={teahouse:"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",cableway:"/9j/2wBDAAYGBgYGBgYHBwYJCgkKCQ0MCwsMDRQODw4PDhQfExYTExYTHxshGxkbIRsxJiIiJjE4Ly0vOEQ9PURWUVZwcJb/2wBDAQYGBgYGBgYHBwYJCgkKCQ0MCwsMDRQODw4PDhQfExYTExYTHxshGxkbIRsxJiIiJjE4Ly0vOEQ9PURWUVZwcJb/wgARCAEAAQADASIAAhEBAxEB/8QAHAAAAAcBAQAAAAAAAAAAAAAAAAECAwQFBgcI/8QAGQEBAQEBAQEAAAAAAAAAAAAAAAECAwQF/9oADAMBAAIQAxAAAADz25EdzZIaXNPLYWr6mVQ8pkx4NKhwNgdDYHCbFLCCFpSQokpFICEJARRMOsay7MZcsq3Q9DanlTTKnVU0twxAcUNm4Bs1mNk8BoOkNE6BpLxDSXkjJOlYy3IbGUP2SC9n2fLpj6vSv6y/meoYXec/JZul7fb6xvUyqdUDKr05mYGnMy6dWDKJ1pVkBrwYxG2Iw43ATCDdqOGch67yHND4Tm6l7DxM3X170etTWV8MuKfoHTN5vrs0UYICgRhmk4UEgMEKMiFGQShgiFKbNWa67wked6taMkGtktrSHZSzs3rctvNr6p8d+k5dchKNHgycPGycPBoDoaA8GAPBoU6lsqdJoh4MmSuMdh85RgG3EZOMy2Lm/ec1HPqrDdPxG8Z7pfPtTXoJMpJHN9RGOQCOJIIwkgjCSRHEgEcSARhJKoxyDG/JvqTybDCFoiXHmTLJdjTp59NRJ57aWegtbz/X7zOTAFWB16onnXktidawXKeW152QuP6xNoUIE0QSqeUBBZHVgz/nL1dyY5NOsmcamX9BosaxN3m9dvGcrrGJZ0LvXlH1QGCKlGgxZoOHDQsreNdmx6t9CzOrsZJxIkyAACDCQOux3Sh8r9i5NK9d4xmLnWxNNELD9BjbnP8AvcboQ6kEGaTFmhyVQouMZvYU8kh899OtuJ2ld8Xkdd25pIJQwRBggLUnJHnKAtMIWbBc9N5LZSy73L3Evp1mA3rNinON7mnPL6bNW40uXPcm65wrl7J71C/n0WBx3NuubDmnSenz0pCXIyIqUaDHuN9j8zRlG3m1CVrSbKRL1KSezGxrr23xG46YaQ4WozrMtqM6UtpWNJiQI/TF1bZXS50/XSs4TxUDWNMlI59DJIRSmzpryj61zJ5tZ69gJaV7V06Fpm5NYxnQbyzlfoCTHpKVpsLT5rSZ0ZoVm0DDjPblI0uY0mNrzt/nRJoPeNEbauPUyIgzQBxxhaS+Ldk4KsZdRZ51dVdXNkV0Tme8rXV06L25thwxWkodBjSTMZuZSae/J7SZzR89jN6TNiDJW83y0L5dCJIDAIUtKyJ506XgiqvM3NxqliCZco6DzO1rvMinm7jcOFk6tLfEzPXx3D2WcrTP5lWs7J7FXXn6SXIcjyeh56lCX7eeg51rBna7rjdxqqBcay4zSbOZ4KVW89khSrJCCdlcEhOb03T0ttsmj1LlnG40+F5fSZ9W1PXnw4umV3TGCtLissvrnE2fLpqaWLT51ZzsJoePa2rY1x388uh1FJvlJrNbzXHXFMPN9ORPx7ONLmNtg1sa6LY5vYLirnaWMVyt1OYt3jWN9IvK+RrEE2T7cgqPK59UoWedKxuwHTnxyB3Dlnk9VRpWdOQz3EDtxztzKXjeZwfVsTrNTaVug1j/xAAvEAABBAEEAAQFBAMBAQAAAAABAAIDBAUGERITEBQhMQcVICIyFhcjQTAzQCRR/9oACAEBAAEIAA5BwQIPgECh/iKHjt9BRRR9QV/SkO7wpWbCMrG+kzgmOOya5B65IOXJB65hB65hc0HrmFyC5hc1zQeuYXMIOReFyXJFyLkSiVuidySph/565WOO1lqb4DdAeA8B4boeq3W/j6+JK3RK9fA+JR9N0UB6KCnNcrQsiq4SKqGukZG9/qBBIhXlQrSrokQryH2FeQLpkXRKuiVCCVdMi6ZF0yLpkXRIuiRdEq6ZF0yLqkXVIjFIjDIut6Mb0WPRY5cSS0GaCKJ7wMWGtpQgEAhqxNGpJPUFhkbXcyqOKxz6DZpLUTIpyGkFsjmKKITREN01ovS13BY+1ZOgNHr9A6QX6A0ev0BpBDQWkF+gtHr9B6PR0DpAr9v9Ho/D7SC/bzR6/brR6Pw60gUfhtpAo/DXSJX7Z6TX7Z6SR+F+kz7N+Fmk9wT8QdJae03jKc1A77po3eN/P8xtJjbEEdRofPlKrG7KOrUkgFhRsbxc0CjA+vG038e6S6Yo5WObwetO5FuMzWPtv7GbDiZAuYXMLmua5rmuS5FcyuRXIrkVycuRXIrk5cnIOcvi3eEmSxdJP2PtXg7Gylb1a/4y2p5D6uJ9zJI9ol4MyVgbKDVjizhNFO+GVsqv0XixZ6x6N2OmJ7c+n8U+4T4b/wCDdb+G/hut1ugVNjsdckElnLUsBisVfvuyWQkyFmaYlFu6LR/eNlFmv1yRiAP4mWoOBdHE98Z+3TsVbOxPpS4X4c4bETCxZP8AxhNXxOvGrpWWIFORBaNwS8pr/J3GTplcNuRRi9Xiha17ZmBky01kX4zL1JmxzMsQxTRn/kYvi9c3dhaIW25QHISLZTQh7HNWEcLD4I35UegCewvjc1An7XjRGTF7T8D5DNEu6Jd0S7ol3QruhXfCu+Fd8K74V3wrvhXfCu+Jd8S74l3xLviXfEhPEmzxL4kXhd1Raa3/AOoA7kquOTZ0WosWOqTuycD4zQdkrk8DJmmC07dzDG9zD8NMmIchYxspiYupi6mLqjXVGuqNdUa6ol1RrriXXEuuJdcK64V1wrrgXXAuuBcIUI4E1tYepzFrz2UyFlOXswqoDvMC7bYKGEPj5OwjG8J3BlplCyJxepzXpMjciuRSwFjJtE4TIZHM0rcR/wCMLPW/JYPLWVsnA7p42ACqtPa8KLD2ZT6xng1rhBnWY8dTvm1S/wAXptQxR2XNxONx2RtXLFkNZG1rGE/WPAvY0hp/whfEOeSHSt3gnj2Qo82QluMruhlLj/QKZ6bBTQslcNpI3QvVHJSwuY2TRdieavchY4Xwt7y53l23B799n+/Mzj3864e/zBo97WTe2tMa0+scr9mzsk+/Jaklg1naoNNU4bVgvzSQ2fPwLz0S8/EvPxI5CFHJQBfNK6GUgT7tWeOSKXLfDpstmabEXNNZuhJwnbfFZ7mChadPZhjP2gBOduGyMhrxyxAvmY13NqG2y0ZnPKzVWl31boEoLLVBYpksDsvYnET9PyMZWrUbPRBuCuuNcGLZq2C2C9PDdAphWs7/AJLTeQ2sxSumkKx0ZqWQ+WTPxM9G1bBhLmmD7a7FZBa5jlK1jSyRuKutx+RqWHxTx2YYp4j9QQWVe/obBFFgq1vUnU3HxeRzs7HlH/AE1fEbUlWaeDHQW8patzSTSPlkf+QW28kikPCu5ZbENOEpXI4mBwfGR7FfDm/Zt4N8Mx+oIzwM/MZIOtT99G/BXmyFl2UydY3hYf8ArTDmVsZgsQ2omywnw3+kKWZlaCad9+0+7dtWXlbb7r0VJkNp8L2WKVd7H8pdRVZKfkYpcfS+UZe0sZ8M8TCYp70FatTgjr1voCC1PL0YHISC9PbirUAy5krcJqxwWbstgMc+3K2aGmHVWU5TXMmnIjHZndGUfo38Ate5DyGmbnEp39LbYFHfcrGX3ULLHKUukrOcC5sEgc6K7PPAyiuPBvFOPr9IQWsXbaftNUjRIwgmq0lznQwV+icSSQ1j6GN9Zj49tNSAzEIolb/QE1fFXIc58ZjmkeqO7iV/YCkGzimwSEhxjyd+uQRLbZbcHPpSuqPh44/LVshSistu2IOAfHLasPaGrzlpo9GXJ+xriCCAfAFamx9rKY19Wva85TsTQWPMPTIrUwBY3E5aT1ZFgM3PB3x6Oxubxs/O24o/SE1axvfMNR5SYO9imflumfc9WG7PVESTucpoyB1vdGWOLTSmAJhfo2rYYyeYv3d+WxRaNk5rdk38W+AKdcijcWOf8rlDRJVhxMbRXhZHDG1rWbtUuQ4SOaDlHl3oy+XvAdv47rdAq9O6vRuTMkkMkj3vLR/Z2DVXZurbf5Fh2/xyOVprnmTiWibcEH3Wi8+LVP5ZOdvDcI+vEeG6BVl58xKg87qKRweCOa5Kw498y3KB9Cmn7GeO/gCgVmNG4HNufLNd+FVwDlRyunruJ82y3gMNBKDYmzcBGStsixbeNYFYQN8zeLslXfXygjZYYBwc3Gec8/WNECXi3ls9bPTA4ywg+Ng7zyoH1KjP3BbrdTn+aXwHsVGf440T9G6BQKa5a+Efnsqx2InniqWTGx7pQ6R9PFxGrHxqxtovstO5dqqtItOYnHZbPZGS7PUo0JOuoXg7LkAuQUOxs1h4hSu/lkQPqVGfub4zH+aXwb7FRH+KJHx3W63QKaVr65FNqK1wouk4yRCk/shLxXAbBEFNbMNqYFhYbkco0M3ezm5Vki91p+xEq2lW0qph3m6/LwCk9XvKGxUX5t8ZgO6VbD0TQAHbQ/6YvrCyd9mLx1u6+0O82nvmLo4eDscw+XUOp4w1ge7I4y7GWurS+jWP0rlYccZ4p7Tw+eRwJW63VIcrkW2y2Wyd6ucgofzZ4y/7JFum+xUHrBEj6LsYhJGTsAWn0Bc0ODSAgFrrISSPr4tmTkgE0EEspY6UlR5kVohG3/yv9pA1riBVuy1pGlYmKO5EZIo3RQxta1Wrjq5PGbK1xLDHLZtGxYjMTLGUrSxtghzmdDpGIaryDGNdMzMw7gTMyuMf7R2IXbOjkzHWDvJqZ5ANcXOe7necrD8mzxvH2d0mwCMjitygX7gta94G4bLLJI5r93DfalPzZwdruw1mbsPD7Erk5xPuWkpzCGuBhij+XyPk29wsRlp8TZEkePvw5CFtiKJ7+xwWZtRQSAOyOXrun5xsyNV4UGQHaHMgvOBcS+R767onQubHMXPc+F0N3fKxV44oOulkMfOGsh5tOOhRbW4byOga6csMVSMGVrLks9CIyMiyGYMLJZY81ciB81kNRW60Qkb80LYGuczUeOc9vP033Ul5tOCWU5O3JkLliy8oAlbFSuJa5QHbYunicGueoK0k4BbpjDnHQSTmFxEn3X8Xjckxwlk0hUcNo7FSKBzoh0EByZjrUpc+Jr78D9hFl8pECBJlp5HMM5yTNthibtKlLJI1mTglrQwiqTM1zwRG2yAshk5aD5BHJqWYVnQSzyOrWKTE55pWpYDk678lRrsj4FrKrDJLMWSAUcnZsl5Zq3ISV8eysjxTt+RagD6FRt5DdSB4PEis4PEb54xBV4GnYfFtxwEkjsdu6EAvO3FoLdw2PYlWoTZc8MGPnHqPh3FNDUybpMzHDIyISS4fEy8uc2lcNLvxdoqo78belpYzxgq4Gek4PaLWdrtAZ82y0bg+e9kI5uTpOkOcwtt3pbFoBuWtvsMrzSUOHQ1scEItNaWOoRR8d2bTPdItWUcmbb7B3BBK9XPaU53HYKpEXR+uZDI64kM1+OSdrxZmhtsJha17HBoxDOvE0waHrI8qZhLw8SzBsMpNmxJXMZYzIygbHQ8plxM8pyrv9K3/ACW/unO9lG2P0eXwwvcS4VIWk7cQxvpna+QtTAxWa9+PcyA2WuBAluy77Y3D52WN0tc4zVdM8jcnyxhMVqrm2OeA75rVDw91mhUvlwdqHH1cXPVjhsY8Un6XnZna3RfaDehE8L2G9TdWcXCGUscCoiZNpGVNm46mDV3+4pp5AqyHTRyxMn0vlbDgGHR2oBJxWmcbPicTHVsZRx5Qgcj9yLieSJ9lC0GMEyDiQUPv3KeOLVA70K1GyN+nJ3OyGNlgkqMrMxb4H1ozp+V0Xnqz7UwcK5Li0uj2cGO2DhSpymIuGNqv7g3VuGgZRdebavR3MLpuVmpBvcruX//EAEIQAAIBAgMDCQYEAwYHAQAAAAECAAMRBBIhMUFRBRATIlJhcZHRIDAygZKhI0CTsTOiwUJicoKU4RQ0Q0VTZIOE/9oACAEBAAk/APz28Teh94fym9T+fXUNqTsEJd/IQRR5wDzijzgHnAPOAecA84sWLFiwDzg+8X7xYsSJFMQxDEMWLEMUy+2UqdgxA23/AHgQC5ItzIhTow7g3BOl4hAubTDqz5CSbmCyhVnyiE1FbYASSD4TkdHq1ULkszgzkVP1H9ZyMn6j+s5IH6tT1nJA/Vqes5HT9Sp6zkZP1H9ZyLT+t/Wcjr+pU9ZyQP1anrOSfKtUnJbfrVJya/69ScnVf16kwNf/AFDzC4keGIeUcX/qDKOL/wBQ0TGj/wDRBjT3dPFxAxFfE5BnrZxkUXPNe22Eqe2oB8xHGbQswHxeEJPjYRSKy2ViGIsYIuU9GAWXQ7ITarY0y28cyg01qqKinYUbQwjLYWtstDz3l4DAYDAYIIIIBLc1oRDHFqOHaofGoYw85bZYMTcCL0rjefhEqEDgNBzXHSH5EjUGCUF2WuDaEMge+2+hik06i9IpHfN0pNTrdAoIbbYaAnxH5Tk/DVnsBmqUlc2G65E5D5PboKDVApoIASNg2SnTph2LZKSCmnyUewTekQGtty7jNoNtkbS14xEATEMVSlVF+oT3DaI7Y6uNV6VQKaniE/LGxxNenS+Q6x5xzD8N7rUHjthuC4KnisSxub20uALz4WFx852x5iG6VEDDwP5Y7BUrN8+qOfdbm3z+JQJHip9JuRz/AEm2mLjwMOv7ESqt0dktvFpUWVFlRZUWVFlVZUWVFlVZUWVFlQSoJUEcRx5GP9jH+xj/AGMY+RjH6WhutCnToj5C55+A57gDWq24AesOowrMvjeAjKMrAzfqJqmITPTF7WdJQP1SgfqlA/VKDfV/vKDfV/vKDeZ9ZQbzPrKDeZ9ZQbzPrKD+Z9ZQf7+soP8AeUH+/rKDfeUG8jKDeRlA+RlA+RlA+UoH6ZQ0Gp6s/wCriKjDwJ05t5nY5qviBxnaAmReqQ7kX0gzgVGapbSy3sCJSZKiaEMLSnUTC0KoqPXtZer/AGQd5P5U2KYSqR4kWHsDbTEsgvvhOosRulDNm61wbS4sbNSP9pTP+XeouVlN7oxFx4CYOhXNNaS0jUQPluCTa8QKqiwVRYDwA906gnYCdT7tSQ9Skj9ylubjKZdqiliM2W1jKYGbqam9sovzHq5biHUKBDGLU8wO3YRHHSKyMbta62sLaGW+tf6rEHmhlMeS+so/y+jTDn6TKH2b0lA/zekp/wA0RDWC9QM62JiU1yPdiANbaEStXNSphSSlT4bbskqO9ipUuAxUEfCCd0oqjWHRlN+83uYD5r6wH6k9YP509Zb609YU/USNT/VSVKP6yx6P6ogw7o6lWRqgIYHcRacoYWnSbVcPVcnKeCsBsnJ9TJvq0/xKduJYTKRqdVDWHzgUKMzAqBlPzHMNDbQbjEBuZttcGboGLrVCPbXNTbq+4J5q5oNRJqq6KDqAdxmKQVzUIOg8tm2PSaunKYsDbMySjTuL2OQSmn0iIvkIo8oBAIPZNnrqKCeNQ6xHF9xB2TVFa+h2xEFjvNzKehFm9Z2LzcgnwtFzIlVS68QDeNmSoodTxB9z/Eqmw7gNpgZKWFoU3cobEvEXLiVOQ22Om0e8ck4V6nTHdnItYSoWdzcs2pMcnm4gCbqcU9IlIBwBtU63+U+U2iIcmHqlKT8QdbfL3FemviwEfD3ByJUFSyZAeGpuZWpCpiK5YjK7kKugAtaY8U2U02pX/DAt8XUY7+MLjMoIO0EHwjhlPuTZaSM58FF4btVqs5+Zv7CizOLjgYtrjXLpATUNE0xY7Li2swqColdlpNvXLZZiq2JJAJpfw0lBKVJBZUQWA9us1MhAFZduYnSYxw7I5qEHac2kxtWmow1MtrqWIuTK9YZaYBOc6nibQE9HTIBJve5j2qCjTVbNuUcJWbI9JS9PdmGgbx9y1nrlaC/5tvsklCRe8W5anoB3iL+Ips621IgtSqYmkBlHxF3GpMJNt59wL53pJ5tBrYW32G0iVRmKkWvfS1o7A2sFC3vbvi6C+XWZQQAAcw8ow1oad9vcn4Eas/i+gg5uPMbkaiVnsDsJMJRydW3G8KuFqLVptfQ5De0qg30a25t4hBqfCDqCAZUcADcdvjK7W8BK7HUXGwH2GCsXVlYkABl7RO6PlqU2ysLj7ESqxlCu4PBGaclYo/8AyInJdY08pYGwBIHcdZhgtA0+qC93GbcAPcklFq9EnhT6sHsPawirrrcTbGsr7D2X3GVGRKZCmnqLs2+EmMYebgOe9xt0mFVgvwgoDbwmCpohuMuUZettlJVUCwAFgAIo8pT2E31iCIAPbUs1OhUZQBckgS+ZmJPiYJt5+MBOVATbdcw9dR5jmP4tM5kbe6+xvdfY4wmHeOc/2jDDOyPbw3RYgg/jUuoSeLDYZyvSqcVrIU+4vCgqYerSQqhzA9JrcGMHUYipS6MjgLgxNBVNgBN5guDTVINvWUDXQwWvoRA7Vs4y5f6x+tYXsN8b7Rx5Qgg1F9jtnm4jn7R5+yPcnV3wzD5U4wAXF5vgLassADMxvYbdYWXbHLFiG0GyA5VUFSR2RMIldUwlM5amozliAZhKNBcouKaBb+Xsf+T2O0ebiOftHn7I9yTlo00R+91FjaKgzVFbrE8IwILtltppOyIQQQq6jYYQxRLMbbDxE/8AXp+SlpUsAAJV+0qDyjjyhvqT9vYJ+Iy87Q5+0efsj3BH4VMkA72OijzlUmuwZj3lmJJ74Wz7BvH943+0IsToOAmH2ADRpUKte/GOzdgKBr3Exgq1awJuRddIbgnQiX5rzWysfY483aHP2jz9kcxEdfOEGHU7OdicwNRwDbXYgmHCrSo5cwAu7AkkmxJBvPgAyjS1wN574E8SY4HjpDCWUHVSYyNf4V1vroc0dm0GhFrCAykWsVB11u0LqBdmVkOumnw3jlbKqghjcX1M5WxGSxuGObUcL3mKoVCtvjpW2i+60wlNg2zI9ib9xmFxNMkX+DNpx0mLA7mBX95WRtb6EGVwbdkZj9ojuO0wyD5XlGob6nKQ4/lMcr/iBX946t4NeObDdeHmMdx4So7AagXhb6oesPuJYu60z4WWG3hCTzDZeHVn6vyhv3xjkJ66xrgAbQDHuusqIPxR1Wa2wCHMBTCgqdARKhDb7rcSpSJVAvASimtiSHHhKL2UKGZdQBM4XowgzjLltaMM7u1rHQymoJzXIFpXF1ADBbiXJPRgA7NWEoUy+Yroo1MdwtrlA7ZV1+8ZLK9gGQHcOFpTL9yVGW3fY3jhEdyqaXOgvMAxRWydMp6uouCfEGYQU1JsCxzGUbn/AIQVtCVvpe06WmWve63C/MR2HgbRiqohJ1jau5PsgMOBMAF7EKNwMtYbTttMYaoqAAIBZYdLHbEQOxF6i2D6THEdzAGEEq5XNuNpY2mGrOq/EUUtbxtMRXpgcSRMWWBJJDWImHpt1cgyEp+0OJTuNQOg8xMezAqQEdbAE7xKtLNdTYgA9U3ijViMwWwHcIgA6I285SUpfMzMdRoNAO+YJRVqkqzI2q8AfSG9N3Woo4MdGlVOg6VaqoRZmtwJOxbRrP0gN/lD/wBvKE96giNTZraEoL+YhdTT0qLUANjsj0ya7XuL5gBD9/YUgkgWIikHMAIdjWEJ6x1HGX1Ymai2wRdvGAQi5cnWZdDbbLgmsgHgFlJG1O1bzAUfkCP2lKpT70qN/WcpVqa78yhpjqdX/FSKSvRL2G5lIPdLVOIDi3ynJlUnLbQXFj4Rno1XGjFL5flMfScAgkNdSfOYhWo0qdE0hpbOBZoykFqlkHxBbCPmVbAGNrSR0YH+9czDPTa2xjl1HC2hBiWvVVCCNdNt5hmfDUwEDr1tg2m0XzgHMIt8rqZcAW8dITYdriTBZ81hCM3R3NtCTAT1d8Um0tcI/wBhCLxVO8xbZsSw+kCd8P7w7u+cZnzDeDGq346Ss+zsgypf/LlmBq1KaC10s1xOT61JTsL0ytvnEJt32gHHTUzlSlTG0jPm177TEUHLjNddb/tFxFSk4UGmlLLs4NqZhq9PrAvnFrm/fGPWQqQwuCd2yYnDWVAgvSVjbx0s0CWyNcrfXXQ6kzovxqgOq3Fz2oQWNFSxAsC28waQdUmC/cdk2qSxtCf4K7RxgABj7CdATCAzqRrxMNBtbABiP3mAvfeHW0yip0js2U5h1odxh390P7cxh03mEDdCOZSX6iqbkbXmJ6Y1ULHq2y22+ImL69bfk1UeG+OhqU6igkbGG4iJb8O0tuig+Mw1KxcXIG3WZ1KtplYm0xDlqeVchHaM0bD4sUnHeBN9E/vP/8QAKhEAAQMDBAIBAgcAAAAAAAAAAQACEQMQIRIgMUFRYTAycQQTM0KBkdH/2gAIAQIBAT8AhQotChRaFGwIIWkeVI878WxaVICc4zAWrlBzXDhR8cIgLQCo6hQEPm5hOQWVB+E2CmEDqUfDNjYGEADyoQyLws7YtCdZgzYbp3wg6FyNpmQBGUHVHaC3TB7TdRALiQSTgekNhuVwhlaCiItUZUcQWvAA9SZTaVQc1CfGF+U7yUARg7DeBBszhSndWDU4QmiUWjZhRYEQihZ3VgnJne82BMQhwLO5sOE5M7t3uJ0x7MWaUS0AZTa9E02NPIGZbKAoPIwzr0jQZOA7rhVaQa1jg7meR4QDwSdfQ6QdUPDQQn/iW0iQ5hkCTGUKzDxMx4TXNdMIjCFphEmJTe05jH/UJTtAP6oafCYwmIqfz0gyqDh4TnVjAJ1QnGpOabiPSfVMCGPGfCc5mSXiQAUNMghU4GuRy5NZBwTH3seFAlER9l0UyeEaLD9TASmNDSGjgWeSpdHKblmVUB1ENa2B5VOo7UQ5oiYWkP8A3QjTqCdNT+wmCqCA4tj0nf6v/8QAKREAAgIABQMDBAMAAAAAAAAAAREAAgMQEiExIDBBBDJREyJCcTNhof/aAAgBAwEBPwB5uOPsOGeckYjN+2oKiKIiPs7zfJzVHHD3dhCJXvW8QxLvWDUMfUusZWO3fcIfUBNIVm9pemmxHwv9DhHVxlzlqEBeXp74FakXwzYkw4+CWvTgMsmH1lRZ/Rw5impuTUIHqPEeVucq5ajAXLFQWPWoPiHKudZbxB1CCJlw5DI8yst47ADcDEI8wAnwYcO+qxWxPyodYH5QXPyJS33EEcLiHQQBo8ny4aYYHvIMp6a+IHW4TW+0tg3ruUv3C9o9804oeJXEvT2mA3I/jJlr1DeHDbCP4kSowtyCoBRbYlXKYYJLtUhfMqLuo0FEkSxtxaEFy9mPaH+shN1ORPIllyoMS49tipckgk8nKi8xVZlkL7TD06WbWl8KukGpLU1aOaAwYmGSNWGX/RlzhEE11OCf/9k=",cocktail:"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"};var{lerp:di,damp:Cl,clamp:Rl}=te,Xn=(...i)=>new L(...i),gp=(...i)=>new en().setFromEuler(new _n(...i,"YXZ")),y_=[[-1.088,.726,.206],[-.046,1.005,-.057],[.979,.745,-.231]];function xp(i,t,e){return xu(i,{places:y_,level:.176,width:1.036,height:1.145,forward:Xn(.043,1.356,.429),sheet:(n,s)=>mp(n,s,t),grip:(n,s,r)=>r.set(-.495,.052,-.043),approach:(n,s,r)=>r.set(Rl(n.x+.078,-.64,1.065),.48,Rl(n.x*.252+.189,-.13,.55)),commit:e})}function xu(i,{places:t,level:e,width:n,height:s,forward:r,sheet:a,approach:o,grip:c,commit:l}){let u=Xn(),h=Xn(),f=Xn(),d=Xn(),g=new en,x=Xn(),m=new Ci,p=new ge,v=Xn(),y=Xn(n/2+.007,s/2+.005,.022),_=new pn(y.clone().negate(),y),T=y.clone().add(Xn(.032,.082,.01)),M=new pn(T.clone().negate(),T),C=Rt(i);C.visible=!1;let R=t.map((tt,ot)=>{let[Pt,It,A]=t[ot],b=Xn(Pt,.022+s*.5*Math.sin(e),It),V=gp(-Math.PI/2+e,A,0),P=gp(-.537,-.092,[.098,-.065,.13][ot]),X=Rt(C,...b.toArray());X.quaternion.copy(V);let z=a(C,ot),ut=Rt(C,Pt,.006,It);ut.rotation.y=A;let Y=we(ut,.01,.403*s,1.928*n,.447*s,.76,.006),yt=we(ut,.048,.025,1.776*n,1.773*s,.57,.006);return{base:X,sheet:z,near:Y,penumbra:yt,home:b,resting:V,raised:P,lift:0}}),S={speed:1.54,weight:0,phase:0},w=-1,I=-1,N=-1,D=0,H=0,B="idle",G=0,J=0,W=0,it=0,at=.45,ft=0,Ot=Xn(),Nt=Xn(),zt=Xn(),Ct=0,O=0,k=0;function nt(tt=-1){w=I=tt,B=tt<0?"idle":"show",D=H=+(tt>=0),N=-1,G=J=W=S.weight=it=ft=O=k=0;for(let ot of R)ot.lift=0}function Mt(tt,ot){if(ot){nt(tt),l(tt);return}if(w!==tt){if(w=tt,D>0){B="carry";return}mt()}}function mt(){it=0,Ct=H,zt.copy(u);let tt=w,ot=tt<0?null:R[tt].home;tt<0?Nt.set(0,0,0):o(ot,tt,Nt),at=.33+Math.abs(Nt.x-G)*.16,Ot.set(G,J,W),B="reach"}function vt(tt,ot,Pt){if(O>0&&(O=Pt?0:Math.max(0,O-tt)),B==="idle"||B==="show"){S.weight=Cl(S.weight,0,23,tt);return}if(Pt){nt(w),l(w);return}if(!ot)return;let It=Math.min(tt,.085),A=G,b=J;if(B==="reach"){it+=It;let P=$(it,0,at);G=di(Ot.x,Nt.x,P),J=di(Ot.y,Nt.y,P),W=di(Ot.z,Nt.z,P),H=di(Ct,+(w>=0),$(P,.112,1)),P===1&&(I=w,I<0?(B="idle",l(-1)):B="carry")}else{D=Rl(D+(w===I?It/.727:-It/.527),0,1);let X=1-$(D,.082,.894),z=R[I].home;o(z,I,x),G=x.x*X,J=x.y*X,W=x.z*X,D===1&&(B="show",O=.58,l(I)),D===0&&mt()}let V=Math.hypot(G-A,J-b);S.phase+=V*Math.PI/.286,S.weight=Cl(S.weight,Math.min(1,V/It/1.55),24,It)}function Zt(){N=-1;let tt=I>=0&&D>0,ot=D,Pt=H,It=Xn(G,J,W),A=It.clone(),b=tt?.19+.41*ot:Pt*.21;return tt&&o(R[I].home,I,A),w=tt?I:-1,zt.copy(u),O=0,B=tt?"carry":Pt?"reach":"idle",S.weight=0,{duration:b,sample(V){let P=$(V,0,.81);k=$(V,.676,1),D=ot*(1-P),H=Pt*(1-$(V,tt?.69:0,1)),G=di(It.x,A.x,P),J=di(It.y,A.y,P),W=di(It.z,A.z,P);let X=Math.hypot(G-It.x,J-It.y);S.phase=X*Math.PI/.3,S.weight=Math.min(.8,X*4)*$(V,.85,.54),V===1&&(B="idle",I=w=-1,k=0)}}}function U(tt,ot){R[tt].sheet.localToWorld(c(tt,I===tt?$(D,0,.882):0,ot))}function xt(tt,ot,Pt,It,A,b,V){if(C.visible=tt>.34,!C.visible)return;let P=V?1:$(tt,.34,.986);C.position.y=V?ot:b?ot*tt:ot-1.82*(1-P),C.scale.setScalar(Math.max(.001,P));let X=Pt?0:Math.sin(A*1.76)*.013;for(let z=0;z<R.length;z++){let ut=R[z],Y=ut.sheet,yt=V?.flip,Tt=V?.reverse?2-z:z,st=yt?$(V.t,.036+.151*Tt,.478+.151*Tt):V?$(V.t,.19+.046*Tt,.549+.046*Tt):1,_t=V?.out?1-st:st,Vt=.662;if(Y.visible=yt?V.out?st<Vt:st>=Vt:_t>1e-4,ut.near.visible=ut.penumbra.visible=Y.visible,!Y.visible)continue;Y.scale.setScalar(yt?1:_t);let Ut=z===I?D*(V&&!V.out?$(V.t,.758,1):1):0,bt=$(Ut,0,1),wt=N===z||w===z&&B==="reach";ut.lift=Pt?0:Cl(ut.lift,wt?1:0,17,It);let F=ut.lift*(1-bt),At=Ut===1?Math.sin(O*Math.PI/.58):0,Et=Math.sin(bt*Math.PI);if(d.copy(r),d.y+=X,Y.position.lerpVectors(ut.home,d,bt),Y.position.y+=.089*F+.14*Et+.036*At,Y.position.z+=.064*F+.293*Et,Y.position.x+=.158*Et,Y.quaternion.slerpQuaternions(ut.resting,ut.raised,$(Ut,.07,.912)),g.setFromAxisAngle(gt,.131*F+.024*Et+.024*At),Y.quaternion.multiply(g),ut.near.material.opacity=.76*(1-bt)*(1-.65*F),ut.penumbra.material.opacity=.56*(1-bt)*(1-.28*F),V){if(yt&&st>0&&st<1){let lt=-Math.PI/2+e,dt=Math.PI/2-V.pitch,Ht=V.out?di(lt,dt,st/Vt):di(dt-Math.PI,lt,(st-Vt)/(1-Vt));Y.rotation.set(Ht,t[z][2],0,"YXZ");let Xt=Math.sin(st*Math.PI);Y.scale.setScalar(1-.279*Xt),Y.position.y=.022+s*.5*Math.abs(Math.cos(Ht))*Y.scale.y+.045*Xt,Y.position.z+=.108*Xt}else yt||(Y.position.y*=_t);let K=yt?1-.88*Math.sin(st*Math.PI):_t;ut.near.material.opacity*=K,ut.penumbra.material.opacity*=K}}if(B==="reach"&&w>=0)if(U(w,f),Ct>.02){h.copy(zt);let z=$(it,0,at);u.lerpVectors(h,f,z),u.y+=.29*Math.sin(Math.PI*z)}else u.copy(f);else B==="reach"?u.copy(zt):I>=0&&U(I,u);ft=Pt?0:Cl(ft,N>=0&&B==="idle"?1:0,9,It)}let gt=Xn(1,0,0);function ct(tt,ot){let Pt=B==="reach"||B==="carry",It=B==="reach"&&w<0?H:Pt?(1-k)*(1-$(D,.05,.924)):0,A=tt.action;tt.gait=S,tt.staging=Math.max(tt.staging,It,ft*.77,D*.44);let b=Rl((w+1)*.18+.042,.025,.563);if(A.yaw=di(A.yaw,b,It)+ft*(.348+.227*N),A.pitch=di(A.pitch,.263,It)+.219*ft,A.eyesY=di(A.eyesY,-.957,It)-.54*ft,A.eyesX=di(A.eyesX,b,It),O>0){let V=Math.sin(O*Math.PI/.58);A.pitch+=.083*V,A.roll-=.044*V,A.wink=Math.max(A.wink||0,$(O,.468,.321)*$(O,.145,.305)),tt.staging=Math.max(tt.staging,V)}A.height=-.154*It,A.lean=-.097*It,A.turn=.117*It,H>0&&(A.prop="photos",A.grip=H*$(ot,.546,.963),A.rightTarget=u)}function Q(tt,ot,Pt=_){return m.copy(tt).applyMatrix4(p.copy(ot.matrixWorld).invert()),m.intersectBox(Pt,v)?tt.origin.distanceToSquared(v.applyMatrix4(ot.matrixWorld)):1/0}function pt(tt,ot=!1){if(!C.visible)return-1;let Pt=-1,It=1/0;for(let A=0;A<R.length;A++){let b=R[A];if(!b.sheet.visible)continue;let V=Q(tt,b.sheet);V<It&&(It=V,Pt=A)}if(Pt>=0)return Pt;for(let A=0;A<R.length;A++)if(R[A].sheet.visible&&(B!=="show"||A!==I)&&Q(tt,R[A].base)!==1/0)return A;if(ot)for(let A=0;A<R.length;A++){if(!R[A].sheet.visible)continue;let b=Q(tt,R[A].sheet,M);b<It&&(It=b,Pt=A)}return Pt}return{tick:vt,place:xt,pose:ct,request:Mt,pick:pt,reset:nt,stow:Zt,hover(tt){N=tt},get shown(){return B==="show"?I:-1},get raised(){return D},get busy(){return B==="carry"||B==="reach"},get x(){return G},get z(){return J},get yaw(){return W}}}var{lerp:pr,clamp:__}=te,yp=document.documentElement.lang.startsWith("en"),yu=1.254,_u=.95,v_=[["#ff9571","#c75b3f","#542516","5 \u5206\u949F","5 min"],["#99cde8","#5a91ad","#12334b","V100","V100"],["#ffd266","#be8f2c","#492e0e","\u5317\u4EAC\u89C1","Beijing"]];function M_(i,t){i.beginPath(),i.lineWidth=11,i.lineCap="round",i.lineJoin="round";let e=(n,s,r,a)=>{i.moveTo(n,s),i.lineTo(r,a)};if(t===0)i.arc(0,6,49,0,Math.PI*2),e(0,6,0,-25),e(0,6,21,14),e(-11,-62,11,-62),e(0,-58,0,-48),e(37,-33,46,-42);else if(t===1){i.rect(-42,-42,84,84),i.rect(-19,-19,38,38);for(let n of[-1,1])for(let s=-1;s<=1;s++)e(22*s,42*n,22*s,57*n),e(42*n,22*s,57*n,22*s)}else i.moveTo(0,56),i.bezierCurveTo(-14,38,-46,9,-46,-13),i.bezierCurveTo(-46,-74,46,-74,46,-13),i.bezierCurveTo(46,9,14,38,0,56),i.moveTo(15,-13),i.arc(0,-13,15,0,2*Math.PI);i.stroke()}function b_(i,t,e){let n=Rt(i),[s,r,a,o,c]=v_[t];n.name="Open mic \xB7 "+e[t];let l=Z(n,ne(r,.78,0),0,0,0,yu,_u,.029,.014,3);l.receiveShadow=!1;for(let u of[1,-1]){let h=document.createElement("canvas");h.width=640,h.height=480;let f=h.getContext("2d");f.fillStyle=s,f.fillRect(0,0,640,480),f.fillStyle=f.strokeStyle=a,f.textBaseline="middle",f.font="bold 67px monospace",f.fillText("0"+(t+1),43,77),f.lineWidth=4,f.beginPath(),f.moveTo(45,151),f.lineTo(595,151),f.stroke(),f.save(),f.translate(534,78),f.scale(.772,.772),M_(f,t),f.restore(),f.textAlign="center";let d=' "PingFang SC","Microsoft YaHei",Arial,sans-serif';if(u===1)f.font="bold "+(t===1?165:145)+"px"+d,f.fillText(yp?c:o,320,301,549);else{f.font="bold 58px"+d;let p=e[t],v=(yp?[12,15,14]:[3,9,3])[t];[p.slice(0,v).trim(),p.slice(v).trim()].forEach((_,T)=>f.fillText(_,320,245+T*83,535))}f.fillStyle=a;for(let p=0;p<25;p++)f.fillRect(46+22.5*p,427,9,4);let g=new mn(h);g.colorSpace=Fe,g.anisotropy=8;let x=new ln({map:g,roughness:.73,color:13947599,specularIntensity:.13,emissive:16777215,emissiveMap:g,emissiveIntensity:.25}),m=Ge(n,new hn(yu-.019,_u-.019),x,0,0,u*.0149);u<0&&(m.rotation.y=Math.PI),m.castShadow=!1}return n}function _p(i,t,e){let n=xu(i,{places:[[-1.16,.733,.194],[.016,1.018,-.035],[1.184,.735,-.198]],width:yu,height:_u,level:.324,forward:new L(1.062,1.096,.526),sheet:(y,_)=>b_(y,_,t),approach:(y,_,T)=>T.set([-.907,-.681,.037][_],_===0?.595:.451,[-.63,-.28,.131][_]),grip:(y,_,T)=>T.set(pr(y===0?.51:-.333,-.597,_),pr(.344,.052,_),-.048),commit:g}),s=-1,r=-1,a=-1,o=!1,c=!1,l=0,u=0,h=0,f=0;function d(y){n.reset(y),s=-1,r=a=y,o=!0,c=!1,u=h=f=0,l=y>=0?1:0}function g(y){if(y===a){if(r=y,y<0){d(-1),e(-1);return}s=0}}function x(y,_){if(_){d(y),e(y);return}a=y,o=!1,s=-1,y===n.shown&&y>=0?g(y):n.request(y,!1)}function m(y,_,T){if(T){(!o||s>=0||n.busy)&&(d(a),e(a));return}if(!_)return;let M=Math.min(.085,y);n.tick(M,!0,!1),s>=0&&(s+=M);let C=r>=0&&a===r&&n.shown===r;u=C&&s>=0?$(s,0,.178)*$(s,.66,.245):0;let R=c?1:C?s<0?1:$(s,.217,.716):0;l+=__(R-l,-M*3.95,M*3.95),C&&!o&&s>=.621&&(o=!0,e(r)),f+=M;let S=C&&s>=0?$(s,.578,.797)*$(s,3.34,2.876):0;h=c?1:S,s>3.38&&(s=-1)}function p(y,_){n.pose(y,_);let T=y.action,M=h*(.73+.213*Math.sin(f*6.47)+.056*Math.sin(f*9));y.staging=Math.max(y.staging,l*.68,u,h),T.lean+=.145*l+.028*M,T.turn-=.158*l,T.height-=.078*l,T.pitch=pr(T.pitch,.366,u)+.129*l+.049*Math.sin(f*6.47)*h,T.yaw=pr(T.yaw,.504,u)-.253*l-(1-n.raised)*Math.max(0,1-a*.53)*.6*(n.busy?1:0),T.eyesY=pr(T.eyesY,-1,u),T.eyesX=pr(pr(T.eyesX,.71,u),-.84,l),T.roll+=.032*M,T.mouth=h*(.14+.86*Math.pow(.5+.5*Math.sin(f*18.3+.89*Math.sin(f*7.21)),1.45)),T.left[0]+=.305*l+.138*M,T.left[1]+=.881*l+.242*M,T.left[2]-=.41*l}function v(){let y=l,_=h,T=u,M=n.stow();return s=-1,c=!1,o=!0,{duration:M.duration,sample(C){M.sample(C),l=y*(1-$(C,0,.74)),u=T*(1-$(C,0,.4)),h=_*(1-$(C,0,.28))}}}return{stow:v,place:n.place,pick:n.pick,hover:n.hover,pose:p,tick:m,request:x,reset:d,speak(y){c=y},get busy(){return n.busy||s>=0||c},get x(){return n.x-.44*l},get z(){return n.z+.093*l},get yaw(){return n.yaw-.112*l},get level(){return .79*l+.18*h}}}var S_=[["\u58F0\u6865","Voice Bridge",[".....###################.....","...#######################...","..#########################..","..###########..############..","..#######..##..############..","..#######..##..##..########..","..###..##..##..##..##..####..","..###..##..##..##..##..####..","..#######..##..##..########..","..#######..##..############..","..###########..############..","..#########################..","...#######################...",".....###################.....",".......####..................",".......###...................",".......#....................."]],["\u7ED8\u68A6\u672A\u6765","Storybooks",["......................#......",".....................###.....","....#####...........#####....","..##########....###..###.....","..###########..#####..#..##..","..####..######.######..####..","..####..######.############..","..########..##.##........##..","..###..##....#.############..","..##........##.##......####..","..############.############..","..############.############..","..############.############..","......########.########......","#########..###.###..#########","........###..#.#..###........","...........#######..........."]],["OpenAIGames","OpenAIGames",[".................######......","................##...........","..............###............",".....###################.....","....#####################....","...####..############..###...","..#####..###########....###..","..###......##########..####..",".####......######..#########.",".######..#######....########.",".######..########..#########.","#############################","########.............########","#######...............#######","######.................######",".####...................####."]],["ETHER","ETHER",["...................####......","...##..........########......","..##..##...############......",".##..##...#############......",".##..##...#########.###......",".##..##...#####.....###..##..","..##..##..###.......###...##.","...##.....###.......###....##","..........###.......###....##","..........###....######....##","..........###..########...##.",".......######.#########..##..",".....########.#########......","....#########..#######.......","....#########....###.........",".....#######.................",".......###..................."]],["a11y-flow","a11y-flow",["...#######################...","..#########################..",".###.....................###.",".##.......................##.",".##...........###....##...##.",".##............###...##...##.",".##.............###..##...##.",".##..###############.##...##.",".##..###############.##...##.",".##.............###..##...##.",".##............###...##...##.",".##...........###....##...##.",".##.......................##.",".###.....................###.",".###.....................###.","..#########################..","...#######################..."]],["silicon-ocr","silicon-ocr",["..######.............######..","..######.............######..","..##.....................##..","..##........#####........##..","..##........#####........##..","..##.......###.###.......##..","...........###.###...........","..........###...###..........","..........###...###..........",".........###.....###.........",".........###########.........","..##....#############....##..","..##....###.......###....##..","..##...###.........###...##..","..##.....................##..","..######.............######..","..######.............######.."]],["DSH \u65E0\u969C\u788D","DSH Access",["...................###...##..","..................###....##..",".................###.....##..","................###########..",".#############..###########..","##############...###.........","##...#...#...#....###........","##...#...#...###...###.......","################.............","##...#...#...################","##...#...#...################","#############################","##...#...#.........#...#...##","##...#...#.........#...#...##","#############################","#############################",".###########################."]],["\u8BC1\u636E\u94FE","RiskChain",[".........#####...............",".......#########.............",".....#####...#####...........","....####.......####..........","....###......##.###..........","...###......###..###.........","...###.##..###...###.........","...###.######....###.........","...###..####.....###.........","...###...##......###.........","....###.........####.........","....####.......######........",".....#####...#########.......",".......#########..#####......",".........#####.....#####.....","....................#####....",".....................####...."]],["\u63A5\u529B\u96C6","Relay Atlas",["............#####............","..........#########..........",".........###########.........",".........####...####.........","........####.....####........","........####.....####........","........####.....####........",".........####...####.........",".........###########.........","..........#########..........","...........#######...........",".....####...#####...####.....","....####.....###.....####....","...####.......#.......####...","..####.................####..","#############################","#############################"]],["OpenDAL","OpenDAL",[".............###.............","...........#######...........","...........#######...........","...###.....#######.....###...","..#####....#######....#####..",".#######...#######...#######.",".#######...#######...#######.",".#######.....###.....#######.","..#####...............#####..","...###.....#######.....###...",".........###########.........","..###...#############...###..",".####..###############..####.","#####..###############..#####","#####..###############..#####","#####..###############..#####",".......###############......."]],["OpenRD","OpenRD",[".......####.......####.......",".....########...########.....","....##########.##########....","...#######################...","...#########..############...","...########...############...","...#######.....###########...","............#..##............","...........##...#............",".....#########.....#####.....",".......#######....####.......","........#######..####........",".........######..###.........","..........#########..........","...........#######...........","............#####............",".............###............."]],["\u4EE5\u524D\u7684\u6211","Past Me",["...#.........................","..###.......#####.......#....","...#......#########....###...",".........###########....#....","........###..###..###........","........###..###..###........","......#################......","...#######################...",".###########################.","####...####...#...####...####","..#########################..",".....###################.....","..........#...#...#..........",".........#....#....#.........","........#.....#.....#........",".......#......#......#.......","..............#.............."]]],w_=["\u8BF7\u9009\u76D8","Pick a disk",["...#######################...","..#########################..","..##.....................##..","..##.###################.##..","..##.###################.##..","..##.##...............##.##..","..##.##.##....##..###.##.##..","..##.##.##....##..###.##.##..","..##.##.##....##..###.##.##..","#######.##........###.#######","#######.#############.#######",".###########################.",".###########################.","..#########.......#########..","..#########.......#########..","..#########################..","...#######################..."]],lo=new Map;function vp(i,t){let e=`${t?"z":"e"}:${i}`;return lo.has(e)||lo.set(e,bp(S_[i],t)),lo.get(e)}function Mp(i){let t=`${i?"z":"e"}:box`;return lo.has(t)||lo.set(t,bp(w_,i)),lo.get(t)}var ma=null;function bp([i,t,e],n){ma||(ma=document.createElement("canvas"),ma.width=384,ma.height=282);let a=ma,o=a.getContext("2d",{willReadFrequently:!0});o.clearRect(0,0,384,282),o.fillStyle="#fff",e.forEach((x,m)=>{for(let p=0;p<x.length;p++)x[p]==="#"&&o.fillRect(384/2+(p-x.length/2)*8,24+m*8,8,8)});let c=n?i:t;o.font=/[\u4E00-\u9FFF]/.test(c)?'700 62px "PingFang SC","Microsoft YaHei",sans-serif':"700 48px Arial,sans-serif",o.textAlign="center";let l=o.measureText(c),u=(l.actualBoundingBoxAscent-l.actualBoundingBoxDescent)/2;o.fillText(c,384/2,208+u,314);let h=o.getImageData(0,0,384,282).data;o.save(),o.shadowColor="#fff",o.shadowBlur=18,o.drawImage(a,0,0),o.restore();let f=o.getImageData(0,0,384,282).data,d=new Uint8Array(384*282*4);for(let x=0;x<282;x++){let m=x%3===0?.94:1;for(let p=0;p<384;p++){let v=4*(x*384+p)+3,y=4*((282-x-1)*384+p),_=h[v]/255,T=(1-_)*f[v]/255,M=Math.max(0,1-2.8*((p/384-.5)**2+(x/282-.5)**2));d[y]=(5+T*8+_*(x>166?88:42))*m,d[y+1]=((12+M*23)*(1-_)+T*87+_*251)*m,d[y+2]=((27+M*21)*(1-_)+T*76+_*204)*m,d[y+3]=255}}let g=new Gn(d,384,282);return g.name=c,g.colorSpace=Fe,g.magFilter=cn,g.minFilter=Fn,g.generateMipmaps=!0,g.needsUpdate=!0,g}var $n=Math.PI,Ni;function us(i,t=.42,e=.04,n=5e-4){if(!Ni){let s=1024,r=256,a=new Uint8Array(r*r*4);for(let o=0;o<r*r;o++){s=Math.imul(s,1664525)+1013904223|0;let c=s>>>24;a.set([c,172+(c>>2),255,255],4*o)}Ni=new Gn(a,r,r),Ni.wrapS=Ni.wrapT=Ts,Ni.repeat.set(2,2),Ni.magFilter=cn,Ni.minFilter=Fn,Ni.generateMipmaps=Ni.needsUpdate=!0}return new Tn({color:i,roughness:t*1.25,metalness:e,bumpMap:Ni,bumpScale:n,roughnessMap:Ni})}function Sp(i,t,e,n,s,r,a=!1){let o=document.createElement("canvas"),c=o.getContext("2d");o.width=o.height=512,c.translate(256,256),c.fillStyle=s,c.fillRect(-256,-256,512,512),c.fillStyle=r,c.textAlign="center",c.textBaseline="middle";for(let[h,f,d,g,x,m=r]of n)c.font="bold "+x+"px Arial",c.fillStyle=m,Array.from(h).forEach((p,v)=>{c.save(),c.rotate(f+(v-(h.length-1)*.5)*d),p==="|"?c.fillRect(-2.5,-g-8,5,16):(c.translate(0,-g),d<0&&c.rotate($n),c.fillText(p,0,0)),c.restore()});let l=new mn(o);l.colorSpace=Fe,l.anisotropy=4;let u=Ge(i,new zo(t,72),ne("white",.51,.12,{map:l}),0,0,0);return u.castShadow=!1,a?(u.rotation.x=-$n/2,u.position.y=e):u.position.z=e,u}function wp(i){let t=document.createElement("canvas"),e=t.getContext("2d");t.width=360,t.height=406;let n=(l,u,h,f,d,g=0)=>{e.fillStyle=l,e.beginPath(),g&&e.roundRect?e.roundRect(u,h,f,d,g):e.rect(u,h,f,d),e.fill()},s="#fff9e8",r="#2671cc",a="#131a27",o="#fa5122";n(s,0,0,360,406),e.save(),n(i?"#429c94":"#ffa959",20,20,320,320,4),e.clip(),n(i?"#80ddbc":"#ffd474",42,56,304,304,152),e.translate(178,199),e.rotate(i?.18:-.12),n("#ecddc5",-105,90,210,135,66),n(o,-104,134,208,18,8),n(s,-72,99,144,116,42),n(a,-62,87,124,36,18),n("#16467c",-133,-29,266,92,45),n("#eb4e24",-124,-15,248,63,31),n(r,-111,-124,222,207,93);for(let l of[-1,1])n(r,l*92-18,-55,36,147,18);n("#f4a76d",-88,-75,176,178,84),n(s,-96,-71,192,40,20),e.save(),i&&e.translate(0,-89),n(a,-90,-20,180,15,7);for(let l of[-81,6])n(a,l,-21,75,66,[13,13,33,33]),n("#6986a4",l+12,-10,37,8,4);e.restore(),i&&(n(a,-53,-13,27,45,14),n(s,-48,-8,10,15,5),e.strokeStyle=a,e.lineWidth=12,e.lineCap="round",e.beginPath(),e.moveTo(53,-6),e.lineTo(22,8),e.lineTo(54,18),e.stroke()),e.strokeStyle="#672619",e.lineWidth=9,e.lineCap="round",e.beginPath(),e.moveTo(-18,61),e.quadraticCurveTo(0,80,18,61),e.stroke(),e.restore(),e.fillStyle=o,e.fill(new Path2D("M180 386 C171 378 154 367 163 359 Q171 352 180 362 Q189 352 197 359 C206 367 189 378 180 386"));let c=new mn(t);return c.colorSpace=Fe,c.anisotropy=4,c}function T_(i){let t=[wp(!1),wp(!0)],e=Rt(i,.073,.811,-.248),n=Z(e,sn,0,0,0,.723,.812,.012,.005),s=Ge(e,new hn(.72,.812),ne("#ffffff",.57,0,{map:t[0]}),0,0,.0065);for(let r of[n,s])r.raycast=function(a,o){e.visible&&Re.prototype.raycast.call(this,a,o)};return e.visible=!1,r=>{let a=r?.key==="photos"?r.t:0;if(e.visible=a>.2&&a<1.5,!e.visible)return;let o=t[r.alt];s.material.map=o;let c=te.smoothstep,l=c(a,.2,.6)*(1-c(a,1.22,1.5))*(r.fade??1);o.repeat.y=l,o.offset.y=1-l,n.scale.y=s.scale.y=l,n.position.y=s.position.y=.406*l;let u=c(l,.68,1);e.rotation.set(-.32*l,.18*u,-.08*u,"YXZ"),e.position.y=.811+.018*u}}function Tp(){let i=new Ae,t=us("#25272a",.55,.07,.0015),e=us("#35383a",.66,.025,.001),n=us("#d5d3c9",.31,.63,36e-5),s=new ln({color:924715,metalness:.18,roughness:.115,clearcoat:.78,clearcoatRoughness:.065,envMapIntensity:.68,iridescence:.68,iridescenceIOR:1.45,iridescenceThicknessRange:[240,370]});Z(i,t,0,.41,0,1.28,.79,.46,.093,4),Z(i,$t,0,.14,0,1.271,.039,.463,.018),Z(i,n,0,.089,0,1.279,.117,.456,.045),Z(i,$t,0,.608,0,1.278,.058,.461,.022),Z(i,n,0,.71,0,1.28,.227,.465,.05,3),Z(i,n,.045,.831,0,.43,.12,.417,.04,3),Z(i,$t,.045,.815,.228,.33,.119,.044,.021),Z(i,s,.046,.815,.25,.17,.073,.012,.005),Z(i,ke,.044,.813,-.223,.3,.135,.052,.018),Z(i,s,.044,.814,-.251,.185,.074,.012,.01),Z(i,ke,0,.367,-.23,1.046,.413,.028,.012),Z(i,e,0,.367,-.239,1.018,.388,.023,.011),Z(i,$t,0,.378,-.251,.272,.248,.029,.013);let r=bn(i,0,.378,-.266,.228,.205,[["400",.506,.35,.5,"#37211b","center"],["C - 41",.5,.76,.19,"#762f11","center"]],"#eab449");r.rotation.y=$n;for(let h of[-1,1])Z(i,oe,h*.13,.373,-.267,.016,.19,.017,.006);Z(i,oe,-.557,.36,-.231,.048,.225,.028,.008);for(let h=0;h<10;h++)Z(i,e,-.566+h*.024,.356,.228,.014,.39,.02,.006,1);let a=Rt(i,.068,.377,.21),o=ne("#245160",.17,.56);for(let[h,f,d,g]of[[.036,.355,.068,$t],[.075,.316,.044,be],[.132,.298,.094,Ui],[.177,.3,.064,e],[.229,.291,.05,oe],[.29,.278,.107,$t]])Le(a,g,0,0,h,f,d,f,64);Z(a,ye,0,.301,.177,.017,.008,.053,.003);let c=new Ae;for(let[h,f,d,g]of[[.29,.296,.09,$t],[.349,.3,.055,Ui],[.38,.292,.022,n],[.393,.279,.019,ke],[.404,.214,.014,$t],[.411,.193,.012,be],[.415,.18,.014,Ui],[.423,.154,.012,o],[.431,.128,.015,s]])Le(c,g,0,0,h,f,d,f,80);Be(c,s,0,0,.426,.117,.117,.047,48),Sp(c,.275,.404,[["L E O N    O P T I C S",0,.083,222,31],["1 : 2 . 0     3 5 m m",$n,-.082,222,28],["\u2022",$n/2,0,218,38,"#ff5a28"],["\u2022",-$n/2,0,218,38,"#ff5a28"]],"#1c2124","#ffefd0");for(let h=0;h<56;h++){let f=h*$n/28;Z(c,e,Math.sin(f)*.297,Math.cos(f)*.297,.292,.017,.009,.075,0).rotation.z=-f,h%4===0&&(Z(c,h===0?ye:sn,Math.sin(f)*.3,Math.cos(f)*.3,.35,.007,.003,.023,0).rotation.z=-f)}Lt(i,$t,-.432,.819,0,.136,.074),Lt(i,n,-.432,.884,0,.12,.018,.006);let l=new Ae;Lt(l,cs,0,0,0,.102,.047,.02),Lt(l,ne("#ff6327",.28),0,.046,0,.047,.004,.002);let u=Rt(i,.438,.823,0);Lt(u,$t,0,0,0,.127,.052),Lt(u,n,0,.037,0,.127,.05),Sp(u,.113,.088,[["||||||||||||||||||||||||",0,$n/12,223,14],...["A","30","60","125","250","500"].map((h,f)=>[[h],f*$n/3+$n/24,0,147,53,f===0?"#ff5c26":"#fff5dc"])],"#222628","#e8e4dc",!0),Lt(u,be,0,.089,0,.019,.005);for(let h=0;h<32;h++){let f=h*$n/16;Z(u,oe,.127*Math.sin(f),.062,.127*Math.cos(f),.012,.033,.005,0).rotation.y=f}for(let h of[-1,1]){Le(i,oe,h*.615,.516,0,.049,.491);for(let f of[-1,1])Le(i,$t,h*.615,.516,f*.24,.043,.025),Le(i,be,h*.615,.516,f*.254,.033,.018),Z(i,$t,h*.615,.516,f*.263,.008,.034,.003,.001,1).rotation.z=-.4*h;Z(i,$t,h*.43,.714,.234,.208,.114,.024,.012),Z(i,h===-1?s:Od,h*.43,.714,.246,.139,.079,.023,.01),Lt(i,$t,h*.167,.892,0,.013,.004,.002,16)}return Le(i,cs,-.264,.53,.242,.046,.03),jn(i,ke,.023,[[-.61,.57,-.05],[-.82,.18,-.1],[-.7,.029,-.3],[-.16,.035,-.45],[.43,.042,-.4],[.69,.24,-.18],[.635,.574,-.05]]),we(i,0,.085,2.5,1.45,.64),we(i,0,.022,1.85,.83,.8),fe(i),Vi(i,fe(c),.068,.377,.21),Vi(i,l,-.432,.892,0),i.userData.opticalCentre=h=>c.localToWorld(h.set(0,0,.455)),i.userData.print=T_(i),i.userData.act=h=>{let f=Math.min(1,h);l.position.y=.892-.028*f,c.rotation.z=.62*f,c.position.z=.21+.054*f},i}function Ap(){let i=new Ae,t=us("#d2cebd",.31,.68,46e-5),e=us("#5b8282",.42,.16);Lt(i,ke,0,.01,0,.358,.051),Lt(i,oe,0,.047,0,.359,.034),Lt(i,e,0,.063,0,.358,.112,.047);for(let a=-3;a<=3;a++){let o=a*$n/12,c=Rt(i);c.rotation.y=o,Z(c,sn,0,.176,-.258,.006,.003,a===0?.063:.026,0)}Le(i,Ve,0,.105,.351,.023,.025,.023,24),Lt(i,Ui,0,.165,0,.163,.041),Lt(i,t,0,.186,0,.145,.055),Hn(i,$t,0,.55,0,.065,.73),Hn(i,be,0,.78,0,.052,.49),Lt(i,t,0,.445,0,.08,.12),Lt(i,Ui,0,.519,0,.081,.028);for(let a=0;a<24;a++){let o=a*$n/12;Z(i,oe,.08*Math.sin(o),.487,.08*Math.cos(o),.012,.063,.005,0).rotation.y=o}Z(i,Ui,0,.175,.247,.144,.025,.103,.011);let n=new Ae;Z(n,ye,0,0,0,.103,.034,.077,.012),Z(n,sn,0,.017,.009,.058,.002,.009,0);let s=new Ae;s.rotation.x=-.2,Z(s,t,0,0,0,.577,.882,.414,.183,5);let r=us("#13181c",.68,.08,.0018);for(let a=0;a<8;a++){let o=(a-3.5)*.088,c=a===0||a===7?.327:.437;for(let l of[-1,1]){let u=l*(.202-(a===7||a===0?.012:0));Z(s,$t,0,o,u,c,.054,.026,.012,2),Z(s,r,0,o,u+l*.013,c-.02,.041,.003,.001,1),Z(s,ke,l*.28,o,0,.026,.05,.131,.012,1)}}for(let a of[-1,1]){Z(s,be,0,0,a*.217,.055,.709,.032,.016),Z(s,Ve,0,-.04,a*.233,.121,.188,.027,.013),Z(s,Se,0,-.04,a*.246,.109,.171,.026,.012);for(let o=-2;o<=2;o++)Z(s,sn,o*.016,-.04,a*.26,.009,[.03,.059,.098,.049,.032][o+2],.004,.002,1);for(let[o,c,l,u]of[[.351,.085,.16,t],[.43,.066,.015,$t],[.442,.056,.02,be]]){let h=Hn(i,u,a*o,1.38,0,c,l);h.rotation.z=$n/2}Z(i,$t,a*.452,1.38,0,.006,.074,.01,.002).rotation.x=.6}return jn(i,Se,.038,[[-.38,1.38,0],[-.38,.926,0],[-.28,.821,0],[0,.796,0],[.28,.821,0],[.38,.926,0],[.38,1.38,0]],38,10),jn(i,$t,.023,[[0,1.04,-.21],[.14,.76,-.31],[.166,.32,-.18],[.02,.116,-.18]]),we(i,0,0,1.25,1.25,.64),fe(i),Vi(i,fe(s),0,1.409,0),Vi(i,n,0,.193,.247),i.userData.act=a=>{s.rotation.x=-.2+.145*a,n.rotation.x=.14-.38*a,n.position.y=.193-.011*a},i}function Ep(){let i=new Ae;jn(i,$t,.026,[[-2.17,.072,-.04],[-2.45,.045,-.202],[-2.323,.042,-.693],[-1.764,.042,-1.486],[-1.203,.04,-2.054],[-.045,.04,-2.1],[.202,.11,-2.024],[.332,.73,-1.819]],56);let t=Rt(i,1.047,0,-1.79);for(let n of[-1,1]){let s=[0,.36,0],r=[n*.6,n===1?3.172:2.98,0],a=s.map((o,c)=>o+(r[c]-o)*.87);ui(t,be,.024,s,a),ui(t,be,.015,a,r),Be(t,$t,...a,.036),Be(t,n===1?cs:oe,...r,.064)}Lt(t,oe,0,0,0,.22,.43);let e=Rt(i,.495,0,-.95);e.rotation.y=-.263,Z(e,Se,0,.159,0,2.051,.308,1.554,.095),Z(e,ne("#254348"),0,.262,0,2.072,.174,1.566,.062),Z(e,$t,0,.149,.778,1.817,.087,.016,.008),Z(e,oe,.757,.15,.789,.126,.034,.022,.01);for(let n=0;n<4;n++)Le(e,n===0?uu:hu,-.793+n*.074,.15,.794,.015,.019);return we(i,.53,-1,3.25,2.16,.85),fe(i)}function ga(i,t=!1){let e=[],n=[],s=[];if(i.forEach(([l,u,h,f,d],g)=>{function x(m,p){let v=m/.862,y=p/.632;e.push(m,p+f,t?.667+.103*(1-v*v)*(1-y*y):d),n.push(.5+.5*v,.5+.5*y)}for(let m=0;m<4;m++){let p=m===0||m===3?1:-1,v=m<2?1:-1,y=p*(l/2-h),_=v*(u/2-h);for(let T=0;T<9;T++){let M=(m+T/9)*Math.PI/2;x(y+h*Math.cos(M),_+h*Math.sin(M))}for(let T=0;T<14;T++){let M=1-2*T/14;m%2?x(p*l/2,_*M):x(y*M,v*u/2)}}if(g)for(let m=0;m<92;m++){let p=(g-1)*92+m,v=(g-1)*92+(m+1)%92;s.push(p,v,p+92,p+92,v,v+92)}}),t){let l=e.length/3;e.push(0,i[0][3],.77),n.push(.5,.5);for(let u=0;u<92;u++)s.push(l-92+u,l-92+(u+1)%92,l)}let c=new Ke;return c.setAttribute("position",new me(e,3)),c.setAttribute("uv",new me(n,2)),c.setIndex(s),c.computeVertexNormals(),c}var vu=[".............",".#.........#.","..#.......#..","...##...##...",".....###....."],Hi={face:Array(4).fill("..##.....##..").concat(vu),wink:["..##.........","..##....###..","..##.......#.","..##.........",...vu],sleeping:[".............",".............","#...#...#...#",".###.....###.",".............",".............","....#...#....",".....###.....","............."],hearts:[".#.#.....#.#.","#####...#####","#####...#####",".###.....###.","..#.......#..",...vu],notes:["........###..","....#######..","....####.##..","....##...##..","....##...##..","....##..###..","...###.####..","..####..##...","...##........"],hi:[".#...#..###..",".#...#...#...",".#...#...#...",".#####...#...",".#...#...#...",".#...#...#...",".#...#..###.."],solo:[".....###.....","....#####....","....#####....",".....###.....",".............","....#####....","...#######...","..#########..","..#########.."],group:["..##.....##..","..##.....##..",".............",".####...####.","######.######",".............","..##.....##..","..##.....##..",".............",".####...####.","######.######"]};function Il(i){let s=new Uint8Array(433152),r=new Uint8Array(108288),a=i.length>9?18:20;i.forEach((h,f)=>{for(let d=0;d<h.length;d++){if(h[d]===".")continue;let g=384/2+(d-6.5)*a,x=282/2+(i.length/2-1-f)*a;for(let m=x;m<x+a;m++)r.fill(h[d]==="+"?2:1,m*384+g,m*384+g+a)}});let o=new Float32Array(108288),c=new Float32Array(108288);for(let h=0;h<108288;h++)o[h]=r[h]?1:0;function l(h,f,d,g,x){for(let p=0;p<x;p++){let v=p*(d===1?384:1),y=0;for(let _=-9;_<g;_++)_+9<g&&(y+=h[v+(_+9)*d]),_-9>0&&(y-=h[v+(_-9-1)*d]),_>=0&&(f[v+_*d]=y/19)}}for(let h=0;h<3;h++)l(o,c,1,384,282),l(c,o,384,282,384);for(let h=0;h<108288;h++){let f=h%384/384-.5,d=Math.floor(h/384)/282-.5,g=o[h],x=Math.max(0,1-2.8*(f*f+d*d)),m=Math.floor(h/384)%3===0?.96:1,p=r[h]!==0;s[4*h]=p?(r[h]===2?211:47)*m:5+g*8,s[4*h+1]=p?255*m:12+x*23+g*116,s[4*h+2]=p?204*m:27+x*21+g*94,s[4*h+3]=255}let u=new Gn(s,384,282);return u.colorSpace=Fe,u.minFilter=Fn,u.magFilter=cn,u.generateMipmaps=!0,u.needsUpdate=!0,u}function Cp(){let i=new Ae;i.name="Terminal";let t=(O,k=.48)=>new Tn({color:O,roughness:k}),e=us(14735039,.49,.016,.0011),n=us(16773590,.405,.015,68e-5),s=t(12299929),r=t(7368037),a=t(2632754),o=t(1119516),c=t(15950388,.32),l=t(16757577),u=t(16774885,.4),h=t(10726054,.46),f=c.clone(),d=c.clone(),g=u.clone(),x=u.clone(),m=h.clone(),p=new Tn({color:5893804,emissive:2552735,emissiveIntensity:1.3,roughness:.2}),v=Il(Hi.face),y=null,_=null,T=new Map,M=document.documentElement.lang.startsWith("zh"),C={value:v},R={value:0},S=new ln({color:398377,roughness:.245,metalness:.05,clearcoat:.68,clearcoatRoughness:.16,envMapIntensity:.34,emissive:16777215,emissiveMap:v,emissiveIntensity:1.6});S.onBeforeCompile=O=>{Object.assign(O.uniforms,{expressionMap:C,expressionAmount:R}),O.fragmentShader=`uniform sampler2D expressionMap;
uniform float expressionAmount;
`+O.fragmentShader.replace("#include <emissivemap_fragment>",`
        totalEmissiveRadiance *= mix(
          texture2D(emissiveMap, vEmissiveMapUv).rgb,
          texture2D(expressionMap, vEmissiveMapUv).rgb,
          expressionAmount
        );
      `)};let w=new Ae;w.name="Keyboard",w.position.z=1.25,i.add(w);let I=new Map;function N(O,k){I.has(O)||I.set(O,[]),I.get(O).push(k.index?k.toNonIndexed():k)}function D(O,k,nt,Mt,mt,vt,Zt,U=.01,xt=2){N(O,new as(mt,vt,Zt,xt,U).translate(k,nt,Mt))}function H(O){for(let[k,nt]of I){let Mt=nt.length===1?nt[0]:eo(nt),mt=new Re(Mt,k);mt.castShadow=mt.receiveShadow=!0,O.add(mt)}I.clear()}D(a,0,.025,-.015,1.76,.05,1.19,.025),D(s,0,.104,-.015,1.91,.145,1.3,.06,4),D(e,0,1.09,-.1975,2.094,1.88,1.155,.168,6),N(e,ga([[2.094,1.88,.168,1.09,.212],[2.094,1.88,.168,1.09,.355],[2.086,1.872,.164,1.09,.37],[2.06,1.846,.161,1.09,.378]])),N(r,ga([[2.06,1.846,.161,1.09,.378],[2.04,1.826,.16,1.09,.383],[2.04,1.826,.16,1.09,.392],[2.06,1.84,.17,1.09,.395]]));let B=1.216;N(n,ga([[2.06,1.84,.17,1.09,.395],[2.11,1.89,.18,1.09,.399],[2.14,1.91,.19,1.09,.416],[2.15,1.92,.19,1.09,.445],[2.15,1.92,.19,1.09,.671],[2.14,1.91,.19,1.09,.706],[2.11,1.88,.18,1.09,.736],[2.06,1.83,.16,1.09,.753],[2,1.77,.15,1.09,.758],[1.96,1.49,.183,B,.758],[1.922,1.452,.18,B,.753],[1.892,1.422,.174,B,.741],[1.796,1.326,.163,B,.678],[1.78,1.31,.16,B,.663]])),N(a,ga([[1.784,1.314,.16,B,.664],[1.759,1.289,.16,B,.676],[1.735,1.265,.16,B,.679],[1.705,1.236,.16,B,.67],[1.678,1.21,.16,B,.635]])),N(S,ga(Array.from({length:30},(O,k)=>{let nt=1-k/30;return[1.724*nt,1.264*nt,.156*nt,B,0]}),!0)),D(s,.382,.351,.757,1.067,.15,.025,.012),D(a,.382,.351,.764,1.034,.113,.015,.007),D(o,.317,.351,.772,.872,.094,.005,.002),D(c,.823,.351,.767,.102,.076,.016,.008),D(r,-.283,.351,.758,.084,.057,.018,.009),D(p,-.283,.351,.768,.057,.029,.012,.006);for(let O=0;O<7;O++){let k=-.875+.065*O;D(s,k,.351,.757,.039,.165,.018,.009),D(a,k,.356,.762,.021,.147,.012,.006)}for(let O=0;O<13;O++){let k=-.519+O*.055;for(let nt of[-1,1])D(s,nt*1.044,1.574,k,.014,.435,.035,.007,1),D(a,nt*1.048,1.577,k,.01,.412,.021,.005,1)}for(let O=0;O<26;O++){let k=(O-12.5)*.06;D(s,k,2.027,-.386,.038,.014,.347,.007,1),D(a,k,2.03,-.386,.023,.011,.328,.005,1)}D(s,0,1.65,-.776,1.18,.233,.013,.006),D(a,0,1.65,-.785,1.135,.198,.018,.009),D(e,0,1.705,-.819,1.159,.134,.107,.04);for(let O=0;O<2;O++)for(let k=0;k<13;k++){let nt=(k-6)*.061+(O?-.437:.437);D(r,nt,.698,-.78,.026,.269,.016,.007,1),D(a,nt,.696,-.784,.015,.251,.013,.006,1)}D(s,0,.399,-.781,1.61,.218,.02,.009),D(a,0,.398,-.794,1.558,.168,.019,.008);for(let O of[-.607,-.18,.496,.667])D(r,O,.393,-.813,.131,.09,.027,.01),D(o,O,.393,-.826,.11,.062,.014,.006);for(let O=0;O<6;O++)D(O===0?c:h,.047+O*.042,.395,-.808,.025,.06,.014,.005);for(let O of[-.847,.847])for(let k of[1.762,.414])N(r,new Es(.044,.044,.01,24).rotateX(Math.PI/2).translate(O,k,-.776)),N(h,new Es(.031,.031,.013,24).rotateX(Math.PI/2).translate(O,k,-.78)),D(o,O,k,-.786,.041,.008,.003,.001,1);H(i),D(a,0,.019,0,1.72,.038,.481,.018),D(e,0,.053,0,1.86,.066,.57,.031,3),D(n,0,.076,0,1.851,.055,.564,.025,3),D(r,0,.1,0,1.766,.015,.5,.007);let G=document.createElement("canvas");G.width=1536,G.height=512;let J=G.getContext("2d");J.fillStyle="white",J.fillRect(0,0,G.width,G.height),J.fillStyle="#363430",J.textAlign="center",J.textBaseline="middle";let W=[["esc",..."1234567890","del"],["tab",..."QWERTYUIOP","[ ]"],["caps",..."ASDFGHJKL","return"],["fn","alt","ctrl","","cmd","+","\u2013"]];[[[1,d],1,1,1,1,1,1,1,1,1,1,[2,h]],[[1.5,h],1,1,1,1,1,1,1,1,1,1,[1.5,h]],[[1.75,h],1,1,1,1,1,1,1,1,1,[2.25,f]],[[1.25,h],[1.25,h],1,6,1,[1.25,l],[1.25,h]]].forEach((O,k)=>{let nt=-.866;O.forEach((Mt,mt)=>{let[vt,Zt]=Array.isArray(Mt)?Mt:[Mt,u],U=vt*1.732/13,xt=(k-1.5)*.122,gt=nt+U/2,ct=new as(U-.011,.073,.112,2,.016),Q=ct.attributes.position,pt=W[k][mt];pt&&(J.font="bold "+(pt.length>1?35:46)+"px Arial",J.fillText(pt,128*mt+64,128*k+64));for(let ot=0;ot<Q.count;ot++){let Pt=Q.getY(ot)/.073+.5,It=Q.getZ(ot)/.056;Q.setXYZ(ot,Q.getX(ot)*(1-Pt*.014/U),Q.getY(ot)-.004*Pt*(1-It*It),Q.getZ(ot)*(1-Pt*.115))}for(let ot=0;ot<Q.count;ot++){let Pt=mt+.5+Q.getX(ot)/U,It=k+.5+Q.getZ(ot)/.122;ct.attributes.uv.setXY(ot,Pt/12,1-It/4)}ct.computeVertexNormals(),N(pt==="H"?g:pt==="I"?x:Zt===h?m:Zt,ct.translate(gt,.136,xt)),k===2&&(mt===4||mt===7)&&D(s,gt,.169,xt+.026,.043,.006,.01,.002,1),nt+=U})});let at=new mn(G);at.colorSpace=Fe,at.anisotropy=4;for(let O of[f,d,m,u,l,g,x])O.map=at;H(w);let ft=O=>w.children.find(k=>k.material===O),Ot=ft(g),Nt=ft(x),zt=ft(f),Ct=new ge().set(1,0,0,0,0,1,-.082,.082*.285,0,0,1,0,0,0,0,1);for(let{geometry:O,material:k}of w.children){if(k===a)continue;if(k!==e){O.applyMatrix4(Ct);continue}let nt=O.attributes.position;for(let Mt=0;Mt<nt.count;Mt++)nt.setY(Mt,nt.getY(Mt)+.082*(.285-nt.getZ(Mt))*(nt.getY(Mt)-.02)/.066);O.computeVertexNormals()}return{root:i,update(O,k=0,nt=!1,Mt=null,mt=!1,vt=null){let Zt=Mt?.key,U=Mt?.power??0,xt=Mt?.t??0,gt=ot=>Zt==="code"?-.033*U*(1-te.smoothstep(Math.abs(xt-ot),.026,.112)):0;Ot.position.y=gt(.22),Nt.position.y=gt(.4),zt.position.y=gt(.6);let ct=mt?nt?_??=Il(Hi.group):y??=Il(Hi.solo):v;S.emissiveMap=ct;let Q,pt=U;Zt==="code"?(Q=Hi.hi,pt*=te.smoothstep(xt,.352,.603)):Zt==="koi"?Q=Hi.hearts:Zt==="nap"?Q=Hi.sleeping:Zt==="about"?(Q=Hi.wink,pt*=te.smoothstep(xt,.15,.25)*(1-te.smoothstep(xt,.52,.68))):Zt==="photos"?Q=Hi.hearts:Zt==="light"?Q=Hi.sleeping:(Zt==="mic"||Zt==="music")&&(Q=Hi.notes),Q&&!T.has(Q)&&T.set(Q,Il(Q)),C.value=Q?T.get(Q):ct,R.value=Q?pt:0,vt?.amount>0&&(C.value=vt.number<0?Mp(M):vp(vt.number,M),R.value=vt.amount);let tt=.055*k;ct.repeat.set(1-tt,1-tt),ct.offset.set(tt*.5,tt*.5-.009*k*Math.sin(O*2.3)),S.emissiveIntensity=1.6+.32*k,p.emissiveIntensity=1.3+.4*k}}}var Yn=(i,t,e)=>Math.min(e,Math.max(t,i)),A_=["about","code","mic","jam","photos"],xa=Math.PI,E_=2*xa,mr=i=>i*i*(3-2*i);function NS(i,t){let e=new vl({canvas:i,alpha:!0,antialias:!0,powerPreference:"low-power"});e.setClearColor(16777215,0),e.toneMapping=Ic,e.toneMappingExposure=.962,e.shadowMap.enabled=!0,e.shadowMap.type=bi,e.setPixelRatio(1);let n=/SwiftShader|llvmpipe|Software/i.test(e.getContext().getParameter(e.getContext().getExtension("WEBGL_debug_renderer_info")?.UNMASKED_RENDERER_WEBGL||e.getContext().RENDERER));e.shadowMap.enabled=!n;let s=new qs,r=new er(-1,1,1,-1,.15,75),a=new Tl,o=new $r(e);Nd(a);let c=o.fromScene(a,.018);s.environment=c.texture,s.environmentIntensity=.45,s.environmentRotation.y=1.25,a.dispose(),o.dispose();let l=new nr(16772566,2.38);l.position.set(-4.6,8.4,4.2),l.castShadow=!0,Object.assign(l.shadow.camera,{left:-4.5,right:4.5,top:4.8,bottom:-4.5,near:1,far:22}),l.shadow.mapSize.set(n?512:1024,n?512:1024),l.shadow.bias=-13e-5,l.shadow.normalBias=.011,l.shadow.intensity=.94,l.shadow.radius=6,l.shadow.blurSamples=9,s.add(l);let u=new nr(10800639,.45);u.position.set(6,4,2),s.add(u);let h=new nr(16773080,2.18);h.position.set(1.9,4.5,-4.9),s.add(h);let f=new tr(16754007,1.26,4.15,1.73),d=Rt(s),g=Rt(d),x=zd();g.add(x);let m=[];function p(et,St,Jt,Ie,le,Ee,de=1,tn=1,xn=1,Xi=0){let De=Rt(g,Jt,Ie,le),gi=St.root||St;De.rotation.y=Ee,De.scale.setScalar(de),De.add(gi);let Qe={key:et,wrap:De,model:St,angle:Ee,scale:de,origin:De.position.clone(),cy:tn,size:xn,depth:Xi,hover:0};return m.push(Qe),Qe}let v=p("about",jd(),-.871,0,.969,.29,1.145,1.05,2.72),y=p("code",Cp(),.495,.348,-.95,-.263,1,.915,3.29,.47),_=bn(y.model.root,0,1.154,-.777,.925,.397,[["APACHE   /   OPENDAL",.074,.29,.22,"#ffe9bd"],["CREDITS",.094,.674,.193,"#ffe9bd"],["#9439",.917,.69,.143,"#f97d4e","right"]],"#25333b");_.rotation.y=xa;let T=y.model.root.getObjectByName("Keyboard");T.position.set(.115,-.348,1.328),T.rotation.y=.062;let M=p("mic",Ap(),-2.2,0,-.17,.435,.875,.917,2.34),C=sp(),R=p("jam",C.root,1.936,.006,.226,-.235,.858,.495,1.78),S=p("photos",Tp(),.989,0,1.69,-.285,1,.46,1.97,.135),w=p("light",kd(),-1.218,0,-1.442,.08,1,1.53,3.45),I=p("plant",Vd(),1.858,0,-1.365,.09,.96,.8,1.98);p("",Ep(),0,0,0,0);let N=[R,M,S].map(et=>[et,et.model.children.filter(St=>St.material?.isMeshBasicMaterial&&St.material.transparent)]),D=tp(),H=ep(g),B=new L,G=ip(C,y,et=>{Fi=et,t.readDisk(et)}),J="",W=!1,it=0,at=0,ft=0,Ot="",Nt=[...A_,"plant","archive"],zt=null,Ct=!1,O=0,k=0,nt=!1,Mt=new L(0,1,0),mt=new L,vt=0,Zt=0,U=0,xt=0,gt=0,ct=0,Q=!1,pt=0,tt=new ai(new L(0,1,0),-.14),ot=new L,Pt=Math.round(E_/Ns),It=()=>zt??=Kd(d,t.cn);function A(et,St=!1){let Jt=Fs(et),Ie=Fs(Jt-xt+Pt/2)-Pt/2;xt+=Ie,(St||K)&&(U=xt,ct=gt=0),Ie!==0&&(gt=0),Gt()}function b(et,St=!1){let Jt=i.getBoundingClientRect();if(yt.set((et.clientX-Jt.left)*2/Jt.width-1,1-(et.clientY-Jt.top)*2/Jt.height),Y.setFromCamera(yt,r),!Y.ray.intersectPlane(tt,ot))return null;let Ie=Math.hypot(ot.x,ot.z);return St?Ie<.7?null:Math.atan2(ot.x,ot.z):Ie<1.8||Ie>3.04?null:Math.round(U+Math.atan2(ot.x,ot.z)/Ns)}Vi(g,f,-.39,2.29,-.59);let V=Rt(g);we(V,-.881,.91,2.11,1.89,.52),we(V,-.853,1.01,1.42,1.04,.64);for(let et of[-1,1])we(V,-.861+.245*et,1.06,.815,1,.8,.011);we(V,.09,.46,3.07,1.21,.72),we(V,.09,.44,2.53,.713,.36),we(V,1.045,1.582,2.45,1.4,.28);let P=fp(v,S,V),X=up(i,P),z=Rt(d);we(z,.23,-.12,7.12,6.14,.27,-.755),we(z,.11,.02,6.7,5.98,.33,-.697),we(z,.05,.01,6.03,5.69,.24,-.65);let ut=Ud();d.add(ut);let Y=new jo,yt=new kt,Tt=new L(.74,.36,.213),st=new ai(new L(0,1,0),-.354);function _t(){return!Ct||Q||O<.99||!Y.ray.intersectPlane(st,ot)?!1:Math.hypot(ot.x-.74,ot.z-.213)<.68}let Vt=[[M,1.45,.384],[M,1.01,.308],[M,.654,.282],[M,.268,.27],[I,.94,.444],[I,1.24,.415]],Ut=new Map;for(let et of m)et.wrap.traverse(St=>{St.isMesh&&!St.material.transparent&&Ut.set(St,et.key)});function bt(et){if(et.pointerType!=="touch"&&J&&J===Ot&&Math.hypot(et.clientX-at,et.clientY-ft)<(lt==="jam"?3:8))return J;let St=i.getBoundingClientRect();yt.set((et.clientX-St.left)*2/St.width-1,1-(et.clientY-St.top)*2/St.height),Y.setFromCamera(yt,r);let Jt=Y.intersectObjects(g.children,!0).filter(({object:Ee})=>{if(Ee.material?.transparent)return!1;for(let de=Ee;de&&de!==g;de=de.parent)if(!de.visible)return!1;return!0}),Ie=Jt[0],le=Ut.get(Ie?.object);if(P.active){if(P.overCradle(Y.ray,g))return"photos";if((le==="about"||le==="photos")&&Jt.find(({object:de})=>Ut.get(de)==="code")&&(lt==="code"||le==="about"&&lt!=="about"))return"code"}if(le)return le;for(let[Ee,de,tn]of Vt)if(ot.set(0,de,0).applyMatrix4(Ee.wrap.matrixWorld),Y.ray.distanceSqToPoint(ot)<tn*tn)return Ee.key;return Ie?.object.parent===x?"archive":""}let wt=0,F=0,At=0,Et=1,K=t.still(),lt="",dt=0,Ht=0,Xt=!0,_e=1.54,Ft=null,Te=0,ee=!1,rn=!1,En=-.097,gn=En,Cn=0,Wi=.425,he=.425,ce=0,Ue=0,Ze=0,Ye=0,Bt=null,Fi=-1,Rn=0,pi=!1,ti=t.still()?0:1.65,mi=!0,E=!0,q=null,rt=0,ht=0,j=0,Dt=0;function Yt(){if(wt=i.clientWidth,F=i.clientHeight,wt===0||F===0)return;let et=e.capabilities.maxTextureSize;Et=Math.min(Math.max(window.devicePixelRatio||1,n?1:1.35),2,Math.sqrt(206e4/(wt*F)),et/wt,et/F),At=Math.max(5.94,6.43*F/wt),Xt=!0,Ce()}new ResizeObserver(Yt).observe(i);let Gt=()=>{Xt=!0,Ce()},Wt=xp(d,Gt,t.showPhoto),Kt=_p(d,t.prompts,t.answerQuestion),re=ap(d),ie=op(d,g,{photos:S,mic:M,jam:R},i.parentElement.querySelector(".neighbors")),pe=pp(i,v,r,g,D,Ce);pe.pause(K);function Ce(){!Ht&&!document.hidden&&(Ht=requestAnimationFrame(Pe))}function Oe(){clearTimeout(it),!(!D.live&&!W)&&(W=!1,D.clear(),Gt())}function qe(et){if(!(Ct||ee)){if(et==="light"){t.light();return}if(Nt.includes(et)){if(et==="plant"){K?W=!W:D.play(et),t.describe(!K||W?"plant":"leaf"),Gt();return}t.enter(et)}}}function He(et,St=!1,Jt=0,Ie=0,le=!1,Ee=-1,de=null){let tn=X.crossing;de&&tn?.release<1&&(de.subject=tn.from);let xn=de?.subject&&et&&!K&&!St?hp(de.subject,et,{cam:r,deck:g,props:m,hero:v,album:Wt,qa:Kt,partner:re,keyboard:T,previous:tn}):null,Xi=de&&!et,De=et||de?.subject,gi=Xi&&(De===Ft?.key||tn?.from===De),Qe=xn&&xn.from!==et?xn.from:gi?De:"";de&&!K&&!St?(Xi&&De!=="archive"&&Ft?.key!==De&&(Ft=m.find(xi=>xi.key===De),rt=Dt=0),X.begin(De,!!et,de,xn),Yt()):X.clear(),Oe(),re.reset(),ie.reset(),pe.wake(),t.friend(!1),Rn=0,Fi=Ie,Qe!=="jam"&&G.reset(Ie),Qe!=="code"&&(pi=et==="code"&&le),Qe!=="photos"&&Wt.reset(et==="photos"&&Jt>0?Jt:-1),Qe!=="mic"&&Kt.reset(et==="mic"?Ee:-1),Ct=et==="archive",Q=!1,Ct&&(It(),A(t.index(),St||O===0),gt=ct=0),(!et||de&&!xn&&et==="photos")&&(gn+=Math.atan2(Math.sin(-.097-gn),Math.cos(-.097-gn)),he=.425),(St||K)&&(O=+Ct);let jt=et&&m.find(xi=>xi.key===et);jt?!de&&Ft&&Ft!==jt&&Te>.03&&!K&&!St?(q=jt,ee=!1):(q=null,Ft!==jt&&(Ft=jt,Te=0,rt=0,ht=0,Dt=0,j=0),ee=!0):(ee=!1,q=null,ht=0,j=0),Cn=0,xn&&(Te=+ee,O=+Ct,rt=ht=j=Dt=pt=0),(St||K)&&(Te=ee?1:0,rn=!0),t.dockHint(!1),se(""),Gt()}function se(et){if(et===J)return;J=et;let St=et;lt=St,!K&&!ee&&!Ct&&(St&&(ti=0),D.preview(St)),t.highlight(St),i.style.cursor=St?"pointer":"grab",Gt()}function je(et){let St=et.clone().project(r);return[(St.x+1)*wt/2,(1-St.y)*F/2]}function Pe(et){if(Ht=0,!wt||!F||document.hidden)return;let St=X.live||Kt.busy||Wt.busy||G.busy||P.active||pe.moving||D.live||Bt||Ct&&(zt?.busy(t.reverse())||vt>.009)||O%1||pt%1||k>.015||Math.abs(xt-U)>.003||Math.abs(En-gn)>.002||Math.abs(ht-rt)>.002||ti>.05||Te!==+ee;if(!K&&!Xt&&!rn&&et-dt<(n?70:St?14:26)){Ce();return}let Jt=Math.min(n?.27:.098,Math.max(.001,(et-dt)*.001));if(dt=et,!Xt&&K&&!rn)return;Xt=!1,K||(_e+=Jt);let Ie=X.advance(et,K||rn),le=Ie?.between,Ee=le?null:Ie,de=Ee?.taking,tn=Ee&&Ee.key!=="archive",xn=!Ee&&!ee&&!q&&!Te&&!Ct&&!O;pe.idle(et,xn&&!Bt&&!rn&&Math.abs(Cn)<.005);let Xi=W?{key:"plant",t:1.62,power:1,alt:0}:D.sample(et);!de&&(Te===1||O===1)&&P.reset();let De=P.walk(et,Jt,Xi,xn,K||rn),gi=de?du(P.lift,P.grip):De?fu(De):P.grip&&xn?du(P.lift,P.grip):null;de&&(gi.wink=Ee.returning?0:Ee.shutter),P.shadows();let Qe=(ae,on,Qt)=>K||rn?on:te.damp(ae,on,Qt,Jt);!Bt&&!ee&&!Ct&&Math.abs(Cn)>.003?(gn+=Cn*Jt,Cn*=Math.exp(-Jt*5.6)):Cn=0,En=Qe(En,gn,Bt?34:9),Wi=Qe(Wi,he,Bt?26:7),Ze=Qe(Ze,K?0:ce,5.5),Ye=Qe(Ye,K?0:Ue,5.5),rt=Qe(rt,ht,Bt?31:8),Dt=Qe(Dt,j,Bt?26:7),q&&(Te<.02||K)&&(Ft=q,q=null,ee=!0,rt=0,ht=0,Dt=0,j=0),Te=Ee&&Ee.key!=="archive"?Ee.stage:Yn(Te+(ee?1:-1)*(K?1:Jt*(q?2.75:1.76)),0,1);let jt=mr(Te);O=Ee?.key==="archive"?Ee.stage:K||rn?+Ct:Yn(O+(Ct?1:-1)*Jt*1.68,0,1);let xi=mr(O);Ct&&Bt&&!Bt.inspect||(U=Qe(U,xt,11)),ct=Qe(ct,gt,Bt?25:7.7),pt=K||rn?+Q:Yn(pt+(Q?1:-1)*Jt*2.08,0,1);let ei=mr(pt)*xi;k=Qe(k,0,2.72);let ni=zt?.update(U,xt,le?.dial??xi,K||rn,Jt,Ze,ct,ei,t.reverse()),ho=jt>0&&Ft;g.rotation.y=En+Ze*.055;let un=ho?fi[Ft.key]:null,yi=un?1.077-un.eye:0,Mu=ho?Ft.key:"",ya=un?$(Math.abs(Math.sin(rt/2))+.82*Math.abs(Dt),0,.544)*jt:0,Yi=un===fi.jam,Pl=ee&&Te===1&&(!le||le.t>=.98);G.tick(Jt,Yi&&Pl,K);let fs=un===fi.photos;Wt.tick(Jt,fs&&Pl,K);let qi=un===fi.mic;Kt.tick(Jt,qi&&Pl,K);let Dl=qi?Kt.x:fs?Wt.x:Yi?G.x:un?ya*(Ft===y?-.28:-.16):0,bu=qi?Kt.z:fs?Wt.z:Yi?G.z:0;for(let[ae,on]of N)for(let Qt of on)Qt.visible=(ae!==Ft||jt<.34)&&(ae!==S||P.lift<.013);let Rp=un?te.lerp(Wi,qi?.479:fs?.505:Yi?.518:.319,jt):Wi,gr=te.lerp(Rp+Ye*.026,.568+Ye*.027-.235*ei,xi)-(de&&!Ee.returning?.162*Ee.weight:0);d.position.y=K?0:Math.sin(_e*.87)*.022*(1-jt)*(1-xi),z.position.y=-d.position.y+jt*.65,z.scale.set(1-.69*jt,1,1-.7*jt),z.visible=jt<.99||Ft===v,z.children.forEach((ae,on)=>ae.material.opacity=[.27,.33,.24][on]*(1-jt*(Ft===v?.79:1))),ut.material.opacity=(1-jt)*(1-ei)*(E?.73:1.2),ut.visible=ut.material.opacity>.01,ei>0&&(z.visible=!1);let _a=te.lerp(1.077,.816+ei*.476,xi),Os=Ie?.ratio||F/wt,Ll=Ee?Math.max(5.94,6.43*Os):At,_i=Math.max(Ll,5.94+Math.max(0,gr-.43)*2.06);un?_i=te.lerp(Ll,Math.max(un.height,un.width*Os)*(1+.045*ya),jt):ho&&(_i=te.lerp(Ll,Math.max(Ft.size*1.071,Ft.size*Os*1.55),jt)),_i=te.lerp(_i,Math.max(5.87,6.41*Os),xi),_i=te.lerp(_i,Math.max(3.39,3.87*Os),ei);let ii=tn?0:mr(Yn((Te-.075)*1.59,0,1)),xr=tn?$(Ee.approach,.012,.826):0,ds=tn?$(jt,.12,.89):0;x.position.y=-5.9*ii-4*ei,ni&&(zt.root.scale.setScalar(le?Math.max(.001,le.wheel):1),le?zt.root.position.y=0:zt.root.position.y-=5.9*ii);let ps=mr(Yn(O*1.75,0,1));if(V.position.y=x.position.y-ps,x.visible=ii<1,V.visible=x.visible&&ps<1,ut.position.y=-.68-5.9*ii-4*ei,z.position.y-=5.9*ii*(1-mr(Yn((ii-.8)*5,0,1))),ii>.56&&ii<1&&(z.visible=!1),x.position.x=x.position.z=0,x.scale.setScalar(1),ut.position.x=ut.position.z=z.position.x=z.position.z=0,ut.scale.setScalar(1),tn){let ae=Ee.approach,on=yi*jt,Qt=(1-(de?.53:Ft===M?.135:.216)*ae)*(1-ds),yn=(1-ds)*(1-(de?.69:.44)*ae);x.scale.set(Qt,yn,Qt);let ms=de?.39:Ft===M?-.31:Ft===v?-.56:0;x.position.set(ms*ae*(1-ds),on-ds*.114,de?.38*ae*(1-ds):0),x.visible=Qt>.004,V.visible=xr<.12,z.scale.set(Qt,yn,Qt),z.position.copy(x.position).applyAxisAngle(Mt,g.rotation.y),ut.scale.setScalar(Qt),ut.position.copy(z.position),ut.position.y-=.67*yn,ut.material.opacity*=1-ds,Ft===v&&(z.scale.lerp(mt.set(.31,1,.3),ds),z.position.y+=.65*ds)}if(le){let ae=le.wheel;x.visible=ae>.001,x.scale.setScalar(Math.max(.001,ae)),x.position.y=0,V.visible=!1,z.visible=ae>.001||Ft===v,z.scale.setScalar(ae||.31),ut.visible=ae>.001,ut.position.y=-.68,ut.material.opacity=ae*(E?.73:1.2),ut.scale.setScalar(Math.max(.001,ae))}let Ip=4.8*ii,Pp=t.small();for(let ae of m){let{key:on,wrap:Qt,scale:yn,angle:ms,origin:Hp}=ae;if(ae.hover=Qe(ae.hover,on&&on===lt?1:0,8),Qt.position.copy(Hp),Qt.scale.setScalar(yn),Qt.rotation.set(0,ms,0,"YXZ"),P.place(ae,de?1:1-Math.max(jt,xi)),de&&ae===S){let si=$(jt,.035,.693);Qt.position.y-=.291*Ee.weight*P.lift,Qt.rotation.x*=1-si,Qt.rotation.z*=1-si}let uo=ae===Ft&&ho;if(Qt.visible=(uo||ii<1)&&ps<1,Qt.scale.multiplyScalar(1-ps*.995),Qt.position.y*=1-ps,ae===v&&ni&&(Ct||!le)){let si=le?1:ni.walk,fo=.18-g.rotation.y;mt.set(-.922-3.85*ei,.293-.512*ei,-.295-.42*ei),mt.applyAxisAngle(Mt,-g.rotation.y),Qt.position.lerp(mt,si);let yr=fo-Qt.rotation.y;Qt.rotation.y+=Math.atan2(Math.sin(yr),Math.cos(yr))*si,Qt.scale.setScalar(te.lerp(yn,1.412,si)),Qt.visible=ei<.996,!uo&&!un&&(Qt.position.y-=5.9*ii)}if(ae===v&&un){let[si,fo,yr,va]=un.actor,Ma=va+(qi?Kt.yaw:Yi?G.yaw:fs?Wt.yaw:0)-g.rotation.y-Qt.rotation.y;if(Qt.rotation.y+=Math.atan2(Math.sin(Ma),Math.cos(Ma))*jt,mt.set(si+Dl,yi,fo+bu).applyAxisAngle(Mt,-g.rotation.y),Qt.position.lerp(mt,jt),Qt.position.y+=(tn?.037:.224)*Math.sin(jt*xa),de){let ba=Math.sin(Math.PI*$(jt,0,.93)),Sa=$(jt,0,.58),Fl=mt.set(.525*ba,0,-1.5*(Sa-jt)).applyAxisAngle(Mt,-g.rotation.y);Qt.position.add(Fl),Qt.rotation.y+=.72*ba}Qt.scale.setScalar(te.lerp(Qt.scale.x,yr,jt)),Qt.visible=!0}else if(ae===y&&un===fi.jam){let si=-.197-g.rotation.y-ms;Qt.rotation.y+=Math.atan2(Math.sin(si),Math.cos(si))*jt,mt.set(1.061,yi+.697,-1.128).applyAxisAngle(Mt,-g.rotation.y),Qt.position.lerp(mt,jt),Qt.scale.setScalar(te.lerp(yn,.919,jt)),Qt.visible=!0}else tn&&!uo?ae!==v&&ae!==Ft&&(Qt.position.y=Qt.position.y*(1-xr)+yi*jt,Qt.position.x*=1-.5*xr,Qt.position.z*=1-.5*xr,Qt.scale.multiplyScalar(Math.max(1e-4,1-xr)),Qt.visible=xr<.994):!uo&&!(ae===v&&ni)&&(Qt.position.y-=Ip,Qt.position.x*=1+ii*.7,Qt.scale.multiplyScalar(1-ii*.48));if(uo){if(ni&&!le&&ae!==v){let wa=mt.set(1.048,.476,.247).applyAxisAngle(Mt,-g.rotation.y);Qt.position.lerp(wa,ps),Qt.scale.setScalar(yn*(1-ps+.996*ps*mr(Yn((jt-.02)*2.67,0,1))))}if(un){let wa=un.yaw-g.rotation.y-Qt.rotation.y,Iu=Qt.rotation.y+Math.atan2(Math.sin(wa),Math.cos(wa))*jt;Qt.rotation.y=Iu+(rt+Ze*(Yi?.012:.055))*jt;let Pu=0;Qt.rotation.x+=(Pu+Dt)*jt;let[Wp,Bl,Xp]=un.object,Ta=un.scale*(1-(Yi?0:ae===y?.12:.056)*ya),Du=new L(0,ae.cy*Ta,(ae===y?.296:ae.depth)*Ta),Yp=Du.clone().applyEuler(new _n(Pu,Iu,0,"YXZ")),po=mt.set(Wp-(Yi||fs||qi?0:.4*Dl),yi+Bl,Xp).applyAxisAngle(Mt,-g.rotation.y);po.add(Yp).sub(Du.applyEuler(Qt.rotation));let qp=ae===y?Dt>0?1.49:.78:ae===M?.34:Dt>0?.54:.241;ae!==R?po.y=yi+Bl+Ta*qp*Math.abs(Math.sin(Dt)):po.y=yi+Bl+.774*Math.abs(Math.sin(Dt));let Ol=de?$(jt,.035,.693):jt;de&&(po.y-=yi*(1-jt)),Qt.position.lerp(po,Ol),Qt.position.y+=Math.sin(Ol*xa)*(tn?.055:.23),Qt.scale.setScalar(te.lerp(Qt.scale.x,Ta,Ol)),jt>.438&&(Qt.visible=!0);continue}let si=Pp?-.05:.034,fo=Math.sin(jt*xa)*.24,yr=-.092,va=new L(0,ae.cy*yn,ae.depth*yn),Ma=.112+Dt,ba=g.rotation.y+ms,Sa=yr-ba,Fl=Math.atan2(Math.sin(Sa),Math.cos(Sa));Qt.rotation.y=ms+Fl*jt+(rt+Ze*.08)*jt,Qt.rotation.x=Ma*jt;let Ru=new L(0,1.077+fo+si,0);va.applyEuler(Qt.rotation),Ru.sub(va),Qt.position.lerp(Ru,jt)}}let Ul=Ft===y||Ft===R?jt:0;if(T.scale.setScalar(1),T.visible=Ft!==R||jt<.445,T.position.y=-.348*(1-Ul)-(Ft===R?jt:0),T.position.x=.115-Ul*.042+.211*(Ft===R?jt:0),T.position.z=1.328-Ul*.148,De?.key==="code"){let{t:ae}=De,on=.1+.233*$(ae,.23,.39)+.383*$(ae,.41,.59),Qt=.061-.122*$(ae,.23,.39)+.122*$(ae,.41,.59),yn=Math.min(1,Math.min(...[.22,.4,.6].map(ms=>Math.abs(ms-ae)))/.09);gi.grip=$(ae,0,.206)*$(ae,.84,.616)*De.fade,gi.rightTarget=T.localToWorld(B.set(on,.256+.228*yn,Qt))}ie.arrange(Mu,jt,yi,le,K||rn,Jt),le?.move(),re.present(un,jt,yi,Dl,bu,tn,le);let Dp=le&&(le.from==="jam"||le.to==="jam")?le.caseOpen:Ft===R?jt:0,Lp=G.place(Dp,Fi,K||rn,Jt,xn&&De?.key==="jam"?De:null,gi);Rn=qi?Kt.level:0;let Su=De?.key==="photos"?$(De.t,.837,1.04)*$(De.t,1.377,1.052)*De.fade:0,Nl=De?.key==="mic"?De.power:0;S.model.userData.act?.(de?Ee.shutter:Su),S.model.userData.print?.(De?.key==="photos"?{...De,t:De.t-1.535}:null),M.model.userData.act?.(Rn+Nl),S.model.rotation.z=-Su*.055,M.model.rotation.z=-Nl*.119,M.model.rotation.y=Nl*.395+.227*Rn,(xn||de)&&P.grip&&P.grasp(gi,1-$(jt,.445,.693)),le?_i=le.frame(r,_a,_i,gr,Os):Ee?_i=X.frame(Ee,r,Ee.key==="archive"?v:Ft,_a,_i,gr):(r.position.set(0,_a+14*Math.sin(gr),14*Math.cos(gr)),r.lookAt(0,_a,0)),r.left=-_i/Os*.5,r.right=-r.left,r.top=_i*.5,r.bottom=-r.top,r.updateProjectionMatrix(),ie.links(r,wt,F,Mu,ee&&Te===1&&(!le||le.t>=.97));let Up=lt==="mic"||lt==="light"?-1:["photos","jam","code","plant"].includes(lt)?1:0;Zt=Qe(Zt,K||ee||Ct||De?0:Up,8),vt=Qe(vt,0,3.4),ni&&(ni.hello=Math.min(1,vt));let Np=!!ni&&ni.carry>.19?vt<.5:nt,wu=!K&&!ee&&!Ct&&!ni,Fp=wu?.95*Zt:0,Bp=wu?1.45*w.hover-.89*S.hover-.66*R.hover:0,Zi=un?re.pose(Ft.key,jt,et,Ze,Ye,ya):null;Yi&&G.pose(Zi);let Tu=le?.pages("photos");if(Wt.place(Tu?1:fs?jt:0,le?.y??yi,K||rn,Jt,_e,tn,Tu),fs&&(Wt.pose(Zi,jt),de&&jt<.795)){let ae=$(jt,.1,.795),on=Zi.action;for(let yn of["pitch","yaw","roll","eyesX","eyesY","lean","height","turn","power","wink"])on[yn]=te.lerp(gi[yn]||0,on[yn]||0,ae);for(let yn of["prop","grip","leftTarget","rightTarget"])on[yn]=gi[yn];let Qt=Math.sin(Math.PI*$(jt,.068,.795));on.pitch+=.29*Qt,on.yaw+=.137*Qt,on.eyesX+=.64*Qt,on.eyesY-=.83*Qt,on.height-=.092*Qt,Zi.staging=Math.max(Zi.staging,on.power)}let Au=le?.pages("mic");Kt.place(Au?1:qi?jt:0,le?.y??yi,K||rn,Jt,_e,tn,Au),qi&&Kt.pose(Zi,jt),le||ie.attend(Zi);let Op=pe.follow(et,Jt,gr,!Bt&&!q&&!ei,xn),zp=le?.pose(Zi,et,Ze,Ye,ni);v.model.update(_e,Ze*1.16+Fp,Ye+Bp,.05+Math.min(1,v.hover*.3+ti+(ee&&Ft===v?.34:0))*.95,Np,K||rn,zp||Zi||ni||{point:P.active?0:Zt,action:gi,gait:P.gait},Op),ni&&zt.present(v.model.palm),H(De,v.model.palm),pe.present(De);let kp=Ft===y&&jt>.5&&(!le||le.from!=="jam"||le.t>.5);y.model.update(_e,y.hover,pi,De,kp||le?.from==="code"&&le.t<.5,Lp),ti=Qe(ti,0,2.2);let Vp=lt==="light";f.intensity=Qe(f.intensity,(E?Vp?3.8:1.75:10.5)*(1-.94*xi)*(1-.86*jt),5),s.environmentIntensity=Qe(s.environmentIntensity,E?.29:.135,4),l.intensity=Qe(l.intensity,E?2.91:.528,4),h.intensity=Qe(h.intensity,E?2.13:1.53,4),u.intensity=Qe(u.intensity,E?.506:.38,4);let Eu=Math.round(wt*Et),Cu=Math.round(F*Et);(i.width!==Eu||i.height!==Cu)&&e.setSize(Eu,Cu,!1),e.render(s,r),mi&&(mi=!1,t.ready()),lt&&!ho&&(!Bt||Bt.preview)&&!Ct&&t.label(lt),rn=!1;let Gp=Ct&&!St&&!Xt&&!rn&&Math.abs(Ze-ce)<.001&&Math.abs(Ye-Ue)<.001&&Math.abs(ct-gt)<.002&&Math.abs(s.environmentIntensity-(E?.29:.135))<.001;!K&&(!Gp||X.live)&&Ce()}function fn(et){G.hover(t.diskHint(et)??-1),Gt()}function Bi(et){let St=i.getBoundingClientRect();ce=Yn(((et.clientX-St.x)/St.width-.5)*2,-1,1),Ue=Yn(.5-(et.clientY-St.y)/St.height,-.5,.5)*-2,Ct&&!K&&Ce()}i.addEventListener("pointerdown",et=>{if(!(!et.isPrimary||et.button!==0||!ee&&Te>.02)){if(i.setPointerCapture(et.pointerId),Bt={id:et.pointerId,start:et.clientX,y:et.clientY,lastX:et.clientX,last:performance.now(),angle:ee?ht:gn,rise:ee?j:he,slid:!1,key:ee||Ct?"":bt(et)},!K&&et.pointerType==="touch"&&Bt.key){let St=Bt,Jt=Bt.key;it=setTimeout(()=>{Bt!==St||Bt.slid||ee||Ct||K||(Bt.preview=!0,se(Jt),Jt!=="light"&&t.describe(Jt))},335)}if(ee&&Ft!==v&&(Bt.pilot=In(et),Ft===M&&(Bt.card=Te>.77?Kt.pick(Y.ray,et.pointerType==="touch"):-1,Bt.card>=0?Bt.pilot=!1:Bt.mic=Te>.77&&Y.intersectObject(M.wrap,!0).some(St=>!St.object.material.transparent)),Ft===S&&(Bt.print=Te>.77?Wt.pick(Y.ray,et.pointerType==="touch"):-1,Bt.print>=0?Bt.pilot=!1:Bt.camera=Te>.77&&Y.intersectObject(S.wrap,!0).some(St=>!St.object.material.transparent)),Ft===R))if(Bt.slot=Te>.77?G.pick(Y.ray):-1,Bt.slot>=0){if(Bt.pilot=!1,et.pointerType==="touch"){let St=Bt;it=setTimeout(()=>{Bt!==St||Bt.slid||!ee||Ft!==R||(Bt.tryDisk=!0,t.friend(!1),fn(Bt.slot))},335)}}else Bt.computer=Te>.77&&Y.intersectObject(y.wrap,!0).some(St=>!St.object.material.transparent);if(Ct){Bi(et);let St=b(et);Bt.notch=Q?null:St;let Jt=zt.touches(Y);Bt.play=Jt,Bt.pilot=!Q&&!Jt&&Y.intersectObject(v.wrap,!0).length>0,Bt.home=!Bt.pilot&&!Jt&&_t(),Bt.inspect=Q||Jt||!Bt.pilot&&Bt.notch==null&&Math.abs(ce)<.64&&Math.abs(Ue)<.62,(Jt||Bt.pilot)&&(Bt.notch=null),Bt.theta=Bt.notch==null?null:b(et,!0),Bt.angle=Bt.inspect?gt:U}Cn=0,i.style.cursor="grabbing",t.highlight("")}}),i.addEventListener("pointermove",et=>{if(et.isPrimary){if(Bi(et),Bt?.id===et.pointerId){let St=et.clientX-Bt.start,Jt=et.clientY-Bt.y;if(Bt.tryDisk){In(et),fn(G.pick(Y.ray));return}if(!Bt.slid&&Math.hypot(St,Jt)<5)return;let Ie=performance.now(),le=5.55/Math.min(wt,F*1.33);Bt.slid||(Oe(),t.friend(!1),Kt.hover(-1),t.questionHint(-1),Wt.hover(-1),t.photoHint(-1),G.hover(-1),t.diskHint(-1)),Bt.slid=!0,lt=J="";let Ee=St*le+Bt.angle;if(Ct)if(Bt.inspect)gt=Ee;else{let de=5.95/Math.min(wt,F*1.35),tn=b(et,!0);if(Bt.notch!=null){if(tn!=null&&Bt.theta!=null){let Xi=tn-Bt.theta;U-=Math.atan2(Math.sin(Xi),Math.cos(Xi))/Ns}Bt.theta=tn}else U=Bt.angle-(Math.abs(St)>Math.abs(Jt)?St:Jt)*de;let xn=Math.round(U);xn!==xt&&(xt=xn,gt=0,t.tick(Fs(xn)))}else if(ee){let de=Ft===v?.94:Ft===y?.375:.588;ht=Ft===R?Yn(Ee,-.232,.232):Ee,j=Ft===R?Yn(Bt.rise+Jt*le*.56,-.17,.22):Yn(Bt.rise+Jt*le*.56,-de,de)}else gn=Ee,he=Yn(Bt.rise+Jt*le*.46,.155,.92),Cn=Yn((et.clientX-Bt.lastX)*le*1e3/Math.max(12,Ie-Bt.last),-4.3,4.3);Bt.lastX=et.clientX,Bt.last=Ie,Xt=!0,Ce()}else if(Ct){let St=b(et)!=null,Jt=zt.touches(Y);i.style.cursor=Jt||Q||St||Math.abs(ce)<.55?"pointer":"grab",t.dockHint(!St&&_t()&&et.pointerType!=="touch",...je(Tt))}else if(ee&&Ft!==v&&et.pointerType!=="touch"){let St=In(et);if(Ft===M){let Jt=Te>.77?Kt.pick(Y.ray):-1;Kt.hover(Jt),t.friend(Jt<0&&St),t.questionHint(Jt),i.style.cursor=Jt>=0||St||Y.intersectObject(M.wrap,!0).some(Ie=>!Ie.object.material.transparent)?"pointer":"grab",Gt();return}if(Ft===S){let Jt=Te>.77?Wt.pick(Y.ray):-1;Wt.hover(Jt),t.friend(Jt<0&&St),t.photoHint(Jt),i.style.cursor=Jt>=0&&Jt===Wt.shown?"zoom-in":Jt>=0||St||Y.intersectObject(S.wrap,!0).some(Ie=>!Ie.object.material.transparent)?"pointer":"grab",Gt();return}if(Ft===R){let Jt=Te>.77?G.pick(Y.ray):-1;t.friend(Jt<0&&St),fn(Jt)}else t.friend(St);i.style.cursor="pointer"}else if(!ee&&Te<.03&&et.pointerType!=="touch"){let St=bt(et);St!==J&&(Ot=St,at=et.clientX,ft=et.clientY,se(St))}}});function In(et){if(Te<.72||Ft===v||!ee||!v.wrap.visible)return!1;let St=i.getBoundingClientRect();yt.set((et.clientX-St.left)*2/St.width-1,1-(et.clientY-St.top)*2/St.height),Y.setFromCamera(yt,r);let Jt=Y.intersectObjects([v.wrap,Ft.wrap],!0).find(Ie=>!Ie.object.material.transparent);return Ut.get(Jt?.object)==="about"}function Bs(et){if(Bt?.id!==et.pointerId)return;clearTimeout(it);let St=Bt;if(Bt=null,i.style.cursor="grab",St.tryDisk){fn(-1);return}if(St.preview&&!St.slid&&et.type==="pointerup"){lt=J="",t.highlight(""),Gt();return}(performance.now()-St.last>90||K)&&(Cn=0),!St.slid&&et.type==="pointerup"&&(Ct?St.home?t.home():St.pilot?t.greetPilot():St.play?t.playMoment():St.inspect?t.inspect():St.notch!=null?t.tick(Fs(St.notch)):t.tick(Fs(xt+1)):Nt.includes(St.key)||St.key==="light"?qe(St.key):ee&&Ft===M&&St.card>=0?(Kt.hover(-1),t.questionHint(-1),t.ask(St.card)):ee&&Ft===R&&St.slot>=0?t.pickDisk(St.slot):ee&&Ft===S&&St.print>=0?St.print===Wt.shown?t.zoomPhoto():(Wt.hover(-1),t.photoHint(-1),t.pickPhoto(St.print)):ee&&St.pilot?t.greetPilot():ee?(Ft===R?St.computer:Ft===S?St.camera:Ft!==M||St.mic)&&t.detail(Ft?.key):ee||On()),se(""),Gt()}for(let et of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(et,Bs);i.addEventListener("pointerleave",()=>{Bt||(ce=Ue=0,Kt.hover(-1),t.questionHint(-1),Wt.hover(-1),t.photoHint(-1),G.hover(-1),t.diskHint(-1),t.friend(!1),t.dockHint(!1),se(""),Gt())}),window.addEventListener("pointermove",et=>{!ee&&et.pointerType==="mouse"&&!Bt&&Bi(et)},{passive:!0}),i.addEventListener("touchend",et=>{et.cancelable&&!et.touches.length&&et.preventDefault()},{passive:!1}),i.addEventListener("contextmenu",et=>{(Bt?.preview||Bt?.tryDisk)&&et.preventDefault()});function Je(){ee&&Ft===R&&(clearTimeout(it),fn(-1))}window.addEventListener("blur",Je),document.addEventListener("visibilitychange",()=>{document.hidden?(Oe(),Je()):Ce()});function On(){if(Oe(),Ct){gt=0,Gt();return}gn+=Math.atan2(Math.sin(-.097-gn),Math.cos(-.097-gn)),he=.425,ht=0,j=0,ti=1,Gt()}function qn(et){Oe(),ee?ht=Ft===R?Yn(ht+et*.17,-.232,.232):ht+et*.47:gn+=et*.47,Gt()}return Yt(),{choose:He,reset:On,rotate:qn,setIndex:A,perform:qe,cancel:Oe,clearPassage:X.clear,measurePassage:X.measure,pointNeighbor(et){ie.point(et),Gt()},pointQuestion(et){ee&&Ft===M&&(Kt.hover(et),t.questionHint(et),Gt())},speaking(et){Kt.speak(et),Gt()},pointDisk(et){(ee&&Ft===R||q===R)&&fn(et)},sound(et){!K&&!Ct&&!ee&&(Oe(),et&&D.play("music"),Gt())},playMoment(){gt=0,Gt()},inspect(et){Q=et,k=K?0:1,Gt()},hover:se,credits(et){pi=et,Gt()},pause(et){Oe(),re.reset(),K=et,pe.pause(et),K&&(X.clear(),rn=!0,Cn=0,Rn=ti=0),Gt()},light(et){E=et,!K&&!Ct&&!ee&&(D.play(et?"day":"light"),t.describe(et?"day":"light")),Gt()},respond(et,St){if(et==="jam"){G.swap(St,K),Gt();return}if(et==="mic"){Kt.request(St,K),Gt();return}if(et==="photos"){Wt.request(St,K),Gt();return}et==="hello"&&K&&ee&&Ft!==v&&re.salute(),et==="about"&&(nt=!!St),K||(ee&&Ft!==v&&re.respond(et,St),et==="about"&&(ti=1.7),et==="hello"&&Ct&&(vt=2.54)),Gt()}}}export{NS as studio};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
