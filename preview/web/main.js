(()=>{var vi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Mi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Nc=0,Va=1,Hc=2;var xr=1,Gc=2,Qn=3,ni=0,Zt=1,tn=2,si=0,Hi=1,Qa=2,Ka=3,Wa=4,kc=5,fi=100,Oc=101,zc=102,Vc=103,Qc=104,Kc=200,Wc=201,qc=202,Xc=203,fA=204,pA=205,Yc=206,Jc=207,Zc=208,jc=209,$c=210,eh=211,th=212,nh=213,ih=214,GA=0,kA=1,OA=2,Gi=3,zA=4,VA=5,QA=6,KA=7,qa=0,sh=1,rh=2,ri=0,Ah=1,oh=2,ah=3,lh=4,ch=5,hh=6,gh=7;var Xa=300,Ki=301,Wi=302,WA=303,qA=304,Br=306,mA=1e3,di=1001,CA=1002,Qt=1003,uh=1004;var wr=1005;var Yt=1006,XA=1007;var vn=1008,Ya=1008,Rn=1009,Ja=1010,Za=1011,Ts=1012,YA=1013,xi=1014,Kn=1015,Fs=1016,JA=1017,ZA=1018,Rs=1020,ja=35902,$a=35899,el=1021,tl=1022,Ht=1023,ms=1026,Ls=1027,nl=1028,jA=1029,il=1030,$A=1031;var eo=1033,Sr=33776,br=33777,Er=33778,Dr=33779,to=35840,no=35841,io=35842,so=35843,ro=36196,Ao=37492,oo=37496,ao=37808,lo=37809,co=37810,ho=37811,go=37812,uo=37813,fo=37814,po=37815,mo=37816,Co=37817,Io=37818,yo=37819,_o=37820,vo=37821,Mo=36492,xo=36494,Bo=36495,wo=36283,So=36284,bo=36285,Eo=36286;var ir=2300,IA=2301,uA=2302,La=2400,Pa=2401,Ua=2402;var dh=3200,fh=3201;var sl=0,ph=1,Ai="",Pt="srgb",ki="srgb-linear",sr="linear",et="srgb";var Ni=7680;var Na=519,mh=512,Ch=513,Ih=514,rl=515,yh=516,_h=517,vh=518,Mh=519,Ha=35044;var Al="300 es",Dn=2e3,rr=2001;var On=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,A=s.length;r<A;r++)s[r].call(this,e);e.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hc=1234567,fs=Math.PI/180,Cs=180/Math.PI;function Ps(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function ol(n,e){return(n%e+e)%e}function Vg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Qg(n,e,t){return n!==e?(t-n)/(e-n):0}function nr(n,e,t){return(1-t)*n+t*e}function Kg(n,e,t,i){return nr(n,e,1-Math.exp(-t*i))}function Wg(n,e=1){return e-Math.abs(ol(n,e*2)-e)}function qg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Xg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Yg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Jg(n,e){return n+Math.random()*(e-n)}function Zg(n){return n*(.5-Math.random())}function jg(n){n!==void 0&&(hc=n);let e=hc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $g(n){return n*fs}function eu(n){return n*Cs}function tu(n){return(n&n-1)===0&&n!==0}function nu(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function iu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function su(n,e,t,i,s){let r=Math.cos,A=Math.sin,o=r(t/2),a=A(t/2),l=r((e+i)/2),c=A((e+i)/2),h=r((e-i)/2),g=A((e-i)/2),u=r((i-e)/2),p=A((i-e)/2);switch(s){case"XYX":n.set(o*c,a*h,a*g,o*l);break;case"YZY":n.set(a*g,o*c,a*h,o*l);break;case"ZXZ":n.set(a*h,a*g,o*c,o*l);break;case"XZX":n.set(o*c,a*p,a*u,o*l);break;case"YXY":n.set(a*u,o*c,a*p,o*l);break;case"ZYZ":n.set(a*p,a*u,o*c,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ds(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Xt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Tr={DEG2RAD:fs,RAD2DEG:Cs,generateUUID:Ps,clamp:Qe,euclideanModulo:ol,mapLinear:Vg,inverseLerp:Qg,lerp:nr,damp:Kg,pingpong:Wg,smoothstep:qg,smootherstep:Xg,randInt:Yg,randFloat:Jg,randFloatSpread:Zg,seededRandom:jg,degToRad:$g,radToDeg:eu,isPowerOfTwo:tu,ceilPowerOfTwo:nu,floorPowerOfTwo:iu,setQuaternionFromProperEuler:su,normalize:Xt,denormalize:ds},Le=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,A=this.y-e.y;return this.x=r*i-A*s+e.x,this.y=r*s+A*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,A,o){let a=i[s+0],l=i[s+1],c=i[s+2],h=i[s+3],g=r[A+0],u=r[A+1],p=r[A+2],C=r[A+3];if(o===0){e[t+0]=a,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(o===1){e[t+0]=g,e[t+1]=u,e[t+2]=p,e[t+3]=C;return}if(h!==C||a!==g||l!==u||c!==p){let f=1-o,d=a*g+l*u+c*p+h*C,w=d>=0?1:-1,B=1-d*d;if(B>Number.EPSILON){let D=Math.sqrt(B),E=Math.atan2(D,d*w);f=Math.sin(f*E)/D,o=Math.sin(o*E)/D}let v=o*w;if(a=a*f+g*v,l=l*f+u*v,c=c*f+p*v,h=h*f+C*v,f===1-o){let D=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=D,l*=D,c*=D,h*=D}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,A){let o=i[s],a=i[s+1],l=i[s+2],c=i[s+3],h=r[A],g=r[A+1],u=r[A+2],p=r[A+3];return e[t]=o*p+c*h+a*u-l*g,e[t+1]=a*p+c*g+l*h-o*u,e[t+2]=l*p+c*u+o*g-a*h,e[t+3]=c*p-o*h-a*g-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,A=e._order,o=Math.cos,a=Math.sin,l=o(i/2),c=o(s/2),h=o(r/2),g=a(i/2),u=a(s/2),p=a(r/2);switch(A){case"XYZ":this._x=g*c*h+l*u*p,this._y=l*u*h-g*c*p,this._z=l*c*p+g*u*h,this._w=l*c*h-g*u*p;break;case"YXZ":this._x=g*c*h+l*u*p,this._y=l*u*h-g*c*p,this._z=l*c*p-g*u*h,this._w=l*c*h+g*u*p;break;case"ZXY":this._x=g*c*h-l*u*p,this._y=l*u*h+g*c*p,this._z=l*c*p+g*u*h,this._w=l*c*h-g*u*p;break;case"ZYX":this._x=g*c*h-l*u*p,this._y=l*u*h+g*c*p,this._z=l*c*p-g*u*h,this._w=l*c*h+g*u*p;break;case"YZX":this._x=g*c*h+l*u*p,this._y=l*u*h+g*c*p,this._z=l*c*p-g*u*h,this._w=l*c*h-g*u*p;break;case"XZY":this._x=g*c*h-l*u*p,this._y=l*u*h-g*c*p,this._z=l*c*p+g*u*h,this._w=l*c*h+g*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+A)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],A=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10],g=i+o+h;if(g>0){let u=.5/Math.sqrt(g+1);this._w=.25/u,this._x=(c-a)*u,this._y=(r-l)*u,this._z=(A-s)*u}else if(i>o&&i>h){let u=2*Math.sqrt(1+i-o-h);this._w=(c-a)/u,this._x=.25*u,this._y=(s+A)/u,this._z=(r+l)/u}else if(o>h){let u=2*Math.sqrt(1+o-i-h);this._w=(r-l)/u,this._x=(s+A)/u,this._y=.25*u,this._z=(a+c)/u}else{let u=2*Math.sqrt(1+h-i-o);this._w=(A-s)/u,this._x=(r+l)/u,this._y=(a+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,A=e._w,o=t._x,a=t._y,l=t._z,c=t._w;return this._x=i*c+A*o+s*l-r*a,this._y=s*c+A*a+r*o-i*l,this._z=r*c+A*l+i*a-s*o,this._w=A*c-i*o-s*a-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,A=this._w,o=A*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=A,this._x=i,this._y=s,this._z=r,this;let a=1-o*o;if(a<=Number.EPSILON){let u=1-t;return this._w=u*A+t*this._w,this._x=u*i+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let l=Math.sqrt(a),c=Math.atan2(l,o),h=Math.sin((1-t)*c)/l,g=Math.sin(t*c)/l;return this._w=A*h+this._w*g,this._x=i*h+this._x*g,this._y=s*h+this._y*g,this._z=r*h+this._z*g,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,A=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*A,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*A,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*A,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,A=e.y,o=e.z,a=e.w,l=2*(A*s-o*i),c=2*(o*t-r*s),h=2*(r*i-A*t);return this.x=t+a*l+A*h-o*c,this.y=i+a*c+o*l-r*h,this.z=s+a*h+r*c-A*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,A=t.x,o=t.y,a=t.z;return this.x=s*a-r*o,this.y=r*A-i*a,this.z=i*o-s*A,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ca.copy(this).projectOnVector(e),this.sub(ca)}reflect(e){return this.sub(ca.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ca=new P,gc=new _n,He=class n{constructor(e,t,i,s,r,A,o,a,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,A,o,a,l)}set(e,t,i,s,r,A,o,a,l){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=a,c[6]=i,c[7]=A,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,A=i[0],o=i[3],a=i[6],l=i[1],c=i[4],h=i[7],g=i[2],u=i[5],p=i[8],C=s[0],f=s[3],d=s[6],w=s[1],B=s[4],v=s[7],D=s[2],E=s[5],b=s[8];return r[0]=A*C+o*w+a*D,r[3]=A*f+o*B+a*E,r[6]=A*d+o*v+a*b,r[1]=l*C+c*w+h*D,r[4]=l*f+c*B+h*E,r[7]=l*d+c*v+h*b,r[2]=g*C+u*w+p*D,r[5]=g*f+u*B+p*E,r[8]=g*d+u*v+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],A=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*A*c-t*o*l-i*r*c+i*o*a+s*r*l-s*A*a}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],A=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=c*A-o*l,g=o*a-c*r,u=l*r-A*a,p=t*h+i*g+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/p;return e[0]=h*C,e[1]=(s*l-c*i)*C,e[2]=(o*i-s*A)*C,e[3]=g*C,e[4]=(c*t-s*a)*C,e[5]=(s*r-o*t)*C,e[6]=u*C,e[7]=(i*a-l*t)*C,e[8]=(A*t-i*r)*C,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,A,o){let a=Math.cos(r),l=Math.sin(r);return this.set(i*a,i*l,-i*(a*A+l*o)+A+e,-s*l,s*a,-s*(-l*A+a*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ha.makeScale(e,t)),this}rotate(e){return this.premultiply(ha.makeRotation(-e)),this}translate(e,t){return this.premultiply(ha.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ha=new He;function al(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Is(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xh(){let n=Is("canvas");return n.style.display="block",n}var uc={};function ys(n){n in uc||(uc[n]=!0,console.warn(n))}function Bh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var dc=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fc=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ru(){let n={enabled:!0,workingColorSpace:ki,spaces:{},convert:function(s,r,A){return this.enabled===!1||r===A||!r||!A||(this.spaces[r].transfer===et&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[r].primaries!==this.spaces[A].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[A].fromXYZ)),this.spaces[A].transfer===et&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,A){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[A].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ki]:{primaries:e,whitePoint:i,transfer:sr,toXYZ:dc,fromXYZ:fc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:i,transfer:et,toXYZ:dc,fromXYZ:fc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),n}var Je=ru();function ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ps(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ts,yA=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ts===void 0&&(ts=Is("canvas")),ts.width=e.width,ts.height=e.height;let s=ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ts}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Is("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let A=0;A<r.length;A++)r[A]=ti(r[A]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ti(t[i]/255)*255):t[i]=ti(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Au=0,_s=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=Ps(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let A=0,o=s.length;A<o;A++)s[A].isDataTexture?r.push(ga(s[A].image)):r.push(ga(s[A]))}else r=ga(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ga(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yA.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ou=0,ua=new P,Jt=class n extends On{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=di,s=di,r=Yt,A=vn,o=Ht,a=Rn,l=n.DEFAULT_ANISOTROPY,c=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Ps(),this.name="",this.source=new _s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=A,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ua).x}get height(){return this.source.getSize(ua).y}get depth(){return this.source.getSize(ua).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xa)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mA:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case CA:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mA:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case CA:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Xa;Jt.DEFAULT_ANISOTROPY=1;var lt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,A=e.elements;return this.x=A[0]*t+A[4]*i+A[8]*s+A[12]*r,this.y=A[1]*t+A[5]*i+A[9]*s+A[13]*r,this.z=A[2]*t+A[6]*i+A[10]*s+A[14]*r,this.w=A[3]*t+A[7]*i+A[11]*s+A[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,a=e.elements,l=a[0],c=a[4],h=a[8],g=a[1],u=a[5],p=a[9],C=a[2],f=a[6],d=a[10];if(Math.abs(c-g)<.01&&Math.abs(h-C)<.01&&Math.abs(p-f)<.01){if(Math.abs(c+g)<.1&&Math.abs(h+C)<.1&&Math.abs(p+f)<.1&&Math.abs(l+u+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let B=(l+1)/2,v=(u+1)/2,D=(d+1)/2,E=(c+g)/4,b=(h+C)/4,U=(p+f)/4;return B>v&&B>D?B<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(B),s=E/i,r=b/i):v>D?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=U/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=b/r,s=U/r),this.set(i,s,r,t),this}let w=Math.sqrt((f-p)*(f-p)+(h-C)*(h-C)+(g-c)*(g-c));return Math.abs(w)<.001&&(w=1),this.x=(f-p)/w,this.y=(h-C)/w,this.z=(g-c)/w,this.w=Math.acos((l+u+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_A=class extends On{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Jt(s);this.textures=[];let A=i.count;for(let o=0;o<A;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new _s(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends _A{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ar=class extends Jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vA=class extends Jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let A=0,o=r.count;A<o;A++)e.isMesh===!0?e.getVertexPosition(A,Sn):Sn.fromBufferAttribute(r,A),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qr.copy(i.boundingBox)),Qr.applyMatrix4(e.matrixWorld),this.union(Qr)}let s=e.children;for(let r=0,A=s.length;r<A;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zs),Kr.subVectors(this.max,Zs),ns.subVectors(e.a,Zs),is.subVectors(e.b,Zs),ss.subVectors(e.c,Zs),ai.subVectors(is,ns),li.subVectors(ss,is),Ri.subVectors(ns,ss);let t=[0,-ai.z,ai.y,0,-li.z,li.y,0,-Ri.z,Ri.y,ai.z,0,-ai.x,li.z,0,-li.x,Ri.z,0,-Ri.x,-ai.y,ai.x,0,-li.y,li.x,0,-Ri.y,Ri.x,0];return!da(t,ns,is,ss,Kr)||(t=[1,0,0,0,1,0,0,0,1],!da(t,ns,is,ss,Kr))?!1:(Wr.crossVectors(ai,li),t=[Wr.x,Wr.y,Wr.z],da(t,ns,is,ss,Kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yn=[new P,new P,new P,new P,new P,new P,new P,new P],Sn=new P,Qr=new pi,ns=new P,is=new P,ss=new P,ai=new P,li=new P,Ri=new P,Zs=new P,Kr=new P,Wr=new P,Li=new P;function da(n,e,t,i,s){for(let r=0,A=n.length-3;r<=A;r+=3){Li.fromArray(n,r);let o=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),a=e.dot(Li),l=t.dot(Li),c=i.dot(Li);if(Math.max(-Math.max(a,l,c),Math.min(a,l,c))>o)return!1}return!0}var au=new pi,js=new P,fa=new P,Oi=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):au.setFromPoints(e).getCenter(i);let s=0;for(let r=0,A=e.length;r<A;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let t=js.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(js,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(fa)),this.expandByPoint(js.copy(e.center).sub(fa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jn=new P,pa=new P,qr=new P,ci=new P,ma=new P,Xr=new P,Ca=new P,mi=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){pa.copy(e).add(t).multiplyScalar(.5),qr.copy(t).sub(e).normalize(),ci.copy(this.origin).sub(pa);let r=e.distanceTo(t)*.5,A=-this.direction.dot(qr),o=ci.dot(this.direction),a=-ci.dot(qr),l=ci.lengthSq(),c=Math.abs(1-A*A),h,g,u,p;if(c>0)if(h=A*a-o,g=A*o-a,p=r*c,h>=0)if(g>=-p)if(g<=p){let C=1/c;h*=C,g*=C,u=h*(h+A*g+2*o)+g*(A*h+g+2*a)+l}else g=r,h=Math.max(0,-(A*g+o)),u=-h*h+g*(g+2*a)+l;else g=-r,h=Math.max(0,-(A*g+o)),u=-h*h+g*(g+2*a)+l;else g<=-p?(h=Math.max(0,-(-A*r+o)),g=h>0?-r:Math.min(Math.max(-r,-a),r),u=-h*h+g*(g+2*a)+l):g<=p?(h=0,g=Math.min(Math.max(-r,-a),r),u=g*(g+2*a)+l):(h=Math.max(0,-(A*r+o)),g=h>0?r:Math.min(Math.max(-r,-a),r),u=-h*h+g*(g+2*a)+l);else g=A>0?-r:r,h=Math.max(0,-(A*g+o)),u=-h*h+g*(g+2*a)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(pa).addScaledVector(qr,g),u}intersectSphere(e,t){Jn.subVectors(e.center,this.origin);let i=Jn.dot(this.direction),s=Jn.dot(Jn)-i*i,r=e.radius*e.radius;if(s>r)return null;let A=Math.sqrt(r-s),o=i-A,a=i+A;return a<0?null:o<0?this.at(a,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,A,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,g=this.origin;return l>=0?(i=(e.min.x-g.x)*l,s=(e.max.x-g.x)*l):(i=(e.max.x-g.x)*l,s=(e.min.x-g.x)*l),c>=0?(r=(e.min.y-g.y)*c,A=(e.max.y-g.y)*c):(r=(e.max.y-g.y)*c,A=(e.min.y-g.y)*c),i>A||r>s||((r>i||isNaN(i))&&(i=r),(A<s||isNaN(s))&&(s=A),h>=0?(o=(e.min.z-g.z)*h,a=(e.max.z-g.z)*h):(o=(e.max.z-g.z)*h,a=(e.min.z-g.z)*h),i>a||o>s)||((o>i||i!==i)&&(i=o),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,i,s,r){ma.subVectors(t,e),Xr.subVectors(i,e),Ca.crossVectors(ma,Xr);let A=this.direction.dot(Ca),o;if(A>0){if(s)return null;o=1}else if(A<0)o=-1,A=-A;else return null;ci.subVectors(this.origin,e);let a=o*this.direction.dot(Xr.crossVectors(ci,Xr));if(a<0)return null;let l=o*this.direction.dot(ma.cross(ci));if(l<0||a+l>A)return null;let c=-o*ci.dot(Ca);return c<0?null:this.at(c/A,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class n{constructor(e,t,i,s,r,A,o,a,l,c,h,g,u,p,C,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,A,o,a,l,c,h,g,u,p,C,f)}set(e,t,i,s,r,A,o,a,l,c,h,g,u,p,C,f){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=A,d[9]=o,d[13]=a,d[2]=l,d[6]=c,d[10]=h,d[14]=g,d[3]=u,d[7]=p,d[11]=C,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/rs.setFromMatrixColumn(e,0).length(),r=1/rs.setFromMatrixColumn(e,1).length(),A=1/rs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*A,t[9]=i[9]*A,t[10]=i[10]*A,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,A=Math.cos(i),o=Math.sin(i),a=Math.cos(s),l=Math.sin(s),c=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let g=A*c,u=A*h,p=o*c,C=o*h;t[0]=a*c,t[4]=-a*h,t[8]=l,t[1]=u+p*l,t[5]=g-C*l,t[9]=-o*a,t[2]=C-g*l,t[6]=p+u*l,t[10]=A*a}else if(e.order==="YXZ"){let g=a*c,u=a*h,p=l*c,C=l*h;t[0]=g+C*o,t[4]=p*o-u,t[8]=A*l,t[1]=A*h,t[5]=A*c,t[9]=-o,t[2]=u*o-p,t[6]=C+g*o,t[10]=A*a}else if(e.order==="ZXY"){let g=a*c,u=a*h,p=l*c,C=l*h;t[0]=g-C*o,t[4]=-A*h,t[8]=p+u*o,t[1]=u+p*o,t[5]=A*c,t[9]=C-g*o,t[2]=-A*l,t[6]=o,t[10]=A*a}else if(e.order==="ZYX"){let g=A*c,u=A*h,p=o*c,C=o*h;t[0]=a*c,t[4]=p*l-u,t[8]=g*l+C,t[1]=a*h,t[5]=C*l+g,t[9]=u*l-p,t[2]=-l,t[6]=o*a,t[10]=A*a}else if(e.order==="YZX"){let g=A*a,u=A*l,p=o*a,C=o*l;t[0]=a*c,t[4]=C-g*h,t[8]=p*h+u,t[1]=h,t[5]=A*c,t[9]=-o*c,t[2]=-l*c,t[6]=u*h+p,t[10]=g-C*h}else if(e.order==="XZY"){let g=A*a,u=A*l,p=o*a,C=o*l;t[0]=a*c,t[4]=-h,t[8]=l*c,t[1]=g*h+C,t[5]=A*c,t[9]=u*h-p,t[2]=p*h-u,t[6]=o*c,t[10]=C*h+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lu,e,cu)}lookAt(e,t,i){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),hi.crossVectors(i,hn),hi.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),hi.crossVectors(i,hn)),hi.normalize(),Yr.crossVectors(hn,hi),s[0]=hi.x,s[4]=Yr.x,s[8]=hn.x,s[1]=hi.y,s[5]=Yr.y,s[9]=hn.y,s[2]=hi.z,s[6]=Yr.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,A=i[0],o=i[4],a=i[8],l=i[12],c=i[1],h=i[5],g=i[9],u=i[13],p=i[2],C=i[6],f=i[10],d=i[14],w=i[3],B=i[7],v=i[11],D=i[15],E=s[0],b=s[4],U=s[8],_=s[12],y=s[1],F=s[5],H=s[9],V=s[13],q=s[2],Y=s[6],K=s[10],j=s[14],O=s[3],re=s[7],ce=s[11],Ce=s[15];return r[0]=A*E+o*y+a*q+l*O,r[4]=A*b+o*F+a*Y+l*re,r[8]=A*U+o*H+a*K+l*ce,r[12]=A*_+o*V+a*j+l*Ce,r[1]=c*E+h*y+g*q+u*O,r[5]=c*b+h*F+g*Y+u*re,r[9]=c*U+h*H+g*K+u*ce,r[13]=c*_+h*V+g*j+u*Ce,r[2]=p*E+C*y+f*q+d*O,r[6]=p*b+C*F+f*Y+d*re,r[10]=p*U+C*H+f*K+d*ce,r[14]=p*_+C*V+f*j+d*Ce,r[3]=w*E+B*y+v*q+D*O,r[7]=w*b+B*F+v*Y+D*re,r[11]=w*U+B*H+v*K+D*ce,r[15]=w*_+B*V+v*j+D*Ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],A=e[1],o=e[5],a=e[9],l=e[13],c=e[2],h=e[6],g=e[10],u=e[14],p=e[3],C=e[7],f=e[11],d=e[15];return p*(+r*a*h-s*l*h-r*o*g+i*l*g+s*o*u-i*a*u)+C*(+t*a*u-t*l*g+r*A*g-s*A*u+s*l*c-r*a*c)+f*(+t*l*h-t*o*u-r*A*h+i*A*u+r*o*c-i*l*c)+d*(-s*o*c-t*a*h+t*o*g+s*A*h-i*A*g+i*a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],A=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=e[9],g=e[10],u=e[11],p=e[12],C=e[13],f=e[14],d=e[15],w=h*f*l-C*g*l+C*a*u-o*f*u-h*a*d+o*g*d,B=p*g*l-c*f*l-p*a*u+A*f*u+c*a*d-A*g*d,v=c*C*l-p*h*l+p*o*u-A*C*u-c*o*d+A*h*d,D=p*h*a-c*C*a-p*o*g+A*C*g+c*o*f-A*h*f,E=t*w+i*B+s*v+r*D;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/E;return e[0]=w*b,e[1]=(C*g*r-h*f*r-C*s*u+i*f*u+h*s*d-i*g*d)*b,e[2]=(o*f*r-C*a*r+C*s*l-i*f*l-o*s*d+i*a*d)*b,e[3]=(h*a*r-o*g*r-h*s*l+i*g*l+o*s*u-i*a*u)*b,e[4]=B*b,e[5]=(c*f*r-p*g*r+p*s*u-t*f*u-c*s*d+t*g*d)*b,e[6]=(p*a*r-A*f*r-p*s*l+t*f*l+A*s*d-t*a*d)*b,e[7]=(A*g*r-c*a*r+c*s*l-t*g*l-A*s*u+t*a*u)*b,e[8]=v*b,e[9]=(p*h*r-c*C*r-p*i*u+t*C*u+c*i*d-t*h*d)*b,e[10]=(A*C*r-p*o*r+p*i*l-t*C*l-A*i*d+t*o*d)*b,e[11]=(c*o*r-A*h*r-c*i*l+t*h*l+A*i*u-t*o*u)*b,e[12]=D*b,e[13]=(c*C*s-p*h*s+p*i*g-t*C*g-c*i*f+t*h*f)*b,e[14]=(p*o*s-A*C*s-p*i*a+t*C*a+A*i*f-t*o*f)*b,e[15]=(A*h*s-c*o*s+c*i*a-t*h*a-A*i*g+t*o*g)*b,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,A=e.x,o=e.y,a=e.z,l=r*A,c=r*o;return this.set(l*A+i,l*o-s*a,l*a+s*o,0,l*o+s*a,c*o+i,c*a-s*A,0,l*a-s*o,c*a+s*A,r*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,A){return this.set(1,i,r,0,e,1,A,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,A=t._y,o=t._z,a=t._w,l=r+r,c=A+A,h=o+o,g=r*l,u=r*c,p=r*h,C=A*c,f=A*h,d=o*h,w=a*l,B=a*c,v=a*h,D=i.x,E=i.y,b=i.z;return s[0]=(1-(C+d))*D,s[1]=(u+v)*D,s[2]=(p-B)*D,s[3]=0,s[4]=(u-v)*E,s[5]=(1-(g+d))*E,s[6]=(f+w)*E,s[7]=0,s[8]=(p+B)*b,s[9]=(f-w)*b,s[10]=(1-(g+C))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=rs.set(s[0],s[1],s[2]).length(),A=rs.set(s[4],s[5],s[6]).length(),o=rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],bn.copy(this);let l=1/r,c=1/A,h=1/o;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=c,bn.elements[5]*=c,bn.elements[6]*=c,bn.elements[8]*=h,bn.elements[9]*=h,bn.elements[10]*=h,t.setFromRotationMatrix(bn),i.x=r,i.y=A,i.z=o,this}makePerspective(e,t,i,s,r,A,o=Dn,a=!1){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),g=(t+e)/(t-e),u=(i+s)/(i-s),p,C;if(a)p=r/(A-r),C=A*r/(A-r);else if(o===Dn)p=-(A+r)/(A-r),C=-2*A*r/(A-r);else if(o===rr)p=-A/(A-r),C=-A*r/(A-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=g,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=C,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,A,o=Dn,a=!1){let l=this.elements,c=2/(t-e),h=2/(i-s),g=-(t+e)/(t-e),u=-(i+s)/(i-s),p,C;if(a)p=1/(A-r),C=A/(A-r);else if(o===Dn)p=-2/(A-r),C=-(A+r)/(A-r);else if(o===rr)p=-1/(A-r),C=-r/(A-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=g,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=C,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},rs=new P,bn=new rt,lu=new P(0,0,0),cu=new P(1,1,1),hi=new P,Yr=new P,hn=new P,pc=new rt,mc=new _n,Tn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],A=s[4],o=s[8],a=s[1],l=s[5],c=s[9],h=s[2],g=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-A,r)):(this._x=Math.atan2(g,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-A,l)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(g,u),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-A,l));break;case"YZX":this._z=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Qe(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(g,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return pc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mc.setFromEuler(this),this.setFromQuaternion(mc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var vs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hu=0,Cc=new P,As=new _n,Zn=new rt,Jr=new P,$s=new P,gu=new P,uu=new _n,Ic=new P(1,0,0),yc=new P(0,1,0),_c=new P(0,0,1),vc={type:"added"},du={type:"removed"},os={type:"childadded",child:null},Ia={type:"childremoved",child:null},Mt=class n extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new Tn,i=new _n,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function A(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(A),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new He}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(Ic,e)}rotateY(e){return this.rotateOnAxis(yc,e)}rotateZ(e){return this.rotateOnAxis(_c,e)}translateOnAxis(e,t){return Cc.copy(e).applyQuaternion(this.quaternion),this.position.add(Cc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ic,e)}translateY(e){return this.translateOnAxis(yc,e)}translateZ(e){return this.translateOnAxis(_c,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Jr.copy(e):Jr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt($s,Jr,this.up):Zn.lookAt(Jr,$s,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),As.setFromRotationMatrix(Zn),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vc),os.child=e,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(du),Ia.child=e,this.dispatchEvent(Ia),Ia.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vc),os.child=e,this.dispatchEvent(os),os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let A=this.children[i].getObjectByProperty(e,t);if(A!==void 0)return A}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,A=s.length;r<A;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,e,gu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,uu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,A=s.length;r<A;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];r(e.shapes,h)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(r(e.materials,this.material[a]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];s.animations.push(r(e.animations,a))}}if(t){let o=A(e.geometries),a=A(e.materials),l=A(e.textures),c=A(e.images),h=A(e.shapes),g=A(e.skeletons),u=A(e.animations),p=A(e.nodes);o.length>0&&(i.geometries=o),a.length>0&&(i.materials=a),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),g.length>0&&(i.skeletons=g),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function A(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Mt.DEFAULT_UP=new P(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=new P,jn=new P,ya=new P,$n=new P,as=new P,ls=new P,Mc=new P,_a=new P,va=new P,Ma=new P,xa=new lt,Ba=new lt,wa=new lt,ei=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),En.subVectors(e,t),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){En.subVectors(s,t),jn.subVectors(i,t),ya.subVectors(e,t);let A=En.dot(En),o=En.dot(jn),a=En.dot(ya),l=jn.dot(jn),c=jn.dot(ya),h=A*l-o*o;if(h===0)return r.set(0,0,0),null;let g=1/h,u=(l*a-o*c)*g,p=(A*c-o*a)*g;return r.set(1-u-p,p,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,i,s,r,A,o,a){return this.getBarycoord(e,t,i,s,$n)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,$n.x),a.addScaledVector(A,$n.y),a.addScaledVector(o,$n.z),a)}static getInterpolatedAttribute(e,t,i,s,r,A){return xa.setScalar(0),Ba.setScalar(0),wa.setScalar(0),xa.fromBufferAttribute(e,t),Ba.fromBufferAttribute(e,i),wa.fromBufferAttribute(e,s),A.setScalar(0),A.addScaledVector(xa,r.x),A.addScaledVector(Ba,r.y),A.addScaledVector(wa,r.z),A}static isFrontFacing(e,t,i,s){return En.subVectors(i,t),jn.subVectors(e,t),En.cross(jn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),En.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,A,o;as.subVectors(s,i),ls.subVectors(r,i),_a.subVectors(e,i);let a=as.dot(_a),l=ls.dot(_a);if(a<=0&&l<=0)return t.copy(i);va.subVectors(e,s);let c=as.dot(va),h=ls.dot(va);if(c>=0&&h<=c)return t.copy(s);let g=a*h-c*l;if(g<=0&&a>=0&&c<=0)return A=a/(a-c),t.copy(i).addScaledVector(as,A);Ma.subVectors(e,r);let u=as.dot(Ma),p=ls.dot(Ma);if(p>=0&&u<=p)return t.copy(r);let C=u*l-a*p;if(C<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(ls,o);let f=c*p-u*h;if(f<=0&&h-c>=0&&u-p>=0)return Mc.subVectors(r,s),o=(h-c)/(h-c+(u-p)),t.copy(s).addScaledVector(Mc,o);let d=1/(f+C+g);return A=C*d,o=g*d,t.copy(i).addScaledVector(as,A).addScaledVector(ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function Sa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Je.workingColorSpace){if(e=ol(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,A=2*i-r;this.r=Sa(A,r,e+1/3),this.g=Sa(A,r,e),this.b=Sa(A,r,e-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(e,t=Pt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,A=s[1],o=s[2];switch(A){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],A=r.length;if(A===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(A===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let i=wh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return Je.workingToColorSpace(zt.copy(this),e),Math.round(Qe(zt.r*255,0,255))*65536+Math.round(Qe(zt.g*255,0,255))*256+Math.round(Qe(zt.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(zt.copy(this),t);let i=zt.r,s=zt.g,r=zt.b,A=Math.max(i,s,r),o=Math.min(i,s,r),a,l,c=(o+A)/2;if(o===A)a=0,l=0;else{let h=A-o;switch(l=c<=.5?h/(A+o):h/(2-A-o),A){case i:a=(s-r)/h+(s<r?6:0);break;case s:a=(r-i)/h+2;break;case r:a=(i-s)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Pt){Je.workingToColorSpace(zt.copy(this),e);let t=zt.r,i=zt.g,s=zt.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Zr);let i=nr(gi.h,Zr.h,t),s=nr(gi.s,Zr.s,t),r=nr(gi.l,Zr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new Ge;Ge.NAMES=wh;var fu=0,Vn=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=Hi,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fA,this.blendDst=pA,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Na,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(i.blending=this.blending),this.side!==ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fA&&(i.blendSrc=this.blendSrc),this.blendDst!==pA&&(i.blendDst=this.blendDst),this.blendEquation!==fi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Gi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Na&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let A=[];for(let o in r){let a=r[o];delete a.metadata,A.push(a)}return A}if(t){let r=s(e.textures),A=s(e.images);r.length>0&&(i.textures=r),A.length>0&&(i.images=A)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ci=class extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _t=new P,jr=new Le,pu=0,It=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ha,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix3(e),this.setXY(t,jr.x,jr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ds(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Xt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ds(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ds(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ds(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ds(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),s=Xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),s=Xt(s,this.array),r=Xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ha&&(e.usage=this.usage),e}};var or=class extends It{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ar=class extends It{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ut=class extends It{constructor(e,t,i){super(new Float32Array(e),t,i)}},mu=0,In=new rt,ba=new Mt,cs=new P,gn=new pi,er=new pi,Dt=new P,Nt=class n extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(al(e)?ar:or)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,i){return In.makeTranslation(e,t,i),this.applyMatrix4(In),this}scale(e,t,i){return In.makeScale(e,t,i),this.applyMatrix4(In),this}lookAt(e){return ba.lookAt(e),ba.updateMatrix(),this.applyMatrix4(ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let A=e[s];i.push(A.x,A.y,A.z||0)}this.setAttribute("position",new Ut(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,A=t.length;r<A;r++){let o=t[r];er.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(gn.min,er.min),gn.expandByPoint(Dt),Dt.addVectors(gn.max,er.max),gn.expandByPoint(Dt)):(gn.expandByPoint(er.min),gn.expandByPoint(er.max))}gn.getCenter(i);let s=0;for(let r=0,A=e.count;r<A;r++)Dt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Dt));if(t)for(let r=0,A=t.length;r<A;r++){let o=t[r],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)Dt.fromBufferAttribute(o,l),a&&(cs.fromBufferAttribute(e,l),Dt.add(cs)),s=Math.max(s,i.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*i.count),4));let A=this.getAttribute("tangent"),o=[],a=[];for(let U=0;U<i.count;U++)o[U]=new P,a[U]=new P;let l=new P,c=new P,h=new P,g=new Le,u=new Le,p=new Le,C=new P,f=new P;function d(U,_,y){l.fromBufferAttribute(i,U),c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,y),g.fromBufferAttribute(r,U),u.fromBufferAttribute(r,_),p.fromBufferAttribute(r,y),c.sub(l),h.sub(l),u.sub(g),p.sub(g);let F=1/(u.x*p.y-p.x*u.y);isFinite(F)&&(C.copy(c).multiplyScalar(p.y).addScaledVector(h,-u.y).multiplyScalar(F),f.copy(h).multiplyScalar(u.x).addScaledVector(c,-p.x).multiplyScalar(F),o[U].add(C),o[_].add(C),o[y].add(C),a[U].add(f),a[_].add(f),a[y].add(f))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let U=0,_=w.length;U<_;++U){let y=w[U],F=y.start,H=y.count;for(let V=F,q=F+H;V<q;V+=3)d(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let B=new P,v=new P,D=new P,E=new P;function b(U){D.fromBufferAttribute(s,U),E.copy(D);let _=o[U];B.copy(_),B.sub(D.multiplyScalar(D.dot(_))).normalize(),v.crossVectors(E,_);let F=v.dot(a[U])<0?-1:1;A.setXYZW(U,B.x,B.y,B.z,F)}for(let U=0,_=w.length;U<_;++U){let y=w[U],F=y.start,H=y.count;for(let V=F,q=F+H;V<q;V+=3)b(e.getX(V+0)),b(e.getX(V+1)),b(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let g=0,u=i.count;g<u;g++)i.setXYZ(g,0,0,0);let s=new P,r=new P,A=new P,o=new P,a=new P,l=new P,c=new P,h=new P;if(e)for(let g=0,u=e.count;g<u;g+=3){let p=e.getX(g+0),C=e.getX(g+1),f=e.getX(g+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,C),A.fromBufferAttribute(t,f),c.subVectors(A,r),h.subVectors(s,r),c.cross(h),o.fromBufferAttribute(i,p),a.fromBufferAttribute(i,C),l.fromBufferAttribute(i,f),o.add(c),a.add(c),l.add(c),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(C,a.x,a.y,a.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let g=0,u=t.count;g<u;g+=3)s.fromBufferAttribute(t,g+0),r.fromBufferAttribute(t,g+1),A.fromBufferAttribute(t,g+2),c.subVectors(A,r),h.subVectors(s,r),c.cross(h),i.setXYZ(g+0,c.x,c.y,c.z),i.setXYZ(g+1,c.x,c.y,c.z),i.setXYZ(g+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,a){let l=o.array,c=o.itemSize,h=o.normalized,g=new l.constructor(a.length*c),u=0,p=0;for(let C=0,f=a.length;C<f;C++){o.isInterleavedBufferAttribute?u=a[C]*o.data.stride+o.offset:u=a[C]*c;for(let d=0;d<c;d++)g[p++]=l[u++]}return new It(g,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let a=s[o],l=e(a,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let a=[],l=r[o];for(let c=0,h=l.length;c<h;c++){let g=l[c],u=e(g,i);a.push(u)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let A=this.groups;for(let o=0,a=A.length;o<a;o++){let l=A[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let a in i){let l=i[a];e.data.attributes[a]=l.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,g=l.length;h<g;h++){let u=l[h];c.push(u.toJSON(e.data))}c.length>0&&(s[a]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let A=this.groups;A.length>0&&(e.data.groups=JSON.parse(JSON.stringify(A)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],h=r[l];for(let g=0,u=h.length;g<u;g++)c.push(h[g].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let A=e.groups;for(let l=0,c=A.length;l<c;l++){let h=A[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xc=new rt,Pi=new mi,$r=new Oi,Bc=new P,eA=new P,tA=new P,nA=new P,Ea=new P,iA=new P,wc=new P,sA=new P,Tt=class extends Mt{constructor(e=new Nt,t=new Ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,A=s.length;r<A;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,A=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){iA.set(0,0,0);for(let a=0,l=r.length;a<l;a++){let c=o[a],h=r[a];c!==0&&(Ea.fromBufferAttribute(h,e),A?iA.addScaledVector(Ea,c):iA.addScaledVector(Ea.sub(t),c))}t.add(iA)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$r.copy(i.boundingSphere),$r.applyMatrix4(r),Pi.copy(e.ray).recast(e.near),!($r.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere($r,Bc)===null||Pi.origin.distanceToSquared(Bc)>(e.far-e.near)**2))&&(xc.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(xc),!(i.boundingBox!==null&&Pi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,i){let s,r=this.geometry,A=this.material,o=r.index,a=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,g=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(A))for(let p=0,C=g.length;p<C;p++){let f=g[p],d=A[f.materialIndex],w=Math.max(f.start,u.start),B=Math.min(o.count,Math.min(f.start+f.count,u.start+u.count));for(let v=w,D=B;v<D;v+=3){let E=o.getX(v),b=o.getX(v+1),U=o.getX(v+2);s=rA(this,d,e,i,l,c,h,E,b,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),C=Math.min(o.count,u.start+u.count);for(let f=p,d=C;f<d;f+=3){let w=o.getX(f),B=o.getX(f+1),v=o.getX(f+2);s=rA(this,A,e,i,l,c,h,w,B,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(A))for(let p=0,C=g.length;p<C;p++){let f=g[p],d=A[f.materialIndex],w=Math.max(f.start,u.start),B=Math.min(a.count,Math.min(f.start+f.count,u.start+u.count));for(let v=w,D=B;v<D;v+=3){let E=v,b=v+1,U=v+2;s=rA(this,d,e,i,l,c,h,E,b,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),C=Math.min(a.count,u.start+u.count);for(let f=p,d=C;f<d;f+=3){let w=f,B=f+1,v=f+2;s=rA(this,A,e,i,l,c,h,w,B,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Cu(n,e,t,i,s,r,A,o){let a;if(e.side===Zt?a=i.intersectTriangle(A,r,s,!0,o):a=i.intersectTriangle(s,r,A,e.side===ni,o),a===null)return null;sA.copy(o),sA.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(sA);return l<t.near||l>t.far?null:{distance:l,point:sA.clone(),object:n}}function rA(n,e,t,i,s,r,A,o,a,l){n.getVertexPosition(o,eA),n.getVertexPosition(a,tA),n.getVertexPosition(l,nA);let c=Cu(n,e,t,i,eA,tA,nA,wc);if(c){let h=new P;ei.getBarycoord(wc,eA,tA,nA,h),s&&(c.uv=ei.getInterpolatedAttribute(s,o,a,l,h,new Le)),r&&(c.uv1=ei.getInterpolatedAttribute(r,o,a,l,h,new Le)),A&&(c.normal=ei.getInterpolatedAttribute(A,o,a,l,h,new P),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let g={a:o,b:a,c:l,normal:new P,materialIndex:0};ei.getNormal(eA,tA,nA,g.normal),c.face=g,c.barycoord=h}return c}var Ms=class n extends Nt{constructor(e=1,t=1,i=1,s=1,r=1,A=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:A};let o=this;s=Math.floor(s),r=Math.floor(r),A=Math.floor(A);let a=[],l=[],c=[],h=[],g=0,u=0;p("z","y","x",-1,-1,i,t,e,A,r,0),p("z","y","x",1,-1,i,t,-e,A,r,1),p("x","z","y",1,1,e,i,t,s,A,2),p("x","z","y",1,-1,e,i,-t,s,A,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(a),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(h,2));function p(C,f,d,w,B,v,D,E,b,U,_){let y=v/b,F=D/U,H=v/2,V=D/2,q=E/2,Y=b+1,K=U+1,j=0,O=0,re=new P;for(let ce=0;ce<K;ce++){let Ce=ce*F-V;for(let Oe=0;Oe<Y;Oe++){let $e=Oe*y-H;re[C]=$e*w,re[f]=Ce*B,re[d]=q,l.push(re.x,re.y,re.z),re[C]=0,re[f]=0,re[d]=E>0?1:-1,c.push(re.x,re.y,re.z),h.push(Oe/b),h.push(1-ce/U),j+=1}}for(let ce=0;ce<U;ce++)for(let Ce=0;Ce<b;Ce++){let Oe=g+Ce+Y*ce,$e=g+Ce+Y*(ce+1),it=g+(Ce+1)+Y*(ce+1),Ye=g+(Ce+1)+Y*ce;a.push(Oe,$e,Ye),a.push($e,it,Ye),O+=6}o.addGroup(u,O,_),u+=O,g+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qi(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Kt(n){let e={};for(let t=0;t<n.length;t++){let i=qi(n[t]);for(let s in i)e[s]=i[s]}return e}function Iu(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ll(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var Sh={clone:qi,merge:Kt},yu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yu,this.fragmentShader=_u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qi(e.uniforms),this.uniformsGroups=Iu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let A=this.uniforms[s].value;A&&A.isTexture?t.uniforms[s]={type:"t",value:A.toJSON(e).uuid}:A&&A.isColor?t.uniforms[s]={type:"c",value:A.getHex()}:A&&A.isVector2?t.uniforms[s]={type:"v2",value:A.toArray()}:A&&A.isVector3?t.uniforms[s]={type:"v3",value:A.toArray()}:A&&A.isVector4?t.uniforms[s]={type:"v4",value:A.toArray()}:A&&A.isMatrix3?t.uniforms[s]={type:"m3",value:A.toArray()}:A&&A.isMatrix4?t.uniforms[s]={type:"m4",value:A.toArray()}:t.uniforms[s]={value:A}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},lr=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ui=new P,Sc=new Le,bc=new Le,Vt=class extends lr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ui.x,ui.y).multiplyScalar(-e/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ui.x,ui.y).multiplyScalar(-e/ui.z)}getViewSize(e,t){return this.getViewBounds(e,Sc,bc),t.subVectors(bc,Sc)}setViewOffset(e,t,i,s,r,A){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=A,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,A=this.view;if(this.view!==null&&this.view.enabled){let a=A.fullWidth,l=A.fullHeight;r+=A.offsetX*s/a,t-=A.offsetY*i/l,s*=A.width/a,i*=A.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hs=-90,gs=1,MA=class extends Mt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(hs,gs,e,t);s.layers=this.layers,this.add(s);let r=new Vt(hs,gs,e,t);r.layers=this.layers,this.add(r);let A=new Vt(hs,gs,e,t);A.layers=this.layers,this.add(A);let o=new Vt(hs,gs,e,t);o.layers=this.layers,this.add(o);let a=new Vt(hs,gs,e,t);a.layers=this.layers,this.add(a);let l=new Vt(hs,gs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,A,o,a]=t;for(let l of t)this.remove(l);if(e===Dn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),A.up.set(0,0,1),A.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===rr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),A.up.set(0,0,-1),A.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,A,o,a,l,c]=this.children,h=e.getRenderTarget(),g=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let C=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,A),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,a),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=C,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(h,g,u),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},cr=class extends Jt{constructor(e=[],t=Ki,i,s,r,A,o,a,l,c){super(e,t,i,s,r,A,o,a,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xA=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new cr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ms(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:qi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:si});r.uniforms.tEquirect.value=t;let A=new Tt(s,r),o=t.minFilter;return t.minFilter===vn&&(t.minFilter=Yt),new MA(1,10,this).update(e,A),t.minFilter=o,A.geometry.dispose(),A.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let A=0;A<6;A++)e.setRenderTarget(this,A),e.clear(t,i,s);e.setRenderTarget(r)}},un=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},vu={type:"move"},xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,A=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){A=!0;for(let C of e.hand.values()){let f=t.getJointPose(C,i),d=this._getHandJoint(l,C);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],g=c.position.distanceTo(h.position),u=.02,p=.005;l.inputState.pinching&&g>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&g<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vu)))}return o!==null&&(o.visible=s!==null),a!==null&&(a.visible=r!==null),l!==null&&(l.visible=A!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new un;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var hr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gr=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ii=class extends Jt{constructor(e=null,t=1,i=1,s,r,A,o,a,l=Qt,c=Qt,h,g){super(null,A,o,a,l,c,s,r,h,g),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Da=new P,Mu=new P,xu=new He,yn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Da.subVectors(i,t).cross(Mu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Da),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||xu.getNormalMatrix(e),s=this.coplanarPoint(Da).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new Oi,Bu=new Le(.5,.5),AA=new P,Bs=class{constructor(e=new yn,t=new yn,i=new yn,s=new yn,r=new yn,A=new yn){this.planes=[e,t,i,s,r,A]}set(e,t,i,s,r,A){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(A),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Dn,i=!1){let s=this.planes,r=e.elements,A=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],g=r[6],u=r[7],p=r[8],C=r[9],f=r[10],d=r[11],w=r[12],B=r[13],v=r[14],D=r[15];if(s[0].setComponents(l-A,u-c,d-p,D-w).normalize(),s[1].setComponents(l+A,u+c,d+p,D+w).normalize(),s[2].setComponents(l+o,u+h,d+C,D+B).normalize(),s[3].setComponents(l-o,u-h,d-C,D-B).normalize(),i)s[4].setComponents(a,g,f,v).normalize(),s[5].setComponents(l-a,u-g,d-f,D-v).normalize();else if(s[4].setComponents(l-a,u-g,d-f,D-v).normalize(),t===Dn)s[5].setComponents(l+a,u+g,d+f,D+v).normalize();else if(t===rr)s[5].setComponents(a,g,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){Ui.center.set(0,0,0);let t=Bu.distanceTo(e.center);return Ui.radius=.7071067811865476+t,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(AA.x=s.normal.x>0?e.max.x:e.min.x,AA.y=s.normal.y>0?e.max.y:e.min.y,AA.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(AA)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ii=class extends Vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},BA=new P,wA=new P,Ec=new rt,tr=new mi,oA=new Oi,Ta=new P,Dc=new P,ws=class extends Mt{constructor(e=new Nt,t=new ii){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)BA.fromBufferAttribute(t,s-1),wA.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=BA.distanceTo(wA);e.setAttribute("lineDistance",new Ut(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,A=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oA.copy(i.boundingSphere),oA.applyMatrix4(s),oA.radius+=r,e.ray.intersectsSphere(oA)===!1)return;Ec.copy(s).invert(),tr.copy(e.ray).applyMatrix4(Ec);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,l=this.isLineSegments?2:1,c=i.index,g=i.attributes.position;if(c!==null){let u=Math.max(0,A.start),p=Math.min(c.count,A.start+A.count);for(let C=u,f=p-1;C<f;C+=l){let d=c.getX(C),w=c.getX(C+1),B=aA(this,e,tr,a,d,w,C);B&&t.push(B)}if(this.isLineLoop){let C=c.getX(p-1),f=c.getX(u),d=aA(this,e,tr,a,C,f,p-1);d&&t.push(d)}}else{let u=Math.max(0,A.start),p=Math.min(g.count,A.start+A.count);for(let C=u,f=p-1;C<f;C+=l){let d=aA(this,e,tr,a,C,C+1,C);d&&t.push(d)}if(this.isLineLoop){let C=aA(this,e,tr,a,p-1,u,p-1);C&&t.push(C)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,A=s.length;r<A;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function aA(n,e,t,i,s,r,A){let o=n.geometry.attributes.position;if(BA.fromBufferAttribute(o,s),wA.fromBufferAttribute(o,r),t.distanceSqToSegment(BA,wA,Ta,Dc)>i)return;Ta.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Ta);if(!(l<e.near||l>e.far))return{distance:l,point:Dc.clone().applyMatrix4(n.matrixWorld),index:A,face:null,faceIndex:null,barycoord:null,object:n}}var Tc=new P,Fc=new P,zi=class extends ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Tc.fromBufferAttribute(t,s),Fc.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Tc.distanceTo(Fc);e.setAttribute("lineDistance",new Ut(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ur=class extends Jt{constructor(e,t,i=xi,s,r,A,o=Qt,a=Qt,l,c=ms,h=1){if(c!==ms&&c!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:e,height:t,depth:h};super(g,s,r,A,o,a,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},dr=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var lA=new P,cA=new P,Fa=new P,hA=new ei,Ss=class extends Nt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(fs*t),A=e.getIndex(),o=e.getAttribute("position"),a=A?A.count:o.count,l=[0,0,0],c=["a","b","c"],h=new Array(3),g={},u=[];for(let p=0;p<a;p+=3){A?(l[0]=A.getX(p),l[1]=A.getX(p+1),l[2]=A.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);let{a:C,b:f,c:d}=hA;if(C.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),d.fromBufferAttribute(o,l[2]),hA.getNormal(Fa),h[0]=`${Math.round(C.x*s)},${Math.round(C.y*s)},${Math.round(C.z*s)}`,h[1]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,h[2]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let w=0;w<3;w++){let B=(w+1)%3,v=h[w],D=h[B],E=hA[c[w]],b=hA[c[B]],U=`${v}_${D}`,_=`${D}_${v}`;_ in g&&g[_]?(Fa.dot(g[_].normal)<=r&&(u.push(E.x,E.y,E.z),u.push(b.x,b.y,b.z)),g[_]=null):U in g||(g[U]={index0:l[w],index1:l[B],normal:Fa.clone()})}}for(let p in g)if(g[p]){let{index0:C,index1:f}=g[p];lA.fromBufferAttribute(o,C),cA.fromBufferAttribute(o,f),u.push(lA.x,lA.y,lA.z),u.push(cA.x,cA.y,cA.z)}this.setAttribute("position",new Ut(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Vi=class n extends Nt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,A=t/2,o=Math.floor(i),a=Math.floor(s),l=o+1,c=a+1,h=e/o,g=t/a,u=[],p=[],C=[],f=[];for(let d=0;d<c;d++){let w=d*g-A;for(let B=0;B<l;B++){let v=B*h-r;p.push(v,-w,0),C.push(0,0,1),f.push(B/o),f.push(1-d/a)}}for(let d=0;d<a;d++)for(let w=0;w<o;w++){let B=w+l*d,v=w+l*(d+1),D=w+1+l*(d+1),E=w+1+l*d;u.push(B,v,E),u.push(v,D,E)}this.setIndex(u),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(C,3)),this.setAttribute("uv",new Ut(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var fr=class extends Vn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ge(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var bs=class extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var SA=class extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bA=class extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gA(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function wu(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Qi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let A;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}A=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let a=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=r,r=t[--i-1],e>=r)break e}A=i,i=0;break t}break n}for(;i<A;){let o=i+A>>>1;e<t[o]?A=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let A=0;A!==s;++A)t[A]=i[r+A];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},EA=class extends Qi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:La,endingEnd:La}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,A=e+1,o=s[r],a=s[A];if(o===void 0)switch(this.getSettings_().endingStart){case Pa:r=e,o=2*t-i;break;case Ua:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(a===void 0)switch(this.getSettings_().endingEnd){case Pa:A=e,a=2*i-t;break;case Ua:A=1,a=i+s[1]-s[0];break;default:A=e-1,a=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-i),this._offsetPrev=r*c,this._offsetNext=A*c}interpolate_(e,t,i,s){let r=this.resultBuffer,A=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,g=this._weightPrev,u=this._weightNext,p=(i-t)/(s-t),C=p*p,f=C*p,d=-g*f+2*g*C-g*p,w=(1+g)*f+(-1.5-2*g)*C+(-.5+g)*p+1,B=(-1-u)*f+(1.5+u)*C+.5*p,v=u*f-u*C;for(let D=0;D!==o;++D)r[D]=d*A[c+D]+w*A[l+D]+B*A[a+D]+v*A[h+D];return r}},DA=class extends Qi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,A=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(i-t)/(s-t),h=1-c;for(let g=0;g!==o;++g)r[g]=A[l+g]*h+A[a+g]*c;return r}},TA=class extends Qi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},dn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gA(t,this.TimeBufferType),this.values=gA(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:gA(e.times,Array),values:gA(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new TA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new DA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new EA(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ir:t=this.InterpolantFactoryMethodDiscrete;break;case IA:t=this.InterpolantFactoryMethodLinear;break;case uA:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return IA;case this.InterpolantFactoryMethodSmooth:return uA}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,A=s-1;for(;r!==s&&i[r]<e;)++r;for(;A!==-1&&i[A]>t;)--A;if(++A,r!==0||A!==s){r>=A&&(A=Math.max(A,1),r=A-1);let o=this.getValueSize();this.times=i.slice(r,A),this.values=this.values.slice(r*o,A*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let A=null;for(let o=0;o!==r;o++){let a=i[o];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(A!==null&&A>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,A),e=!1;break}A=a}if(s!==void 0&&wu(s))for(let o=0,a=s.length;o!==a;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===uA,r=e.length-1,A=1;for(let o=1;o<r;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(s)a=!0;else{let h=o*i,g=h-i,u=h+i;for(let p=0;p!==i;++p){let C=t[h+p];if(C!==t[g+p]||C!==t[u+p]){a=!0;break}}}if(a){if(o!==A){e[A]=e[o];let h=o*i,g=A*i;for(let u=0;u!==i;++u)t[g+u]=t[h+u]}++A}}if(r>0){e[A]=e[r];for(let o=r*i,a=A*i,l=0;l!==i;++l)t[a+l]=t[o+l];++A}return A!==e.length?(this.times=e.slice(0,A),this.values=t.slice(0,A*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=IA;var yi=class extends dn{constructor(e,t,i){super(e,t,i)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=ir;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var FA=class extends dn{constructor(e,t,i,s){super(e,t,i,s)}};FA.prototype.ValueTypeName="color";var RA=class extends dn{constructor(e,t,i,s){super(e,t,i,s)}};RA.prototype.ValueTypeName="number";var LA=class extends Qi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,A=this.sampleValues,o=this.valueSize,a=(i-t)/(s-t),l=e*o;for(let c=l+o;l!==c;l+=4)_n.slerpFlat(r,0,A,l-o,A,l,a);return r}},pr=class extends dn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new LA(this.times,this.values,this.getValueSize(),e)}};pr.prototype.ValueTypeName="quaternion";pr.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends dn{constructor(e,t,i){super(e,t,i)}};_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=ir;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var PA=class extends dn{constructor(e,t,i,s){super(e,t,i,s)}};PA.prototype.ValueTypeName="vector";var dA={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},UA=class{constructor(e,t,i){let s=this,r=!1,A=0,o=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,A,o),r=!0},this.itemEnd=function(c){A++,s.onProgress!==void 0&&s.onProgress(c,A,o),A===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return a?a(c):c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,g=l.length;h<g;h+=2){let u=l[h],p=l[h+1];if(u.global&&(u.lastIndex=0),u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},bh=new UA,Es=class{constructor(e){this.manager=e!==void 0?e:bh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Es.DEFAULT_MATERIAL_NAME="__DEFAULT";var us=new WeakMap,NA=class extends Es{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,A=dA.get(`image:${e}`);if(A!==void 0){if(A.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(A),r.manager.itemEnd(e)},0);else{let h=us.get(A);h===void 0&&(h=[],us.set(A,h)),h.push({onLoad:t,onError:s})}return A}let o=Is("img");function a(){c(),t&&t(this);let h=us.get(this)||[];for(let g=0;g<h.length;g++){let u=h[g];u.onLoad&&u.onLoad(this)}us.delete(this),r.manager.itemEnd(e)}function l(h){c(),s&&s(h),dA.remove(`image:${e}`);let g=us.get(this)||[];for(let u=0;u<g.length;u++){let p=g[u];p.onError&&p.onError(h)}us.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){o.removeEventListener("load",a,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",a,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),dA.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var mr=class extends Es{constructor(e){super(e)}load(e,t,i,s){let r=new Jt,A=new NA(this.manager);return A.setCrossOrigin(this.crossOrigin),A.setPath(this.path),A.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Cr=class extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ir=class extends Cr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ra=new rt,Rc=new P,Lc=new P,Ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Rc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rc),Lc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lc),t.updateMatrixWorld(),Ra.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ra,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ra)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var yr=class extends lr{constructor(e=-1,t=1,i=1,s=-1,r=.1,A=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=A,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,A){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=A,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,A=i+e,o=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,A=r+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,A,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ka=class extends Ga{constructor(){super(new yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_r=class extends Cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new ka}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var HA=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var cl="\\[\\]\\.:\\/",Su=new RegExp("["+cl+"]","g"),hl="[^"+cl+"]",bu="[^"+cl.replace("\\.","")+"]",Eu=/((?:WC+[\/:])*)/.source.replace("WC",hl),Du=/(WCOD+)?/.source.replace("WCOD",bu),Tu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hl),Fu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hl),Ru=new RegExp("^"+Eu+Du+Tu+Fu+"$"),Lu=["material","materials","bones","map"],Oa=class{constructor(e,t,i){let s=i||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},at=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Su,"")}static parseTrackName(e){let t=Ru.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Lu.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let A=0;A<r.length;A++){let o=r[A];if(o.name===t||o.uuid===t)return o;let a=i(o.children);if(a)return a}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let A=e[s];if(A===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}a=this.BindingType.ArrayElement,this.resolvedProperty=A,this.propertyIndex=r}else A.fromArray!==void 0&&A.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=A):Array.isArray(A)?(a=this.BindingType.EntireArray,this.resolvedProperty=A):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=Oa;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var SI=new Float32Array(1);var Pc=new rt,vr=class{constructor(e,t,i=0,s=1/0){this.ray=new mi(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new vs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pc),this}intersectObject(e,t=!0,i=[]){return za(e,this,i,t),i.sort(Uc),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)za(e[s],this,i,t);return i.sort(Uc),i}};function Uc(n,e){return n.distance-e.distance}function za(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let A=0,o=r.length;A<o;A++)za(r[A],e,t,!0)}}var Ds=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Mr=class extends On{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function gl(n,e,t,i){let s=Pu(i);switch(t){case el:return n*e;case nl:return n*e/s.components*s.byteLength;case jA:return n*e/s.components*s.byteLength;case il:return n*e*2/s.components*s.byteLength;case $A:return n*e*2/s.components*s.byteLength;case tl:return n*e*3/s.components*s.byteLength;case Ht:return n*e*4/s.components*s.byteLength;case eo:return n*e*4/s.components*s.byteLength;case Sr:case br:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Er:case Dr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case no:case so:return Math.max(n,16)*Math.max(e,8)/4;case to:case io:return Math.max(n,8)*Math.max(e,8)/2;case ro:case Ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case co:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ho:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case go:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case uo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case po:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case mo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Co:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Io:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _o:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case vo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Mo:case xo:case Bo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wo:case So:return Math.ceil(n/4)*Math.ceil(e/4)*8;case bo:case Eo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pu(n){switch(n){case Rn:case Ja:return{byteLength:1,components:1};case Ts:case Za:case Fs:return{byteLength:2,components:1};case JA:case ZA:return{byteLength:2,components:4};case xi:case YA:case Kn:return{byteLength:4,components:1};case ja:case $a:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function jh(){let n=null,e=!1,t=null,i=null;function s(r,A){t(r,A),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Nu(n){let e=new WeakMap;function t(o,a){let l=o.array,c=o.usage,h=l.byteLength,g=n.createBuffer();n.bindBuffer(a,g),n.bufferData(a,l,c),o.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:g,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,a,l){let c=a.array,h=a.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,c);else{h.sort((u,p)=>u.start-p.start);let g=0;for(let u=1;u<h.length;u++){let p=h[g],C=h[u];C.start<=p.start+p.count+1?p.count=Math.max(p.count,C.start+C.count-p.start):(++g,h[g]=C)}h.length=g+1;for(let u=0,p=h.length;u<p;u++){let C=h[u];n.bufferSubData(l,C.start*c.BYTES_PER_ELEMENT,c,C.start,C.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let a=e.get(o);a&&(n.deleteBuffer(a.buffer),e.delete(o))}function A(o,a){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,a));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,a),l.version=o.version}}return{get:s,remove:r,update:A}}var Hu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gu=`#ifdef USE_ALPHAHASH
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
#endif`,ku=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ou=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qu=`#ifdef USE_AOMAP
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
#endif`,Ku=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wu=`#ifdef USE_BATCHING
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
#endif`,qu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ju=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zu=`#ifdef USE_IRIDESCENCE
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
#endif`,ju=`#ifdef USE_BUMPMAP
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
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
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
#endif`,od=`#define PI 3.141592653589793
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
} // validated`,ad=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ld=`vec3 transformedNormal = objectNormal;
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
#endif`,cd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",fd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Id=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yd=`#ifdef USE_ENVMAP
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
#endif`,_d=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Md=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bd=`#ifdef USE_GRADIENTMAP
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
}`,wd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ed=`uniform bool receiveShadow;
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
#endif`,Dd=`#ifdef USE_ENVMAP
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
#endif`,Td=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pd=`PhysicalMaterial material;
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
#endif`,Ud=`struct PhysicalMaterial {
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
}`,Nd=`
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
#endif`,Hd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Od=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qd=`#if defined( USE_POINTS_UV )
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
#endif`,Xd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$d=`#ifdef USE_MORPHTARGETS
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
#endif`,ef=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Af=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,of=`#ifdef USE_NORMALMAP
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
#endif`,af=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,df=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ff=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,If=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mf=`float getShadowMask() {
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
}`,xf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bf=`#ifdef USE_SKINNING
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
#endif`,wf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sf=`#ifdef USE_SKINNING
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
#endif`,bf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ef=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Df=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ff=`#ifdef USE_TRANSMISSION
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
#endif`,Rf=`#ifdef USE_TRANSMISSION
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
#endif`,Lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gf=`uniform sampler2D t2D;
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
}`,kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Of=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qf=`#include <common>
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
}`,Kf=`#if DEPTH_PACKING == 3200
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
}`,Wf=`#define DISTANCE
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
}`,qf=`#define DISTANCE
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
}`,Xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jf=`uniform float scale;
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
}`,Zf=`uniform vec3 diffuse;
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
}`,jf=`#include <common>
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
}`,$f=`uniform vec3 diffuse;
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
}`,ep=`#define LAMBERT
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
}`,tp=`#define LAMBERT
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
}`,np=`#define MATCAP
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
}`,ip=`#define MATCAP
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
}`,sp=`#define NORMAL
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
}`,rp=`#define NORMAL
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
}`,Ap=`#define PHONG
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
}`,op=`#define PHONG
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
}`,ap=`#define STANDARD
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
}`,lp=`#define STANDARD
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
}`,cp=`#define TOON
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
}`,hp=`#define TOON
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
}`,gp=`uniform float size;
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
}`,up=`uniform vec3 diffuse;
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
}`,dp=`#include <common>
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
}`,fp=`uniform vec3 color;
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
}`,pp=`uniform float rotation;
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
}`,mp=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:Hu,alphahash_pars_fragment:Gu,alphamap_fragment:ku,alphamap_pars_fragment:Ou,alphatest_fragment:zu,alphatest_pars_fragment:Vu,aomap_fragment:Qu,aomap_pars_fragment:Ku,batching_pars_vertex:Wu,batching_vertex:qu,begin_vertex:Xu,beginnormal_vertex:Yu,bsdfs:Ju,iridescence_fragment:Zu,bumpmap_pars_fragment:ju,clipping_planes_fragment:$u,clipping_planes_pars_fragment:ed,clipping_planes_pars_vertex:td,clipping_planes_vertex:nd,color_fragment:id,color_pars_fragment:sd,color_pars_vertex:rd,color_vertex:Ad,common:od,cube_uv_reflection_fragment:ad,defaultnormal_vertex:ld,displacementmap_pars_vertex:cd,displacementmap_vertex:hd,emissivemap_fragment:gd,emissivemap_pars_fragment:ud,colorspace_fragment:dd,colorspace_pars_fragment:fd,envmap_fragment:pd,envmap_common_pars_fragment:md,envmap_pars_fragment:Cd,envmap_pars_vertex:Id,envmap_physical_pars_fragment:Dd,envmap_vertex:yd,fog_vertex:_d,fog_pars_vertex:vd,fog_fragment:Md,fog_pars_fragment:xd,gradientmap_pars_fragment:Bd,lightmap_pars_fragment:wd,lights_lambert_fragment:Sd,lights_lambert_pars_fragment:bd,lights_pars_begin:Ed,lights_toon_fragment:Td,lights_toon_pars_fragment:Fd,lights_phong_fragment:Rd,lights_phong_pars_fragment:Ld,lights_physical_fragment:Pd,lights_physical_pars_fragment:Ud,lights_fragment_begin:Nd,lights_fragment_maps:Hd,lights_fragment_end:Gd,logdepthbuf_fragment:kd,logdepthbuf_pars_fragment:Od,logdepthbuf_pars_vertex:zd,logdepthbuf_vertex:Vd,map_fragment:Qd,map_pars_fragment:Kd,map_particle_fragment:Wd,map_particle_pars_fragment:qd,metalnessmap_fragment:Xd,metalnessmap_pars_fragment:Yd,morphinstance_vertex:Jd,morphcolor_vertex:Zd,morphnormal_vertex:jd,morphtarget_pars_vertex:$d,morphtarget_vertex:ef,normal_fragment_begin:tf,normal_fragment_maps:nf,normal_pars_fragment:sf,normal_pars_vertex:rf,normal_vertex:Af,normalmap_pars_fragment:of,clearcoat_normal_fragment_begin:af,clearcoat_normal_fragment_maps:lf,clearcoat_pars_fragment:cf,iridescence_pars_fragment:hf,opaque_fragment:gf,packing:uf,premultiplied_alpha_fragment:df,project_vertex:ff,dithering_fragment:pf,dithering_pars_fragment:mf,roughnessmap_fragment:Cf,roughnessmap_pars_fragment:If,shadowmap_pars_fragment:yf,shadowmap_pars_vertex:_f,shadowmap_vertex:vf,shadowmask_pars_fragment:Mf,skinbase_vertex:xf,skinning_pars_vertex:Bf,skinning_vertex:wf,skinnormal_vertex:Sf,specularmap_fragment:bf,specularmap_pars_fragment:Ef,tonemapping_fragment:Df,tonemapping_pars_fragment:Tf,transmission_fragment:Ff,transmission_pars_fragment:Rf,uv_pars_fragment:Lf,uv_pars_vertex:Pf,uv_vertex:Uf,worldpos_vertex:Nf,background_vert:Hf,background_frag:Gf,backgroundCube_vert:kf,backgroundCube_frag:Of,cube_vert:zf,cube_frag:Vf,depth_vert:Qf,depth_frag:Kf,distanceRGBA_vert:Wf,distanceRGBA_frag:qf,equirect_vert:Xf,equirect_frag:Yf,linedashed_vert:Jf,linedashed_frag:Zf,meshbasic_vert:jf,meshbasic_frag:$f,meshlambert_vert:ep,meshlambert_frag:tp,meshmatcap_vert:np,meshmatcap_frag:ip,meshnormal_vert:sp,meshnormal_frag:rp,meshphong_vert:Ap,meshphong_frag:op,meshphysical_vert:ap,meshphysical_frag:lp,meshtoon_vert:cp,meshtoon_frag:hp,points_vert:gp,points_frag:up,shadow_vert:dp,shadow_frag:fp,sprite_vert:pp,sprite_frag:mp},Ae={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Wn={basic:{uniforms:Kt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Kt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Kt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Kt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Kt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Kt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Kt([Ae.points,Ae.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Kt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Kt([Ae.common,Ae.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Kt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Kt([Ae.sprite,Ae.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:Kt([Ae.common,Ae.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:Kt([Ae.lights,Ae.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Wn.physical={uniforms:Kt([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Do={r:0,b:0,g:0},Xi=new Tn,Cp=new rt;function Ip(n,e,t,i,s,r,A){let o=new Ge(0),a=r===!0?0:1,l,c,h=null,g=0,u=null;function p(B){let v=B.isScene===!0?B.background:null;return v&&v.isTexture&&(v=(B.backgroundBlurriness>0?t:e).get(v)),v}function C(B){let v=!1,D=p(B);D===null?d(o,a):D&&D.isColor&&(d(D,1),v=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,A):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,A),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(B,v){let D=p(v);D&&(D.isCubeTexture||D.mapping===Br)?(c===void 0&&(c=new Tt(new Ms(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:qi(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,b,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Xi.copy(v.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),c.material.uniforms.envMap.value=D,c.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cp.makeRotationFromEuler(Xi)),c.material.toneMapped=Je.getTransfer(D.colorSpace)!==et,(h!==D||g!==D.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=D,g=D.version,u=n.toneMapping),c.layers.enableAll(),B.unshift(c,c.geometry,c.material,0,0,null)):D&&D.isTexture&&(l===void 0&&(l=new Tt(new Vi(2,2),new Fn({name:"BackgroundMaterial",uniforms:qi(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=D,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Je.getTransfer(D.colorSpace)!==et,D.matrixAutoUpdate===!0&&D.updateMatrix(),l.material.uniforms.uvTransform.value.copy(D.matrix),(h!==D||g!==D.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=D,g=D.version,u=n.toneMapping),l.layers.enableAll(),B.unshift(l,l.geometry,l.material,0,0,null))}function d(B,v){B.getRGB(Do,ll(n)),i.buffers.color.setClear(Do.r,Do.g,Do.b,v,A)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(B,v=1){o.set(B),a=v,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(B){a=B,d(o,a)},render:C,addToRenderList:f,dispose:w}}function yp(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=g(null),r=s,A=!1;function o(y,F,H,V,q){let Y=!1,K=h(V,H,F);r!==K&&(r=K,l(r.object)),Y=u(y,V,H,q),Y&&p(y,V,H,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(Y||A)&&(A=!1,v(y,F,H,V),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function a(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function c(y){return n.deleteVertexArray(y)}function h(y,F,H){let V=H.wireframe===!0,q=i[y.id];q===void 0&&(q={},i[y.id]=q);let Y=q[F.id];Y===void 0&&(Y={},q[F.id]=Y);let K=Y[V];return K===void 0&&(K=g(a()),Y[V]=K),K}function g(y){let F=[],H=[],V=[];for(let q=0;q<t;q++)F[q]=0,H[q]=0,V[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:V,object:y,attributes:{},index:null}}function u(y,F,H,V){let q=r.attributes,Y=F.attributes,K=0,j=H.getAttributes();for(let O in j)if(j[O].location>=0){let ce=q[O],Ce=Y[O];if(Ce===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(Ce=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(Ce=y.instanceColor)),ce===void 0||ce.attribute!==Ce||Ce&&ce.data!==Ce.data)return!0;K++}return r.attributesNum!==K||r.index!==V}function p(y,F,H,V){let q={},Y=F.attributes,K=0,j=H.getAttributes();for(let O in j)if(j[O].location>=0){let ce=Y[O];ce===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(ce=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(ce=y.instanceColor));let Ce={};Ce.attribute=ce,ce&&ce.data&&(Ce.data=ce.data),q[O]=Ce,K++}r.attributes=q,r.attributesNum=K,r.index=V}function C(){let y=r.newAttributes;for(let F=0,H=y.length;F<H;F++)y[F]=0}function f(y){d(y,0)}function d(y,F){let H=r.newAttributes,V=r.enabledAttributes,q=r.attributeDivisors;H[y]=1,V[y]===0&&(n.enableVertexAttribArray(y),V[y]=1),q[y]!==F&&(n.vertexAttribDivisor(y,F),q[y]=F)}function w(){let y=r.newAttributes,F=r.enabledAttributes;for(let H=0,V=F.length;H<V;H++)F[H]!==y[H]&&(n.disableVertexAttribArray(H),F[H]=0)}function B(y,F,H,V,q,Y,K){K===!0?n.vertexAttribIPointer(y,F,H,q,Y):n.vertexAttribPointer(y,F,H,V,q,Y)}function v(y,F,H,V){C();let q=V.attributes,Y=H.getAttributes(),K=F.defaultAttributeValues;for(let j in Y){let O=Y[j];if(O.location>=0){let re=q[j];if(re===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(re=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(re=y.instanceColor)),re!==void 0){let ce=re.normalized,Ce=re.itemSize,Oe=e.get(re);if(Oe===void 0)continue;let $e=Oe.buffer,it=Oe.type,Ye=Oe.bytesPerElement,W=it===n.INT||it===n.UNSIGNED_INT||re.gpuType===YA;if(re.isInterleavedBufferAttribute){let J=re.data,ge=J.stride,Ee=re.offset;if(J.isInstancedInterleavedBuffer){for(let we=0;we<O.locationSize;we++)d(O.location+we,J.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let we=0;we<O.locationSize;we++)f(O.location+we);n.bindBuffer(n.ARRAY_BUFFER,$e);for(let we=0;we<O.locationSize;we++)B(O.location+we,Ce/O.locationSize,it,ce,ge*Ye,(Ee+Ce/O.locationSize*we)*Ye,W)}else{if(re.isInstancedBufferAttribute){for(let J=0;J<O.locationSize;J++)d(O.location+J,re.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let J=0;J<O.locationSize;J++)f(O.location+J);n.bindBuffer(n.ARRAY_BUFFER,$e);for(let J=0;J<O.locationSize;J++)B(O.location+J,Ce/O.locationSize,it,ce,Ce*Ye,Ce/O.locationSize*J*Ye,W)}}else if(K!==void 0){let ce=K[j];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(O.location,ce);break;case 3:n.vertexAttrib3fv(O.location,ce);break;case 4:n.vertexAttrib4fv(O.location,ce);break;default:n.vertexAttrib1fv(O.location,ce)}}}}w()}function D(){U();for(let y in i){let F=i[y];for(let H in F){let V=F[H];for(let q in V)c(V[q].object),delete V[q];delete F[H]}delete i[y]}}function E(y){if(i[y.id]===void 0)return;let F=i[y.id];for(let H in F){let V=F[H];for(let q in V)c(V[q].object),delete V[q];delete F[H]}delete i[y.id]}function b(y){for(let F in i){let H=i[F];if(H[y.id]===void 0)continue;let V=H[y.id];for(let q in V)c(V[q].object),delete V[q];delete H[y.id]}}function U(){_(),A=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:_,dispose:D,releaseStatesOfGeometry:E,releaseStatesOfProgram:b,initAttributes:C,enableAttribute:f,disableUnusedAttributes:w}}function _p(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function A(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,i,1)}function a(l,c,h,g){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<l.length;p++)A(l[p],c[p],g[p]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,c,0,g,0,h);let p=0;for(let C=0;C<h;C++)p+=c[C]*g[C];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=A,this.renderMultiDraw=o,this.renderMultiDrawInstances=a}function vp(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function A(b){return!(b!==Ht&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let U=b===Fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Rn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Kn&&!U)}function a(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=a(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let h=t.logarithmicDepthBuffer===!0,g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),B=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=p>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:A,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:g,maxTextures:u,maxVertexTextures:p,maxTextureSize:C,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:w,maxVaryings:B,maxFragmentUniforms:v,vertexTextures:D,maxSamples:E}}function Mp(n){let e=this,t=null,i=0,s=!1,r=!1,A=new yn,o=new He,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,g){let u=h.length!==0||g||i!==0||s;return s=g,i=h.length,u},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,g){t=c(h,g,0)},this.setState=function(h,g,u){let p=h.clippingPlanes,C=h.clipIntersection,f=h.clipShadows,d=n.get(h);if(!s||p===null||p.length===0||r&&!f)r?c(null):l();else{let w=r?0:i,B=w*4,v=d.clippingState||null;a.value=v,v=c(p,g,B,u);for(let D=0;D!==B;++D)v[D]=t[D];d.clippingState=v,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=w}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,g,u,p){let C=h!==null?h.length:0,f=null;if(C!==0){if(f=a.value,p!==!0||f===null){let d=u+C*4,w=g.matrixWorldInverse;o.getNormalMatrix(w),(f===null||f.length<d)&&(f=new Float32Array(d));for(let B=0,v=u;B!==C;++B,v+=4)A.copy(h[B]).applyMatrix4(w,o),A.normal.toArray(f,v),f[v+3]=A.constant}a.value=f,a.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,f}}function xp(n){let e=new WeakMap;function t(A,o){return o===WA?A.mapping=Ki:o===qA&&(A.mapping=Wi),A}function i(A){if(A&&A.isTexture){let o=A.mapping;if(o===WA||o===qA)if(e.has(A)){let a=e.get(A).texture;return t(a,A.mapping)}else{let a=A.image;if(a&&a.height>0){let l=new xA(a.height);return l.fromEquirectangularTexture(n,A),e.set(A,l),A.addEventListener("dispose",s),t(l.texture,A.mapping)}else return null}}return A}function s(A){let o=A.target;o.removeEventListener("dispose",s);let a=e.get(o);a!==void 0&&(e.delete(o),a.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ns=4,Eh=[.125,.215,.35,.446,.526,.582],Zi=20,ul=new yr,Dh=new Ge,dl=null,fl=0,pl=0,ml=!1,Ji=(1+Math.sqrt(5))/2,Us=1/Ji,Th=[new P(-Ji,Us,0),new P(Ji,Us,0),new P(-Us,0,Ji),new P(Us,0,Ji),new P(0,Ji,-Us),new P(0,Ji,Us),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Bp=new P,Ro=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:A=256,position:o=Bp}=r;dl=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(A);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,s,a,o),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(dl,fl,pl),this._renderer.xr.enabled=ml,e.scissorTest=!1,To(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ki||e.mapping===Wi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dl=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:Fs,format:Ht,colorSpace:ki,depthBuffer:!1},s=Fh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wp(r)),this._blurMaterial=Sp(r,e,t)}return s}_compileMaterial(e){let t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,ul)}_sceneToCubeUV(e,t,i,s,r){let a=new Vt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,g=h.autoClear,u=h.toneMapping;h.getClearColor(Dh),h.toneMapping=ri,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let C=new Ci({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),f=new Tt(new Ms,C),d=!1,w=e.background;w?w.isColor&&(C.color.copy(w),e.background=null,d=!0):(C.color.copy(Dh),d=!0);for(let B=0;B<6;B++){let v=B%3;v===0?(a.up.set(0,l[B],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x+c[B],r.y,r.z)):v===1?(a.up.set(0,0,l[B]),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y+c[B],r.z)):(a.up.set(0,l[B],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y,r.z+c[B]));let D=this._cubeSize;To(s,v*D,B>2?D:0,D,D),h.setRenderTarget(s),d&&h.render(f,a),h.render(e,a)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=u,h.autoClear=g,e.background=w}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ki||e.mapping===Wi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rh());let r=s?this._cubemapMaterial:this._equirectMaterial,A=new Tt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let a=this._cubeSize;To(t,0,0,3*a,2*a),i.setRenderTarget(t),i.render(A,ul)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let A=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Th[(s-r-1)%Th.length];this._blur(e,r-1,r,A,o)}t.autoClear=i}_blur(e,t,i,s,r){let A=this._pingPongRenderTarget;this._halfBlur(e,A,t,i,s,"latitudinal",r),this._halfBlur(A,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,A,o){let a=this._renderer,l=this._blurMaterial;A!=="latitudinal"&&A!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new Tt(this._lodPlanes[s],l),g=l.uniforms,u=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Zi-1),C=r/p,f=isFinite(r)?1+Math.floor(c*C):Zi;f>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Zi}`);let d=[],w=0;for(let b=0;b<Zi;++b){let U=b/C,_=Math.exp(-U*U/2);d.push(_),b===0?w+=_:b<f&&(w+=2*_)}for(let b=0;b<d.length;b++)d[b]=d[b]/w;g.envMap.value=e.texture,g.samples.value=f,g.weights.value=d,g.latitudinal.value=A==="latitudinal",o&&(g.poleAxis.value=o);let{_lodMax:B}=this;g.dTheta.value=p,g.mipInt.value=B-i;let v=this._sizeLods[s],D=3*v*(s>B-Ns?s-B+Ns:0),E=4*(this._cubeSize-v);To(t,D,E,3*v,2*v),a.setRenderTarget(t),a.render(h,ul)}};function wp(n){let e=[],t=[],i=[],s=n,r=n-Ns+1+Eh.length;for(let A=0;A<r;A++){let o=Math.pow(2,s);t.push(o);let a=1/o;A>n-Ns?a=Eh[A-n+Ns-1]:A===0&&(a=0),i.push(a);let l=1/(o-2),c=-l,h=1+l,g=[c,c,h,c,h,h,c,c,h,h,c,h],u=6,p=6,C=3,f=2,d=1,w=new Float32Array(C*p*u),B=new Float32Array(f*p*u),v=new Float32Array(d*p*u);for(let E=0;E<u;E++){let b=E%3*2/3-1,U=E>2?0:-1,_=[b,U,0,b+2/3,U,0,b+2/3,U+1,0,b,U,0,b+2/3,U+1,0,b,U+1,0];w.set(_,C*p*E),B.set(g,f*p*E);let y=[E,E,E,E,E,E];v.set(y,d*p*E)}let D=new Nt;D.setAttribute("position",new It(w,C)),D.setAttribute("uv",new It(B,f)),D.setAttribute("faceIndex",new It(v,d)),e.push(D),s>Ns&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Fh(n,e,t){let i=new zn(n,e,t);return i.texture.mapping=Br,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function To(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Sp(n,e,t){let i=new Float32Array(Zi),s=new P(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Rh(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Lh(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Sl(){return`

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
	`}function bp(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let a=o.mapping,l=a===WA||a===qA,c=a===Ki||a===Wi;if(l||c){let h=e.get(o),g=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==g)return t===null&&(t=new Ro(n)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let u=o.image;return l&&u&&u.height>0||c&&u&&s(u)?(t===null&&(t=new Ro(n)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let a=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&a++;return a===l}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function A(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:A}}function Ep(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ys("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Dp(n,e,t,i){let s={},r=new WeakMap;function A(h){let g=h.target;g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",A),delete s[g.id];let u=r.get(g);u&&(e.remove(u),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function o(h,g){return s[g.id]===!0||(g.addEventListener("dispose",A),s[g.id]=!0,t.memory.geometries++),g}function a(h){let g=h.attributes;for(let u in g)e.update(g[u],n.ARRAY_BUFFER)}function l(h){let g=[],u=h.index,p=h.attributes.position,C=0;if(u!==null){let w=u.array;C=u.version;for(let B=0,v=w.length;B<v;B+=3){let D=w[B+0],E=w[B+1],b=w[B+2];g.push(D,E,E,b,b,D)}}else if(p!==void 0){let w=p.array;C=p.version;for(let B=0,v=w.length/3-1;B<v;B+=3){let D=B+0,E=B+1,b=B+2;g.push(D,E,E,b,b,D)}}else return;let f=new(al(g)?ar:or)(g,1);f.version=C;let d=r.get(h);d&&e.remove(d),r.set(h,f)}function c(h){let g=r.get(h);if(g){let u=h.index;u!==null&&g.version<u.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:a,getWireframeAttribute:c}}function Tp(n,e,t){let i;function s(g){i=g}let r,A;function o(g){r=g.type,A=g.bytesPerElement}function a(g,u){n.drawElements(i,u,r,g*A),t.update(u,i,1)}function l(g,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,g*A,p),t.update(u,i,p))}function c(g,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,g,0,p);let f=0;for(let d=0;d<p;d++)f+=u[d];t.update(f,i,1)}function h(g,u,p,C){if(p===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<g.length;d++)l(g[d]/A,u[d],C[d]);else{f.multiDrawElementsInstancedWEBGL(i,u,0,r,g,0,C,0,p);let d=0;for(let w=0;w<p;w++)d+=u[w]*C[w];t.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function Fp(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,A,o){switch(t.calls++,A){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",A);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Rp(n,e,t){let i=new WeakMap,s=new lt;function r(A,o,a){let l=A.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,g=i.get(o);if(g===void 0||g.count!==h){let _=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",_)};g!==void 0&&g.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,C=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],B=0;u===!0&&(B=1),p===!0&&(B=2),C===!0&&(B=3);let v=o.attributes.position.count*B,D=1;v>e.maxTextureSize&&(D=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*D*4*h),b=new Ar(E,v,D,h);b.type=Kn,b.needsUpdate=!0;let U=B*4;for(let y=0;y<h;y++){let F=f[y],H=d[y],V=w[y],q=v*D*4*y;for(let Y=0;Y<F.count;Y++){let K=Y*U;u===!0&&(s.fromBufferAttribute(F,Y),E[q+K+0]=s.x,E[q+K+1]=s.y,E[q+K+2]=s.z,E[q+K+3]=0),p===!0&&(s.fromBufferAttribute(H,Y),E[q+K+4]=s.x,E[q+K+5]=s.y,E[q+K+6]=s.z,E[q+K+7]=0),C===!0&&(s.fromBufferAttribute(V,Y),E[q+K+8]=s.x,E[q+K+9]=s.y,E[q+K+10]=s.z,E[q+K+11]=V.itemSize===4?s.w:1)}}g={count:h,texture:b,size:new Le(v,D)},i.set(o,g),o.addEventListener("dispose",_)}if(A.isInstancedMesh===!0&&A.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",A.morphTexture,t);else{let u=0;for(let C=0;C<l.length;C++)u+=l[C];let p=o.morphTargetsRelative?1:1-u;a.getUniforms().setValue(n,"morphTargetBaseInfluence",p),a.getUniforms().setValue(n,"morphTargetInfluences",l)}a.getUniforms().setValue(n,"morphTargetsTexture",g.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}return{update:r}}function Lp(n,e,t,i){let s=new WeakMap;function r(a){let l=i.render.frame,c=a.geometry,h=e.get(a,c);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),s.get(a)!==l&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),s.set(a,l))),a.isSkinnedMesh){let g=a.skeleton;s.get(g)!==l&&(g.update(),s.set(g,l))}return h}function A(){s=new WeakMap}function o(a){let l=a.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:A}}var $h=new Jt,Ph=new ur(1,1),eg=new Ar,tg=new vA,ng=new cr,Uh=[],Nh=[],Hh=new Float32Array(16),Gh=new Float32Array(9),kh=new Float32Array(4);function Gs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Uh[s];if(r===void 0&&(r=new Float32Array(s),Uh[s]=r),e!==0){i.toArray(r,0);for(let A=1,o=0;A!==e;++A)o+=t,n[A].toArray(r,o)}return r}function xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Po(n,e){let t=Nh[e];t===void 0&&(t=new Int32Array(e),Nh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Pp(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Up(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function Np(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function Hp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function Gp(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(xt(t,i))return;kh.set(i),n.uniformMatrix2fv(this.addr,!1,kh),Bt(t,i)}}function kp(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(xt(t,i))return;Gh.set(i),n.uniformMatrix3fv(this.addr,!1,Gh),Bt(t,i)}}function Op(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(xt(t,i))return;Hh.set(i),n.uniformMatrix4fv(this.addr,!1,Hh),Bt(t,i)}}function zp(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Vp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function Qp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function Kp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function Wp(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function qp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function Xp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function Yp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function Jp(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ph.compareFunction=rl,r=Ph):r=$h,t.setTexture2D(e||r,s)}function Zp(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||tg,s)}function jp(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ng,s)}function $p(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||eg,s)}function em(n){switch(n){case 5126:return Pp;case 35664:return Up;case 35665:return Np;case 35666:return Hp;case 35674:return Gp;case 35675:return kp;case 35676:return Op;case 5124:case 35670:return zp;case 35667:case 35671:return Vp;case 35668:case 35672:return Qp;case 35669:case 35673:return Kp;case 5125:return Wp;case 36294:return qp;case 36295:return Xp;case 36296:return Yp;case 35678:case 36198:case 36298:case 36306:case 35682:return Jp;case 35679:case 36299:case 36307:return Zp;case 35680:case 36300:case 36308:case 36293:return jp;case 36289:case 36303:case 36311:case 36292:return $p}}function tm(n,e){n.uniform1fv(this.addr,e)}function nm(n,e){let t=Gs(e,this.size,2);n.uniform2fv(this.addr,t)}function im(n,e){let t=Gs(e,this.size,3);n.uniform3fv(this.addr,t)}function sm(n,e){let t=Gs(e,this.size,4);n.uniform4fv(this.addr,t)}function rm(n,e){let t=Gs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Am(n,e){let t=Gs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function om(n,e){let t=Gs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function am(n,e){n.uniform1iv(this.addr,e)}function lm(n,e){n.uniform2iv(this.addr,e)}function cm(n,e){n.uniform3iv(this.addr,e)}function hm(n,e){n.uniform4iv(this.addr,e)}function gm(n,e){n.uniform1uiv(this.addr,e)}function um(n,e){n.uniform2uiv(this.addr,e)}function dm(n,e){n.uniform3uiv(this.addr,e)}function fm(n,e){n.uniform4uiv(this.addr,e)}function pm(n,e,t){let i=this.cache,s=e.length,r=Po(t,s);xt(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let A=0;A!==s;++A)t.setTexture2D(e[A]||$h,r[A])}function mm(n,e,t){let i=this.cache,s=e.length,r=Po(t,s);xt(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let A=0;A!==s;++A)t.setTexture3D(e[A]||tg,r[A])}function Cm(n,e,t){let i=this.cache,s=e.length,r=Po(t,s);xt(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let A=0;A!==s;++A)t.setTextureCube(e[A]||ng,r[A])}function Im(n,e,t){let i=this.cache,s=e.length,r=Po(t,s);xt(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let A=0;A!==s;++A)t.setTexture2DArray(e[A]||eg,r[A])}function ym(n){switch(n){case 5126:return tm;case 35664:return nm;case 35665:return im;case 35666:return sm;case 35674:return rm;case 35675:return Am;case 35676:return om;case 5124:case 35670:return am;case 35667:case 35671:return lm;case 35668:case 35672:return cm;case 35669:case 35673:return hm;case 5125:return gm;case 36294:return um;case 36295:return dm;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return mm;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return Im}}var Il=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=em(t.type)}},yl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ym(t.type)}},_l=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,A=s.length;r!==A;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Cl=/(\w+)(\])?(\[|\.)?/g;function Oh(n,e){n.seq.push(e),n.map[e.id]=e}function _m(n,e,t){let i=n.name,s=i.length;for(Cl.lastIndex=0;;){let r=Cl.exec(i),A=Cl.lastIndex,o=r[1],a=r[2]==="]",l=r[3];if(a&&(o=o|0),l===void 0||l==="["&&A+2===s){Oh(t,l===void 0?new Il(o,n,e):new yl(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new _l(o),Oh(t,h)),t=h}}}var Hs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),A=e.getUniformLocation(t,r.name);_m(r,A,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,A=t.length;r!==A;++r){let o=t[r],a=i[o.id];a.needsUpdate!==!1&&o.setValue(e,a.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let A=e[s];A.id in t&&i.push(A)}return i}};function zh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var vm=37297,Mm=0;function xm(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let A=s;A<r;A++){let o=A+1;i.push(`${o===e?">":" "} ${o}: ${t[A]}`)}return i.join(`
`)}var Vh=new He;function Bm(n){Je._getMatrix(Vh,Je.workingColorSpace,n);let e=`mat3( ${Vh.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(n)){case sr:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Qh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let A=/ERROR: 0:(\d+)/.exec(r);if(A){let o=parseInt(A[1]);return t.toUpperCase()+`

`+r+`

`+xm(n.getShaderSource(e),o)}else return r}function wm(n,e){let t=Bm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Sm(n,e){let t;switch(e){case Ah:t="Linear";break;case oh:t="Reinhard";break;case ah:t="Cineon";break;case lh:t="ACESFilmic";break;case hh:t="AgX";break;case gh:t="Neutral";break;case ch:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fo=new P;function bm(){Je.getLuminanceCoefficients(Fo);let n=Fo.x.toFixed(4),e=Fo.y.toFixed(4),t=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Em(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function Dm(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Tm(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),A=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[A]={type:r.type,location:n.getAttribLocation(e,A),locationSize:o}}return t}function Fr(n){return n!==""}function Kh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fm=/^[ \t]*#include +<([\w\d./]+)>/gm;function vl(n){return n.replace(Fm,Lm)}var Rm=new Map;function Lm(n,e){let t=Ve[e];if(t===void 0){let i=Rm.get(e);if(i!==void 0)t=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return vl(t)}var Pm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(n){return n.replace(Pm,Um)}function Um(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xh(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Nm(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xr?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Gc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Qn&&(e="SHADOWMAP_TYPE_VSM"),e}function Hm(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ki:case Wi:e="ENVMAP_TYPE_CUBE";break;case Br:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Gm(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Wi:e="ENVMAP_MODE_REFRACTION";break}return e}function km(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case qa:e="ENVMAP_BLENDING_MULTIPLY";break;case sh:e="ENVMAP_BLENDING_MIX";break;case rh:e="ENVMAP_BLENDING_ADD";break}return e}function Om(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function zm(n,e,t,i){let s=n.getContext(),r=t.defines,A=t.vertexShader,o=t.fragmentShader,a=Nm(t),l=Hm(t),c=Gm(t),h=km(t),g=Om(t),u=Em(t),p=Dm(r),C=s.createProgram(),f,d,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Fr).join(`
`),f.length>0&&(f+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Fr).join(`
`),d.length>0&&(d+=`
`)):(f=[Xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),d=[Xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?Ve.tonemapping_pars_fragment:"",t.toneMapping!==ri?Sm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,wm("linearToOutputTexel",t.outputColorSpace),bm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fr).join(`
`)),A=vl(A),A=Kh(A,t),A=Wh(A,t),o=vl(o),o=Kh(o,t),o=Wh(o,t),A=qh(A),o=qh(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,f=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,d=["#define varying in",t.glslVersion===Al?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let B=w+f+A,v=w+d+o,D=zh(s,s.VERTEX_SHADER,B),E=zh(s,s.FRAGMENT_SHADER,v);s.attachShader(C,D),s.attachShader(C,E),t.index0AttributeName!==void 0?s.bindAttribLocation(C,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(C,0,"position"),s.linkProgram(C);function b(F){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(C)||"",V=s.getShaderInfoLog(D)||"",q=s.getShaderInfoLog(E)||"",Y=H.trim(),K=V.trim(),j=q.trim(),O=!0,re=!0;if(s.getProgramParameter(C,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,C,D,E);else{let ce=Qh(s,D,"vertex"),Ce=Qh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(C,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+Y+`
`+ce+`
`+Ce)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(K===""||j==="")&&(re=!1);re&&(F.diagnostics={runnable:O,programLog:Y,vertexShader:{log:K,prefix:f},fragmentShader:{log:j,prefix:d}})}s.deleteShader(D),s.deleteShader(E),U=new Hs(s,C),_=Tm(s,C)}let U;this.getUniforms=function(){return U===void 0&&b(this),U};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(C,vm)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(C),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mm++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=D,this.fragmentShader=E,this}var Vm=0,Ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),A=this._getShaderCacheForMaterial(e);return A.has(s)===!1&&(A.add(s),s.usedTimes++),A.has(r)===!1&&(A.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new xl(e),t.set(e,i)),i}},xl=class{constructor(e){this.id=Vm++,this.code=e,this.usedTimes=0}};function Qm(n,e,t,i,s,r,A){let o=new vs,a=new Ml,l=new Set,c=[],h=s.logarithmicDepthBuffer,g=s.vertexTextures,u=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(_){return l.add(_),_===0?"uv":`uv${_}`}function f(_,y,F,H,V){let q=H.fog,Y=V.geometry,K=_.isMeshStandardMaterial?H.environment:null,j=(_.isMeshStandardMaterial?t:e).get(_.envMap||K),O=j&&j.mapping===Br?j.image.height:null,re=p[_.type];_.precision!==null&&(u=s.getMaxPrecision(_.precision),u!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let ce=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ce=ce!==void 0?ce.length:0,Oe=0;Y.morphAttributes.position!==void 0&&(Oe=1),Y.morphAttributes.normal!==void 0&&(Oe=2),Y.morphAttributes.color!==void 0&&(Oe=3);let $e,it,Ye,W;if(re){let je=Wn[re];$e=je.vertexShader,it=je.fragmentShader}else $e=_.vertexShader,it=_.fragmentShader,a.update(_),Ye=a.getVertexShaderID(_),W=a.getFragmentShaderID(_);let J=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Ee=V.isInstancedMesh===!0,we=V.isBatchedMesh===!0,Xe=!!_.map,kt=!!_.matcap,S=!!j,ht=!!_.aoMap,Ne=!!_.lightMap,Fe=!!_.bumpMap,Ie=!!_.normalMap,gt=!!_.displacementMap,ye=!!_.emissiveMap,ze=!!_.metalnessMap,Et=!!_.roughnessMap,Ct=_.anisotropy>0,M=_.clearcoat>0,m=_.dispersion>0,N=_.iridescence>0,Q=_.sheen>0,Z=_.transmission>0,z=Ct&&!!_.anisotropyMap,xe=M&&!!_.clearcoatMap,ie=M&&!!_.clearcoatNormalMap,_e=M&&!!_.clearcoatRoughnessMap,ve=N&&!!_.iridescenceMap,te=N&&!!_.iridescenceThicknessMap,le=Q&&!!_.sheenColorMap,Te=Q&&!!_.sheenRoughnessMap,Me=!!_.specularMap,oe=!!_.specularColorMap,ke=!!_.specularIntensityMap,T=Z&&!!_.transmissionMap,ne=Z&&!!_.thicknessMap,se=!!_.gradientMap,ue=!!_.alphaMap,$=_.alphaTest>0,X=!!_.alphaHash,pe=!!_.extensions,Ue=ri;_.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ue=n.toneMapping);let At={shaderID:re,shaderType:_.type,shaderName:_.name,vertexShader:$e,fragmentShader:it,defines:_.defines,customVertexShaderID:Ye,customFragmentShaderID:W,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:we,batchingColor:we&&V._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&V.instanceColor!==null,instancingMorph:Ee&&V.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ki,alphaToCoverage:!!_.alphaToCoverage,map:Xe,matcap:kt,envMap:S,envMapMode:S&&j.mapping,envMapCubeUVHeight:O,aoMap:ht,lightMap:Ne,bumpMap:Fe,normalMap:Ie,displacementMap:g&&gt,emissiveMap:ye,normalMapObjectSpace:Ie&&_.normalMapType===ph,normalMapTangentSpace:Ie&&_.normalMapType===sl,metalnessMap:ze,roughnessMap:Et,anisotropy:Ct,anisotropyMap:z,clearcoat:M,clearcoatMap:xe,clearcoatNormalMap:ie,clearcoatRoughnessMap:_e,dispersion:m,iridescence:N,iridescenceMap:ve,iridescenceThicknessMap:te,sheen:Q,sheenColorMap:le,sheenRoughnessMap:Te,specularMap:Me,specularColorMap:oe,specularIntensityMap:ke,transmission:Z,transmissionMap:T,thicknessMap:ne,gradientMap:se,opaque:_.transparent===!1&&_.blending===Hi&&_.alphaToCoverage===!1,alphaMap:ue,alphaTest:$,alphaHash:X,combine:_.combine,mapUv:Xe&&C(_.map.channel),aoMapUv:ht&&C(_.aoMap.channel),lightMapUv:Ne&&C(_.lightMap.channel),bumpMapUv:Fe&&C(_.bumpMap.channel),normalMapUv:Ie&&C(_.normalMap.channel),displacementMapUv:gt&&C(_.displacementMap.channel),emissiveMapUv:ye&&C(_.emissiveMap.channel),metalnessMapUv:ze&&C(_.metalnessMap.channel),roughnessMapUv:Et&&C(_.roughnessMap.channel),anisotropyMapUv:z&&C(_.anisotropyMap.channel),clearcoatMapUv:xe&&C(_.clearcoatMap.channel),clearcoatNormalMapUv:ie&&C(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&C(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&C(_.iridescenceMap.channel),iridescenceThicknessMapUv:te&&C(_.iridescenceThicknessMap.channel),sheenColorMapUv:le&&C(_.sheenColorMap.channel),sheenRoughnessMapUv:Te&&C(_.sheenRoughnessMap.channel),specularMapUv:Me&&C(_.specularMap.channel),specularColorMapUv:oe&&C(_.specularColorMap.channel),specularIntensityMapUv:ke&&C(_.specularIntensityMap.channel),transmissionMapUv:T&&C(_.transmissionMap.channel),thicknessMapUv:ne&&C(_.thicknessMap.channel),alphaMapUv:ue&&C(_.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Ie||Ct),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Y.attributes.uv&&(Xe||ue),fog:!!q,useFog:_.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ge,skinning:V.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Oe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:A.numPlanes,numClipIntersection:A.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Xe&&_.map.isVideoTexture===!0&&Je.getTransfer(_.map.colorSpace)===et,decodeVideoTextureEmissive:ye&&_.emissiveMap.isVideoTexture===!0&&Je.getTransfer(_.emissiveMap.colorSpace)===et,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===tn,flipSided:_.side===Zt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:pe&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&_.extensions.multiDraw===!0||we)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function d(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)y.push(F),y.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(w(y,_),B(y,_),y.push(n.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function w(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function B(_,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),_.push(o.mask)}function v(_){let y=p[_.type],F;if(y){let H=Wn[y];F=Sh.clone(H.uniforms)}else F=_.uniforms;return F}function D(_,y){let F;for(let H=0,V=c.length;H<V;H++){let q=c[H];if(q.cacheKey===y){F=q,++F.usedTimes;break}}return F===void 0&&(F=new zm(n,y,_,r),c.push(F)),F}function E(_){if(--_.usedTimes===0){let y=c.indexOf(_);c[y]=c[c.length-1],c.pop(),_.destroy()}}function b(_){a.remove(_)}function U(){a.dispose()}return{getParameters:f,getProgramCacheKey:d,getUniforms:v,acquireProgram:D,releaseProgram:E,releaseShaderCache:b,programs:c,dispose:U}}function Km(){let n=new WeakMap;function e(A){return n.has(A)}function t(A){let o=n.get(A);return o===void 0&&(o={},n.set(A,o)),o}function i(A){n.delete(A)}function s(A,o,a){n.get(A)[o]=a}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Wm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Yh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Jh(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function A(h,g,u,p,C,f){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:g,material:u,groupOrder:p,renderOrder:h.renderOrder,z:C,group:f},n[e]=d):(d.id=h.id,d.object=h,d.geometry=g,d.material=u,d.groupOrder=p,d.renderOrder=h.renderOrder,d.z=C,d.group=f),e++,d}function o(h,g,u,p,C,f){let d=A(h,g,u,p,C,f);u.transmission>0?i.push(d):u.transparent===!0?s.push(d):t.push(d)}function a(h,g,u,p,C,f){let d=A(h,g,u,p,C,f);u.transmission>0?i.unshift(d):u.transparent===!0?s.unshift(d):t.unshift(d)}function l(h,g){t.length>1&&t.sort(h||Wm),i.length>1&&i.sort(g||Yh),s.length>1&&s.sort(g||Yh)}function c(){for(let h=e,g=n.length;h<g;h++){let u=n[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:a,finish:c,sort:l}}function qm(){let n=new WeakMap;function e(i,s){let r=n.get(i),A;return r===void 0?(A=new Jh,n.set(i,[A])):s>=r.length?(A=new Jh,r.push(A)):A=r[s],A}function t(){n=new WeakMap}return{get:e,dispose:t}}function Xm(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ge};break;case"SpotLight":t={position:new P,direction:new P,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function Ym(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Jm=0;function Zm(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function jm(n){let e=new Xm,t=Ym(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);let s=new P,r=new rt,A=new rt;function o(l){let c=0,h=0,g=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let u=0,p=0,C=0,f=0,d=0,w=0,B=0,v=0,D=0,E=0,b=0;l.sort(Zm);for(let _=0,y=l.length;_<y;_++){let F=l[_],H=F.color,V=F.intensity,q=F.distance,Y=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)c+=H.r*V,h+=H.g*V,g+=H.b*V;else if(F.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(F.sh.coefficients[K],V);b++}else if(F.isDirectionalLight){let K=e.get(F);if(K.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let j=F.shadow,O=t.get(F);O.shadowIntensity=j.intensity,O.shadowBias=j.bias,O.shadowNormalBias=j.normalBias,O.shadowRadius=j.radius,O.shadowMapSize=j.mapSize,i.directionalShadow[u]=O,i.directionalShadowMap[u]=Y,i.directionalShadowMatrix[u]=F.shadow.matrix,w++}i.directional[u]=K,u++}else if(F.isSpotLight){let K=e.get(F);K.position.setFromMatrixPosition(F.matrixWorld),K.color.copy(H).multiplyScalar(V),K.distance=q,K.coneCos=Math.cos(F.angle),K.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),K.decay=F.decay,i.spot[C]=K;let j=F.shadow;if(F.map&&(i.spotLightMap[D]=F.map,D++,j.updateMatrices(F),F.castShadow&&E++),i.spotLightMatrix[C]=j.matrix,F.castShadow){let O=t.get(F);O.shadowIntensity=j.intensity,O.shadowBias=j.bias,O.shadowNormalBias=j.normalBias,O.shadowRadius=j.radius,O.shadowMapSize=j.mapSize,i.spotShadow[C]=O,i.spotShadowMap[C]=Y,v++}C++}else if(F.isRectAreaLight){let K=e.get(F);K.color.copy(H).multiplyScalar(V),K.halfWidth.set(F.width*.5,0,0),K.halfHeight.set(0,F.height*.5,0),i.rectArea[f]=K,f++}else if(F.isPointLight){let K=e.get(F);if(K.color.copy(F.color).multiplyScalar(F.intensity),K.distance=F.distance,K.decay=F.decay,F.castShadow){let j=F.shadow,O=t.get(F);O.shadowIntensity=j.intensity,O.shadowBias=j.bias,O.shadowNormalBias=j.normalBias,O.shadowRadius=j.radius,O.shadowMapSize=j.mapSize,O.shadowCameraNear=j.camera.near,O.shadowCameraFar=j.camera.far,i.pointShadow[p]=O,i.pointShadowMap[p]=Y,i.pointShadowMatrix[p]=F.shadow.matrix,B++}i.point[p]=K,p++}else if(F.isHemisphereLight){let K=e.get(F);K.skyColor.copy(F.color).multiplyScalar(V),K.groundColor.copy(F.groundColor).multiplyScalar(V),i.hemi[d]=K,d++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=g;let U=i.hash;(U.directionalLength!==u||U.pointLength!==p||U.spotLength!==C||U.rectAreaLength!==f||U.hemiLength!==d||U.numDirectionalShadows!==w||U.numPointShadows!==B||U.numSpotShadows!==v||U.numSpotMaps!==D||U.numLightProbes!==b)&&(i.directional.length=u,i.spot.length=C,i.rectArea.length=f,i.point.length=p,i.hemi.length=d,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=B,i.pointShadowMap.length=B,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=B,i.spotLightMatrix.length=v+D-E,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=b,U.directionalLength=u,U.pointLength=p,U.spotLength=C,U.rectAreaLength=f,U.hemiLength=d,U.numDirectionalShadows=w,U.numPointShadows=B,U.numSpotShadows=v,U.numSpotMaps=D,U.numLightProbes=b,i.version=Jm++)}function a(l,c){let h=0,g=0,u=0,p=0,C=0,f=c.matrixWorldInverse;for(let d=0,w=l.length;d<w;d++){let B=l[d];if(B.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(B.matrixWorld),s.setFromMatrixPosition(B.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(f),h++}else if(B.isSpotLight){let v=i.spot[u];v.position.setFromMatrixPosition(B.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(B.matrixWorld),s.setFromMatrixPosition(B.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(f),u++}else if(B.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(B.matrixWorld),v.position.applyMatrix4(f),A.identity(),r.copy(B.matrixWorld),r.premultiply(f),A.extractRotation(r),v.halfWidth.set(B.width*.5,0,0),v.halfHeight.set(0,B.height*.5,0),v.halfWidth.applyMatrix4(A),v.halfHeight.applyMatrix4(A),p++}else if(B.isPointLight){let v=i.point[g];v.position.setFromMatrixPosition(B.matrixWorld),v.position.applyMatrix4(f),g++}else if(B.isHemisphereLight){let v=i.hemi[C];v.direction.setFromMatrixPosition(B.matrixWorld),v.direction.transformDirection(f),C++}}}return{setup:o,setupView:a,state:i}}function Zh(n){let e=new jm(n),t=[],i=[];function s(c){l.camera=c,t.length=0,i.length=0}function r(c){t.push(c)}function A(c){i.push(c)}function o(){e.setup(t)}function a(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:a,pushLight:r,pushShadow:A}}function $m(n){let e=new WeakMap;function t(s,r=0){let A=e.get(s),o;return A===void 0?(o=new Zh(n),e.set(s,[o])):r>=A.length?(o=new Zh(n),A.push(o)):o=A[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var eC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tC=`uniform sampler2D shadow_pass;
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
}`;function nC(n,e,t){let i=new Bs,s=new Le,r=new Le,A=new lt,o=new SA({depthPacking:fh}),a=new bA,l={},c=t.maxTextureSize,h={[ni]:Zt,[Zt]:ni,[tn]:tn},g=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:eC,fragmentShader:tC}),u=g.clone();u.defines.HORIZONTAL_PASS=1;let p=new Nt;p.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new Tt(p,g),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let d=this.type;this.render=function(E,b,U){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;let _=n.getRenderTarget(),y=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),H=n.state;H.setBlending(si),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let V=d!==Qn&&this.type===Qn,q=d===Qn&&this.type!==Qn;for(let Y=0,K=E.length;Y<K;Y++){let j=E[Y],O=j.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let re=O.getFrameExtents();if(s.multiply(re),r.copy(O.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/re.x),s.x=r.x*re.x,O.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/re.y),s.y=r.y*re.y,O.mapSize.y=r.y)),O.map===null||V===!0||q===!0){let Ce=this.type!==Qn?{minFilter:Qt,magFilter:Qt}:{};O.map!==null&&O.map.dispose(),O.map=new zn(s.x,s.y,Ce),O.map.texture.name=j.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let ce=O.getViewportCount();for(let Ce=0;Ce<ce;Ce++){let Oe=O.getViewport(Ce);A.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),H.viewport(A),O.updateMatrices(j,Ce),i=O.getFrustum(),v(b,U,O.camera,j,this.type)}O.isPointLightShadow!==!0&&this.type===Qn&&w(O,U),O.needsUpdate=!1}d=this.type,f.needsUpdate=!1,n.setRenderTarget(_,y,F)};function w(E,b){let U=e.update(C);g.defines.VSM_SAMPLES!==E.blurSamples&&(g.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,g.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new zn(s.x,s.y)),g.uniforms.shadow_pass.value=E.map.texture,g.uniforms.resolution.value=E.mapSize,g.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(b,null,U,g,C,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(b,null,U,u,C,null)}function B(E,b,U,_){let y=null,F=U.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)y=F;else if(y=U.isPointLight===!0?a:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let H=y.uuid,V=b.uuid,q=l[H];q===void 0&&(q={},l[H]=q);let Y=q[V];Y===void 0&&(Y=y.clone(),q[V]=Y,b.addEventListener("dispose",D)),y=Y}if(y.visible=b.visible,y.wireframe=b.wireframe,_===Qn?y.side=b.shadowSide!==null?b.shadowSide:b.side:y.side=b.shadowSide!==null?b.shadowSide:h[b.side],y.alphaMap=b.alphaMap,y.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,y.map=b.map,y.clipShadows=b.clipShadows,y.clippingPlanes=b.clippingPlanes,y.clipIntersection=b.clipIntersection,y.displacementMap=b.displacementMap,y.displacementScale=b.displacementScale,y.displacementBias=b.displacementBias,y.wireframeLinewidth=b.wireframeLinewidth,y.linewidth=b.linewidth,U.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let H=n.properties.get(y);H.light=U}return y}function v(E,b,U,_,y){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Qn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,E.matrixWorld);let V=e.update(E),q=E.material;if(Array.isArray(q)){let Y=V.groups;for(let K=0,j=Y.length;K<j;K++){let O=Y[K],re=q[O.materialIndex];if(re&&re.visible){let ce=B(E,re,_,y);E.onBeforeShadow(n,E,b,U,V,ce,O),n.renderBufferDirect(U,null,V,ce,E,O),E.onAfterShadow(n,E,b,U,V,ce,O)}}}else if(q.visible){let Y=B(E,q,_,y);E.onBeforeShadow(n,E,b,U,V,Y,null),n.renderBufferDirect(U,null,V,Y,E,null),E.onAfterShadow(n,E,b,U,V,Y,null)}}let H=E.children;for(let V=0,q=H.length;V<q;V++)v(H[V],b,U,_,y)}function D(E){E.target.removeEventListener("dispose",D);for(let U in l){let _=l[U],y=E.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var iC={[GA]:kA,[OA]:QA,[zA]:KA,[Gi]:VA,[kA]:GA,[QA]:OA,[KA]:zA,[VA]:Gi};function sC(n,e){function t(){let T=!1,ne=new lt,se=null,ue=new lt(0,0,0,0);return{setMask:function($){se!==$&&!T&&(n.colorMask($,$,$,$),se=$)},setLocked:function($){T=$},setClear:function($,X,pe,Ue,At){At===!0&&($*=Ue,X*=Ue,pe*=Ue),ne.set($,X,pe,Ue),ue.equals(ne)===!1&&(n.clearColor($,X,pe,Ue),ue.copy(ne))},reset:function(){T=!1,se=null,ue.set(-1,0,0,0)}}}function i(){let T=!1,ne=!1,se=null,ue=null,$=null;return{setReversed:function(X){if(ne!==X){let pe=e.get("EXT_clip_control");X?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),ne=X;let Ue=$;$=null,this.setClear(Ue)}},getReversed:function(){return ne},setTest:function(X){X?J(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(X){se!==X&&!T&&(n.depthMask(X),se=X)},setFunc:function(X){if(ne&&(X=iC[X]),ue!==X){switch(X){case GA:n.depthFunc(n.NEVER);break;case kA:n.depthFunc(n.ALWAYS);break;case OA:n.depthFunc(n.LESS);break;case Gi:n.depthFunc(n.LEQUAL);break;case zA:n.depthFunc(n.EQUAL);break;case VA:n.depthFunc(n.GEQUAL);break;case QA:n.depthFunc(n.GREATER);break;case KA:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=X}},setLocked:function(X){T=X},setClear:function(X){$!==X&&(ne&&(X=1-X),n.clearDepth(X),$=X)},reset:function(){T=!1,se=null,ue=null,$=null,ne=!1}}}function s(){let T=!1,ne=null,se=null,ue=null,$=null,X=null,pe=null,Ue=null,At=null;return{setTest:function(je){T||(je?J(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(je){ne!==je&&!T&&(n.stencilMask(je),ne=je)},setFunc:function(je,Xn,kn){(se!==je||ue!==Xn||$!==kn)&&(n.stencilFunc(je,Xn,kn),se=je,ue=Xn,$=kn)},setOp:function(je,Xn,kn){(X!==je||pe!==Xn||Ue!==kn)&&(n.stencilOp(je,Xn,kn),X=je,pe=Xn,Ue=kn)},setLocked:function(je){T=je},setClear:function(je){At!==je&&(n.clearStencil(je),At=je)},reset:function(){T=!1,ne=null,se=null,ue=null,$=null,X=null,pe=null,Ue=null,At=null}}}let r=new t,A=new i,o=new s,a=new WeakMap,l=new WeakMap,c={},h={},g=new WeakMap,u=[],p=null,C=!1,f=null,d=null,w=null,B=null,v=null,D=null,E=null,b=new Ge(0,0,0),U=0,_=!1,y=null,F=null,H=null,V=null,q=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,j=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(O)[1]),K=j>=1):O.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),K=j>=2);let re=null,ce={},Ce=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),$e=new lt().fromArray(Ce),it=new lt().fromArray(Oe);function Ye(T,ne,se,ue){let $=new Uint8Array(4),X=n.createTexture();n.bindTexture(T,X),n.texParameteri(T,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(T,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let pe=0;pe<se;pe++)T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,$):n.texImage2D(ne+pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,$);return X}let W={};W[n.TEXTURE_2D]=Ye(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=Ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=Ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=Ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),A.setClear(1),o.setClear(0),J(n.DEPTH_TEST),A.setFunc(Gi),Fe(!1),Ie(Va),J(n.CULL_FACE),ht(si);function J(T){c[T]!==!0&&(n.enable(T),c[T]=!0)}function ge(T){c[T]!==!1&&(n.disable(T),c[T]=!1)}function Ee(T,ne){return h[T]!==ne?(n.bindFramebuffer(T,ne),h[T]=ne,T===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ne),T===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function we(T,ne){let se=u,ue=!1;if(T){se=g.get(ne),se===void 0&&(se=[],g.set(ne,se));let $=T.textures;if(se.length!==$.length||se[0]!==n.COLOR_ATTACHMENT0){for(let X=0,pe=$.length;X<pe;X++)se[X]=n.COLOR_ATTACHMENT0+X;se.length=$.length,ue=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,ue=!0);ue&&n.drawBuffers(se)}function Xe(T){return p!==T?(n.useProgram(T),p=T,!0):!1}let kt={[fi]:n.FUNC_ADD,[Oc]:n.FUNC_SUBTRACT,[zc]:n.FUNC_REVERSE_SUBTRACT};kt[Vc]=n.MIN,kt[Qc]=n.MAX;let S={[Kc]:n.ZERO,[Wc]:n.ONE,[qc]:n.SRC_COLOR,[fA]:n.SRC_ALPHA,[$c]:n.SRC_ALPHA_SATURATE,[Zc]:n.DST_COLOR,[Yc]:n.DST_ALPHA,[Xc]:n.ONE_MINUS_SRC_COLOR,[pA]:n.ONE_MINUS_SRC_ALPHA,[jc]:n.ONE_MINUS_DST_COLOR,[Jc]:n.ONE_MINUS_DST_ALPHA,[eh]:n.CONSTANT_COLOR,[th]:n.ONE_MINUS_CONSTANT_COLOR,[nh]:n.CONSTANT_ALPHA,[ih]:n.ONE_MINUS_CONSTANT_ALPHA};function ht(T,ne,se,ue,$,X,pe,Ue,At,je){if(T===si){C===!0&&(ge(n.BLEND),C=!1);return}if(C===!1&&(J(n.BLEND),C=!0),T!==kc){if(T!==f||je!==_){if((d!==fi||v!==fi)&&(n.blendEquation(n.FUNC_ADD),d=fi,v=fi),je)switch(T){case Hi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qa:n.blendFunc(n.ONE,n.ONE);break;case Ka:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wa:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}else switch(T){case Hi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ka:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wa:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}w=null,B=null,D=null,E=null,b.set(0,0,0),U=0,f=T,_=je}return}$=$||ne,X=X||se,pe=pe||ue,(ne!==d||$!==v)&&(n.blendEquationSeparate(kt[ne],kt[$]),d=ne,v=$),(se!==w||ue!==B||X!==D||pe!==E)&&(n.blendFuncSeparate(S[se],S[ue],S[X],S[pe]),w=se,B=ue,D=X,E=pe),(Ue.equals(b)===!1||At!==U)&&(n.blendColor(Ue.r,Ue.g,Ue.b,At),b.copy(Ue),U=At),f=T,_=!1}function Ne(T,ne){T.side===tn?ge(n.CULL_FACE):J(n.CULL_FACE);let se=T.side===Zt;ne&&(se=!se),Fe(se),T.blending===Hi&&T.transparent===!1?ht(si):ht(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),A.setFunc(T.depthFunc),A.setTest(T.depthTest),A.setMask(T.depthWrite),r.setMask(T.colorWrite);let ue=T.stencilWrite;o.setTest(ue),ue&&(o.setMask(T.stencilWriteMask),o.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),o.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),ye(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(T){y!==T&&(T?n.frontFace(n.CW):n.frontFace(n.CCW),y=T)}function Ie(T){T!==Nc?(J(n.CULL_FACE),T!==F&&(T===Va?n.cullFace(n.BACK):T===Hc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),F=T}function gt(T){T!==H&&(K&&n.lineWidth(T),H=T)}function ye(T,ne,se){T?(J(n.POLYGON_OFFSET_FILL),(V!==ne||q!==se)&&(n.polygonOffset(ne,se),V=ne,q=se)):ge(n.POLYGON_OFFSET_FILL)}function ze(T){T?J(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function Et(T){T===void 0&&(T=n.TEXTURE0+Y-1),re!==T&&(n.activeTexture(T),re=T)}function Ct(T,ne,se){se===void 0&&(re===null?se=n.TEXTURE0+Y-1:se=re);let ue=ce[se];ue===void 0&&(ue={type:void 0,texture:void 0},ce[se]=ue),(ue.type!==T||ue.texture!==ne)&&(re!==se&&(n.activeTexture(se),re=se),n.bindTexture(T,ne||W[T]),ue.type=T,ue.texture=ne)}function M(){let T=ce[re];T!==void 0&&T.type!==void 0&&(n.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function m(){try{n.compressedTexImage2D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function N(){try{n.compressedTexImage3D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Q(){try{n.texSubImage2D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Z(){try{n.texSubImage3D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function z(){try{n.compressedTexSubImage2D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function xe(){try{n.compressedTexSubImage3D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ie(){try{n.texStorage2D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function _e(){try{n.texStorage3D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ve(){try{n.texImage2D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function te(){try{n.texImage3D(...arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function le(T){$e.equals(T)===!1&&(n.scissor(T.x,T.y,T.z,T.w),$e.copy(T))}function Te(T){it.equals(T)===!1&&(n.viewport(T.x,T.y,T.z,T.w),it.copy(T))}function Me(T,ne){let se=l.get(ne);se===void 0&&(se=new WeakMap,l.set(ne,se));let ue=se.get(T);ue===void 0&&(ue=n.getUniformBlockIndex(ne,T.name),se.set(T,ue))}function oe(T,ne){let ue=l.get(ne).get(T);a.get(ne)!==ue&&(n.uniformBlockBinding(ne,ue,T.__bindingPointIndex),a.set(ne,ue))}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),A.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},re=null,ce={},h={},g=new WeakMap,u=[],p=null,C=!1,f=null,d=null,w=null,B=null,v=null,D=null,E=null,b=new Ge(0,0,0),U=0,_=!1,y=null,F=null,H=null,V=null,q=null,$e.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),A.reset(),o.reset()}return{buffers:{color:r,depth:A,stencil:o},enable:J,disable:ge,bindFramebuffer:Ee,drawBuffers:we,useProgram:Xe,setBlending:ht,setMaterial:Ne,setFlipSided:Fe,setCullFace:Ie,setLineWidth:gt,setPolygonOffset:ye,setScissorTest:ze,activeTexture:Et,bindTexture:Ct,unbindTexture:M,compressedTexImage2D:m,compressedTexImage3D:N,texImage2D:ve,texImage3D:te,updateUBOMapping:Me,uniformBlockBinding:oe,texStorage2D:ie,texStorage3D:_e,texSubImage2D:Q,texSubImage3D:Z,compressedTexSubImage2D:z,compressedTexSubImage3D:xe,scissor:le,viewport:Te,reset:ke}}function rC(n,e,t,i,s,r,A){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,c=new WeakMap,h,g=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(M,m){return u?new OffscreenCanvas(M,m):Is("canvas")}function C(M,m,N){let Q=1,Z=Ct(M);if((Z.width>N||Z.height>N)&&(Q=N/Math.max(Z.width,Z.height)),Q<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let z=Math.floor(Q*Z.width),xe=Math.floor(Q*Z.height);h===void 0&&(h=p(z,xe));let ie=m?p(z,xe):h;return ie.width=z,ie.height=xe,ie.getContext("2d").drawImage(M,0,0,z,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+z+"x"+xe+")."),ie}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),M;return M}function f(M){return M.generateMipmaps}function d(M){n.generateMipmap(M)}function w(M){return M.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?n.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function B(M,m,N,Q,Z=!1){if(M!==null){if(n[M]!==void 0)return n[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let z=m;if(m===n.RED&&(N===n.FLOAT&&(z=n.R32F),N===n.HALF_FLOAT&&(z=n.R16F),N===n.UNSIGNED_BYTE&&(z=n.R8)),m===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(z=n.R8UI),N===n.UNSIGNED_SHORT&&(z=n.R16UI),N===n.UNSIGNED_INT&&(z=n.R32UI),N===n.BYTE&&(z=n.R8I),N===n.SHORT&&(z=n.R16I),N===n.INT&&(z=n.R32I)),m===n.RG&&(N===n.FLOAT&&(z=n.RG32F),N===n.HALF_FLOAT&&(z=n.RG16F),N===n.UNSIGNED_BYTE&&(z=n.RG8)),m===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(z=n.RG8UI),N===n.UNSIGNED_SHORT&&(z=n.RG16UI),N===n.UNSIGNED_INT&&(z=n.RG32UI),N===n.BYTE&&(z=n.RG8I),N===n.SHORT&&(z=n.RG16I),N===n.INT&&(z=n.RG32I)),m===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&(z=n.RGB8UI),N===n.UNSIGNED_SHORT&&(z=n.RGB16UI),N===n.UNSIGNED_INT&&(z=n.RGB32UI),N===n.BYTE&&(z=n.RGB8I),N===n.SHORT&&(z=n.RGB16I),N===n.INT&&(z=n.RGB32I)),m===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&(z=n.RGBA8UI),N===n.UNSIGNED_SHORT&&(z=n.RGBA16UI),N===n.UNSIGNED_INT&&(z=n.RGBA32UI),N===n.BYTE&&(z=n.RGBA8I),N===n.SHORT&&(z=n.RGBA16I),N===n.INT&&(z=n.RGBA32I)),m===n.RGB&&(N===n.UNSIGNED_INT_5_9_9_9_REV&&(z=n.RGB9_E5),N===n.UNSIGNED_INT_10F_11F_11F_REV&&(z=n.R11F_G11F_B10F)),m===n.RGBA){let xe=Z?sr:Je.getTransfer(Q);N===n.FLOAT&&(z=n.RGBA32F),N===n.HALF_FLOAT&&(z=n.RGBA16F),N===n.UNSIGNED_BYTE&&(z=xe===et?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT_4_4_4_4&&(z=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(z=n.RGB5_A1)}return(z===n.R16F||z===n.R32F||z===n.RG16F||z===n.RG32F||z===n.RGBA16F||z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function v(M,m){let N;return M?m===null||m===xi||m===Rs?N=n.DEPTH24_STENCIL8:m===Kn?N=n.DEPTH32F_STENCIL8:m===Ts&&(N=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===xi||m===Rs?N=n.DEPTH_COMPONENT24:m===Kn?N=n.DEPTH_COMPONENT32F:m===Ts&&(N=n.DEPTH_COMPONENT16),N}function D(M,m){return f(M)===!0||M.isFramebufferTexture&&M.minFilter!==Qt&&M.minFilter!==Yt?Math.log2(Math.max(m.width,m.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?m.mipmaps.length:1}function E(M){let m=M.target;m.removeEventListener("dispose",E),U(m),m.isVideoTexture&&c.delete(m)}function b(M){let m=M.target;m.removeEventListener("dispose",b),y(m)}function U(M){let m=i.get(M);if(m.__webglInit===void 0)return;let N=M.source,Q=g.get(N);if(Q){let Z=Q[m.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&_(M),Object.keys(Q).length===0&&g.delete(N)}i.remove(M)}function _(M){let m=i.get(M);n.deleteTexture(m.__webglTexture);let N=M.source,Q=g.get(N);delete Q[m.__cacheKey],A.memory.textures--}function y(M){let m=i.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),i.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(m.__webglFramebuffer[Q]))for(let Z=0;Z<m.__webglFramebuffer[Q].length;Z++)n.deleteFramebuffer(m.__webglFramebuffer[Q][Z]);else n.deleteFramebuffer(m.__webglFramebuffer[Q]);m.__webglDepthbuffer&&n.deleteRenderbuffer(m.__webglDepthbuffer[Q])}else{if(Array.isArray(m.__webglFramebuffer))for(let Q=0;Q<m.__webglFramebuffer.length;Q++)n.deleteFramebuffer(m.__webglFramebuffer[Q]);else n.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&n.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&n.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let Q=0;Q<m.__webglColorRenderbuffer.length;Q++)m.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(m.__webglColorRenderbuffer[Q]);m.__webglDepthRenderbuffer&&n.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let N=M.textures;for(let Q=0,Z=N.length;Q<Z;Q++){let z=i.get(N[Q]);z.__webglTexture&&(n.deleteTexture(z.__webglTexture),A.memory.textures--),i.remove(N[Q])}i.remove(M)}let F=0;function H(){F=0}function V(){let M=F;return M>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),F+=1,M}function q(M){let m=[];return m.push(M.wrapS),m.push(M.wrapT),m.push(M.wrapR||0),m.push(M.magFilter),m.push(M.minFilter),m.push(M.anisotropy),m.push(M.internalFormat),m.push(M.format),m.push(M.type),m.push(M.generateMipmaps),m.push(M.premultiplyAlpha),m.push(M.flipY),m.push(M.unpackAlignment),m.push(M.colorSpace),m.join()}function Y(M,m){let N=i.get(M);if(M.isVideoTexture&&ze(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&N.__version!==M.version){let Q=M.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(N,M,m);return}}else M.isExternalTexture&&(N.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+m)}function K(M,m){let N=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&N.__version!==M.version){W(N,M,m);return}t.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+m)}function j(M,m){let N=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&N.__version!==M.version){W(N,M,m);return}t.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+m)}function O(M,m){let N=i.get(M);if(M.version>0&&N.__version!==M.version){J(N,M,m);return}t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+m)}let re={[mA]:n.REPEAT,[di]:n.CLAMP_TO_EDGE,[CA]:n.MIRRORED_REPEAT},ce={[Qt]:n.NEAREST,[uh]:n.NEAREST_MIPMAP_NEAREST,[wr]:n.NEAREST_MIPMAP_LINEAR,[Yt]:n.LINEAR,[XA]:n.LINEAR_MIPMAP_NEAREST,[vn]:n.LINEAR_MIPMAP_LINEAR},Ce={[mh]:n.NEVER,[Mh]:n.ALWAYS,[Ch]:n.LESS,[rl]:n.LEQUAL,[Ih]:n.EQUAL,[vh]:n.GEQUAL,[yh]:n.GREATER,[_h]:n.NOTEQUAL};function Oe(M,m){if(m.type===Kn&&e.has("OES_texture_float_linear")===!1&&(m.magFilter===Yt||m.magFilter===XA||m.magFilter===wr||m.magFilter===vn||m.minFilter===Yt||m.minFilter===XA||m.minFilter===wr||m.minFilter===vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(M,n.TEXTURE_WRAP_S,re[m.wrapS]),n.texParameteri(M,n.TEXTURE_WRAP_T,re[m.wrapT]),(M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY)&&n.texParameteri(M,n.TEXTURE_WRAP_R,re[m.wrapR]),n.texParameteri(M,n.TEXTURE_MAG_FILTER,ce[m.magFilter]),n.texParameteri(M,n.TEXTURE_MIN_FILTER,ce[m.minFilter]),m.compareFunction&&(n.texParameteri(M,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(M,n.TEXTURE_COMPARE_FUNC,Ce[m.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===Qt||m.minFilter!==wr&&m.minFilter!==vn||m.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||i.get(m).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");n.texParameterf(M,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,s.getMaxAnisotropy())),i.get(m).__currentAnisotropy=m.anisotropy}}}function $e(M,m){let N=!1;M.__webglInit===void 0&&(M.__webglInit=!0,m.addEventListener("dispose",E));let Q=m.source,Z=g.get(Q);Z===void 0&&(Z={},g.set(Q,Z));let z=q(m);if(z!==M.__cacheKey){Z[z]===void 0&&(Z[z]={texture:n.createTexture(),usedTimes:0},A.memory.textures++,N=!0),Z[z].usedTimes++;let xe=Z[M.__cacheKey];xe!==void 0&&(Z[M.__cacheKey].usedTimes--,xe.usedTimes===0&&_(m)),M.__cacheKey=z,M.__webglTexture=Z[z].texture}return N}function it(M,m,N){return Math.floor(Math.floor(M/N)/m)}function Ye(M,m,N,Q){let z=M.updateRanges;if(z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,m.width,m.height,N,Q,m.data);else{z.sort((te,le)=>te.start-le.start);let xe=0;for(let te=1;te<z.length;te++){let le=z[xe],Te=z[te],Me=le.start+le.count,oe=it(Te.start,m.width,4),ke=it(le.start,m.width,4);Te.start<=Me+1&&oe===ke&&it(Te.start+Te.count-1,m.width,4)===oe?le.count=Math.max(le.count,Te.start+Te.count-le.start):(++xe,z[xe]=Te)}z.length=xe+1;let ie=n.getParameter(n.UNPACK_ROW_LENGTH),_e=n.getParameter(n.UNPACK_SKIP_PIXELS),ve=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,m.width);for(let te=0,le=z.length;te<le;te++){let Te=z[te],Me=Math.floor(Te.start/4),oe=Math.ceil(Te.count/4),ke=Me%m.width,T=Math.floor(Me/m.width),ne=oe,se=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ke),n.pixelStorei(n.UNPACK_SKIP_ROWS,T),t.texSubImage2D(n.TEXTURE_2D,0,ke,T,ne,se,N,Q,m.data)}M.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ie),n.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),n.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function W(M,m,N){let Q=n.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),m.isData3DTexture&&(Q=n.TEXTURE_3D);let Z=$e(M,m),z=m.source;t.bindTexture(Q,M.__webglTexture,n.TEXTURE0+N);let xe=i.get(z);if(z.version!==xe.__version||Z===!0){t.activeTexture(n.TEXTURE0+N);let ie=Je.getPrimaries(Je.workingColorSpace),_e=m.colorSpace===Ai?null:Je.getPrimaries(m.colorSpace),ve=m.colorSpace===Ai||ie===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,m.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,m.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let te=C(m.image,!1,s.maxTextureSize);te=Et(m,te);let le=r.convert(m.format,m.colorSpace),Te=r.convert(m.type),Me=B(m.internalFormat,le,Te,m.colorSpace,m.isVideoTexture);Oe(Q,m);let oe,ke=m.mipmaps,T=m.isVideoTexture!==!0,ne=xe.__version===void 0||Z===!0,se=z.dataReady,ue=D(m,te);if(m.isDepthTexture)Me=v(m.format===Ls,m.type),ne&&(T?t.texStorage2D(n.TEXTURE_2D,1,Me,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,Me,te.width,te.height,0,le,Te,null));else if(m.isDataTexture)if(ke.length>0){T&&ne&&t.texStorage2D(n.TEXTURE_2D,ue,Me,ke[0].width,ke[0].height);for(let $=0,X=ke.length;$<X;$++)oe=ke[$],T?se&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,oe.width,oe.height,le,Te,oe.data):t.texImage2D(n.TEXTURE_2D,$,Me,oe.width,oe.height,0,le,Te,oe.data);m.generateMipmaps=!1}else T?(ne&&t.texStorage2D(n.TEXTURE_2D,ue,Me,te.width,te.height),se&&Ye(m,te,le,Te)):t.texImage2D(n.TEXTURE_2D,0,Me,te.width,te.height,0,le,Te,te.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){T&&ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,Me,ke[0].width,ke[0].height,te.depth);for(let $=0,X=ke.length;$<X;$++)if(oe=ke[$],m.format!==Ht)if(le!==null)if(T){if(se)if(m.layerUpdates.size>0){let pe=gl(oe.width,oe.height,m.format,m.type);for(let Ue of m.layerUpdates){let At=oe.data.subarray(Ue*pe/oe.data.BYTES_PER_ELEMENT,(Ue+1)*pe/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,Ue,oe.width,oe.height,1,le,At)}m.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,oe.width,oe.height,te.depth,le,oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,Me,oe.width,oe.height,te.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else T?se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,oe.width,oe.height,te.depth,le,Te,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,$,Me,oe.width,oe.height,te.depth,0,le,Te,oe.data)}else{T&&ne&&t.texStorage2D(n.TEXTURE_2D,ue,Me,ke[0].width,ke[0].height);for(let $=0,X=ke.length;$<X;$++)oe=ke[$],m.format!==Ht?le!==null?T?se&&t.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,oe.width,oe.height,le,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,$,Me,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):T?se&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,oe.width,oe.height,le,Te,oe.data):t.texImage2D(n.TEXTURE_2D,$,Me,oe.width,oe.height,0,le,Te,oe.data)}else if(m.isDataArrayTexture)if(T){if(ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,Me,te.width,te.height,te.depth),se)if(m.layerUpdates.size>0){let $=gl(te.width,te.height,m.format,m.type);for(let X of m.layerUpdates){let pe=te.data.subarray(X*$/te.data.BYTES_PER_ELEMENT,(X+1)*$/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,X,te.width,te.height,1,le,Te,pe)}m.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,le,Te,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Me,te.width,te.height,te.depth,0,le,Te,te.data);else if(m.isData3DTexture)T?(ne&&t.texStorage3D(n.TEXTURE_3D,ue,Me,te.width,te.height,te.depth),se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,le,Te,te.data)):t.texImage3D(n.TEXTURE_3D,0,Me,te.width,te.height,te.depth,0,le,Te,te.data);else if(m.isFramebufferTexture){if(ne)if(T)t.texStorage2D(n.TEXTURE_2D,ue,Me,te.width,te.height);else{let $=te.width,X=te.height;for(let pe=0;pe<ue;pe++)t.texImage2D(n.TEXTURE_2D,pe,Me,$,X,0,le,Te,null),$>>=1,X>>=1}}else if(ke.length>0){if(T&&ne){let $=Ct(ke[0]);t.texStorage2D(n.TEXTURE_2D,ue,Me,$.width,$.height)}for(let $=0,X=ke.length;$<X;$++)oe=ke[$],T?se&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,le,Te,oe):t.texImage2D(n.TEXTURE_2D,$,Me,le,Te,oe);m.generateMipmaps=!1}else if(T){if(ne){let $=Ct(te);t.texStorage2D(n.TEXTURE_2D,ue,Me,$.width,$.height)}se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,Te,te)}else t.texImage2D(n.TEXTURE_2D,0,Me,le,Te,te);f(m)&&d(Q),xe.__version=z.version,m.onUpdate&&m.onUpdate(m)}M.__version=m.version}function J(M,m,N){if(m.image.length!==6)return;let Q=$e(M,m),Z=m.source;t.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture,n.TEXTURE0+N);let z=i.get(Z);if(Z.version!==z.__version||Q===!0){t.activeTexture(n.TEXTURE0+N);let xe=Je.getPrimaries(Je.workingColorSpace),ie=m.colorSpace===Ai?null:Je.getPrimaries(m.colorSpace),_e=m.colorSpace===Ai||xe===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,m.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,m.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let ve=m.isCompressedTexture||m.image[0].isCompressedTexture,te=m.image[0]&&m.image[0].isDataTexture,le=[];for(let X=0;X<6;X++)!ve&&!te?le[X]=C(m.image[X],!0,s.maxCubemapSize):le[X]=te?m.image[X].image:m.image[X],le[X]=Et(m,le[X]);let Te=le[0],Me=r.convert(m.format,m.colorSpace),oe=r.convert(m.type),ke=B(m.internalFormat,Me,oe,m.colorSpace),T=m.isVideoTexture!==!0,ne=z.__version===void 0||Q===!0,se=Z.dataReady,ue=D(m,Te);Oe(n.TEXTURE_CUBE_MAP,m);let $;if(ve){T&&ne&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,ke,Te.width,Te.height);for(let X=0;X<6;X++){$=le[X].mipmaps;for(let pe=0;pe<$.length;pe++){let Ue=$[pe];m.format!==Ht?Me!==null?T?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,pe,0,0,Ue.width,Ue.height,Me,Ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,pe,ke,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):T?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,pe,0,0,Ue.width,Ue.height,Me,oe,Ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,pe,ke,Ue.width,Ue.height,0,Me,oe,Ue.data)}}}else{if($=m.mipmaps,T&&ne){$.length>0&&ue++;let X=Ct(le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,ke,X.width,X.height)}for(let X=0;X<6;X++)if(te){T?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,le[X].width,le[X].height,Me,oe,le[X].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,ke,le[X].width,le[X].height,0,Me,oe,le[X].data);for(let pe=0;pe<$.length;pe++){let At=$[pe].image[X].image;T?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,pe+1,0,0,At.width,At.height,Me,oe,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,pe+1,ke,At.width,At.height,0,Me,oe,At.data)}}else{T?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Me,oe,le[X]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,ke,Me,oe,le[X]);for(let pe=0;pe<$.length;pe++){let Ue=$[pe];T?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,pe+1,0,0,Me,oe,Ue.image[X]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,pe+1,ke,Me,oe,Ue.image[X])}}}f(m)&&d(n.TEXTURE_CUBE_MAP),z.__version=Z.version,m.onUpdate&&m.onUpdate(m)}M.__version=m.version}function ge(M,m,N,Q,Z,z){let xe=r.convert(N.format,N.colorSpace),ie=r.convert(N.type),_e=B(N.internalFormat,xe,ie,N.colorSpace),ve=i.get(m),te=i.get(N);if(te.__renderTarget=m,!ve.__hasExternalTextures){let le=Math.max(1,m.width>>z),Te=Math.max(1,m.height>>z);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,z,_e,le,Te,m.depth,0,xe,ie,null):t.texImage2D(Z,z,_e,le,Te,0,xe,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,M),ye(m)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,Z,te.__webglTexture,0,gt(m)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,Z,te.__webglTexture,z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(M,m,N){if(n.bindRenderbuffer(n.RENDERBUFFER,M),m.depthBuffer){let Q=m.depthTexture,Z=Q&&Q.isDepthTexture?Q.type:null,z=v(m.stencilBuffer,Z),xe=m.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=gt(m);ye(m)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,z,m.width,m.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,z,m.width,m.height):n.renderbufferStorage(n.RENDERBUFFER,z,m.width,m.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,M)}else{let Q=m.textures;for(let Z=0;Z<Q.length;Z++){let z=Q[Z],xe=r.convert(z.format,z.colorSpace),ie=r.convert(z.type),_e=B(z.internalFormat,xe,ie,z.colorSpace),ve=gt(m);N&&ye(m)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,_e,m.width,m.height):ye(m)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,_e,m.width,m.height):n.renderbufferStorage(n.RENDERBUFFER,_e,m.width,m.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(M,m){if(m&&m.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,M),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(m.depthTexture);Q.__renderTarget=m,(!Q.__webglTexture||m.depthTexture.image.width!==m.width||m.depthTexture.image.height!==m.height)&&(m.depthTexture.image.width=m.width,m.depthTexture.image.height=m.height,m.depthTexture.needsUpdate=!0),Y(m.depthTexture,0);let Z=Q.__webglTexture,z=gt(m);if(m.depthTexture.format===ms)ye(m)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(m.depthTexture.format===Ls)ye(m)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Xe(M){let m=i.get(M),N=M.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==M.depthTexture){let Q=M.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),Q){let Z=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,Q.removeEventListener("dispose",Z)};Q.addEventListener("dispose",Z),m.__depthDisposeCallback=Z}m.__boundDepthTexture=Q}if(M.depthTexture&&!m.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let Q=M.texture.mipmaps;Q&&Q.length>0?we(m.__webglFramebuffer[0],M):we(m.__webglFramebuffer,M)}else if(N){m.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,m.__webglFramebuffer[Q]),m.__webglDepthbuffer[Q]===void 0)m.__webglDepthbuffer[Q]=n.createRenderbuffer(),Ee(m.__webglDepthbuffer[Q],M,!1);else{let Z=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=m.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,z)}}else{let Q=M.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,m.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=n.createRenderbuffer(),Ee(m.__webglDepthbuffer,M,!1);else{let Z=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=m.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(M,m,N){let Q=i.get(M);m!==void 0&&ge(Q.__webglFramebuffer,M,M.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&Xe(M)}function S(M){let m=M.texture,N=i.get(M),Q=i.get(m);M.addEventListener("dispose",b);let Z=M.textures,z=M.isWebGLCubeRenderTarget===!0,xe=Z.length>1;if(xe||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=m.version,A.memory.textures++),z){N.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(m.mipmaps&&m.mipmaps.length>0){N.__webglFramebuffer[ie]=[];for(let _e=0;_e<m.mipmaps.length;_e++)N.__webglFramebuffer[ie][_e]=n.createFramebuffer()}else N.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(m.mipmaps&&m.mipmaps.length>0){N.__webglFramebuffer=[];for(let ie=0;ie<m.mipmaps.length;ie++)N.__webglFramebuffer[ie]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(xe)for(let ie=0,_e=Z.length;ie<_e;ie++){let ve=i.get(Z[ie]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),A.memory.textures++)}if(M.samples>0&&ye(M)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ie=0;ie<Z.length;ie++){let _e=Z[ie];N.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[ie]);let ve=r.convert(_e.format,_e.colorSpace),te=r.convert(_e.type),le=B(_e.internalFormat,ve,te,_e.colorSpace,M.isXRRenderTarget===!0),Te=gt(M);n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,le,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,N.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),M.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),Ee(N.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(z){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,m);for(let ie=0;ie<6;ie++)if(m.mipmaps&&m.mipmaps.length>0)for(let _e=0;_e<m.mipmaps.length;_e++)ge(N.__webglFramebuffer[ie][_e],M,m,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,_e);else ge(N.__webglFramebuffer[ie],M,m,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);f(m)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let ie=0,_e=Z.length;ie<_e;ie++){let ve=Z[ie],te=i.get(ve),le=n.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(le=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,te.__webglTexture),Oe(le,ve),ge(N.__webglFramebuffer,M,ve,n.COLOR_ATTACHMENT0+ie,le,0),f(ve)&&d(le)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(ie=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,Q.__webglTexture),Oe(ie,m),m.mipmaps&&m.mipmaps.length>0)for(let _e=0;_e<m.mipmaps.length;_e++)ge(N.__webglFramebuffer[_e],M,m,n.COLOR_ATTACHMENT0,ie,_e);else ge(N.__webglFramebuffer,M,m,n.COLOR_ATTACHMENT0,ie,0);f(m)&&d(ie),t.unbindTexture()}M.depthBuffer&&Xe(M)}function ht(M){let m=M.textures;for(let N=0,Q=m.length;N<Q;N++){let Z=m[N];if(f(Z)){let z=w(M),xe=i.get(Z).__webglTexture;t.bindTexture(z,xe),d(z),t.unbindTexture()}}}let Ne=[],Fe=[];function Ie(M){if(M.samples>0){if(ye(M)===!1){let m=M.textures,N=M.width,Q=M.height,Z=n.COLOR_BUFFER_BIT,z=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(M),ie=m.length>1;if(ie)for(let ve=0;ve<m.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);let _e=M.texture.mipmaps;_e&&_e.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ve=0;ve<m.length;ve++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[ve]);let te=i.get(m[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,N,Q,0,0,N,Q,Z,n.NEAREST),a===!0&&(Ne.length=0,Fe.length=0,Ne.push(n.COLOR_ATTACHMENT0+ve),M.depthBuffer&&M.resolveDepthBuffer===!1&&(Ne.push(z),Fe.push(z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Fe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let ve=0;ve<m.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,xe.__webglColorRenderbuffer[ve]);let te=i.get(m[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&a){let m=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[m])}}}function gt(M){return Math.min(s.maxSamples,M.samples)}function ye(M){let m=i.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function ze(M){let m=A.render.frame;c.get(M)!==m&&(c.set(M,m),M.update())}function Et(M,m){let N=M.colorSpace,Q=M.format,Z=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||N!==ki&&N!==Ai&&(Je.getTransfer(N)===et?(Q!==Ht||Z!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),m}function Ct(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=H,this.setTexture2D=Y,this.setTexture2DArray=K,this.setTexture3D=j,this.setTextureCube=O,this.rebindTextures=kt,this.setupRenderTarget=S,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ye}function AC(n,e){function t(i,s=Ai){let r,A=Je.getTransfer(s);if(i===Rn)return n.UNSIGNED_BYTE;if(i===JA)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ZA)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ja)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$a)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ja)return n.BYTE;if(i===Za)return n.SHORT;if(i===Ts)return n.UNSIGNED_SHORT;if(i===YA)return n.INT;if(i===xi)return n.UNSIGNED_INT;if(i===Kn)return n.FLOAT;if(i===Fs)return n.HALF_FLOAT;if(i===el)return n.ALPHA;if(i===tl)return n.RGB;if(i===Ht)return n.RGBA;if(i===ms)return n.DEPTH_COMPONENT;if(i===Ls)return n.DEPTH_STENCIL;if(i===nl)return n.RED;if(i===jA)return n.RED_INTEGER;if(i===il)return n.RG;if(i===$A)return n.RG_INTEGER;if(i===eo)return n.RGBA_INTEGER;if(i===Sr||i===br||i===Er||i===Dr)if(A===et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===to||i===no||i===io||i===so)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===to)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===no)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===so)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ro||i===Ao||i===oo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ro||i===Ao)return A===et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oo)return A===et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ao||i===lo||i===co||i===ho||i===go||i===uo||i===fo||i===po||i===mo||i===Co||i===Io||i===yo||i===_o||i===vo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ao)return A===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lo)return A===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===co)return A===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ho)return A===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===go)return A===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uo)return A===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fo)return A===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===po)return A===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mo)return A===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Co)return A===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Io)return A===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yo)return A===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_o)return A===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vo)return A===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mo||i===xo||i===Bo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Mo)return A===et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wo||i===So||i===bo||i===Eo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===wo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===So)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Eo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var oC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aC=`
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

}`,Bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Fn({vertexShader:oC,fragmentShader:aC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new Vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wl=class extends On{constructor(e,t){super();let i=this,s=null,r=1,A=null,o="local-floor",a=1,l=null,c=null,h=null,g=null,u=null,p=null,C=typeof XRWebGLBinding<"u",f=new Bl,d={},w=t.getContextAttributes(),B=null,v=null,D=[],E=[],b=new Le,U=null,_=new Vt;_.viewport=new lt;let y=new Vt;y.viewport=new lt;let F=[_,y],H=new HA,V=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let J=D[W];return J===void 0&&(J=new xs,D[W]=J),J.getTargetRaySpace()},this.getControllerGrip=function(W){let J=D[W];return J===void 0&&(J=new xs,D[W]=J),J.getGripSpace()},this.getHand=function(W){let J=D[W];return J===void 0&&(J=new xs,D[W]=J),J.getHandSpace()};function Y(W){let J=E.indexOf(W.inputSource);if(J===-1)return;let ge=D[J];ge!==void 0&&(ge.update(W.inputSource,W.frame,l||A),ge.dispatchEvent({type:W.type,data:W.inputSource}))}function K(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",j);for(let W=0;W<D.length;W++){let J=E[W];J!==null&&(E[W]=null,D[W].disconnect(J))}V=null,q=null,f.reset();for(let W in d)delete d[W];e.setRenderTarget(B),u=null,g=null,h=null,s=null,v=null,Ye.stop(),i.isPresenting=!1,e.setPixelRatio(U),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||A},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return g!==null?g:u},this.getBinding=function(){return h===null&&C&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(B=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",K),s.addEventListener("inputsourceschange",j),w.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(b),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Ee=null,we=null;w.depth&&(we=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=w.stencil?Ls:ms,Ee=w.stencil?Rs:xi);let Xe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};h=this.getBinding(),g=h.createProjectionLayer(Xe),s.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),v=new zn(g.textureWidth,g.textureHeight,{format:Ht,type:Rn,depthTexture:new ur(g.textureWidth,g.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{let ge={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new zn(u.framebufferWidth,u.framebufferHeight,{format:Ht,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(a),l=null,A=await s.requestReferenceSpace(o),Ye.setContext(s),Ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function j(W){for(let J=0;J<W.removed.length;J++){let ge=W.removed[J],Ee=E.indexOf(ge);Ee>=0&&(E[Ee]=null,D[Ee].disconnect(ge))}for(let J=0;J<W.added.length;J++){let ge=W.added[J],Ee=E.indexOf(ge);if(Ee===-1){for(let Xe=0;Xe<D.length;Xe++)if(Xe>=E.length){E.push(ge),Ee=Xe;break}else if(E[Xe]===null){E[Xe]=ge,Ee=Xe;break}if(Ee===-1)break}let we=D[Ee];we&&we.connect(ge)}}let O=new P,re=new P;function ce(W,J,ge){O.setFromMatrixPosition(J.matrixWorld),re.setFromMatrixPosition(ge.matrixWorld);let Ee=O.distanceTo(re),we=J.projectionMatrix.elements,Xe=ge.projectionMatrix.elements,kt=we[14]/(we[10]-1),S=we[14]/(we[10]+1),ht=(we[9]+1)/we[5],Ne=(we[9]-1)/we[5],Fe=(we[8]-1)/we[0],Ie=(Xe[8]+1)/Xe[0],gt=kt*Fe,ye=kt*Ie,ze=Ee/(-Fe+Ie),Et=ze*-Fe;if(J.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Et),W.translateZ(ze),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),we[10]===-1)W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Ct=kt+ze,M=S+ze,m=gt-Et,N=ye+(Ee-Et),Q=ht*S/M*Ct,Z=Ne*S/M*Ct;W.projectionMatrix.makePerspective(m,N,Q,Z,Ct,M),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function Ce(W,J){J===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(J.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let J=W.near,ge=W.far;f.texture!==null&&(f.depthNear>0&&(J=f.depthNear),f.depthFar>0&&(ge=f.depthFar)),H.near=y.near=_.near=J,H.far=y.far=_.far=ge,(V!==H.near||q!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),V=H.near,q=H.far),H.layers.mask=W.layers.mask|6,_.layers.mask=H.layers.mask&3,y.layers.mask=H.layers.mask&5;let Ee=W.parent,we=H.cameras;Ce(H,Ee);for(let Xe=0;Xe<we.length;Xe++)Ce(we[Xe],Ee);we.length===2?ce(H,_,y):H.projectionMatrix.copy(_.projectionMatrix),Oe(W,H,Ee)};function Oe(W,J,ge){ge===null?W.matrix.copy(J.matrixWorld):(W.matrix.copy(ge.matrixWorld),W.matrix.invert(),W.matrix.multiply(J.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Cs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(g===null&&u===null))return a},this.setFoveation=function(W){a=W,g!==null&&(g.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(H)},this.getCameraTexture=function(W){return d[W]};let $e=null;function it(W,J){if(c=J.getViewerPose(l||A),p=J,c!==null){let ge=c.views;u!==null&&(e.setRenderTargetFramebuffer(v,u.framebuffer),e.setRenderTarget(v));let Ee=!1;ge.length!==H.cameras.length&&(H.cameras.length=0,Ee=!0);for(let S=0;S<ge.length;S++){let ht=ge[S],Ne=null;if(u!==null)Ne=u.getViewport(ht);else{let Ie=h.getViewSubImage(g,ht);Ne=Ie.viewport,S===0&&(e.setRenderTargetTextures(v,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(v))}let Fe=F[S];Fe===void 0&&(Fe=new Vt,Fe.layers.enable(S),Fe.viewport=new lt,F[S]=Fe),Fe.matrix.fromArray(ht.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(ht.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),S===0&&(H.matrix.copy(Fe.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ee===!0&&H.cameras.push(Fe)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&C){h=i.getBinding();let S=h.getDepthInformation(ge[0]);S&&S.isValid&&S.texture&&f.init(S,s.renderState)}if(we&&we.includes("camera-access")&&C){e.state.unbindTexture(),h=i.getBinding();for(let S=0;S<ge.length;S++){let ht=ge[S].camera;if(ht){let Ne=d[ht];Ne||(Ne=new dr,d[ht]=Ne);let Fe=h.getCameraImage(ht);Ne.sourceTexture=Fe}}}}for(let ge=0;ge<D.length;ge++){let Ee=E[ge],we=D[ge];Ee!==null&&we!==void 0&&we.update(Ee,J,l||A)}$e&&$e(W,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),p=null}let Ye=new jh;Ye.setAnimationLoop(it),this.setAnimationLoop=function(W){$e=W},this.dispose=function(){}}},Yi=new Tn,lC=new rt;function cC(n,e){function t(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function i(f,d){d.color.getRGB(f.fogColor.value,ll(n)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function s(f,d,w,B,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(f,d):d.isMeshToonMaterial?(r(f,d),h(f,d)):d.isMeshPhongMaterial?(r(f,d),c(f,d)):d.isMeshStandardMaterial?(r(f,d),g(f,d),d.isMeshPhysicalMaterial&&u(f,d,v)):d.isMeshMatcapMaterial?(r(f,d),p(f,d)):d.isMeshDepthMaterial?r(f,d):d.isMeshDistanceMaterial?(r(f,d),C(f,d)):d.isMeshNormalMaterial?r(f,d):d.isLineBasicMaterial?(A(f,d),d.isLineDashedMaterial&&o(f,d)):d.isPointsMaterial?a(f,d,w,B):d.isSpriteMaterial?l(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,t(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===Zt&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,t(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===Zt&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,t(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,t(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let w=e.get(d),B=w.envMap,v=w.envMapRotation;B&&(f.envMap.value=B,Yi.copy(v),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),f.envMapRotation.value.setFromMatrix4(lC.makeRotationFromEuler(Yi)),f.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,f.aoMapTransform))}function A(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform))}function o(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function a(f,d,w,B){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*w,f.scale.value=B*.5,d.map&&(f.map.value=d.map,t(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function l(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function h(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function g(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function u(f,d,w){f.ior.value=d.ior,d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Zt&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=w.texture,f.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,f.specularIntensityMapTransform))}function p(f,d){d.matcap&&(f.matcap.value=d.matcap)}function C(f,d){let w=e.get(d).light;f.referencePosition.value.setFromMatrixPosition(w.matrixWorld),f.nearDistance.value=w.shadow.camera.near,f.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function hC(n,e,t,i){let s={},r={},A=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(w,B){let v=B.program;i.uniformBlockBinding(w,v)}function l(w,B){let v=s[w.id];v===void 0&&(p(w),v=c(w),s[w.id]=v,w.addEventListener("dispose",f));let D=B.program;i.updateUBOMapping(w,D);let E=e.render.frame;r[w.id]!==E&&(g(w),r[w.id]=E)}function c(w){let B=h();w.__bindingPointIndex=B;let v=n.createBuffer(),D=w.__size,E=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,D,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,B,v),v}function h(){for(let w=0;w<o;w++)if(A.indexOf(w)===-1)return A.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(w){let B=s[w.id],v=w.uniforms,D=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,B);for(let E=0,b=v.length;E<b;E++){let U=Array.isArray(v[E])?v[E]:[v[E]];for(let _=0,y=U.length;_<y;_++){let F=U[_];if(u(F,E,_,D)===!0){let H=F.__offset,V=Array.isArray(F.value)?F.value:[F.value],q=0;for(let Y=0;Y<V.length;Y++){let K=V[Y],j=C(K);typeof K=="number"||typeof K=="boolean"?(F.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,H+q,F.__data)):K.isMatrix3?(F.__data[0]=K.elements[0],F.__data[1]=K.elements[1],F.__data[2]=K.elements[2],F.__data[3]=0,F.__data[4]=K.elements[3],F.__data[5]=K.elements[4],F.__data[6]=K.elements[5],F.__data[7]=0,F.__data[8]=K.elements[6],F.__data[9]=K.elements[7],F.__data[10]=K.elements[8],F.__data[11]=0):(K.toArray(F.__data,q),q+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,F.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(w,B,v,D){let E=w.value,b=B+"_"+v;if(D[b]===void 0)return typeof E=="number"||typeof E=="boolean"?D[b]=E:D[b]=E.clone(),!0;{let U=D[b];if(typeof E=="number"||typeof E=="boolean"){if(U!==E)return D[b]=E,!0}else if(U.equals(E)===!1)return U.copy(E),!0}return!1}function p(w){let B=w.uniforms,v=0,D=16;for(let b=0,U=B.length;b<U;b++){let _=Array.isArray(B[b])?B[b]:[B[b]];for(let y=0,F=_.length;y<F;y++){let H=_[y],V=Array.isArray(H.value)?H.value:[H.value];for(let q=0,Y=V.length;q<Y;q++){let K=V[q],j=C(K),O=v%D,re=O%j.boundary,ce=O+re;v+=re,ce!==0&&D-ce<j.storage&&(v+=D-ce),H.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=j.storage}}}let E=v%D;return E>0&&(v+=D-E),w.__size=v,w.__cache={},this}function C(w){let B={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(B.boundary=4,B.storage=4):w.isVector2?(B.boundary=8,B.storage=8):w.isVector3||w.isColor?(B.boundary=16,B.storage=12):w.isVector4?(B.boundary=16,B.storage=16):w.isMatrix3?(B.boundary=48,B.storage=48):w.isMatrix4?(B.boundary=64,B.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),B}function f(w){let B=w.target;B.removeEventListener("dispose",f);let v=A.indexOf(B.__bindingPointIndex);A.splice(v,1),n.deleteBuffer(s[B.id]),delete s[B.id],delete r[B.id]}function d(){for(let w in s)n.deleteBuffer(s[w]);A=[],s={},r={}}return{bind:a,update:l,dispose:d}}var Lo=class{constructor(e={}){let{canvas:t=xh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:A=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:g=!1}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=A;let p=new Uint32Array(4),C=new Int32Array(4),f=null,d=null,w=[],B=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,D=!1;this._outputColorSpace=Pt;let E=0,b=0,U=null,_=-1,y=null,F=new lt,H=new lt,V=null,q=new Ge(0),Y=0,K=t.width,j=t.height,O=1,re=null,ce=null,Ce=new lt(0,0,K,j),Oe=new lt(0,0,K,j),$e=!1,it=new Bs,Ye=!1,W=!1,J=new rt,ge=new P,Ee=new lt,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function kt(){return U===null?O:1}let S=i;function ht(I,R){return t.getContext(I,R)}try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",$,!1),S===null){let R="webgl2";if(S=ht(R,I),S===null)throw ht(R)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Ne,Fe,Ie,gt,ye,ze,Et,Ct,M,m,N,Q,Z,z,xe,ie,_e,ve,te,le,Te,Me,oe,ke;function T(){Ne=new Ep(S),Ne.init(),Me=new AC(S,Ne),Fe=new vp(S,Ne,e,Me),Ie=new sC(S,Ne),Fe.reversedDepthBuffer&&g&&Ie.buffers.depth.setReversed(!0),gt=new Fp(S),ye=new Km,ze=new rC(S,Ne,Ie,ye,Fe,Me,gt),Et=new xp(v),Ct=new bp(v),M=new Nu(S),oe=new yp(S,M),m=new Dp(S,M,gt,oe),N=new Lp(S,m,M,gt),te=new Rp(S,Fe,ze),ie=new Mp(ye),Q=new Qm(v,Et,Ct,Ne,Fe,oe,ie),Z=new cC(v,ye),z=new qm,xe=new $m(Ne),ve=new Ip(v,Et,Ct,Ie,N,u,a),_e=new nC(v,N,Fe),ke=new hC(S,gt,Fe,Ie),le=new _p(S,Ne,gt),Te=new Tp(S,Ne,gt),gt.programs=Q.programs,v.capabilities=Fe,v.extensions=Ne,v.properties=ye,v.renderLists=z,v.shadowMap=_e,v.state=Ie,v.info=gt}T();let ne=new wl(v,S);this.xr=ne,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let I=Ne.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ne.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(I){I!==void 0&&(O=I,this.setSize(K,j,!1))},this.getSize=function(I){return I.set(K,j)},this.setSize=function(I,R,G=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=I,j=R,t.width=Math.floor(I*O),t.height=Math.floor(R*O),G===!0&&(t.style.width=I+"px",t.style.height=R+"px"),this.setViewport(0,0,I,R)},this.getDrawingBufferSize=function(I){return I.set(K*O,j*O).floor()},this.setDrawingBufferSize=function(I,R,G){K=I,j=R,O=G,t.width=Math.floor(I*G),t.height=Math.floor(R*G),this.setViewport(0,0,I,R)},this.getCurrentViewport=function(I){return I.copy(F)},this.getViewport=function(I){return I.copy(Ce)},this.setViewport=function(I,R,G,k){I.isVector4?Ce.set(I.x,I.y,I.z,I.w):Ce.set(I,R,G,k),Ie.viewport(F.copy(Ce).multiplyScalar(O).round())},this.getScissor=function(I){return I.copy(Oe)},this.setScissor=function(I,R,G,k){I.isVector4?Oe.set(I.x,I.y,I.z,I.w):Oe.set(I,R,G,k),Ie.scissor(H.copy(Oe).multiplyScalar(O).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(I){Ie.setScissorTest($e=I)},this.setOpaqueSort=function(I){re=I},this.setTransparentSort=function(I){ce=I},this.getClearColor=function(I){return I.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(I=!0,R=!0,G=!0){let k=0;if(I){let L=!1;if(U!==null){let ee=U.texture.format;L=ee===eo||ee===$A||ee===jA}if(L){let ee=U.texture.type,ae=ee===Rn||ee===xi||ee===Ts||ee===Rs||ee===JA||ee===ZA,fe=ve.getClearColor(),he=ve.getClearAlpha(),De=fe.r,Re=fe.g,Se=fe.b;ae?(p[0]=De,p[1]=Re,p[2]=Se,p[3]=he,S.clearBufferuiv(S.COLOR,0,p)):(C[0]=De,C[1]=Re,C[2]=Se,C[3]=he,S.clearBufferiv(S.COLOR,0,C))}else k|=S.COLOR_BUFFER_BIT}R&&(k|=S.DEPTH_BUFFER_BIT),G&&(k|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",$,!1),ve.dispose(),z.dispose(),xe.dispose(),ye.dispose(),Et.dispose(),Ct.dispose(),N.dispose(),oe.dispose(),ke.dispose(),Q.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",kn),ne.removeEventListener("sessionend",rc),Ti.stop()};function se(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let I=gt.autoReset,R=_e.enabled,G=_e.autoUpdate,k=_e.needsUpdate,L=_e.type;T(),gt.autoReset=I,_e.enabled=R,_e.autoUpdate=G,_e.needsUpdate=k,_e.type=L}function $(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function X(I){let R=I.target;R.removeEventListener("dispose",X),pe(R)}function pe(I){Ue(I),ye.remove(I)}function Ue(I){let R=ye.get(I).programs;R!==void 0&&(R.forEach(function(G){Q.releaseProgram(G)}),I.isShaderMaterial&&Q.releaseShaderCache(I))}this.renderBufferDirect=function(I,R,G,k,L,ee){R===null&&(R=we);let ae=L.isMesh&&L.matrixWorld.determinant()<0,fe=Ng(I,R,G,k,L);Ie.setMaterial(k,ae);let he=G.index,De=1;if(k.wireframe===!0){if(he=m.getWireframeAttribute(G),he===void 0)return;De=2}let Re=G.drawRange,Se=G.attributes.position,We=Re.start*De,tt=(Re.start+Re.count)*De;ee!==null&&(We=Math.max(We,ee.start*De),tt=Math.min(tt,(ee.start+ee.count)*De)),he!==null?(We=Math.max(We,0),tt=Math.min(tt,he.count)):Se!=null&&(We=Math.max(We,0),tt=Math.min(tt,Se.count));let ft=tt-We;if(ft<0||ft===1/0)return;oe.setup(L,k,fe,G,he);let ot,st=le;if(he!==null&&(ot=M.get(he),st=Te,st.setIndex(ot)),L.isMesh)k.wireframe===!0?(Ie.setLineWidth(k.wireframeLinewidth*kt()),st.setMode(S.LINES)):st.setMode(S.TRIANGLES);else if(L.isLine){let be=k.linewidth;be===void 0&&(be=1),Ie.setLineWidth(be*kt()),L.isLineSegments?st.setMode(S.LINES):L.isLineLoop?st.setMode(S.LINE_LOOP):st.setMode(S.LINE_STRIP)}else L.isPoints?st.setMode(S.POINTS):L.isSprite&&st.setMode(S.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))st.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let be=L._multiDrawStarts,ut=L._multiDrawCounts,Ze=L._multiDrawCount,ln=he?M.get(he).bytesPerElement:1,es=ye.get(k).currentProgram.getUniforms();for(let cn=0;cn<Ze;cn++)es.setValue(S,"_gl_DrawID",cn),st.render(be[cn]/ln,ut[cn])}else if(L.isInstancedMesh)st.renderInstances(We,ft,L.count);else if(G.isInstancedBufferGeometry){let be=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ut=Math.min(G.instanceCount,be);st.renderInstances(We,ft,ut)}else st.render(We,ft)};function At(I,R,G){I.transparent===!0&&I.side===tn&&I.forceSinglePass===!1?(I.side=Zt,I.needsUpdate=!0,Vr(I,R,G),I.side=ni,I.needsUpdate=!0,Vr(I,R,G),I.side=tn):Vr(I,R,G)}this.compile=function(I,R,G=null){G===null&&(G=I),d=xe.get(G),d.init(R),B.push(d),G.traverseVisible(function(L){L.isLight&&L.layers.test(R.layers)&&(d.pushLight(L),L.castShadow&&d.pushShadow(L))}),I!==G&&I.traverseVisible(function(L){L.isLight&&L.layers.test(R.layers)&&(d.pushLight(L),L.castShadow&&d.pushShadow(L))}),d.setupLights();let k=new Set;return I.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let ee=L.material;if(ee)if(Array.isArray(ee))for(let ae=0;ae<ee.length;ae++){let fe=ee[ae];At(fe,G,L),k.add(fe)}else At(ee,G,L),k.add(ee)}),d=B.pop(),k},this.compileAsync=function(I,R,G=null){let k=this.compile(I,R,G);return new Promise(L=>{function ee(){if(k.forEach(function(ae){ye.get(ae).currentProgram.isReady()&&k.delete(ae)}),k.size===0){L(I);return}setTimeout(ee,10)}Ne.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let je=null;function Xn(I){je&&je(I)}function kn(){Ti.stop()}function rc(){Ti.start()}let Ti=new jh;Ti.setAnimationLoop(Xn),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(I){je=I,ne.setAnimationLoop(I),I===null?Ti.stop():Ti.start()},ne.addEventListener("sessionstart",kn),ne.addEventListener("sessionend",rc),this.render=function(I,R){if(R!==void 0&&R.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(R),R=ne.getCamera()),I.isScene===!0&&I.onBeforeRender(v,I,R,U),d=xe.get(I,B.length),d.init(R),B.push(d),J.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),it.setFromProjectionMatrix(J,Dn,R.reversedDepth),W=this.localClippingEnabled,Ye=ie.init(this.clippingPlanes,W),f=z.get(I,w.length),f.init(),w.push(f),ne.enabled===!0&&ne.isPresenting===!0){let ee=v.xr.getDepthSensingMesh();ee!==null&&aa(ee,R,-1/0,v.sortObjects)}aa(I,R,0,v.sortObjects),f.finish(),v.sortObjects===!0&&f.sort(re,ce),Xe=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Xe&&ve.addToRenderList(f,I),this.info.render.frame++,Ye===!0&&ie.beginShadows();let G=d.state.shadowsArray;_e.render(G,I,R),Ye===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=f.opaque,L=f.transmissive;if(d.setupLights(),R.isArrayCamera){let ee=R.cameras;if(L.length>0)for(let ae=0,fe=ee.length;ae<fe;ae++){let he=ee[ae];oc(k,L,I,he)}Xe&&ve.render(I);for(let ae=0,fe=ee.length;ae<fe;ae++){let he=ee[ae];Ac(f,I,he,he.viewport)}}else L.length>0&&oc(k,L,I,R),Xe&&ve.render(I),Ac(f,I,R);U!==null&&b===0&&(ze.updateMultisampleRenderTarget(U),ze.updateRenderTargetMipmap(U)),I.isScene===!0&&I.onAfterRender(v,I,R),oe.resetDefaultState(),_=-1,y=null,B.pop(),B.length>0?(d=B[B.length-1],Ye===!0&&ie.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?f=w[w.length-1]:f=null};function aa(I,R,G,k){if(I.visible===!1)return;if(I.layers.test(R.layers)){if(I.isGroup)G=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(R);else if(I.isLight)d.pushLight(I),I.castShadow&&d.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||it.intersectsSprite(I)){k&&Ee.setFromMatrixPosition(I.matrixWorld).applyMatrix4(J);let ae=N.update(I),fe=I.material;fe.visible&&f.push(I,ae,fe,G,Ee.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||it.intersectsObject(I))){let ae=N.update(I),fe=I.material;if(k&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ee.copy(I.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),Ee.copy(ae.boundingSphere.center)),Ee.applyMatrix4(I.matrixWorld).applyMatrix4(J)),Array.isArray(fe)){let he=ae.groups;for(let De=0,Re=he.length;De<Re;De++){let Se=he[De],We=fe[Se.materialIndex];We&&We.visible&&f.push(I,ae,We,G,Ee.z,Se)}}else fe.visible&&f.push(I,ae,fe,G,Ee.z,null)}}let ee=I.children;for(let ae=0,fe=ee.length;ae<fe;ae++)aa(ee[ae],R,G,k)}function Ac(I,R,G,k){let L=I.opaque,ee=I.transmissive,ae=I.transparent;d.setupLightsView(G),Ye===!0&&ie.setGlobalState(v.clippingPlanes,G),k&&Ie.viewport(F.copy(k)),L.length>0&&zr(L,R,G),ee.length>0&&zr(ee,R,G),ae.length>0&&zr(ae,R,G),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function oc(I,R,G,k){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[k.id]===void 0&&(d.state.transmissionRenderTarget[k.id]=new zn(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?Fs:Rn,minFilter:vn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let ee=d.state.transmissionRenderTarget[k.id],ae=k.viewport||F;ee.setSize(ae.z*v.transmissionResolutionScale,ae.w*v.transmissionResolutionScale);let fe=v.getRenderTarget(),he=v.getActiveCubeFace(),De=v.getActiveMipmapLevel();v.setRenderTarget(ee),v.getClearColor(q),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),Xe&&ve.render(G);let Re=v.toneMapping;v.toneMapping=ri;let Se=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),d.setupLightsView(k),Ye===!0&&ie.setGlobalState(v.clippingPlanes,k),zr(I,G,k),ze.updateMultisampleRenderTarget(ee),ze.updateRenderTargetMipmap(ee),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let tt=0,ft=R.length;tt<ft;tt++){let ot=R[tt],st=ot.object,be=ot.geometry,ut=ot.material,Ze=ot.group;if(ut.side===tn&&st.layers.test(k.layers)){let ln=ut.side;ut.side=Zt,ut.needsUpdate=!0,ac(st,G,k,be,ut,Ze),ut.side=ln,ut.needsUpdate=!0,We=!0}}We===!0&&(ze.updateMultisampleRenderTarget(ee),ze.updateRenderTargetMipmap(ee))}v.setRenderTarget(fe,he,De),v.setClearColor(q,Y),Se!==void 0&&(k.viewport=Se),v.toneMapping=Re}function zr(I,R,G){let k=R.isScene===!0?R.overrideMaterial:null;for(let L=0,ee=I.length;L<ee;L++){let ae=I[L],fe=ae.object,he=ae.geometry,De=ae.group,Re=ae.material;Re.allowOverride===!0&&k!==null&&(Re=k),fe.layers.test(G.layers)&&ac(fe,R,G,he,Re,De)}}function ac(I,R,G,k,L,ee){I.onBeforeRender(v,R,G,k,L,ee),I.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),L.onBeforeRender(v,R,G,k,I,ee),L.transparent===!0&&L.side===tn&&L.forceSinglePass===!1?(L.side=Zt,L.needsUpdate=!0,v.renderBufferDirect(G,R,k,L,I,ee),L.side=ni,L.needsUpdate=!0,v.renderBufferDirect(G,R,k,L,I,ee),L.side=tn):v.renderBufferDirect(G,R,k,L,I,ee),I.onAfterRender(v,R,G,k,L,ee)}function Vr(I,R,G){R.isScene!==!0&&(R=we);let k=ye.get(I),L=d.state.lights,ee=d.state.shadowsArray,ae=L.state.version,fe=Q.getParameters(I,L.state,ee,R,G),he=Q.getProgramCacheKey(fe),De=k.programs;k.environment=I.isMeshStandardMaterial?R.environment:null,k.fog=R.fog,k.envMap=(I.isMeshStandardMaterial?Ct:Et).get(I.envMap||k.environment),k.envMapRotation=k.environment!==null&&I.envMap===null?R.environmentRotation:I.envMapRotation,De===void 0&&(I.addEventListener("dispose",X),De=new Map,k.programs=De);let Re=De.get(he);if(Re!==void 0){if(k.currentProgram===Re&&k.lightsStateVersion===ae)return cc(I,fe),Re}else fe.uniforms=Q.getUniforms(I),I.onBeforeCompile(fe,v),Re=Q.acquireProgram(fe,he),De.set(he,Re),k.uniforms=fe.uniforms;let Se=k.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Se.clippingPlanes=ie.uniform),cc(I,fe),k.needsLights=Gg(I),k.lightsStateVersion=ae,k.needsLights&&(Se.ambientLightColor.value=L.state.ambient,Se.lightProbe.value=L.state.probe,Se.directionalLights.value=L.state.directional,Se.directionalLightShadows.value=L.state.directionalShadow,Se.spotLights.value=L.state.spot,Se.spotLightShadows.value=L.state.spotShadow,Se.rectAreaLights.value=L.state.rectArea,Se.ltc_1.value=L.state.rectAreaLTC1,Se.ltc_2.value=L.state.rectAreaLTC2,Se.pointLights.value=L.state.point,Se.pointLightShadows.value=L.state.pointShadow,Se.hemisphereLights.value=L.state.hemi,Se.directionalShadowMap.value=L.state.directionalShadowMap,Se.directionalShadowMatrix.value=L.state.directionalShadowMatrix,Se.spotShadowMap.value=L.state.spotShadowMap,Se.spotLightMatrix.value=L.state.spotLightMatrix,Se.spotLightMap.value=L.state.spotLightMap,Se.pointShadowMap.value=L.state.pointShadowMap,Se.pointShadowMatrix.value=L.state.pointShadowMatrix),k.currentProgram=Re,k.uniformsList=null,Re}function lc(I){if(I.uniformsList===null){let R=I.currentProgram.getUniforms();I.uniformsList=Hs.seqWithValue(R.seq,I.uniforms)}return I.uniformsList}function cc(I,R){let G=ye.get(I);G.outputColorSpace=R.outputColorSpace,G.batching=R.batching,G.batchingColor=R.batchingColor,G.instancing=R.instancing,G.instancingColor=R.instancingColor,G.instancingMorph=R.instancingMorph,G.skinning=R.skinning,G.morphTargets=R.morphTargets,G.morphNormals=R.morphNormals,G.morphColors=R.morphColors,G.morphTargetsCount=R.morphTargetsCount,G.numClippingPlanes=R.numClippingPlanes,G.numIntersection=R.numClipIntersection,G.vertexAlphas=R.vertexAlphas,G.vertexTangents=R.vertexTangents,G.toneMapping=R.toneMapping}function Ng(I,R,G,k,L){R.isScene!==!0&&(R=we),ze.resetTextureUnits();let ee=R.fog,ae=k.isMeshStandardMaterial?R.environment:null,fe=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ki,he=(k.isMeshStandardMaterial?Ct:Et).get(k.envMap||ae),De=k.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Re=!!G.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Se=!!G.morphAttributes.position,We=!!G.morphAttributes.normal,tt=!!G.morphAttributes.color,ft=ri;k.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ft=v.toneMapping);let ot=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,st=ot!==void 0?ot.length:0,be=ye.get(k),ut=d.state.lights;if(Ye===!0&&(W===!0||I!==y)){let qt=I===y&&k.id===_;ie.setState(k,I,qt)}let Ze=!1;k.version===be.__version?(be.needsLights&&be.lightsStateVersion!==ut.state.version||be.outputColorSpace!==fe||L.isBatchedMesh&&be.batching===!1||!L.isBatchedMesh&&be.batching===!0||L.isBatchedMesh&&be.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&be.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&be.instancing===!1||!L.isInstancedMesh&&be.instancing===!0||L.isSkinnedMesh&&be.skinning===!1||!L.isSkinnedMesh&&be.skinning===!0||L.isInstancedMesh&&be.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&be.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&be.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&be.instancingMorph===!1&&L.morphTexture!==null||be.envMap!==he||k.fog===!0&&be.fog!==ee||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==ie.numPlanes||be.numIntersection!==ie.numIntersection)||be.vertexAlphas!==De||be.vertexTangents!==Re||be.morphTargets!==Se||be.morphNormals!==We||be.morphColors!==tt||be.toneMapping!==ft||be.morphTargetsCount!==st)&&(Ze=!0):(Ze=!0,be.__version=k.version);let ln=be.currentProgram;Ze===!0&&(ln=Vr(k,R,L));let es=!1,cn=!1,Js=!1,dt=ln.getUniforms(),mn=be.uniforms;if(Ie.useProgram(ln.program)&&(es=!0,cn=!0,Js=!0),k.id!==_&&(_=k.id,cn=!0),es||y!==I){Ie.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),dt.setValue(S,"projectionMatrix",I.projectionMatrix),dt.setValue(S,"viewMatrix",I.matrixWorldInverse);let en=dt.map.cameraPosition;en!==void 0&&en.setValue(S,ge.setFromMatrixPosition(I.matrixWorld)),Fe.logarithmicDepthBuffer&&dt.setValue(S,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&dt.setValue(S,"isOrthographic",I.isOrthographicCamera===!0),y!==I&&(y=I,cn=!0,Js=!0)}if(L.isSkinnedMesh){dt.setOptional(S,L,"bindMatrix"),dt.setOptional(S,L,"bindMatrixInverse");let qt=L.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),dt.setValue(S,"boneTexture",qt.boneTexture,ze))}L.isBatchedMesh&&(dt.setOptional(S,L,"batchingTexture"),dt.setValue(S,"batchingTexture",L._matricesTexture,ze),dt.setOptional(S,L,"batchingIdTexture"),dt.setValue(S,"batchingIdTexture",L._indirectTexture,ze),dt.setOptional(S,L,"batchingColorTexture"),L._colorsTexture!==null&&dt.setValue(S,"batchingColorTexture",L._colorsTexture,ze));let Cn=G.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&te.update(L,G,ln),(cn||be.receiveShadow!==L.receiveShadow)&&(be.receiveShadow=L.receiveShadow,dt.setValue(S,"receiveShadow",L.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(mn.envMap.value=he,mn.flipEnvMap.value=he.isCubeTexture&&he.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&R.environment!==null&&(mn.envMapIntensity.value=R.environmentIntensity),cn&&(dt.setValue(S,"toneMappingExposure",v.toneMappingExposure),be.needsLights&&Hg(mn,Js),ee&&k.fog===!0&&Z.refreshFogUniforms(mn,ee),Z.refreshMaterialUniforms(mn,k,O,j,d.state.transmissionRenderTarget[I.id]),Hs.upload(S,lc(be),mn,ze)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Hs.upload(S,lc(be),mn,ze),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&dt.setValue(S,"center",L.center),dt.setValue(S,"modelViewMatrix",L.modelViewMatrix),dt.setValue(S,"normalMatrix",L.normalMatrix),dt.setValue(S,"modelMatrix",L.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let qt=k.uniformsGroups;for(let en=0,la=qt.length;en<la;en++){let Fi=qt[en];ke.update(Fi,ln),ke.bind(Fi,ln)}}return ln}function Hg(I,R){I.ambientLightColor.needsUpdate=R,I.lightProbe.needsUpdate=R,I.directionalLights.needsUpdate=R,I.directionalLightShadows.needsUpdate=R,I.pointLights.needsUpdate=R,I.pointLightShadows.needsUpdate=R,I.spotLights.needsUpdate=R,I.spotLightShadows.needsUpdate=R,I.rectAreaLights.needsUpdate=R,I.hemisphereLights.needsUpdate=R}function Gg(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(I,R,G){let k=ye.get(I);k.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),ye.get(I.texture).__webglTexture=R,ye.get(I.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:G,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,R){let G=ye.get(I);G.__webglFramebuffer=R,G.__useDefaultFramebuffer=R===void 0};let kg=S.createFramebuffer();this.setRenderTarget=function(I,R=0,G=0){U=I,E=R,b=G;let k=!0,L=null,ee=!1,ae=!1;if(I){let he=ye.get(I);if(he.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(S.FRAMEBUFFER,null),k=!1;else if(he.__webglFramebuffer===void 0)ze.setupRenderTarget(I);else if(he.__hasExternalTextures)ze.rebindTextures(I,ye.get(I.texture).__webglTexture,ye.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Se=I.depthTexture;if(he.__boundDepthTexture!==Se){if(Se!==null&&ye.has(Se)&&(I.width!==Se.image.width||I.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(I)}}let De=I.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(ae=!0);let Re=ye.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Re[R])?L=Re[R][G]:L=Re[R],ee=!0):I.samples>0&&ze.useMultisampledRTT(I)===!1?L=ye.get(I).__webglMultisampledFramebuffer:Array.isArray(Re)?L=Re[G]:L=Re,F.copy(I.viewport),H.copy(I.scissor),V=I.scissorTest}else F.copy(Ce).multiplyScalar(O).floor(),H.copy(Oe).multiplyScalar(O).floor(),V=$e;if(G!==0&&(L=kg),Ie.bindFramebuffer(S.FRAMEBUFFER,L)&&k&&Ie.drawBuffers(I,L),Ie.viewport(F),Ie.scissor(H),Ie.setScissorTest(V),ee){let he=ye.get(I.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+R,he.__webglTexture,G)}else if(ae){let he=R;for(let De=0;De<I.textures.length;De++){let Re=ye.get(I.textures[De]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+De,Re.__webglTexture,G,he)}}else if(I!==null&&G!==0){let he=ye.get(I.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,he.__webglTexture,G)}_=-1},this.readRenderTargetPixels=function(I,R,G,k,L,ee,ae,fe=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=ye.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ae!==void 0&&(he=he[ae]),he){Ie.bindFramebuffer(S.FRAMEBUFFER,he);try{let De=I.textures[fe],Re=De.format,Se=De.type;if(!Fe.textureFormatReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(Se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=I.width-k&&G>=0&&G<=I.height-L&&(I.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+fe),S.readPixels(R,G,k,L,Me.convert(Re),Me.convert(Se),ee))}finally{let De=U!==null?ye.get(U).__webglFramebuffer:null;Ie.bindFramebuffer(S.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(I,R,G,k,L,ee,ae,fe=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=ye.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ae!==void 0&&(he=he[ae]),he)if(R>=0&&R<=I.width-k&&G>=0&&G<=I.height-L){Ie.bindFramebuffer(S.FRAMEBUFFER,he);let De=I.textures[fe],Re=De.format,Se=De.type;if(!Fe.textureFormatReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(Se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,We),S.bufferData(S.PIXEL_PACK_BUFFER,ee.byteLength,S.STREAM_READ),I.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+fe),S.readPixels(R,G,k,L,Me.convert(Re),Me.convert(Se),0);let tt=U!==null?ye.get(U).__webglFramebuffer:null;Ie.bindFramebuffer(S.FRAMEBUFFER,tt);let ft=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await Bh(S,ft,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,We),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,ee),S.deleteBuffer(We),S.deleteSync(ft),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,R=null,G=0){let k=Math.pow(2,-G),L=Math.floor(I.image.width*k),ee=Math.floor(I.image.height*k),ae=R!==null?R.x:0,fe=R!==null?R.y:0;ze.setTexture2D(I,0),S.copyTexSubImage2D(S.TEXTURE_2D,G,0,0,ae,fe,L,ee),Ie.unbindTexture()};let Og=S.createFramebuffer(),zg=S.createFramebuffer();this.copyTextureToTexture=function(I,R,G=null,k=null,L=0,ee=null){ee===null&&(L!==0?(ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=L,L=0):ee=0);let ae,fe,he,De,Re,Se,We,tt,ft,ot=I.isCompressedTexture?I.mipmaps[ee]:I.image;if(G!==null)ae=G.max.x-G.min.x,fe=G.max.y-G.min.y,he=G.isBox3?G.max.z-G.min.z:1,De=G.min.x,Re=G.min.y,Se=G.isBox3?G.min.z:0;else{let Cn=Math.pow(2,-L);ae=Math.floor(ot.width*Cn),fe=Math.floor(ot.height*Cn),I.isDataArrayTexture?he=ot.depth:I.isData3DTexture?he=Math.floor(ot.depth*Cn):he=1,De=0,Re=0,Se=0}k!==null?(We=k.x,tt=k.y,ft=k.z):(We=0,tt=0,ft=0);let st=Me.convert(R.format),be=Me.convert(R.type),ut;R.isData3DTexture?(ze.setTexture3D(R,0),ut=S.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(ze.setTexture2DArray(R,0),ut=S.TEXTURE_2D_ARRAY):(ze.setTexture2D(R,0),ut=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,R.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,R.unpackAlignment);let Ze=S.getParameter(S.UNPACK_ROW_LENGTH),ln=S.getParameter(S.UNPACK_IMAGE_HEIGHT),es=S.getParameter(S.UNPACK_SKIP_PIXELS),cn=S.getParameter(S.UNPACK_SKIP_ROWS),Js=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,ot.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,ot.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,De),S.pixelStorei(S.UNPACK_SKIP_ROWS,Re),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Se);let dt=I.isDataArrayTexture||I.isData3DTexture,mn=R.isDataArrayTexture||R.isData3DTexture;if(I.isDepthTexture){let Cn=ye.get(I),qt=ye.get(R),en=ye.get(Cn.__renderTarget),la=ye.get(qt.__renderTarget);Ie.bindFramebuffer(S.READ_FRAMEBUFFER,en.__webglFramebuffer),Ie.bindFramebuffer(S.DRAW_FRAMEBUFFER,la.__webglFramebuffer);for(let Fi=0;Fi<he;Fi++)dt&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ye.get(I).__webglTexture,L,Se+Fi),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ye.get(R).__webglTexture,ee,ft+Fi)),S.blitFramebuffer(De,Re,ae,fe,We,tt,ae,fe,S.DEPTH_BUFFER_BIT,S.NEAREST);Ie.bindFramebuffer(S.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(L!==0||I.isRenderTargetTexture||ye.has(I)){let Cn=ye.get(I),qt=ye.get(R);Ie.bindFramebuffer(S.READ_FRAMEBUFFER,Og),Ie.bindFramebuffer(S.DRAW_FRAMEBUFFER,zg);for(let en=0;en<he;en++)dt?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Cn.__webglTexture,L,Se+en):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Cn.__webglTexture,L),mn?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,qt.__webglTexture,ee,ft+en):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,qt.__webglTexture,ee),L!==0?S.blitFramebuffer(De,Re,ae,fe,We,tt,ae,fe,S.COLOR_BUFFER_BIT,S.NEAREST):mn?S.copyTexSubImage3D(ut,ee,We,tt,ft+en,De,Re,ae,fe):S.copyTexSubImage2D(ut,ee,We,tt,De,Re,ae,fe);Ie.bindFramebuffer(S.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else mn?I.isDataTexture||I.isData3DTexture?S.texSubImage3D(ut,ee,We,tt,ft,ae,fe,he,st,be,ot.data):R.isCompressedArrayTexture?S.compressedTexSubImage3D(ut,ee,We,tt,ft,ae,fe,he,st,ot.data):S.texSubImage3D(ut,ee,We,tt,ft,ae,fe,he,st,be,ot):I.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,ee,We,tt,ae,fe,st,be,ot.data):I.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,ee,We,tt,ot.width,ot.height,st,ot.data):S.texSubImage2D(S.TEXTURE_2D,ee,We,tt,ae,fe,st,be,ot);S.pixelStorei(S.UNPACK_ROW_LENGTH,Ze),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,ln),S.pixelStorei(S.UNPACK_SKIP_PIXELS,es),S.pixelStorei(S.UNPACK_SKIP_ROWS,cn),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Js),ee===0&&R.generateMipmaps&&S.generateMipmap(ut),Ie.unbindTexture()},this.initRenderTarget=function(I){ye.get(I).__webglFramebuffer===void 0&&ze.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ze.setTextureCube(I,0):I.isData3DTexture?ze.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ze.setTexture2DArray(I,0):ze.setTexture2D(I,0),Ie.unbindTexture()},this.resetState=function(){E=0,b=0,U=null,Ie.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var ig={type:"change"},El={type:"start"},rg={type:"end"},Uo=new mi,sg=new yn,uC=Math.cos(70*Tr.DEG2RAD),wt=new P,nn=2*Math.PI,nt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},bl=1e-6,No=class extends Mr{constructor(e,t=null){super(e,t),this.state=nt.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:vi.ROTATE,MIDDLE:vi.DOLLY,RIGHT:vi.PAN},this.touches={ONE:Mi.ROTATE,TWO:Mi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new _n,this._lastTargetPosition=new P,this._quat=new _n().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ds,this._sphericalDelta=new Ds,this._scale=1,this._panOffset=new P,this._rotateStart=new Le,this._rotateEnd=new Le,this._rotateDelta=new Le,this._panStart=new Le,this._panEnd=new Le,this._panDelta=new Le,this._dollyStart=new Le,this._dollyEnd=new Le,this._dollyDelta=new Le,this._dollyDirection=new P,this._mouse=new Le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=fC.bind(this),this._onPointerDown=dC.bind(this),this._onPointerUp=pC.bind(this),this._onContextMenu=MC.bind(this),this._onMouseWheel=IC.bind(this),this._onKeyDown=yC.bind(this),this._onTouchStart=_C.bind(this),this._onTouchMove=vC.bind(this),this._onMouseDown=mC.bind(this),this._onMouseMove=CC.bind(this),this._interceptControlDown=xC.bind(this),this._interceptControlUp=BC.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ig),this.update(),this.state=nt.NONE}update(e=null){let t=this.object.position;wt.copy(t).sub(this.target),wt.applyQuaternion(this._quat),this._spherical.setFromVector3(wt),this.autoRotate&&this.state===nt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=nn:i>Math.PI&&(i-=nn),s<-Math.PI?s+=nn:s>Math.PI&&(s-=nn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let A=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=A!=this._spherical.radius}if(wt.setFromSpherical(this._spherical),wt.applyQuaternion(this._quatInverse),t.copy(this.target).add(wt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let A=null;if(this.object.isPerspectiveCamera){let o=wt.length();A=this._clampDistance(o*this._scale);let a=o-A;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),r=!!a}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=a!==this.object.zoom;let l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),A=wt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;A!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(A).add(this.object.position):(Uo.origin.copy(this.object.position),Uo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Uo.direction))<uC?this.object.lookAt(this.target):(sg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Uo.intersectPlane(sg,this.target))))}else if(this.object.isOrthographicCamera){let A=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),A!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>bl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>bl||this._lastTargetPosition.distanceToSquared(this.target)>bl?(this.dispatchEvent(ig),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?nn/60*this.autoRotateSpeed*e:nn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){wt.setFromMatrixColumn(t,0),wt.multiplyScalar(-e),this._panOffset.add(wt)}_panUp(e,t){this.screenSpacePanning===!0?wt.setFromMatrixColumn(t,1):(wt.setFromMatrixColumn(t,0),wt.crossVectors(this.object.up,wt)),wt.multiplyScalar(e),this._panOffset.add(wt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;wt.copy(s).sub(this.target);let r=wt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,A=i.width,o=i.height;this._mouse.x=s/A*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let A=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(A,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function dC(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function fC(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function pC(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(rg),this.state=nt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function mC(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case vi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=nt.DOLLY;break;case vi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=nt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=nt.ROTATE}break;case vi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=nt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=nt.PAN}break;default:this.state=nt.NONE}this.state!==nt.NONE&&this.dispatchEvent(El)}function CC(n){switch(this.state){case nt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case nt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case nt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function IC(n){this.enabled===!1||this.enableZoom===!1||this.state!==nt.NONE||(n.preventDefault(),this.dispatchEvent(El),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(rg))}function yC(n){this.enabled!==!1&&this._handleKeyDown(n)}function _C(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Mi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=nt.TOUCH_ROTATE;break;case Mi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=nt.TOUCH_PAN;break;default:this.state=nt.NONE}break;case 2:switch(this.touches.TWO){case Mi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=nt.TOUCH_DOLLY_PAN;break;case Mi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=nt.TOUCH_DOLLY_ROTATE;break;default:this.state=nt.NONE}break;default:this.state=nt.NONE}this.state!==nt.NONE&&this.dispatchEvent(El)}function vC(n){switch(this._trackPointer(n),this.state){case nt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case nt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case nt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case nt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=nt.NONE}}function MC(n){this.enabled!==!1&&n.preventDefault()}function xC(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function BC(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var x=n=>document.getElementById(n),pt=n=>n.toLocaleString("en-US"),an=P;Mt.DEFAULT_UP.set(0,0,1);var St;try{St=new Lo({antialias:!0,alpha:!0,logarithmicDepthBuffer:!0})}catch(n){throw x("loading").innerHTML='\u6D4F\u89C8\u5668\u672A\u5F00\u542F WebGL 2\u3002<br><a href="\u6A21\u578B/LH.png">\u4E34\u6D77\u9547\u6E32\u67D3\u56FE</a>\u3000<a href="\u6A21\u578B/NX.png">\u5357\u5C0F\u543E\u6751\u6E32\u67D3\u56FE</a>',n}var Lt=x("stage"),pn=new gr,Ke=new Vt(42,1,.6,135e3),Ws=St.domElement;Lt.append(Ws);St.setPixelRatio(Math.min(Math.max(window.devicePixelRatio,innerWidth<1800?1.35:1),1.75));St.shadowMap.enabled=!0;St.shadowMap.type=xr;St.shadowMap.autoUpdate=!1;St.shadowMap.needsUpdate=!0;var Be=new No(Ke,Ws);Be.minDistance=38;Be.maxDistance=95e3;Be.maxPolarAngle=1.35;Be.screenSpacePanning=!1;Be.zoomSpeed=1.3;Be.zoomToCursor=!0;var wC=new Ir(16776954,12831958,1.33),An=new _r(16774369,2.84);An.castShadow=!0;An.shadow.mapSize.set(2048,2048);An.shadow.normalBias=.13;An.shadow.bias=-16e-5;An.shadow.radius=2.2;pn.add(wC,An,An.target);pn.background=new Ge(14477291);pn.fog=new hr(14477291,400,1600);var $o=["#188873","#dfb04b","#ce6045"],gg=["\u4F30\u503C\u63A5\u8FD1","\u8BC1\u636E\u6709\u9650","\u9AD8\u5EA6\u5F85\u67E5"],Ag={LH:{name:"\u4E34\u6D77\u9547",reg:"\u6C5F\u82CF \xB7 \u76D0\u57CE\u5E02\u5C04\u9633\u53BF",dates:["2026-10-14","2026-11-30"],sample:"20250106",cx:120.232594,cy:33.991267,views:[["\u68C0\u7D22\u7A97"],["\u9547\u4E2D\u5FC3",0,0,444],["\u6CB3\u9053",65,-53,262],["\u6865\u5934\u8FD1\u666F",141,-64,91],["\u540C\u80DC\u793E\u533A"],["\u53CC\u6D0B\u6E2F\u793E\u533A"]]},NX:{name:"\u5357\u5C0F\u543E\u6751",reg:"\u6CB3\u5317 \xB7 \u664B\u5DDE\u5E02\u4E1C\u91CC\u5E84\u9547",dates:["2026-09-23","2026-11-22"],sample:"20250716",cx:115.079899,cy:37.944841,views:[["\u68C0\u7D22\u7A97"],["\u6751\u4E2D\u5FC3",0,0,415],["\u4E3B\u8857",10,0,239],["\u8857\u89D2\u8FD1\u666F",16,6,89],["\u6751\u5317",0,410,800],["\u6751\u5357",0,-400,780]]}},de,vt,Pe,Wt;var sn=!1,wn=0,me={},oi={},Dl=!1,fn=null,ug=1,Vl,bt=!1;var qn=new un;var Bn=!1,dg=null,yt=0,ea=!1,Ql={value:1};function SC(n,e){function t(i,s,r,A){let o=r*A,a=s*A,l=s/r,c=new Uint8Array(n,i,a),h=new Uint8Array(a);for(let u=0;u<o;u++){let p=u*l;for(let C=u;C<a;C+=o)h[C]=c[p++]}let g=A===4?new Uint32Array(h.buffer):h;for(let u=r;u<s;u++)g[u]+=g[u-r];c.set(h)}for(let i of e)t(i.start,i.n*3,3,4),t(i.start+i.n*12,i.f*3,1,4),i.faces!=null&&t(i.faces,i.f,1,4),i.colors!=null&&t(i.colors,i.n*3,3,1);return n}var bC={LH:"AACA4QAAgOEAAIDhAACA1wAAgNwAAIClWCiAqtgAgH24AIBa0ACAZKgAgF8IAIBzMACAeNAAgFrgAIBQYACAeLAAgLT4AICRsACAfTAAgFUAAIB4AACAeAAAgGkAAIBQAACAVQAAgFoAAIBVAACAVQAAgFAAAIBLAACASwAAgFBgAIBzkACAX1AAgGTYAICC6ACAWugAgEG4AIBV8ACAVfgAgEH4AIBL+ACAWtgAgF/4AIBQ+ACAZKgAgFr4AIBpgACAWgAAgG4AAIDNAACAzQAAgMgAAICbAACAUAAAgDcAAIBBAACAWgAAgEsAAIBzAACAX1gAgFq4AIBQqACARvgAgEv4AIBL+ACAS/gAgFX4AIBf+CiAX8CWgKAYAICRAACAXwAAgHMAAIBQAACAQQAAgEsAAIBpAACAZAAAgGkAAIBLAACASwAAgFUAAIBkAACAZAAAgIcAAICqAG6AfQAAJHNgAAQ8+AB8LcAKgCjYAIAy+ACAS/gAgEHwAIA8AACA5gAAgOYAAIDhAACA0gAAgNcAAICMSACAtOAAgHPoAIBzaACAblgAgG4AAICCCACAeLAAgGngAIBuWACAeGgAgLSIAICH2ACAh0AAgIwARoB4CGSAaSgAgFUAAIBuAACAbgAAgGQAAIBVAACASwAAgEsAAIBGAACAVQAAgFqQAIBk+ACAS4AAgHPgAICC+ACAWvgAgEHAAIBV6ACAVfAAgDzgAIA84ACAWqgAgF+wAIBGsACAX5AAgFW4AIBLUACAXwAAgHMAAIDNAACA0gAAgM0AAICWAACAUAAAgDcAAIBGAACAggAAgFAAAIB4AACAS2gAgFD4AIBQ+ACARvgAgEv4AIBf+ACAX/gAgHP4AIBf+ACAX7h4gKUQAICCAACAWgAAgGQAAIBQAACARgAAgFAAAIBVAACAVQAAgFoAAIBVAACASwAAgGQAAIBfAACAXwAAgH0AAIDNAGSAhwAAJFVgAARL+AB8PMAAgCjgAIBG+ACAS/gAgFX4AIA8AACA4QAAgOEAAIDcWACAr4gAgLlwAIC0MACApdgAgFXgAIBk+ACAbrgAgIIQAICWKACAbqAAgFrQAIBQkACAbqAAgH34AIA8sACAc4AAgIdwAIDIgACA18gAgK+AAICgYACAoFAAgG4AAIBaMACAcxgAgG4AAIBVAACAVQAAgFowAIBuoACAWoAAgH2gAIB4qACAc6gAgFWgAIBBsACAULAAgEu4AIBBuACAUOAAgGnwAIBB8ACAWqAAgFq4AIBuUACAXwAAgGkAAIDNAACAzQAegMgAAICMAACARgAAgEEAAIBBAACAXwAAgEsAAIB9AACARnBQgEv4AIBG+ACARvgAgEv4AIBf+ACAX/gAgGn4AIBa+ACAX5h4gK8AAICHAHiAjABkgIcARoBzADKAaXBGgHiAZIBpQAqAfSgAgHgoAIBfKACAWiAAgFoYAIBkGACAXygAgJE4AIDIIKqAqgAAJGRgAARB+AB8RsgAgFWAAIB4mACAjLAAgHO4AIB4AACA4QAAgOFIAIDcyACAfegAgH2oKICCOACAh9AAgGnQAIBz4ACAh6gAgHgICoCMUACAZPAAgFq4AIBVgACAaZgAgH3QAIAy8ACAacAAgG7QAICW4ACAlvAAgHP4AIB48ACAgtAAgF9AAIBa0ACAgogAgGkAAIBVAACAVQAAgFB4AICH0ACAeKAAgILoAIBz+ACAVfgAgFDAAIA8+ACARvgAgFD4AIBQ+ACAQfAAgHj4AIBu+ACAVZgAgEsYAIC5AACAoGAAgJZQAIDNAACAyABQgMMAAICCAACAUAAAgEYAAIA8AACAPAAegEYAAIBzAACAQXgAgEv4AIBG+ACARvgAgEv4AIBa+ACAX/gAgGmwAIBV4DyAWqCMgKAAAICMAACAbgAAgGkAAIBfOACAX8AAgGn4AIBVoACApcAAgKXQAIBayACAeMgAgKrAAIBkuACAbrAAgILYHoCCmAqAWgAAJEZQAARG8AB8RsAKgEsYAICWAACAhxAAgFoQAIBfAACA4QAAgOFQAIDc8CiAfcAogGTYRoBkSB6Ac6gAgKCoAIB4sACAaZAAgH0IAICWAACAaaAAgFrgAIBVeACAjBAAgIxAAIBpUACAX0gAgGloAIBzeACAZIgAgFqQAIBQmACAUJgAgFowAIBfqACAX3AAgFUAAIBVAACAUAAAgFWYAICq+ACAZIgAgH3gAICH4ACAVeAAgEuAAIBaqACAeNAAgEvIAIBayACAS7gAgGngAIBz4ACAVaAAgFUAAICbQACAyNAAgLTQAIC5YACA4QA8gJsAAIB4AACAWgAAgFoAAIBBAACAVQAAgDwAAICCAACARigAgFBYAIBLYACARmAAgFBoAIBacACAWngAgGQoAIBQWB6AVUCCgK8AAIB4AACAUAAAgFAAAIBQUACAUPAAgF/4AIBf4ACAZJgAgGmoAIBVqACAPLAAgFWwAIBQuACAS9gAgFXAAIBViAqASwAAJEtYAARL+AB8QbhGgEuwAIBpUACAcwAAgFAAAIBVAACA4QAAgOEQAIDcWAqAglAAgF9AAIB9SACAr+hGgMPwFICW8ACAfegKgHNgCoB4KACAfdAAgF/wAIBkUACAkTgAgKXYAICC6ACAjGgUgJv4AICC+ACAc+gAgG7IAIBf0ACAX5gAgHi4AIBzyACAZHAAgGmYAIBaeCiAUGgAgGSAAIB4kACAUFAAgGTQAIBu0ACAVdAAgEF4AIBuqACAc9AAgEHQAIBB6ACAPKgAgH3QAICH0ACAZJgAgF8AAICbWACApdAAgJb4AIBp4ACAfUAUgH0AAICCAACAbgAAgIIAAIBQAACAggAAgEsAAICHAACAUAAAgFAAAIBVAACAUAAAgFoAAIBfAACAXwAAgGkAAIBaAAqAVQCMgK8AAIBuAACAUAAAgFAAAIBLGACAULgAgFrgAIB4qACAXwgAgG5gAIBfoACAabgAgFXIAIBaeACAWlAAgF+oAIBQiAqAUAAAJEFQAARG+AB8RrhGgFX4AIBaeACAggAAgFAAAIBVAACA5gAAgOYAAIDcAACAmwAAgG4AAICREACAr3AAgM1YAICqaACAc6gAgGRAAIBzUACApfAAgHPwAIBkUACAoKgAgLTAAIBauACAc4gAgKWoAIBaqACAUKgAgG6wAIBQqACAWoAAgILQAIB94ACAWtgAgJH4AIBz+ACAS8gAgFDIAIBa+ACAUGgKgFDwAIBQ8ACARvgAgFD4AIBGwACAWvgAgEvAAIBQuACAX/AAgHj4AIBa+ACAaZgAgFUYAIB9EACAfUgAgHh4AIA8aACAPBAAgGkAAICRAACAbgAAgFAAAIBaAACAggAAgEsAAICHAACAUAAAgGQAAIBaAACAVQAAgFoAAIBVAACAVQAAgG4AAIBkAACAXwCCgKUAAIB9AACAUAAAgFoAAIBLAACAS2AAgF/4AICCkACAWgAAgGSAAICq0ACAoMAAgIeoAICWaACAh2gAgGT4AIBQqACASwgAJEZQAARG+AB8QcAogEaAAICHQACAjAAAgG4AAIBQAACAaQAAgG4AAIBpAACASwAAgBQAAIBpAACAaQAAgHOQAICC8ACAaWgAgG44AIBp0ACAabAAgJHgAICRSACAh6AKgKDQAIBB6ACAWqgAgFX4AIBfsACAc+gAgIz4AIBQ8ACAWvAAgGToAIBfmACAc+gAgFWoAIBVcACAh6gAgJagAIBLmACAUEgAgG54AIBViACARvgAgFCgAIBViACAQZgAgEvgAIBV4ACAQYgAgFCIAIBV+ACAPLAAgEG4AICluACAoLAAgKCoAIA8oACALSgAgIcAAICgAACAjAAAgJYAAICRAACAmwAAgEsAAICWAACAVQAAgFAAAIBLAACASwAAgFAAAIBVAACAVQAAgGkAAIBaAAqAWgCCgKoAAIBfAACAUAAAgFAAAIBQAACAUJAAgHPwAICCiACAXwAAgF+YAID68ACAr1AAgH0IAIDNGACAeHAAgGn4CoBaqAqAUAAAJEFQAARG8AB8S8AUgFXQAIBGgACAoAAAgIIAAIBQAACAWgAAgEEAAIBfAACALQAAgBQAAIBfAACAZAAAgF+IAIBz+ACAZOAAgHN4AICM2ACAabgAgJbgAICHQACAjEAAgJbgAIA82ACAUGAAgEuIAIBuaACAgrAAgKW4AIBQwACAS8gAgEvIAIBLkACARugAgEbgAIBQUACAffgAgJH4AIBB+ACAS2AAgF9AAIBVyACAVdAAgEtwAIBGAACAUAAAgJY4AICRqACAUPgAgEb4AIA3+ACAUNAAgDL4AIBa+ACAQfgAgEv4AIBV4ACAUDhGgJEAAIDIAACAyAAAgNIAAIDcAACArwAAgFAAAICWAACAWgAAgGkAAIBuAACAcwB4gHMAgoBzAHiAbgB4gH0AeIBpAFCAZAAygJYAAIBfAACAUAAAgFAAAIBQMACAVYgAgG6oAIBpeACAcwAAgG5AAIBQUACAUCgAgII4AIBkmACAPNAAgGTgAIBGoACARggAJDxIAARB8AB8S8hagEbgAIBBqACAlggAgIwAAIBQAABsWgAAbFoAAHB4AAB0lgAAfIIAAHx9AACAWgAAgEuAAIBV+ACAaZAAgJtQPIDDQACAczAAgJFAAIB4AACAoAAAgLlIAIBLQACAVQAAgFAAAIBkAACAZBAAgGQYAIBLGACAQSAAgEYoAIBBWACAVYAAgEGAAIA8MACAm7AAgIeYAIBGiACAPDgAgFUAAIBGKACAUCgAgEYIAIBBAACAQQAAgMgAAIDDeACAyJgAgFqYAIBLoACAQXgAgDxoAIBfcACAS3gAgDd4AIBQeACARhAygJYAAIC5AACA3AAAgNcAAIDcAACA3AAAgFUACoC5AACAuQAAgNIAAIDXAACA5gAAgOYAAIDrAACA6wAAgOYAAIDNAACArwBGgHMAAIBLAACARgAAgEYAAIBGYACAWvgAgIf4AICboACAmwgAgIygAIA84ACAQbgAgDzgAIA8qACAQfgegEv4FIBLqACAaQgAJFBQAARB8AB8ULCCgHPYAIBVuACAmyAAgJsAAIBaAHgEeAAABH0AAAR4aAoEeKAABIJAAARaAAAERgAABFBAAARacAAEVTAABJEAAASWAAAEZAAABHMAAARfAAAEkQAABJsAAARGAAAIeAAAEF8AABBzAAAUZAAAGFoAABxGAAAcPAAAJDwAACg8AAAoQQAALDwAADQ8AAA4myAAOIIYADw8AAA8PAAAQGkAAEhVAABIUAAATDcAAEw8AABQPAAAVL4AAFjXAABczQAAXF8AAGBLAABgPAAAaDcAAGxfAABsSwAAcDwAAHBQAAB0SwAeeJYAWny0AJaA5gCWgPAAloDrAHiA0gCCgFAAKIClAACAfQBQgM0AWoDhAG6A3ACMgOEAjIDmAHiA4QBugOEAboDNAFqAzQB4gJYAZIBfAGSAZACCgIwAgoCCUACAS6gAgJHAAIDNiACAoBh4gIeojIA86IKAPNAAgDfYMoA3eBSAPFgAgFVgAIBGSACAVQAAJEZYAAQ8+AB8S8BkgF/QAIBf4ACAqoAAgJYAAIBuiACAzaAAgLkgAIDDkAB8jPgAdHOoAHRpoABwUIgAbFVIAGigGABoeDAAYF8AAFxQAABYWgAAWIcAAFBzAABMjDAASGkwAEhBMABAUAAAPKCAADxfkAA4S3gANFA4ACxaMAAsbiAAKEZQACRGGAAcXwgKHHgAABiMAAAEUAAAFGlgABBkYAAIPCgACEYoAAQ8IAAEMkAABEYQAARBAAAEQQAABEsAAARGAAAEUAAABFAAAARGEAAEUCgABFoAAARaAAAEQQAABDwAAARGAAAEQQAABIcAAARfAAAEbgAABGQAAARaAIIEcwAABEsAAARVAAAEVQAABG4AAARuAAAEeAAABIwAAAR9AAAEhwAABIcAAARzAAAEbgAABGkAAAhpAAAIXwAAEGkAABBuCAAUVXAAFG5wABiWSAAYfQAAHFUYABx4QAAkabAAJF+gAChLGAAoQQAALEsAACw8AAA0NwAAJDdgAAQ3+AB8S8AAgDzQAIBfyACAZMAAgG4wAICbqACAyOAAgJFIAIBzqACAgvgKgHPwAIBf0ACAUPgAgF94AICHiACAadgAgFpYAIBVIACARkgAgHgQAIBzIBSAyLgAgHPYAIBk0ACAXzgAgILAAICg+ACAeNAAgH3YAIBa2ACAS4gAgGTwAIBVoACAfbAAgG6gAIB4MAAESzAAYEHQAIBa+ACAVcgAgEbIAIBayACAX+AAgEZoAIBkmACARqAAgEaYAIBfiACARoAAgFqAAIBQgACARsAAgEFgAIBaWACAPFAAgDw4AIBVAAB8WogedKWgAHRfeABwbnAAcFB4AGxQkABoZEAABEYYAGBVIABgUEAAXG4wAFxpMABYVWAAWIeYAFBaOABQbgAATFpYAExLcABIQTAASFAoAEBaKABAQRgAPF8gADxQMAA4WtgAOFX4ADRGiAA0VQgALFoIACxBGAAoNxAAKEYIACQ8CAAkRgAAHEYAABw3AAAYNwAAFDJgAAQyyAB0RrgAgFXIAIBQ0ACAPMAAgEtAAICH8ACAqtgAgH2YAICC+ACAlvgAgIKYAIBzuACAX9gAgHhgAICMgACAX9AAgEFgAIBVgACAUOgAgF9gAIBVSACAuegAgH3gAIBLwACAczAAgIeYAIB9yACAadgUgJHwAIBa8ACAWogAgGn4AIBf+ACAc8gAgFrgAIBLUAAEN8AAaEGgAIBGsACARvgAgEb4AIBL+ACAWtgAgEtgAIBVyACAUOgAgFDoAIBLwACAUNgAgDzwAIBLuACAVfgAgFr4CoBa+ACAbvAAgG6gAIBQSACAS7gKgKroAIBu+ACAlvgAgGTQAIBQ+AB8S2gABDeYAIBkwACAUNgAgHjIAIBp0ACAX9AAgHj4AIBVgACAVYAAgDyoAIBL+ACAMtAAgFXQAIBQ0ACAS7AAgGTIAIBkyACAWsAAgGS4CoBQsACARrAAgFWwAIBLuACALagAgEGwAIBGqACAPJAAgEZoAIBQSACAQQAAEDc4AAQy4AB8RuAAgEHwAIBQ8ACAX9gAgF9wAICvoACAWpgAgGSoAICW8ACAc/AAgG6QAICCwACAZMgAgFVoAIClcACAZPAAgFp4AIBacACAUNAAgEu4AIBLSACAkcAAgH3IAIBugACAVQAAgF8oAIBkQACAWkAogIJIMoB9UACAfTgAgHNoCoCM6ACAtMAAgGTwAIA8qAAEVfgAbEu4AIBk+ACAVZgAgDzwAIBB+ACAS7gAgFrgAIBV0ACAUFAAgIyQAICRcACAN4AAgFrgAIBQSACAWpAAgG6YAIB9oACAjKgAgG7YAIBfYACAWmBagKB4AICqcACAyNgAgGnYCoBf+AB0UMAABEvIAIBL8ACAaaAAgIyoAICCuACARqAAgFCoAIBzgACAZPgAgFDAAIBL2ACAWvAAgEb4CoBL+ACAS6gAgGngAIBfyACAacgAgFrQAIBk0ACAZNgAgGTYKIBV4B6AS+AAgEvwAIBQ8ACAWvgAgFr4AIBasACAQQgACDJQAARG+ACAN+AAgDz4AIA8+ACAVfgAgFpoAIC+AACAaQAAgJGgAICv+ACAWvgAgGSIAIB9iACAbqAAgHMwAICMsACAWsgAgFowAIBfgACAS8gAgEa4AIA8WAqAqvgAgHO4AICCMACAX1gAgF+IAIBagACAVVBGgJsAAICCAACAfQAAgF8QAIB4sACAyNAAgFD4AIBBoAAERvgAcEHQAIB4wACAeNAAgHj4AIBQ6ACAUFgAgFXwAIBf6ACAVVAAgGnwAIBzuACAQSgAgF9QAIBaAACAeAAAgIwAAIB4kACAgvgAgIL4AIBfuACAWhAygKAAAIDNAACAyGgAgH34AICM+ABsVbgABEb4AIBVoACAglAAgKAIAICCEACAXwgAgF8QAIBuaACAZKgAgEboAIBQgACAc1AAgFqIAIBfmACAZEAAgF+IAIBpQACAaSAAgIIoAIBpMACAfbAAgGTgAIBVQACAVUAAgFWYAIBfiACAc4gAgH3IAIB9yACAQSAABEFQAARG8ACAQeAAgEv4AIA8+ACAN/gAgEGAAIDIQACAWggAgGmIAICH4ACAX/gAgF94AICMqACAm9AAgHNAAICbMACAjEAAgFoYAIBziACAX9AAgEugAIBQIACAkXgegGS4MoBkuACAgpAAgIL4AIBV+ACAWogAgKogAIBzMACAbgAAgHMAAICgMACAjFBQgHNgAIBVuAAERuAAdF/4AIB4+ACAgtgKgJH4AIBa4ACAUGAAgFX4AIBL6ACAS0AAgEa4AIBB6ACAWlgAgEsAAIBLAACAVQAAgIwAAICvaACAqqAAgIKgAIBfiACAWlA8gM1wAIDcOACArzgAgKrYAICM+ABoWsgACEb4AIBf+ACAbtAAgJF4AIB4AACApSgAgIcYAIBaAACAWngAgEvQAIBfcACAggAAgHgAAIBfAACAaQAAgGQAAIBaAACAqggAgK8AAICRAACAc1AAgHhoAIBpCACAWgAAgG4AAIBaOACAWsgAgGToAIBa0ACAQSgABEZYAAQ30ACAQcgygDL4AIBL8ACAPNgKgEuoAICg4ACAaWAAgG4QAICHOACAaWgAgGQoCoCbqACAgvgAgGlYKIB9AACAVQAAgFVAAIBz4ACAafAAgEu4AIBfEACAqgAAgG5wFIBz+ACAZKgAgIKYAIBQqACAWmgAgKXAAIB4wACAgiAAgLkAAIDcAACApQAygGQAAIBVcAAEUHgAfEF4AIBp0ACApeAAgKD4AIBV2ACAVVAAgFDAAIBauACARigAgHhAAIBzSACApQgAgGQAAIBGAACAUAAAgHMAAIBVGACAX8AAgGn4AIBVuACAX6gKgMP4AICWcACAtIgAgLngAICC8ABgVcAAFEbIAIBL8ACAaeAAgHiAAIBpeACAh8AAgHi4AIBLcACAQYgAgDLgAICMkACAjAAAgIcAAIBVAACAVQAAgEsAAIBaMACAoLBagKWYFICHaEaAm3AKgMNwAIC5YACAqhgKgG4AAICWKACAm8AAgKD4AIBuwACANyAABDx4AARV+ACAQdAKgEb4AIBk+ACAS/gAgGmQAICR4ACAaYAAgH2QAICRyACAh5gAgH2wAICluACAoHgAgJEoCoCgAACAjAAKgH0YPICleACAjPgAgFXIAIBkMAqArwAAgGQwAICCcACAeNAAgIf4AIBL+ACAX4AAgJbYAIBu0ACAgjgAgKAAAICRAACApQAAgGQAAIBaGAAES8AAgEboAIBkuACAtLgAgKDIAIBauACAVWAAgFX4AIBa0ACASygAgG4AAIBpAACAh0AAgG6YAIBakACAZIAAgHiQAIBfcBSAboAAgGnAAIBaiACAX1gKgM1oFICqQACAtIgAgKXoAICC8ABcS3gAGEF4AIBpgACAfVAAgIIgAIBamACAZOgAgF/4AIBQeACAQRAAgDJoAIB9SACAhwAAgJEAAIBaAACAXwAAgEsAAIBaUACAoPAAgJH4AIA8mACAWvgAgILwAICR+ACAglgAgEsAAICCMACAkcgAgH3gAIBVuACAQRAABEZoAARGuACAUNgAgDz4AIBa+ACARvgAgFWIAICW+ACAbvgAgGm4AICH+ACAWvgAgEa4AICC0ACAZPgAgHNgFIDSAACA5gAAgGQAAIC0qACAbugAgIKoAIBuCACAuYAAgKWgAIBzMACAgtAAgGTwAIBu+ACAWoAygKVIAICCOACAZAAAgGRgAIBGiACAlmAAgEZoAHxQqAAERsgAgFWAAICMaACAZBgAgIIgAIBaIACAWiAAgIxgAIBzYACAbgAAgGkAAIBpAACAWlgAgGT4AIBa+ACAX8gAgGnwAIBf+ACAZKgKgIf4AIBf0ACAWjh4gNwAgoCMgACAqvgAgH34AIBa6ABYWsgAHGSoAIBQUACAggAAgIIAAIBfIACAbngAgGS4AICMUACAcwAAgDwAAIAyAACAUAAAgIcAAIBkAACAXwAAgJYAAICvcACAufhkgKD4AIA3eACARnAAgGmAAIBpkACAWjAAgDcAAIBfKACAabgAgHjYAIBpsACAQQgABDxwAAQ3+ACALfgAgEFwAIBB4ACAN/gAgDyYAICb8ACAePAAgIegAICMwACAS/gAgFXYAICHsACAaYAAgG44AIDcAACA6wAAgG4AAICvmACAX+AAgFCoAIBaCACAr6gAgIzYAIBpQACAbsAAgF/YAIBGsACARtAUgKrwAIBaUACAUDgAgGS4AIBQ+ACAbpgKgFDIAHRGuAAEWvAAgEbYAIBpOACAmwAAgKoAAIB4AACAggAAgJEAAICWAACAggAAgGkAAIBkOACAVVAAgGlgAIBkYACAbmAAgHOQAIBVqDKAabAAgIL4AIB44ACAeDh4gNcAeIB4eDyAoPgAgF/gAIBLuABQVcAAJFXwAIA3kACAgiAAgH0AAICHAACAkQAAgHgYAICWCACAc3gAgEF4AIA3KACASwAAgIcAAIBuAACAXwAAgM0AAIDDKACAjHAKgKXQAIA8sACAZBAAgJYYAICbEACAfQAAgFUAAIBGIACAVcAAgJv4AIBpsACAQQgABEZYAARL+ACAMrgAgDyoAIBGsACAN7gAgEZYAIClwACAkdAAgGSAAIB4kACAWrgAgGTIAICR+ACAfYAAgHhAAIDIaACA0ngAgH04AICqYACAX5gAgEuAAIBfOACAuWAAgG5YAIB4UACAZNAAgH3wAIBV4DKAX7gegIzIAIBzSACAX9AAgHjIAIBVeACAh8AAgFWgAHBQsAAEPPgAgFDIAIBpKACApQAAgIcAAIBaAACAXwAAgJsAAICHAACAbgAAgFAAAIBGoACAUPAAgEHIAIBQWACAUPA8gG7oUIB98ACAkdAAgIfAAIBuwACAbiBugNIAboBuSHiAeIAAgKB4AIB4QABMVcgAKEG4AIBL4ACAaUAAgHMAAIBpAACAggAAgIcAAIBaMACARtAAgDz4AIBVUACAPAAAgKAAAICvAACAZAAAgJEAAICCYACAffgAgJbIAIAysACAS7gAgF+4AIBLsACAUCgAgFoAAIBzSACAZIAAgIz4AIBuuACARhAABEZ4AAQ8+ACAUPgAgDf4AIA8+ACAUPgAgEFwAIDIwACAjJgAgJbgAICq+ACAX/gAgGnQAICl8ACAjPgAgGRwAICbuACAZPgAgGlwAICCiACAX/gAgFp4AIBakACAvvgAgH34AIBL8ACAZLgAgJHYAIBk2CiAX4BQgHMgAIBQOACAWrgAgGnAAIBVeACAffgKgFXIAGxLoAAEX+g8gFWIAIB9EACAbgAAgIcAAICgAACAggAAgIwAAIB4AACAeAAAgH0AAIB9eACAUKAAgF+gAIBVUACAacAAgHPIAICCyACAoGAAgILIAIBayACAWihkgLkAMoB9IDKAjJgAgJaYAIB9eABIS/AALFWoAIBVuACAoFgAgIwAAIBkAACAWgAAgF8AAIBVMACAQdgAgDzwAIBLUACASwAAgG4AAIBaAACAWgAAgF8AAIBfSACAc/AAgJv4AIA36ACAPOgAgDzgAIBB0ACAQTAAgFUAAIBziACAafgAgFr4AIBQuACAQRgABDyIAAQy+ACAN/gKgDf4AIA3+ACAUPgAgEZoAIDD8ACAbvgAgGngAICl+ACAVfAAgFqICoCvyACApfgAgEtYAICCmACAadAAgGlYAICHkACAUPgAgFqoCoBkeACApbgAgF+4AIBQwACAX8AAgKDoAIBQ+ACAULAKgHMwAIBaKACAVXgAgHNQAIBaUACAh8AAgFrIAGhVyAAERvgAgFCQAICHAACAbgAAgJYAAIB9AACAfQgAgIcAAIBfAACAZAAAgG4AAIBuAACAVQAAgFUAAIBVaACAVfgAgG7oAIC0uB6AuSgAgH1AAIBVQACAZAA8gMMAAIBzUACAgsAAgH3gAIBpuABAS+AANEvQAIBk+ACAh4AAgIIAAICMAACARgAAgFAAAIBLCACAPGgAgDdwAIA3GACAQQAAgH0AAIBaAACAXwAAgF8AAIBkWACAeKgAgJa4AIA8yACAMrgAgDdYAIA8OACANwAAgFoAAIBaYACAX5gAgEv4AIBGwACANxgABDyYAAg8+ACAKPgAgEa4AIBG+ACAPPgAgEFwAIC+qACAeLgAgG7QAICC8ACAQfgAgEt4AICWiACAgogAgGQ4AIB4iACAUMAAgGlQAICguACAkfgAgG6QCoB9kACAm/gAgGn4AIBakACAeNAAgJbgAIBG+ACAVdgAgKDQAIBQyACAVfgAgFrgAIBaQACAjNgAgFDIAGBQyAAES/gKgF9gAICHAACAkQAAgM0AAIC0aACAr6gAgL6gAIBkGACAZEAAgGSgAIBaoACAVSgAgG4AAICWUACAkagAgGnAAIClqEaApcgAgIfgAIBksACAhxAAgNwAAICCaACAgvgAgIL4CoB4yAA4UOAAOFD4AIBVyACAeDgAgHgAAICRAACAQQAAgF8AAIBkAACAUAAAgDcAAIA3AACAXwAAgG4AAIBfAACAWgAAgGQAAIBkcACAffg8gG7oAIAyqACALfAAgC2wAIAtCACALQAAgF8AAIBQgACAZJgAgGT4AIBuwAB8RiAABEaQABBB+ACAPNgogEbQAIBGyACAS8gAgGlYAIC+4ACAgvgAgHNgAICH+ACAX8gAgF/YAIB9+ACAc/gAgFp4AIBuyACAUPgAgF94AICbgACAoPAUgFqgMoB4mACAr/AAgHjYAIBk2ACAbrgAgHjIAIBV8ACAVdgAgIzgAIBQ2ACAWrgAgF+wAIBkQACAgugAgEu4AFxVuAAES+gAgFpYAIB4AACAkQAAgMMAAIDNeACAw/AAgLTIAIBfIACAWlAAgGn4AIBp4ACAVVAAgGlAAIB4aACAfcgAgH3IAIDNsGSApcAAgIKwAIBkkACAfQgAgNwAAICgKACAfWgAgJvwFICCqAA0S/gAQFX4AIBQiACAeAgAgFAAAIBkAACAWgAAgGkAAIB4MACAeIAAgEGAAIBQUACAcwAAgF8AAIBaCACAXwgAgG4AAIBuIACAglgAgIxIAIBQKACAPHAAgDdgAIA3WACAQZgAgH2AAIBzuACAbvgAgHPwAIBpqAB0UAgABDeYABQ8+ACAPPgAgFD4AIA80ACAUDAAgHgAAIDNiACAlpAAgHMwAIB4cACAc1gAgG6wAICR+ACAVcgAgHhgAIBpqACAVdAAgGRYAICRkACAbvgAgFqgKIBkMACApZgAgGnQAIBVUACAZNgAgIzYAIBa4ACAVfgKgHP4AIBQ6ACAUPAAgGSQAIB4UACAffAAgGSoAFhL0AAIUNAAgFBAAICWAACAmxAAgHNgAIBaUACAWlAAgJtIAIB9AACAbkAAgGSoAIBaeACAX/AAgFWoAIBVaACAVdAAgJvQAICHuB6AgvgAgGngAIB4UACAmwAAgMgAAIC+KACAlnAAgJvYAIBuwAAsRvgASEvwAIBzSACArwAAgJEAAIBVAACAhwAAgIcAAIBVWACAWvgAgFD4AIB9iACAggAAgF8IAIBVmACAZKAAgHiIAIBpeACAgogAgLl4AICgUB6AqnAAgH1gAIB4eACAePgAgFD4AIBpuACAN9AAgJHYAIBakABwPAAABDyoABha8ACAKPgKgEvQAICMwEaAX7gUgFBYAIDI2ACAkfAAgFBQAIB4eACAWnAAgFXgAIB46ACAWvAAgFBYAIB9aACAVSgAgG4AAICRcACAX/gAgF+QCoBVKACAh6AAgG6oAIBkWACAgpgAgIyYAIBfqACAc8gAgG7gAIBByACAUOAAgFXAAIBfSACAkegAgHigAFBQ0AAQQfgAgFC4AICqoACAm2gAgHj4AICC6ACAeEAAgMgAAIB9OACAX4AAgGloAIBfcACAafgAgEugAIBaUACAZCgAgJYwAICMaB6AoPgAgHOYAIBpAACAXwAAgM0AAIC5aACAr/gAgIfIFIBauAAoRvgATGngAIBfQACAhwAAgIwAAIBkAACAkQAAgJEAAIBVKACAX3gAgGmAAIBfUACAWgAAgFAgAIBQwACAfcAAgFrAAIBVqACAX/gAgGT4AIBVmACAoPgAgKr4AIBVsACAVdgAgEbQAIBfmCiAbqgAgEv4AIBBkABoSwgABDyoABxu4ACAPPgAgFqgHoCH+ACAVfgAgEZgAIClYACAaWgAgFqgAIB9+ACAZMAAgFqwAICH+ACAZLgAgFqwFICb8ACAeGgAgIc4AICMYACAeHAAgFVIAIBLQCiAvuAAgHjQAICCgACAqvgAgHPoAIBV0ACAWvgAgFr4AIBLyACAUPgAgFDIAIBauACAm9gAgF+QAExV0AAUWvAAgEv4AICR+ACAc/gAgHiYAIBzoACAeDAAgNIAAICbcACAgvgAgH3YAIBkyACAeOAAgFD4AIBpiACAbigAgH1AAICbWACAh6gAgGl4AIBaAACAZAAAgKoAAICMWFCAkcgAgFroAIBBuAAkQfgAUF/IAIBVcACAXwgAgH0AAIB9AACAoCAAgJEAAIBVAACAZAAAgFoAAIBVAFCAWgAAgFoAAIBfOACAaUgAgFA4AIBQOACAS2gAgFV4AIBfYDyAlqBGgKqwUIBzkACAc/gAgHPIAIBuyACAkegAgEbwAIBBiABgQTAABDzIACh4yACAX5gAgGSIAICH+ACAS/gegFBgAICvkACAXxAAgG5wAIB4wACAWogAgFpgAICMwACAc6AAgIJQAICRmACAllAAgIKAAIC0+ACAc5AAgEFIAIBkSACAvlgAgH1QAICRUACAm8gAgJHQAIBpuACAZLgAgEHAAIBLsACAQZgKgDeIAIBViACAqvAAgGSIAEha0AAYRuAAgF+gAIBzoACAfaAAgHiQAIBukACAkZAAgIKAAICMeACAfYAAgGToAIBusBSAaXhagH1gKIBzgBSAh9AAgJu4AIBpuAqAh7hugIKQAIBfWACAaWBugMOAboC+WGSAw1AAgH3wAIBpsAAcRvgAWFX4AIBV8ACAaYAAgGlwAIBpeDyAfcAAgIeAAIC0aACApYgAgF9YCoBQEEaAS0gAgFpoAIBuUACAc3gAgIKgAIB9kEaAbogAgFpwAIBQSFqAX5gAgG6YAIBaaACAX1gAgJZIAICbUACAlqgAgHP4AIBLeABYRjgABEbgACxp+B6AS6gAgIJYAICRqACAX6AAgF8wAIC+yACASygAgGQAAICHIACAaQAAgGQ4AICW2ACAgogAgH1wAICH8ACAgnAAgKCQAIDD+ACAh/gAgEaAAIBzsACAm/gAgGn4AIBz8ACAfeAAgHjYAIBVyACAVfAAgFX4AIBL+ACAQfgAgFr4AIBa2ACApcgogFpAAEBL4AAcVfgAgFrYAIBp2ACAePAAgIL4AIBp2ACAZPAAgGnQAIBuyACAafgAgGToAIB9uACAZOgAgG7wAIBzuACAqvgAgJG4AIBVmACAZPgAgG7YAIBkiAqAWqgUgJb4AICH8DyAjPAAgIzwAIBzqAAYS/gAXGSoAIBVqACAZPgAgG6oAIBa2ACAc/gAgFX4AIB9uACAh/gAgGmQAIBLiG6AUPAAgF/4CoBkoACAafgKgH34AICMyACAbvgAgFD4AIBfmACAafgAgIL4AIBfkACAX+gAgKDYAICMmACApbgAgGnwAIBQcABMS0AABEbgADha6ACAS4AAgH1wAIBk+ACAVeAKgFA4AIDDgACAeBAAgJYgAICMeACAkXAAgIwQAICbQACAjCgAgIdIAICWkACAr1AAgJaQAICloACApcAAgH14AICHoACAjIgAgGmIAIBpiACAVUAAgFBAAIBLOACAVVAAgGloAIBfoACAWqgAgFqwAIBG4ACAUJAAgEtIADxB0AAkVdAAgFV4AIBpYACAffAAgIKoAICgcACAm1AAgG6YAIBfYACAZGgAgG5gAIB4UACAX2AAgG5oAIBfgACAeLgAgFXAAIBk0ACAVfAAgFVgAIBaSACAVegAgG7AAIBQyACAUNgAgFrgAIBpoAAURtAAYFXYAIB4oACAS3gAgFCoAIBa2ACAc2gAgHhwAIBkWACAaXAAgL5IAIBasGSAUPAAgFWAAIBfoACAaagAgFqQAIBVeACAWpAAgFqIAIBVYACAaYAAgGSAAIBfqACAacgAgF+wAIBagACASzgAgH1QAIBQIABIWkAABDfgADxa+ACARpgAgFpwAIBGuACAQXgAgF8IAIC+AACAWgAAgGloAIB48ACAX9gAgFAwAICCAACAVQAAgHOIAIBk+ACAbpAAgG7wAIB42ACAkfgAgHOAAIBz+ACAeNgAgHP4AIBu8ACAeNgAgIzYAIBp4ACAadgAgGTQAIB4uACAgvgKgIf4AIBLqACAUPgAgFCIADhG+AAoRvgAgFVwAIDXWACAqnAAgF+AAICCcACAcwAAgHgAAIBucACAfdgAgJbIAICggACAjMAAgIzIFICWMACAr7AKgJagCoCRmACAkdAAgJFwAICCeACAc/AAgJbIAIBfyACAaZAegFpQAIBfmAAMRvgAaGSQAIBukAqAjBA8gJsgAICbMACAoAAAgJYAAICRAACAkQAAgKoAAICCQACAh2AAgLkQKIC0MB6Ar7AAgJuwAIBQuACAUKgAgF+4AIBfiAqAh5gAgJaQAIClUAqAjGgAgGQ4AIBkIBSAZIAegH2IUIBuOAo8UEgABEvYAEhQwACAUMgAgH14AIBQ8ACAS7gAgFowAIDDAACAVQAAgF+AAICR8ACAZNAAgEYoAIBfAACASwAAgHNQAIBpoACAZHAAgHOoAIBu0ACAc8gAgHN4FIBzoACAafgAgGTwAIBfsACAX6gAgF/IAIBk0ACAaeAAgFrgAIBfwACAc5AAgIf4AIBL4ACAWvgAgFWAADBL+AAsVeAAgF/gAIDIuACAm/gAgGn4AIBzuACAaXgAgG54AIBpeACAbsgAgF/YAIBa8ACAbsAAgH3IAICMqACAjNgAgGTIAIBk8ACAWvAAgFXIAIBzcACAeMAAgH2oAIBawACAaZAAgEvwAIBfqAAES/gAbGTAAIBuwACAeCAAgHMAAIB4AACAaQAAgGQAAIBpAACAZAAAgJEAAICCMACAjIgAgOtYAIDrOB6A69gAgK/4AIBa2ACAPPgKgFD4FIBkwBSAh/gAgH34AICCgACAh/gAgG7gAIBViACAacAAgIf4AIB9WAA4X1gABEv4AExQ4ACAVaAAgHiACoB94ACAWvAAgFVIAIC+AACAmwAAgKB4AICMyACAaagAgG4oAIB4AACAUAAAgGQAAIClAACAkQAAgIJgAICb+ACAgvAAgFCYAIBz6ACAc6gKgG6gAIBkmACAX4gAgH14AIBVOACAWjgAgFBAAIBpkACAkfgAgIK4AIBpcACAjJgAgEFoAChLyAo0RtgAgFDYAIBfoACAadgAgG7IAIB9WB6AeNA8gIz4AIBQ4ACAafgAgJH4AICRyACAZHgAgF/YAIBpmACAgtgAgH3AAICC4ACAafgAgFXIAIBzmACAgvgAgG74AIBf2ACAePAAgF+oHoBkqAAEQfgAdFpwAIBfMB6AkQBagG4AKIBfAACAaQAAgGkAAIBuAACAbgAAgFUAAIBzWAqAafgAgG6IAIB4AACAuUAAgIxwAIB9cACAgtAAgG6AAIBfeACAjIgAgH2YAICWWACAc5gAgGmoAICC+B6AjNh4gFrgAIBfOAAsX2AABEb4AFRa6ACAS8AAgF8oMoCbQACAh1AygJEAAIC+AACAaQAAgG44AICCiACAWngAgGQIAIBuAACAUAAAgGkAAIBzAACAcwAAgII4AICv0ACAgvgKgFqoFIBp+ACAc+AAgJHgAIBV6ACAWsAAgGT4AIBkgACAVQAAgGQAAIBkWACAfYgAgG7wAIBpiACAfcAAgFBwACRQ6AA4QdAAgFXQAIBfuACAbvgAgGTIAIBucACAZGgKgIeAAIBQgCiAaagAgIfAAICHeACAZMgAgG6wAIBpkACAc8gAgGnoAICCyACAWsgAgFWwAIBkmACAbvAAgHPwAIBLuACAUJAAgHOIAIBpqAAES/gAfFVwAIBaKDyAjAAogHgAAIBfAACAggAAgIIAAIB4AACAaQAAgFUAAIBVEACAZFgAgF8wAIBaAACAggAAgHMAAIB9AACAhzgAgGQYAIBfAACAuXgAgMioAIDDeACAlgAAgHiIAICb+ACAh/AAgEvAAIAtIAAkQWAABGT4AFxp2ACAS9gAgHOgCoC5AACAwwAAgKoAAICgSACAXwAAgGlgAICg+ACAeMgAgHMgAIBkQACAWigAgG4AAIBzAACAggAAgKA4AICH4ACAZPgAgFqoAICC+ACAbvgAgF/wAIBk6ACAVagAgGSAAIBuMACAVQAAgH0AAIBpYACAgvgAgGT4AIBL2ACAbvgAgFB4ABxG+ABAS8gAgEvgAIBpuACAbugAgHPwAIBfeACAfdAAgHP4AIBk0ACAX/gAgGn4AIBQmACAbvgAgF/YAIBk0ACAc+gAgGlgAIBzUACAbuAAgILIAIB9iACAoMAAgFrAAIBQoACAVXgAgHP4AIBLsAAEQcgAgG7YHoBfoB6AmwAAgH0AAIBfAACAmwAAgLkAAIDNAACAyAAAgF8AAIBQAACAXwAAgFAAAIBQAACAaQAAgJEAAICCAACAbgAAgFoAAIBVAACAeJgAgFrwAIA8kACASwAAgFB4AIBLsACARuAAgEbwAIA8UAAcN2AABFD4AGRV8ACAUNAAgF+YAICqAACA0gAAgKUAAICvqACAbggAgGlgAIBuwACAaagAgF9IAIBu4ACAWsAAgHggAIBLAACASwAAgGlQAICW8ACAafAAgF+oAIB48ACAbvAAgIz4AIBf+ACAS6gogF8AAIBpAACAXwAAgG4AAIBuWACAh7gAgFqoAIBL8ACAafgAgFp4ABhL+ABIS8gKgEbgAIBfwACAc7gAgH1gAIClcBSA1/gAgKqgAICMiACAjJAAgHP4AIBkmACAkYAAgK9gHoCvuACAc8gAgFBYAIClUACAfdAAgG7QAIBuqACAqsAAgHOoAIBk8ACAWqgAgFr4CoBVyAAES/gAgH3gAIBVqACAbggAgIIAAIBzAACA1wAAgOYAAIDNAACAqgAAgF8AAIBfAACAbgAAgFAAAIBQAACAggAAgL4AAICqGACAeJAAgFqAAIBVUACAbpAAgFWgAIBVeACAbmAAgG5gAIBkUACAh9AAgGTgAIBkOAAUX2gABDzwAGxV0ACAQXAAgG4YAIC5AACAzQAAgKoAAICvaACAXwgAgHNgAIBu8ACAWsAAgFBoAIBf+ACAVaAAgIIYAIBLeACARnAAgG5AAICMyACAX5gAgFWoCoBu8ACAZPgKgG74FIBp8AqAS2AygGR4AIBumACAVVgAgFWIAIBfsACAjLgAgGTIAIBB2ACAS/AAgEtwABRQ+BRMUMgAgDfwAIB4uACAc/gAgHioAIC5mFCA0sgAgKroAICbuACAgoAAgK/QAICWeAqAoPgAgJaYMoCq2ACApZgAgIdAAIC+KACAkTAAgHNIAIB4uACAoKgAgGnAAIBQ8ACAUKgAgF/4AIBQmAAERsAAgGSIAIBpeDyAlohugIKIgoBkOACA1wAAgOYAAIDcAACArwAAgGQAAIBkAACAeAAAgFUAAIBQAACAfQAAgMgAAIC5KACAc9AAgFq4AIBpmACAbvgAgF/4AIBaqACAZPgAgG74AIBkuACAePgAgHPIAIBaIAAIaWgABFX4AHRQ+B6ARtAAgG5QAIC0AACAzQAAgJYAAICquACAWqAAgG5YAIBp4ACAZMAAgHNoAIBkuACAVZAAgHhAAIBQ4ACAWtAAgH1wAICR+ACAZOAAgGTACoCl4ACAaYgAgHOQAIBBmACARkgAgFqIAICRyACAjHAAgIKYAICH6ACAX/gAgEv4KIBB8ACAS/gAgEGAABBB+ABQUPgAgFDQAIBpoACAfcgAgG7YAICgyACAc5gegHhQAIB9QACAkYAAgKDgAIBzeACAqmAAgNd4AIDD+ACAr9gAgHPgAICCyAqAfYgAgIzwAIB9wACAm/gAgHP4AIBV+ACAULgAgGT4AIBfuAAEQeAAgGmYAICqqACAr/gAgIL4AICWYAqA1wAAgOYAAIDhAACAuQAAgGQAAIBpAACAeAAAgFAAAIBVAACAhwAAgJYAAICMAACAaWAAgFVQAIBfSACAaXAAgFW4AIBayACAZIAAgG6IAIBpiACAc6gAgEGwAIA3GAAEQXgABEv4AHxQoACAX9gAgH04AICvAACA9QAAgOYAAICqwACAUKgAgF9QAIBfwACAc6gAgHhwAIB4+ACAZKgAgHNQAIBk0ACAVbgAgIIoAICRYACAeIAAgFrAAICRyACAX/gAgG74AIBLiACAUAAAgFAgAIBpyACAX9gAgGToAIBp6ACAQXAAgFBwAIBVcACAVdAAgEF4AAg86ABYN/AAgEvAAIBfwACAabgAgGSIAICMgDKAltgAgGRgAIBfoACAeNgAgGRoAIBaOACAqlAAgOE4AIDheACAm+AAgGnoAIB48B6Ac5gAgIfQAIB4yAqAoPgAgFr4AIBfmACAZPgAgGT4AIBByAAEN9AUgF/4AIBuoACAlsgAgIy4AIDXKACA0gAAgNIAAICqAACAmwAAgGQAAIBpAACAfQAAgFUAAIBVAACAggAAgF8AAIBfAACAZAAAgFUAAIBagACAeMAAgF+4AIB4yACAkdAAgLSQAICC+DyAqvgAgGSoAIBGCAAEZJAABEv4AIBfyBSAX5AAgIwAAICbAACA+gAAgOYAAICqoACAaYAAgGngAIClyACAm4AAgJGoAIBk+ACAbrgAgIxIAIBfyACAVagAgH2gAIBz0ACAX+AAgFrACoCH0ACAWugAgF+YAIBQsACAS5AAgFCIAIC5eACAtLgAgKrwAIB9+ACAZMgAgJv4AICM2ACAgpgAgFBwAAQ82ABcS7AUgEvoAIBpyACAWtgAgF/4AIBuoBSAePgAgGT4AIB9sACAc/AAgGl4AICC4ACAZPAAgIeQAICWIACAjEAegIJAAICCSACAeKgAgIL4AIBzoAqAkbAAgEGwAIBaiACAc7AAgKrgAHxk4AAERtAKgGnQAICguACAr/AAgH3IAICgMACAuTAAgLQwAIBfAACAbgAAgGkAAIBpAACAhwAAgF8AAIBkAACAhwAAgFUAAIBVAACAaQAAgF8AAIB4oACAffAAgFXgAIBkyACAgtgAgG74AICCmBSAqvgAgEuQAIBBAAAEUKgABHP4AIBV+ACAVZgAgFUAAICCAACA6wAAgOEAAICl2ACAUKgAgFrwAIBz2ACAkZgAgKr4AIBu+ACAWqgAgIJgAIBp+ACAc8gAgIegAICH4ACARtAAgGnQFIC5wACAVeAAgF+AAIB4qACAjOAAgILoAIBViACAgqAAgJawAICRuACAm7gAgLTgAICl8ACAloAAgEZ4AARByABgVbgegEbAAIAygACAX4AAgHN4AICCuACAh/gAgFDoAIBa2ACAjPgAgHPgAIBk0ACAoLAAgJtwAIC0yB6AkYAAgJEAAIDcAACAjDgAgH1YMoBpyACAm+AAgF/gAIBVkACAX7gAgFr4AHRLuAAEN8AAgFrQAIBVyACAc/gAgGSQAICv0ACAZNgAgF+4AIBVQACAX0AAgFVAAIB9QACAh4AAgG6AAIBpSACAh1gAgFVAAIBVGACAmwAAgJsAAICqMACAfVAAgGRYAIBpMACAgkgAgFWIAIBV+CiAacBQgEtoAIBBAAAEUIgABF/4AIBQyDKAZIAAgF8AAIB9AACA1wAAgNcAAICl2ACAS8gAgF/oAIBu4ACAjIAAgIeoAIBkkACAaXgAgH1AAIB9kACAfYgAgKBQAIDI2ACAc6gAgGSYAICb+ACAUFgAgG5oAICbuACAqvgAgG74AIBkoACAkegAgFXwAIBu0ACAeNAAgFW4AIBp0ACAgpgAgEaIAARB+ABoVdAAgEH4AIBBiACAeOgAgJv4KICCwDyAoJgAgFXIAIBfcACAfeAAgG7wAIBaUACA3PAAgIegAIB9+ACAjJAAgFA4AIBLOACAaTAAgFA4RoBV4AqAafgAgFX4AIBG+ACAVagAgFrwAHBLcAAEQYA8gEuQAIBkkACAaagogHh4AIC54ACAZNgAgFW4AIBQ4ACAZKgAgG7gAICgoACApfgAgHP4AIBpqACAffgAgFrgAIBVgDKAlnAAgLRgCoDNEACAkQAAgIIAAICHCACAhzAAgEtwAIBQqACAUPgAgFCYAIBBAAAEWpAABGn4AIBa0ACAZIgAgGkAAICgAACAzQAAgNcAAICb6ACAc5AAgHOIAIB4kACAUHAAgJb4AIBf+ACAVZAAgFrgFIBa8ACAbqAAgIx4AICH+ACAeMgAgFrgAIB9sACAUKgAgGT4AIBkqACAoPgAgKD4AICC6ACAc/gAgGn4AIB98ACAgvAAgFrgAIBa+ACAaXgAgEaIAARG+ABsVfAAgFrwAIBLuACAbqgAgIfwAIBpyACAX7gAgGQwAIBQuACAX/AAgFqgAIBV8ACAkegAgIdwMoCb8EaAWvAAgDe4AIBG2ACAS9AAgDxYPIBG6ACAUOgAgGTgAIBf+ACAS6gogFWAAGxL+B4IQcgUgFUoAICCcACAc7AAgJFgCoCluACAbqgAgH3APIBp6ACAVcgAgG64AIBkoACAZPgAgFroCoBfcACAh8AAgGT4AIBkeACAlvAAgIfoCoCHmACAm4gAgHggAIBkoACAZNgAgF/YAICHqEaAm+gAgEaIAHxGAAAERpgABF/4AIBBuACAh3gAgIIAAICbEACAvgAAgM0AAICvuACApXAUgIf4AIBz+ACAUJAAgKWIAIBz8ACAX5gAgF/QAIBawACAX8AAgJHQAICWyACAacAAgFrgAICRsACAS2AAgFCIAIBzgACAr/gAgJb4AIBk6ACAX8gAgIf4AIB98ACAePgAgFD4AIBG+ACAafAAgEGIAARVyABwVbAAgGmQMoA3+ACAS/gAgF/gAIBueACAkRAAgIIAAIBacACAbpAAgF/4AIBa+ACAbqAAgGlYAIB4sB6AVbAAgDKoAIA8yACARsgAgEFQAIBG8ACAafAAgF/wAIBfuACARqgAgGnoAGha+AAQN8AygEvAAIBpyACAeLgAgFpwAIB4sACAadgAgG54AIBf+ACAUKAKgHNQAIB96ACAX/gAgFq4AIBfEACAh0gAgFpYAIBuMACAaYAAgGSIAIBk2ACAoNgAgHM4AIBauACAWvAAgFroAIB98B6Am/gAgDygAHRGAAAERpgABFr4AIBa+ACApZgAgJtAAICWuACAkYAAgKp4AICq0BSAboAAgH34AIB9+ACAfZgAgJaIAIBfkACAbnAAgFowAIBkQACAWsgAgLn4AICRsDKAc6AAgIKIAICM4ACAc3gAgKCAAIC5iIyAw5gAgKqIAICbiACAltAAgH34AICb4ACAc/AAgF/4AIBa8ACAh+AAgEGgAARV+AB0UPgAgEv4AIB4yACAltAAgKqwAICRYACAjEAAgIxwAICHYACAoGgAgIyoAIB4oACAfWgAgH0oCoCCcACAjOAAgHhoAIBQIACAfSAAgIcYAIBuaACAeJAAgFCIAIBGgACAVegAgFDoAGBV+AAURsA8gFC4AIBayACAkfgAgG74AIBfqBSAVbAAgFCAAIBukACAeGgAgKAAAIBzSACAeLgAgHigAIB4MACAaSgAgF8AAIBaCACAhzgAgIdQAICRoACAeKAAgGQYAIBfKACAZFgAgFVIAIBaoACAZPgAgDeYAGw8AAAES6AAEGn4AIBkqACAX3AAgGlAAICWwACAkYAAgMPQAICg6ACAgogAgF/oAIBp0ACAc+AUgF+4AIB4yACAlsAAgG6YAIBu6ACAWrgAgGn4AIB4uAqAc5AAgFX4AIBuqACAeHgAgKD4AICCsACAbtAKgGn4CoBu+ACAeKgAgHj4AIBf+ACAZPAAgEbwAIBa+ACAWmgAgFCoAARB+AB8UPgogEbgAIBLsACAc7gygJvwAIBQ+ACARngAgF/4AIBQ+ACAZPgAgF/4AIBzaACApQAAgKpoAICg+ACAffgAgG5oAIBLiB6AULiCgFCoFICCQACAlnAAgGmgAIBk+ACAQfgAgFXwAFxVeAAYRmgUgGTYAIBfyACAbvgAgFX4AIBB4ACAWtgAgFqYAIB9iBSAkZAKgJuYAIClIACAlkAAgK9wAICR0ACAr5gUgLQIAICvgACAqtAAgLTwAICbcACAlgBQgJYACoClYACAjPgUgHPAAIBVqACAWrAAgJtQCmBuCAAEPKgAFF/4CoBGuFCAc2AAgIIAAIB9GACApRAAgMiIAICqyAA0jNAAOEb4lkBVyG5IWvgATFDoClBV4ApYafgKXFr4CmBa+ABoUOgAbF/QAHBuyAB0gvAAfHhwAICWaACAabgAgIf4AIB4+ACAZMgAgGT4AIBp4ACAX/gAgGTgAIBa+ACAX8AAgDzQAIBksB6AXzAAgEuwAARB+ACAS+AAgDfwAIBVqACAbtgKgHOoAIBL8ACAUNAAgFCoAIBfsACAbrAAgEvwAIBGwACAhzAAgJF4AIB44BSAX6gogDyAAIA82ACALdAAgC34FIB42ACAqtAAgGT4AIBV+ACAQfgAgFroAFRVQAAcQTAegFWYAIBkoACAeKgAgEugCoBawB6AeLgAgG64AIBp+ACAc8gAgHPgAIBuqACAgrAAgKr4AICR2ACAc+AAgJZgAIC0cACAltAAgIfwAICReACAc4AAgIyYAICHuACAffAAgF+4AIBLoACAS8AAgIc4AFxzEAAEPKAAGEHwAIA80ACAeGgAgIxIAIBuOACAeCgUgKrIAICqQAA8VagAOFDQADRk6AAsS6gKKEvwACRfsAAcVdgAGFXIABRVuAAQVcAACFWgAARQuAoEVZgABGm4AARzkAAEVcAABEuoAARQuAAES8gABFCoAARVsAAEULgABEu4AARLqAAERrAABDKwAARGkAAEQZAABEGgAARGwAAERrgABDegAARBuAAEPKAABEHAAARGwAAERqAABEGwAARQuAAEULgABEGYAARLwAAEVXAABDJwAAhL0AAIS6AACEZ4AAg3yAAQPMgAEDewABBLyAAUUKgAFEvIABRLwAAURsgAGFCwABhBIAAYPFgeHDdwACRLiAAkX+AAKFqwACxa4AAsWuAANFr4ADhQ+AA4ZPgAPF/4ADxV0ABAVdgUSGT4AEhL8ABMUKgAUFBgAFBL+ChYafAAWEv4AFxL8ABgX/gKYFX4Cmhf0ABsVbgAbF+YAHBQmAB0oLgKdL4wAFCbKAAERsgAJHP4AIBG8AqAZPAAgG7oAIB92ACAjHgAgMPgAICCAADkeEAA3H2wWtyR8ADYc+AA2FrgANSM6ADUfdgAzFX4AMxaqADIc/gKyEvwAMRQwADEWsgAwG7QAMBumAq4btgAtGnwALRQyACwVfgAsFrAFKh4+ACoUOAApG7wAKRf+ACgWvgAoFD4AJha+ACYUPgAlEvQAARB+ACQS9AAkEvwAIw8+ACIRtgAfEbAAHxL6AB8QcAAdDfwAHQ3yAB0RugAdEGQFHBawChwPPAAcEvIAGwyMABsNyAAbEYAAGxLkABoPPAAaEb4AGhL4ABgWugAYFDQAGBB8ABcPMAAXFWQAEhGaAAsUPgAWGn4AFA88ABQUPAATFXwAEhLwABIS5gAQEv4ADw3+AA8N/gAOGnIFDRayAA0VeAALFXICixBmAAoN6gAJEu4ACRLyAAcQeAAGEbQABg8+AAURtAAFEbQABBL8AAIRmAACFAIAARQmAAEgtAABKVAAASbIAAEQcgABIfQAARQ2AAES5gABFqgAARasAAEUGgABIfIAARGSAD8gngA/G5wAPxpUAD8vmAA/KBIAPybSAD8jDgA/GRYAPxaSAD8h2AA/FBQAPweMAD8S0AA/AAoAPwZGAD8fVAA/Hh4APxBYAD8ZGAA/G4wAPwtYAD8S1gA/EtwAPw8cAD8fXAA/GSAAPxLiAD8QYgA/FWIAAQ8iAD8WngA/EaQAPwtiAD8X3gA/F+AAPxGcAD8ZIgA/G6YAPxfoAD8eJAA/F8wAPxzOAD8S0gA/FBAAPxGAAD8XwAA/FUAAPxaMAD8X1gA/F+IAPxzkAD8m6AA+JGoAPhzcADwh4gA8Id4AOx4OADsbngA7KV4AOhueADoUJAA5G6QAORBgADcX2AA3GSIANhVkADYX5gA1HOQANRpsADMWrAAzFrAAMhL2ADIVegAxG7YHsSlqArAabgAuHOYALhpsAC0abgAtHN4CrBfmCiwX0AAqIIAAKhkmAqkc9AApJFIADy0CAAIPJAANGmQCphaiACUllAAlIcAAJBQEAqQm1AAjKrIAIhu8ACAeNAAgIe4AICM4ACAkfgAgLTwHoSgwAqEuag8jOuwAIyW6ACQqpgAkHgAAJRuAACYaQAAmDcQAKDIcACgadgApIewAKRzcACojIgAqJawALCWUACwhwAAtIIgALR9aAq4faAAuIeYAMBuWADAeCAAxFVYAARQ+ADIS8gAzFDIAMxV2FrUUNgA1F/QANhLyFrYVZAA3EFwPNxQoADkVSgA5FAAMuhQAADoUIgK7FDACuwyWB7wVQA88DIgCvhaqAD4eOAA/G7gAPxakAD8ZMAU/F/AHvwtyBT8UHgA/C0QAPxBoAD8S5gA/GR4APxGyAD8VaAA/Ea4APxVuAD8WqAA/F+QAPwyiAD8I3gA/F9AAPwPECj8NwgA/C0YAPwKQBT8S1AA/EtoAPxViAD8QWgo/HMQAPxBgAD8GYAA/IJwAPw3qAD8fZAA/EGIAPxGkAD8gpAA/BRQAPwtAAD8QQAA/ABAAPwAQAD8DxgA/IwAAPwKAAD8ACgA/ABAAPwA4ACAWvAAgFrwAIBp0ACAVYgAgKCQAIC0iHiAtMh4gNz4AIBu+ACAeNAAgGRoAIBkAACAVTgAgH2wAIC5oACAS8gAgFqwAIB4wACAePAAgG74AIBkqACAc5gAgHhgAIBu+ACAbvAAgGnoAIBQ+BSAaXAAYEGQAAQ8yAAEQcgABFDIAAha2AAIQdgAEEbgABRQ4AAURqAAGDygABxB0AAcRqgAJEGoAChQUAAoRpAALEbgADRGYAA0MlgAOC1gADxLuABARuAAQEb4AEhL4ABMS/AATFDwAFBV8ABYS4AAWEFoADhBwAA8ULAAYFroAGhL+ABsS8gAbEb4AHBB+AB0LfgAdC3gFHxL0ACAPPgAhEuAAIRLQACMN1AAjEtAPJBGiACUUNAAlFCYKJhf+ACYaZgAoEE4AKBf4AqkVfgUpFX4CqhL+ACoPMAAsFXwALBp+AC0ZPgAtEFwAChBAAAIQVgAQF/gCsBQ4ADEPJAAyH1IAMi0AArMRpAAzEHgANRVuACAgvgAgF/4AIA84ACAS/gAgFX4MoBQgFqAaTAogK9gAIBkqACAWtAAgGlwAIBpAACAX0AAgKXAAICqyACAQYgAgGmAAICH2ACAjNAAgH2IAICH0ACAgtgAgFr4AIBa8ACAafgAgGTgAICH+ACAZGgAXDeoAAQ3+AqAWqgKfFrgAHQ88BR0UPgKcFXwAGxGyABsUPgAaEbwAGBV+ABgX/gAXEv4AFhGaABUUGAAUEaIAExa8ABIPMAASEH4AEBQ+AA8POAAPDz4ADhL8AA0PLAANFrYACxBeAAoRvgAKEuwACRL8AAcS6AAHGT4ABhk+AAUUNgAFFDgABBB8AAIQegACFXoAARQ4B4EQeAABEHgHgRB6B4ERuAUBEvgCgRL2AAEQdgABEHQAARGwAAEPOAABEvIAARVwAAEQbgABDywAAhLqAAQQZAAEDyYABRfmAAYWpAAGF9QABxLUAAEQYAASEvwMoBL4ACAS+gAgEG4AIBfWACAUIgAgFXQAIBLiACApWgAgFp4AIAyoACAULgAgEvwAIBamBSAblgygKD4AIBf4ACAVeAAgGRQAIBaAACAWlgAgIeAAICquACAUJgAgG6AAIBu+ACAbtAAgHOYAIBz4ACAgqgAgHjIAIBVqACAX+AAgGngAIBz+ACAX2gAUDyoAAg3+ACAWvAAgFDgAIBu4ACAWugAgHOYAIBfmACAX/AAgFqgAIBfaACAeOAAgFDIAIBQuACAX9AAgF/4AIBp+ACAS7AAgFDgAIBLsACAS+AAgEvIAIBLoACAS9gAgFXAAIAyeACAQfAAgEHIACxQmABIS/gAgFWgAIBBsACAh7AAgILgAIBLsACAVeAUgFrwAIBa4AqAWvgAgEvgAIBQ4ACAVfAAgFrAAIBfyACAX/gAgFXwAIBf4ACAX7gAgFrQAIBL4AB8ZOgAeGTwAHRG8ABwVbgAcEsYAGyRAABofQAAaIwAACRzgAAEPPgAUFXYAIBQ+ACAVcAAgFD4AIBVYACAS3gAgEHQAIBGyACARigAgEsQAIBVuACAh/gAgFXwAIBVqACAc0AAgK+gAIBzsACAaagAgFVgAIBVIACAaZAAgJvoCoCW8ACAX+gAgFWwAICb+ACAacgAgILAAIBz8ACAabgAgIL4AIBa6ACAZLgAgFq4AIBp+ACAS4AATDd4ABQ8+ACAVfgAgFXAAIBkkACAWkgAgHMoAIBzSACAbuAAgEbYAIBpYACAuWAAgH2QAIBp+ACAbrgAgJG4AIB4qACAfegAgGS4AIBQuACAgugAgHPQAIBL+ACAS9gAgFX4AIBQ4ACAUPgAgFq4AChamABMQbgogEaYCoBaWACAm/gAgKDQAIB9YACAw1AAgK9oAIC5wACAjJgAgF+oAIBk+ACAX6AAgHM4AIB4OACAkYAAgId4RoB9iACAkfgAgFrQAIBQUEaAr0BQgIxIAICRUACAlkgAgLQAAIC0AACAbgAAgKAAAByviAAES/gAWF/QAIBa8ACALcgAgDf4AIBuYACALVAAgDJwAIBGmACAglgAgG4AAIBpWACApXgAgH2IAICRcACAqmAAgMP4AIBpyACAZIAAgFX4AIBLaFqAeDgAgIJYAIC0WACAWogAgIeAAIC0oACAZNgAgH1IAIBpqACAfZgAgGnwAIBawACAacgAgFrgAICC+BSAUFgASEGAABg88ACAUPAAgFqQAIB9MACAh7AAgIeoAICbOACAoMAAgIzYAIBa+ACAZPgAgG74AIBuWACAZPAAgHPIAIBk4ACAc8AAgJvQAICMcACAgvAAgIy4AIBQWACAX4AAgH14AICHmACAgvgAgGmwACBQkABQS/AAgGnYAIB9uACAWvgAgFDgAIBf8ACAUNAAgFWIAIB9+ACAafgAgEvAAIBL+ACAWtAAgFCwAIBaYACAWqgAgF+gAIBLSACAZHgAgFCoAIBz8ACAkegAgILgAICHeACAjFAAgKAgAIB4UACAblgAgF8AABhLgAAERsgAYF+ICoBLgACAeHAAgHOwAICgWACAbpgAgHP4AIB9+ACAVXgAgGkoAIBuuACAlvgAgG7YAIBusACAkRgAgKpgAIBkYACAX+gAgFqIAIBaMHiAfQAAgIIAAIC+EACAXwAAgHNgAICb+ACAacgAgHggAIBpAACAc4gAgG64AIBa+ACAafgAgGn4AIB4+ACAVWAAQEaoABxB+ACAZOgAgGSgAICMQACAh+AAgGTQAIBuqACAh+AAgHjIAIBawACAUPAAgFXgAIBa4ACAc/gAgHP4AIBu+ACAc5AAgJEoAIBpUACAafAAgHjYAIBQiACAbvAAgGnwAIB9eACAkfgAgIeoABhQKABYVagAgJagAICRkACARrAAgEGwAIBQuACAS/gAgFCAAIBfmACAaXgAgFV4AIBLmACAVZgAgFWIAIBpcACAVfgAgEHQAIBBKACAVRAAgFW4AIBf+ACAh/gAgILgAIB9+ACAbvAAgH2gAICM0ACAkcAAgEYgABRQiAAERvgAbEvoAIBL+ACAgvgAgG74AIBz+ACAjPAAgJF4AIBz+ACAPNgAgHPQAIB4sACApYgAgM2IAICqsACAoGAegKrwAIBzwACAadgAgGTQAIBzUACAcwAAgK94AICvqACAUDAAgFpQAIC5qACAX5gAgGQQAIBkAACAX0gAgHNwAIBfuACAjIgAgIfgAICC+ACAWlAAOEGoACQ3+ACAtOAKgJtwAIBLaACARugAgGnAAICqoACAqsAAgGmoAIBp8ACAbvgAgHO4AIBkgACAfbAAgFrICoBksACAfaAAgJGoAIBkuACAWqAAgHiIAIBf+ACAgtgAgFqoAICMsACAlvgAgEaoABRBqABgS6gAgFr4AIBG+ACAZPgAgEvIAIBG+ACAWvgAgFqAAIBVoACAc+gUgFW4AIBVuACAbnAAgHMIAIBzMACAaXAAgGRgAIBuAACAZCAAgGSoAIBz2ACAguAAgILYAIBuoACAacgAgG6QAIC+eACAyGgAgFoAAAhfoAAEaeAAcFrgAICCoACAUJgAgFCgAIBVsACAVbgAgF+IAIBGiACAS/AAgEb4AIA3wACAjEgAgMiIAIDSqACAoFgAgL6wAIBpoACAZMgAgGnoAIBQYACAbmAAgKWQAIC+0ACAWlAAgG4AAIDDIACAaQgAgHMAAIBVIACAacgAgHPwAIBV+ACAgvAAgILQCoBu4ACAVVAANDyIACxB8ACAeNgAgHPwAIBVaACAULAAgGTYAIB98ACAoPgAgH3IAIBu+ACAeIAAgHhgAIBa4ACAbqgAgG6QCoBusACAeNgAgH3wAIBV4ACAX/AAgIzIAIBVsACAafgAgFqwAIB90ACAjPgAgFCYABBG8ABoULgAgFWoAIBVyACAaeAAgEuwAIA8yACAbugAgHO4AIBV+ACAVeAAgFDYAIBQ+ACAS+gAgHhwAICMYACAm0gAgHhIAIBuSACAeLAUgGmgWoB9mDKAeKgAgH2YAIBu2ACAaeAAgF+QAICqgACAtJgAgF8oAARfoAAEVfgAfHh4AIC08ACAc/gAgG7QAIBf6ACAVegAgG74AIBQaACAyNgAgLnYAIC+uACAvvAAgLTgAICgwACAkXAAgJHwAIBkuACAVcAAgFrYAIBaUACAeJAKgJboAIC06ACAZEgAgJZ4AIDIyACAyIAAgLQAAIBpKACAbtAAgIzwAIB4+ACAgvgAgEHQAIA30ACAS1AALDeYADQ82ACAWvAAgFXQCoBGaACAVVgAgFpwAICgeACAfXAAgG5YAIBpWACAfTAAgHgQAIBzcACAglAAgIJYAICMgACAX6gAgH2YAIB9QACAWmAAgH1gAIBuaACAc4gogH1IAIBzuACAaeAKgFqQAAg8yAAYQdAAJEbgADRGyAA8RugATEvIAFhL8ABkZMAAcFrYAHxV+ACAafgAgG7gAIBf8ACAWvgAgF/4AIBa4ACAX/AAgGnwAIB42ACAWvAAgFrwAIBQ+ACAafgAgG7QAIBa8ACAX8gAgFW4CoB9uACAX+AAgDw4AAQ3mAAEUPgAgDKgAIBB+ACAUPgAgEvwAIBa+ACAgvgAgIf4AIBVeACAufgAgIfQAIBfqACAvrAAgMjIAIDNwACAm6gAgKqoAIBuUACAX9AAgFrgAIBVWACAWqAAgJvoAICb8ACAVZgAgGSAAICH+ACAaYgAgIIAAIBuWACAjOAAgHPIAIBf4ACAc/gAgG64AIB9wCiAVUAAKEaYADhG8ACAZOAKgFrgWoBB8CiAZPgAgGTQAICC+ACAfeAAgFWQAIBuwACAbpAAgGRAAIBaoACAgoAAgGSYAIB4+ACAc/AAgIfgAIBfeACAX/gAgHjIAIBfoACAkfgAgHNwAICCyACAjPgogGm4AARB+ABoRugAWFroAExp4EY8aeAyNG5YACRLUAAYpVgAEJFoAARzeAAEc4AABIyIAARfmAAMS6gAGEuoACRQoAAsS8gAOEvIAEBQuABMUOAAVFrgAFxG4ABoUPgAcFDgAHw8+ACARvgAgEv4AIBLqBSAS8AAgDwwAARBiAAES7gAgF/YAIBV8ACAS/gUgGT4AIA30BSAfbAAgJa4AIC5mB6AlsAAgF/QAIBL0ACAvsgAgObIAIDmuACAvsgAgJvoAIBkaACAWugAgF/QAIBpaACAX0AAgJFYAICbuACAX2AAgGloCoCHoACAZHAAgJGAAIBuoACAh5AAgFCIAIBVgACAlvgAgHjoAICC8ACAUFAAJDzIADxL+ACAS/gAgEv4AIBu2ACAeMgAgHjIAIB9wACAbsAAgFqYAIBp4ACAVaAAgGRgAIBa8ACAbrAAgHiYAICMyACAX5gAgH2AAIBuSACAboAKgIdoAIBpeACApegAgJa4AIBu+ACAePgAgFrIAARB+AB0RuAAgEbYAIBa0ACAePAAgH1QAIBkqBSAlrh4gJugloCWeJaAlnCWgLm4Cnyg+ABwWugAaGToAARz+ABMVfgASFW4Cjxk8AA0RvAUKEboABxa2AoYPNAAEEGgAARBiAAES2gABDyYAARBqAAEQZgABDcAAAQ3cAAEUIgAgGngAIBkkACAUGAAgFCIAIBGiACAWqAAgJH4AICboACANyAAgEFIAIBG2ACAPPgAgDzwAIA80ACAUKAAgKWIAIBkeACAafAAgFrwAIBVYACAjAAAgJGIAICH8ACAVXAAgIwgAIB4iACAZGgAgIKoAIBf+ACAc/gAgF/QAIBu+ACAZPgAgHjgAIBu6ACARkgAGDzIAEQ8+ACAUPgAgFX4AICH+ACAr/gAgK/4AICq+ACAqvgAgK+gAIBz+ACAfZAAgGloAIBV+ACAaagAgIKoAIB44ACAZLAAgKoIAICbSACAbpAAgG54AIBziACAjOgAgKWYAIBayACAVfgAgFCwAARB+AB8VbgygEbQAIBB+JaAkfiMgKBYAIBpmDyAoJAAgGTQAIBfiACAX7AAgIzwAICC+ACAgvgAgEuoAARVqACAbrAAgF+YAIB4+ACAX7gAgFrgAIBk+ACAX+AAgF+wAIBa8ACAUHgAgEvYAIBpyACAX5AAeEsYAARauAAEX/gAgF+gAIBz2ACAjDgAgIzgAIBVyACAUJAAgIL4AICHGACAcwAAgHMAAIBfWACAZKgAgFqAAIBVaACAWqgAgK+gAICCYACAlvgAgF/gAIBfQAqAoCAAgLTAAICb+ACAX6AAgIxIAICR8ACAWpgAgHMwAIBaWACAbsgKgGS4AIBpYACAeNAAgK/YCoCC4ACARjgAFEHQAEwy+ACAUPgAgFD4AIBV+ACAqvgAgKr4AICq+ACAqvgAgK+YAIBp0ACAaZAAgGlwAIBpuACAeOAAgIewAICH0ACAfXAAgL4QAICWaACAePgAgH2oAIBuuACAZMgAgKXQAIBuoACAabgAgEbgAAQ82ACAUOgAgGTIAIBa0ACAfaAKgH1AAICCCBSAzQAAgHMwAIBVGACAVZgAgG7IAICCwACAfXAAgEZoAARQUACAmwgAgJFYAIClcACAWsAAgF+gAIBzmACAfWAAgIxQAIBzsACAc+gAgGT4AIBpoACAS2gAgEsgAARVyAAEX/AAgEtQAIBzaACAc6AAgGTAAIBV0ACAX2AUgIz4AIB9AACAzQAAgMgAAIDXAACAzTAAgNLYAIDNsACAgqgAgMPwAIC+iACAkbgAgG64AICHKACAlhAAgIygAIB4uACAblgAgHNAHoBzYACAaUgKgJYAMoCRQACAc8gAgIfAAICMYACApfgAgLT4AIBu0ACASzAAEEbIAFBG+ACARvgKgEb4AIBpmACAfXgAgGnIAIBf+ACAaYgAgGmIAIBuyACAjIgAgF+IAIBV6ACAZNAAgEuoAIBQ0ACAfYAAgJGwAIBfsACAkfAAgKCgAICR+ACAjMgAgIywAIBa+ACAbnAAgFrIAARGsACAN7gAgFqwCoBasACALbAKgDJAAICRAACArwAKgJsAFICCeACAjJAegJaQAIB9aACAh2AAgIf4AAR4qACAXxgAgFqoAICW+ACAc+AAgGl4AIClmACAufgAgKBwAICWqACAadAAgH34AIBa+ACARpgAgEsoAARG0AAEWvAKgF9wAICCgACAh9AAgIfwAIBawACAX5AKgK+wAIB4AACA0gAAgMgAAIDcAACA0iAAgOaoAIB9kACAh2gAgHiIAIBLmACAUPgAgFq4AIBfKACAkRgAgLSoAICH8AqAWvgAgG7IFIBVQACAgqgUgIdgAICHAACAmygAgHioAICRyACAvsAAgJH4AIBzwACAVVgACEHgAFgy4ACAZPAAgFDQAICb+ACAbvgAgFrIAIBkoACAUGAAgEt4AIC5yACA3HAAgIc4AIB4qACAafgAgFXIAIBz+ACAgoAAgJHYAIBk4ACAm/BGgJaoAIBz+ACAgrgAgJHwAIB9+AqAX8AAgFDQAARG6ACAUNgAgEvwKIBL8AqAZPAAgFBQAIB4AACArwAAgK8IAICHsACAh/gAgG7wAICWSACAkSAAeGRgAARfQACAbigAgIzIAICguACAafgAgGR4AIC5qACAeLgAgG5QAICboACAjMgAgFD4AIBusACAUHgAfFAoAARLyAAEVfgKgFDwAIBf+ACAWoAAgFrgAIBG4ACAUOAAgFDYAExGAACAzQAAgMgAAIDmAACAzQAAgOYIAIClAACAqggAgHOwAIBk+ACAafgAgFrYAIBpOACAlhAAgKqYAICgwCiAWsgAgFWwAIBGcACAm9AAgJZwAIBVgACAWoAAgH2oAICg+ACAm/gAgFD4AIBk0ACAVWAABEb4AFw8+ACAUPAAgEH4AICg+ACAjOgAgF/IAIBQ+ACAUOAAgEagAICbyACAm+AAgHOoAICC+ACAbsgAgEvAAIBa4ACAaVgAgJHYAIBz8ACAgvgAgHigAIBzyACAaagAgH34AICCqACAgpAAgEvQAARB0ACAUPAAgEvwCoBGaACAllAAgH0AAICCAACAmwAAgIcAAIBkQACAblAAgGRQAICCAACAfQAAcG4AABBkQACAVVgAgFrAAIBaqACAVdgAgFWAAICb4ACAWuAAgFVYAICWEACAZHAAgFXAAIBaiACARgAAdEEgAAQ8wAAERvgogFDwAIBk+ACAboAAgFD4AIBQ6ABsPKgAGFBQAAw8AACAfQAAgJEAAIClAACAlgAAgLQAAIDSQACAvpgAgGnYAIBf+ACAbpgAgF+QAIBkEACArwAAgL4YAICquACAN+AAgDzYAIBa+ACAWthQgC3QAIA34ACAQfgAgDz4FIA80ACARrgAgEGwAIBQ2ACAMjgABDfgAGhGsACAS5gAgEvYAIBf6ACAUKAAgFDICoA8+ACAPPgAgEuoAIBakACAZMAAgFCgAIBG0ACAN/AAgEaQAIBf2ACAVZgAgFC4CoBQ6ACAZMgAgFp4AIBfqACAUKgAgK/4AIBp8ACAfcgAgEbYAARByACAN/gAgEv4AIBV6ACAS7AAgFVgAIB9aACAh3AAgJZQAICCiACA15AAgFpQAIBQYACAZGgAbIKQABR4oACAm/gAgHhwAICWyACAPMgAgEbIAIBf6ACAWlgAgFpwAICHaACAc2gAgKBwAICCGACAXwAAcEY4AARG2AAIUPAAgF/oAICC+ACAX4AAgFBgADRGSAAEN1AARDx4AIBfCACAeAAAgG4AAIBQAACARgAKgHgAAIC+WACAtPgAgHP4FIBVwB6AZOgAgFCwAIBpEACApQAAgMMQAICMkACAN6gUgDyoAIBB8ACARrAAgC24AIA3yACAPNAAgDLQAIAy0ACAPMgAgEvQAIBLyACAN0AABDzYAGw88ACARvAAgEb4AIAy8ACAVZgAgDfAAIA84ACAPNAAgFCgAIBGUACAPPAAgDeoAIA8+ACAKKgAgDIYAIA8gACAUGgAgFD4AIAo+ACAPPgAgEvwAIA8qACAQfgAgJH4KIBGmACARmgAfEGwAAQ80ACAPPgAgDz4AIBLiACAQeAAgEv4AIBf+ACAZPgKgHjwAICC8ACAvtgAgGTwFIA8+ACAVfgAYFDYABhV8ACAVdAAgFqYAIBp2ACALeAAgFX4CoBL6ACAQfgAgEb4KIB4+ACAePgUgG7wAIB9UAqAVQAAaDxAAARByAAQPNgAgEvoAIBQyABUS4AABEGQACQ3gAB4RtgAgEbwAIBVoAAEPIgABDyAAAQ3kAAEMoAABDJwAAQ8eAAEPIgABDyoAARBmAAERoAABEFwAARGAAAEbgAABFpgAAhVcAAQPHgAEDeAABRBoAAUQXgAGFUQABxLIAAcRigAJFAwAChQMAAsVTAANFA4ADhQKAA8VQAABDdAADg3UAA8X0gAPFVYADxQUABAWjAAQFU4AEBBQABIUEgASEtQAEhBYABIS3AATEtIAExGWABMRkAAUEsgAFBGMABQSzAAWEtgAFg8cABYUHAAWEuIAFxGSApcS4AAXEuIAGA8WABgQRgAYEYQAAQ3MABoRogAaEuIAGhGQABsQXgAbEGgAGxGmABwS5gAcEaQAHA8mAB0RpgAdEaYAHRLqAB8RqgAXDyoACQyqACAQaAAgDx4AIA8qACAN7gAgDy4AIBGyACAS7gAgDywAIA8sACARrAAgEaQAIAyEACALQAAYDcAAAQ3MAAQMlgAUEGAAAwyqAAQMvgAXEvwAIBQ0ACAabgAgHj4AIB42ACAUPgAgFWwAIBV2B6AVfgAgFX4AIBkyACAePgAgEb4AIBB+AB8S/gAdEGoAHRLCABwwxgAcK+4AGyM+ABoPPgAaDz4HmBL+ABgQbgAXDeQABgykAAkS4gAUEG4AExLsABIVbAAQEGoADxBqAA4X2AABDeQACRLsAAkX7gAJFqoHiRLiAAcVYAAHEuIABxB2AAYS+gAGFD4ABg8+AAYN/gAFFC4ABQ3aAAUX8AAEFDAABBQwAAQZNAACEagAAhkwAAIZLgACFq4AARLsAAEaZgABFqwAARawAAEbrgABDxoAAQ3iAAEVYAyBF+AAARfaAAEVVAABGQ4CgRaiAAEbngABFpQAARzcBQEZEAABEs4CgRuCAAElgAABDwQAAQ3OAAEaSgABF8YAARaMAAES3gABFBoAARVcAAEWoAABFV4AARQeAAEVXAABFpAAARLKAAEPAAABDcIAARBqAAEN9gAHEH4AFRL+ACAPLAAgEH4AIBayACAuXAAgLRYAICWYACAeGAAgHPoCoB4kACAZIAAgEuIAIBkcACAfYAAgC3QAIAtqACAMugAgDegAIBBAACAyCgAgL6gAICHiACAS4AAgEa4AIBGcACAQYgAFDzYACw3+ACAN/gAgFD4AIA84ACALfAAgEH4AIBL+ACAN5gABDfgAIBB+ACAUOgAgFDwAIBQ+ACAMvgAgDzYAIA8+ACAN/gAgC34AIAt+ACAN8gAgC3QAIAtiACARvAAgEb4AIAy8ACAS/gAgFDYAIBB8ACARvAAgFD4AIA8+ACAQcAAgEv4AIA8+ACAMtgKaEaoABA8+ACAQfgAgFr4AIBasACAPPAAgEZwAIBa+ACAS8AAgFWgAIA8+ACAQeAAgF/AAIBakACAUIAUTDdwCjRB2ACAS8gAgFq4AIBk0ACAQegAgEbYAIBV+ACAadAAfEvQAHw3+AB8UPAAdFDoAHRQyAB0QWAAUDcQAAQ3mAAcPLgKgEb4AIBQwACAQeAAgEb4AIBV8ACAqlAAgMMAAIDIAACAjEgAgIKgAICMwACAtPgAgIz4KIBkcACAglgAgDe4AIA3iACAN/AAgDKYAIA8AACAuUgAgJbgAIB9+ACAX8AAgFXAAHhGiAAIQfgANDf4AIBV+ACAS7AAgF/IAIBpuACAWkgAgHOQAIBk+ACAS6AABFDYAIBBwACAX9CWgHjoAIBpyACAbsgAgFXYAIBL0ACAaagAgG7QAIBLkACAQZgAgEF4AIA8gACAc7AAgFrYAIBV6ACARnAAgEHwAIBL+ACAePgAgGnIAIBayACAX8AegEvYAIBa8ACAQdAAYEFwABRBiACAaYgAgGTgAIBLkACAQYAAgFBYAIB4+AqAVaAAgFV4AIBBiACAVbgAgFrQAIBG+ACARrgASEbgADhV+AqAS/gAgEv4AIA80ACARuAAgEHQAIBL+ACAQZgAgEa4AIBB0ACARtAAgEbQAIBa+FqAWmAATFAoAAQ30AAoPOgAgFD4AIB9sACAWmgAgHP4AIB9uACAwzgAgNwAAICbAACAtAAAgH0IAICHiACAuegAgJbYAIBQoACAfQAAgDIYAIAtgACAMvgAgDKIAIBBAACAuRAAgKqoAIBz4ACAWpgAcFqoAARBcABAX6gAgFqwAIBQ8ACAVcgAgFpQAICCEACAeFAAgH3wAIBp+ACAVaAABEb4AIBL4ACAaeAAgH34AIBa+ACAafgAgG74AIBf+ACAeKgAgH34AIBG4ACAS+gAgEaoAIA3UACAX0AAgGm4AIBuwACAUPgAgEa4AIBpYACAlngAgHj4AIBf+ACAVfgAgEv4AIBL+ACAZMAAXEbwABg80ACAc+AAgJH4AIBp4ACARlgAgF/IFICgwACAUMAogEuYAIBQyACAabAAgGTAAIBp6ACAaYgAQEvoADxL4ACAc/AAgGT4AIBV4ACARvgAgFD4AIBV4ACAQfgygEb4AIAy+ACAMvgAgFD4AIBV+ACAZGAAQIcoAAhLyAAsN+gAgFWgAIBpOACAS0gAgHOoAICRkACAzQgAgLQAAIBVAACAmwAAgF8AAIBaWACAgqAAgHiwAIB4kACAeAAAgF8AAIA3cACAMvgAgC2AAIBQMACApbAAgJuIAIBpQABoS7gABEv4AERpqACAX/gAgGSwAICM4ACAfeAAgHhoAICHIACAcyAAgJaYCoCH+ACAS7gABEH4AIBB8ACAgugAgL6oAIBfsACAS7AAgEa4AIBGuACAPMAAgEboAIBG6ACARvAAgDf4AIA3+ACAQbgUgFXYCoB98ACAUOgAgFq4AIBVsACAVfAAgFq4AIBLoACAS/gAgGm4AIB9+ACARrgAWEb4ABw8uACAN9gAgEH4AIBQ+ACAX+AAgHPgAIBf0AAsWtAAgF/YAIBQ0ACAX7gAgH2YAIBumACAUHgAOFWwAEhVsACAjNgAgGnwAIBB+ACAS/AAgEH4AIBLkACAS4gAgFqQAIBBuACAN6gAgFX4AIBV8B6AX1gAPFA4ABA82AA4X9gUgFW4AICHWACAaQAAgHgAAIBpAACA0gAAgKUAAIBVAACAzQAAgLkAAIDIAACAbqAAgH34AIBGmACAXwAAgEsAAIBQoACAVeAAgFVQAIBQSACAqvAAgJbgAGhkmAAEULAATEuoAIBpYACAX3gAgGmoAICH4ACAffAAgGRgAIBksACAUMgAgHjIAIB9+ACAS6gABEHwCoBB2ACAltAAgKXIAIBzyACAZNAAgF/IAIBVyACAS/AAgEv4AIBL6ACARtAAgDx4AIA3kACAVYAAgGmoFICRuACApcgAgFr4AICl+ACAafgAgFCwAIBf2ACAUHgAgEZwAIA8+ACAUKgAUFD4ACRawACAUNgAgFWwAIBGqACAWsAAgF/AAHRGyAAIVcgAgFrYAIBL4ACAUNgAgHOoAIBkqACAZEgANFroAEw8+ACAS4AAgFVQAIBVYACARoAAgDywAIBG8ACAVfgAgFqoAIBG+ACAQfgAgFXACoBa8ACAZFAANFVIAAhB6ABAUMgAgGT4AIBVmACAaQgAgHgAAICMAACA1wAAgKUAAIBVAACAvgAAgIwAAICWKACAbsAKgH3gAIBLiACAXwAAgEsAAIBVkACAULgAgFBQAIBfIACAr5AAgIL4Hgw8+ABMZIAygFBwAICM+ACAX/gAgHNwAICHOACAc0gAgF8YAIBuqACAX8gAgFqwFIBu8ACAWrgABEGwAIBQeACAgqAAgILQAIBu2ACAWtAAgFDwAIBV8ACAUPAAgEu4AIBBuACAN7AAgDz4AIBB+ACALfgAgH3IAICW0ACAkfAAgGnwCoC04AqAaeAAgEbQAIBVcACAMnAAgEF4AIA3+ACAUKAATFD4AChQqACAVcgAgFBgAIBQ+ACAUPgAgFD4AHBaiAAQS+gAgEH4AIBa+ACAUMgAgG7wAIBp+ACAX8gALFBYAFBVgACAWtgAgF+oAIBakACAS/gAgEH4AIA8yACALfgAgDyYAIBB+ACAS/gAgG7oAIBk6ACAS0AALH0oAARGiABIRqAAgG7AAIBVuACAfTAAgJsAAICqAACA1wAAgJsAAIBVAACAmwAAgGQAAIBVEACAfYgAgFC4AIBLeACAXwAAgEtYAIBamACAWpgAgJsQAICCAACArzgeeIK4AARG+ACAadAAgF/YAIBzoACAWvgAgH1YAICbAACAcwAAgHgAAIBzEACAZCAAgJGQMoB9wAB8MrAABFDQAIA38DKAbuAAgIf4AIBQ+ACAUPgAgFD4AIBa+ACAS/gAgEb4AIA8+ACAPPAAgEu4AIBGuACAULgAgFrQAIB9yACAX8gAgG6oAIBuwACAUNAAgEG4AIBG+ACAUPgAgEaoAIBL+AqAQZgASEv4ACxLqACAVcgAgEvAAIBk+ACAUPAAgFDwAGxkwAAURsgAgEbQAIBQ0ACAVbgAgHjwAIB44ACAX5gAJFpgAFxQeACAPNgAgGT4AIBfwACARvgAgEH4AIA30ACAPOgAgDy4AIBG8ACAPJgAgEvwMoBQ2ACAPDAAJFVIAAQ3wABQRrgAgG6YAIB48ACAblAAgG4AAIBuAACA0gAAgJEAAIBGAACAhwAAgFAAAIBQAACAcwAAgFAgAIBLAACAaVAAgFrgAIB9+ACAVcgAgHMoAIBfAACAoFgAaHP4ABBG+ACAZOAAgGm4AICHwACAVegAgHigAICgoACAWlAAgKoAAIB4AACAXwgAgL6oAIB9+AB0RsAABEb4AIBByACAX8gAgF/AAIBGuACAS7AAgEvQAIBGwACAQbgAgEHoAIBQ4ACAS+AAgEHwAIA3+ACAUPgAgFXIAIBk2ACAafgAgGmQAIBuiACAWoAegDxgAIBLcACAVXAAgEuIAIBL+ACAUIgAQEb4ADRLmACAX7gAgFXIAIBGqACAS9gAgFXYAGRQqAAYUKgAgEuwAIBByACAS6gAgHiAAICCuACAfagUHG74AGBf+ACARtAAgGT4AIBVuACAVfgAgEb4AIAy4ACARuAAgDygAIBB+ACAQfgAgEv4AIA30ACAQSgAHGlQAARB+ABcUNAKgFVAAIBuYACAX2gAgF9YAIBzAACA1wAAgIwAAIBGAACAyAAAgL4AAICMAACAeAAAgEsAAIBLAACAgoAAgFrQAIBVsACAS6AAgEYYAIBQAACAqmgAYHj4ABRL8ACAVZgAgIfYMoC54ACAZMgAgHO4AIB96ACAS2gAgIcAAICCUACAWlgAgGngAIBf8ABwUMgABEboAIBL+ACAZOAAgEHIAIBG0ACAS9AAgFDgAIBG4ACAQdgAgEaoAIBLsACAQbgAgEawAIBBqACAPKgAgDfAAIBk6ACAVdAAgF/4AIB4+ACAWvgAgFCwAIBL8ACAS0gAgEuoAIBL+ACAWoAAOHj4ADhkuACAUNAAgEHAAIBGuACAWtgAgFrgAFxQ+AAgS/gAgFr4AIBL+ACAUMgAgHOIAIBf4ACAX8AAGEvIAGha0ACARsAAgF+YAICRqACAS9gAgEGoAIBBiACAS4AAgEGIAIA8sACAQbgAgFDAAIBBsACAQRgAFFBYAARL+ABoX9AAgFAoAICCYACAePgAgH3QAIBVKACAzQAAgHMAAIBBAACAjAAAgF8AAIBaAACAbgAAgFUAAIBVAACAaZgAgFXwAIBaqACARggAgFUAAIBaAACAlmgAXGn4ABha6ACAc5AAgJHwCoCq+ACAVfgAgFXYAIBf6ACAUEAAgIJAAIBz4ACAX9AAgJHwAIBp4ABsS9AACF/YAIBQ+ACAWtAAgFX4AIBa+ACAWvgAgGT4AIBa+ACAS/gAgFrgAIBV+ACAS/gAgFrIAIBQ4ACAZNgAgFXgAICH4ACAWsgAgFpYAIB4YACAWmgAgH1YAIBzYACAQRAAgEuwAIBp+ACAZIgANEv4AEBQ0ACAULgAgEbYAIBQ8ACAX+gAgGRQAFiviAAoyPAAgLngAIBG8ACAWvgAgG74AIBa+ACAVcAAEFDwAHBa+ACAWmAAgGn4UIBzoACAUOgAgEH4AIBV+ACAZNAAgFX4AIA3+ACAPOA8gEboPIA8wACAQRgAEGlwAAQ84ABsUMAAgFCAAIBVWACAaagAgGSgAIBuEACAqgAAgGkAAIBGAACAkQAAgFUAAIBVAACAbgAAgFUAAIBQEACAabAAgFD4AIBB4ACAS2AAgEEAAIBQAACAm3AoWHP4ABxL6ACAX5gAgIKgAICRqACAeJAAgH2IAIBzuACAVagAgKA4AIBuwACAZLAAgJbQAIBpuABsS7AACEvAAIBQyACAX6AAgFWoAIBfsACAWrgAgGSoAIBVsACAX7gAgDy4AIBVyACAVcgAgEHYAIBB0ACAUNgAgFpIAICb8ACAafAAgFB4AIBuAACAIwAAgCgAAIA3AACALRAAgDK4AIBk+ACAbpAALEH4AEhQyACAULAAgFCAAIBQ2ACAacgAgFpQAFCgmAAstNAAgJaoAIBf0ACAX8gAgEvwAIBGyACAS7gACEG4AHRVsACAS6AAgG54AIBpsACARtgAgEGYCoBQoACAX5gAgF/4AIBB+ACAQdAegFrwAIA3uACAPBgACGl4AARL+AB0ULgAgFqwAIBV8ACAVXAKgFAIHoCHABSAtAAAgF8AAIBLAACAggAAgFUAAIBQACiAfQBQgFAAFIBaAACAeIgAgF/4AIDI8ACAzWAAgFUAAIBkAACAoGgAUHP4ACRQ+ACAZPgAgG74AICb0ACAWtgAgFr4AIB46ACAX9AAgGRQAIB98ACAadgAgF/AAIBzaABoZNAAEGTgAIBa+ACAgsgAgFr4AIBk+ACAS/gAgEH4AIBa+ACAZPAAgEv4AIBL+ACAUPgAgEH4AIBB8ACAUPgAgF9QAIB4qACAVZgAgEtYAICCAACAkQAAgHMAAIBGAACAQSgAgDzIAICR+ACAfZgAKEv4AEw80ACAS6AAgDyAAIBQyACAQdAAgDxoAEylmAA0m/AAgF/wAIBa6ACAS6AAgEu4AIBaOACAX7gABEvIAHxf0ACAS8gAgHMoAIB9uACAS8AAgEEgMoBLAAqAX5AAgFr4AIBB+ACAS9AAgHP4AIBVsACARggABGR4AARQ+ACAX6gAgG7wAICRkACAaTgAgHMAKIBzAACAtAAAgGQAAIBLAACAfQAAgFoAAIBQAACAfQA8gF8AFIBuAB6AhyAegFWoAIB9+ACAabAAgEYIAIB9AACAljgeSG6IAChLyACAX3gAgF/4AICl4ACAX/gAgFWAAICHiACAZFAAgGkIAICRUACAgngAgG7YAICMsABgbqgAFFqgAIBV4ACAgsgAgFD4AIBf+ACAVfgAgGn4AIBG+ACAS/gAgFXwAIBG8ACAQegAgFXwAIBB8ACAQeAAgGRAAIB4CACAXwAAgG4AAICvAACAqgAAgIIAAIBaAACAczAAgJbQAIDI+ACAeKgAJFX4AFBQ2ACAS5AAgDw4AIBB0ACAVfgAgDyoAEhasAA4ffgAgHP4AIA8+ACAUMgAgHi4AIBkaACAX7gABFCwAIBQMACAZCgAgHMYAIBusACAUKgAgEEIUIBVKACAZNAAgF/4AIA8+ACAUPgAgGn4AIBQqACARggABFqAAARG+ACAVagAgHj4AICR2ACAfZAAgHMYKIBuADKAoAAAgGkAAIBLAACAeAAAgFAAAIBVAACAoAAAgIIAAIB4AACAbgAAgEtIAIBQmACARkgAgEYAAICbAACAc3gAQGTgADBQqACAZHAAgGnAAIClyACAZMgAgFD4AIBp2ACAWjAAgH0AAIB9AACAeGgAgIz4AIB9yABcVdgAGEvYAIBVqACAWqAAgFrAAIBpuACAS7gAgGTIAIA8qACAQbgAgDLAAIBGsACAN7gAgEbIAIA8yACAPMgAgF9AAIBVAACARgAAgEsAAICRCACAaVAAgGlQAIB4AACAhygAgMjQAIDS+ACAbrgAHEv4AFhaeACARigAgEaQAIAy4ACAVfAAgEvIADxBwAA8acgAgFrYAIBL4ACAWsAAgH34AIBkiACAfdgABGTwAIBLuACAWnAAgFAoAIBayACARsAAgEYYAIBaCACAaagAgF/4AIBG8ACAS+AAgGnIAIBpkACAPAAABDeIAARG+ACAN5AAgG74AIBz0ACAffAAgG5wAIBuABSAuQAAgF8AAIBLAACAXwAAgEsAAIBQAACAhwAAgF8AAIBaAACARgAAgB4IAIAeCACAHgAAgDIAAIBfAACAS4AAPFr4ADhpuACAbngAgJH4AIB94ACAVfgAgFr4AIBasACAUAgAgF8AAIBpAACAboAAgHPwAIBuyABYRvgAHEbQAIBL8ACAX8gAgFXgAIBf4ACAS+AAgFX4AIB4+ACAZNgAgFDwAIBG+ACARvgAgEH4AIBB+ACAPNAAgFqYAIB9cACASxgAgFAAAICqUACAgvAAgJHgAIBpQACAkTgAgMjYAIDX+ACAabgAGHj4AFxpeACAS8AAgDfAAIBGuACAVbgAgFWwADhLoABEX8AAgFrIAIBQwACAWsAAgHjoAIBueACApagABHjIAIBL0ACAVfAAgFVQAIBBmACARpAAgDwAAIBVEACAX7gAgFr4AIBG+ACAUPgAgGn4AIBGoACARgAABEaIAARQ+ACAS4AAgHigAICRoACAm9AAgIdQAIBaADyAhwAAgF8AAIBQAACAZAAAgFAAAIBVAACAkQAAgG4AAIBVAG6AQUBkgBmwZIAZqACAGYAAgDcAAIBLAACALXAAOFW4ADxuqACAZHAAgGTwAIBz+ACAVegAgFXYAIBzsACASzAAgF8AAICRKACAeHAAgGT4AIBziABUS7gAHFD4AIBQ0ACAgsgAgHPgAIA34ACAS9AAgEugAIBkuACAWrgAgEv4AIBa8ACAUPAAgDzgAIAy2ACAS7AAgFX4AIBpuACAVbgAgFpAAIC0SACApcgAgL7AAIBzMACAm0gAgMPoAIDc8ACAabgAFEv4AGBfcACARugAgFXgAIBV4ACAQcgAgFWoADRaqABMQegAgFD4AIBQ+ACAS7gAgFrIAIBacACAmxAABIIgAIBaQACAUHAAgGQQAIBGAACAQQAAgDwAAIBQEACAX6gAgFrQAIBB+ACAWvgAgF/4AIBBmACARgAABEGQAARG+ACARogAgH34AIBp8ACAUPgAgFBoAIBLAACAZAAAgFoAAIBVAACAbgAAgFUAAIBzAACA3AAAgMgAAICbMB6AS2BagDL4WoBV+DKAUJgAgDcAAIBLAACARnAANFDQAEBGuACAZGgAgIL4AICW8ACAX9gAgG7wAIBV0ACAUNgAgIJQAIBzyACARsgAgGTgAIBpoABQQdAAJDzwAIBVwACAbsgAgF/gAIBL6ACAUNgAgEG4AIBk4ACAWtAAgFrQAIBG0ACAQdgAgEHoAIBB8ACAPPgAgEGoAIBk+ACAQfAAgFVQAICgQACAVcgAgG6oAIBzwACAkcAAgNfYAIC+4ACAX8AAEGT4AGhfqACARvgAgFrYAIBQ0ACAUPAAgFC4ACxQ+ABQVeAAgFr4AIBV+ACAQegAgFD4AIBQcACAVQAABIIAAIBzAACAQQAAgF8AAIBLAACAQQAAgEsQCoBQQACAeJAAgFrgAIBL+ACAVfgAgF/4AIA8mAB8SwAABEagAAhf8ACAQegAgFD4AIBQqBSARmAUgFooHoBaAACAoAAAgFoAAIBQAACAaQAAgFoAAIBpAACA4QAAgNwgAIDNwBSAZNBQgDf4MoBB+DyAVZAAgDwAAIBaAACAABgALEuwAEhG0ACAN2gAgG6QAICCqACAbpgAgHh4AIBk4ACAX8AAgHhQAIBfyACAUNAAgGTwAIBuqABMQfAAKFDIAIBakACAjHAAgGlAAIBumACARpAAgDKYAIBQiACAQUAAgDzgAIBL2ACAS9AAgDf4AIBB+ACARugAgC3gAIA36ACAQdgAgEvQAICg0ACAc8AAgIdwAIBuyACAc8gAgK/gAICl0ACAX8AACGT4AGxfkACAS4gAgEuAAIBVkACAWpAAgFWIAChQmABYUJAAgFCYAIBVoACAWqgAgEGoAIBBOAB8RgAABHMAAIB4AACAUAAAgF8AAIBLAACARgAAgEZoCoBL6ACAX7gAgFrgAIBB+ACAUPgAgGn4AIA3kAB0SwgABEaoABBk+ACAQbAAgFD4AIBVsACASxAAgFAAAIBzADKAjAAAgFoAAIBQAACAvgAAgMMAAICqAACAoAAAgM0wAIC50ACAZPAAgH34AIBL+B6AX4AAgHMAAICvAACASygAKFCIAARfkAAIQYAAEFWQABBQwAAURqgAGEaAABxG0AAgQbgAJF+YACib+AAsfZgANFX4ADRpmAA4VfgALEb4AEA88ABAZJgASHNQAExByABMRpgAUEHQAFhLoABYQVgAXEGYAGBGsABgS8AAaEbQAGw80ABsPMgAcEbQAHRL0AB0UNAAfEv4AIBL+ACAS9AAgFAwAIBuKACAm0AAgLnAAICHsACAUMgABGn4AHBzmACARhAAgEu4AIBG8ACARvgAgEvIACRL+ABcVfgAgEb4AIBV+G6AUPgAgF/gAIBVQAB0PAAACH0AAIBzAACAVQAAgG4AAIBGAACAPFgAgDzgRoBViACAX6gAgF/wAIBB+ACAS/gAgJH4AIBBiABsZAgABEawABhG+ACARnAAgIKwAICH2ACAgngAgGQAAICMAACAfQAAgFoAAIBQAACAyAAAgM0AAIDNAACA1wAAgNcAAIDDOACAvlAAgMNYAIC0aBSApTgogIwAAIC+AACAWkgAHHjwAFRa+ABsZMAAaJYYAGiqKABgRsAAXEb4AFhG+ABQQfAAUFX4AExL+ABIS/gUQFr4ADxLmAA8PPgAOEH4ADRQ+AA0PPgALEb4AChQ+AAoS8gAJFr4ABxa+AAcQeAUGEb4ABRV8AAUQcgAEEHQAAhG0AAIRtAABFDQAARLwAAERrgABFWwAAQ8qAAEPNAABDzQAARpyAAEkagABKWYAAQ8IAAEVUgABF+gAARpuAAEQbgABFCwAARLqAAEQaAACEaYABBGmAAQS6AAFEaAABhfgAAcZIgAHGRoACRBUAAoMjAAEG4IACxuGAA0jHgAOG5wADxQcABAQWgASEGAAEhQSABMQYAAUDyoAFg8oABcQbAAYEHIAGhGeApoXxAABEa4ACRz8ACAZIAAgH3wAIBkkACAUFAAgFAAAIB9AACAeAAAgFAAAIBLAACA0gAAgNcAAIDXAACA3AAAgOEAAIDSAACAyAAAgNcAAIDIAACAqgAogJYAAIC+AACAh0AAGGnIAFxVqACAaXAAgJaAAIDDYACARqAAgEvYAIBVmACAUJAAgEagAIBLmACAS5AAgEv4AIBLkACAQfgAgEvIAIBBuACARqgAgEGoAIBQqACARpgAgEvAAIBQyACAUMAAgEbQAIBL2ACAUMAAgEbgAIBV4ACAVeAAgFDgAIBayACAUNAAgFDYAIBQ4ACAN8gAgEvQAIBa2ACAZPgAgFrIACRQIABMlhAAfGS4AESR+AAsaeAAdEv4AHBB+ABwS/gAbFD4AGhG4ABoVfgAYFr4glyg0HhYgvgAWKD4AFBQ+ABMX7gASG6YAESRQChAjOgAPIf4ADhu+AA0ZPgALFXQACg8sAAoZPgAJEH4ABxG+AoYVfgKFEvoABBBcAAIWigABEbIAChV2ACAm8AAgIJQAIBVoACAUKgAgEZwAIBuAACAVQAAgFAAAIBQABSAzQAUgNcAAIDcAACA5gAAgOYAAIDXAACAzQAAgOEAAIDXAACA3AAKgLkAAIDDAACAoFAAFGT4AGBV+ACAaYgAgILoAICCmACAZGgAgF+IAICvUACApcgAgJHwAIBksACAWigAgGlwAIBfSACAUHAAgGnQAIBuWACAZAAAgF8AAIBGAACAhwgAgJYYAIBuIACAXyAAgFooAICCMACAjDAAgHM4AIBumACAfdAAgHNIAIB9yACAWtgAgHM4AIBLWACAQfAAgFDwAIBV8ACAWvgAgFXgAFhfiAAYfWgAfGTQAAiHuABkVYgAgEawAIBQgACAS7AAgEGgAIBpaACAc7gAgF/AAIBfuACAULgAgH3AAIBLyACAS/AAgFqoAICHYACAyPgAgGT4AIBk+ACAabgAgFrQAIA30ACAS7gAgDzIHoBu2ACAX5gAgFD4AIBVcABYSygABDzQADQ8+ACAULgAgGS4AIBk+ACAafgAgG6QAIDIAACAWgAAgFAAAIBQACiAzQAegNcAFIDcAACA5gAAgOYAAIDXAACA0gAAgOEAAIDcAACA4QAAgNcAAIDXAACAm3gACFrYAGhVqACAc4AAgIKYCoCCKB6AULAAgEvAAIC5GACAw1gAgJFQAIBVUACAVQAAgG4AAIBVAACAUAAAgGkwAIBkAACAXwAAgGQAAIBuAACAbgAAgHgAAIBaAACAVQAAgGQAAIBpAACAlgAAgJYAAIBpIACAbjAAgHgAAIBzWACAaVAAgJsAAIBLSACARrgAgFq4AIBfuACAVdAAgFXQAIBkyAAsX9gABG74AERk4ACAS/gAgDf4AIBQ+ACAbsgAgFqoAICvCACAzRgAgHggAIBkOACAX9gAgJHgAIBQ2ACAVfAAgF+wFICMWACAyPgAgHP4AIB9+ACAePgAgGnoAIAy+ACAN4gAgDyQAIBk6ACAUPA8gIf4AIBVYABMUCgABDfQADhG6ACAS+AAgFXAAIBV+ACAePgAgHN4AICgAACAXwAAgEsAAIBQ",NX:"AACAyAAAgMgAAIDNAACAyAAAgMgAAIDSAACA1wAAgNIAAIDSAACA0gAAgNIAAIDSAACA0gAegMgAFIDDAACAyAAUgM0AAIDNAACAzQAegLkAHoC5ABSAzQAUgMgA0ljNAB4svmAUgMO4AICRUACAyAAegM0AFIDIABSAzQAegLkAAIC+ABSAwwAegLkAHoC+AB6AuQAegMgAFIDSAACAyAAAgM0AFIDNAACAzQAAgM0AAIDIAACAyAAAgM0AAIDNAACA0gAegM0ACoDNABSA0gAUgNIAHoDSABSAyAAAgM0AACjDAB5cwwAAgMgACoDNACiAyAAogMMAKIDIACiA0gAygNIAMoDNAB6A0gAegNIAAIDNACiA0gAegM0AKIDDAB6AyAAogNIAKIDIAB6AyAAegMMAKIC+AB6AwwAogMgAMoDIACiAuQAegLkACoC0AACArwAegK8AHoC0AOZ8pQAeCKoAMoC0ADKArwAogLQAMoC5ACiAuQAygK8AKICbAACAzQAAgM0AAIDSAACA0gAAgNcAAIDSAACA0gAAgNIAAIDSAACAzQAAgNIAAIDSAACA0gAUgMgACoDIAACAyAAegM0AAIDNAACAzQAUgLQAHoC0ABSA0gAUgMgAUGjNAAAYtHAegM3gAICbYB6AyAAegNIAHoDIABSAyAAUgMMAAIDDABSAzQAegLkAHoDDAB6AuQAegMgAAIDXABSAzQAAgNIAHoDSAB6A0gAegNIAHoDSABSA0gAegNIAHoDNAACA0gAegNIAFIDXAAqA0gAegNIAFIDNABSAzQAAgMgAAASlAB54rwAAgLkAFIDDACiAvgAogL4AKIDIACiAwwA8gMgAMoDIACiAzQAegM0AAIDIACiA0gAogM0AKIDDACiAyAAegNIAMoDNAB6AyAAegMMAKIC+AB6AzQAogM0AMoDNACiAuQAegLkACoC0ABSArwAogLQAFIC0ALSAqgAoBH0AKICbACiApQAogKoAKIClADKAtAAygLkAMoC5AACAzQAAgNIAAIDSAACA0gAAgNcAAIDXAACA0gAAgNIAAIDSAACAzQAAgNIAAIDSAACAzQAUgM0AFIDIAACAwwAUgM0AAIDNAACAzQAUgLQAHoC0ABSA0gAUgMgAMnjNAAAIwxAegMhAAICqCB6AvgAegM0AHoDIAB6AyAAegMgAAIDIABSAzQAegLkAHoDDAB6AuQAogMMACoDXABSAzQAAgNIAHoDNAB6AzQAegM0AHoDSABSAzQAUgNIAHoDIAACA1wAKgNIAFIDXAAqA0gAUgNIAHoDSABSAyAAAYM0AFCSvADKAyAAUgMgAHoDIAB6AyAAygMgAHoDSACiAwwAogL4AMoC+AB6AwwAAgL4AKIDDACiA1wAogNIAMoDIACiAyAAogNIAMoDNAB6AyAAogMMAKIC5AB6AyAAogMgAMoDIACiAvgAogL4AHoC0ABSAtAAogLQACoC5AJaArwAoBG4AMoCRACiAqgAogK8AKIC5ADKAyAAygMMAMoC5AACAyAAAgNIAAIDSAACA0gAAgNcAAIDXAACA1wAAgNcAAIDSAACA1wAAgNIAAIDXAACA0gAUgNIAFIDIAACAyAAUgNIAAIDSAACAzQAUgLQAFIC5ABSAzQAUgM0AFIDIAAAEqgAegL4AHoCvAB6AyAAegNcAHoDSAB6AyAAegMgAFIDDABSAwwAegLQAHoC+AB6AvgAegMMAFIDXABSA0gAAgNcAFIDNAB6AzQAUgM0AFIDNAB6AzQAUgNIAFIDIAACA0gAUgNIAFIDNABSAyAAAgMgAFIDSABSAzQAebMgAABSvACiAzQAAgNIAHoDXAAqA0gAygNcAMoDcACiA0gAogNIAKIDNACiAzQAAgM0AKIDSACiA0gAAgNcAKIDIACiAwwAogNIAKIDXAB6A0gAogMgAHoDDAB6AzQAegNIAKIDSAAqAwwAogMMAFIC5ABSArwAogK8AHoDDAOaAvgAoBIIAHoCvACiAuQAygLQAMoC5ADKAwwAygLQAMoCRAACAzQAAgNIAAIDNAACA1wAAgNcAAIDXAACA1wAAgNIAAIDXAACA1wAAgNcAAIDSAACA0gAUgNIACoDDAACAwwAUgNIAFIDSAACA0gAUgLkACoC+ABSAzQAUgNIAWoDIAAAEwwAKgL4AHoDNAB6A1wAegNIAHoDSAB6AyAAegM0AHoDIAACAyAAegLkAHoC5AB6AvgAUgL4AHoDXAB6A0gAAgNIAFIDSABSA0gAUgM0AHoDIABSAyAAegNIAHoDNAACAzQAAgNIACoDNABSA1wAUgNwAFIDSAB6AzQAUfMgAAASlACiAzQAKgNIAFIDXAACA0gAygM0AKIDXACiA1wAogM0AKIDDACiAzQAUgNIAKIDSAB6A0gAAgNcAHoDNACiAwwAogNcAKIDXACiA0gAogMgAHoDNAB6AzQAogNIAMoDcAACAzQAogMMAKIC0ABSAyAAAgMgAMoDDAAqAvgAABKUAKIDDAB6AyAAogMMAKIDDADKAvgAygL4AMoC+AACAyAAAgNIAAIDNAACA1wAAgNcAAIDXAACA1wAAgNcAAIDXAACA1wAAgNcAAIDSAACA0gAKgNIACoDDAACAyAAKgNIACoDSAACA0gAUgLkAAIC5ABSAzUAUgNKoAIC5mAAQvggodMMAKIDNAB6A0gAegNIAHoDNABSAyAAegM0AKIDIAACAzQAegLQAKIC+ACiAwwAUgMMAKIDXABSA0gAAgNIAHoDSABSA0gAUgM0AFIDIABSAyAAegM0AHoDNAAqA0gAAgNIAHoDNABSA0gAegM0AFIDSACiAyAAUgM0AAASvAB6AwwAogNIAFIDSAACA0gAygM0AMoDXACiA1wAogM0AKICqACiAyAAegM0AMoDSAB6A0gAAgNcAKIDNACiAwwAogNIAHoDXADKA1wAogMgAHoDNAB6AzQAegNIAKIDXAACA0gAegL4AHoCvAB6AwwAAgM0AHoDDAACAqgAABJsAHoDDACiAwwAegM0AHoDIACiAwwAogMgAKIDDAACA0gAAgNIAAIDSAACA1wAAgNcAAIDXAACA1wAAgNcAAIDXAACA1wAAgNIAAIDSAACAzQAAgNIAAIDIAACAyAAUgNIACoDSAACA0gAUgLkACoCvABSAzVAUgM3wAICbyNwcrygAYL4AHoDNAB6A0gAogNIAHoDIACiAzQAegMgAKIDIAACAzQAUgLQAHoC5ACiAvgAegMMAKIDXADKAzQAAgM0AAIDSAAqAzQAUgM0AFIDIAB6AyAAegNcAHoDNAACA0gAAgNIAFIDXABSAyAAUgLQAHoDSACiA0gAUgM0AAASqAB6AvgAegM0AKIDSAACA0gAogMMAKIDXACiA0gAogNIAKICvACiAyAAogM0AMoDXAB6AzQAAgNIAHoDSAB6AwwAegNcAKIDXACiA1wAogMMAKIDSACiA0gAegNIAMoDcAACA0gAegMgAFIC+AB6AwwAAgMgAFIC+AB6AvgAABK8AHoDIAB6AwwAegM0AHoDIACiAyAAegMgAFIDDAACAzQAAgNIAAIDNAACA1wAAgNcAAIDXAACA1wAAgNcAAIDXAACA1wAAgNIAAIDSAACA0gAAgNIAAIDIAAqAzQAUgM0AAIDSAACA0gAUgLkAFIC0ABSAyDAUgNKoAIClmJYwpRgAUL4AKIDIAB6A0gAogNIAMoDNAB6AzQAegM0AKIDIAACAyAAUgK8AHoDDACiAwwAegL4AKIDSACiAzQAKgNIAAIDSABSAzQAAgNIAFIDNAB6AyAAegNIAHoDNABSA0gAAgNIAHoDSAB6AzQAAgKoAHoDNACiA0gAegMgAABCvABR0uQAogNIAKIDSAACA0gAogM0AMoDSACiA0gAogM0AKIC0ACiAwwAogM0AKIDSAB6A0gAAgNIAKIDSACiAyAAogNIAHoDXACiA1wAogMMAKIDSADKA0gAegNIAKIDXABSA0gAegMgAHoDIAB6AwwAAgM0AFIC+AB6AvgAABKoAHoDDAB6AwwAegM0AHoDIACiAyAAegMgAFIDIAACAzQAAgNIAAIDSAACA0gAAgNIAAIDSAACA1wAAgNcAAIDXAACA1wAAgNcAAIDNAACA1wAAgNIAAIDIAAqAyAAUgNIAAIDSAACA0gAUgLQAFIC0AB6Aw4gUgNLQCoC+UABAkQAAPIwAKIDDAB6AzQAogNIAKIDIACiAyEgegMiAHoDDSACAwwAegLQAHoC5ABSAwwAUgMMAMoDNAACA0gAegNIAAIDSABSAzQAUgM0AHoDNABSAzQAUgNIAHoDNAB6AzQAUgNIAHoDSABSAyAAAgKUAHoDIAB6AyAAegMgAAByvAB5otAAUgNIAKIDXAACA0gAogL4AKIDSAB6A0gAogNIAKIDIACiAyAAegM0AHoDSAB6AzQAAgNIAHoDSACiAyAAogNIAHoDXACiA1wAegMgAKIDNADKA0gAegM0AKIDSAB6A1wAUgM0AKIDIAACAwwAAgMgAAIDIAACAwwA8BLkAFIDDAB6AwwAegMMAHoDNACiAyAAegMgAHoDDAACA0gAAgNIAAIDNAACA1wAAgNIAAIDXAACA1wAAgNcAAIDXAACA1wAAgNcAAIDSAACA0gAAgNIAAIDIAAqAwwAUgNIACoDXAACA0gAUgL4AFICvAB6Aw3gegNK4AIC+UABUvgAALKUAHoDIABSAzQAegM0AKIDIADKAw4AegMP4AIClgAqAvgAegLkAHoC0AB6AvgAUgL4AKIDNUACAzYgAgMhQAIDNAB6AzQAegMgAHoDNABSAyAAUgNIAKIDNABSAzQAAgNIAFIDSABSAzQAAgMgAFIDDAB6AyAAegMMAACy5AB5UpQAegNIAHoDSAACA0gAogM0AMoDSACiA0gAogNIAKIDNACiAwwAogMgAAIDSAB6AzQAAgNIAFIDIACiAyAAogM0AKIDXADKA3AAegL4AKIDDADKAzQAogMgAKIDSACiA1wAAgM0AHoDIAACAwwAAgM0AAIDDABSAvgDcCKoAFHi5ACiAwwAegM0AKIDNACiAyAAUgMMAHoDDAACAzQAAgMgAAIDDAACA0gAAgNIAAIDSAACA1wAAgNcAAIDXAACA1wAAgNcAAIDSAACA0gAAgNIACoDIAAqAyAAAgM0ACoDSAACA0gAegMgAFIC0ABSAuZgKgMj4HoDIUABowwAAGJYAHoDIAB6AyAAAgM0AKIDIQB6AyOAegMP4AIClwACAr1gegLQAHoC5AB6AtAAegL4AMoDIgAqAyPgAgJaAAIDNABSAzQAegMgAFIDIABSAyAAegM0AHoDIAB6AzQAAgM0AHoDSAACAyAAAgMgAFIC5ABSAyAAegMMAADy0ABREqgAogM0AHoDSABSA0gAogM0AgoDSADKA0gAegNIAKIDNAB6AwwA8gMMAAIDSACiAzQAKgNIAAIDSACiAzQAogM0AKIDXACiA1wAKgL4AMoDDACiAzQAegMgAMoDNACiA0gAAgM0AKIDIAACAvgAAgMgAAIC+AB6AvgAAGL4AHmy+AB6AwwAegM0AHoDNACiAyAAegMMAHoDIAACAzQAAgL4AAICqAACA0gAAgM0AAIDSAACA1wgAgNdAAIDXGACA1wAAgNcAAIDSAACA0gAAgNIAFIDIAAqAyAAAgMgAFIDSAACA0gAKgMgAFIC5AB6AuVgAgMOAAIDIKAB4yAAACLQAAIDIACiAyEAAgMMoKIDNWACAw9gegMPYAIC5+ACAkXAAgL44KIC0cB6ArzAegLQAHoC0aB6A0vgAgIKQAIC0IBSAvgAegMgAFIDIAB6AyAAegM0AFIDNAB6AzQAAgM0AHoDNAACAzQAUgM0AFIC+ABSAwwAegLkAHky+AB40mwAegM0AHoDNACiAzQAogNIAKIDSADyA0gAegNIAMoDIACiAtAAygMgAAIDIAB6A0gAegNIAAIDSADKA0gAogM0AKIDXACiA1wAUgMMAMoDNAB6AzQAegM0AKIDNACiA1wAAgNIAKIDIABSAvgAUgMMAAIC5ACiAvgAAJLkAKFy5AB6AvgAogMgAKIDNACiAyAAogL4AKIDDAACAyAAAgMMAAICqAACA0gAAgMgAAIDNAACA12AAgNLgAIDSeACA0gAAgNIAAIDSAACA0gAAgMgAFIDIAAqAwwAAgMMAFIDSAACA0gAAgM0AHoC5AB6AuQAAgLQAAIDDADKAvgAABKoAAIDIUCiAw+AAgK+QHoC0qACAr/gAgKXgCoCl+ACApYAAgL6IHoCv+ACAlngogLkACoC0SB6A0ugAgKDIAICloBSArwAUgMgAFIDIAB6AyAAUgM0ACoDNACiAyAAKgMgAHoDNAAqAyAAKgMgAFIC+AB6AwwAegLkAHly+ABQkpQAegM0AHoDNACiA0gAygNIAMoDNAEaAzQAogNIAHoDIAB6AvgAogNIAAIDIAB6A0gAegNIAAIDSACiA0gAogMgAKIDXACiA1wAegMMAKIDNAB6AzQAogMgAHoDNACiA1wAAgNIAHoDIABSAwwAUgMgAAIC+ACiAvgAANL4AKEy5AB6AvgAegMgAKIDNACiAyAAogL4AKIDDAACAvgAAgMMAAIDDAACA1wAAgM0AAIDNAACA0kAAgNKIAICCUACAzQAAgNIAAIDSAACA0gAAgNIACoDNABSAwwAAgMgAFIDSAACAzTAAgMh4FIC0aB6AuWgAgKUoAIC+GAqAyAAABL4AAIC+SCiAvvAAgIegAICb0DKAtPgAgILYeICM8ACAjJgAgL5wCoC0+ACAh4gogKUAHoC0OCiA0sAAgLnwAIB9uACAghgAgMgACoDIAAqAyAAegM0AAIDNABSAyAAAgM0AAIDNAB6AzQAKgMgAAIC+AB6AwwAogLkAHnDDAAAUmwAegMgAHoDNAB6A0gAygM0AKIDNACiAzQAogNIAKIDIACiAuQAogM0AHoDIACiAyAAegMgAAIDNACiAzQAogM0AKIDSACiA1wAegMMAKIDIAB6AzQAogMgAKIDNACiA1wAAgM0AKIDSABSAvgAKgMMAAIDIACiAvgAAQLQAHkC5AB6AvgAegMgAKIDIACiAwwAogL4AHoDDAACAvgAAgL4AAIC0AACAzQAAgNIAAIDNAACA0gAAgM0AAICgAACAyAAAgM0AAIDSAACA0gAAgNIAFIDIABSAvgAAgMMAFIDNABSAzVgAgMj4AICWsB6AoPgAgLlwMoC5uHiAvoAADL4AAHS5MCiAvpgAgK94AICWqFCAquAAgKW4AIB98ACAc7gAgL5gAIC5+ACAkaAogJsAHoC+IACAzcgAgMPQAICHwACAeCgAgMgACoDDABSAyAAegMgAAIDNABSAvgAUgM0AFIDNABSAyAgegL4AAIC5ABSAvgAegLkAHoDIAAAErwAogMgAHoDDAB6AzQAogNIAKIC+ADKAzQAogNIAKIDNAB6AtAAygMgAKIDNACiAyAAUgM0AAIDSACiA0gAogMgAKIDNACiAzQAegL4AKIDIAB6AzQAogMMAKIDNAB6A1wAAgM0AKIDIABSAyAAUgMMAAIDNACiAwwAAUKoAHjS5AB6AwwAegMgAKIDIACiAwwAogL4AHoC+AACAvgAAgLkAAIC0AACAvgAAgM0AAIDNAACA0gAAgNIAAIClAACAuQAAgM0AAIDSAACA0gAAgM0AAIDNABSAvgAAgMMAFIDNAB6A0lAAgM3wAICbwB6AqvAAgLSAFIC5+B6AvpgAHL6AAGSqSCiAvgAUgLRQZIB9oACAlvAAgKX4AICC+ACAbsgAgK9IFIC56B6AkbgegJEQHoC0CBSAzagAgMP4AICH8ACAeFgAgMMAFIDIAB50yAAebM0AAGTNAB5YvlAUUL54FEi+aAo8vqgUNKpgACilABQcqgAoFK8AHgivAAAEoAAegMMAHoC+AB6AzQAogM0AKIC5ADKAyAAogM0AKIDSAB6AtAAogMgAFIDNACiAzQAegM0AAIDSAB6A0gAegMMAFIC+AB6AwwAegL4AHoC+AB6AvgAogMMAKIDDAB6AwwAAgL4AHoDIAB6AwwAKgMMAAIDIAB6AvgAKXLQAHiS0AB6AwwAegMgAHoDIAB6AwwAogL4AHoC+AACAyAAAgMMAAIDDAACAwwAAgM0AAIDDAACA0gAAgNIAAIC+AACAvgAAgM0AAIDNAACAzQAAgM0AAIDIAAqAvgAUgLkAFIDDABSAzUAAgMjoCoCl0B6Am+gUgLmIHoCv+ACAw6AAMLn4AFRfeCiAmwAefLloAHCM+B5om6BQXKrgAFSg0ABMlrgAQKooKDiqYAAsgkgUJJsAKBigAAAQr5AABL7AAASlgEYEqjAABK8AAASqAAAIrwAAFLkAFBy5AAAotJAeNJb4CjxzeABIm8gAUH1wRlxkAABoqgAAcKoAFHjDAB4ErwAogMgAHoC+ACiAzQAegM0AKIC0ACiAzQAygM0AKIDNAB6AtAAogL4AKIDNACiAzQAogM0AAIDSAB6AzQAegMgAAIC+AB6AyAAegMgAAIDIAACA0gAAgNIAAIDSAACAzQAAgNIAAIDXAACArwAUgLkAAIC+AACAuQAAbLkAHhi0AB6AyAAKgMgAHoDIAB6AzQAogMMAHoC5AACAyAAAgMMAAIC+AACAyAAAgMgAAIDDAACAzQAAgM0AAIC5AACAtAAAgM0AAIDNAACAzQAAgM0AAIDIABSAwwAUgL4QFIC+ABSAw2AAgLlgAIClUAqAoJgogKq4KICl+ACApagUSKDQAARkcAAElgAACJsoABCHcAAYh1BQJJs4WiyvKHg4qhgyQKoAMkygAG5YoAAeYKAAFGy+ABR0uRAefMOAFICg6AqAgpgAgLkAAIDDAACAwwAAgMgAKIDNCACAyKgogIzgAIBfiHiAlihGgIcAPIBzAB6ArwAegL4AHoDDAB4UtAAebMMAHoDDACiAzQAegM0AKIC+ACiAyAAogM0AKIDNAB6AtAAegMMAMoDNAB6AzQAegMMAAIDNAB6AzQAogMMAAIC+AB6AzQAegM0AAIDNAACA0gAAgNIAAIDSAACAzQAAgNIAAIDXAACAwwAUgMgAAIDNAACAzQAKeM0AAAi0ABSAwwAegMgAFIDDAB6AyAAogMMAKIC+IACAwwAAgLkAAIC5AACAvgAAgLQAAIC0AACArwAAgK8AAIClgACAoKAAgKCAAICqAACAqgAAgKAACoCvAACAtEAKgK+4AICMcACAqtgAgHOYAIBpAACAtAgAgMioAICb4AqAvkgUgL4wKIC0CB6AqgAegLkAKIC5AB6AvgAegMgAKIDIABSAuQAegMMAFIDDAKCAvgAegKoAHoDIAB6AwxAUgMOwAICM8ACAgrAAgKoQAIDIAACAyAAAgMMAHoDIAACAyKgUgKr4AIBzqGSApQgAgJYAAIBuAACAuQAegMMAFIDIACgoyAAeWK8AHoC5ACiAwwAygM0AKIDIACiAzQAogMgAKIDNAB6AtAAegLkAMoDSAB6AyAAegM0AHoCqAB6AjAAegL4AAIC0AB6AwwAegM0AFIDIAACAzQAAgM0AAIDNAACAyAAAgNIAAIDcAACAyAAUgMgAAIDNAACAyAAKgNIAAAS5AB6AzQAUgMMAHoDDACiAyAAogMgAFIC5uAqAmzCWgMMACoDDABSAwwAegL4AMoDDABSAyAAUgM0IFIDIsACAtPgAgIKwFIC0CBSAwwAUgNIAFIDIAACAw1AUgMjwFICq8B6AuYgUgJFoAIB9AACArwgAgMOgMoCRyACAyEAUgMgAHoC5AB6AtAAegL4AHoC0AB6AuQAogMgAMoDIAB6AvgAogL4AHoDDAB6AwwAegLkAHoDIAB6AwwAegMM4AICC2ACAc8gAgKUoAIDIAACAyAAAgMgAAIDIAACAyJAegLn4AIC0sOaAoAiMgL4AAICRAACAtAAogLkAAIDDACg8wwAeRJYAHoCCACiAlgAogL4AHoC0OCiAvmAogMMQHoDDAB6ArwAogLQAMoC+ACiAwwAegL4AHoCvABSAmwAAgLkAAICqABSAvgAegMgAHoDIAACA0gAAgM0AAIDNAACAyAAAgMgAAIDXAACA0gAAgMgAAIDNAACAzQAAgM0AAAS0ABSAyAAUgMMAHoDIACiAyAAegMgAHoDD6AqAh0AegNIAFIDSABSAzQAUgM0AFIDIAB6AyAAUgMgAFIDImACAvvgAgIfAHoCvIBSAyAAUgM0AFIDIAAqAw0gKgMjwKICq4BSAqrgUgJYYAIB4ADyAuQAAgMMYAICCKCiAwwAUgMgAHoC5AB6ArwAogLkAKICvAB6AuQAogMgAKIDIABSAwwAogLkAHoC+AB6AwwAegLkAHoC+ACiAwwAegMMYAICHsEaAgrAAgJsoAIDDAACAyAAAgMgAAIDDAACAyIgegLnwAICqSKqApQAAgMgAMoDDAGSAvgAogMMAHoDIAChQyAAoNKUAKICCACiAkQAogL4AHoC+iDKAyPAAgKpIKIC+ADKAwwAygMMAKIDDABSAyAAAgL4AAIC+AACAqgAAgIcAAICWAACAuQAegMgAHoDDAACAyAAAgM0AAIDNAACAwwAAgMgAAIC+AACA0gAAgMgAAIDNAACAyAAAgM0AAAS0ABSAwwAUgMMAHoDIAB6AzQAegMgAFIDD+ACAfVAegNIAKIDNAB6A0gAUgMgAFIDIAB6AyAAUgM0AHoDNiACAvvgAgIzAHoC0GBSAwwAUgM0AFIDIABSAw0AAgMPgKIC50CiAoMgUgIyYAIBuMCiAuQAUgLkAAICHACiAwwAKgMMAFIC+ABSAtAAegLkAHoCqAB6AtAAogMgAKIDNACiAwwAegK8AKIC+AB6AwwAegL4AHoCvAB6AwyAegL54AICCaB6AkRgAgIwAKIDDAACAyAAAgMMAAIDIAAqAyGgUgLnQAIClWIKAhwAAgMMAAIDDAACAvgAogL4AKIDDAB5kwwAeHKAAHoCMACiAggAogLkAHoC+eCiAzbgAgJFAHoC0ACiAzQAygMgAKIDNABSAyAAAgL4AAIC+AACAyAAAgLQAAICvAB6AuQAegM0AHoDIAACAzQAAgMgAAIDNAACAwwAAgMgAAICMAACAzQAAgMgAAIDIAACAzQAAgM0AABCvAB50uQAegL4AFIDIAB6AyAAegMMAHoC++ACAc2AUgNIAHoDNAB6AzQAUgM0AFIDIAB6AyAAUgM0AFIDNeACAw/gAgJvQFIC0KBSAvgAUgNIAFIDIABSAwyAAgMPAMoC5yDKAltAUgJvwAIBaUIyAuQBagMMAAICWACiAvgAUgMMAHoDDAB6AtAAegLkAKICqAB6AtAAogMMAKIDIACiAwwAogKoAHoC+AB6AwwAegL4AHoClAB6Aw1AegL7wCoCRqCiAgggAgJYAHoDDAACAyAAAgMMAAIDDAB6AyAAAgLkwKIC0AACAeAAAgKoAAIC+AACAvgAAgL4AKIDDACh4vgAACKAAKICbAB6AfQAogLQAAIC+ADKAyBgUgKAAKIDDACiAyAAogMMAKIDIAB6AyAAKgL4AAIC5ABSAvgAAgL4A0oC+ACiAwwAegMgAHoDDAACAyAAAgM0AAIDNAACAyAAAgMgAAICvAACA0gAAgMMAFIDIAACAyAAAgM0AChylAB5ouQAegL4AFIDDAB6AyAAegLkACoCv4ACAh2gUgM0AHoDSAB6AzQAegM0ACoC+AB6AyAAUgM0AHoDNMBSAw2gUgLlQCoCqAB6AuQAUgM0AFIDDABSAvgAAgLlwMoC+0DKAguAegIz4AIBpYGSAtAAAgKoAAICbAB6AwwAegMgAHoDDAB6AuQAegLQIMoCqCB6ArzAogMMAKIDIACiAwwAegKoAKIDDEB6AvjgogL5AHoDNACiAwzgegL7QMoCqsCiAqigAgLlQHoDDUACAwwAAgL4AAIDDAB6AwwAAgK8AFICgACiAtAAegLkAKIDDAACAvgAAgK8AHoC+ABSAuQAABJsAFICqACiAfQAygK8ACoC5ACiAyABGgMgAKIDDACiAyAAogMgAKIDIAB6AwwAegMMAAICqAACAlgAygIwACoCHACiAtAAegMMAHoDDAACAyAAAgMgAAIDNAACAyAAAgMMAAIC+AACAzQAAgM0ACoDIAACAyAAAgM0AFCyqABRcrwAegK8AAIClAB6AqgAAgK8AAIDDmACAoFgUgM0AFIDNAB6AzQAegM0AFIDDAB6AwwAUgMgAHoDIAB6AwwAUgL4AHoCvABSAuQAUgM0AAIDIABSAuQAAgLkgMoC5yCiAbvAKgJH4AIBkcHiAqgAogL4ACoC+AB6AwwAegMMAHoC5OBSAvqAegK+wKICqkB6AqtAogMOgHoDDSCiAvgAAgKAAKIC0cB6AueAogJbYHoB4cFqAuZi0gKXwZIClqFCAjJCggK/wAIBuwACAhyAegLkAHoCRAACAmwAKgJEAHoCRACiAvgAegL4AFIDIAB6AvgAAgNIAHoDIAB6AvgAABKoAFIC+AB6AhwAogK8AFIC+AB6AuQBagMgAMoC+ACiAzQAogMgAKIDIABSAyAAegMMAAIC0AACAkQAUgGkAAIBzAB6AoAAegL4AHoDDAACAmwAAgMMAAIDIAACAwwAAgL4AAIC+AACArwAAgMMAFFjDAAAotAAABKoAKBSlAB5grwAegMMAHoC5ACiAuQAUgLkAAIDDAAqAyAAUgM0AFIDNAB6AzQAegM0ACoDDABSAwwAUgMgAHoDIAB6AwwAKgMMACoCvABSAuQAKgL4AAIDIABSAvgAAgLkQHoC+sBSAbvgAgIL4AIBzgACApQAAgL4AMoDDAB6AwwAUgMMACoC5UB6AvvAKgKD4AICH+ACAkegAgKr4AIC5cCiAuQAKgKAAFIC0YB6AtMAAgJGwAICRoACApfAKgJHwCoCbsACAc4AegKX4AIBu0ACAeDAKgLkAHoCbABSAhwAUgKUAAICMACiAwwAegL4AFIDDAB6AwwAKgNIAHoDIAB6AwwAeFKoAHnC+ACiAjAAogLkAHoC5AB6AuQBGgMgAAIC5AB6AyAAygMgAKIDIABSAwwAegL4AAICvGACAqhgAgJEQAICWAAqApQAegL5QKIDDcACAh1gAgL4AAIDIAACAyAAAdL4AAESbAAAYmwAABL4AACSvAFBQtAAAgL4AFIC0AB6AtAAegL4AHoC5ACiAuQAUgLkAAIDDAACAzQAUgM0AHoDNAB6AzQAegM0AFIDIAB6AvgAegMgAHoDIAB6AyAAAgMMAFICvAAqArwAUgMMACoC5AAqArwAAgLQAHoC5oACAgvgAgIxwAICMwACAjEgAgK8AFIC0AB6AuQAUgLkACoC+OB6AueAegKD4AIBz+ACAlvgAgIL4AICvgB6AuQAKgKUYFICvIBSApSAAgKoQFICgiACApfgAgIewFICgmB6Ah2gKgKr4AIBu6ACAbkgAgLQAFIClAB6AcwAegKoAAICHACiApQAegLQAFIC+CBSAvhgKgMgYHoDIIB6AuSgeJK84Hly0QB6AjEgegKVoKICvWDKAvgBGgMMACoC+AB6AwwAogMMAHoDDABSAvmgegL6oFICluBSApbgAgH2oFICCGACAkQgUgL6oFIDD+ACAS6gAgLkwAFC5AAAIoAAeCKoAljSvAB5kwwAygM0AHoC+AACAzQAAgMMAHoCqAACAtAAAgM0AHoC+ACiAuQAUgLQAAIDDABSAzQAUgM0AHoDNACiAzQAegM0AFIDIAB6AvgAegMgAFIDIAB6AyAAAgMMAFICvABSArwAKgLkACoCvAAqAtAAAgLQAHoC0SFqAeGAAgH1YAICboCiAfTgAgLQAKICvMCiAtDgegLQACoC0KB6AtMgygKXwAIB44ACAltgAgJv4AICveB6AtIAUgKXAFICgyBSAlsAKgKBAAICWYACAh+gAgHPwCoB4+BSAblgAgH3wAIBp+ACAaWAAgKpgFIClcBSAaXgegKqAAICHSCiAh4gegKWAboC5qB6AubgogL6wKIC5yBSAr9AUQJHgHjyb6B6Ac6gegJv4FIB4qBSArzgogL5AAICqGBSAw1gogMNoHoDDaB6AvoAUgLn4AICg8ACAh/AAgFWoCoBkGACAeAAegMOIFIC+yACAX9AAgJa4ABCHIAB0vgAAgMgAAIDDACiAyAAegM0AFIC+AACAzQAAgMMAHoCvAACArwAAgMMAKIC+ACiAtAAUgLQAAIC+ABSAwwAUgM0AFIDNAB6AzQAegM0AFIDIAB6AwwAUgMMAHoDIAB6AyAgAgMMACoC0AAqArwAAgKoAAICvAACArwAAgLQgHoCvgKCAeLgUgHOoAICMsGSAVVgAgJE4RoCguCiAfcg8gG4wCoCgMBSApVgogK9YAICb4ACAoPAAgJvgAICgkCiAqogUgKX4AIBk8ACAZNgKgGSYAICH+ACAWvgAgFD4AIBf+ACAWtAAgFXIAIBpsCiAZPAAgG74AIBk2DyAbvgAgGn4AIBugAqAWvAAgGnIvoBQ+ACAUPAAgEvIKICR+ACAc/gKaFr4FBRa8BSAX5AogJvwFIBkuCiAh8gygJbgAIBugCiAvvAegLTwCoBa4ACAfXAUgL74AIBz4ACAZFAAgF8QeICgAFqAmzgAgKWQvoCv4ACAZOAAgFrAABhpKABszQAAgNIAFIDDAB6AwwAegM0AFIC5AACAyAAAgMMAHoC+AACAtAAAgMgAKIC+ACiAuQAKgLkAAIDIABSAwwAUgM0AHoDNABSAyAAegMgAFIDIABSAvgAegMMAFIDNYB6Aw7AAgKpwFICvABSAqgAAgKoAAIC0CACAqlgAgKBoFICg6AB0bvgAdFrgCoBu8ACAVaBkgIyoAIBz6ACAZPgAgFp4ZICH0ACAguAAgF/YAIBf8ACAZPgAgEbYAIBG+ACAWvgAgFCgAIBG2ACAbphugFr4AIBp8ACAZMgKgFrAAIBpyACAX/AAgHPoAIBk4ACAVdgAgFrgAIBVwDyAVcgAgFX4AIBk+ACAX/gAgFrYAIBVwACAS7AAgEugCoCb+ACAjPgAfFD4AAhQ4ACAX3gegKXAHoCCoB6Ar9AygJv4AIBViBSAr6AKgKWQFIB9aBSAX+gAgF/wAIBk8EaAVVB4gK8AqoC0CLSAm6gKgLn4goCggACAafgAgFXgACBagABguXgAgMMAFIDDAB6AyAAegM0ACoC0AACAvgAAgL4AFIDDAACAtAAAgM0AKIDDAB6ArwAUgLQAAIDDABSAwwAUgM0AFIDNAB6AyAAUgM0AFIDIABSAuQAUgL4AFIDNaB6AzfgAgJaQHoCvAAqApQAAgKqIRoCgqKCAeOAeBGn4AIBa+ABIX/gAPFX4yIBa+IyAUPgAgGT4AIBf4ACAaeAAgG74AIBVuB6AWvAAgGTgAIBa4ACAS+AAgFXYAIBL+ACAVegAgEvoAIBQ8ACAX7iMgF/wAIBa+AqAX+gAgFX4AIBV+ACAVfgAgFX4AIBp+ACAX7gAgHiwCoBpeCiAc8gAgGS4AICHmACAc+AAgGmgWoBuyACAWpgKgF+4AIC08ACAafgAgGSwAARQ+ACAWrgegKAwHoClSB6Ar7gKgKD4AIBViB6AqrgegJuoAIBVcG6AePAAgF/wAIBu8CiAVVC0gLkA3IC5AHiAr4AAgL6gMoCl+ACAZPgAgGnoAChf+ABYfcgAgKAgCoC+AB6AwwAegMgAFIC0AACAuQAAgL4AFIDDAB6AvgAogM0AKIDDACiArwAUgLQAAIDIABSAyAAegMgAHoDNAB6A0gAegM0ACoDIAB6AuQAegMMAFIDDYBSAzfgAgKCgHoCvABSAmwgAgKqoHoCg8ACAbtAUBFX4AIBQ8ABQRvgANEboAIBQ6ACARvgAgEv4AIBpyB6AWvAUgFr4AIBQ8ACAS/AAgEvwAIBQ+ACAS/gAgEbgAIBL+DyAUPAUgFrwAIBG+ACAS7gAgG6oAIBawDyAc9gAgF/4AICH2ACAeHgKgGR4AICCwACAaagUgFW4PIBVuB6AZMBagFWwPIBayACAVfAAgFXYAIBfODKAeBAegIKggoBf8ACAVXAegIe4AARV4ACAVXAAgJuYCoBzyKCAc4gUgKCYUIBpyCiAfdgogF/gAIBp4AqAffAAgF/4AIBp+ACAWliggLQAyIDDAIKAvgDIgLlgWoC5+ACAbuAAgGngHjRf8ABMX9AAgH0oFIDDABSAwwAUgM0AFICvAACAuQAAgL4AFIC+AACAtAAUgMMAKIDDACiAtAAegLkAAIDDABSAyAAegMgAHoDIACiA0gAegM0AHoDNAB6AtAAegL4AHoDIUB6AzfAAgKqoHoCgCBSAoAAAgK+YAICl8ACAeMA8BF/4AIBk+ABcS/gAKFDoAIBG0ACAVegAgFDwAIBfoHiAVdAAgFXIHoBVsG6AS9gKgFDwFIBL+ACAUPBGgEv4PIBB+FqAS+gUgEb4AIBLwGSAaZCWgKD4MoBu+DKAWvgAgFroAIBa+ACAS9AKgFrgboCl+ACAjPgAgEb4AIBQ6CiAVfgAgFXoAIBL+ACAZPgAgFDwHoCHoIKAoJhugKWggoBuYDyAghAygJaQRgRpoFCAeMAAgHi4AIBk0KqAeNAogJHQgoBz8KCAZMgogFrIAIBk8ACAc/gAgFDgCoBp+FCAX3iCgKBQloDDALSAvmg8gL6IoIC+yAqAjPAAgGn4ADxp+ABEUOAAgHM4FIC+ABSAwwAUgM0AFICvAACAtAAAgLkAHoC+AAqAtAAAgK8AHoC5ACiAvgAegMMAMoDIAB6AzQAegMgAFIDNAB6AzQAegM0AHoDNABSAuQAegMMAHoDDQB6AzeAAgLS4HoCgGB6AlgAKgK+YAICq+ACAbsAABFrgAIBG0ABoafAAHEv4AIBQ+ACAS8AAgF/IAIBaoAqAkdgAgIKYKIBpkBSAZNgAgFX4AIBk+ACAZPgAgEvwAIBV+ACAS9AUgEvYAIBQ4BSAVegAgF/4AIBa8ACAUJAAgFCAAIBQeACAUNgygEvQKIBu8ACAh/gAgEb4AIBG8DyAZPhQgHj4AIBQ8ACAUOgAgFDQPICM+ACAh/gAgILgFIBaQACAkRiggGm4HgSCuACAc/gAgEboAIBL+ACAc/gAgGS4AIBp6ACAUKgKgFDwWoBL+AqAX/gAgEHQAIBz+ACAX/gAgFXAAICHMLSAoKBugF/4AIBp+ACAWvgAgHj4AEhz+AA4WvAAgGlICoC+AB6AvgAegM0AHoC0AACArwAAgL4AHoC+ABSAtAAAgHgAAIB4ACiAzQAogMMAMoDIABSAwwAegLkAHoDDAB6AyAAegMMAHoDDABSAvgAegLkAHoDDWCiAzfgAgK+YFICbCBSApQAUgLSIAICq+ACAeMgyCGT4AHxL+ABwVegAFEv4AIBL+ACAVXhugGT4AIBu+ACAafgAgHP4AIBL+ACAS9gAgFX4AIBp4ACAbvgAgEv4FIBz+ACAVYgogF/wAIBG0ACAZPAKgFqYAIBVgACAVUgAgFpQAIBVUACAVdAygEbwAIBk2ACAUOgAgEHgAIBB0ACAWtgogEvoAIBG6ACAVfgAgEvgHoBusACAc/gAgHjwAIBaSACAhxAAgIK4AAR9+AB8VfgAgFrwAIBQ8ACAUOgAgFD4AIBQ6ACAZNA8gGTwZIBV+ACAafgAgEbwAIBa6G6AVegAgEbIeIBVuFqAX+gAgFD4AIBG+ACAUPgAgFr4AFBf+AA0ZPAAgFpQAIClAB6AtAAegJEQHoCWKFqAviAAgMMAHoDDAB6AuQAAgKAAAICgACiAzQAogMgAMoDIAACAuQAAgL4AMoC5AB6AvgAKgLkAFIC+ABSAuQAegK8AHoC+MCiAw9AUgLTACoCbGAqAoAAegLSACoC0+ACAgtAyEGngAHBQyAB8X+AABFr4AIBQ+ACAVfgAgEboAIBa4ACAUPAAgEb4AIBQ+ACAUNgAgEawUIB48AqAjPgAgEuYFIBp+ACAWvgAgFXgAIBLmAqAbpgAgGTgAIBG6ACAVfAAgFX4CoBk+ACAVcBkgEv4AIBV+ACAUPAUgEv4AIBV6AqAUPgAgEHgAIBG0CiAX7AAgFr4AIBfcB6AbvBGgH3wWoBf0PCAjIjwgH2oUBBp6AB0VfAAgFW4AIBQ6ACAUPgAgEv4AIBL+ACAS/gAgFX4AIBQ6ACAZNgAgFXwAIBf8ACAc/gAgEb4AIBfyDJ0ZPgAaGTgAFxQ8ABMVfgAQFXgHjRa4AAoX+gAHGlAFICgAAqArwAAgHigFIB4yFCAtLAAgMMYHoC5AB6ArwAogLQAMoC0ACiAyAAogMMAMoDIABSAwwAAgL4AHoDIABSAyAAUgMgAFIDNAB6AyAAogL4AZIDDCCiAuXgAgL5wWoC5ABSAtAAKgKBoAIC50GSAkcgAGF/4AGxQwAqAadgABFXAAIBa+ACAX+AKgG74AIBL8ACAZPgAgFX4AIBQsACAWvAAgEZQUIB9UFCAh5BugJHYAICq8ACAZPgAgFD4AIBG8ACAUNg8gF/4AIBQ+ACAS/gAgEH4AIBQ8ACAS7gAgFD4AIBB6ACAS9gAgFrIAIBVyACAVeAKgFDoAIBQuACAPMgAgEHoCoBVcHiAffgAgF/ItHhfqDJweHAebG6YABha+B5cbqgAVGRwCkxV6ABIVdgoPFDoADhL8AAsUKgyKGTwUBxayFAYX7AKEFXIAARkuAAEZIAABFWoCgRVaDwQWrCCGFDQKChQ0AA0S+gAQFrwAExu4DIcZPgKaG5YHoC5ABSAuQgKgH2oCoBp+ACAqsgAgMMgHoCvAMiAtAAAgLkAAIC+ACiAzQAogMgAMoDIABSAwwAAgMMAHoDIABSAwwAegMMAHoDNAB6AyAAogL4AHoC+AB6AuQAAgL4AFIC5ABSAuQAAgK9oAIC58ACAjOAAJF/4AGBV+ACAZNAKBEv4AIBpgDyAgoBagJv4AIBL8ACAS/gAgFD4AIBa+AqAX7AAgFBgAIBaaACAacBkgIL4AIB96BSAWvgAgEbQAIBL2ACAS+gygFDwAIBV8ACAS+gAgEboAIBG4ACAVbBagFC4AIBV+CiAX+gegFqwFIBawACAePgAgHPwAIBkcACAWuAAgFCwHjRVoAoEaYAKBF9wMghVuAAUabAAGFqYABxpyAAoX6AKLHPIADhp4AA8VegeRFD4AExL6ApUPNgAXEb4AGBVwGRsX9gecFCoAIBV8ACAWrhugHjIFIBz8ACAafgAgFD4AIBL0AqAS8AKgGT4AHBp4AAUX/AAgFVoHoC0ABSAtAAUgIJQAIBkYB6AlkgAgL4AHoC0ACiAtAAegLkAHoC0ACiAyAAegMgAKIDIABSAvgAAgMgAFIDIAB6AyAAUgMMAFIDNAB6AwwAegL4AHoC+AB6AuQAAgL4AFIC5ABSAuQAAgLR4AICv+ACAaeAAKFD4AFhV+ACAUPAABEv4AIBQ4KCAS/iCgEvgAIBL4ACAS+AAgF/wAIBQ+ACAULAegH2oAICCwFCAWqgUgHPIAIBVyB6AgvgAgGTgAIBa4ACAfXgAgIewRoBzqCiAUJAAgEGYPIBLoACAVZgAgFDwAIBa0ACAZNAUgH3wAIBz4ACAgvAAgFDgAIBu+ACAVfgANFqoFCRk4ACAWqgygF9oboBf+ACAVdgAgG7wACx42ABYS6gKgIzQAIB48ACAUOgAgFX4AIBGwACAS7AygEZ4AICHuFCAh5gAgG7gAIBG8ACAX4iCgJGoAIBp8ACAX4iqgJH4AICC4CiAUPgAgGT4AHxz2AAIX/gAgFp4FICqAACAvgAegIcACoBLABSAhwAAgL4ACoC0ABSArwAKgLQAFIDDABSAyAAUgMgAHoDIABSAwwAKgM0AAIDNACiAwwAUgMMAHoDIAB6AyAAegL4AHoC5AB6AtAAKgL4ACoC5ABSAuQAAgLRoAICq4ACAjOgANF94glCHwFCAr+AABFrQHoBG0ACAWtgAgFXAAIBa+ACAUNAygFr4AIBL+ACAQZgogHigUIBuyACAVbgygF/ARoBa4ACAZPAAgEuoFIBz+ACAZPgAgFXgAIBL+ACAUOAogGT4AIBf+ACAZMgAgF/gAIBa4ACAULAygIegRoCg8ACAh/gAgFqYHoCW6AAkWtA8JFXwAIBL+ACAUPAAgFX4AIBQ8ACARvgAgG74ADhL+ABMS/gAgF/QAIBk+ACAVfgAgFX4AIBQ6ACAaeA8gGlYWoCl+ACAZOgAgFqwAIBVoACAfcBGgJHAAIBQyB6AWriCgIL4AICR4ACAS/gAgEv4AIBa0DIEWvgAgFWAHoClAAqAvgAUgJEAAIBpABSAfQAAgLkACoDDABSAwwAUgKoAHoC+ABSAyAAUgMgAHoDDABSAvgAUgM0AAIDNACiAvgAegL4AHoDIAB6AwwAUgL4AHoC0ABSAtAAUgL4ACoDDABSAuQAKgLRIAIC+0BSApeAAPFroUEhz8ACAlvgAEFr4AHRV4B6AjNgegIyIAIBz+ACARvgAgEHoAIBL6ACAQfgAgG74AIBu8ACAX8gegG74AIBu8ACAS/AAgFWQHoB98AqAaegAgF/YZIBB0BSAWqBGgHP4AIBfsACAX+AAgFX4AIBV6ACARtA8gIzgFICgwAqAbvgAcEvAUAyHkFA4brgKgHj4AIBV+ACAVegAgF/oAIBB0AqARuAAgEvwAEBQqG5AX/gAgG7QAIB9+ACAZPgAgFWoPIBzyIyAoLAAgIx4CoCWmACAZIAAgEuQAIBQ8ACAX/gAgFrIAIBB+ACAUMiMgG74AICW6ACARuAAgEvwAIBLyBQEX/gAgFCICoCgAAqAvgAAgJEAAIBfAAqAfQAKgLkAAIDDAB6AwwAUgKoAFIDIABSAyAAUgMgAHoDIABSAvgAegMgAAIDNAB6AuQAegL4AKIDDACiAyAAegL4AKICqUAqAtGgKgLl4FICleACApRAegLRAAICq4FqApfAAREb4ADxL+ACAS/gAGEb4AGhL8ACAVdAAgF/4AIBa0DyAffgAgFrwHoBf6ACARtAegH3oAIBf+ACAS9gegIL4AIBk2ACAc8gKgH2gRoB4yDKAeOAAgHjYAIA84ACAS9gAgG7gAIBLsACAVegAgHPoFIBL8ACAS6gKgILwAIB4+DJYZOgABFDgPFBQSACAaXhagJHQAICM0ACAWugAgF+4AIBu2BSAVfAAgEb4CkxQgBQ0eOAKgJHQAIBk0ACAX6gAgGnQPIBu+ACAafgAgFWoAIBpCG6Ah5gAgHioAIBa2BSAVfgogGTAHoBz2B6Am8hQgH34MoCR8ACAUPgAgEb4AIBGuAoEUPgAgFCICoCMABSArwAAgJYAAIBVAACAZAAAgK8AAIDDAAqAyAAKgK8AAIC+AACAwwAUgMMAFIC+ABSAvgAUgMgAAIDNAB6AuQAegLQAHoDDAB6AwwAegL5YHoCq8BSAtPgAgJv4AIBz2ACAeDgUgL6AqoC00BSAjOAATEb4ADhL8ACAUPAAJEH4AFxL+ACAS/gAgEbwAIBG8FqAafh4gFXQHoBz6ACAQagKgIL4AIBQ+ACAX/gAgGSwPIBV+ACAX/gAgFrICoBfyACAfdgAgHjgAIBL0AqAVdgygG7AAIBp4ACAaYgygH2gAIBa6ACAZHgKYJaQCjh42AAERtgycEvQAIBGeAqAfeAAgG7oAICRyACAUMA8gHN4eICg0GSAZPhagDz4AFhLuHgokcBugKr4AIBz2EaAbtgAgH2wMoBa8ACAX+BQgF+YHoCCoFqAlpBkgIzYRoBu+CiARvgAgFXIAIBz0CiAlsgogFX4eIBp+ACAUPgUgF/4AIBkoAAEVcAAHFqAtBiWIMgYuUCqGKoAABRuAJYUggB4FLkAABC5AAAQrwAAFKUQABSvSBQYuSAKGLkAKBy+AAqAvgAUgMgAAIDNACiAvgAegL4AKIC+AB6AwwAegLkgHoCvsAqAkfgAgHPwAIBk2ACAjFgUgLT4qoCg+ACAc/gAWEvwACxQ+ACAUPgAMEb4AFBQ+ACAS+gAgFX4AIBG0ACAPPgegFDwAHxV4AB0S+AAcFX4AHBp8Apwh/gAdDy4AHRG6BR0ZLgUfG7wAIBG4ACARuAAgFDIAIBz+ACAS/gAgF/YCoBfsABgc3goOHiAABSMmAAEkWgAGG7wAERk+ACARvgAgEH4AIBLkG6AqvAAgJH4AIBu6ACAadAAgGm4KIBQyG6ARrhugFD4AGRG+AAcVehagJGICoCgwAqAm/AegFXgPIBk+ACAZPAAgFXYAIBkwEaAoFhkgKCoZICgoACAZOAAgFqgAIBf2BSAaZAegHjoAIBQ+ACARvgAgFD4AIBVuAAIc1jIaKAYgmygiGRsueAobJuAAHBuiChwbggAcL4AAHS5AAB0uShQcLSYtHC+8G5sjHiqbMgACmjIAACAwwAUgMMAAIDDAB6AtAAegLQAKIC+ACiAuQAeeLQAKHC5eBRoc/gAXG6wClC0SABIuTAAPJuARjSWgAooc4gAHEbAHhRQsAAIQdAABEFoAARBqAAEUKAABEa4AARLyAAERuAoBFDYAAh40AAQUJA8FFCYFBRk2DwUacAAEEuYABBGyAAQZOAACFDQAARByAAERsAUBEHAAARVwFAERrAKBFpQFARzOAAceGgARJHgAGxVwACAUEgAgHNwFICH+ACAacgAgHOwAIBzyGSAadgAgF/YAIBayACAeLgKgG6gAIBz4AqAS9AogEbgAHBfuAoUVcBQgHOAKICgwB6AjOgAgHiYCoCC+ACAafgAgEawCoCRyAqAc8gAgF9IAICHWACAbvAAgIfYAIBV4ACAWtAAgIfYRoB4+ACAVfgAgEbwAIBB0AAUVfgAcGRgCoB4gAqAr/gAgJaoAIBVsACAZBgAgMMAAIC+AACAw0AAgLngCoCq+ACAoIAUgL4AAIDDAAAcrwAAFLQAbgi+AFAEuQAABKUYRgSbMIIEqiBuCK8wvhTDwKocm7AAKJvoUDS+uII8qiiWSKrQAFCgyABcX/hGaEbgFBhQ+AB8RvgAgEbYAIBBuACAVYgAgFDwAIBV+ACAWuAAgG6oAIB4wB6AZPgAgEv4AIBfqDyAkfAAgFXAAIBQyBSAZPgAgF/wAIBL+ACAUPgAgFXoAIBG+ACARvAAgFXQPIB94BSAjLgAgIJAAIB4OAqAWpgAgHjgAIBV4ACAc6gAgJGoPICM2ACAbugAgFX4AIBVyEaAfdgogIKgCoCH4ACAS/AAgEvgAHxG0AAIS/AAgFDgAIBz4ACAZPgAgGTwAIBz4ACAc/gAgFWgWoCl6ACAbvgAgFBoKICCUACAfbgAgKCoAIBa6ACARvgAgG7QAHRu8ABsZPgAZF/wAFxGqAAYUPAAYGSQAICMWBSAtLAAgILQAIBQ6AqAVVAAgMMAAIDDAACAyDCqgLnQAIC08B6AkYAegL4AAIC+KABojDgAcJEw0ny5OL6AyKiMgLS4AICC0ACAkZAKgLRgKIDD8BSApdAAgKDYCoClgAqAmwAAgLSIAIC54ACAh/gAcFDQMhRQ+ACAVfgAgFX4AIBG+ACAbvgAgFqYAIB98ACAbqhagHjoWoB94EaAgqgygG74AIBQ2B6AbvgAgFX4AIBL2ACAabBGgJHgCoBp8ACAPPgAgEuwKIBp+ACAUPgAgFDQAIBaoACAVagAgEsoCoBzyFqAX+AAgFXoAIBB6ACAeKgAgHPQCoBk+ACAWuAAgFXICoBz+ACAS/AAgFqoMoB9yDyAh/gAgEH4AIBL0DwERugAcFq4KGhkuABcafAAUF+YCkh4+AA8S+AKNFXYCihu0AAgVbgAGFpQABBfaBQEZGgABHiIAARLoAAEUJAABEuwAAxLuAAUS8gUHFDQAChG2BQkVYAoTIxoAICleBSAr/gAgHPwAIBB+ACARlgUgL4AAIC+AACAwyi0gL7IAIC+4ACAkZAogLQAAIC+0ACAguAAgH2wHoCvSAqAyOgAgL74AIC58AqAr6AUgK8wHoDDyB6AuehQgL6wFIC0oCiAuQAAgL4AFIC5qAqAqvgAfFDAHgha+ACAQfAAgFD4AIBL4AqAX/AAgGn4AIBV6FqAbqhugHPAAIB9+ACAoMhGgF/gAIBLyACAS/gAgEH4AIBQ4B6AaZgAcGngCmxB+ACAQfgAgEvAAIBk8ACAS+gAgEbYMoBkSACAXwhagFAgPIBfqACAVagAdFDwAGhG+ABcX8goUHP4AEhQ4AA4VfgALEuoCiRauAAURsgACEvQAARQoAAEX7gABEGgAAQ8mAAIS7AAFFrAABxQYAAoVdAANFDYADxa4ApERuAUTFXoAFhL+ABgc2AUbJHgAHRV4ACAX7AAgEb4AIBL+ACAUOAAgFD4CoBf+ACAX/gAgEb4AIBf+BQsVdgAVIyoRoCbaB6AtPgAgG74AIA8+ACAUGgUgLkAAIC+AACAwxCggLmgKIC+sEaAoIAegLQAAIC+8ACAluAUgIywHoCgGB6Aw3gKgMNoHoC+UB6AjDAegHMgHoC+wB6AtNAAgLmgHoCvIBSAvgAAgL4AFIC0mBSAoPAAgGSwAARQ+ACAN/gAgEv4AIBL+ACAUPgAgFD4AIBL0FCAULiCgG64AIBkqACAS/gAgFD4AHxG4ChwRugAXFW4ABRQiBQEWrgoFFXIABhGqFoEUMgAHFCwABhG4AAUN8gACDzAAARBgAAEQVAABFCgCgRLsAAERrgAEDfAABhGyAAkQdAANF/YADxQ4ABIS/AAVEvwAGBV+DJsS/gAeEb4AIBQ4AAERvgAgFDYUICR0ACAePAAgG7QUICgWBSAm9gAgFrgAIBa+ACAVfgAgEvQAIBGsACAabgegJb4AIBV2AqAX+gUgEv4AIBL+ACAUOAAgFrwAIB4+ACAQfgAgEv4AIBV8AA4UOgATGTQAIB9YBSAqvgAgKD4AICH+ACAVXAUgLkAAIC+AACAvgCMgL4AAIDICBSAqgAegLQAAIC+aBSAm4gegK+IKICvEB6AyAAegMMAHoDDAB6AmwAegHMAHoDDMB6AvigUgMgQHoCvAAqAuQAAgMMAFIC0cACAh/gegJG4PARk+ABMRuAAQEbgFDhGyAAsS7gUJEFwABhQmG4QQcBkBFWIAARLyAAES5AABEaoAARGwAAQQcAAJEG4AFhVsFCAS4A8gFWIPIBVqACARvgAaEH4AGhL+ABwQfgAeFDYAIBG+ACAVYgAgGnYAIBB+ACAS/gAgEbgAIBG0ACARtAAgF/wAIBQ4ACAWtgAgFXYFICH+ACAPOAAgEHgAIBLyAAQRvgAdFDgAIBkyBSAaagAgH2wRoCqyAqAbqAAgHPwAICC8ACAS/gAgFDQZIBL+ACAUPgAgFDQAIBz2EaAgvgAgFXwAIBa+ACAWuAAgIfoZIB48B6AffgAgEb4AIBG+ABAUPgAQFrwAIB9SACAtGAUgLSYKIBzqB6AWkAUgLkAAIC+AACAwwDIgL4AFIC0AAqAqgAegK8AHoC+oACApfgAgJvQHoClKB6AwwAegMMAHoC+MCiApUgAgHMAHoDDAB6AvgAogMMAHoCvAACAtAAAgMMACoC0SACAh+AAgJGoAARkiII0QeAAPFroZEhV8ChUUPgAYEv4AGxL+AB0RuAAgEH4AIBa+ACAbvAAgEvgAIA38EaAQfgAgEHwAIBGyJaAS/gUgDzgAIBL+ACAS/gAgEa4AIBB2ACARuAAgEbYAIBLuACAZPgAgF/IAIBL+ACAX9gUgG6YCoBpuACAc7hGgGloPIB4mFqAkdg8gJbAZICW6ACAVfgAgEbQKIBpwDwYS/gAaFr4AICH2ACAgvAAgF/wCoCg8ACAVcAAgFXgWoCH0ACAUPgAgFrIAIBu+ACAX/gAgF/oAIBz2AqAeOgAgF/4AIBVmAqAboBkgJGoeIB48ACAbugAgF/YAIBp0ABMVeAAOF/oCoCCUB6AuXgUgKr4HoBk+B6AVVgUgLQAAIC+AACAwwAAgMMAAICbABSApQAegLQAHoC50BSAr/gUgGT4KIBaUCiAwwAegMMYHoC+uB6AtOgAgG5IKIDDAB6AuQAegL4AHoC0AAqAqgAUgMMAFIC5UACAkfAAgGSobgRf+ACAQfgAgEvgAIA8+ACAWvAAgFr4AIBQ8ACAVegUgEaYPICR+ACAaegAgFD4AIBV+ACAUIBkgH2wUIBVoB6AafAAgFXYAIBV+ACAWvgKgFX4AIBGyACAS+AKgEugHoBVwDyAbsgUgF+wboCHYAqAqjDSgK9AZIC0iACApYhQgKUIZICqYEaAoPgAgJv4AIBa8ACAUNBkgGmIAIB4gBQkVcgKXGT4AIBu4AqAkbgUgJu4MoCv+ACAUOgAgG74AIBu6ACAX/AAgHPoAIBa+ACAX/gAgFCoAIBa+AqARsgAgIKoCoBpYB6AlnCWgLSQZIC00ACAeIiqgGm4UICM+ABUULAKLF+4CoCHSB6AuXAegKX4HoBf+B6AUGAUgK8AAIDDAACAwwAAgMgAAIDDABSAqgAegK8AHoC5oBSAm6AegIKYHoCWQB6AvgAUgMMIFIC5sB6AtPgAgFpgCoC5ABSAvgAUgL4AFIC0AAqArwAegMMwHoC5SACAlvAAgGSwWghV+AB8S/AAgEHQCoBG4ACAS/gAgFX4AIBL0B6AX9AAgEbQFIB4+ACAX9AAgEvACoBf+ACAUNgUgG7gFIBQ6CiAafgAgDzoAIBQ+ACAUPgAgFD4AIBL+ACAQfgAgEuwAIBB0ACAVfgAgEuoWoCgIACAqpiCgKrgZICqyACAcyBQgKpAPICvaDKApfAKgKD4AIBQ8ACAUOgAgF/wAICbwAA0ZMgAUFqgAIBpyFqAoOAUgKWYUIC0mB6Ah+AUgIfIAIB94ACAWvgKgH3wAIBQ6AqAgvAAgFWYCoBa+ACAUOiggJa43ICHyG6ApfgAgH34AIB4+ACAS+AAgFD4AIBQ+ABcVeAUJFr4AIBkWB6AuWAUgKD4FIBp+B6AUHAUgLQAAIC+AACAvgAAgMMgRoDDUB6AuSgegLQAHoC0aB6AkSAegKAAHoC5ACiAwwAUgMMAFIC+mBSAr/gAgGl4FIDIAAqAyAAKgMMAAIC0WACAr2gAgIfQCoB4cG6Ac/AUgGmoeBRV+ABwRvgAgFrYAIBQ+ACAUPgAgF/wAIBG4ACAeKgAgHOYAIBf4ACAZOAAgFrwFIBk+ACAWvBGgH3IAIBkqACAc9gAgFC4AIB90ACAbtgUgIyQAIBG+ACAUPAAgFDQCoBLoDyAWsgAgEZoPICCkGSAm/BagH34AIB42ACAVYBGgKqwZIC5+ACAkeAAgIz4AIBQ+ACAUPgAgFDoAIBpmDw8ePgASFWgMoCM+CiApfAogIyoWoCv4ACAfeAKgFX4AIBQ0ACAgvAAgH3YAIBG+ACARvgAgEaYPIBp+ACAX5BugJtAoICquCiAh9gAgFrgAIBV8ACAVdAAgFD4AIBL+ABoX6g8GFWoAIBkSAqAtEAKgKWgFICRmAqAllAUgK8AAIDDAACAvgAUgMh4CoDI8ACAfYAUgK8AFIC0+B6AfVgegKAAKICvAGSAvgAUgL4AHoC0cBSAr6gAgIxoAICvWBSAtEAegKoAAICRqFCApfAAgJHoAIBfmACAfaAygH2IoBxV4ABkUOAAgFXwAIBV+ACAUPgAgFXwAIBV6CiAc8hGgJF4UIC5uACAqugAgJvQAICRkACAkfgAgIzwAIBu+ACAbuAUgF/YAIBk+ACAbqhagIJwWoCW4ACAVfAAgFDwAIBV8ACAVfAAgEuIRoCgwACAgsAAgGTwAIBf8DyAbohGgKXICoCWuAqAc6B4gJv4AIBk+ACAWrgKgIf4AIBf6ABIX+AAOEbwAIBu0DKAePgAgEvYUIBaqACAZNgAgFDwAIBLwACAVeAAgFX4AIBG+ACAQdAUgEawAIBQ+AqAX9iMgKXYWoCMwDKAgqAAgFCYAIBfuBSAabgAgFrQAIBV2Ap0ZMg8EGSQAIBfAACAtAAKgKoAFIClAACAtAAUgLQAAIDDAACAwwAKgMhwPIDN+ACAgogegLQAHoCvkBSAtDgegLkAKIC5ADKAuQAUgL4AFIC5AB6AuQgegK9oCoC++ACAqqAegKUAAICMSBSAlpAAgKDQFIB4qACAgvgegHjQHihf+ABYbvgAgFroAIBL+ACAVfgAgFrIAIBVwBSAVfAAgGnwAICH0IyAjOAogLT4AIClyACAh7gAgIyYUICHqAqAeNgKgG7YAIBf6ACAZNA8gGmIWoCb+ACAWtAAgFrAAIBpqACAVagogFCAWoCb0ACAjLgAgGTgKIBu4CiAeFgAgHiAKIBa6ACAWrg8gHP4AIBf8ACAabAAgHjgAIBVsABUX/AALEH4AIBL4CiAX+AKgG7gAIBp+ACAZPgAgEbgAIBV0AqAUOAAgFDwAIBG+ACAVfCqgEagtIBf+ACAVZgogKC4AICguEaAltAAgGl4AIBuuACAfeAAgF/IAIBzwAB8aXgABF8oMoBpGACAuQAAgKoAAICqAACAtAAKgK8AFIDDAACAwwAAgMhgHoDI+ACAh5gUgK8AHoCvABSAvgAegL4AKIDDABSAwwAUgMMAHoDDABSAyAAegL5gFIDD+ACAaagegH0IFICbAB6AoBAygMNoAIDDUACAr8B4gJH4ADRf+ABMVfgKgFX4AIBQ6ACAZPgAgHiwWoBfqB6AX7gogGTIAIBpyDKAeNAAgJvoAIB46ACAVchGgH0oAICMcACAc/gAgEbIAIBf+ACAUPgAgEH4AIBa8ACAQfgAgFX4AIBp+AqAVfAAgGn4AIBL8ACAVYgegKBQeICvQACAoJhGgILoAIBayEaAWvgAgF/4AIBQmG6Am5AAgJH4AIB9eEZgc9gKJFDgAIBL+ACAVYBQgHOoAIBpuACAUMAAgFX4AIBQqDyAWvgAgEv4AIBQ4AqAWvgAgGmYqoBVaHiAX0hagHhoyICCaNyAkXDwgIyYtICbuKqAr5hugH2ojIBQuHiAX6AABFXIZIB4kACAuQAAgK8AAIClAACAtAAAgLQAAIDDAACAwwAUgMg4PIDNgACAqlgUgKUAFICqAB6AtAAegL4AKIDDAB6AwwAUgMgAHoDIAB6AyAAegL5YHoDD+ACAabAogH0QHoCbAB6AoGBGgL64CoC+iJaAuch4gJvoAEBf+ABAWvgAgF/4AIBV6ACAX5AAgGTwAIB9yBSAZPgAgEboAIBk8ACAabhkgJaYAIBz6ACAVbiCgJGQKICRiEaAlqgAgGTgAIBa+ACAVfgAgEH4AIBQ0CiARugAgFWQHoCH+ACAZPBGgJb4AIBa+ACAUPgKgJFwboClAGSAoGhkgKCIHoBzyDyAffgAgFrwAIBLkDKAc1AUgH2gKICgsApsm7AAGFrICoBamAqAX3gAgFC4AIBacACAS+AAgFrwAIBfoFCAULgAgEbIAIBBcHiAWmC+gFWYgoBa8FqAVbjIgFXgAIBa+ACAX/gegFDIUICM8ACAoPAAgGTwAIBV6ACAVbgABFXQAIBamACAtAAAgK8AAICqAACAuQAAgLQAAIDIAACAwwAUgMgAWoDNAACArwAUgKAAHoCqAB6AqgAegL4AHoDDAB6AyAAUgMgAHoDIACiAwwAogMNQFIDD8ACAubgogKoYHoCgQB6Am2CCgLTAHoC5kDKAw7hQgKDgCkxf8AA4ZOgAgFDoAIBG4ACAX+gAgFD4AIBp0FCAS8AAgEuoFIBfyACAUGBkgH3wAIBLmCiAguAAgFroAIBL4ACAZKgAgKD4AIBu8ACAS+gAgGngAIBzyACAUNBQgFqYRoBk+ACAUJgegKWAKIBa6ACAWngAgG5oeICbWG6Am6BQgJt4boC0qFCAoOgAgHjIRoBV0ACAUOAAgGT4CoCW+AB4jJBaCFAwKIBuQGSAqtgAgHi4CoBpcB6AbqgAgGn4AIBQ4ACAUOAAgFXQAIBVkACAVZgAgFWQWoBV+ACAVfgogGTgKIB9+ACAjPAAgFDwCoBf+ACAWvgAgFDwAIBL+ACAS7gABFX4AIBVoAqAtAAAgK8AAICqAAqArwAAgK8AAIDDAACAwwAUgMgAAIDNAACArwAegJYAFICqAB6ArwAUgLkAFIDDAB6AvgAUgMgAFIDIACiAwwAegMMAFIDISACAuTgygLkAFIClkBSAoPgAgHiIHoCvCACAr5i0gKrwWlh48AAsZPgAgFDoFIBV2ACAVeAAgFX4AIBuyACAZNAAgIzAAIBu+ACAUFhkgGmQboBVmEaAVdAUgILIAIBuwCiAWtAUgFD4AIBf4ACAX8AAgJbAAIBzwACAbsAAgFqoHoBLiACAQXBagGTgFICbmACAm9AKgKD4AIBzmB6AfdgAgF+gAIBk0DyAX7AKgGS4AIBayAqAafgKgG74AICW+ACAgqgABGTYAIBa4ACAZMg8gFD4AIBQoFCAkfgAgFr4AIBfyACAbsAKgKr4AIBu6ACAVeAAgFWQPIBk+ACAX6iCgIxggoCviEaAlqAAgFrIAIBVyFCAWpAAgIfgAICH4AqAadA8BF/4AIBkqACAuQAAgLQACoCqABSArwAKgLQACoDIAAqAwwAUgMgAAIDIAACApQAegJYAFICvABSArwAUgLkAHoC5ABSAvgAKgMgAFIDIACiAvgAegMMAFIDDAACAwwAegL4AHoCqiB6ApfgAgHOYHoC0OACAtFiWgK9wAGCHgAAkS7AKgFDAAIBG+BSAfdgAgHPwAIBz0ACAVfgAgGTAAIBp+ACAWlgAgIK4AIBu+ACAVbgygIe4FIB9+ACAWqgUgFroAIBL6ACAVfgAgGTQAIBpuACAkfgAgFroAIBkwDKAUPAAgFqYAICM0ACAh/AAgIKYAIBu4ACAaYhkgF+gAIBk0DKAUGAAgFrgAIBQyACAaeAAgId4AICgmAqAkagABGT4AIBQsACAWogogF/wAIBVeBSAc4gAgF94AIBpcACAh3AAgKpggoCRUACAePAAgF+4RoBa+ACAWrAAgG6wWoB4+ACAbvgogGTYAIBQ2ACAc1AAgKpwRoC5+ACAfdAAEFr4AHRfqACAtAgUgK8ACoCqAB6AqgAUgLQACoDDAAqAwwAUgMgAAIDDABSArwAUgIwAHoCvABSAwwAAgKoAKICvAB6AvgAKgMgAHoDIAB6AvgAegMMAHoDDAACAwwAogL4AHoCgeB6Am/gAgG6oHoCvyDKAubBQgKD4HmxfcAAUX8AAgHj4AIBQ+ACAUPgAgFDAAIBfqFqAabgAgFrYKIBaqG6AWogygF/4AIBL2ACAVfgAgFC4KIBG8ACAjJBugFDIAIBa6ACAadAAgFrgAIBL4CiAaeAAgFDwAIBLyACAUHg8gJtQAIBp0ACAX6gegFrQAIBG2ACAZMhkgGTQPIBp8AqAWvgAgFX4AIBQ+ACAWqAAgGnwAIBu+ACAWsgKBFr4AIBG+ACAVbhGgJH4AICCmFCApaBQgFD4boBV0ACAX+gAgHNYMoCvSJaAr+gogIzwFIBVuG6AaehagJGIeICloFqAr5iCgK9wWoCgQACAqgBkgLlwWoCv8ACAc9gUFFDwAGxaqACAmxAKgJsAHoC0AAqAqgAegK8AAICvAACAvgAKgMMAAIC+AAqAqgAAgIcAAICbCBSAwxAKgK8gHoCvKB6AuQgAgMgAHoDIAB6AvgAogMgAHoDDABSAyAAUgLkAHoCgcB6Am/gAgGSwHoCq8ACAvqBQgKr4AHhk0B4IVfgAgFr4AIBV+ACAS9gKgHPYAICWwACAX/AAgFXwAIBQ+ACAUIAAgFXQAIBL+ACAVdAAgFCYPIBBsACAh8gAgEvwAIBLuAqAaeAAgFrIKIBL6ACAc8gAgGnoAIBL4ACAWtgAgH3gAIBakDyAbpg8gH2YAIBu+ACAUMgAgEu4RoBV8DKAVdAAgFXYFIBL4DyAUPAogG74AIBf+ACAZMgeBFr4AIBL+ACAS8BkgJH4AICMkACApfgAgFDwAIBQ8ACAWvgAgFVwboCqQDKAtOAygJb4AIBfgKCAeMgAgILAZICMgG6AoFg8gK8YWoCgAACAwwAAgL5gAIC0+ACAffAAIGT4AGBpyACAqiAAgLQAAIC5AB6AvgAAgL4AAIDDAACAvgAAgMgAAIDNAACAqgAUgKUAAICqmACAtKAegLTIHoCq0B6AqngAgMgAHoDIAB6AvgAegMMAFIC+ABSAw3gygMOIHoClYBSAm/AAgJa4HoCv+ACAuaB4gKrwAIBpwAoEZPAAgGT4AIBk+ACAUOgAgGn4AICHyACAffgAgGngAIBa8ACAUFhkgKBggoCM+EaAh/AAgEv4AIBGyAqAVbgAgEaoFIBL4ACAS+gAgEvQAIBVkG6Agrg8gKDgAIBk6ACAWvgAgF/4AIBQ4BSAWvAAgF/wAIBV4ACAWuAAgFD4CoBa0BSAWvgAgFXwAIBG0B6AafgAgFr4AIBL4ACAWuAKBFDgAIBL4ACARtAKgF/4AIBf+ACAkfgAgF/YoIB4sFCAoKAAgKpQgoCvQACAvuBagLT4AICRcLSAoKi0gG7oAIBQ+ACAS/AUgGR4AIBpAACAvgAAgLRgAICv8ACAh/gAKF/4AFhf0BSApTAAgMgAAIDIABSAwwAAgL4AAIDDAACAuQAAgMMAAIDNAACA0gAUgMgACoDD2AqAltgAgJv4AICW+ACApYgAgMgAHoDDAB6AwwAogMMAFIC5QB6Aw8g8gL7wAIC0UACAw1CWgMOIoIDDyACAw5hagL74AICHuBQEafAAgGT4AIBk4BSAS9gAgFD4AICH0ACAaegAgGnQAIBL8B6AS+AKgFqIqoCW8B6Am/AAgEv4AIBG+B6AX8gAgF+wAIBaqACAjMAogKDIMoB9aIKAgpiMgGS4WoBzwDyAkfgAgFr4AIBawHiAVfgAgFVwMoCgqG6AoNBGgHP4AIBQ+ACAS/AAgGTYCoBL4BSAUPgAgFD4AIBa0ACAVcgyCGmYHnxV8ACAabAAgF/YAIBV0ACAZOgAgF/YCoBuMGSArwAAgLQAgoC0MACAtNBagKr4AIBQqKqAaeBugGTgAIBa+ACAVeAAgKBYAICvAACAvgAAgL5QAIC+0ACAoNAANIL4AExk4ACAqkAAgM0AAIDIAAqAwwAAgLkAAIC+AACAtAAAgMMAAIDNAACA0gAUgMgAFIDD2BSAoOgUgJHIKICv0CiAtJgKgMgAFIDDAB6AvgAogMMAFIC+cBSAvugAgMPwloC+UACAwwAegM0QMoDIIBSAw4i0gMP4AICCuB4EafgAgFr4AIBzwBSAS8AAgFX4AICM0ACAVfgAgFXgAIBL6AqAS9gAgEugUIBu8EaAePgAgEv4AIBG+ACAUPAAgGlQAIBaYACAfbhGgJvAMoCqmIyAlvgAgGngFIBk0FCAZPgAgFXwAIBV4AqAWsgegF/IPICM4BSAoOAAgG74AIBV+ACARvgAgFDgAIBV+ACAWvgAgG74AIBQ4CiAVbAAEILQAHRauACAkYh4gH2wRoBa+ACAWqgAgGmAHoBzAGSAtAAAgL4AgoC5aACAueAAgLTwAIBkoKCAffAAgH34AIBVwACAfaAAgLQQAIC5AACAwwAAgMMAAIC+cACAvngAPKr4AERp8ACAoFAAgMgAAIDNAACAwwAAgLQAAIDDAACAuQAAgMMAAIDNAACA0gAUgMgAFIDD+ACAm/gAgGn4AICC+ACAh6gKgMM4FIDDAB6AwwAegMMAHoDDkACAyPAAgMPwWoDDSIKAzQAogMgAKIDDAAqAyIjcgM34AICluAoEffgAgIf4AIBp6BSAUPgAgF/4AIBfyCiAWtgAgF/QAIBk0AqAX+AAgFCwFIBLuAqAUMgAgFDYAIBL4ACAVfAAgEvwMoBQ+ACAadAAgG74AIBVqLSAVXAAgEvAAIBpoBSAWvgAgFD4HoBa8ACAVfAAgGnoAIBz+ACAX+AAgHPwAIBf+ACARtAygFDQAIBf6ACAbvAKgGTwAICC8ACAc/AAGF+IAGxucACAc3i+gHP4AIBuiG6AqkiCgLQAoIC0AHiArwBugK8AZIC+WACAuagAgLmgAIC+8ACAr/AAgHj4PIB4mACArxAAgMgAAIDIAACAzQAAgM0AAIDNAACAzVAAbMi4AHC0qACAw0AAgM0AAIDNAACAzQAKgK8AAIC0AACAtAAAgMMAAIDNAACA1wAegM0AHoDI8ACApeAAgJv4AICH+BSAjKgUgMPAAIC0IB6AwwAegL4AFIDDaAqAyKAAgM2IAIDSKBSA1wAUgM0AKIDIAACAyHgAgMjwCoCvwB4MkfgAdG74AIBk4BSAUPgAgFD4AIBayACAVfgAgFXwAIBQ+ACAUPgAgFDYAIBV8ACAX/gUgG74AIBL2AqAaegAgFX4CoBV8ACAc8gAgF/YAIBa4ACAS4AAgFAoAIBfmACAVfgAgFX4AIBQ4AqAUOAAgFrwAIBfoACAm8gAdGTYMmxQ+ABgZPgKWF+4AExfuDJAZJhaOFqQKCyR4DIkeKgAGGQwbmB9ADyAm0AogIx4goCbUHiArwBagKUAloCvAACAuQAAgLlYPIC+yACAr/gAgLT4AICqqB6AtHAegJZoAIC5SACAwwAAgMgAAIDIAACAzQAAgM0AAIDNAACAzQAAgM0YAIDICACAzQAAgNIAAIDNAACAyAAUgK8AAICvAACAtAAAgL4AAIDSAACA1wAegNIAHoDIUB6AuWAegMP4AICg+ACAbsAUgK/QAICROAqAuQAegMMAFIDDAACAyAAAgNIACoDNAACAzQAAgMgAAIDIAACAzSAAgMNQAIC5mAAYufgAbF/4AIBf0ACAWugAgFDoAIBVuG6AWtAAgFrQCoBQ+ACAX/gAgF/YCoBV+ACAVfAAgFrwAIBf4AB8RtgAcFVYAGhQ+ABcX9AKUFrwAEhQ+AA8WqgKNFoAAChkkAAcZMgAFG7ICghz4AAEfcgABIfQPASCoDIEoKBkCIeoZBSWiEYglnhkLKBwgjigENxArwDITLQAtFi5SIJgryigLKoAblS0AHiAuRiCgLSAjIC+kG6AuSAogKUAZICgADKAvgAAgLlAFIDDmACAh2AAgIdgAIC0SB6ArwAegKoAHoC0ABSAtAAKgK8AFIC0AAqAuQAKgLkAAIC+AACAvgAAgL4AAIDDAACAzQAAgNIAAIDNAACAzQAUgLkAAIC5AACAvgAAgL4AAIDSAACA0gAegM0AKIC+iBSAqpgUgKDwAICM8ACAbtgKgJbwAICgcACAuQAegLQAFICvAB6AvgAAgL4AAIC5AACAvgAAgLkAAICqAACAqgAAgKUAeICviIwkm/AoYG7wAHB44ABkgtgAWIL4AExzwIxAlsgANIz4ACiMcAAckfgAFILAWghpwAAEkZgABJtIAASqQFAItFjSFLQg3ByvYMgotGi0NLmA0jy+cJZIuUjIULQo3FybkOZojIBGcL74AHyC6ACAfaB4gJZQ0oCgyACAoOAegJbAAIBzIACAkQCggJsAgoCvAGSAuQAegLkAFIC+AACArwCqPLQAlki+AHiAvjiCgK/YloC56ACAlkBkgLkAZIC5ADKAuQB4gLkAAIC+AACAoAAAgKAAAICqABSAqgAegKoAHoC0ADKAtAAogLkAHoC5ACiAvgAogL4AKIC5ACiAvgAegL4AAIDIAACAzQAAgNIAAIDSAACAyAAUgLkAAIC+AACAwwAAgLkAAIDSAACA0gAegM0AKIDD+ACAlvgAgGngAIBu+ACAWtBGgKXwAICqeBSAuQAegLkAboC+ANKAwwAAgL4AAICvAACAuQAAgK8AAIC0AAqAuQAAgK8AZIC0UAA0kXgUCKBgtBS0YKoctKhQKKWYgjileL5AuWDITLlweFi5MABouXgocKDIWnxkqBSAhxAUgLkAFIC+iACAw/i0gJGYtICqAKCAvgB4gMMAtIDNAG6AyABugMOQZICM+AqAaZAAgLmYCoCgqACAlqCCgIwwWoCv2ACAqqBugKVIAICHAACAmwCCgK8AeIC5ABSAuQAegLkAFIDDAACArwBuTLkAUDi5AFqAwyCqgLm4goC++ACAoFh4gL4AgoC+AGSAuQBugMMAAIDDADyAtAAAgLkAAICvAAqArwAegKoAKIC0ACiArwAogLQAHoCvAB6AoAAegK8AHoClAB6AqgAUgK8AAIDDAACAzQAAgNIAAIDSAACAzQAegLkAAIC5AACAwwAAgLQAAIDNAACA0gAUgNIAKIDDkLSAvojSgKpwoICvcLSAvmDcgKpQ3IC5KNKAvjjwgL4g8IClAOaAyFi0gMNoAIDIqIKAyJh4gLkIvoDIAOaAyACqgMgAZIDIACiAyAAAgK8AHoC+cFqAoPgAgJa4AICRYB6AtPgegIeoAIClCACApXgogLTAHoBzoAqAZBAegKAAHoC0iBSAvvgAgGnIoIB9IIKAuQAKgL4AHoC+AB6AuQAegLloHoC0qEaAuTAAgLkQAIC+oB6Ar5gUgKoQCoC5SDKAuTBugLkAMoC0AIyAtABkgL4AtIC5ABSAvgAegLQAHoC+AACAtAC0WLkAACi+AAqAtACCgL5AAIDIYG6AyBiWgMgAAIDIAACAuQAAgL4AAIDIAACAwwDSgM0AAIDDAACAvgAAgL4AHoC5AB6AtAAUgKUAHoCWAAqAqgAegKoAFICqABSApQAKgKUAAIC0AACAyAAAgM0AAIDSAACAzQAegMgAAIDIAACAyAAAgKoAAIDIAACA1wAAgM0AKIDDcOaAw6BugLTgUICbeL6Aqri0gILAqoCMyEaApdiWgK+QHoCvGG6Aw8AUgLTYAICq4ACAvsAKgKAgHoDDABSAyAAUgMgAHoDIACiAzQAegLkAHoC5gB6ApcgAgJvAHoCgWBSAr/gAgH2wAIClCACAr3gegLm4KICCgBSAcwAegKUAHoCviB6AvvgAgHjIFIB9KCiAtAAAgLkACoC0ABSArwAKgK8AAIC0AACAtAAAgLkAAIDDCBSAuQAegLQAAIC5AACAvgCggL4AZIC+AAqAvgAygLQAjICvAAqAvgAogLQAHoC+AACAtABkaMMAABi+AACAoAAAgLQAAIDDAFCAyAAAgMgAAIDIAACAwwAAgMMAAIDDAACAyAAAgM0AAIDNAACAyAAAgMgAFIDIAB6AwwAUgLkAHoCvAB6AvgAegMgAFIDIAKCAwwDIgL4AFIC5AB6AyAAegMgAKIDNABSAyAAegMgAKIDNAACAzQAAgMMAHoDNAACA0gAogLkAKIC0qB6AkaAKgLn4AIBzsACAh/AKgHPwAIB9wFCAuegAgLSoAIC5oB6AqrAUgKXoAICR0AqAudAAgIwwHoDDABSAwwAUgMMAFIDIACiAwwAegLkAHoC+gB6Ar9gAgLTIHoCgUCiApfgAgIy4AIClGACAtAAegL4QKIC0ACiAqgAegK8AKIC0YB6AvvgAgHOAHoCCCB6AvgAygLkAHoDDACiAuQAegLkAFIC5ABSAvgAAgKUAAIC5AACAvgAAgLkAAIDDAACAwwAAgMMAAIC+AACAuQA8gLkAZIC0AACAvgAegLkAHoDDAB6AvgAAeL4AAAi+AACApQAAgKUAAIDDAGSAyAAUgM0AAIDNAACAwwAAgMMAAIC5AACAzQAAgM0AAIDNAACAyAAAgMMAFIDNAB6AyAAegMMAKIC5AB6AwwAegMgAHoDNAIKAyAC0gMMACoC+ABSAyAAegMgAHoDIAB6AyAAegMgAHoDNAACAzQAAgMgAAIDNAACAyAAogKoAMoCbMBSAjEgUgL6QAICCgACAh3AUgHOQAIB4uPCAw+BQgL6gCoC+mACAqpgUgLl4AICMeBSAtHgAgIIQHoC5AB6AwwAegMMAHoDNACiAyAAegL4AHoC+WCiAr6gKgJuIFICqSB6AoNAegJawAIClEACAuQAUgLkAHoCvAACArwAegKoAKIC0GB6AvlAUgK8gHoCqACiApQAegK8AHoCqAB6ArwAUgLQAFIC+ABSAuQAAgL4AAIDIAACAyAAAgMgAAIDIAACAyAAAgMMAeIDDAACArwA8gK8AgoC5AACAvgAUgLkAHoDDABSAwwBagM0AAAS+ABSAuQAAgJYAAIC+AFqAzQA8gM0AAIDNAACAwwAAgL4AAICqAACAyAAAgMgAAIDNAACAyAAAgMMAHoDNAB6AzQAUgMMAKIC+ACiAyAAogM0AHoDNAEaAzQB4gMMAAIC+AB6AyAAogMMAKIDIAB6AzQAegMgAHoDNAACAzQAAgMgAAIDIAACAyAAygLQAPICWABSAggAegL4AAICRAACAfQAogHiIHoCMwHiAvtBQgMPwAICg8ACAudAAgLkwAICRACiAtAAAgHgAHoDDAB6AvgAegMMAHoDIAB6AwwAegLkAFIDDUCiAr9gAgJaAHoClACiAoDAogJsoAICqAACAuQAUgLkAKIC5AB6ApQAogLQAKIC5AB6AvgAegKoAKIC0ACiAtAAegKoAHoCgAB6ApQAegKoAHoClABSAqgAAgLQAAIDIAACAyAAAgMgAAIDIAACAyAAAgMgAAIDDAACAtAAAgK8AgoC5AACAwwAKgL4AHoDIAACAyAAegM0AAAS0ABSAuQAAgJsAAIDDAFCAzQBGgM0AAIDNAACAwwAAgLQAAIClAACAyAAAgMgAAIDNAACAyAAAgMgAHoDNABSAzQAegMMAKIC5AB6AyAAogM0AHoDNAB6AzQB4gMgAZIDDAB6AzQAKgMgAHoDIAB6AyAAUgMMAHoDNABSAzQAAgMgAAIDIABSAyAAogLkAKICbAACAkQAegMMAAIDDAACAggAegIw4AICCsCiAr8gogK+4HoC5aB6AuVgKgK8AAICRACiArwAAgIwAKIC+AB6AvgAUgMMAHoDNACiAyAAogLkAHoC+WDKAr9AAgJFwHoClADKAoAAKgKoAAIC+AACAtAAogLQAKIC5AAqArwAogLQAMoC5ACiAvgAogLkAKIC5AB6AwwAegMMAKIC5ACiAuQAegLQAHoCvAPCAtABagLQAKICvAB6AqgAegK8AHoCvABSArwAKgLQAAIC5AACAwwAAgMMAloC5AACAwwAAgL4AFIDDAACAwwC+gMgAggTDAFCAwwAAgLkAAIDIAACAyABagM0AAIDNAACAwwAAgLkAAICqAACAyAAAgMgAAIDIAACAzQAAgMgAHoDNABSA0gAogMgAKIDDAB6AzQAogM0AKIDNAB6AzQCCgM0AgoDDAB6AyAAUgL4AHoDDAB6AwwAUgL4AHoDNAB6AzQAAgM0AAIDNAB6AzQAogMgAKICvAB6ArwAegMgAAIDIAACArwAegK8AHoCgEB6AtCAogL4QFIC0AB6AwwAAgLQAKIC0ACiAtAAKgKAAHoC+AB6AvgAegMgAKIDNACiAwwAegLQAHoDDACiArzAAgJsIKIClACiAmwAegKoAAIDDAACAuQAogLkAKIC5ABSAvgAogLQAPIC+ACiAvgAogMMAKIC+AB6AwwAegMMAHoC+ACiAuQAegLkAHoC0ABSAvgAegLQAHoCvAB6ArwAegKoAHoCqABSAtAAKgLQAWoC5AAqAwwAAgL4AAIDDAACAwwAUgL4AFIDIAAqAyAC0gMgARhC+AApwwwAAgL4AAIDDAKCAzQBugM0AAIDNAACAyAAAgLQAAICqAACAyAAAgMgAAIDNAACAyAAAgMgAFIDNABSAzQAegMgAHoDDAB6AyAAogM0AHoDNAB6A0gCqgM0AoIDDAB6AyAAKgL4AHoDDAB6AwwAKgMMAFIDIABSA0gAAgNIAAIDNABSAzQAAgMgAKIC0AB6AwwAogMgAAIDIAB6AyAAogLkAKICgAB6AqgAogLQAHoC0AB6AuQAAgJsAKIC+ACiAtAAygL4AKIDDACiAwwAegMgAKIDNACiAwwAegLkAKIC+ADKArwAUgK8AHoC0ACiAmwAogK8AAIDDAACAvgAogL4AKIC5ACiAwwAogL4AMoC+ACiAvgAogL4AKIC5ACiAwwAegMMAHoC5AB6AvgAegL4AFIC5AACAwwAAgLQAHoDDAB6AwwAegMMAFIC+ABSAwwAUgMMAAIDDAACAvgAUgL4AAICqAACAuQAUgLkAFIDIABSAyAAAgMgAeByvAGRktAAAgLkAAIDIALSAzQBugMgAAIDNAACAwwAAgLkAAIC5AACAzQAAgMgAAIDIAACAzQAAgMgACoDNABSAzQAUgMMAKIDDAB6AyAAogM0AHoDSAB6A0gCMgM0AoIDIAB6AwwAogMMAHoC+AB6AvgAegMMAFIDDAAqAzQAAgMgAAIDNAACAzQAAgMgAKIC+AB6AwwAogMgAAIDIAB6AyAAUgL4AKICHACiApQAegKoAHoCvAB6AvgAAgKoAMoDDACiAtAAygL4APIC5ACiAvgAogM0AHoDIADKAvgAegLkAHoDDADKAtAAKgK8AHoC5ACiAoAAogKoAAIDDAACAwwAygL4APIC5ADyAyAAygLkAPIDDACiAwwAygL4AMoC+ACiAyAAegMMAKIC5ACiAvgAegMMAHoC+ABSAvgAAgKAAHoC+AB6AuQAegLkAFIC+ABSAuQAegL4AAIDDAACAvgAKgL4AAICvAACAtAAegL4AFIDIAB6AyAAAgL4AeCylAChUqgAAgLQAAIC5ANyAuQBagLkAAIC5AACAqgAAgKoAAICqUACAqoAAgIyIAICbKACArwAAgLQAMoCvADyAtAAUgNIACoDSAAqA0gAUgNIAHoDNAB6A0gDSgNIAeIDDAAqAyAAogM0AHoDDAB6AtAAUgK8AHoC5AB6ArwAAgMgAAIDIAACAzQAAgMgAKIC+ACiAzQAogMgAKIDIACiAyAAAgL4AHoCMACiAmwAogKoAFICvAB6AyAAAgLQAKIDDACiAtAAogL4APIC+ADKAvgAegM0AHoDIADKAwwAegL4AHoC+ADKArwAegLQAKIC5ADKAoAAogKoAAIDDAACAyAAogL4AMoC5ADKAzQAogLkAMoC5ACiAwwAogL4AMoC5ACiAwwAegMgAKIC5AB6AvgAegMMAHoC+AB6AwwAAgKUAAIC5AACAtAAAgLkAAIC5AACAuQAAgLkAAIDDAACAwwAKgL4AAIC0AACAuQAegMMAHoDIAAqAzQAAgMMAoDyqAABIrwAAgL4AAIDDAACAwwAUgMgAAIDIAACAtAAAgLkAAIC5gACAvvgAgILwAICgSACAuQAAgMMAAICqAACAuQAegM0APIDNAACAzQAAgNIAAIDNAACAzQAAgM0AAIDNAACA0gCqgM0AAIDIAACArwAAgKAAAICqAACApQAAgMMAAIDIAACAyAAegMgAMoC+AB6AzQAegM0AKIDIAAqAzQAAgLkAHoCgACiAmwAogK8AHoC0ABSAwwAUgMMAKIC5ACiAtAAogLkAPIC+ADKAvgAogM0AHoDNADyAvgAogL4AFIC+ADKAtAAygKoAMoCvAB6ApQAogK8AAIDIAACAwwAogL4AKIDDADKAzQAogLkAMoDDAB6AwwAogL4AKIC+ACiAwwAegMgAKIC+ACiAwwAegMMAFIC+ABSAvgAKgK8AKIC0AB6ArwAogK8AKICvAB6AtAAegLkAAIC+AACAuQAUgLkAAIC0AACAvgAAgL4APIDIABSAyAAAgMMAgky+AAA4rwAAgL4AAIC+AACAwwAUgMgAAIDDAACAqgAAgKAAAICveACAw/gAgIz4AICWWACAyAAAgL4AAICWAACAlgAAgL4ARoDNAACA0gAAgM0AAIDIAACAyAAAgMMAAIDIAACAyACqgL4AAIC5AACArwAAgJYAAIClAACArwAAgLQAAIDDAACAyAAegMMACoDIAB6AzQAegM0AKIDIAACAyAAAgMMAKIClACiAkQAogLQAHoCvAB6AwwAegL4AMoC5AB6AuQAygLkAPIDDADyAwwAegNIAHoDNADKAwwAygMMAHoC+ADKAtAAogKoAMoCvADKApQAygK8AAIDIAACAwwAogL4AKIDDADKAzQAygLkAMoDDAB6AwwAogL4AKIC+AB6AwwAUgMgAKIC+ACiAwwAegL4AHoC+AB6AvgAKgKoAKICqAB6AqgAogKoAHoCvAB6AqgAegLQACoC5AACAtAAegLQAAIC5AACAvgAAgL4AMoDIABSAzQAAgMMAjFy5AAAooAAAgLkAAIDDAACAyAAUgMgAAIC+AACAtAAAgKoAAIC0cACAyPgAgIf4AICWYACAwwAAgLkAAICMAACAeAAAgK8AMoDDAACA0gAAgM0AAIDNAACAyAAAgMgAAIDIAACAwwAAgLkAAIC5AACArwAAgKAAAICqAACApQAAgK8AAIDDAACAyAAAgMgAAIDIAB6AzQAogMgAKIDNAACAzQAegM0AKIC0ACiAmwAogK8AHoC0AB6AtAAogK8AMoC0ACiAvgAygLkAPIC+ADKAvgAogMgAKIDIADKAwwAygMMAHoC0ADKAuQAogK8AMoC5ADKAqgAygK8AAIDIAACAwwAegMMAKIC+ADyAzQAygLkAMoC5ACiAvgAegMMAMoDDACiAvgAegMMAHoC+AB6AwwAegMMAHoC+AB6AuQAegJsAHoC+AB6AuQAUgL4AFIC5AB6AuQAUgL4AAIDIAACAwwAUgMMAAIC+AACAvgAAgL4AKIDDABSAzQAAgMMAAGivAAAYmwAAgLkAAIC+AACAwwAUgM0AAIDDAACAvgAAgL4AAIC0YACAw/gAgKD4AICHcACAwwAAgLkAgoC5AACAjAAAgK8AAIDIAACA0gAAgM0AAIDNAACAzQAAgM0AAIDIAACApQAAgKoAAIClAACAoAAAgIwAAIC0AACApQAAgKUAAIC5AACAyAAAgMgAAIDDACiAyAAogM0AKIDNAACAzQAogMgAKIDDACiAqgAegJYAHoC5AB6AtAAegK8AKIC5ADKAwwAygL4AMoC+ADyAvgAogM0AKIDNADKAyAAogMgAKIC0ADKAvgAogK8AKIC5ADKAqgAygK8AAIDIAACAyAAegL4ACoDIADyA0gAygLkAMoDDACiAyAAogMgAMoDDADKAwwAegMgAKIC+ACiAwwAegMMAHoC+ACiAvgAUgLQAHoC0AB6AtAAUgLkAHoC0ABSAtAAUgLkAAIC+AACAvgAAgL4AAIC5AACAtAAAgL4AMoDIABSAzQAAgMgAlni+ABQIoAAAgLkAAIDIAACAvgAUgM0AAIC+AACAvgAAgLkAAICqSACAvrAAgMioAIDNWACA0gAAgL4AUIC5AACApQAAgMMAMoDNAACAzQAAgM0AAIDNAACAzQAAgM0AAIDDAACAtAAAgKAAAICqAACAlgBGgKoAAIC+AACAuQAAgJsAAICvAACAwwAAgMgAFIDNAB6AzQAegNIAKIDNAACAzQAegMgAHoDIACiArwAogJYAFIC0AB6AtAAogLQAMoC5ADKAwwAygL4APIDDADKAwwAogM0AHoDIADKAwwAogM0AKIC5ADKAvgA8gLQAKIC5ADyAqgA8gK8AAIDDAACAyAAogL4AAIDIADyA0gAygL4APIC+ACiAyAAygMgAKIDIACiAyAAegMgAKIC+AB6AyAAegMMAHoC+AB6AvgAUgLkAHoC5AB6AtAAUgLkAAIC0AACAtAAKgLkAFIC+AACAwwAAgL4AAIC5AACAtAAAgL4AHoDDABSAyAAAgMgAMoDIAAAErwAAgL4AAIDDAACAvgAUgMgAAIC+AACAvgAAgL4AAIC0AACAwwgAgM0AAIDSAACA0gAAgL4AMoC+AACApQAAgL4AHoDNAACA0gAAgM0AAIDNAACAzQAAgM0AAIDDAACAuQAAgK8AAIC0AACAqgAAgKoAAIDNAACAwwAAgJsAAIClAACAyAAAgM0AKIDNACiAyAAegM0AKIDNAACAzQAegM0AAIDIACiAuQAegK8AFIClAACAvgAogLQAMoC+ADKAwwAygL4AMoDDADKAwwAogM0AKIDNACiAzQAogM0AHoC5ACiAwwAygLQAKIC5ADyAtAAygK8AAIDIAACAyAAegMMAFIC+ADyA0gAygL4AMoDIACiAyAAygMgAMoDIACiAyAAegMMAKIC+AB6AwwAegMgAHoC+ABSAwwAAgLQAAIC+AACAwwAAgMMAAIDDAACAwwAAgMgAAIDIAACAwwAAgL4AAIC5AACAuQAAgL4AFIDDABSAyAAAgMgAoIC+AAAErwAAgMMAAIDIAACAvgAUgM0AAIDDAACAyAAAgL4AAIDIAACAyAAAgM0AAIDXAACA0gAAgM0A8IDNAACAyAAUgM0AHoDXAACA0gAAgM0AAIDNAACAzQAAgM0AAIC5AACAtAAAgMgAAIC+AACAuQAAgKAAAICqAACAtAAAgJsAAICRAACAuQAAgL4AAIC0ABSAyAAegMMAKIDIAACAzQAegM0AAIDIACiAvgAegK8AHoCqAACAtAAegLkAHoC0ABSAwwAUgLkAFIC5AB6AvgAUgMgAHoDNABSAyAAUgM0AFIC5ABSAwwAogLQAHoC0ACiAtAAegLQAAIDIAACAyAAegMMACoC5ADKA0gAygL4AMoDIAB6AwwAygMgAKIDIADKAyAAegMgAKIC+AB6AvgAegMgAFIDDAAqAuQC+gKoAAICvAACAuQAAgL4AAIC5AACAvgAAgMMAAIDIAACAyAAAgMMACoC5AACAwwAAgLkAAIDDABSAyAAAgMMAAIDIAAAcyAAAVMMAAIDIAACAvgAegM0AAIDDABSAyAAAgLkAFIDDAACAzQAAgM0AAIDSABSAzQAUgM0A0oDSADyA0gAUgNIAFIDXAACA0gAAgMgAAIDNAACAzQAAgM0AAIC5AACAwwAAgMgAAIC0AACAqgAAgKUAAICHAACAjAAUgHgAHoBzAACAvgAAgMgAAIC5AB6AyAAegMMAKIDDAACAzQAogMgAAIDIACiAvgAegLkAAIClAACAtAAUgLkAKIC5AB6AyAAUgL4AFIC+ABSAvgAUgMgACoDIABSAzQAUgM0ACoDDABSAwwAogLQAHoC5ACiAtAAegK8ACoDDAACAyAAUgL4AAIDDADKAzQAogL4AKIDDAB6AyAAogMgAHoDIADKAwwAegMgAKIC5AB6AwwAegMMAFIC+ABSAvgDmgKoAAIC0AACAuQAAgL4AAIC+AACAwwAAgMgAAIDDAACAyAAKgMgAAIC+AIKAtAAKgKUAAICvACiAqgAAgLQAAIDIAABQwwAALL4AAIDIAACAqgAAgMMAFIDDAAqAzQAAgL4AFIDIAACAzQAAgM0AAIDNABSAzQAUgM0AAIDSAACA0gAUgNIACoDNAACA0gAAgM0AAIDSAACAwwAAgMMAAIClACiAtAAAgLkAAIB9AACAhwAAgL4AFIBpABSAaQAegGQAFIBfAACAtAAAgM0AAIDDAAqAwwAegMgAKIDIAACAyAAogMgAAIDIACiAyAAegL4AAICgAACApQAAgMMAHoC5ABSAyAAUgLkAFIC+AB6AvgAUgMgAFIDNABSAzQAUgM0ACoDDAAqAwwAegLkAHoC0ACiArwAegK8AFIDDAACAyAAegL4ACoC5ACiAzQAogL4AKIDIAB6AyAAogMMAKIDIACiAyAAUgMgAHoC+AB6AvgAegMMAFIC5ABSAvgDcgKoAAICqAACAqgAAgK8AAIC5AACAvgAAgL4AAIC+AACAvgAAgL4AAIC0AFqApQCqgKUAgoDDAKqAqgAogLkAAIDDAABguQAAHK8AAIDIAACAtAAAgL4AFIDDABSAyAAAgL4AHoDIAAqA0gAAgNIAAIDNABSAyAAUgM0AAIDNAACAzQAUgNIAAIDSAACAzQAAgM0AAIDNAACAwwAAgMgAAIClAACApQAAgLkAAIB9AACAcwAAgLkACoB4AAqAaQAUgGQAHoBfAACAmwAAgM0AAIDNAACAuQAAgL4AAIDIAACAyAAAgMgAAIDIAACAyAAAgMgAAIC0AACAtAAAgMMAFIDDAACAyAAAgLkAAIC+AACAvgAAgMgAAIDNAACAzQAAgM0AAIDIAACAyAAKgLkACoC0ABSAtAAUgKoAFIDDAACAyAAUgLQAAIC+AB6AzQAegL4AHoDDAB6AyAAogMMAHoDDACiAwwAUgMMAHoC0AB6AuQAogL4AFIC0AAqAuQDcgKUAAICqAACArwAAgK8AAIC0AACAvgAAgL4AAIC5AACAvgAAgLkAAICqAB6AmwBagJYAHoC5AEaArwAygL4AAIDDAABsuQAAGK8AAIDIAACAuQAAgLQACoDDAAqAyAAAgL4AHoDIAAqAzQAAgNIAAIDNABSAzQAUgMgAAIDNAACAzQAUgNIAAIDSAACA0gAAgM0AAIDNAACAzQAAgMgAAICWAACAoAAAgKoAAICHAACAbgAAgL4AAICHAACAXwAUgGQAFIBfAAqAggAAgM0AAIDNAACAqgAAgKoAAIC+AACAuQAAgMMAAIDDAACAwwAAgM0AAIDIAACAyAAAgMgAAIDIAACAyAAAgMgAAIDDAACAvgAAgMgAAIDNAACAzQAAgMgAAIDIAACAwwAUgL4ACoCvABSArwAUgK8AFIC+AACAwwAUgL4AAICqAB6AzQAUgL4AHoDDABSAwwAogMMAHoCvAB6AjAAKgJEAFICCABSAfQAogIIAHoBpABSAbgCggHgAAICqAACAtAAAgK8AAICvAAqAvgAAgL4AAIC5ABSAwwAAgL4AAICvAACApQBkgKoAZICqAIKAuQAegLkAAIDIAABwrwAAEKoAAIC+AACAvgAAgJsACoC5AACAyAAAgL4AFIDIAAqAzQAAgM0AAIDIABSAzQAUgM0AAIDNAACA0gAegM0AAIDNAACAyAAAgMgAAIDIAACAzQAAgMgAAIDDAACAvgAAgLQAAICbAACAcwAAgKoAAICbAACAaQAKgF8AFIBkAAqAbgAAgM0AAIDNAACAqgAAgKoAAIC+AACAvgAAgMMAAIC+AACAyAAAgMgAAIDIAACAwwAAgMMAAIC+AACAwwAAgMgAAIC0AACAvgAAgMgAAIDNAACAzQAAgMgAAIDNAACAwwAUgL4AFICvABSArwAUgKoAAIC5AACAvgAegL4AAIC0ACiAzQAegLkAKIDDABSAvgAegL4AAICqAACAVQAAgFUAAIBLAACASwAAgEsAAIBGAACAQQAAgFoAAICqAACAqgAAgK8AAIC0AAqAvgAAgLkAAIC5ABSAwwAAgL4AAICvAACAqgAAgK8AAICvACiAuQAogLQAAIC+AAB4tAAACKAAAIC+AACAvgAAgJYAAIC5AACAyAAAgMMACoDDABSAzQAAgM0AAIDIABSAyAAUgM0AAIDIAACAzQAegNIAAIDNAACAzQAAgMgAAIDIAACAzQAAgMgAAIDDAACAuQAAgLQAAICvAACAfQAAgJsAAICgAACAbgAKgGQAFIBfABSAaQAAgMgAAIDNAACArwAAgKoAAIC0AACAwwAAgL4AAIC5AACAyAAAgMMAAIDDAACAwwAAgL4AAIC5AACAvgAAgL4AAICgAACAuQAAgMMAAIDIAACAzQAAgMgAAIDIAACAwwAUgL4ACoCqABSArwAKgKUACoC0AB6AwwAegMgACoC5AFqAuQAAgMMARoDIAFCAwwBkgMMACoC0AACASwAAgEEAAIA8AACAQQAAgDwAAIA8AACAPAAAgFoAAICgAACArwAAgLQAAIC0ABSAvgAAgL4AAIC+ABSAwwAAgL4AAIC0AACAqgAKgKoAPIC0AACApQAAgK8AAIDIAAB8rwAABKAAHoCbAACAyAAAgMMAAIDDAACAwwAAgL4AAIDNAACAyAAAgMgAAIDIAACAzQAegMgAAIDNQACAzTgUgMMAAIC+aACAvoAAgL5wAIDDaACAw1gAgL4AAIC+AACAvgAAgL4AAIDDAACAlgAAgJEAAIC5ABSAhwAKgGQAFIBpABSAZAAAgL4AAIDNAACAvgAAgLkAAIC0AACAwwAAgL4AAIC0AACAwwAAgMMAAIDDAACAvgAAgLkAAIC0AACAtAgAgH0AAIB9AACAhwAAgKAAAICvAACAwwAAgMMAAIDIAACAwwAKgL4AFICqABSAwwAUgK8AHoCvAB6AuQAegLQAAIC5OACArzAAgKowPIC0MACAtBgogK8AAIClAACAPAAAgDwAAIA8AACAPAAAgDwAAIA8AACAPAAAgEsAAICbAACArwAAgLQAAIC0AB6AvgAAgL4AAIC+ABSAvgAAgL4AHoC0AACAtAAAgKAAAIB9AGSAjABkgKUAAIC+AACAtAAABK8AHoCWAACAyAAAgMgAAIDDAACAvgAAgL4AAIDIAACAyAAAgMMAAIDDABSAyAAegMNYAIC+4ACAubAogL4QMoDNoACAvvgAgGngAIB9+ACAeNAUgGkwAIC0AACApQAAgK8AAIC0AACAmwAAgIIAAIC5ABSAoAAKgGQAFIBfABSAZAAAgK8AAIDNAACAwwAAgLkAAIC5AACAwwAAgLkAAIC0AACAwwAAgMMAAIDDAACAvgAAgLQAAICvcACAqqgAgGQwAIBkAACAaQAAgGkAAIB4AACAoAAAgKoAFIC+AAqAyAAUgMMAAIC5AACAyAAegL4AKICvAB6AuQAegKo4AICq0ACApdAAgH3QAICH0ACAeJAKgJsAAICRAACAQQAAgDwAAIBGAACAQQAAgEYAAIBGAB6APAAAgFAAAICWAACArwAAgK8AAICqAACAuQAAgLQAAIC0AB6AvgAAgL4AFIC5AACAtAAAgKUAAICCAL6AkQCqgK8AAIC+AACAuQAUBLQACoCgAACAyAAAgMgAAIDDAACAvgAAgMMAAIDNAACAzQAAgMgAAIDIABSAwwAUgLRYAIDD2ACAuagAgLkQMoDIuB6Aw/gogEvgAIBk8ACAZMgAgF8oAICvAKCAlgAAgK8AAICbAACAkQAAgH0AAIDDAACArwAUgHgAFIB4AACAhwAUgLkAAIDI"},fg=0,Tl=0,Ur=!1,Kl=!1,Rl="";function EC(){let n=Uint8Array.from(atob(bC[de]),t=>t.charCodeAt(0)),e=new Ii(n,96,96,Ht);e.flipY=!0,e.generateMipmaps=!0,e.minFilter=vn,e.magFilter=Yt,e.needsUpdate=!0,qs.value=e,ia.value.set(0,0,1536,1)}async function pg(n,e,t){let i=n+"_"+e+".bin.gz";try{let s=await jt("web/stream/"+i);return SC(s,t[e+"_chunks"])}catch{return jt("web/data/"+i)}}async function jt(n,e=!1){let t=await Or(n);if(!t.ok)throw new Error("HTTP "+t.status+" "+n);let i=await t.arrayBuffer(),s=new Uint8Array(i,0,2),r=s[0]===31&&s[1]===139?new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))):new Response(i);return e?r.json():r.arrayBuffer()}pn.add(qn);var DC=(n,e=!0)=>new bs({color:n,roughness:1,metalness:0,flatShading:e,side:tn}),TC=new mr,Nr=document.createElement("div");Nr.id="maplabels";Lt.append(Nr);function FC(n){if(Nr.replaceChildren(),!Pe||n<540)return;Ke.updateMatrixWorld();let e=Lt.clientWidth,t=Lt.clientHeight,i=[],s=x("insideLine").checked&&window.areas?.[de]?window.areas[de].divs.map(r=>[r.name,...r.center]):[...Pe.labels];for(let[r,A,o]of s.sort((a,l)=>+(l[0]===vt.name)-+(a[0]===vt.name))){if(Un&&de==="NX"&&r!==vt.name||n<2400&&r!==vt.name&&Math.hypot(A-Be.target.x,o-Be.target.y)>n*.83)continue;let a=new an(A,o,11).project(Ke);if(a.z>1||a.z<0)continue;let l=(a.x+1)*e/2,c=(1-a.y)*t/2;if(l<55||l>e-75||c<55||c>t-88||l<Math.min(270,e*.48)&&c<(e<650?215:520)||i.some(([g,u])=>Math.abs(l-g)<85&&Math.abs(c-u)<44))continue;i.push([l,c]);let h=document.createElement("div");h.className="marker"+(r===vt.name?" primary":""),h.style.cssText="left:"+l+"px;top:"+c+"px",h.textContent=r,Nr.append(h)}}function qe(){Dl||(Dl=!0,requestAnimationFrame(()=>{Dl=!1;let n=Be.getAzimuthalAngle(),e=Ke.position.distanceTo(Be.target),t=[];pn.fog.near=Math.max(96,e*1.55),pn.fog.far=Math.max(395,e*3.8),x("needle").style.transform="rotate("+n*180/Math.PI+"deg)";let i=2*Math.tan(Ke.fov*Math.PI/360)*e/Lt.clientHeight,s=Math.pow(10,Math.floor(Math.log10(i*90)));s*5<=i*96?s*=5:s*2<=i*96&&(s*=2),x("scale").textContent=s>=1e3?s/1e3+" km":s+" m",x("scale").style.width=20+s/i+"px";let r=Math.min(1500,e*.68),A=An.shadow.camera;An.target.position.copy(Be.target),An.position.copy(Be.target).add(new an(r*.96,-r*.65,r*1.14)),Object.assign(A,{left:-r,right:r,top:r,bottom:-r,near:1,far:r*4+200}),A.updateProjectionMatrix();let o=e<1400;if(o){let a=[Math.round(Be.target.x/10),Math.round(Be.target.y/10),Math.round(e/10)].join(",");a!==An.userData.shadowTag&&(An.userData.shadowTag=a,St.shadowMap.needsUpdate=!0)}if(An.castShadow!==o&&(An.castShadow=o,St.shadowMap.needsUpdate=!0),Pe){let a=Be.target.x,l=Be.target.y,c={newyard:1700,detail:1500,suppdetail:1500,yard:1700,crown:2600,trim:3200,tree:9e3},h=g=>{let u=x("layers").querySelector("[data-layer="+g+"]");return!u||u.getAttribute("aria-pressed")==="true"};for(let[g,u]of Object.entries(me)){if(g==="backdrop"&&!h("ground")||!h(g)||g==="trim"&&!h("segment")||g==="crown"&&!h("tree")||g==="suppdetail"&&!h("detail")){u.visible=!1;continue}let p=c[g];u.visible=!p||e<=p,p&&u.visible&&t.push(g),g==="detail"&&me.build&&!me.build.visible&&(u.visible=!1),g==="suppdetail"&&me.supp&&!me.supp.visible&&(u.visible=!1);let C=Pe.core_r||2220;for(let f of u.children){let d=f.userData.core,w=(!Bn||f.userData.inCounty==null||!!(f.userData.inCounty&1))&&(!Un||!["build","supp","hold"].includes(g)||f.userData.inCounty>=2);f.visible=w&&(d==null||d===!0||e>1300||Math.max(Math.abs(a),Math.abs(l))+e*1.6>C)}}for(let g of["detail","suppdetail","yard","hold"])if(me[g])for(let u of me[g].children)u.castShadow=!1}if(Pe&&CI(e),rI(e),Fg(),Ln&&(Ln.visible=!x("landLegend").hidden),zC(e),document.body.classList.contains("noModels")){for(let[a,l]of Object.entries(me))["ground","backdrop"].includes(a)||(l.visible=!1);if(rn&&(rn.visible=!1),Ln&&(Ln.visible=!1),Ei)for(let a of[Ei,Yl,Jl])a.visible=!1;Ys.getContext("2d").clearRect(0,0,Lt.clientWidth,Lt.clientHeight),Nr.replaceChildren()}else FC(e);St.render(pn,Ke),window.__perf={triangles:St.info.render.triangles,calls:St.info.render.calls,dist:Math.round(e),lod:t}}))}Be.addEventListener("change",qe);function mg(){let n=Lt.clientWidth,e=Lt.clientHeight;St.setSize(n,e),Ke.aspect=n/e,Ke.updateProjectionMatrix(),qe()}mg();window.addEventListener("resize",mg);function Ll(n,e=!1){bt||(ct=""),$t(),ug=n;let[t,i,s,r]=vt.views[n];if(n)i==null&&([,i,s]=Pe.labels.find(A=>A[0]==t),r=1480);else{let[A,o,a,l]=Pe.ext;i=(A+a)*.5,s=(o+l)*.5,r=Math.max(l-o,(a-A)/Ke.aspect)*1.45,e=!0}n===3&&Rt&&!e?(Be.target.set(i,s,2),Ke.position.copy(Be.target).add(de==="LH"?new an(-42,-51,54):new an(-36,-46,49))):n===3&&!Rt?(Be.target.set(i,s,2),Ke.position.copy(Be.target).add(de==="LH"?new an(-58,-45,28):new an(-57,-39,26))):(Be.target.set(i,s,0),Ke.position.set(i+(e?0:r*.1),s-(e?1e-5:r*(Rt?.57:.72)),r*(e?1:Rt?.8:.65))),Be.update(),bt||Nn(),document.querySelectorAll("#views button").forEach((A,o)=>A.classList.toggle("on",n===o)),qe()}function Wl(){Rl="",++Pl;let n=oi.ground;if(!n)return;let e=++Tl;n.map||(n.color.set(10328435),n.needsUpdate=!0),Ur=!!n.map;let t=s=>{if(e!==Tl||oi.ground!==n){s.dispose();return}s.colorSpace=Pt,s.anisotropy=4,n.map?.dispose(),n.map=s,n.color.set(16777215),n.needsUpdate=!0,Ur=!0,qe(),x("compare").open&&Gn()};TC.load(Vl.img[wn],t,void 0,()=>{e===Tl&&(Ur=!1,qe())}),x("caption").textContent="Sentinel-2 \xB7 "+vt.dates[wn]+" \xB7 10 m / \u5916\u56F4 40 m";let i="\u975E\u5546\u4E1A\u7814\u7A76 \xB7 \u9AD8\u5EA6\u4E0E\u5916\u89C2\u4E3A\u4F30\u7B97";x("source").textContent=i+"\u3000\xB7\u3000\u68C0\u7D22\u8303\u56F4\u542B\u90BB\u533A\u3000\xB7\u3000"+Pe.epsg}function RC(){jl(),$t(),qn.traverse(n=>{n.geometry?.dispose(),n.userData?.key==="context"&&n.material?.map?.dispose(),(n.userData?.key==="ortho"||n.userData?.key==="areaRef"||n.userData?.key==="context"||n.userData?.key==="admin"||n.userData?.key==="hull")&&(n.material?.map?.dispose(),n.material?.dispose())});for(let n of Object.values(oi))n.map?.dispose(),n.dispose();qn.clear(),me={},oi={},Wt=null,Pe=null,dg=null,Ei=null,Un=!1,Bn=!1,ea=!1,x("bgstatus")&&(x("bgstatus").hidden=!0)}var LC=Float32Array.from({length:256},(n,e)=>e<11?e/3294.6:Math.pow((e/255+.055)/1.055,2.4));function PC(n,e,t){if(oi[e])return oi[e];let i=oi[e]=DC({ground:16777215,segment:10198420,gap:15769927,bridge:13879216,water:3766910,tree:5797952}[e]||14537924,n!=="tree");if(t&&(i.vertexColors=!0,i.color.set(16777215),n==="crown"&&(i.flatShading=!1)),n==="newyard"&&i.color.setRGB(.87,.86,.84),n==="water"&&(i.roughness=.31,i.color.set(3432280)),i.customProgramCacheKey=()=>n,["ground","build","tree","crown","segment","water","yard","supp"].includes(n)){let s={ground:.28,build:.145,yard:.32,supp:.15,tree:.29,crown:.53,segment:.15,water:.15}[n],r=n==="ground"?1.4:n==="water"?2.5:5.2,A=n==="build"||n==="supp";i.customProgramCacheKey=()=>A?n+"_fac2":n,i.onBeforeCompile=o=>{o.uniforms.uFacade=Ql,A?o.vertexShader=`attribute vec4 aFac;
varying vec3 vP;
varying vec3 vN;
varying vec4 vFac;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vP=position; vN=normal; vFac=aFac;`):o.vertexShader=`varying vec3 vP;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vP=position;`);let a=A?`
uniform float uFacade;
varying vec3 vN;
varying vec4 vFac;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float boxMask(float u,float v,float l,float r,float b,float t,float au,float av){
 return (smoothstep(l-au,l+au,u)-smoothstep(r-au,r+au,u))*(smoothstep(b-av,b+av,v)-smoothstep(t-av,t+av,v));
}
vec3 applyFacade(vec3 col,vec3 p,vec3 nrm,vec4 fac){
 float om=(fac.z>-500.?smoothstep(512.,524.,max(abs(p.x),abs(p.y))):1.)*uFacade;
 if(om<.005)return col;
 // \u5899\u9762\uFF1A\u7531\u7CBE\u786E\u9010\u9762\u9876\u70B9\u5C5E\u6027 aFac = (uBay, vFloor, hAboveBase, signedEaveH) \u9A71\u52A8\uFF0C\u5F7B\u5E95\u65E0 dFdx/dFdy \u6296\u52A8\u4E0E\u62D0\u89D2\u88C1\u5207
 if(fac.z>-500.){
  float rule=floor(max(0.,fac.x)/64.);float uBay=fac.x-rule*64.,vFl=fac.y,h=fac.z,ehRaw=fac.w;
  float ind=step(ehRaw,-.01);
  float eh=abs(ehRaw);
  float au=max(.004,fwidth(uBay)*.65);
  float av=max(.004,fwidth(vFl)*.65);
  float ah=max(.01,fwidth(h)*.65);
  vec3 res=col*(1.+.14*(nz(vec3(p.xy*.44,p.z*.14))-.5));
  // 1) \u5899\u811A\u52D2\u811A (0..0.36m)
  float plinth=1.-smoothstep(.34-ah,.38+ah,h);
  res=mix(res,col*.58,plinth*om);
  // 2) \u6A90\u53E3\u538B\u6761\u4E0E\u9876\u7EBF (eh-0.16..eh)
  if(eh>.5){
   float eave=smoothstep(eh-.18-ah,eh-.14+ah,h)*(1.-smoothstep(eh-.01,eh+.06+ah,h));
   float corn=smoothstep(eh-.30-ah,eh-.26+ah,h)*(1.-smoothstep(eh-.17-ah,eh-.13+ah,h));
   res=mix(res,col*.86,corn*.85*om);
   res=mix(res,vec3(.16,.12,.09),eave*.92*om);
  }
  // 3) \u7A97\u6D1E\u4E0E\u5C42\u95F4\u7EBF\uFF08\u4EC5\u5728\u6EE1\u8DB3\u6700\u5C0F\u9762\u5BBD/\u6A90\u9AD8\u4E14\u4F4D\u4E8E\u6A90\u53E3\u4E0B\u65B9\u65F6\u7ED8\u5236\uFF0C\u7EDD\u4E0D\u4FB5\u5165\u5C71\u5899\u4E09\u89D2\u6216\u62D0\u89D2\uFF09
  if(uBay>=0.&&eh>2.2&&h>.36&&h<eh-.20){
   float u=fract(uBay),v=fract(vFl);
   float flIdx=floor(vFl),bayIdx=floor(uBay);
   float wf=om*(1.-smoothstep(.10,.42,max(fwidth(uBay),fwidth(vFl))));
   if(wf>.005){
    // \u6C34\u5E73\u5C42\u95F4\u8170\u7EBF\uFF08\u4E8C\u5C42\u53CA\u4EE5\u4E0A\u4EA4\u754C\u5904\uFF09
    if(vFl>.85){
     float band=1.-smoothstep(.02,.055+av,min(v,1.-v));
     res=mix(res,col*.82,band*.75*wf);
    }
    if(ind>.5){
     // \u5DE5\u4E1A\u5382\u623F/\u5927\u8DE8\u5EA6\u4ED3\u5E93\uFF1A\u9AD8\u4FA7\u91C7\u5149\u957F\u7A97 + \u7B80\u6D01\u67F1\u8DDD\u7AD6\u7EBF
     float pil=1.-smoothstep(.018,.042+au,min(u,1.-u));
     res=mix(res,col*.88,pil*.45*wf);
     float frm=boxMask(u,v,.14,.86,.57,.85,au,av);
     float gls=boxMask(u,v,.17,.83,.60,.82,au,av);
     float sill=boxMask(u,v,.12,.88,.545,.585,au,av);
     float mull=(1.-smoothstep(.010,.024+au,abs(u-.50)))*gls;
     vec3 gCol=vec3(.042,.065,.088);
     gCol*=1.-.28*smoothstep(.74,.82,v);
     res=mix(res,vec3(.55,.51,.42),frm*.90*wf);
     res=mix(res,vec3(.80,.76,.66),sill*.92*wf);
     res=mix(res,gCol,gls*.96*wf);
     res=mix(res,vec3(.36,.36,.33),mull*.85*wf);
    }else{
     // \u5E38\u89C4\u6C11\u5B85/\u57CE\u9547\u697C\u623F\uFF1A\u5BF9\u9F50 geometry.py \u6BD4\u4F8B\u4E0E\u8272\u677F
     float rnd=h21(vec2(bayIdx,flIdx)+floor(p.xy*.02)*13.7);
     float isDoor=step(.5,1.-flIdx)*step(.5,1.-bayIdx)*step(2.4,eh)*step(.5,h21(floor(p.xy*.05)+nrm.xy*7.1));
     if(rule>1.5)isDoor=step(2.5,rule)*(1.-step(.5,abs(rule-3.-bayIdx)))*(1.-step(.5,flIdx));float vb=mix(.29,.05,isDoor),vt=.78;
     float frm=boxMask(u,v,.235,.765,vb-.03,vt+.03,au,av);
     float sill=boxMask(u,v,.215,.785,vb-.045,vb+.005,au,av)*(1.-isDoor);
     float gls=boxMask(u,v,.265,.735,vb,vt,au,av);
     float mull=(1.-smoothstep(.010,.024+au,abs(u-.50)))*gls;
     float tran=(1.-smoothstep(.010,.024+av,abs(v-.66)))*gls*(1.-isDoor);
     float topPane=smoothstep(.66-av,.66+av,v)*gls*(1.-isDoor);
     vec3 gCol=mix(vec3(.032,.048,.062),vec3(.074,.108,.138),step(.38,rnd));
     if(rnd>.84)gCol=vec3(.17,.14,.10);
     gCol=mix(gCol,vec3(.12,.17,.21),topPane*.55);
     if(isDoor>.5)gCol=vec3(.095,.046,.032);
     gCol*=1.-.30*smoothstep(vt-.08,vt,v);
     res=mix(res,vec3(.56,.52,.41),frm*.90*wf);
     res=mix(res,vec3(.82,.77,.66),sill*.94*wf);
     res=mix(res,gCol,gls*.97*wf);
     res=mix(res,vec3(.34,.34,.31),max(mull,tran)*.88*wf);
    }
   }
  }
  return res;
 }
 // \u5C4B\u9876\uFF1A\u4F7F\u7528\u9876\u70B9\u7CBE\u786E\u6CD5\u7EBF vN\uFF08\u65E0 dFdx/dFdy \u6296\u52A8\uFF09\u7ED8\u5236\u74E6\u7F1D\u6216\u5E73\u9876\u4F38\u7F29\u7F1D
 float nl=length(nrm);
 if(nl<.01)return col;
 vec3 fn=nrm/nl;
 float az=abs(fn.z);
 if(az>=.30&&az<.992){
  vec2 sd=normalize(fn.xy),rd=vec2(-sd.y,sd.x);
  float ut=dot(p.xy,rd)/.63,vc=dot(p.xy,sd)/.36;
  float tf=om*(1.-smoothstep(.14,.55,max(fwidth(ut),fwidth(vc))));
  if(tf<.005)return col;
  float seam=1.-smoothstep(.04,.16,min(fract(ut),1.-fract(ut)));
  float course=1.-smoothstep(.04,.18,fract(vc));
  float lip=.062*cos(ut*6.283185)*tf;
  float stain=h21(floor(vec2(ut,vc)))-.5;
  float band=sin(ut*6.283185*3.);
  col*=1.+.058*band*tf+.09*(nz(vec3(p.xy*.37,1.))-.5);
  return col*(1.+lip+(.09*stain-.235*seam-.13*course)*tf);
 }else if(az>=.992){
  float ux=p.x/4.8,uy=p.y/4.8;
  float ff=om*(1.-smoothstep(.10,.48,max(fwidth(ux),fwidth(uy))));
  float grid=max(1.-smoothstep(.01,.04,min(fract(ux),1.-fract(ux))),1.-smoothstep(.01,.04,min(fract(uy),1.-fract(uy))));
  return col*(1.-.115*grid*ff+.08*(h21(floor(vec2(ux,uy)))-.5)*ff);
 }
 return col;
}
`:"",l=A?`
diffuseColor.rgb=applyFacade(diffuseColor.rgb,vP,vN,vFac);`:"";o.fragmentShader=`varying vec3 vP;
float pick(vec3 p){p=fract(p*0.1031);p+=dot(p,p.zyx+33.33);return fract((p.x+p.y)*p.z);}
float nz(vec3 p){vec3 a=floor(p);vec3 f=fract(p);f=f*f*(3.-2.*f);return mix(mix(pick(a),pick(a+vec3(1,0,0)),f.x),mix(pick(a+vec3(0,1,0)),pick(a+vec3(1,1,0)),f.x),f.y);}
`+a+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 pp=vec3(vP.x+vP.z*.03,vP.y+vP.z*.57,vP.z*.1)*`+r.toFixed(2)+";float fade=1.-smoothstep(0.55,4.,length(fwidth(pp)));float nA=nz(pp*.23)*.42+nz(pp)*.32+nz(pp*4.)*.26;diffuseColor.rgb*=1.+(nA-.5)*"+(s*2.5).toFixed(3)+"*fade;"+l),eI(o,n)}}if(sn&&["b0","b1","b2","supp"].includes(e)){let s=e==="supp"?1:Number(e[1]);i.vertexColors=!1,i.color.set($o[s])}return i}function UC(n,e,t,i,s){let r=new Float32Array(t*4);for(let o=0;o<t;o++)r[o*4+2]=-999;let A=e.length/3;for(let o=0;o+1<A;){let a=e[o*3],l=e[o*3+1],c=e[o*3+2],h=e[(o+1)*3],g=e[(o+1)*3+1],u=e[(o+1)*3+2];if(a===h&&c===g){let p=n[3*a],C=n[3*a+1],f=n[3*a+2],d=n[3*l],w=n[3*l+1],B=n[3*l+2],v=n[3*c],D=n[3*c+1],E=n[3*c+2],b=n[3*u],U=n[3*u+1],_=n[3*u+2];if(Math.abs(f-B)<.05&&Math.hypot(v-d,D-w)<.05&&Math.hypot(b-p,U-C)<.05&&E>B+.3&&_>f+.3){let y=Math.hypot(d-p,w-C),F=Math.min(f,B)+.2,H=Math.min(E,_)-F,V=f-F,q=B-F,Y=E-F,K=_-F,j=-1,O=3.35,re=H;if(y>=24&&y<=180&&H<=7.5&&H>=3)j=Math.max(4,Math.min(40,Math.round(y/5))),O=H,re=-H;else if(y>=4.2&&H>=2.38&&H<=30&&y<=85){let W=Math.max(1,Math.round(H/3.35));O=H/W,j=Math.max(1,Math.min(20,Math.round(y/3.35))),re=H}let Ce=(W,J,ge)=>{let Ee=W*4;r[Ee]=J,r[Ee+1]=ge/O,r[Ee+2]=ge,r[Ee+3]=re},Oe=i?.[s[o]]||0;Oe===1&&(j=-1);let $e=Oe*64,it=j<0?-1:$e,Ye=j<0?-1:j+$e;Ce(a,it,V),Ce(l,Ye,q),Ce(c,Ye,Y),Ce(u,it,K),o+=2;continue}}o++}return new It(r,4)}function ql(n,e){let t=n.layer,i=n.key;if(!me[t]){let h=new un;qn.add(h),me[t]=h}let s=new Float32Array(e,n.start,n.n*3),r=new Uint32Array(e,n.start+n.n*12,n.f*3),A=new Nt;A.setAttribute("position",new It(s,3)),A.setIndex(new It(r,1)),A.computeVertexNormals(),(t==="build"||t==="supp")&&A.setAttribute("aFac",UC(s,r,n.n,Lg[t],new Uint32Array(e,n.faces,n.f)));let o=n.colors!=null;if(o){let h=new Uint8Array(e,n.colors,n.n*3),g=new Float32Array(h.length);for(let u=0;u<g.length;u++)g[u]=LC[h[u]];A.setAttribute("color",new It(g,3))}if(t==="ground"){let[h,g,u,p]=Pe.ext,C=new Float32Array(n.n*2);for(let f=0;f<n.n;f++)C[2*f]=(s[3*f]-h)/(u-h),C[2*f+1]=(s[3*f+1]-g)/(p-g);A.setAttribute("uv",new It(C,2))}let a=PC(t,i,o),l=new Tt(A,a);l.castShadow=["inferred","newyard","build","tree","bridge","crown","detail","supp","suppdetail","yard","hold"].includes(t),l.receiveShadow=!0;let c=n.faces!=null?new Uint32Array(e,n.faces,n.f):[];l.userData={key:i,core:n.core,inCounty:n.inCounty,faces:c},me[t].add(l)}async function NC(n,e){try{let t=await Or("\u6570\u636E/"+n+"_admin.json").then(r=>{if(!r.ok)throw 0;return r.json()});if(n!==de||e!==yt)return;dg=t;let i=new un,s=0;for(let r of t.boundaries||[]){let A=new ii({color:r.color||"#d94f30",transparent:!0,opacity:r.target?.95:.7});for(let o of r.lines||[]){let a=new Nt().setFromPoints(o.map(c=>new an(c[0],c[1],c[2]))),l=new ws(a,A);l.renderOrder=5,l.userData={key:"admin"},i.add(l),s++}}if(s&&(qn.add(i),me.admin=i,!x("layers").querySelector("[data-layer=admin]"))){let r=document.createElement("button");r.className="row",r.dataset.layer="admin",r.setAttribute("aria-pressed","false"),r.innerHTML='<u class="dot" style="background:#d94f30"></u>\u53BF\u754C\u53C2\u8003<span>DataV</span><i></i>',r.onclick=()=>{let A=me.admin;A.visible=A.visible===!1,r.setAttribute("aria-pressed",A.visible),qe()},x("layers").append(r)}qe()}catch{}}function Cg(){let n=x("layers")?.querySelector("[data-layer=detail]"),e=!n||n.getAttribute("aria-pressed")==="true";Ql.value=e?sn?.22:1:0}function Ig(){let n=x("layers").querySelector("[data-layer=detail]");me.detail&&me.build&&(me.detail.visible=me.build.visible&&(!n||n.getAttribute("aria-pressed")==="true")),me.suppdetail&&me.supp&&(me.suppdetail.visible=me.supp.visible&&(!n||n.getAttribute("aria-pressed")==="true")),me.crown&&me.tree&&(me.crown.visible=me.tree.visible),me.trim&&me.segment&&(me.trim.visible=me.segment.visible),Cg()}function ta(){if(!Wt)return;QC(),_g();let n=Un?Wt.filter(e=>!e[29]&&e[35]):Bn?Wt.filter(e=>!e[29]&&e[30]===1):Wt.filter(e=>!e[29]);x("legend").innerHTML=gg.map((e,t)=>'<div class="row"><u class="dot" style="background:'+$o[t]+'"></u>'+e+"<b>"+pt(n.filter(i=>i[8]===t).length)+"</b></div>").join("")}function HC(n){Ei=null,Un=!1,NC(de,n);let e=Pe.stats,t=Pe.admin_stats;hI(),oI(n),sn=!1,Ql.value=1,Bn=!1,wn=0,x("verify").classList.remove("on"),x("verify").textContent="\u67E5\u770B\u9AD8\u5EA6\u5DEE\u5F02",x("legend").hidden=!0;let i=x("countyFilter");t&&t.neighbor_bfp>0?(i.hidden=!1,i.classList.remove("on"),i.textContent="\u4EC5\u663E"+t.target_county+"\u5185\uFF08\u9690\u85CF\u90BB\u53BF\uFF09"):i.hidden=!0,x("place").textContent=vt.name,x("region").textContent=vt.reg,t&&t.neighbor_bfp>0?x("summary").innerHTML=t.target_county+"\u5185 "+pt(t.target_bfp)+" \u680B\uFF08"+t.target_pct+"%\uFF09<br>\u90BB\u53BF\u8FC7\u6E21\u5E26 "+pt(t.neighbor_bfp)+" \u680B \xB7 \u9547\u754C\u5F85\u6838":x("summary").innerHTML="\u4E2D\u5FC3 1 km\xB2\u3000"+pt(e.core)+" \u4E2A\u57FA\u51C6\u4F53\u5757<br>100% \u4F4D\u4E8E"+(t?.target_county||"\u76EE\u6807\u53BF")+" \xB7 \u6751\u754C\u5F85\u6838",x("views").replaceChildren(),vt.views.forEach(([A],o)=>{let a=document.createElement("button");a.textContent=A,a.onclick=()=>{o===0&&Si(!1),Ll(o)},x("views").append(a)}),x("layers").replaceChildren();for(let[A,o,a,l]of[["build","\u57FA\u51C6\u4F53\u5757","#bd9573",e.source-e.hold],["supp","\u8865\u5145\u4F53\u5757","#938778",e.supp],["segment","\u9053\u8DEF\u5206\u6BB5","#959d94",e.segment],["bridge","\u6865\u6881","#b6a989",e.bridge],["water","\u6C34\u7CFB","#377e83",e.water],["detail","\u95E8\u7A97\u4E0E\u5C4B\u6A90","#a39281","\u63A8\u6F14"],["yard","\u9662\u5730\u4E0E\u77EE\u5899","#b19681","\u63A8\u6F14"],["hold","\u7591\u4F3C\u51B2\u7A81","#a56147",e.hold],["gap","\u5F85\u6838\u8F6E\u5ED3","#d69647",e.gap],["tree","\u6811\u51A0\u9AD8\u5EA6","#719050","CHM"],["ground","\u5E95\u56FE\u4E0E\u5730\u5F62","#aab382","DSM"]]){if(!me[A])continue;let c=document.createElement("button");c.className="row",c.dataset.layer=A,c.setAttribute("aria-pressed","true"),c.innerHTML='<u class="dot" style="background:'+a+'"></u>'+o+"<span>"+pt(l)+"</span><i></i>",c.onclick=()=>{let h=me[A];h.visible=c.getAttribute("aria-pressed")!=="true",c.setAttribute("aria-pressed",h.visible),(A==="build"||A==="supp"||A==="hold")&&$t(),St.shadowMap.needsUpdate=!0,Ig(),qe()},x("layers").append(c)}ta(),x("tip").textContent="\u70B9\u9009\u623F\u5C4B\u67E5\u770B\u65B0\u65E7\u4F30\u9AD8\u4E0E\u5C4B\u9762\u5224\u65AD\u3002\u89C6\u89D2\u4E0E\u6295\u5F71\u53EF\u80FD\u5BFC\u81F4\u5C40\u90E8\u9519\u4F4D\u3002";let s=x("layers").querySelector("[data-layer=gap]");s&&s.click();let r=x("layers").querySelector("[data-layer=hold]");r&&r.click(),OC(),JC(n),qC(n),II(n),pI(n),Wl(),Ll(new URLSearchParams(location.search).get("view")==="near"?3:1),Xl(innerWidth<650)}function Xl(n){x("layers").hidden=x("checks").hidden=n,x("arrow").textContent=n?"\u2304":"\u2303"}x("collapse").onclick=()=>Xl(!x("layers").hidden);function GC(n){console.error(n),x("loading").hidden=!1,x("loading").innerHTML='\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u4F7F\u7528\u65B0\u7248 Chrome \u6216 Edge \u6253\u5F00\u3002<br><a href="\u6A21\u578B/'+de+'.png">\u67E5\u770B\u6E32\u67D3\u56FE</a>',bt=!1}async function kC(n,e){let t=await Or("web/data/"+n+"_meta.json");if(!t.ok)return!1;let i=await t.json();if(e!==yt)return!0;let[s,r,A]=await Promise.all([vI(n),pg(n,"core",i),jt("web/data/"+n+"_rows_core.json.gz",!0)]);if(e!==yt)return!0;RC(),Pe=i,Wt=A,Lg=s;for(let o of[...Pe.fine_chunks||[],...Pe.core_chunks||[],...Pe.outer_chunks||[]])if(!me[o.layer]){let a=new un;qn.add(a),me[o.layer]=a}for(let o of Pe.core_chunks||[])ql(o,r);return HC(e),x("loading").hidden=!0,bt=!1,XC(n,e),!0}async function yg(n){if(!Ag[n]||bt||n===de&&Pe&&x("loading").hidden)return;de&&de!==n&&(ct="",document.body.classList.contains("noModels")&&x("onlyPhoto").click()),bt=!0;let e=++yt;de=n,vt=Ag[de],x("loading").hidden=!1,x("bgstatus").hidden=!0,x("loading").textContent="\u6B63\u5728\u8BFB\u53D6"+vt.name+"\u7684\u5730\u5F62\u4E0E\u5EFA\u7B51\u2026",document.querySelectorAll("[data-k]").forEach(t=>t.classList.toggle("on",t.dataset.k===de)),Vl={img:[0,1].map(t=>"web/data/"+de+"_s2_"+t+".jpg")},Rt&&wg().catch(()=>{}),fg=performance.now();try{if(!await kC(n,e))throw Error("\u8BFB\u53D6\u573A\u666F\u7D22\u5F15\u5931\u8D25");AI()}catch(t){GC(t)}}document.querySelectorAll("[data-k]").forEach(n=>n.onclick=()=>yg(n.dataset.k));x("verify").onclick=()=>{if(!(!Pe||bt)){sn=!sn,Cg(),x("legend").hidden=!sn,x("verify").classList.toggle("on",sn),x("verify").textContent=sn?"\u8FD4\u56DE\u81EA\u7136\u914D\u8272":"\u67E5\u770B\u9AD8\u5EA6\u5DEE\u5F02";for(let n=0;n<4;n++){let e=oi[n===3?"supp":"b"+n];e&&(e.vertexColors=!sn,e.color.set(sn?$o[n===3?1:n]:16777215),e.needsUpdate=!0)}_g(),x("tip").textContent=sn?"\u7EDF\u8BA1\u9ED8\u8BA4\u4F53\u5757\uFF0C\u7591\u4F3C\u51B2\u7A81\u53E6\u5217\u3002\u7EA2\u8272\u8868\u793A\u4F30\u9AD8\u51B2\u7A81\u6216\u9700\u8981\u590D\u6838\u3002":"\u70B9\u9009\u623F\u5C4B\u67E5\u770B\u65B0\u65E7\u4F30\u9AD8\u4E0E\u5C4B\u9762\u5224\u65AD\u3002\u89C6\u89D2\u4E0E\u6295\u5F71\u53EF\u80FD\u5BFC\u81F4\u5C40\u90E8\u9519\u4F4D\u3002",qe()}};x("countyFilter").onclick=()=>{let n=Pe?.admin_stats;n&&(Un&&Si(!1),Bn=!Bn,$t(),x("countyFilter").classList.toggle("on",Bn),x("countyFilter").textContent=Bn?"\u5DF2\u9690\u85CF\u90BB\u53BF\u8FC7\u6E21\u5E26\uFF08\u70B9\u51FB\u6062\u590D\uFF09":"\u4EC5\u663E"+n.target_county+"\u5185\uFF08\u9690\u85CF\u90BB\u53BF\uFF09",ta(),qe())};x("season").onclick=()=>{!Pe||bt||(x("landLegend").hidden||x("land").click(),Rt&&$l(!1),wn=1-wn,Wl(),qe())};function na(n,e,t=1){let i=Ke.position.clone().sub(Be.target),s=Tr.clamp(i.length()*t,40,95e3);Ke.position.copy(Be.target).add(new an(Math.sin(n)*Math.sin(e)*s,-Math.cos(n)*Math.sin(e)*s,Math.cos(e)*s)),Be.update(),qe()}x("plus").onclick=()=>na(Be.getAzimuthalAngle(),Be.getPolarAngle(),.62);x("minus").onclick=()=>na(Be.getAzimuthalAngle(),Be.getPolarAngle(),1.6);x("north").onclick=()=>na(0,Be.getPolarAngle());x("plan").onclick=()=>na(Be.getAzimuthalAngle(),Be.getPolarAngle()<.1?.85:1e-5);x("home").onclick=()=>{!Pe||bt||($t(),Ll(1))};var Go;Ws.addEventListener("pointerdown",n=>{Go=[n.clientX,n.clientY]});function $t(){fn&&(fn.removeFromParent(),fn.geometry.dispose(),fn.material.dispose(),fn=null),x("detail").hidden=!0,qe()}Ws.addEventListener("pointerup",n=>{if(bt||!Go||n.button!==0||Math.hypot(n.clientX-Go[0],n.clientY-Go[1])>4||!Pe||!me.build)return;let e=Ws.getBoundingClientRect(),t=new vr;t.setFromCamera(new Le((n.clientX-e.left)/e.width*2-1,1-(n.clientY-e.top)/e.height*2),Ke);let i=t.intersectObjects([me.inferred,me.build,me.supp,me.hold].filter(b=>b?.visible).flatMap(b=>b.children.filter(U=>U.visible)),!1)[0];if($t(),!i){ct="",Nn();return}if(i.object.userData.key==="inferred")return oa(on.find(b=>b.start<=i.faceIndex&&b.end>i.faceIndex),!1);let s=i.object,r=s.userData.faces[i.faceIndex],A=Wt.find(b=>!!b[29]==(s.userData.key==="hold")&&!!b[28]==(s.userData.key==="supp")&&b[10]<=r&&b[11]>r);if(!A)return;let[o,a,l,c,h,g,u,p,C,f,d,w]=A,B=s.geometry.index.array,v=s.geometry.attributes.position.array,D=[];for(let b=Math.max(0,i.faceIndex-(r-d));b<Math.min(s.userData.faces.length,i.faceIndex+w-r);b++)if(s.userData.faces[b]>=d&&s.userData.faces[b]<w)for(let U=0;U<3;U++){let _=B[b*3+U]*3;D.push(v[_],v[_+1],v[_+2])}let E=new Nt;E.setAttribute("position",new Ut(D,3)),fn=new Tt(E,new Ci({color:16761703,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,side:tn})),pn.add(fn),ec(A),qe()});async function Or(n){let e=/(_core\.|_meta\.json|terrain\/(LH|NX)\.json)/.test(n)?"high":/(_fine\.|_TCI|_outer\.)/.test(n)?"low":"auto";return fetch(n+(n.includes("terrain/")?"?v=9":"?v=7"),{priority:e})}var Un=!1,Ei,Yl,Jl;function Fl(n,e,t,i){let s=[];for(let o of n)for(let a=1;a<o.length;a++)s.push(...o[a-1],6,...o[a],6);let r=new Nt;r.setAttribute("position",new Ut(s,3));let A=new zi(r,new ii({color:e,transparent:!0,opacity:t,depthTest:!1,depthWrite:!1}));return A.renderOrder=i,A.userData.key="areaRef",qn.add(A),A}function Rr(n){ct="",Nn(),$t();let[e,t,i,s]=n,r=Lt.clientWidth,A=Lt.clientHeight,o=r>820?260:0,a=Math.min(94e3,1.48*Math.max((s-t)*A/Math.max(180,A-135),(i-e)/Ke.aspect*r/(r-o))),l=(e+i)/2-o*.37*a/A,c=(t+s)/2-.03*a;Be.target.set(l,c,0),Ke.position.set(l,c-a*1e-5,a),Be.update(),document.querySelectorAll("#views button").forEach(h=>h.classList.remove("on")),qe()}function Si(n){Un=n,St.shadowMap.needsUpdate=!0,$t();let e=window.areas[de];x("onlyArea").setAttribute("aria-pressed",String(n)),x("onlyArea").textContent=n?"\u6062\u590D\u5468\u8FB9\u5EFA\u7B51":"\u53EA\u770B\u8303\u56F4\u5185\u5EFA\u7B51",x("download").href="\u6A21\u578B/"+de+"_\u8303\u56F4\u5185\u5EFA\u7B51.glb?v=7",x("download").download=vt.name+"-\u5EFA\u7B51\u4E0E\u9662\u843D.glb",x("download").title="\u4E0B\u8F7D"+vt.name+"\u53C2\u8003\u8303\u56F4\u5185\u53EF\u89C1\u5EFA\u7B51\uFF0C\u4E0D\u542B\u73AF\u5883\u548C\u7ACB\u9762\u88C5\u9970",n&&Bn&&x("countyFilter").click(),ta(),qe()}function OC(){let n=window.areas[de];x("scopebox").open=!1,x("info").scrollTop=0,Ei=Fl(n.target,10420185,.98,101),Yl=Fl(n.divs.flatMap(t=>t.rings),16316122,.69,99),Jl=Fl(n.extra,16757591,.98,100),x("summary").innerHTML="<strong>"+pt(n.visible)+"</strong> \u4E2A\u53EF\u89C1\u4F53\u5757\u3000"+n.area+" km\xB2<br>\u7814\u7A76\u53C2\u8003\u8303\u56F4 \xB7 \u542B\u8865\u5145\u4F53\u5757",x("areaview").textContent=de==="LH"?"\u5168\u9547":"\u5168\u6751",x("areaview").onclick=()=>{Si(!0),x("district").value="",x("refline").checked=!0,Rr(n.bbox)},x("onlyArea").onclick=()=>Si(!Un),x("othername").textContent=n.extraTitle;let e=x("district");e.replaceChildren(new Option("\u5B9A\u4F4D\u6751\u5C45 \xB7 "+n.divs.length+" \u5904","")),n.divs.forEach((t,i)=>e.add(new Option(t.name,String(i)))),e.onchange=()=>{if(e.value==="")return;Si(!1),x("insideLine").checked=!0;let t=n.divs[Number(e.value)];Rr(t.bbox)},x("refline").checked=!0,x("insideLine").checked=!1,x("otherline").checked=!1;for(let t of["refline","insideLine","otherline"])x(t).onchange=qe;x("contextView").textContent=de==="LH"?"\u5BF9\u7167\u4E24\u79CD\u9547\u57DF\u8303\u56F4":"\u4E1C\u91CC\u5E84\u9547\u5168\u8C8C",x("contextView").onclick=()=>{if(Si(!1),x("otherline").checked=!0,x("refline").checked=!0,de==="NX")x("insideLine").checked=!0,Rr(n.townbox);else{let t=[...n.target,...n.extra].flat(),i=t.map(r=>r[0]),s=t.map(r=>r[1]);Rr([Math.min(...i),Math.min(...s),Math.max(...i),Math.max(...s)])}},Si(!1)}function zC(n){!Ei||!Pe||(KC(n),Ei.visible=x("refline").checked,Yl.visible=x("insideLine").checked,Jl.visible=x("otherline").checked)}var Pl=0;async function VC(){let n=(de==="LH"?["LH_TCI_oct","LH_TCI"]:["NX_TCI","NX_TCI_nov"])[wn],e=++Pl,t=yt,i=window.backdrops[n];if(i)try{let s=await jt("web/data/"+n+".bin.gz");if(t!==yt||e!==Pl||!Pe)return;let r=new Ii(new Uint8Array(s),i.w,i.h,Ht);r.flipY=!0,r.colorSpace=Pt,r.generateMipmaps=!0,r.minFilter=Ya,r.magFilter=Yt,r.needsUpdate=!0;let[A,o,a,l]=i.ext;if(me.backdrop){for(let g of me.backdrop.children)g.material.map?.dispose(),g.material.dispose(),g.geometry.dispose();me.backdrop.removeFromParent()}let c=new un;me.backdrop=c,qn.add(c);let h=new Tt(new Vi(a-A,l-o),new bs({map:r,roughness:1,alphaTest:.5}));h.position.set((a+A)/2,(o+l)/2,-75),h.userData.key="context",c.add(h),qe()}catch(s){console.warn("\u5916\u56F4\u5F71\u50CF\u52A0\u8F7D\u5931\u8D25",s)}}function QC(){if(!Pe)return;let n=window.areas[de],e=Pe.stats,t=Un?[n.base-n.hold,n.supp,n.hold]:[e.source-e.hold,e.supp,e.hold];if(Bn){let s=Pe.admin_stats.by_county[Pe.admin_stats.target_county];t=[s.visible,s.supp,s.hold]}for(let[s,r]of["build","supp","hold"].entries()){let A=x("layers").querySelector("[data-layer="+r+"] span");A&&(A.textContent=pt(t[s]))}let i=x("summary");i.innerHTML=Un?"<strong>"+pt(n.visible)+"</strong> \u4E2A\u8303\u56F4\u5185\u4F53\u5757\u3000"+n.area+" km\xB2<br>\u53C2\u8003\u754C\u7B5B\u9009\u4E2D \xB7 \u542B\u8865\u5145\u4F53\u5757":Bn?"<strong>"+pt(t[0]+t[1])+"</strong> \u4E2A\u53BF\u5185\u4F53\u5757<br>\u6309\u53BF\u754C\u7B5B\u9009 \xB7 \u542B\u8865\u5145\u4F53\u5757":"<strong>"+pt(n.visible)+"</strong> \u4E2A\u8303\u56F4\u5185\u4F53\u5757\u3000"+n.area+" km\xB2<br>\u7814\u7A76\u53C2\u8003\u8303\u56F4 \xB7 \u5F53\u524D\u663E\u793A\u5468\u8FB9"}function _g(){for(let n of["build","supp"]){if(!me[n])continue;let e=n==="supp";for(let s of me[n].children)s.material&&(s.material.vertexColors||(s.material.vertexColors=!0,s.material.needsUpdate=!0),s.material.color.set(16777215));let t;if(sn){let s=0;for(let r of Wt)!r[29]&&!!r[28]===e&&(s=Math.max(s,r[11]));t=new Uint8Array(s),t.fill(1);for(let r of Wt)!r[29]&&!!r[28]===e&&t.fill(r[8],r[10],r[11])}let i=$o.map(s=>new Ge(s));for(let s of me[n].children){let r=s.geometry,A=s.userData;if(A.orig||(A.orig=r.getAttribute("color")),sn&&!A.audit){let o=new It(new Float32Array(A.orig.array.length),3),a=r.index.array;for(let l=0;l<A.faces.length;l++){let c=i[t[A.faces[l]]??1];for(let h=0;h<3;h++)o.setXYZ(a[l*3+h],c.r,c.g,c.b)}A.audit=o}r.setAttribute("color",sn?A.audit:A.orig)}}}var Ys=document.createElement("canvas");Ys.id="studyOutline";Ys.style.cssText="position:absolute;inset:0;pointer-events:none;z-index:1;width:100%;height:100%";Lt.append(Ys);Ys.style.zIndex="1";function KC(n){let e=Ys,t=e.getContext("2d"),i=Lt.clientWidth,s=Lt.clientHeight,r=Math.min(1.5,window.devicePixelRatio||1);if((e.width!==Math.round(i*r)||e.height!==Math.round(s*r))&&(e.width=Math.round(i*r),e.height=Math.round(s*r)),t.setTransform(r,0,0,r,0,0),t.clearRect(0,0,i,s),Pe&&_I(t,i,s,n),!Pe||n<1450||Be.getPolarAngle()>.32||!Ei)return;Ke.updateMatrixWorld();let A=window.areas[de];function o(a,l){t.beginPath();for(let c of a)c.forEach(([h,g],u)=>{let p=new P(h,g,6).project(Ke);t[u?"lineTo":"moveTo"]((p.x+1)*i/2,(1-p.y)*s/2)});t.lineJoin="round",t.strokeStyle="rgba(20,41,30,.62)",t.lineWidth=4,t.stroke(),t.strokeStyle=l,t.lineWidth=2.1,t.stroke()}x("otherline").checked&&o(A.extra,"#ffc569"),x("refline").checked&&o(A.target,"#9bffcf")}var zs=null,Ln=null,Vs=-1;function og(n){let e=window.geoFlags[de]?.[n];return e?e[0]+(e[1]?" \xB7 "+e[1]:""):""}function WC(n){if(!zs)return"\u672A\u8F7D\u5165";let e=window.landcover[de],[t,i,s,r]=e.ext,A=Math.floor((n[21]-t)/10),o=Math.floor((r-n[22])/10);if(A<0||A>=e.w||o<0||o>=e.h)return"\u8303\u56F4\u5916";let a=zs[o*e.w+A];return e.rows.find(l=>l.code===a)?.name||"\u8303\u56F4\u5916\u6216\u8FB9\u754C"}function Ul(){let n=Object.keys(window.geoFlags[de]).length,e=x("nextIssue"),t=Object.keys(window.geoFlags[de]).every(i=>mt.has(Number(i))||mt.has(i));e.textContent=t?"\u51E0\u4F55\u590D\u6838 \xB7 "+(Vs<0?n+" \u5904":Vs+1+" / "+n):"\u5916\u56F4\u8F7D\u5165\u540E\u590D\u6838\u51E0\u4F55",e.disabled=!t}function qC(n){zs=null,Ln=null,Vs=-1,Ul();let e=window.landcover[de],t=x("land"),i=x("landLegend");i.hidden=!0,t.disabled=!0,t.setAttribute("aria-pressed","false"),t.innerHTML='<u class="dot" style="background:#dbae50"></u>\u5730\u8868\u5206\u7C7B<span>2021</span><i></i>',i.innerHTML=e.rows.map(s=>'<div class="row"><u class="dot" style="background:'+s.color+'"></u>'+s.name+"<b>"+(100*s.km2/e.km2).toFixed(1)+"%</b></div>").join("")+'<div class="credit">\u76EE\u6807\u8303\u56F4\u5185\u7684 10 \u7C73\u50CF\u5143\u5360\u6BD4<br>\xA9 ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium</div>',jt("web/data/"+de+"_cover.bin.gz").then(s=>{if(n===yt){if(s.byteLength!==e.w*e.h)throw Error("\u6570\u636E\u7EF4\u5EA6\u6709\u8BEF");zs=new Uint8Array(s),t.disabled=!1}}).catch(s=>{n===yt&&(t.textContent="\u5730\u8868\u5206\u7C7B\u6682\u4E0D\u53EF\u7528"),console.warn(s)}),t.onclick=()=>{if(zs){if(!Ln){let{w:s,h:r,rows:A,ext:[o,a,l,c]}=e,h=new Uint8Array((s+2)*(r+2)*4),g=new Uint8Array(256*4);for(let w of A){let B=parseInt(w.color.slice(1),16);g.set([B>>16,B>>8&255,B&255,255],4*w.code)}for(let w=0,B=0;B<r;B++)for(let v=0;v<s;v++,w++){let D=zs[w];if(!D)continue;let E=((B+1)*(s+2)+v+1)*4;for(let b=0;b<4;b++)h[E+b]=g[D*4+b]}let u=new Ii(h,s+2,r+2,Ht);u.colorSpace=Pt,u.flipY=!0,u.generateMipmaps=!0,u.minFilter=vn,u.magFilter=Qt,u.needsUpdate=!0;let p=me.ground.children[0].geometry.clone(),C=p.getAttribute("position"),f=p.getAttribute("uv");for(let w=0;w<C.count;w++)f.setXY(w,(C.getX(w)-o+10)/(l-o+20),(C.getY(w)-a+10)/(c-a+20));let d=new Ci({map:u,side:tn,alphaTest:.24,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,depthWrite:!1});Ln=new Tt(p,d),Ln.userData.key="context",Ln.position.z=.08,Ln.renderOrder=1,qn.add(Ln)}i.hidden=!i.hidden,t.setAttribute("aria-pressed",String(!i.hidden)),i.hidden||(x("refline").checked=!0,Rr(window.areas[de].bbox),x("info").scrollTop=Math.max(0,t.offsetTop-34)),qe()}},x("nextIssue").onclick=()=>{let s=Object.keys(window.geoFlags[de]);Vs=(Vs+1)%s.length;let r=s[Vs];Di(mt.get(Number(r))||mt.get(r)),Ul()},x("lookupForm").onsubmit=s=>{s.preventDefault();let r=x("recordId"),A=r.value.trim().toUpperCase(),o=on.find(l=>l.id===A);if(o){r.setCustomValidity(""),oa(o);return}let a=mt.get(Number(A))||mt.get(A);a?(r.setCustomValidity(""),Di(a)):(r.setCustomValidity(ea?"\u672A\u627E\u5230\u8BE5\u5730\u533A\u7684\u7F16\u53F7":"\u5916\u56F4\u8BB0\u5F55\u5C1A\u5728\u8F7D\u5165\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5"),r.reportValidity())},x("recordId").value="",x("recordId").setCustomValidity(""),x("recordId").oninput=s=>s.target.setCustomValidity("")}async function XC(n,e){let t=x("bgstatus");t.hidden=!1,t.textContent="\u6B63\u5728\u8F7D\u5165\u8FD1\u666F\u6811\u51A0\u548C\u5916\u56F4\u5EFA\u7B51\u2026";let i=async a=>{let[l,c]=await Promise.all([pg(n,a,Pe),a==="outer"?jt("web/data/"+n+"_rows_outer.json.gz",!0):Promise.resolve([])]);if(!(e!==yt||!Pe)){for(let h of Pe[a+"_chunks"])ql(h,l);for(let h of c)Wt.push(h),mt.set(h[0],h);a==="outer"&&(ea=!0,zl(),Eg(),Rg(),ic(),ta(),Ul()),St.shadowMap.needsUpdate=!0,Ig(),qe()}},r=ct&&!ct.startsWith("R-")&&!mt.has(Number(ct))&&!mt.has(ct)?["outer","fine"]:["fine","outer"],A=await Promise.allSettled(r.map(async(a,l)=>{l===1&&await new Promise(c=>setTimeout(c,1500)),e===yt&&await i(a)}));if(e!==yt)return;let o=r.filter((a,l)=>A[l].status==="rejected");t.hidden=!o.length,o.length&&(t.textContent=(o.includes("outer")?"\u5916\u56F4\u533A\u57DF":"\u8FD1\u666F\u7EC6\u8282")+"\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5",console.warn(A))}var qs={value:null},ia={value:new lt(0,0,1,0)},vg={value:1},Xs=null,Nl=0,Hl="",ko=0,Lr=!0;function YC(){++ko,clearTimeout(Nl),Hl="",Xs=null,qs.value?.dispose(),qs.value=null,ia.value.w=0}async function JC(n){YC(),EC();try{let e=await Or("web/terrain/"+de+".json");if(!e.ok)throw Error("Missing field index");let t=await e.json();if(n!==yt)return;Xs=t,qe()}catch(e){console.warn("\u5730\u8868\u7EC6\u8282\u672A\u52A0\u8F7D",e)}}function ZC(n){if(!Xs||!Lr||n>2450||!Pe)return;let e=Be.target.x,t=Be.target.y,i=Math.max(Math.abs(e),Math.abs(t))<510&&n<1170,s=Math.round(e/2048),r=Math.round(t/2048),A=i?"near":s+"_"+r;if(!Xs.keys.includes(A)||Hl===A)return;Hl=A,clearTimeout(Nl);let o=++ko,a=de;Nl=setTimeout(async()=>{try{let l=await jt("web/terrain/"+a+"_"+A+".bin.gz");if(o!==ko||de!==a)return;let c=new Uint8Array(l),h=i?3072:1536,g=h*h;if(c.length!==g*4)throw Error("\u5730\u8868\u5206\u5757\u5C3A\u5BF8\u4E0D\u7B26");let u=new Uint8Array(c.length);for(let C=0;C<g;C++){let f=C*4;u[f]=c[C],u[f+1]=c[g+C],u[f+2]=c[2*g+C],u[f+3]=c[3*g+C]}let p=new Ii(u,h,h,Ht);p.flipY=!0,p.generateMipmaps=!0,p.minFilter=vn,p.magFilter=Yt,p.anisotropy=2,p.needsUpdate=!0,qs.value?.dispose(),qs.value=p,ia.value.set(i?0:s*2048,i?0:r*2048,i?1536:3072,1),qe()}catch(l){o===ko&&console.warn("\u7EC6\u8282\u4E0D\u53EF\u7528\uFF0C\u4FDD\u7559\u539F\u59CB\u5730\u8868",l)}},i?0:200)}var jC=`
uniform sampler2D fieldMap;
uniform vec4 fieldBox;
uniform float fieldFade;
vec3 landscape(vec3 raw,vec2 p){
 vec2 uv=(p-fieldBox.xy)/fieldBox.z+.5;
 float edge=max(abs(uv.x-.5),abs(uv.y-.5));
 float zoom=max(fwidth(p.x),fwidth(p.y));
 float weight=fieldBox.w*fieldFade*(1.-smoothstep(.415,.498,edge))*(1.-smoothstep(1.7,5.0,zoom));
 if(weight<.001)return raw;
 vec4 g=texture2D(fieldMap,uv);
 float home=g.r*1.028,tree=g.g*1.0625,road=max(0.,(.502-g.b)*2.05),bank=max(0.,(g.b-.502)*2.05);
 float stepN=4.3/fieldBox.z;
 float greenN=.28*g.a;
 greenN+=.18*(texture2D(fieldMap,uv+vec2(stepN,0.)).a+texture2D(fieldMap,uv-vec2(stepN,0.)).a+texture2D(fieldMap,uv+vec2(0.,stepN)).a+texture2D(fieldMap,uv-vec2(0.,stepN)).a);
 float green=smoothstep(.19,.76,(greenN*1.275-.25));
 float n0=nz(vec3(p*.061,1.)),n1=nz(vec3(p*.29,2.)),n2=nz(vec3(p*1.6,3.)),n3=nz(vec3(p*6.,4.));
 float shade=(n0-.5)*.20+(n1-.5)*.17+(n2-.5)*.17+(n3-.5)*.13;
 float nearWall=smoothstep(.525,.92,home+.06*(n1-.5));
 float paving=smoothstep(.56,.90,road+.07*(n2-.5));
 float grove=smoothstep(.015,.17,tree+.03*(n2-.5));
 float yard=max(nearWall*.9,paving);
 float lawn=clamp(green*.94*(1.-.82*yard)+.84*grove+shade*.67,0.,1.);
 vec3 earth=mix(vec3(.215,.163,.104),vec3(.32,.275,.202),n0);
 vec3 plant=mix(vec3(.17,.195,.067),vec3(.072,.122,.035),clamp(.58*green+.5*grove+shade,0.,1.));
 vec3 base=mix(earth,plant,lawn);
 vec3 apron=mix(vec3(.235,.210,.181),vec3(.348,.319,.271),.18+.65*n0+.17*n1);
 apron=mix(apron,vec3(.255,.244,.213),paving*.69);
 float joint=0.;
 if(zoom<.36){
  vec2 v=mat2(.97,.243,-.243,.97)*p/vec2(3.5,4.3);
  vec2 a=abs(fract(v)-.5);
  joint=smoothstep(.475,.499,max(a.x,a.y))*(1.-smoothstep(.03,.36,zoom));
 }
 base=mix(base,apron*(1.-joint*.1),yard*(1.-.79*grove));
 base=mix(base,vec3(.174,.176,.108),bank*.5);
 vec3 low=.26*raw+.74*vec3(dot(raw,vec3(.25,.65,.10)));
 float soilBlend=.23-.14*yard;
 base=mix(base,clamp(raw*.78+low*.22,vec3(.03),vec3(.48)),soilBlend);
 float ao=1.-.36*smoothstep(.87,1.,home)-.21*smoothstep(.89,1.,road)-.30*grove;
 base*=max(.5,ao)*(1.+shade*(1.45-.53*yard));
 float flower=sin(dot(p,vec2(1.58,5.84)))*.04*(1.-smoothstep(.15,.62,zoom));
 base*=1.+flower*green*(1.-yard);
 return mix(raw,base,weight);
}
`,$C=`
vec3 surfaces(vec3 col, vec3 p){
 vec2 v=p.xy;
 float viewM=max(fwidth(v.x),fwidth(v.y));float nearM=1.-smoothstep(.28,2.4,viewM);
 float bump=nz(vec3(v*1.62,p.z*.08))-.5;
 float fiber=nz(vec3(v*8.6,p.z*.33))-.5;
 float mottled=nz(vec3(v*.29,p.z*.014))-.5;
 #ifdef VIS_WATER
 vec2 uv=vec2(v.x*.24+v.y*.065,v.y*2.34);
 float shimmer=nz(vec3(uv,1.))-.5;
 float swells=nz(vec3(uv*.37,2.))-.5;
 col=mix(col,vec3(.044,.109,.084),.55)*(1.+.28*swells+.08*mottled);
 col+=nearM*vec3(.068,.085,.093)*pow(max(0.,shimmer+.47*swells+.535),5.);
 #endif
 #ifdef VIS_ROAD
 col*=.82+nearM*(.13*bump+.10*fiber+.11*mottled);
 #endif
 #ifdef VIS_TREE
 float leaf=step(col.r,col.g);
 float light=nz(vec3(v*3.2+p.z*.31,p.z*.47))-.5;
 float lace=nz(vec3(v*9.+p.z*3.1,p.z*1.23));
 if(leaf>.5&&viewM<.13&&lace<.24*(1.-smoothstep(.055,.13,viewM)))discard;
 col*=.92+nearM*(.37*bump+.41*fiber+.32*mottled+.4*light);
 col+=leaf*vec3(.018,.026,.005)*max(.0,light+.19)*nearM;
 #endif
 return col;
}
`;function eI(n,e){if(e==="ground")Object.assign(n.uniforms,{fieldMap:qs,fieldBox:ia,fieldFade:vg}),n.fragmentShader=n.fragmentShader.replace("#include <common>",jC+`
#include <common>`).replace("#include <alphamap_fragment>",`diffuseColor.rgb=landscape(diffuseColor.rgb,vP.xy);
#include <alphamap_fragment>`);else if(["water","segment","tree","crown","yard"].includes(e)){let t=e==="water"?"WATER":e==="segment"||e==="yard"?"ROAD":"TREE";n.fragmentShader=n.fragmentShader.replace("#include <common>","#define VIS_"+t+`
`+$C+`
#include <common>`).replace("#include <alphamap_fragment>",`diffuseColor.rgb=surfaces(diffuseColor.rgb,vP);
#include <alphamap_fragment>`)}}function Mg(n,e){let t=Xs?.grid;if(!t)return[vt.cx,vt.cy];let i=Math.min(44.99999,Math.max(0,n/1e3+20)),s=Math.min(32.99999,Math.max(0,e/1e3+12)),r=Math.floor(i),A=Math.floor(s),o=i-r,a=s-A;return[0,1].map(l=>(1-a)*((1-o)*t[A][r][l]+o*t[A][r+1][l])+a*((1-o)*t[A+1][r][l]+o*t[A+1][r+1][l]))}var xg=new Ge(14477291),Ks=x("geoBase"),Rt=new URLSearchParams(location.search).get("base")!=="sentinel",Mn=!1,Oo=null,Pr=null,zo=0,Ko=0,Zl=null,Wo=!1,qo=!1,Qs="",rn=null,sa=([n,e])=>[n*111319.49079327357,6378137*Math.asinh(Math.tan(e*Math.PI/180))],ag=(n,e)=>sa(Mg(n,e)),Hr=innerWidth>760?2400:1536,Gr=innerWidth>760?1920:1664,Bg=x("esriAttribution");function wg(){return Pr||(Pr=new Promise((n,e)=>{let t=document.createElement("script");t.type="module",t.src="https://js.arcgis.com/5.2/embeddable-components/",t.onerror=()=>{t.remove(),e(Error("\u5730\u56FE\u7EC4\u4EF6\u4E0D\u53EF\u7528"))},customElements.whenDefined("arcgis-embedded-map").then(n),document.head.append(t)}),Pr)}function wi(n){x("basestate").textContent=n,x("split").textContent=Rt?"\u5207\u56DE Sentinel-2":"\u9AD8\u6E05\u5F71\u50CF\u5E95\u56FE",x("split").setAttribute("aria-pressed",String(Rt))}function jl(){++Ko,clearTimeout(zo),qo=!1,Qs="",Zl=null,Wo=!1,Mn=!1,Ks.style.visibility="hidden",Bg.hidden=!0,rn&&(rn.removeFromParent(),rn.material.dispose()),rn=null,pn.background=xg,Be.maxPolarAngle=1.35}function $l(n){if(!(!Pe||bt)){if(jl(),Rt=n,Kl=!1,!n)wi("Sentinel-2 \xB7 \u53EF\u5207\u6362\u65F6\u76F8");else{x("land").getAttribute("aria-pressed")==="true"&&x("land").click();let e=x("layers").querySelector("[data-layer=ground]");e?.getAttribute("aria-pressed")==="false"&&e.click(),wi("\u6B63\u5728\u6253\u5F00\u5728\u7EBF\u5F71\u50CF\u2026")}Nn(),qe()}}function tI(){Ke.updateMatrixWorld();let n=1/0,e=-1/0,t=1/0,i=-1/0;for(let s of[-1,1])for(let r of[-1,1]){let A=new an(s,r,.4).unproject(Ke).sub(Ke.position),o=A.z-A.x*xn.a-A.y*xn.b;if(o>=-1e-9)return null;let a=A.multiplyScalar((sc(Ke.position.x,Ke.position.y)-Ke.position.z)/o).add(Ke.position);n=Math.min(n,a.x),e=Math.max(e,a.x),t=Math.min(t,a.y),i=Math.max(i,a.y)}return{x0:n,x1:e,y0:t,y1:i}}function nI(){let n=tI();if(!n)return null;let{x0:e,x1:t,y0:i,y1:s}=n,r=(e+t)/2,A=(i+s)/2;if(r<-19500||r>24500||A<-11500||A>32500)return null;let o=Mg(r,A),[a,l]=sa(o),c=ag(r+20,A),h=ag(r,A+20),g=(c[0]-a)/20,u=(c[1]-l)/20,p=(h[0]-a)/20,C=(h[1]-l)/20,f=g*C-u*p;if(!Number.isFinite(f)||f<.5)return null;let d=Math.abs(g)*(t-e)+Math.abs(p)*(s-i),w=Math.abs(u)*(t-e)+Math.abs(C)*(s-i),B=Math.max(d/(Hr-116),w/(Gr-136)),v=Math.max(9,Math.min(19,Math.floor(Math.log2(156543.033928/B))));return{x:r,y:A,mx:a,my:l,ll:o,a:g,b:u,c:p,d:C,det:f,lod:v,box:n,cd:156543.033928/2**v}}function iI(n){if(!n)return;let e=Oo,t=e?.center,i=n.x,s=n.y,r=n.cd;if(t&&typeof t.longitude=="number"&&Number.isFinite(t.longitude)&&Number.isFinite(t.latitude)){let[g,u]=sa([t.longitude,t.latitude]);if(Math.abs(g-n.mx)+Math.abs(u-n.my)<n.cd*12){i+=((g-n.mx)*n.d-(u-n.my)*n.c)/n.det,s+=((u-n.my)*n.a-(g-n.mx)*n.b)/n.det;let p=(Number(e.scale)||0)*.0254/96;p>r*.8&&p<r*1.25&&(r=p)}}let A=r/n.det,o=new rt().set(n.d*A,n.c*A,0,i,-n.b*A,-n.a*A,0,s,(n.d*xn.a-n.b*xn.b)*A,(n.c*xn.a-n.a*xn.b)*A,1,sc(i,s),0,0,0,1);o.multiply(new rt().makeTranslation(-Hr/2,-Gr/2,0));let a=Lt.clientWidth/2,l=Lt.clientHeight/2,c=new rt().set(a,0,0,a,0,-l,0,l,0,0,1,0,0,0,0,1);c.multiply(Ke.projectionMatrix).multiply(Ke.matrixWorldInverse).multiply(o);let h=c.elements;h[2]=h[6]=h[14]=0,h[10]=1,Ks.style.transform="matrix3d("+h.map(g=>Number(g.toFixed(10))).join(",")+")"}function lg(n,e){let t;return Promise.race([n,new Promise((i,s)=>{t=setTimeout(()=>s(Error("\u5730\u56FE\u670D\u52A1\u8D85\u65F6")),e)})]).finally(()=>clearTimeout(t))}async function sI(n,e,t){let i=()=>t!==Ko||!Rt;try{if(await lg(wg(),65e3),i())return;let s=!Oo,r=Oo||document.createElement("arcgis-embedded-map"),A=n.cd*96/.0254;if(s){if(Oo=r,r.style.cssText="width:"+Hr+"px;height:"+Gr+"px;display:block;",r.setAttribute("item-id","86265e5a4bbb4187a59719cf134e0018"),r.setAttribute("fullscreen-disabled",""),r.setAttribute("center",n.ll.join(",")),r.setAttribute("scale",String(A)),Ks.style.width=Hr+"px",Ks.style.height=Gr+"px",Ks.replaceChildren(r),await lg(r.componentOnReady(),75e3),i())return}else r.setAttribute("scale",String(A)),r.setAttribute("center",n.ll.join(","));let o=!1;for(let a=0;a<420;a++){if(await new Promise(c=>setTimeout(c,190)),i())return;let l=r.center;if(r.webMap?.loaded&&l&&Number.isFinite(l.longitude)&&Number.isFinite(l.latitude)){let[c,h]=sa([l.longitude,l.latitude]);if(Math.abs(c-n.mx)+Math.abs(h-n.my)<n.cd*9&&Math.abs(Number(r.scale)/A-1)<.12){o=!0;break}}}if(!o)throw Error("\u5730\u56FE\u5B9A\u4F4D\u672A\u5B8C\u6210");if(await new Promise(a=>setTimeout(a,s?1450:420)),i())return;Zl=n,qo=!0,Wo=!1,Qs="",qe()}catch{if(i())return;customElements.get("arcgis-embedded-map")||(Pr=null),jl(),Kl=!0,Rt=!1,Nn(),qe()}}function rI(n){Mn=!1;let e=!1,t=x("layers").querySelector("[data-layer=ground]")?.getAttribute("aria-pressed")!=="false";Be.maxPolarAngle=Rt?.98:1.35;let i=Rt&&Xs&&Pe&&!bt&&t&&x("landLegend").hidden;if(Pe&&!bt&&n>1100&&Rl!==de+wn&&(Rl=de+wn,VC()),i){let s=nI();if(e=!!s,s){let r=Zl,A=!1;if(r){let l=s.mx-r.mx,c=s.my-r.my,h=s.box.x1-s.box.x0,g=s.box.y1-s.box.y0;A=Math.abs(l)+.5*(Math.abs(r.a)*h+Math.abs(r.c)*g)<(Hr*.5-15)*r.cd&&Math.abs(c)+.5*(Math.abs(r.b)*h+Math.abs(r.d)*g)<(Gr*.5-49)*r.cd}let o=!r||!A||r.lod+1<=s.lod||r.lod>s.lod+1,a=[de,s.lod,Math.round(s.x/Math.max(10,s.cd*40)),Math.round(s.y/Math.max(10,s.cd*40))].join(".");if(!o&&Qs&&!Wo&&(clearTimeout(zo),Qs="",++Ko),o&&Qs!==a){clearTimeout(zo);let l=++Ko;Qs=a,zo=setTimeout(()=>{Wo=!0,qo=!1,qe(),sI(s,a,l)},r?290:90)}qo&&r&&A&&(Mn=!0,iI(r)),wi(Mn?"\u5728\u7EBF\u9AD8\u6E05\u5F71\u50CF \xB7 \u5730\u9762\u793A\u610F\u914D\u51C6":Ur?"\u9AD8\u6E05\u5F71\u50CF\u52A0\u8F7D\u4E2D \xB7 \u6682\u7528 Sentinel-2":"\u9AD8\u6E05\u5F71\u50CF\u52A0\u8F7D\u4E2D \xB7 \u6682\u7528\u5730\u8868\u793A\u610F")}else wi("\u5F53\u524D\u89C6\u89D2\u4F7F\u7528 Sentinel-2 \xB7 \u4FEF\u89C6\u6062\u590D\u9AD8\u6E05")}else Rt?t?x("landLegend").hidden?wi("\u51C6\u5907\u5728\u7EBF\u5E95\u56FE\u2026"):wi("\u5730\u8868\u5206\u7C7B \xB7 ESA WorldCover"):wi("\u5730\u9762\u5DF2\u9690\u85CF"):wi((Kl?"\u9AD8\u6E05\u5F71\u50CF\u6682\u4E0D\u53EF\u7528 \xB7 ":"")+(Ur?"Sentinel-2 \xB7 \u8FD1\u666F\u5730\u8868\u63A8\u6F14":"\u5730\u8868\u793A\u610F \xB7 \u536B\u661F\u5E95\u56FE\u52A0\u8F7D\u4E2D"));Ks.style.visibility=Mn?"visible":"hidden",Bg.hidden=!Mn,Mn?(pn.background=null,St.setClearColor(0,0),me.ground&&(me.ground.visible=!1),me.backdrop&&(me.backdrop.visible=!1),x("caption").hidden=!0,!rn&&me.ground?.children.length&&(rn=new Tt(me.ground.children[0].geometry,new fr({color:2433066,opacity:.22,depthWrite:!1})),rn.receiveShadow=!0,rn.userData.key="areaRef",rn.renderOrder=-1,qn.add(rn))):(pn.background=xg,x("caption").hidden=!1),rn&&(rn.visible=Mn),!Mn&&(!Rt||!e||performance.now()-fg>24e3)&&ZC(n),x("surfaceToggle").disabled=Mn}x("split").onclick=()=>$l(!Rt);x("onlyPhoto").onclick=()=>{let n=document.body.classList.toggle("noModels");x("onlyPhoto").textContent=n?"\u6062\u590D\u6A21\u578B":"\u53EA\u770B\u5E95\u56FE",x("onlyPhoto").setAttribute("aria-pressed",String(n)),$t(),qe()};function Nn(){let n=new URLSearchParams({site:de});ct&&n.set("building",ct),Rt||n.set("base","sentinel"),ug===3&&n.set("view","near"),history.replaceState(null,"",location.pathname+"?"+n)}function AI(){Nn(),qe()}x("surfaceToggle").onclick=()=>{Lr=!Lr,vg.value=Lr?1:0,x("surfaceToggle").setAttribute("aria-pressed",String(Lr)),qe()};var Xo=null,Os=!1;async function oI(n){let e=x("roofCheck");e.disabled=!0,e.textContent="\u5C4B\u9762\u53C2\u8003",e.setAttribute("aria-pressed","false"),Xo=null,Os=!1;let t=de;try{let i=new Uint8Array(await jt("web/terrain/"+de+"_roofs.bin.gz"));if(n!==yt||t!==de)return;if(i.length!==432*432)throw Error("Unexpected roof data");let s=document.createElement("canvas");s.width=s.height=432;let r=s.getContext("2d"),A=r.createImageData(432,432);for(let o=0;o<i.length;o++)if(i[o]){let a=o*4;A.data[a]=255,A.data[a+1]=148,A.data[a+2]=72,A.data[a+3]=182}r.putImageData(A,0,0),Xo=s,e.disabled=!1}catch(i){console.warn("\u5C4B\u9762\u53C2\u8003\u672A\u52A0\u8F7D",i)}e.onclick=()=>{Os=!Os,e.setAttribute("aria-pressed",String(Os)),e.textContent=Os?"\u9690\u85CF\u5C4B\u9762":"\u5C4B\u9762\u53C2\u8003",Gn()}}function aI(n){!Os||!Xo||(n.save(),n.globalAlpha=1,n.imageSmoothingEnabled=!1,n.drawImage(Xo,0,0,800,800),n.restore())}var mt,Ft,Yo,Hn,Vo=!1,Qo=!1,ks=n=>n==null?"\u2014":n.toFixed(2)+" m",cg=n=>n==null?"\u2014":Math.round(n*100)+"%",lI={consensus2:"\u4E24\u6E90\u63A5\u8FD1\u53D6\u5747\u503C",gba_add:"\u8865\u5145 \xB7 GBA \u5355\u6E90",gba_cnbh_pair:"\u8865\u5145 \xB7 GBA+CNBH \u5747\u503C",cnbh_add:"\u8865\u5145 \xB7 CNBH \u5355\u6E90",neighbor_infill:"\u8865\u5145 \xB7 \u90BB\u57DF\u4E2D\u4F4D\u9AD8\u63A8\u6F14",bfp:"BFP \u539F\u4F30\u9AD8",median3:"\u4E09\u6E90\u4E2D\u4F4D\u6570",pair:"BFP \u4E0E GBA \u5747\u503C",gba_local:"\u90BB\u533A\u6838\u67E5\u540E\u91C7\u7528 GBA",gba_outlier_fix:"\u4E61\u6751\u79BB\u7FA4\u9AD8\u503C GBA \u7EA0\u504F",neighbor_proxy:"\u90BB\u8FD1\u5EFA\u7B51\u4E2D\u4F4D\u6570\u5360\u4F4D",sliver_clamped:"\u72ED\u5C0F\u9644\u623F\u9AD8\u5BBD\u6BD4\u4FEE\u6B63"},Gt=null,kr={},Bi=null;function cI(n){let e=n.o,t=n.e500,i=n.n500;return{a:(t[0]-e[0])/500,b:(i[0]-e[0])/500,c:e[0],d:(t[1]-e[1])/500,e:(i[1]-e[1])/500,f:e[1]}}function hI(){if(x("reviewHeight").textContent="\u9AD8\u5EA6\u590D\u6838 \xB7 "+Object.keys(window.auditIds[de]).length,mt=new Map(Wt.map(t=>[t[0],t])),Gt=window.align?.[de]||null,Bi=Gt?cI(Gt.anchors):null,kr={},Gt)for(let t of Gt.polys)kr[t[0]]={cx:t[1],cy:t[2],ring:t[3],zone:t[4]??0,lx:t[5],ly:t[6]};Ft=[...Gt?.polys?.length?Gt.polys.filter(t=>mt.has(t[0])).map(t=>[t[0],t[5]??0,t[6]??0,t[3],t[4]??0]):window.review].sort((t,i)=>+(typeof t[0]=="string")-+(typeof i[0]=="string")||(t[4]??(mt.get(t[0])[20]==="edge"?1:0))-(i[4]??(mt.get(i[0])[20]==="edge"?1:0))||Math.floor(i[2]/25)-Math.floor(t[2]/25)||t[1]-i[1]),Yo=new Map(Ft.map((t,i)=>[t[0],i])),Hn=Ft.reduce((t,i,s)=>Math.hypot(i[1],i[2])<Math.hypot(...Ft[t].slice(1,3))?s:t,0),x("original").hidden=!0,x("adjust").hidden=!0;let e=Gt.stats;x("metadata").textContent=vt.name+" \xB7 \u4E2D\u5FC3 1.08 \xD7 1.08 km \xB7 "+Ft.length+" \u4E2A\u4F53\u5757 \xB7 \u4E24\u671F Sentinel-2 \u53EF\u5207\u6362",x("aligninfo").textContent=Pe.epsg+"\uFF0C\u5C40\u90E8\u539F\u70B9 "+Pe.origin.map(t=>t.toFixed(1)).join(" / ")+" m\u3002\u5B8C\u6574 "+e.inside+" \u4E2A\uFF0C\u8FB9\u7F18 "+e.edge+" \u4E2A\u3002\u8FB9\u7F18\u542B\u8DDD\u89C6\u7A97\u8FB9\u754C 8 \u7C73\u4EE5\u5185\u7684\u8F6E\u5ED3\u3002"}function Sg(n){let e=(l,c)=>'<div class="row">'+l+"<b>"+c+"</b></div>",t=l=>'<span class="patch" style="background:#'+l+'" title="#'+l+'"></span>',i=kr[n[0]],s=window.auditIds[de][n[0]],r=i?i.zone===0?"\u4E2D\u5FC3\u5BF9\u7167\u533A\u5185":"\u4E2D\u5FC3\u5BF9\u7167\u533A\u8FB9\u7F18":"\u4E2D\u5FC3\u5BF9\u7167\u533A\u5916",A=n[31]?n[30]===0?n[31]+" \xB7 \u90BB\u53BF\u8FC7\u6E21\u5E26":n[31]:"\u2014",o=n[33]?n[34]?n[33]+"\uFF08"+n[34]+"\u5206\uFF09":n[33]:"",a=n[28]?"Overture \u8865\u5145 \xB7 S2 \u8272\u8C03":{multi:"\u591A\u50CF\u5143\u8FD1\u4F3C",mixed:"\u6DF7\u5408\u5730\u7269",weak:"\u5F31\u4FE1\u53F7"}[n[18]];return"<small>"+(n[28]?"Overture \u8865\u5145\u5EFA\u6A21":"3D-GloBFP")+"\u3000/\u3000"+n[0]+"</small><h3>"+ks(n[4])+' <span style="color:'+["#147c69","#95691a","#b34a30"][n[8]]+'">'+gg[n[8]]+"</span></h3>"+xI(n,e)+fI(n,e,t)+(og(n[0])?'<p class="note">\u51E0\u4F55\u5F85\u67E5 \xB7 '+og(n[0])+"</p>":"")+e("2021 \u5730\u8868\u50CF\u5143",WC(n))+e("\u53BF\u57DF\u53C2\u8003",A)+e("\u6751\u5C45\u53C2\u8003",n[36]||"\u8303\u56F4\u5916")+(n[37]!=null?e("\u6765\u6E90\u6781\u5DEE",ks(n[37])):"")+(n[38]?e("\u91C7\u7528\u6765\u6E90",n[38]):"")+(o?e("\u9AD8\u5EA6\u7F6E\u4FE1",o):"")+(s?'<p class="note">\u539F\u6807\u6CE8 '+s[0]+" \xB7 "+s[1]+" \u7EA7 \xB7 "+s[2]+" m\u3002\u73B0\u4FDD\u7559\u9AD8\u5EA6\u5206\u6B67\u3002</p>":"")+e("\u9AD8\u5EA6\u53D6\u503C",lI[n[24]]||n[24])+e("BFP \u4F30\u9AD8",ks(n[12]))+e("CNBH \u4F30\u9AD8",ks(n[5]))+e("GBA \u6805\u683C",ks(n[13])+(n[13]!=null&&(n[14]<3||n[13]<1.8)?" \xB7 \u5F31":""))+e("\u5360\u5730\u9762\u79EF",n[9].toFixed(1)+" m\xB2")+e("Overture \u91CD\u53E0\u5EA6",cg(n[7]))+e("CBRA \u5C4B\u9762\u8986\u76D6",cg(n[15]))+e("\u5C4B\u9876\u5047\u8BBE",["\u5E73\u9876\u5360\u4F4D","\u53CC\u5761\u63A8\u65AD","\u7F13\u5761\u63A8\u65AD"][n[16]])+(n[25]?e("\u5C4B\u810A\u62AC\u5347",ks(n[25])):"")+(n[28]?e("\u5360\u4F4D\u8272",t(n[17])):e("\u4E24\u671F\u5730\u8868 \u2192 \u57FA\u51C6\u8272",t(n[26])+t(n[27])+" \u2192 "+t(n[17])))+e("\u8272\u8C03\u4F9D\u636E",a)+"<p>"+n[1].toFixed(6)+"\xB0 E\u3000"+n[2].toFixed(6)+"\xB0 N<br>"+(n[29]?"\u7591\u4F3C\u51B2\u7A81 \xB7 "+(n[29]==="water"?"\u6C34\u7CFB\u8303\u56F4\u5185":"\u8F6E\u5ED3\u72ED\u5C0F\u3001\u4F30\u9AD8\u504F\u9AD8")+"\uFF0C\u9ED8\u8BA4\u9690\u85CF\u3002<br>":"")+(n[28]?n[28]+"<br>":"")+(n[23]?"\u8F6E\u5ED3\u4E0E\u9053\u8DEF\u6216\u6C34\u7CFB\u8F74\u7EBF\u4EA4\u53C9\uFF0C\u9700\u6838\u5B9E\u3002<br>":"")+r+"</p>"}function ec(n){ct=String(n[0]),Nn();let e=x("detail");e.hidden=!1,e.scrollTop=0,e.innerHTML='<button id="unselect" aria-label="\u53D6\u6D88\u9009\u62E9">\xD7</button>'+Sg(n)+(Yo.has(n[0])?'<button id="inspect">\u5BF9\u7167\u5468\u8FB9\u8F6E\u5ED3 \u2197</button>':"");let t=document.createElement("button");t.id="realLink",t.textContent="\u5728\u9AD8\u6E05\u5E95\u56FE\u4E0A\u5B9A\u4F4D",t.onclick=()=>{Di(n),Rt||$l(!0),$t()},e.append(t),x("unselect").onclick=()=>{ct="",Nn(),$t()};let i=document.createElement("button");i.className="clearTrees",i.textContent=me.tree.visible?"\u9690\u85CF\u6811\u51A0\u67E5\u770B\u5EFA\u7B51":"\u663E\u793A\u6811\u51A0",i.onclick=()=>{x("layers").querySelector("[data-layer=tree]").click(),i.textContent=me.tree.visible?"\u9690\u85CF\u6811\u51A0\u67E5\u770B\u5EFA\u7B51":"\u663E\u793A\u6811\u51A0"},e.appendChild(i),x("inspect")&&(x("inspect").onclick=()=>bg(n[0]))}function ra(n,e){let t=Gt?.W||2039,i=Gt?.H||2048;return[n/t*800,e/i*800]}function gI(n,e){return Bi?[Bi.a*n+Bi.b*e+Bi.c,Bi.d*n+Bi.e*e+Bi.f]:[(n+2039/2/1.99)*1.99,2048/2-e*1.99]}function tc(n,e){return ra(...gI(n,e))}function uI(n){let e=new Path2D;return n.forEach(([t,i],s)=>e[s?"lineTo":"moveTo"](...tc(t,i))),e}function dI(n){let e=new Path2D;return n.forEach(([t,i],s)=>e[s?"lineTo":"moveTo"](...ra(t,i))),e}function Gl(n){let e=kr[n[0]],t=new Path2D;return(e?e.ring.map(([s,r])=>ra(s,r)):n[3].map(([s,r])=>tc(s,r))).forEach(([s,r],A)=>t[A?"lineTo":"moveTo"](s,r)),t}function kl(n){let e=kr[n[0]];return e?ra(e.cx,e.cy):tc(n[1],n[2])}function Gn(){let n=x("overlay").getContext("2d");n.clearRect(0,0,800,800),n.globalAlpha=1,n.fillStyle="#192824",n.fillRect(0,0,800,800);let e=oi.ground?.map?.image;if(e?.width&&e?.height){let[o,a,l,c]=Pe.ext,h=e.width/(l-o),g=e.height/(c-a);n.globalAlpha=.85,n.drawImage(e,(-540-o)*h,(c-540)*g,1080*h,1080*g,0,0,800,800)}if(aI(n),n.globalAlpha=Number(x("opacity").value)/100,Gt?.gaps||Gt?.roads||Gt?.waters)for(let[o,a,l]of[[Gt.gaps,"#ff8726",1.8],[Gt.roads,"#ffdf50",1.8],[Gt.waters,"#41b2ff",2.1]]){n.strokeStyle=a,n.lineWidth=l;for(let c of o||[])n.stroke(dI(c))}else for(let[o,a]of[["gap","#ff8726"],["segment","#ffdf50"],["water","#41b2ff"]]){n.strokeStyle=a,n.lineWidth=2.3;for(let l of Vl[o]||[])n.stroke(uI(l))}n.lineWidth=1.2;for(let o of Ft)n.strokeStyle=typeof o[0]=="string"?"#fa93ff":"#2cfff4",n.stroke(Gl(o));n.globalAlpha=1;let t=Ft[Hn],i=Gl(t);n.strokeStyle="#172621",n.lineWidth=6,n.stroke(i),n.strokeStyle="#fff031",n.lineWidth=3.7,n.stroke(i),Qo&&(n.font="bold 9px Arial",n.fillStyle="white",n.textAlign="center",n.strokeStyle="#122c24",n.lineWidth=2.2,Ft.forEach((o,a)=>{let[l,c]=kl(o);n.strokeText(a+1,l,c+3),n.fillText(a+1,l,c+3)}));let[s,r]=kl(t),A=document.querySelector(".comparebox");A.style.transformOrigin=Math.max(0,Math.min(100,s/8))+"% "+Math.max(0,Math.min(100,r/8))+"%",A.style.transform=Vo?"scale(2.4)":"none",x("jump").max=Ft.length,x("jump").value=Hn+1,x("total").textContent=" / "+Ft.length,x("item").innerHTML=Sg(mt.get(t[0]))}function bg(n){!mt||bt||(Yo.has(n)&&(Hn=Yo.get(n)),x("examples").textContent="\u5E95\u56FE "+vt.dates[wn],Gn(),x("compare").showModal())}x("aerial").onclick=()=>bg();x("imageframe").onclick=n=>{let e=x("overlay"),t=e.getContext("2d"),i=e.getBoundingClientRect(),s=(n.clientX-i.left)*800/i.width,r=(n.clientY-i.top)*800/i.height,A=30,o=-1;Ft.forEach((a,l)=>{let[c,h]=kl(a),g=t.isPointInPath(Gl(a),s,r)?0:Math.hypot(s-c,r-h);g<A&&(A=g,o=l)}),o>=0&&(Hn=o,Gn())};function nc(n){Hn=(Ft.length+Hn+n)%Ft.length,Gn()}x("jump").onchange=()=>{Hn=Math.min(Ft.length,Math.max(1,Math.round(Number(x("jump").value))))-1,Gn()};x("jump").onkeydown=n=>{n.key==="Enter"&&x("jump").blur()};x("examples").onclick=()=>{wn=1-wn,Wl(),x("examples").textContent="\u5E95\u56FE "+vt.dates[wn],Gn()};x("reviewHeight").onclick=()=>{for(let n=1;n<=Ft.length;n++){let e=(Hn+n)%Ft.length;if(window.auditIds[de][Ft[e][0]]){Hn=e,Gn();break}}};x("prior").onclick=()=>nc(-1);x("next").onclick=()=>nc(1);x("compare").onkeydown=n=>{n.target.tagName!=="INPUT"&&["ArrowLeft","ArrowRight"].includes(n.key)&&(n.preventDefault(),nc(n.key==="ArrowRight"?1:-1))};x("magnify").onclick=()=>{Vo=!Vo,x("magnify").textContent=Vo?"\u8FD8\u539F\u89C6\u5E45":"\u5C40\u90E8\u653E\u5927",Gn()};x("numbers").onclick=()=>{Qo=!Qo,x("numbers").textContent=Qo?"\u9690\u85CF\u5E8F\u53F7":"\u663E\u793A\u5E8F\u53F7",Gn()};x("toModel").onclick=()=>{let n=mt.get(Ft[Hn][0]);x("compare").close(),Di(n)};function Di(n){if(!n)return;Aa(),$t(),x("landLegend").hidden||x("land").click(),!n[35]&&Un&&Si(!1),!n[30]&&Bn&&x("countyFilter").click();let e=n[29]?"hold":n[28]?"supp":"build";x("layers").querySelector("[data-layer="+e+"]")?.getAttribute("aria-pressed")==="false"&&x("layers").querySelector("[data-layer="+e+"]").click(),Be.target.set(n[21],n[22],n[3]+n[4]*.4),Ke.position.copy(Be.target).add(new an(.23,-.48,1).multiplyScalar(Math.max(42,Math.sqrt(n[9])*4.2))),Be.update(),wI();let t=[];for(let s of me[e].children){let r=s.userData.faces;if(!r||!r.length)continue;let A=r.indexOf(n[10]);if(A<0)continue;let o=s.geometry.attributes.position.array,a=s.geometry.index.array;for(let l=A;l<r.length&&r[l]<n[11];l++)for(let c=0;c<3;c++){let h=a[l*3+c]*3;t.push(o[h],o[h+1],o[h+2])}}let i=new Nt;i.setAttribute("position",new Ut(t,3)),fn=new zi(new Ss(i,16),new ii({color:16766003,depthTest:!1})),fn.renderOrder=30,i.dispose(),pn.add(fn),document.querySelectorAll("#views button").forEach(s=>s.classList.remove("on")),ec(n),qe()}x("opacity").oninput=Gn;x("correction").onclick=()=>{x("adjust").hidden=!x("adjust").hidden};for(let n of document.querySelectorAll(".close"))n.onclick=()=>n.closest("dialog").close();x("more").onclick=()=>{if(!Pe||bt)return;let n=Pe.stats,e=Gt?.stats,t=window.areas[de];x("sources").innerHTML="<h3>"+vt.name+" \xB7 "+pt(t.visible)+" \u4E2A\u53EF\u89C1\u4F53\u5757</h3><p>\u4EE5\u8F6E\u5ED3\u4E2D\u5FC3\u5F52\u5C5E\u53C2\u8003\u8303\u56F4\u3002\u57FA\u51C6 "+pt(t.base)+" \u4E2A\uFF0C\u9ED8\u8BA4\u9690\u85CF "+pt(t.hold)+" \u4E2A\u7591\u4F3C\u51B2\u7A81\u9879\uFF0C\u53E6\u6709 "+pt(t.supp)+" \u4E2A Overture \u8865\u5145\u4F53\u5757\u3002\u5168\u68C0\u7D22\u7A97\u542B\u5468\u8FB9\uFF0C\u5171 "+pt(n.source)+" \u4E2A\u57FA\u51C6\u8BB0\u5F55\u3002GLB \u5305\u542B\u4E0A\u8FF0\u8303\u56F4\u5185\u7684\u4E3B\u4F53\u3001\u5C4B\u9876\u4EE5\u53CA\u72EC\u7ACB\u7684\u8865\u5EFA\u5019\u9009\u548C\u65B0\u589E\u9662\u5730\u95E8\u5899\u3002\u65B0\u589E\u5019\u9009\u4E0D\u8BA1\u5165\u539F\u53EF\u89C1\u6570\u3002</p><h3>\u771F\u5B9E\u5F71\u50CF\u4E0E\u6A21\u578B</h3><p>\u5728\u7EBF\u5E95\u56FE\u7531 ArcGIS \u5B98\u65B9\u5730\u56FE\u5C55\u793A\uFF0C\u4E09\u7EF4\u6A21\u578B\u6309\u5730\u7406\u5750\u6807\u6295\u5F71\u5728\u540C\u4E00\u89C6\u7A97\u4E2D\u3002\u6309\u5F53\u524D\u89C6\u91CE\u5185 25 \u4E2A\u4E09\u89D2\u5730\u5F62\u91C7\u6837\u70B9\u62DF\u5408\u5C40\u90E8\u5730\u9762\uFF0C\u4ECD\u53EF\u80FD\u5B58\u5728\u65F6\u76F8\u3001\u659C\u89C6\u3001\u51E0\u4F55\u4E0E\u5730\u5F62\u504F\u5DEE\u3002\u9009\u62E9\u300C\u6838\u5BF9\u8F6E\u5ED3\u300D\u8FDB\u5165\u4FEF\u89C6\uFF0C\u6ED1\u52A8\u300C\u6A21\u578B\u663E\u793A\u300D\u67E5\u770B\u53E0\u5408\u3002\u5F71\u50CF\u4E0D\u5199\u5165\u6A21\u578B\u3002\u53EF\u5207\u56DE Sentinel-2\uFF0C\u6216\u7528\u300C\u53EA\u770B\u5E95\u56FE\u300D\u68C0\u67E5\u51E0\u4F55\u504F\u5DEE\u3002\u4E34\u6D77\u9547 358 \u4E2A\u4F53\u5757\u4F9D\u636E\u8865\u91C7\u540E\u7684\u591A\u6E90\u4F30\u9AD8\u4FEE\u8BA2\uFF0C\u539F\u503C\u5728\u9AD8\u7A0B\u8868\u4E2D\u4FDD\u7559\u3002\u5357\u5C0F\u543E\u6751\u65B0\u589E\u4E24\u4E2A\u7531\u72EC\u7ACB\u77E2\u91CF\u652F\u6301\u7684\u5019\u9009\u4F53\u5757\u3002\u8FD1\u666F\u5730\u9762\u6839\u636E\u5EFA\u7B51\u4E0E\u9053\u8DEF\u8DDD\u79BB\u3001\u6811\u51A0\u9AD8\u5EA6\u548C\u7B2C\u4E00\u671F\u7EA2\u5149\u53CA\u8FD1\u7EA2\u5916\u690D\u88AB\u6307\u6570\u63A8\u6F14\u3002\u5730\u8868\u7EC6\u8282\u5F00\u5173\u53EF\u5207\u56DE\u536B\u661F\u5E95\u56FE\u3002\u6750\u8D28\u7F51\u683C\u95F4\u8DDD\u4E0D\u4EE3\u8868\u5F71\u50CF\u5206\u8FA8\u7387\u3002</p><h3>\u9010\u680B\u6838\u67E5</h3><p>\u4E2D\u5FC3 1.08 \xD7 1.08 \u516C\u91CC\u5BF9\u7167\u533A\u5171 "+pt(e.total)+" \u4E2A\u8F6E\u5ED3\u3002\u9AD8\u5EA6\u590D\u6838\u4FDD\u7559\u65E7\u7248\u6807\u8BB0\u5206\u6B67\u3002\u51E0\u4F55\u590D\u6838\u53EF\u9010\u4E00\u5B9A\u4F4D "+Object.keys(window.geoFlags[de]).length+" \u4E2A\u4E0E\u9053\u8DEF\u3001\u6C34\u7CFB\u8F74\u7EBF\u4EA4\u53C9\u6216\u8F6E\u5ED3\u660E\u663E\u91CD\u53E0\u7684\u53EF\u89C1\u4F53\u5757\uFF0C\u9700\u53E6\u884C\u6838\u5B9E\u3002\u53EF\u6309\u9010\u680B\u8868\u7F16\u53F7\u68C0\u7D22\u3002</p><h3>\u9AD8\u5EA6\u3001\u5C4B\u9876\u548C\u7ACB\u9762</h3><p>3D-GloBFP\u3001CNBH \u4E0E GBA \u7684\u4F30\u9AD8\u5B58\u5728\u65F6\u76F8\u548C\u65B9\u6CD5\u5DEE\u5F02\u3002\u4E00\u822C\u4F18\u5148\u91C7\u7528\u57FA\u51C6\u503C\u6216\u4E09\u6E90\u4E2D\u503C\uFF0C\u4E2A\u522B\u79BB\u7FA4\u503C\u91C7\u7528\u63A5\u8FD1\u7684\u4E24\u6E90\u5747\u503C\u3002\u6765\u6E90\u5DEE\u5F02\u8D85\u8FC7 4 \u7C73\u6807\u4E3A\u5F85\u67E5\u3002CBRA \u4E0E Overture \u7528\u4E8E\u5C4B\u9762\u548C\u8F6E\u5ED3\u5BF9\u7167\u3002\u5761\u9876\u3001\u8272\u8C03\u3001\u7A97\u6237\u3001\u95E8\u5ECA\u5747\u4E3A\u63A8\u65AD\uFF0C\u7F3A\u5C11\u8857\u666F\u4E0E\u5B9E\u6D4B\u7ACB\u9762\u300210 \u7C73\u5F71\u50CF\u4E0D\u80FD\u8FA8\u8BA4\u5355\u680B\u5C4B\u74E6\u3002</p><h3>\u7814\u7A76\u8303\u56F4</h3><p>"+(de==="LH"?"\u4E34\u6D77\u9547\u91C7\u7528\u6751\u7EA7\u53C2\u8003\u5E93\u4E2D\u540C\u4E00\u7F16\u7801\u7684 20 \u4E2A\u6751\u5C45\uFF0C\u53E6\u516D\u4E2A\u793E\u533A\u4EE5\u6A59\u7EBF\u5BF9\u7167\u3002":"\u4EC5\u5357\u5C0F\u543E\u6751\u4E3A\u76EE\u6807\uFF0C\u4E1C\u91CC\u5E84\u9547\u53E6\u4F5C\u5BF9\u7167\uFF0C\u90E8\u5206\u5730\u533A\u53EA\u6709\u80CC\u666F\u5F71\u50CF\u3002")+'\u6751\u7EA7\u8D44\u6599\u672A\u7ECF\u5B98\u65B9\u6838\u51C6\uFF0C\u65E0\u6CD5\u7528\u4E8E\u786E\u6743\u548C\u5DE5\u7A0B\u6D4B\u91CF\u3002\u5730\u8868\u5206\u7C7B\u4E3A ESA WorldCover 2021 \u7248\uFF0C\u6309\u50CF\u5143\u4E2D\u5FC3\u8986\u76D6\u8BA1\u7B97\u5360\u6BD4\uFF0C\u4E0D\u80FD\u7528\u6765\u786E\u5B9A\u5EFA\u7B51\u662F\u5426\u5B58\u5728\u3002</p><h3>\u975E\u5546\u4E1A\u7814\u7A76 \xB7 \u6570\u636E\u4E0B\u8F7D</h3><p><a href="https://raw.githubusercontent.com/huangyuke914235/jianmo/ca9646d49c6dfc8da16371aa5414fdfd4fe655a0/'+de+'.blend" target="_blank" rel="noopener">Blender \u8BFE\u5802\u5DE5\u7A0B</a>\u3000<a href="\u6A21\u578B/'+de+'_\u8303\u56F4\u5185\u5EFA\u7B51.glb?v=7" download>\u5EFA\u7B51\u4E0E\u9662\u843D GLB</a>\u3000<a href="\u6570\u636E/'+de+'_\u516C\u5F00\u6838\u67E5.csv" download>\u4E0A\u7248\u6838\u67E5 CSV</a>\u3000<a href="\u6A21\u578B/'+de+'.png?v=7" target="_blank">Blender \u6E32\u67D3\u56FE</a>\u3000<a href="../sources.html" target="_blank">\u6570\u636E\u51FA\u5904\u4E0E\u4F7F\u7528\u6761\u4EF6 \u2197</a></p>',x("doc").showModal()};x("gotoCheck").onclick=()=>{Xl(!1),x("info").scrollTop=x("checks").offsetTop,x("recordId").focus({preventScroll:!0})};var Jo={},on=[],$i=[],Ho=-1,Zo=-1;function fI(n,e,t){let i=Jo[n[0]];return i?'<div class="assessment">'+e("\u591A\u6E90\u7B5B\u67E5",i.flag)+e("\u5916\u8F6E\u5ED3",i.outline)+e("\u5C4B\u9762",i.roof)+e("\u4F30\u9AD8",i.height)+e("\u8272\u5F69",i.color)+(i.s2tone?e("\u4E24\u671F\u8C03\u8272\u53C2\u8003",t(i.s2tone)+" "+i.cleanCount+" \u4E2A\u50CF\u5143"):"")+(i.ridgeSupported?"<p>\u4E2D\u5E26\u9AD8\u51FA\u4FA7\u5E26\u7EA6 "+Number(i.ridgeRise).toFixed(2)+" \u7C73\u3002"+(i.strong?"\u4E24\u7AEF\u5256\u9762\u5747\u6709\u4FE1\u53F7\uFF0C\u4FDD\u7559\u7F13\u5761\u5047\u8BBE\u3002":"\u53EF\u80FD\u53D7\u90BB\u8FD1\u5730\u7269\u5F71\u54CD\uFF0C\u5F85\u6838\u5B9E\u3002")+"</p>":"")+"</div>"+yI(n,e):""}function Aa(){document.body.classList.contains("noModels")&&x("onlyPhoto").click(),x("landLegend").hidden||x("land").click()}function oa(n,e=!0){if(!n||bt)return;Aa(),$t();let t=x("layers").querySelector("[data-layer=inferred]");t?.getAttribute("aria-pressed")==="false"&&t.click(),Zo=on.indexOf(n),ct=n.id,Nn();let[i,s]=n.center;e&&(Be.target.set(i,s,n.z-n.height*.5),Ke.position.copy(Be.target).add(new an(.12,-.58,1).multiplyScalar(Math.max(64,Math.sqrt(n.area)*5.2))),Be.update(),document.querySelectorAll("#views button").forEach(a=>a.classList.remove("on")));let r=me.inferred.children[0].geometry,A=new Nt;A.setAttribute("position",r.attributes.position.clone()),A.setIndex(new It(r.index.array.slice(n.start*3,n.end*3),1)),fn=new zi(new Ss(A,15),new ii({color:16767573,depthTest:!1})),fn.renderOrder=30,pn.add(fn),A.dispose();let o=x("detail");o.hidden=!1,o.scrollTop=0,o.innerHTML='<button id="unselect" aria-label="\u53D6\u6D88\u9009\u62E9">\xD7</button><small>\u8865\u5EFA\u5019\u9009 \xB7 '+n.id+"\u3000"+(Zo+1)+" / "+on.length+"</small><h3>\u63A8\u4F30 "+n.height.toFixed(2)+" m</h3><p>"+n.why+"</p><p>\u4F30\u7B97\u5360\u5730 "+n.area.toFixed(1)+' m\xB2\uFF0C\u6682\u7528\u5E73\u5C4B\u9876\u3002\u672A\u8BA1\u5165\u539F\u5EFA\u7B51\u7EDF\u8BA1\u3002</p><button id="another">\u4E0B\u4E00\u5904\u5019\u9009 \u2192</button>',x("unselect").onclick=()=>{ct="",Nn(),$t()},x("another").onclick=()=>x("nextCandidate").click(),qe()}function Eg(){Wt&&($i=Wt.filter(n=>Jo[n[0]]?.flag==="\u4F18\u5148\u590D\u6838"),x("nextUrgent").disabled=!$i.length,x("nextUrgent").textContent="\u4F18\u5148\u590D\u6838 \xB7 "+pt($i.length))}async function pI(n){Jo={},$i=[],on=[],Ho=-1,Zo=-1,x("nextCandidate").disabled=x("nextUrgent").disabled=!0,x("auditNote").textContent="\u6B63\u5728\u6821\u9A8C\u5EFA\u7B51\u7F16\u53F7\u2026",x("nextCandidate").textContent="\u8865\u5EFA\u5019\u9009",x("nextUrgent").textContent="\u4F18\u5148\u590D\u6838",x("auditCSV").href="\u6570\u636E/"+de+"_\u9010\u680B\u590D\u6838.csv?v=7";try{let e="web/update/"+de+"_",[t,i,s,r]=await Promise.all([jt(e+"audit.json.gz",!0),jt(e+"extra.bin.gz"),jt(e+"yards.bin.gz"),Or(e+"details.json").then(A=>A.json())]);if(n!==yt||!Pe)return;Jo=t,on=r.candidates;for(let[A,o,a,l,c,h,g]of[["inferred","\u8865\u5EFA\u5019\u9009","#a77e56",on.length,i,r.extra,"supp"],["newyard","\u9662\u5730\u4E0E\u95E8\u5899","#bcad92",r.yard.stats.paved_areas,s,r.yard,"yard"]]){ql({layer:A,key:A,n:h.n,f:h.f,colors:12*(h.n+h.f),start:0,inCounty:3,core:!0},c);let u=document.createElement("button");u.className="row",u.dataset.layer=A,u.setAttribute("aria-pressed","true"),u.innerHTML='<u class="dot" style="background:'+a+'"></u>'+o+"<span>\u63A8\u6D4B "+pt(l)+"</span><i></i>",u.onclick=()=>{u.setAttribute("aria-pressed",String(u.getAttribute("aria-pressed")!=="true")),St.shadowMap.needsUpdate=!0,$t(),qe()};let p=x("layers").querySelector("[data-layer="+g+"]");p?p.after(u):x("layers").append(u)}x("auditNote").textContent=pt(r.verified)+" \u4E2A\u4F53\u5757\u5DF2\u6BD4\u5BF9\uFF0C"+pt(r.tinted)+" \u4E2A\u5C4B\u9876\u6309\u4E24\u671F\u5F71\u50CF\u8C03\u8272\u3002\u9662\u5730\u548C "+pt(r.yard.stats.gate_openings)+" \u5904\u95E8\u6D1E\u4E3A\u63A8\u6F14\u3002",x("nextCandidate").textContent="\u8865\u5EFA\u5019\u9009 \xB7 "+on.length,x("nextCandidate").disabled=!on.length,x("nextCandidate").onclick=()=>oa(on[(Zo+1)%on.length]),x("nextUrgent").onclick=()=>{!$i.length||bt||(Ho=(Ho+1)%$i.length,Di($i[Ho]))},Eg(),ic(),St.shadowMap.needsUpdate=!0,qe()}catch(e){n===yt&&(x("auditNote").textContent="\u590D\u6838\u8D44\u6599\u6682\u4E0D\u53EF\u7528\uFF0C\u53EF\u4E0B\u8F7D\u8868\u683C\u3002",console.warn(e))}}var ct=(new URLSearchParams(location.search).get("building")||"").toUpperCase();/^(?:O-|R-)?[0-9]{1,10}$/.test(ct)||(ct="");var hg=!!ct;function ic(){if(!hg||!ct||bt||!on.length||!Object.keys(Pn).length)return;let n=on.find(t=>t.id===ct),e=mt.get(Number(ct))||mt.get(ct);!n&&!e&&!ea||(hg=!1,n?oa(n):e?Di(e):(ct="",Nn()))}var Dg=null,xn={x:0,y:0,z:0,a:0,b:0},Pn={},Ol=null,bi=null,ji=!1;function mI(){let n=me.ground.children[0].geometry.attributes.position.array,e=1;for(;e*3<n.length&&n[e*3+1]===n[1];)e++;Dg={pos:n,cols:e,rows:n.length/3/e,x0:n[0],y0:n[1],ix:(e-1)/(n[n.length-3]-n[0]),iy:(n.length/3/e-1)/(n[n.length-2]-n[1])}}function Tg(n,e){let t=Dg;if(!t)return 0;let i=Math.min(t.cols-1.000001,Math.max(0,(n-t.x0)*t.ix)),s=Math.min(t.rows-1.000001,Math.max(0,(e-t.y0)*t.iy)),r=Math.floor(i),A=Math.floor(s),o=i-r,a=s-A,l=(A*t.cols+r)*3+2,c=t.cols*3,h=t.pos;return o+a<=1?(1-o-a)*h[l]+o*h[l+3]+a*h[l+c]:(1-a)*h[l+3]+(1-o)*h[l+c]+(o+a-1)*h[l+c+3]}function CI(n){let e=Be.target.x,t=Be.target.y,i=Math.max(20,Math.min(3500,n*.65)),s=0,r=0,A=0;for(let o=-2;o<=2;o++)for(let a=-2;a<=2;a++){let l=Tg(e+a*i*.5,t+o*i*.5);s+=l,r+=a*l,A+=o*l}xn={x:e,y:t,z:s/25,a:r/(25*i),b:A/(25*i)}}function sc(n,e){return xn.z+xn.a*(n-xn.x)+xn.b*(e-xn.y)}function Fg(){let n=document.body.classList.contains("noModels"),e=Mn&&!n;x("modelAlpha").disabled=!e,x("alphaValue").textContent=e?x("modelAlpha").value+"%":"\u2014",Ws.style.opacity=e?String(Number(x("modelAlpha").value)/100):"1"}function Rg(){if(!Pe)return;let n=Object.keys(Pn).length>0,e=Wt.filter(s=>Pn[s[0]]?.used!=null).sort((s,r)=>Math.abs(Pn[r[0]].old-r[4])-Math.abs(Pn[s[0]].old-s[4])),t=de==="NX";t&&(e=Wt.filter(s=>Pn[s[0]]?.spread>4).sort((s,r)=>Pn[r[0]].spread-Pn[s[0]].spread)),x("heightWalk").disabled=!e.length,x("heightWalk").textContent=e.length?(t?"\u67E5\u770B\u4F30\u9AD8\u5206\u6B67 \xB7 ":"\u67E5\u770B\u4FEE\u8BA2\u4F30\u9AD8 \xB7 ")+pt(e.length):n?"\u6B63\u5728\u8BFB\u53D6\u5916\u56F4\u8BB0\u5F55":"\u6B63\u5728\u8F7D\u5165\u9AD8\u7A0B";let i=-1;x("heightWalk").onclick=()=>{e.length&&(i=(i+1)%e.length,Di(e[i]))}}async function II(n){BI(n),mI(),Pn={},Ol=null,bi=null,ji=!1,x("shapeToggle").setAttribute("aria-pressed","false"),x("overlayNote").hidden=!0,x("shapeToggle").disabled=!0,x("modelAlpha").value="100",x("heightWalk").disabled=!0,x("heightCSV").href="\u6570\u636E/"+de+"_\u9AD8\u7A0B\u590D\u6838.csv";let e=de;jt("web/update/"+e+"_heights.json.gz",!0).then(t=>{n===yt&&(Pn=t,Rg(),ic())}).catch(()=>{n===yt&&(x("heightWalk").textContent="\u9AD8\u7A0B\u8D44\u6599\u6682\u4E0D\u53EF\u7528")});try{let t=await jt("web/update/"+e+"_foot.json.gz",!0);if(n!==yt)return;Ol=t,bi=new Map;for(let[i,s]of Object.entries(t)){let r=s[0],A=r[0],o=r[1],a=Math.floor(A/256)*1e4+Math.floor(o/256);bi.has(a)||bi.set(a,[]),bi.get(a).push(i)}x("shapeToggle").disabled=!1}catch{n===yt&&(x("shapeToggle").textContent="\u8F6E\u5ED3\u6682\u4E0D\u53EF\u7528")}}function yI(n,e){let t=Pn[n[0]];if(!t)return"";let i=e("\u6709\u6548\u4F30\u9AD8\u6765\u6E90",t.count+" \u9879");return t.count>1&&(i+=e("\u4F30\u503C\u8DE8\u5EA6",t.lo.toFixed(2)+" \u2013 "+t.hi.toFixed(2)+" m")),t.newGba&&t.gba!=null&&(i+=e("\u8865\u91C7 GBA",t.gba.toFixed(2)+" m \xB7 "+t.gbaN+" \u50CF\u5143"+(t.gbaValid?"":" \xB7 \u5F31"))),t.used!=null&&(i+=e("\u5916\u5F62\u9AD8\u5EA6\u4FEE\u8BA2",t.old.toFixed(2)+" \u2192 "+t.used.toFixed(2)+" m")),t.reason&&(i+="<p>"+t.reason+"</p>"),'<div class="surveyHeight">'+i+"</div>"}function _I(n,e,t,i){if(!ji||!bi||document.body.classList.contains("noModels"))return;let s=x("overlayNote");if(i>2400){s.textContent="\u62C9\u8FD1\u81F3\u8857\u533A\u540E\u67E5\u770B\u5EFA\u7B51\u8F6E\u5ED3";return}s.textContent="\u9752\u8272\u4E3A\u539F\u8F6E\u5ED3\uFF0C\u91D1\u8272\u4E3A\u8865\u5EFA\u5019\u9009\u3002\u53EF\u8C03\u4F4E\u6A21\u578B\u663E\u793A\u6BD4\u4F8B\u3002";let r=i*3*Math.max(1,Ke.aspect)+300,A=Be.target.x,o=Be.target.y,a=new an,l=(g,u)=>(a.set(g,u,Mn?sc(g,u):Tg(g,u)).project(Ke),a);function c(g){for(let u=0;u<g.length;u+=2){let p=l(g[u],g[u+1]);n[u===0?"moveTo":"lineTo"]((1+p.x)*e*.5,(1-p.y)*t*.5)}n.closePath()}function h(g){n.lineJoin="round",n.strokeStyle="rgba(17,34,37,.7)",n.lineWidth=i>800?1.9:3,n.stroke(),n.strokeStyle=g,n.lineWidth=i>800?.9:1.45,n.stroke()}n.save(),n.beginPath();for(let g=Math.floor((A-r)/256);g<=Math.floor((A+r)/256);g++)for(let u=Math.floor((o-r)/256);u<=Math.floor((o+r)/256);u++){let p=bi.get(g*1e4+u);if(p)for(let C of p){let f=mt.get(C)||mt.get(Number(C));if(!f||!me[f[28]?"supp":"build"]?.visible)continue;let d=l(f[21],f[22]);if(!(d.z>1||d.z<-1||Math.abs(d.x)>1.55||Math.abs(d.y)>1.55))for(let w of Ol[C])c(w)}}if(h("#76f3e1"),me.inferred?.visible){n.beginPath();for(let g of on){let u=l(...g.center);u.z<1&&u.z>-1&&Math.max(Math.abs(u.x),Math.abs(u.y))<1.55&&c(g.ring.flat())}h("#ffce64")}n.restore()}x("modelAlpha").oninput=()=>{Aa(),Fg(),qe()};x("shapeToggle").onclick=()=>{if(!(bt||!bi)){if(Aa(),ji=!ji,x("shapeToggle").setAttribute("aria-pressed",String(ji)),x("overlayNote").hidden=!ji,ji){x("modelAlpha").value=28;let n=Ke.position.distanceTo(Be.target);Ke.position.copy(Be.target).add(new an(0,-n*1e-5,n)),Be.update()}else x("modelAlpha").value=100;qe()}};var jo={},Lg={},Pg=0;async function vI(n){try{let e=new Uint32Array(await jt("web/update/"+n+"_walls.bin.gz"));if(!(e[0]<e.length))throw new Error("\u5899\u6BB5\u7D22\u5F15\u65E0\u6548");let t={};for(let i of["build","supp"]){let s=i==="build"?e.subarray(1,e[0]+1):e.subarray(e[0]+1),r=new Uint8Array((s[s.length-1]>>>8)+1);for(let A of s)r[A>>>8]=A&255;t[i]=r}return t}catch(e){return console.warn("\u5899\u6BB5\u4F9D\u636E\u6682\u4E0D\u53EF\u7528\uFF0C\u4FDD\u7559\u539F\u6750\u8D28",e),{}}}function MI(n){let e=n[11]*24,t=n[12],i=(o,a)=>'<path d="M'+o.map((l,c)=>(96+l*(c%2?-1:1)*192/e).toFixed(2)).join(" ")+'Z" '+a+"/>",s="",r=["#f5f3ee","#e2ded3","#90b28a","#d6dc9f","#f1d197","#c6b9ad","#8fc4ce"];for(let o=0;o<24;o++)for(let a=0,l;a<24;a=l){let c=t[24*o+a];for(l=a+1;l<24&&t[24*o+l]===c;)l++;s+='<rect x="'+a*8+'" y="'+o*8+'" width="'+(l-a)*8+'" height="8" fill="'+r[c]+'"/>'}let A=e>=200?50:e>=100?20:10;return'<svg role="img" aria-label="\u6A21\u578B\u8F6E\u5ED3\u4E0E\u5468\u56F4\u5730\u7C7B\uFF0C\u5317\u671D\u4E0A" viewBox="0 0 192 192"><g shape-rendering="crispEdges">'+s+"</g>"+(n[14].length?i(n[14],'fill="#fff7" stroke="#80472a" stroke-width="1.75" stroke-dasharray="4 2"'):"")+n[13].map(o=>i(o,'fill="#ffffff42" stroke="white" stroke-width="4"')+i(o,'fill="none" stroke="#074538" stroke-width="2"')).join("")+'<g fill="#123e35" font-family="system-ui" font-size="10"><rect fill="#fffe" x="5" y="5" rx="3" width="18" height="29"/><path d="M14 8 9 21 14 18 19 21Z"/><text x="10" y="31">N</text><rect fill="#fffe" rx="3" x="5" y="169" width="'+(40+192*A/e)+'" height="18"/><path stroke="#123e35" stroke-width="1.5" fill="none" d="M10 176v5h'+192*A/e+'v-5"/><text x="'+(14+192*A/e)+'" y="181">'+A+' m</text></g></svg><div class="soilKeys">'+["\u672A\u77E5","\u5176\u4ED6","\u7EFF\u5730","\u8015\u5730","\u9053\u8DEF","\u5EFA\u6210","\u6C34\u57DF"].map((o,a)=>t.includes(String(a))?'<span><i style="background:'+r[a]+'"></i>'+o+"</span>":"").join("")+"</div>"}function xI(n,e){let t=jo[n[0]];if(!t)return"";let i=t[1]?Math.round(t[2]/t[1]*100)+"% \xB7 "+t[1]+" \u50CF\u5143":"\u65E0\u6837\u672C";return'<details class="spaceReview"'+(t[9]==="\u9662\u5730\u9700\u6838\u67E5"?" open":"")+"><summary>\u9662\u5730\u4E0E\u7ACB\u9762\u6838\u5BF9 <em>"+t[9]+"</em></summary>"+MI(t)+"<p>\u6DF1\u7EFF\u5B9E\u7EBF\u4E3A\u6A21\u578B\u8F6E\u5ED3"+(t[14].length?"\uFF0C\u865A\u7EBF\u4E3A\u63A8\u6F14\u9662\u5730":"")+"\u3002\u80CC\u666F\u4E3A 2021 \u5E74\u5730\u8868\u5206\u7C7B\uFF0C\u6309 "+t[11]+" \u7C73\u95F4\u8DDD\u53D6\u6837\u3002</p>"+e("\u4E1C\u4E9A\u8F6E\u5ED3\u4EA4\u5E76\u6BD4",t[0]?(t[0]/10).toFixed(1)+"%":"\u672A\u5339\u914D")+e("\u8F6E\u5ED3\u5185\u5EFA\u6210\u7C7B",i)+e("\u5899\u6BB5 / \u53D7\u963B",t[3]+" \u6BB5 / "+t[4]+" \u6BB5")+(t[5]>=0?e("\u9662\u5185\u8DEF\u6C34\u50CF\u5143",t[5]?t[6]+" / "+t[5]:"\u65E0\u6709\u6548\u6837\u672C"):e("\u9662\u5730","\u672A\u5355\u72EC\u63A8\u6F14"))+(t[7]?e(t[15]?"\u63A8\u6F14\u5165\u53E3":"\u5F00\u53E3\u5907\u67E5",t[7]+"\u4FA7 \xB7 "+t[8]):"")+e("\u5386\u53F2\u5F71\u50CF\u76EE\u5F55",t[10]?t[10]+" \u7EC4\u5B8C\u6574\u8986\u76D6":"\u65E0\u5B8C\u6574\u8986\u76D6")+'<p>\u5730\u7C7B\u8986\u76D6\u548C\u8F6E\u5ED3\u91CD\u5408\u4E0D\u80FD\u786E\u8BC1\u5C4B\u9762\u3002\u672A\u53D6\u5F97\u6863\u6848\u539F\u7247\u6216\u5BF9\u5E94\u8FD9\u680B\u5EFA\u7B51\u7684\u7ACB\u9762\u5B9E\u62CD\u3002<a href="../sources.html#spatial" target="_blank" rel="noopener">\u6838\u5BF9\u65B9\u6CD5 \u2197</a></p></details>'}function zl(){let n=x("spaceWalk"),e=Wt.filter(t=>jo[t[0]]?.[9]==="\u9662\u5730\u9700\u6838\u67E5");n.disabled=!e.length,n.textContent=e.length?"\u590D\u67E5\u9662\u5730 \xB7 "+e.length:"\u6B63\u5728\u8F7D\u5165\u9662\u5730",n.onclick=()=>{if(!e.length)return;let t=e[Pg++%e.length];Di(t);let i=x("detail").querySelector(".spaceReview");i&&(i.open=!0)}}async function BI(n){jo={},Pg=0,zl(),x("spaceCSV").href="\u6570\u636E/"+de+"_\u7A7A\u95F4\u6838\u5BF9.csv",x("orbitCSV").href="\u6570\u636E/"+de+"_\u6863\u6848\u5019\u9009.csv";try{let e=await jt("web/update/"+de+"_space.json.gz",!0);if(n!==yt)return;jo=e,zl();let t=mt.get(Number(ct))||mt.get(ct);t&&!x("detail").hidden&&e[ct]&&ec(t)}catch{n===yt&&(x("spaceWalk").textContent="\u9662\u5730\u8D44\u6599\u6682\u4E0D\u53EF\u7528")}}function Ug(n){x("stage").classList.toggle("compactInfo",n),x("foldInfo").textContent=n?"\u56FE\u5C42\u4E0E\u6838\u5BF9 \u2193":"\u6536\u8D77\u9762\u677F \u2191",x("foldInfo").setAttribute("aria-expanded",String(!n))}x("foldInfo").onclick=()=>Ug(!x("stage").classList.contains("compactInfo"));matchMedia("(max-width:650px)").matches&&Ug(!0);function wI(){if(Lt.clientWidth>650||Lt.clientHeight<410)return;let n=Ke.position.clone().sub(Be.target);if(n.z<=0)return;let e=new an(0,1,0).applyQuaternion(Ke.quaternion);e.addScaledVector(n,-e.z/n.z);let t=e.multiplyScalar(-.56*n.length()*Math.tan(Math.PI*Ke.getEffectiveFOV()/360));Be.target.add(t),Ke.position.add(t),Be.update()}yg(new URLSearchParams(location.search).get("site")==="NX"?"NX":"LH");})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
