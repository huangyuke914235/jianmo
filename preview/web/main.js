(()=>{var bi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ei={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},rh=0,sl=1,Ah=2;var Lr=1,oh=2,Yn=3,Ai=0,jt=1,sn=2,hi=0,Qi=1,rl=2,Al=3,ol=4,ah=5,_i=100,lh=101,ch=102,hh=103,gh=104,uh=200,dh=201,fh=202,ph=203,wA=204,SA=205,mh=206,Ch=207,Ih=208,yh=209,vh=210,_h=211,Mh=212,xh=213,Bh=214,JA=0,jA=1,$A=2,Ki=3,eo=4,to=5,no=6,io=7,al=0,wh=1,Sh=2,gi=0,bh=1,Eh=2,Dh=3,Th=4,Fh=5,Rh=6,Lh=7;var ll=300,Ji=301,ji=302,so=303,ro=304,Pr=306,bA=1e3,vi=1001,EA=1002,Wt=1003,Ph=1004;var Ur=1005;var Zt=1006,Ao=1007;var Mn=1008,cl=1008,Pn=1009,hl=1010,gl=1011,Us=1012,oo=1013,Di=1014,Un=1015,Ns=1016,ao=1017,lo=1018,Hs=1020,ul=35902,dl=35899,fl=1021,pl=1022,kt=1023,xs=1026,Gs=1027,co=1028,ho=1029,ml=1030,go=1031;var uo=1033,Nr=33776,Hr=33777,Gr=33778,kr=33779,fo=35840,po=35841,mo=35842,Co=35843,Io=36196,yo=37492,vo=37496,_o=37808,Mo=37809,xo=37810,Bo=37811,wo=37812,So=37813,bo=37814,Eo=37815,Do=37816,To=37817,Fo=37818,Ro=37819,Lo=37820,Po=37821,Uo=36492,No=36494,Ho=36495,Go=36283,ko=36284,Oo=36285,zo=36286;var cr=2300,DA=2301,xA=2302,Ya=2400,Za=2401,Ja=2402;var Uh=3200,Nh=3201;var Cl=0,Hh=1,ui="",Gt="srgb",Wi="srgb-linear",hr="linear",tt="srgb";var Vi=7680;var ja=519,Gh=512,kh=513,Oh=514,Il=515,zh=516,Vh=517,Qh=518,Kh=519,$a=35044;var yl="300 es",Fn=2e3,gr=2001;var Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,A=s.length;r<A;r++)s[r].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tc=1234567,_s=Math.PI/180,Bs=180/Math.PI;function ks(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function vl(n,e){return(n%e+e)%e}function pu(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function mu(n,e,t){return n!==e?(t-n)/(e-n):0}function lr(n,e,t){return(1-t)*n+t*e}function Cu(n,e,t,i){return lr(n,e,1-Math.exp(-t*i))}function Iu(n,e=1){return e-Math.abs(vl(n,e*2)-e)}function yu(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function vu(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function _u(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Mu(n,e){return n+Math.random()*(e-n)}function xu(n){return n*(.5-Math.random())}function Bu(n){n!==void 0&&(Tc=n);let e=Tc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wu(n){return n*_s}function Su(n){return n*Bs}function bu(n){return(n&n-1)===0&&n!==0}function Eu(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Du(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Tu(n,e,t,i,s){let r=Math.cos,A=Math.sin,o=r(t/2),a=A(t/2),l=r((e+i)/2),c=A((e+i)/2),h=r((e-i)/2),g=A((e-i)/2),u=r((i-e)/2),p=A((i-e)/2);switch(s){case"XYX":n.set(o*c,a*h,a*g,o*l);break;case"YZY":n.set(a*g,o*c,a*h,o*l);break;case"ZXZ":n.set(a*h,a*g,o*c,o*l);break;case"XZX":n.set(o*c,a*p,a*u,o*l);break;case"YXY":n.set(a*u,o*c,a*p,o*l);break;case"ZYZ":n.set(a*p,a*u,o*c,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Yt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Or={DEG2RAD:_s,RAD2DEG:Bs,generateUUID:ks,clamp:Qe,euclideanModulo:vl,mapLinear:pu,inverseLerp:mu,lerp:lr,damp:Cu,pingpong:Iu,smoothstep:yu,smootherstep:vu,randInt:_u,randFloat:Mu,randFloatSpread:xu,seededRandom:Bu,degToRad:wu,radToDeg:Su,isPowerOfTwo:bu,ceilPowerOfTwo:Eu,floorPowerOfTwo:Du,setQuaternionFromProperEuler:Tu,normalize:Yt,denormalize:vs},De=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,A=this.y-e.y;return this.x=r*i-A*s+e.x,this.y=r*s+A*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,A,o){let a=i[s+0],l=i[s+1],c=i[s+2],h=i[s+3],g=r[A+0],u=r[A+1],p=r[A+2],m=r[A+3];if(o===0){e[t+0]=a,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(o===1){e[t+0]=g,e[t+1]=u,e[t+2]=p,e[t+3]=m;return}if(h!==m||a!==g||l!==u||c!==p){let f=1-o,d=a*g+l*u+c*p+h*m,M=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){let E=Math.sqrt(x),b=Math.atan2(E,d*M);f=Math.sin(f*b)/E,o=Math.sin(o*b)/E}let _=o*M;if(a=a*f+g*_,l=l*f+u*_,c=c*f+p*_,h=h*f+m*_,f===1-o){let E=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=E,l*=E,c*=E,h*=E}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,A){let o=i[s],a=i[s+1],l=i[s+2],c=i[s+3],h=r[A],g=r[A+1],u=r[A+2],p=r[A+3];return e[t]=o*p+c*h+a*u-l*g,e[t+1]=a*p+c*g+l*h-o*u,e[t+2]=l*p+c*u+o*g-a*h,e[t+3]=c*p-o*h-a*g-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,A=e._order,o=Math.cos,a=Math.sin,l=o(i/2),c=o(s/2),h=o(r/2),g=a(i/2),u=a(s/2),p=a(r/2);switch(A){case"XYZ":this._x=g*c*h+l*u*p,this._y=l*u*h-g*c*p,this._z=l*c*p+g*u*h,this._w=l*c*h-g*u*p;break;case"YXZ":this._x=g*c*h+l*u*p,this._y=l*u*h-g*c*p,this._z=l*c*p-g*u*h,this._w=l*c*h+g*u*p;break;case"ZXY":this._x=g*c*h-l*u*p,this._y=l*u*h+g*c*p,this._z=l*c*p+g*u*h,this._w=l*c*h-g*u*p;break;case"ZYX":this._x=g*c*h-l*u*p,this._y=l*u*h+g*c*p,this._z=l*c*p-g*u*h,this._w=l*c*h+g*u*p;break;case"YZX":this._x=g*c*h+l*u*p,this._y=l*u*h+g*c*p,this._z=l*c*p-g*u*h,this._w=l*c*h-g*u*p;break;case"XZY":this._x=g*c*h-l*u*p,this._y=l*u*h-g*c*p,this._z=l*c*p+g*u*h,this._w=l*c*h+g*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+A)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],A=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10],g=i+o+h;if(g>0){let u=.5/Math.sqrt(g+1);this._w=.25/u,this._x=(c-a)*u,this._y=(r-l)*u,this._z=(A-s)*u}else if(i>o&&i>h){let u=2*Math.sqrt(1+i-o-h);this._w=(c-a)/u,this._x=.25*u,this._y=(s+A)/u,this._z=(r+l)/u}else if(o>h){let u=2*Math.sqrt(1+o-i-h);this._w=(r-l)/u,this._x=(s+A)/u,this._y=.25*u,this._z=(a+c)/u}else{let u=2*Math.sqrt(1+h-i-o);this._w=(A-s)/u,this._x=(r+l)/u,this._y=(a+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,A=e._w,o=t._x,a=t._y,l=t._z,c=t._w;return this._x=i*c+A*o+s*l-r*a,this._y=s*c+A*a+r*o-i*l,this._z=r*c+A*l+i*a-s*o,this._w=A*c-i*o-s*a-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,A=this._w,o=A*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=A,this._x=i,this._y=s,this._z=r,this;let a=1-o*o;if(a<=Number.EPSILON){let u=1-t;return this._w=u*A+t*this._w,this._x=u*i+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let l=Math.sqrt(a),c=Math.atan2(l,o),h=Math.sin((1-t)*c)/l,g=Math.sin(t*c)/l;return this._w=A*h+this._w*g,this._x=i*h+this._x*g,this._y=s*h+this._y*g,this._z=r*h+this._z*g,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,A=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*A,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*A,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*A,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,A=e.y,o=e.z,a=e.w,l=2*(A*s-o*i),c=2*(o*t-r*s),h=2*(r*i-A*t);return this.x=t+a*l+A*h-o*c,this.y=i+a*c+o*l-r*h,this.z=s+a*h+r*c-A*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,A=t.x,o=t.y,a=t.z;return this.x=s*a-r*o,this.y=r*A-i*a,this.z=i*o-s*A,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ba.copy(this).projectOnVector(e),this.sub(Ba)}reflect(e){return this.sub(Ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ba=new L,Fc=new _n,Ge=class n{constructor(e,t,i,s,r,A,o,a,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,A,o,a,l)}set(e,t,i,s,r,A,o,a,l){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=a,c[6]=i,c[7]=A,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,A=i[0],o=i[3],a=i[6],l=i[1],c=i[4],h=i[7],g=i[2],u=i[5],p=i[8],m=s[0],f=s[3],d=s[6],M=s[1],x=s[4],_=s[7],E=s[2],b=s[5],w=s[8];return r[0]=A*m+o*M+a*E,r[3]=A*f+o*x+a*b,r[6]=A*d+o*_+a*w,r[1]=l*m+c*M+h*E,r[4]=l*f+c*x+h*b,r[7]=l*d+c*_+h*w,r[2]=g*m+u*M+p*E,r[5]=g*f+u*x+p*b,r[8]=g*d+u*_+p*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],A=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*A*c-t*o*l-i*r*c+i*o*a+s*r*l-s*A*a}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],A=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=c*A-o*l,g=o*a-c*r,u=l*r-A*a,p=t*h+i*g+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=h*m,e[1]=(s*l-c*i)*m,e[2]=(o*i-s*A)*m,e[3]=g*m,e[4]=(c*t-s*a)*m,e[5]=(s*r-o*t)*m,e[6]=u*m,e[7]=(i*a-l*t)*m,e[8]=(A*t-i*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,A,o){let a=Math.cos(r),l=Math.sin(r);return this.set(i*a,i*l,-i*(a*A+l*o)+A+e,-s*l,s*a,-s*(-l*A+a*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(wa.makeScale(e,t)),this}rotate(e){return this.premultiply(wa.makeRotation(-e)),this}translate(e,t){return this.premultiply(wa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wa=new Ge;function _l(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ws(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wh(){let n=ws("canvas");return n.style.display="block",n}var Rc={};function Ss(n){n in Rc||(Rc[n]=!0,console.warn(n))}function qh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Lc=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pc=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fu(){let n={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(s,r,A){return this.enabled===!1||r===A||!r||!A||(this.spaces[r].transfer===tt&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[A].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[A].fromXYZ)),this.spaces[A].transfer===tt&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,A){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[A].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wi]:{primaries:e,whitePoint:i,transfer:hr,toXYZ:Lc,fromXYZ:Pc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:i,transfer:tt,toXYZ:Lc,fromXYZ:Pc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),n}var Ze=Fu();function ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ms(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var os,TA=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{os===void 0&&(os=ws("canvas")),os.width=e.width,os.height=e.height;let s=os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=os}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ws("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let A=0;A<r.length;A++)r[A]=ri(r[A]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ri(t[i]/255)*255):t[i]=ri(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ru=0,bs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=ks(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let A=0,o=s.length;A<o;A++)s[A].isDataTexture?r.push(Sa(s[A].image)):r.push(Sa(s[A]))}else r=Sa(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Sa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?TA.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lu=0,ba=new L,Jt=class n extends Kn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=vi,s=vi,r=Zt,A=Mn,o=kt,a=Pn,l=n.DEFAULT_ANISOTROPY,c=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=ks(),this.name="",this.source=new bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=A,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ba).x}get height(){return this.source.getSize(ba).y}get depth(){return this.source.getSize(ba).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ll)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bA:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case EA:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bA:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case EA:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=ll;Jt.DEFAULT_ANISOTROPY=1;var ot=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,A=e.elements;return this.x=A[0]*t+A[4]*i+A[8]*s+A[12]*r,this.y=A[1]*t+A[5]*i+A[9]*s+A[13]*r,this.z=A[2]*t+A[6]*i+A[10]*s+A[14]*r,this.w=A[3]*t+A[7]*i+A[11]*s+A[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,a=e.elements,l=a[0],c=a[4],h=a[8],g=a[1],u=a[5],p=a[9],m=a[2],f=a[6],d=a[10];if(Math.abs(c-g)<.01&&Math.abs(h-m)<.01&&Math.abs(p-f)<.01){if(Math.abs(c+g)<.1&&Math.abs(h+m)<.1&&Math.abs(p+f)<.1&&Math.abs(l+u+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,_=(u+1)/2,E=(d+1)/2,b=(c+g)/4,w=(h+m)/4,T=(p+f)/4;return x>_&&x>E?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=b/i,r=w/i):_>E?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=b/s,r=T/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=w/r,s=T/r),this.set(i,s,r,t),this}let M=Math.sqrt((f-p)*(f-p)+(h-m)*(h-m)+(g-c)*(g-c));return Math.abs(M)<.001&&(M=1),this.x=(f-p)/M,this.y=(h-m)/M,this.z=(g-c)/M,this.w=Math.acos((l+u+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},FA=class extends Kn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Jt(s);this.textures=[];let A=i.count;for(let o=0;o<A;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new bs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends FA{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ur=class extends Jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var RA=class extends Jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let A=0,o=r.count;A<o;A++)e.isMesh===!0?e.getVertexPosition(A,En):En.fromBufferAttribute(r,A),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eA.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),eA.copy(i.boundingBox)),eA.applyMatrix4(e.matrixWorld),this.union(eA)}let s=e.children;for(let r=0,A=s.length;r<A;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(nr),tA.subVectors(this.max,nr),as.subVectors(e.a,nr),ls.subVectors(e.b,nr),cs.subVectors(e.c,nr),fi.subVectors(ls,as),pi.subVectors(cs,ls),Gi.subVectors(as,cs);let t=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Gi.z,Gi.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Gi.z,0,-Gi.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Gi.y,Gi.x,0];return!Ea(t,as,ls,cs,tA)||(t=[1,0,0,0,1,0,0,0,1],!Ea(t,as,ls,cs,tA))?!1:(nA.crossVectors(fi,pi),t=[nA.x,nA.y,nA.z],Ea(t,as,ls,cs,tA))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$n=[new L,new L,new L,new L,new L,new L,new L,new L],En=new L,eA=new qn,as=new L,ls=new L,cs=new L,fi=new L,pi=new L,Gi=new L,nr=new L,tA=new L,nA=new L,ki=new L;function Ea(n,e,t,i,s){for(let r=0,A=n.length-3;r<=A;r+=3){ki.fromArray(n,r);let o=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),a=e.dot(ki),l=t.dot(ki),c=i.dot(ki);if(Math.max(-Math.max(a,l,c),Math.min(a,l,c))>o)return!1}return!0}var Pu=new qn,ir=new L,Da=new L,oi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Pu.setFromPoints(e).getCenter(i);let s=0;for(let r=0,A=e.length;r<A;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ir.subVectors(e,this.center);let t=ir.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ir,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Da.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ir.copy(e.center).add(Da)),this.expandByPoint(ir.copy(e.center).sub(Da))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ei=new L,Ta=new L,iA=new L,mi=new L,Fa=new L,sA=new L,Ra=new L,Mi=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ta.copy(e).add(t).multiplyScalar(.5),iA.copy(t).sub(e).normalize(),mi.copy(this.origin).sub(Ta);let r=e.distanceTo(t)*.5,A=-this.direction.dot(iA),o=mi.dot(this.direction),a=-mi.dot(iA),l=mi.lengthSq(),c=Math.abs(1-A*A),h,g,u,p;if(c>0)if(h=A*a-o,g=A*o-a,p=r*c,h>=0)if(g>=-p)if(g<=p){let m=1/c;h*=m,g*=m,u=h*(h+A*g+2*o)+g*(A*h+g+2*a)+l}else g=r,h=Math.max(0,-(A*g+o)),u=-h*h+g*(g+2*a)+l;else g=-r,h=Math.max(0,-(A*g+o)),u=-h*h+g*(g+2*a)+l;else g<=-p?(h=Math.max(0,-(-A*r+o)),g=h>0?-r:Math.min(Math.max(-r,-a),r),u=-h*h+g*(g+2*a)+l):g<=p?(h=0,g=Math.min(Math.max(-r,-a),r),u=g*(g+2*a)+l):(h=Math.max(0,-(A*r+o)),g=h>0?r:Math.min(Math.max(-r,-a),r),u=-h*h+g*(g+2*a)+l);else g=A>0?-r:r,h=Math.max(0,-(A*g+o)),u=-h*h+g*(g+2*a)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ta).addScaledVector(iA,g),u}intersectSphere(e,t){ei.subVectors(e.center,this.origin);let i=ei.dot(this.direction),s=ei.dot(ei)-i*i,r=e.radius*e.radius;if(s>r)return null;let A=Math.sqrt(r-s),o=i-A,a=i+A;return a<0?null:o<0?this.at(a,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,A,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,g=this.origin;return l>=0?(i=(e.min.x-g.x)*l,s=(e.max.x-g.x)*l):(i=(e.max.x-g.x)*l,s=(e.min.x-g.x)*l),c>=0?(r=(e.min.y-g.y)*c,A=(e.max.y-g.y)*c):(r=(e.max.y-g.y)*c,A=(e.min.y-g.y)*c),i>A||r>s||((r>i||isNaN(i))&&(i=r),(A<s||isNaN(s))&&(s=A),h>=0?(o=(e.min.z-g.z)*h,a=(e.max.z-g.z)*h):(o=(e.max.z-g.z)*h,a=(e.min.z-g.z)*h),i>a||o>s)||((o>i||i!==i)&&(i=o),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,i,s,r){Fa.subVectors(t,e),sA.subVectors(i,e),Ra.crossVectors(Fa,sA);let A=this.direction.dot(Ra),o;if(A>0){if(s)return null;o=1}else if(A<0)o=-1,A=-A;else return null;mi.subVectors(this.origin,e);let a=o*this.direction.dot(sA.crossVectors(mi,sA));if(a<0)return null;let l=o*this.direction.dot(Fa.cross(mi));if(l<0||a+l>A)return null;let c=-o*mi.dot(Ra);return c<0?null:this.at(c/A,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class n{constructor(e,t,i,s,r,A,o,a,l,c,h,g,u,p,m,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,A,o,a,l,c,h,g,u,p,m,f)}set(e,t,i,s,r,A,o,a,l,c,h,g,u,p,m,f){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=A,d[9]=o,d[13]=a,d[2]=l,d[6]=c,d[10]=h,d[14]=g,d[3]=u,d[7]=p,d[11]=m,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/hs.setFromMatrixColumn(e,0).length(),r=1/hs.setFromMatrixColumn(e,1).length(),A=1/hs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*A,t[9]=i[9]*A,t[10]=i[10]*A,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,A=Math.cos(i),o=Math.sin(i),a=Math.cos(s),l=Math.sin(s),c=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let g=A*c,u=A*h,p=o*c,m=o*h;t[0]=a*c,t[4]=-a*h,t[8]=l,t[1]=u+p*l,t[5]=g-m*l,t[9]=-o*a,t[2]=m-g*l,t[6]=p+u*l,t[10]=A*a}else if(e.order==="YXZ"){let g=a*c,u=a*h,p=l*c,m=l*h;t[0]=g+m*o,t[4]=p*o-u,t[8]=A*l,t[1]=A*h,t[5]=A*c,t[9]=-o,t[2]=u*o-p,t[6]=m+g*o,t[10]=A*a}else if(e.order==="ZXY"){let g=a*c,u=a*h,p=l*c,m=l*h;t[0]=g-m*o,t[4]=-A*h,t[8]=p+u*o,t[1]=u+p*o,t[5]=A*c,t[9]=m-g*o,t[2]=-A*l,t[6]=o,t[10]=A*a}else if(e.order==="ZYX"){let g=A*c,u=A*h,p=o*c,m=o*h;t[0]=a*c,t[4]=p*l-u,t[8]=g*l+m,t[1]=a*h,t[5]=m*l+g,t[9]=u*l-p,t[2]=-l,t[6]=o*a,t[10]=A*a}else if(e.order==="YZX"){let g=A*a,u=A*l,p=o*a,m=o*l;t[0]=a*c,t[4]=m-g*h,t[8]=p*h+u,t[1]=h,t[5]=A*c,t[9]=-o*c,t[2]=-l*c,t[6]=u*h+p,t[10]=g-m*h}else if(e.order==="XZY"){let g=A*a,u=A*l,p=o*a,m=o*l;t[0]=a*c,t[4]=-h,t[8]=l*c,t[1]=g*h+m,t[5]=A*c,t[9]=u*h-p,t[2]=p*h-u,t[6]=o*c,t[10]=m*h+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uu,e,Nu)}lookAt(e,t,i){let s=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Ci.crossVectors(i,gn),Ci.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Ci.crossVectors(i,gn)),Ci.normalize(),rA.crossVectors(gn,Ci),s[0]=Ci.x,s[4]=rA.x,s[8]=gn.x,s[1]=Ci.y,s[5]=rA.y,s[9]=gn.y,s[2]=Ci.z,s[6]=rA.z,s[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,A=i[0],o=i[4],a=i[8],l=i[12],c=i[1],h=i[5],g=i[9],u=i[13],p=i[2],m=i[6],f=i[10],d=i[14],M=i[3],x=i[7],_=i[11],E=i[15],b=s[0],w=s[4],T=s[8],v=s[12],I=s[1],F=s[5],U=s[9],O=s[13],V=s[2],X=s[6],K=s[10],j=s[14],z=s[3],re=s[7],he=s[11],Ce=s[15];return r[0]=A*b+o*I+a*V+l*z,r[4]=A*w+o*F+a*X+l*re,r[8]=A*T+o*U+a*K+l*he,r[12]=A*v+o*O+a*j+l*Ce,r[1]=c*b+h*I+g*V+u*z,r[5]=c*w+h*F+g*X+u*re,r[9]=c*T+h*U+g*K+u*he,r[13]=c*v+h*O+g*j+u*Ce,r[2]=p*b+m*I+f*V+d*z,r[6]=p*w+m*F+f*X+d*re,r[10]=p*T+m*U+f*K+d*he,r[14]=p*v+m*O+f*j+d*Ce,r[3]=M*b+x*I+_*V+E*z,r[7]=M*w+x*F+_*X+E*re,r[11]=M*T+x*U+_*K+E*he,r[15]=M*v+x*O+_*j+E*Ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],A=e[1],o=e[5],a=e[9],l=e[13],c=e[2],h=e[6],g=e[10],u=e[14],p=e[3],m=e[7],f=e[11],d=e[15];return p*(+r*a*h-s*l*h-r*o*g+i*l*g+s*o*u-i*a*u)+m*(+t*a*u-t*l*g+r*A*g-s*A*u+s*l*c-r*a*c)+f*(+t*l*h-t*o*u-r*A*h+i*A*u+r*o*c-i*l*c)+d*(-s*o*c-t*a*h+t*o*g+s*A*h-i*A*g+i*a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],A=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=e[9],g=e[10],u=e[11],p=e[12],m=e[13],f=e[14],d=e[15],M=h*f*l-m*g*l+m*a*u-o*f*u-h*a*d+o*g*d,x=p*g*l-c*f*l-p*a*u+A*f*u+c*a*d-A*g*d,_=c*m*l-p*h*l+p*o*u-A*m*u-c*o*d+A*h*d,E=p*h*a-c*m*a-p*o*g+A*m*g+c*o*f-A*h*f,b=t*M+i*x+s*_+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return e[0]=M*w,e[1]=(m*g*r-h*f*r-m*s*u+i*f*u+h*s*d-i*g*d)*w,e[2]=(o*f*r-m*a*r+m*s*l-i*f*l-o*s*d+i*a*d)*w,e[3]=(h*a*r-o*g*r-h*s*l+i*g*l+o*s*u-i*a*u)*w,e[4]=x*w,e[5]=(c*f*r-p*g*r+p*s*u-t*f*u-c*s*d+t*g*d)*w,e[6]=(p*a*r-A*f*r-p*s*l+t*f*l+A*s*d-t*a*d)*w,e[7]=(A*g*r-c*a*r+c*s*l-t*g*l-A*s*u+t*a*u)*w,e[8]=_*w,e[9]=(p*h*r-c*m*r-p*i*u+t*m*u+c*i*d-t*h*d)*w,e[10]=(A*m*r-p*o*r+p*i*l-t*m*l-A*i*d+t*o*d)*w,e[11]=(c*o*r-A*h*r-c*i*l+t*h*l+A*i*u-t*o*u)*w,e[12]=E*w,e[13]=(c*m*s-p*h*s+p*i*g-t*m*g-c*i*f+t*h*f)*w,e[14]=(p*o*s-A*m*s-p*i*a+t*m*a+A*i*f-t*o*f)*w,e[15]=(A*h*s-c*o*s+c*i*a-t*h*a-A*i*g+t*o*g)*w,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,A=e.x,o=e.y,a=e.z,l=r*A,c=r*o;return this.set(l*A+i,l*o-s*a,l*a+s*o,0,l*o+s*a,c*o+i,c*a-s*A,0,l*a-s*o,c*a+s*A,r*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,A){return this.set(1,i,r,0,e,1,A,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,A=t._y,o=t._z,a=t._w,l=r+r,c=A+A,h=o+o,g=r*l,u=r*c,p=r*h,m=A*c,f=A*h,d=o*h,M=a*l,x=a*c,_=a*h,E=i.x,b=i.y,w=i.z;return s[0]=(1-(m+d))*E,s[1]=(u+_)*E,s[2]=(p-x)*E,s[3]=0,s[4]=(u-_)*b,s[5]=(1-(g+d))*b,s[6]=(f+M)*b,s[7]=0,s[8]=(p+x)*w,s[9]=(f-M)*w,s[10]=(1-(g+m))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=hs.set(s[0],s[1],s[2]).length(),A=hs.set(s[4],s[5],s[6]).length(),o=hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Dn.copy(this);let l=1/r,c=1/A,h=1/o;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=c,Dn.elements[5]*=c,Dn.elements[6]*=c,Dn.elements[8]*=h,Dn.elements[9]*=h,Dn.elements[10]*=h,t.setFromRotationMatrix(Dn),i.x=r,i.y=A,i.z=o,this}makePerspective(e,t,i,s,r,A,o=Fn,a=!1){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),g=(t+e)/(t-e),u=(i+s)/(i-s),p,m;if(a)p=r/(A-r),m=A*r/(A-r);else if(o===Fn)p=-(A+r)/(A-r),m=-2*A*r/(A-r);else if(o===gr)p=-A/(A-r),m=-A*r/(A-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=g,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,A,o=Fn,a=!1){let l=this.elements,c=2/(t-e),h=2/(i-s),g=-(t+e)/(t-e),u=-(i+s)/(i-s),p,m;if(a)p=1/(A-r),m=A/(A-r);else if(o===Fn)p=-2/(A-r),m=-(A+r)/(A-r);else if(o===gr)p=-1/(A-r),m=-r/(A-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=g,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},hs=new L,Dn=new $e,Uu=new L(0,0,0),Nu=new L(1,1,1),Ci=new L,rA=new L,gn=new L,Uc=new $e,Nc=new _n,Rn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],A=s[4],o=s[8],a=s[1],l=s[5],c=s[9],h=s[2],g=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-A,r)):(this._x=Math.atan2(g,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-A,l)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(g,u),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-A,l));break;case"YZX":this._z=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Qe(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(g,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nc.setFromEuler(this),this.setFromQuaternion(Nc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hu=0,Hc=new L,gs=new _n,ti=new $e,AA=new L,sr=new L,Gu=new L,ku=new _n,Gc=new L(1,0,0),kc=new L(0,1,0),Oc=new L(0,0,1),zc={type:"added"},Ou={type:"removed"},us={type:"childadded",child:null},La={type:"childremoved",child:null},yt=class n extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Rn,i=new _n,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function A(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(A),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new Ge}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis(Gc,e)}rotateY(e){return this.rotateOnAxis(kc,e)}rotateZ(e){return this.rotateOnAxis(Oc,e)}translateOnAxis(e,t){return Hc.copy(e).applyQuaternion(this.quaternion),this.position.add(Hc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gc,e)}translateY(e){return this.translateOnAxis(kc,e)}translateZ(e){return this.translateOnAxis(Oc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?AA.copy(e):AA.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(sr,AA,this.up):ti.lookAt(AA,sr,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(ti),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zc),us.child=e,this.dispatchEvent(us),us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ou),La.child=e,this.dispatchEvent(La),La.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zc),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let A=this.children[i].getObjectByProperty(e,t);if(A!==void 0)return A}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,A=s.length;r<A;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,e,Gu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,ku,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,A=s.length;r<A;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];r(e.shapes,h)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(r(e.materials,this.material[a]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];s.animations.push(r(e.animations,a))}}if(t){let o=A(e.geometries),a=A(e.materials),l=A(e.textures),c=A(e.images),h=A(e.shapes),g=A(e.skeletons),u=A(e.animations),p=A(e.nodes);o.length>0&&(i.geometries=o),a.length>0&&(i.materials=a),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),g.length>0&&(i.skeletons=g),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function A(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};yt.DEFAULT_UP=new L(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new L,ni=new L,Pa=new L,ii=new L,ds=new L,fs=new L,Vc=new L,Ua=new L,Na=new L,Ha=new L,Ga=new ot,ka=new ot,Oa=new ot,si=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Tn.subVectors(e,t),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Tn.subVectors(s,t),ni.subVectors(i,t),Pa.subVectors(e,t);let A=Tn.dot(Tn),o=Tn.dot(ni),a=Tn.dot(Pa),l=ni.dot(ni),c=ni.dot(Pa),h=A*l-o*o;if(h===0)return r.set(0,0,0),null;let g=1/h,u=(l*a-o*c)*g,p=(A*c-o*a)*g;return r.set(1-u-p,p,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,i,s,r,A,o,a){return this.getBarycoord(e,t,i,s,ii)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,ii.x),a.addScaledVector(A,ii.y),a.addScaledVector(o,ii.z),a)}static getInterpolatedAttribute(e,t,i,s,r,A){return Ga.setScalar(0),ka.setScalar(0),Oa.setScalar(0),Ga.fromBufferAttribute(e,t),ka.fromBufferAttribute(e,i),Oa.fromBufferAttribute(e,s),A.setScalar(0),A.addScaledVector(Ga,r.x),A.addScaledVector(ka,r.y),A.addScaledVector(Oa,r.z),A}static isFrontFacing(e,t,i,s){return Tn.subVectors(i,t),ni.subVectors(e,t),Tn.cross(ni).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Tn.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,A,o;ds.subVectors(s,i),fs.subVectors(r,i),Ua.subVectors(e,i);let a=ds.dot(Ua),l=fs.dot(Ua);if(a<=0&&l<=0)return t.copy(i);Na.subVectors(e,s);let c=ds.dot(Na),h=fs.dot(Na);if(c>=0&&h<=c)return t.copy(s);let g=a*h-c*l;if(g<=0&&a>=0&&c<=0)return A=a/(a-c),t.copy(i).addScaledVector(ds,A);Ha.subVectors(e,r);let u=ds.dot(Ha),p=fs.dot(Ha);if(p>=0&&u<=p)return t.copy(r);let m=u*l-a*p;if(m<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(fs,o);let f=c*p-u*h;if(f<=0&&h-c>=0&&u-p>=0)return Vc.subVectors(r,s),o=(h-c)/(h-c+(u-p)),t.copy(s).addScaledVector(Vc,o);let d=1/(f+m+g);return A=m*d,o=g*d,t.copy(i).addScaledVector(ds,A).addScaledVector(fs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},oA={h:0,s:0,l:0};function za(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Pe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ze.workingColorSpace){if(e=vl(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,A=2*i-r;this.r=za(A,r,e+1/3),this.g=za(A,r,e),this.b=za(A,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,A=s[1],o=s[2];switch(A){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],A=r.length;if(A===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(A===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let i=Xh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return Ze.workingToColorSpace(Qt.copy(this),e),Math.round(Qe(Qt.r*255,0,255))*65536+Math.round(Qe(Qt.g*255,0,255))*256+Math.round(Qe(Qt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Qt.copy(this),t);let i=Qt.r,s=Qt.g,r=Qt.b,A=Math.max(i,s,r),o=Math.min(i,s,r),a,l,c=(o+A)/2;if(o===A)a=0,l=0;else{let h=A-o;switch(l=c<=.5?h/(A+o):h/(2-A-o),A){case i:a=(s-r)/h+(s<r?6:0);break;case s:a=(r-i)/h+2;break;case r:a=(i-s)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Gt){Ze.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,i=Qt.g,s=Qt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(oA);let i=lr(Ii.h,oA.h,t),s=lr(Ii.s,oA.s,t),r=lr(Ii.l,oA.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Pe;Pe.NAMES=Xh;var zu=0,Xn=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=Qi,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wA,this.blendDst=SA,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ja,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(i.blending=this.blending),this.side!==Ai&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wA&&(i.blendSrc=this.blendSrc),this.blendDst!==SA&&(i.blendDst=this.blendDst),this.blendEquation!==_i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ja&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let A=[];for(let o in r){let a=r[o];delete a.metadata,A.push(a)}return A}if(t){let r=s(e.textures),A=s(e.images);r.length>0&&(i.textures=r),A.length>0&&(i.images=A)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},xi=class extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Mt=new L,aA=new De,Vu=0,It=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=$a,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)aA.fromBufferAttribute(this,t),aA.applyMatrix3(e),this.setXY(t,aA.x,aA.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=vs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),s=Yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),s=Yt(s,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$a&&(e.usage=this.usage),e}};var dr=class extends It{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var fr=class extends It{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ct=class extends It{constructor(e,t,i){super(new Float32Array(e),t,i)}},Qu=0,yn=new $e,Va=new yt,ps=new L,un=new qn,rr=new qn,Pt=new L,xt=class n extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_l(e)?fr:dr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ge().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,i){return yn.makeTranslation(e,t,i),this.applyMatrix4(yn),this}scale(e,t,i){return yn.makeScale(e,t,i),this.applyMatrix4(yn),this}lookAt(e){return Va.lookAt(e),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let A=e[s];i.push(A.x,A.y,A.z||0)}this.setAttribute("position",new ct(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,A=t.length;r<A;r++){let o=t[r];rr.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(un.min,rr.min),un.expandByPoint(Pt),Pt.addVectors(un.max,rr.max),un.expandByPoint(Pt)):(un.expandByPoint(rr.min),un.expandByPoint(rr.max))}un.getCenter(i);let s=0;for(let r=0,A=e.count;r<A;r++)Pt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Pt));if(t)for(let r=0,A=t.length;r<A;r++){let o=t[r],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)Pt.fromBufferAttribute(o,l),a&&(ps.fromBufferAttribute(e,l),Pt.add(ps)),s=Math.max(s,i.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*i.count),4));let A=this.getAttribute("tangent"),o=[],a=[];for(let T=0;T<i.count;T++)o[T]=new L,a[T]=new L;let l=new L,c=new L,h=new L,g=new De,u=new De,p=new De,m=new L,f=new L;function d(T,v,I){l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,v),h.fromBufferAttribute(i,I),g.fromBufferAttribute(r,T),u.fromBufferAttribute(r,v),p.fromBufferAttribute(r,I),c.sub(l),h.sub(l),u.sub(g),p.sub(g);let F=1/(u.x*p.y-p.x*u.y);isFinite(F)&&(m.copy(c).multiplyScalar(p.y).addScaledVector(h,-u.y).multiplyScalar(F),f.copy(h).multiplyScalar(u.x).addScaledVector(c,-p.x).multiplyScalar(F),o[T].add(m),o[v].add(m),o[I].add(m),a[T].add(f),a[v].add(f),a[I].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let T=0,v=M.length;T<v;++T){let I=M[T],F=I.start,U=I.count;for(let O=F,V=F+U;O<V;O+=3)d(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let x=new L,_=new L,E=new L,b=new L;function w(T){E.fromBufferAttribute(s,T),b.copy(E);let v=o[T];x.copy(v),x.sub(E.multiplyScalar(E.dot(v))).normalize(),_.crossVectors(b,v);let F=_.dot(a[T])<0?-1:1;A.setXYZW(T,x.x,x.y,x.z,F)}for(let T=0,v=M.length;T<v;++T){let I=M[T],F=I.start,U=I.count;for(let O=F,V=F+U;O<V;O+=3)w(e.getX(O+0)),w(e.getX(O+1)),w(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let g=0,u=i.count;g<u;g++)i.setXYZ(g,0,0,0);let s=new L,r=new L,A=new L,o=new L,a=new L,l=new L,c=new L,h=new L;if(e)for(let g=0,u=e.count;g<u;g+=3){let p=e.getX(g+0),m=e.getX(g+1),f=e.getX(g+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,m),A.fromBufferAttribute(t,f),c.subVectors(A,r),h.subVectors(s,r),c.cross(h),o.fromBufferAttribute(i,p),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,f),o.add(c),a.add(c),l.add(c),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let g=0,u=t.count;g<u;g+=3)s.fromBufferAttribute(t,g+0),r.fromBufferAttribute(t,g+1),A.fromBufferAttribute(t,g+2),c.subVectors(A,r),h.subVectors(s,r),c.cross(h),i.setXYZ(g+0,c.x,c.y,c.z),i.setXYZ(g+1,c.x,c.y,c.z),i.setXYZ(g+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,a){let l=o.array,c=o.itemSize,h=o.normalized,g=new l.constructor(a.length*c),u=0,p=0;for(let m=0,f=a.length;m<f;m++){o.isInterleavedBufferAttribute?u=a[m]*o.data.stride+o.offset:u=a[m]*c;for(let d=0;d<c;d++)g[p++]=l[u++]}return new It(g,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let a=s[o],l=e(a,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let a=[],l=r[o];for(let c=0,h=l.length;c<h;c++){let g=l[c],u=e(g,i);a.push(u)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let A=this.groups;for(let o=0,a=A.length;o<a;o++){let l=A[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let a in i){let l=i[a];e.data.attributes[a]=l.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,g=l.length;h<g;h++){let u=l[h];c.push(u.toJSON(e.data))}c.length>0&&(s[a]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let A=this.groups;A.length>0&&(e.data.groups=JSON.parse(JSON.stringify(A)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],h=r[l];for(let g=0,u=h.length;g<u;g++)c.push(h[g].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let A=e.groups;for(let l=0,c=A.length;l<c;l++){let h=A[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qc=new $e,Oi=new Mi,lA=new oi,Kc=new L,cA=new L,hA=new L,gA=new L,Qa=new L,uA=new L,Wc=new L,dA=new L,Bt=class extends yt{constructor(e=new xt,t=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,A=s.length;r<A;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,A=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){uA.set(0,0,0);for(let a=0,l=r.length;a<l;a++){let c=o[a],h=r[a];c!==0&&(Qa.fromBufferAttribute(h,e),A?uA.addScaledVector(Qa,c):uA.addScaledVector(Qa.sub(t),c))}t.add(uA)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lA.copy(i.boundingSphere),lA.applyMatrix4(r),Oi.copy(e.ray).recast(e.near),!(lA.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(lA,Kc)===null||Oi.origin.distanceToSquared(Kc)>(e.far-e.near)**2))&&(Qc.copy(r).invert(),Oi.copy(e.ray).applyMatrix4(Qc),!(i.boundingBox!==null&&Oi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Oi)))}_computeIntersections(e,t,i){let s,r=this.geometry,A=this.material,o=r.index,a=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,g=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(A))for(let p=0,m=g.length;p<m;p++){let f=g[p],d=A[f.materialIndex],M=Math.max(f.start,u.start),x=Math.min(o.count,Math.min(f.start+f.count,u.start+u.count));for(let _=M,E=x;_<E;_+=3){let b=o.getX(_),w=o.getX(_+1),T=o.getX(_+2);s=fA(this,d,e,i,l,c,h,b,w,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let f=p,d=m;f<d;f+=3){let M=o.getX(f),x=o.getX(f+1),_=o.getX(f+2);s=fA(this,A,e,i,l,c,h,M,x,_),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(A))for(let p=0,m=g.length;p<m;p++){let f=g[p],d=A[f.materialIndex],M=Math.max(f.start,u.start),x=Math.min(a.count,Math.min(f.start+f.count,u.start+u.count));for(let _=M,E=x;_<E;_+=3){let b=_,w=_+1,T=_+2;s=fA(this,d,e,i,l,c,h,b,w,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let f=p,d=m;f<d;f+=3){let M=f,x=f+1,_=f+2;s=fA(this,A,e,i,l,c,h,M,x,_),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Ku(n,e,t,i,s,r,A,o){let a;if(e.side===jt?a=i.intersectTriangle(A,r,s,!0,o):a=i.intersectTriangle(s,r,A,e.side===Ai,o),a===null)return null;dA.copy(o),dA.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(dA);return l<t.near||l>t.far?null:{distance:l,point:dA.clone(),object:n}}function fA(n,e,t,i,s,r,A,o,a,l){n.getVertexPosition(o,cA),n.getVertexPosition(a,hA),n.getVertexPosition(l,gA);let c=Ku(n,e,t,i,cA,hA,gA,Wc);if(c){let h=new L;si.getBarycoord(Wc,cA,hA,gA,h),s&&(c.uv=si.getInterpolatedAttribute(s,o,a,l,h,new De)),r&&(c.uv1=si.getInterpolatedAttribute(r,o,a,l,h,new De)),A&&(c.normal=si.getInterpolatedAttribute(A,o,a,l,h,new L),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let g={a:o,b:a,c:l,normal:new L,materialIndex:0};si.getNormal(cA,hA,gA,g.normal),c.face=g,c.barycoord=h}return c}var ai=class n extends xt{constructor(e=1,t=1,i=1,s=1,r=1,A=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:A};let o=this;s=Math.floor(s),r=Math.floor(r),A=Math.floor(A);let a=[],l=[],c=[],h=[],g=0,u=0;p("z","y","x",-1,-1,i,t,e,A,r,0),p("z","y","x",1,-1,i,t,-e,A,r,1),p("x","z","y",1,1,e,i,t,s,A,2),p("x","z","y",1,-1,e,i,-t,s,A,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(a),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2));function p(m,f,d,M,x,_,E,b,w,T,v){let I=_/w,F=E/T,U=_/2,O=E/2,V=b/2,X=w+1,K=T+1,j=0,z=0,re=new L;for(let he=0;he<K;he++){let Ce=he*F-O;for(let Oe=0;Oe<X;Oe++){let et=Oe*I-U;re[m]=et*M,re[f]=Ce*x,re[d]=V,l.push(re.x,re.y,re.z),re[m]=0,re[f]=0,re[d]=b>0?1:-1,c.push(re.x,re.y,re.z),h.push(Oe/w),h.push(1-he/T),j+=1}}for(let he=0;he<T;he++)for(let Ce=0;Ce<w;Ce++){let Oe=g+Ce+X*he,et=g+Ce+X*(he+1),st=g+(Ce+1)+X*(he+1),Ye=g+(Ce+1)+X*he;a.push(Oe,et,Ye),a.push(et,st,Ye),z+=6}o.addGroup(u,z,v),u+=z,g+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $i(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function qt(n){let e={};for(let t=0;t<n.length;t++){let i=$i(n[t]);for(let s in i)e[s]=i[s]}return e}function Wu(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ml(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var Yh={clone:$i,merge:qt},qu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qu,this.fragmentShader=Xu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$i(e.uniforms),this.uniformsGroups=Wu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let A=this.uniforms[s].value;A&&A.isTexture?t.uniforms[s]={type:"t",value:A.toJSON(e).uuid}:A&&A.isColor?t.uniforms[s]={type:"c",value:A.getHex()}:A&&A.isVector2?t.uniforms[s]={type:"v2",value:A.toArray()}:A&&A.isVector3?t.uniforms[s]={type:"v3",value:A.toArray()}:A&&A.isVector4?t.uniforms[s]={type:"v4",value:A.toArray()}:A&&A.isMatrix3?t.uniforms[s]={type:"m3",value:A.toArray()}:A&&A.isMatrix4?t.uniforms[s]={type:"m4",value:A.toArray()}:t.uniforms[s]={value:A}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},pr=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yi=new L,qc=new De,Xc=new De,Kt=class extends pr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(_s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,qc,Xc),t.subVectors(Xc,qc)}setViewOffset(e,t,i,s,r,A){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=A,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_s*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,A=this.view;if(this.view!==null&&this.view.enabled){let a=A.fullWidth,l=A.fullHeight;r+=A.offsetX*s/a,t-=A.offsetY*i/l,s*=A.width/a,i*=A.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ms=-90,Cs=1,LA=class extends yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(ms,Cs,e,t);s.layers=this.layers,this.add(s);let r=new Kt(ms,Cs,e,t);r.layers=this.layers,this.add(r);let A=new Kt(ms,Cs,e,t);A.layers=this.layers,this.add(A);let o=new Kt(ms,Cs,e,t);o.layers=this.layers,this.add(o);let a=new Kt(ms,Cs,e,t);a.layers=this.layers,this.add(a);let l=new Kt(ms,Cs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,A,o,a]=t;for(let l of t)this.remove(l);if(e===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),A.up.set(0,0,1),A.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),A.up.set(0,0,-1),A.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,A,o,a,l,c]=this.children,h=e.getRenderTarget(),g=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,A),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,a),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=m,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(h,g,u),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},mr=class extends Jt{constructor(e=[],t=Ji,i,s,r,A,o,a,l,c){super(e,t,i,s,r,A,o,a,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},PA=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new mr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:$i(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jt,blending:hi});r.uniforms.tEquirect.value=t;let A=new Bt(s,r),o=t.minFilter;return t.minFilter===Mn&&(t.minFilter=Zt),new LA(1,10,this).update(e,A),t.minFilter=o,A.geometry.dispose(),A.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let A=0;A<6;A++)e.setRenderTarget(this,A),e.clear(t,i,s);e.setRenderTarget(r)}},dn=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yu={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,A=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){A=!0;for(let m of e.hand.values()){let f=t.getJointPose(m,i),d=this._getHandJoint(l,m);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],g=c.position.distanceTo(h.position),u=.02,p=.005;l.inputState.pinching&&g>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&g<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yu)))}return o!==null&&(o.visible=s!==null),a!==null&&(a.visible=r!==null),l!==null&&(l.visible=A!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new dn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Cr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ir=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var li=class extends Jt{constructor(e=null,t=1,i=1,s,r,A,o,a,l=Wt,c=Wt,h,g){super(null,A,o,a,l,c,s,r,h,g),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yr=class extends It{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Is=new $e,Yc=new $e,pA=[],Zc=new qn,Zu=new $e,Ar=new Bt,or=new oi,qi=class extends Bt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Zu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Is),Zc.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(Zc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Is),or.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(or)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,A=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[A+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(i),e.ray.intersectsSphere(or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),Yc.multiplyMatrices(i,Is),Ar.matrixWorld=Yc,Ar.raycast(e,pA);for(let A=0,o=pA.length;A<o;A++){let a=pA[A];a.instanceId=r,a.object=this,t.push(a)}pA.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new li(new Float32Array(s*this.count),s,this.count,co,Un));let r=this.morphTexture.source.data.data,A=0;for(let l=0;l<i.length;l++)A+=i[l];let o=this.geometry.morphTargetsRelative?1:1-A,a=s*e;r[a]=o,r.set(i,a+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ka=new L,Ju=new L,ju=new Ge,vn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ka.subVectors(i,t).cross(Ju.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ka),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ju.getNormalMatrix(e),s=this.coplanarPoint(Ka).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new oi,$u=new De(.5,.5),mA=new L,Ts=class{constructor(e=new vn,t=new vn,i=new vn,s=new vn,r=new vn,A=new vn){this.planes=[e,t,i,s,r,A]}set(e,t,i,s,r,A){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(A),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fn,i=!1){let s=this.planes,r=e.elements,A=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],g=r[6],u=r[7],p=r[8],m=r[9],f=r[10],d=r[11],M=r[12],x=r[13],_=r[14],E=r[15];if(s[0].setComponents(l-A,u-c,d-p,E-M).normalize(),s[1].setComponents(l+A,u+c,d+p,E+M).normalize(),s[2].setComponents(l+o,u+h,d+m,E+x).normalize(),s[3].setComponents(l-o,u-h,d-m,E-x).normalize(),i)s[4].setComponents(a,g,f,_).normalize(),s[5].setComponents(l-a,u-g,d-f,E-_).normalize();else if(s[4].setComponents(l-a,u-g,d-f,E-_).normalize(),t===Fn)s[5].setComponents(l+a,u+g,d+f,E+_).normalize();else if(t===gr)s[5].setComponents(a,g,f,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);let t=$u.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(mA.x=s.normal.x>0?e.max.x:e.min.x,mA.y=s.normal.y>0?e.max.y:e.min.y,mA.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mA)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ci=class extends Xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},UA=new L,NA=new L,Jc=new $e,ar=new Mi,CA=new oi,Wa=new L,jc=new L,Fs=class extends yt{constructor(e=new xt,t=new ci){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)UA.fromBufferAttribute(t,s-1),NA.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=UA.distanceTo(NA);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,A=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),CA.copy(i.boundingSphere),CA.applyMatrix4(s),CA.radius+=r,e.ray.intersectsSphere(CA)===!1)return;Jc.copy(s).invert(),ar.copy(e.ray).applyMatrix4(Jc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,l=this.isLineSegments?2:1,c=i.index,g=i.attributes.position;if(c!==null){let u=Math.max(0,A.start),p=Math.min(c.count,A.start+A.count);for(let m=u,f=p-1;m<f;m+=l){let d=c.getX(m),M=c.getX(m+1),x=IA(this,e,ar,a,d,M,m);x&&t.push(x)}if(this.isLineLoop){let m=c.getX(p-1),f=c.getX(u),d=IA(this,e,ar,a,m,f,p-1);d&&t.push(d)}}else{let u=Math.max(0,A.start),p=Math.min(g.count,A.start+A.count);for(let m=u,f=p-1;m<f;m+=l){let d=IA(this,e,ar,a,m,m+1,m);d&&t.push(d)}if(this.isLineLoop){let m=IA(this,e,ar,a,p-1,u,p-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,A=s.length;r<A;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function IA(n,e,t,i,s,r,A){let o=n.geometry.attributes.position;if(UA.fromBufferAttribute(o,s),NA.fromBufferAttribute(o,r),t.distanceSqToSegment(UA,NA,Wa,jc)>i)return;Wa.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Wa);if(!(l<e.near||l>e.far))return{distance:l,point:jc.clone().applyMatrix4(n.matrixWorld),index:A,face:null,faceIndex:null,barycoord:null,object:n}}var $c=new L,eh=new L,Xi=class extends Fs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)$c.fromBufferAttribute(t,s),eh.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+$c.distanceTo(eh);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var vr=class extends Jt{constructor(e,t,i=Di,s,r,A,o=Wt,a=Wt,l,c=xs,h=1){if(c!==xs&&c!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:e,height:t,depth:h};super(g,s,r,A,o,a,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},_r=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Mr=class n extends xt{constructor(e=1,t=1,i=1,s=32,r=1,A=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:A,thetaStart:o,thetaLength:a};let l=this;s=Math.floor(s),r=Math.floor(r);let c=[],h=[],g=[],u=[],p=0,m=[],f=i/2,d=0;M(),A===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(g,3)),this.setAttribute("uv",new ct(u,2));function M(){let _=new L,E=new L,b=0,w=(t-e)/i;for(let T=0;T<=r;T++){let v=[],I=T/r,F=I*(t-e)+e;for(let U=0;U<=s;U++){let O=U/s,V=O*a+o,X=Math.sin(V),K=Math.cos(V);E.x=F*X,E.y=-I*i+f,E.z=F*K,h.push(E.x,E.y,E.z),_.set(X,w,K).normalize(),g.push(_.x,_.y,_.z),u.push(O,1-I),v.push(p++)}m.push(v)}for(let T=0;T<s;T++)for(let v=0;v<r;v++){let I=m[v][T],F=m[v+1][T],U=m[v+1][T+1],O=m[v][T+1];(e>0||v!==0)&&(c.push(I,F,O),b+=3),(t>0||v!==r-1)&&(c.push(F,U,O),b+=3)}l.addGroup(d,b,0),d+=b}function x(_){let E=p,b=new De,w=new L,T=0,v=_===!0?e:t,I=_===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,f*I,0),g.push(0,I,0),u.push(.5,.5),p++;let F=p;for(let U=0;U<=s;U++){let V=U/s*a+o,X=Math.cos(V),K=Math.sin(V);w.x=v*K,w.y=f*I,w.z=v*X,h.push(w.x,w.y,w.z),g.push(0,I,0),b.x=X*.5+.5,b.y=K*.5*I+.5,u.push(b.x,b.y),p++}for(let U=0;U<s;U++){let O=E+U,V=F+U;_===!0?c.push(V,V+1,O):c.push(V+1,V,O),T+=3}l.addGroup(d,T,_===!0?1:2),d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var HA=class n extends xt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],A=[];o(s),l(i),c(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(A,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let x=new L,_=new L,E=new L;for(let b=0;b<t.length;b+=3)u(t[b+0],x),u(t[b+1],_),u(t[b+2],E),a(x,_,E,M)}function a(M,x,_,E){let b=E+1,w=[];for(let T=0;T<=b;T++){w[T]=[];let v=M.clone().lerp(_,T/b),I=x.clone().lerp(_,T/b),F=b-T;for(let U=0;U<=F;U++)U===0&&T===b?w[T][U]=v:w[T][U]=v.clone().lerp(I,U/F)}for(let T=0;T<b;T++)for(let v=0;v<2*(b-T)-1;v++){let I=Math.floor(v/2);v%2===0?(g(w[T][I+1]),g(w[T+1][I]),g(w[T][I])):(g(w[T][I+1]),g(w[T+1][I+1]),g(w[T+1][I]))}}function l(M){let x=new L;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(M),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function c(){let M=new L;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];let _=f(M)/2/Math.PI+.5,E=d(M)/Math.PI+.5;A.push(_,1-E)}p(),h()}function h(){for(let M=0;M<A.length;M+=6){let x=A[M+0],_=A[M+2],E=A[M+4],b=Math.max(x,_,E),w=Math.min(x,_,E);b>.9&&w<.1&&(x<.2&&(A[M+0]+=1),_<.2&&(A[M+2]+=1),E<.2&&(A[M+4]+=1))}}function g(M){r.push(M.x,M.y,M.z)}function u(M,x){let _=M*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function p(){let M=new L,x=new L,_=new L,E=new L,b=new De,w=new De,T=new De;for(let v=0,I=0;v<r.length;v+=9,I+=6){M.set(r[v+0],r[v+1],r[v+2]),x.set(r[v+3],r[v+4],r[v+5]),_.set(r[v+6],r[v+7],r[v+8]),b.set(A[I+0],A[I+1]),w.set(A[I+2],A[I+3]),T.set(A[I+4],A[I+5]),E.copy(M).add(x).add(_).divideScalar(3);let F=f(E);m(b,I+0,M,F),m(w,I+2,x,F),m(T,I+4,_,F)}}function m(M,x,_,E){E<0&&M.x===1&&(A[x]=M.x-1),_.x===0&&_.z===0&&(A[x]=E/2/Math.PI+.5)}function f(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var yA=new L,vA=new L,qa=new L,_A=new si,Rs=class extends xt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(_s*t),A=e.getIndex(),o=e.getAttribute("position"),a=A?A.count:o.count,l=[0,0,0],c=["a","b","c"],h=new Array(3),g={},u=[];for(let p=0;p<a;p+=3){A?(l[0]=A.getX(p),l[1]=A.getX(p+1),l[2]=A.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);let{a:m,b:f,c:d}=_A;if(m.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),d.fromBufferAttribute(o,l[2]),_A.getNormal(qa),h[0]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,h[1]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,h[2]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let M=0;M<3;M++){let x=(M+1)%3,_=h[M],E=h[x],b=_A[c[M]],w=_A[c[x]],T=`${_}_${E}`,v=`${E}_${_}`;v in g&&g[v]?(qa.dot(g[v].normal)<=r&&(u.push(b.x,b.y,b.z),u.push(w.x,w.y,w.z)),g[v]=null):T in g||(g[T]={index0:l[M],index1:l[x],normal:qa.clone()})}}for(let p in g)if(g[p]){let{index0:m,index1:f}=g[p];yA.fromBufferAttribute(o,m),vA.fromBufferAttribute(o,f),u.push(yA.x,yA.y,yA.z),u.push(vA.x,vA.y,vA.z)}this.setAttribute("position",new ct(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var xr=class n extends HA{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Yi=class n extends xt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,A=t/2,o=Math.floor(i),a=Math.floor(s),l=o+1,c=a+1,h=e/o,g=t/a,u=[],p=[],m=[],f=[];for(let d=0;d<c;d++){let M=d*g-A;for(let x=0;x<l;x++){let _=x*h-r;p.push(_,-M,0),m.push(0,0,1),f.push(x/o),f.push(1-d/a)}}for(let d=0;d<a;d++)for(let M=0;M<o;M++){let x=M+l*d,_=M+l*(d+1),E=M+1+l*(d+1),b=M+1+l*d;u.push(x,_,b),u.push(_,E,b)}this.setIndex(u),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(m,3)),this.setAttribute("uv",new ct(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Br=class extends Xn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Pe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Bi=class extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var GA=class extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kA=class extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function MA(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ed(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Zi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let A;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}A=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let a=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=r,r=t[--i-1],e>=r)break e}A=i,i=0;break t}break n}for(;i<A;){let o=i+A>>>1;e<t[o]?A=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let A=0;A!==s;++A)t[A]=i[r+A];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},OA=class extends Zi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ya,endingEnd:Ya}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,A=e+1,o=s[r],a=s[A];if(o===void 0)switch(this.getSettings_().endingStart){case Za:r=e,o=2*t-i;break;case Ja:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(a===void 0)switch(this.getSettings_().endingEnd){case Za:A=e,a=2*i-t;break;case Ja:A=1,a=i+s[1]-s[0];break;default:A=e-1,a=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-i),this._offsetPrev=r*c,this._offsetNext=A*c}interpolate_(e,t,i,s){let r=this.resultBuffer,A=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,g=this._weightPrev,u=this._weightNext,p=(i-t)/(s-t),m=p*p,f=m*p,d=-g*f+2*g*m-g*p,M=(1+g)*f+(-1.5-2*g)*m+(-.5+g)*p+1,x=(-1-u)*f+(1.5+u)*m+.5*p,_=u*f-u*m;for(let E=0;E!==o;++E)r[E]=d*A[c+E]+M*A[l+E]+x*A[a+E]+_*A[h+E];return r}},zA=class extends Zi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,A=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(i-t)/(s-t),h=1-c;for(let g=0;g!==o;++g)r[g]=A[l+g]*h+A[a+g]*c;return r}},VA=class extends Zi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=MA(t,this.TimeBufferType),this.values=MA(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:MA(e.times,Array),values:MA(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new VA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new OA(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case cr:t=this.InterpolantFactoryMethodDiscrete;break;case DA:t=this.InterpolantFactoryMethodLinear;break;case xA:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return DA;case this.InterpolantFactoryMethodSmooth:return xA}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,A=s-1;for(;r!==s&&i[r]<e;)++r;for(;A!==-1&&i[A]>t;)--A;if(++A,r!==0||A!==s){r>=A&&(A=Math.max(A,1),r=A-1);let o=this.getValueSize();this.times=i.slice(r,A),this.values=this.values.slice(r*o,A*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let A=null;for(let o=0;o!==r;o++){let a=i[o];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(A!==null&&A>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,A),e=!1;break}A=a}if(s!==void 0&&ed(s))for(let o=0,a=s.length;o!==a;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===xA,r=e.length-1,A=1;for(let o=1;o<r;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(s)a=!0;else{let h=o*i,g=h-i,u=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[g+p]||m!==t[u+p]){a=!0;break}}}if(a){if(o!==A){e[A]=e[o];let h=o*i,g=A*i;for(let u=0;u!==i;++u)t[g+u]=t[h+u]}++A}}if(r>0){e[A]=e[r];for(let o=r*i,a=A*i,l=0;l!==i;++l)t[a+l]=t[o+l];++A}return A!==e.length?(this.times=e.slice(0,A),this.values=t.slice(0,A*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=DA;var wi=class extends fn{constructor(e,t,i){super(e,t,i)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=cr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var QA=class extends fn{constructor(e,t,i,s){super(e,t,i,s)}};QA.prototype.ValueTypeName="color";var KA=class extends fn{constructor(e,t,i,s){super(e,t,i,s)}};KA.prototype.ValueTypeName="number";var WA=class extends Zi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,A=this.sampleValues,o=this.valueSize,a=(i-t)/(s-t),l=e*o;for(let c=l+o;l!==c;l+=4)_n.slerpFlat(r,0,A,l-o,A,l,a);return r}},wr=class extends fn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new WA(this.times,this.values,this.getValueSize(),e)}};wr.prototype.ValueTypeName="quaternion";wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends fn{constructor(e,t,i){super(e,t,i)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=cr;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var qA=class extends fn{constructor(e,t,i,s){super(e,t,i,s)}};qA.prototype.ValueTypeName="vector";var BA={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},XA=class{constructor(e,t,i){let s=this,r=!1,A=0,o=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,A,o),r=!0},this.itemEnd=function(c){A++,s.onProgress!==void 0&&s.onProgress(c,A,o),A===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return a?a(c):c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,g=l.length;h<g;h+=2){let u=l[h],p=l[h+1];if(u.global&&(u.lastIndex=0),u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Zh=new XA,Ls=class{constructor(e){this.manager=e!==void 0?e:Zh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ls.DEFAULT_MATERIAL_NAME="__DEFAULT";var ys=new WeakMap,YA=class extends Ls{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,A=BA.get(`image:${e}`);if(A!==void 0){if(A.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(A),r.manager.itemEnd(e)},0);else{let h=ys.get(A);h===void 0&&(h=[],ys.set(A,h)),h.push({onLoad:t,onError:s})}return A}let o=ws("img");function a(){c(),t&&t(this);let h=ys.get(this)||[];for(let g=0;g<h.length;g++){let u=h[g];u.onLoad&&u.onLoad(this)}ys.delete(this),r.manager.itemEnd(e)}function l(h){c(),s&&s(h),BA.remove(`image:${e}`);let g=ys.get(this)||[];for(let u=0;u<g.length;u++){let p=g[u];p.onError&&p.onError(h)}ys.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){o.removeEventListener("load",a,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",a,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),BA.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Sr=class extends Ls{constructor(e){super(e)}load(e,t,i,s){let r=new Jt,A=new YA(this.manager);return A.setCrossOrigin(this.crossOrigin),A.setPath(this.path),A.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},br=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Er=class extends br{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Xa=new $e,th=new L,nh=new L,el=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;th.setFromMatrixPosition(e.matrixWorld),t.position.copy(th),nh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nh),t.updateMatrixWorld(),Xa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xa,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Xa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Dr=class extends pr{constructor(e=-1,t=1,i=1,s=-1,r=.1,A=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=A,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,A){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=A,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,A=i+e,o=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,A=r+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,A,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tl=class extends el{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tr=class extends br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new tl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ZA=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var xl="\\[\\]\\.:\\/",td=new RegExp("["+xl+"]","g"),Bl="[^"+xl+"]",nd="[^"+xl.replace("\\.","")+"]",id=/((?:WC+[\/:])*)/.source.replace("WC",Bl),sd=/(WCOD+)?/.source.replace("WCOD",nd),rd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bl),Ad=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bl),od=new RegExp("^"+id+sd+rd+Ad+"$"),ad=["material","materials","bones","map"],nl=class{constructor(e,t,i){let s=i||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(td,"")}static parseTrackName(e){let t=od.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ad.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let A=0;A<r.length;A++){let o=r[A];if(o.name===t||o.uuid===t)return o;let a=i(o.children);if(a)return a}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let A=e[s];if(A===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}a=this.BindingType.ArrayElement,this.resolvedProperty=A,this.propertyIndex=r}else A.fromArray!==void 0&&A.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=A):Array.isArray(A)?(a=this.BindingType.EntireArray,this.resolvedProperty=A):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=nl;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a0=new Float32Array(1);var ih=new $e,Fr=class{constructor(e,t,i=0,s=1/0){this.ray=new Mi(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Es,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ih.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ih),this}intersectObject(e,t=!0,i=[]){return il(e,this,i,t),i.sort(sh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)il(e[s],this,i,t);return i.sort(sh),i}};function sh(n,e){return n.distance-e.distance}function il(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let A=0,o=r.length;A<o;A++)il(r[A],e,t,!0)}}var Ps=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Rr=class extends Kn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function wl(n,e,t,i){let s=ld(i);switch(t){case fl:return n*e;case co:return n*e/s.components*s.byteLength;case ho:return n*e/s.components*s.byteLength;case ml:return n*e*2/s.components*s.byteLength;case go:return n*e*2/s.components*s.byteLength;case pl:return n*e*3/s.components*s.byteLength;case kt:return n*e*4/s.components*s.byteLength;case uo:return n*e*4/s.components*s.byteLength;case Nr:case Hr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gr:case kr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case po:case Co:return Math.max(n,16)*Math.max(e,8)/4;case fo:case mo:return Math.max(n,8)*Math.max(e,8)/2;case Io:case yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case xo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case So:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case bo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Do:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case To:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ro:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Po:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Uo:case No:case Ho:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Go:case ko:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Oo:case zo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ld(n){switch(n){case Pn:case hl:return{byteLength:1,components:1};case Us:case gl:case Ns:return{byteLength:2,components:1};case ao:case lo:return{byteLength:2,components:4};case Di:case oo:case Un:return{byteLength:4,components:1};case ul:case dl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function yg(){let n=null,e=!1,t=null,i=null;function s(r,A){t(r,A),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function hd(n){let e=new WeakMap;function t(o,a){let l=o.array,c=o.usage,h=l.byteLength,g=n.createBuffer();n.bindBuffer(a,g),n.bufferData(a,l,c),o.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:g,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,a,l){let c=a.array,h=a.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,c);else{h.sort((u,p)=>u.start-p.start);let g=0;for(let u=1;u<h.length;u++){let p=h[g],m=h[u];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++g,h[g]=m)}h.length=g+1;for(let u=0,p=h.length;u<p;u++){let m=h[u];n.bufferSubData(l,m.start*c.BYTES_PER_ELEMENT,c,m.start,m.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let a=e.get(o);a&&(n.deleteBuffer(a.buffer),e.delete(o))}function A(o,a){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,a));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,a),l.version=o.version}}return{get:s,remove:r,update:A}}var gd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ud=`#ifdef USE_ALPHAHASH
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
#endif`,dd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,md=`#ifdef USE_ALPHATEST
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
#endif`,Id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yd=`#ifdef USE_BATCHING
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
#endif`,vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_d=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Md=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bd=`#ifdef USE_IRIDESCENCE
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
#endif`,wd=`#ifdef USE_BUMPMAP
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
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pd=`#define PI 3.141592653589793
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
} // validated`,Ud=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nd=`vec3 transformedNormal = objectNormal;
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
#endif`,Hd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Od=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$d=`#ifdef USE_GRADIENTMAP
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
}`,ef=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sf=`uniform bool receiveShadow;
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
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,Af=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,af=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cf=`PhysicalMaterial material;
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
#endif`,hf=`struct PhysicalMaterial {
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
}`,gf=`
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
#endif`,uf=`#if defined( RE_IndirectDiffuse )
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
#endif`,df=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ff=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,If=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_f=`#if defined( USE_POINTS_UV )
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
#endif`,Mf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bf=`#ifdef USE_MORPHTARGETS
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
#endif`,Ef=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Df=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pf=`#ifdef USE_NORMALMAP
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
#endif`,Uf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Of=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jf=`float getShadowMask() {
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
}`,jf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$f=`#ifdef USE_SKINNING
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
#endif`,ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tp=`#ifdef USE_SKINNING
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
#endif`,np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ap=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,up=`uniform sampler2D t2D;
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`uniform samplerCube tCube;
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
}`,Ip=`#if DEPTH_PACKING == 3200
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
}`,yp=`#define DISTANCE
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
}`,vp=`#define DISTANCE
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`uniform float scale;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,wp=`#include <common>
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
}`,Sp=`uniform vec3 diffuse;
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
}`,bp=`#define LAMBERT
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
}`,Ep=`#define LAMBERT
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
}`,Dp=`#define MATCAP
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
}`,Tp=`#define MATCAP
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
}`,Fp=`#define NORMAL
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
}`,Rp=`#define NORMAL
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
}`,Lp=`#define PHONG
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
}`,Pp=`#define PHONG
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
}`,Up=`#define STANDARD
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
}`,Np=`#define STANDARD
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
}`,Hp=`#define TOON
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
}`,Gp=`#define TOON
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
}`,kp=`uniform float size;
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
}`,Op=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,Vp=`uniform vec3 color;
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
}`,Qp=`uniform float rotation;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:gd,alphahash_pars_fragment:ud,alphamap_fragment:dd,alphamap_pars_fragment:fd,alphatest_fragment:pd,alphatest_pars_fragment:md,aomap_fragment:Cd,aomap_pars_fragment:Id,batching_pars_vertex:yd,batching_vertex:vd,begin_vertex:_d,beginnormal_vertex:Md,bsdfs:xd,iridescence_fragment:Bd,bumpmap_pars_fragment:wd,clipping_planes_fragment:Sd,clipping_planes_pars_fragment:bd,clipping_planes_pars_vertex:Ed,clipping_planes_vertex:Dd,color_fragment:Td,color_pars_fragment:Fd,color_pars_vertex:Rd,color_vertex:Ld,common:Pd,cube_uv_reflection_fragment:Ud,defaultnormal_vertex:Nd,displacementmap_pars_vertex:Hd,displacementmap_vertex:Gd,emissivemap_fragment:kd,emissivemap_pars_fragment:Od,colorspace_fragment:zd,colorspace_pars_fragment:Vd,envmap_fragment:Qd,envmap_common_pars_fragment:Kd,envmap_pars_fragment:Wd,envmap_pars_vertex:qd,envmap_physical_pars_fragment:rf,envmap_vertex:Xd,fog_vertex:Yd,fog_pars_vertex:Zd,fog_fragment:Jd,fog_pars_fragment:jd,gradientmap_pars_fragment:$d,lightmap_pars_fragment:ef,lights_lambert_fragment:tf,lights_lambert_pars_fragment:nf,lights_pars_begin:sf,lights_toon_fragment:Af,lights_toon_pars_fragment:of,lights_phong_fragment:af,lights_phong_pars_fragment:lf,lights_physical_fragment:cf,lights_physical_pars_fragment:hf,lights_fragment_begin:gf,lights_fragment_maps:uf,lights_fragment_end:df,logdepthbuf_fragment:ff,logdepthbuf_pars_fragment:pf,logdepthbuf_pars_vertex:mf,logdepthbuf_vertex:Cf,map_fragment:If,map_pars_fragment:yf,map_particle_fragment:vf,map_particle_pars_fragment:_f,metalnessmap_fragment:Mf,metalnessmap_pars_fragment:xf,morphinstance_vertex:Bf,morphcolor_vertex:wf,morphnormal_vertex:Sf,morphtarget_pars_vertex:bf,morphtarget_vertex:Ef,normal_fragment_begin:Df,normal_fragment_maps:Tf,normal_pars_fragment:Ff,normal_pars_vertex:Rf,normal_vertex:Lf,normalmap_pars_fragment:Pf,clearcoat_normal_fragment_begin:Uf,clearcoat_normal_fragment_maps:Nf,clearcoat_pars_fragment:Hf,iridescence_pars_fragment:Gf,opaque_fragment:kf,packing:Of,premultiplied_alpha_fragment:zf,project_vertex:Vf,dithering_fragment:Qf,dithering_pars_fragment:Kf,roughnessmap_fragment:Wf,roughnessmap_pars_fragment:qf,shadowmap_pars_fragment:Xf,shadowmap_pars_vertex:Yf,shadowmap_vertex:Zf,shadowmask_pars_fragment:Jf,skinbase_vertex:jf,skinning_pars_vertex:$f,skinning_vertex:ep,skinnormal_vertex:tp,specularmap_fragment:np,specularmap_pars_fragment:ip,tonemapping_fragment:sp,tonemapping_pars_fragment:rp,transmission_fragment:Ap,transmission_pars_fragment:op,uv_pars_fragment:ap,uv_pars_vertex:lp,uv_vertex:cp,worldpos_vertex:hp,background_vert:gp,background_frag:up,backgroundCube_vert:dp,backgroundCube_frag:fp,cube_vert:pp,cube_frag:mp,depth_vert:Cp,depth_frag:Ip,distanceRGBA_vert:yp,distanceRGBA_frag:vp,equirect_vert:_p,equirect_frag:Mp,linedashed_vert:xp,linedashed_frag:Bp,meshbasic_vert:wp,meshbasic_frag:Sp,meshlambert_vert:bp,meshlambert_frag:Ep,meshmatcap_vert:Dp,meshmatcap_frag:Tp,meshnormal_vert:Fp,meshnormal_frag:Rp,meshphong_vert:Lp,meshphong_frag:Pp,meshphysical_vert:Up,meshphysical_frag:Np,meshtoon_vert:Hp,meshtoon_frag:Gp,points_vert:kp,points_frag:Op,shadow_vert:zp,shadow_frag:Vp,sprite_vert:Qp,sprite_frag:Kp},Ae={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Zn={basic:{uniforms:qt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:qt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:qt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:qt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:qt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:qt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:qt([Ae.points,Ae.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:qt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:qt([Ae.common,Ae.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:qt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:qt([Ae.sprite,Ae.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:qt([Ae.common,Ae.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:qt([Ae.lights,Ae.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Zn.physical={uniforms:qt([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Vo={r:0,b:0,g:0},es=new Rn,Wp=new $e;function qp(n,e,t,i,s,r,A){let o=new Pe(0),a=r===!0?0:1,l,c,h=null,g=0,u=null;function p(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function m(x){let _=!1,E=p(x);E===null?d(o,a):E&&E.isColor&&(d(E,1),_=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,A):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,A),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(x,_){let E=p(_);E&&(E.isCubeTexture||E.mapping===Pr)?(c===void 0&&(c=new Bt(new ai(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:$i(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),es.copy(_.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),c.material.uniforms.envMap.value=E,c.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wp.makeRotationFromEuler(es)),c.material.toneMapped=Ze.getTransfer(E.colorSpace)!==tt,(h!==E||g!==E.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,g=E.version,u=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Bt(new Yi(2,2),new Ln({name:"BackgroundMaterial",uniforms:$i(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(E.colorSpace)!==tt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||g!==E.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=E,g=E.version,u=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,_){x.getRGB(Vo,Ml(n)),i.buffers.color.setClear(Vo.r,Vo.g,Vo.b,_,A)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),a=_,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,d(o,a)},render:m,addToRenderList:f,dispose:M}}function Xp(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=g(null),r=s,A=!1;function o(I,F,U,O,V){let X=!1,K=h(O,U,F);r!==K&&(r=K,l(r.object)),X=u(I,O,U,V),X&&p(I,O,U,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(X||A)&&(A=!1,_(I,F,U,O),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function a(){return n.createVertexArray()}function l(I){return n.bindVertexArray(I)}function c(I){return n.deleteVertexArray(I)}function h(I,F,U){let O=U.wireframe===!0,V=i[I.id];V===void 0&&(V={},i[I.id]=V);let X=V[F.id];X===void 0&&(X={},V[F.id]=X);let K=X[O];return K===void 0&&(K=g(a()),X[O]=K),K}function g(I){let F=[],U=[],O=[];for(let V=0;V<t;V++)F[V]=0,U[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:O,object:I,attributes:{},index:null}}function u(I,F,U,O){let V=r.attributes,X=F.attributes,K=0,j=U.getAttributes();for(let z in j)if(j[z].location>=0){let he=V[z],Ce=X[z];if(Ce===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(Ce=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(Ce=I.instanceColor)),he===void 0||he.attribute!==Ce||Ce&&he.data!==Ce.data)return!0;K++}return r.attributesNum!==K||r.index!==O}function p(I,F,U,O){let V={},X=F.attributes,K=0,j=U.getAttributes();for(let z in j)if(j[z].location>=0){let he=X[z];he===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(he=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(he=I.instanceColor));let Ce={};Ce.attribute=he,he&&he.data&&(Ce.data=he.data),V[z]=Ce,K++}r.attributes=V,r.attributesNum=K,r.index=O}function m(){let I=r.newAttributes;for(let F=0,U=I.length;F<U;F++)I[F]=0}function f(I){d(I,0)}function d(I,F){let U=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;U[I]=1,O[I]===0&&(n.enableVertexAttribArray(I),O[I]=1),V[I]!==F&&(n.vertexAttribDivisor(I,F),V[I]=F)}function M(){let I=r.newAttributes,F=r.enabledAttributes;for(let U=0,O=F.length;U<O;U++)F[U]!==I[U]&&(n.disableVertexAttribArray(U),F[U]=0)}function x(I,F,U,O,V,X,K){K===!0?n.vertexAttribIPointer(I,F,U,V,X):n.vertexAttribPointer(I,F,U,O,V,X)}function _(I,F,U,O){m();let V=O.attributes,X=U.getAttributes(),K=F.defaultAttributeValues;for(let j in X){let z=X[j];if(z.location>=0){let re=V[j];if(re===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(re=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(re=I.instanceColor)),re!==void 0){let he=re.normalized,Ce=re.itemSize,Oe=e.get(re);if(Oe===void 0)continue;let et=Oe.buffer,st=Oe.type,Ye=Oe.bytesPerElement,q=st===n.INT||st===n.UNSIGNED_INT||re.gpuType===oo;if(re.isInterleavedBufferAttribute){let Z=re.data,ue=Z.stride,Ee=re.offset;if(Z.isInstancedInterleavedBuffer){for(let we=0;we<z.locationSize;we++)d(z.location+we,Z.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let we=0;we<z.locationSize;we++)f(z.location+we);n.bindBuffer(n.ARRAY_BUFFER,et);for(let we=0;we<z.locationSize;we++)x(z.location+we,Ce/z.locationSize,st,he,ue*Ye,(Ee+Ce/z.locationSize*we)*Ye,q)}else{if(re.isInstancedBufferAttribute){for(let Z=0;Z<z.locationSize;Z++)d(z.location+Z,re.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Z=0;Z<z.locationSize;Z++)f(z.location+Z);n.bindBuffer(n.ARRAY_BUFFER,et);for(let Z=0;Z<z.locationSize;Z++)x(z.location+Z,Ce/z.locationSize,st,he,Ce*Ye,Ce/z.locationSize*Z*Ye,q)}}else if(K!==void 0){let he=K[j];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(z.location,he);break;case 3:n.vertexAttrib3fv(z.location,he);break;case 4:n.vertexAttrib4fv(z.location,he);break;default:n.vertexAttrib1fv(z.location,he)}}}}M()}function E(){T();for(let I in i){let F=i[I];for(let U in F){let O=F[U];for(let V in O)c(O[V].object),delete O[V];delete F[U]}delete i[I]}}function b(I){if(i[I.id]===void 0)return;let F=i[I.id];for(let U in F){let O=F[U];for(let V in O)c(O[V].object),delete O[V];delete F[U]}delete i[I.id]}function w(I){for(let F in i){let U=i[F];if(U[I.id]===void 0)continue;let O=U[I.id];for(let V in O)c(O[V].object),delete O[V];delete U[I.id]}}function T(){v(),A=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:v,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:m,enableAttribute:f,disableUnusedAttributes:M}}function Yp(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function A(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,i,1)}function a(l,c,h,g){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<l.length;p++)A(l[p],c[p],g[p]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,c,0,g,0,h);let p=0;for(let m=0;m<h;m++)p+=c[m]*g[m];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=A,this.renderMultiDraw=o,this.renderMultiDrawInstances=a}function Zp(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function A(w){return!(w!==kt&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let T=w===Ns&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Pn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Un&&!T)}function a(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=a(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let h=t.logarithmicDepthBuffer===!0,g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:A,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:g,maxTextures:u,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:E,maxSamples:b}}function Jp(n){let e=this,t=null,i=0,s=!1,r=!1,A=new vn,o=new Ge,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,g){let u=h.length!==0||g||i!==0||s;return s=g,i=h.length,u},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,g){t=c(h,g,0)},this.setState=function(h,g,u){let p=h.clippingPlanes,m=h.clipIntersection,f=h.clipShadows,d=n.get(h);if(!s||p===null||p.length===0||r&&!f)r?c(null):l();else{let M=r?0:i,x=M*4,_=d.clippingState||null;a.value=_,_=c(p,g,x,u);for(let E=0;E!==x;++E)_[E]=t[E];d.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=M}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,g,u,p){let m=h!==null?h.length:0,f=null;if(m!==0){if(f=a.value,p!==!0||f===null){let d=u+m*4,M=g.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<d)&&(f=new Float32Array(d));for(let x=0,_=u;x!==m;++x,_+=4)A.copy(h[x]).applyMatrix4(M,o),A.normal.toArray(f,_),f[_+3]=A.constant}a.value=f,a.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,f}}function jp(n){let e=new WeakMap;function t(A,o){return o===so?A.mapping=Ji:o===ro&&(A.mapping=ji),A}function i(A){if(A&&A.isTexture){let o=A.mapping;if(o===so||o===ro)if(e.has(A)){let a=e.get(A).texture;return t(a,A.mapping)}else{let a=A.image;if(a&&a.height>0){let l=new PA(a.height);return l.fromEquirectangularTexture(n,A),e.set(A,l),A.addEventListener("dispose",s),t(l.texture,A.mapping)}else return null}}return A}function s(A){let o=A.target;o.removeEventListener("dispose",s);let a=e.get(o);a!==void 0&&(e.delete(o),a.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var zs=4,Jh=[.125,.215,.35,.446,.526,.582],is=20,Sl=new Dr,jh=new Pe,bl=null,El=0,Dl=0,Tl=!1,ns=(1+Math.sqrt(5))/2,Os=1/ns,$h=[new L(-ns,Os,0),new L(ns,Os,0),new L(-Os,0,ns),new L(Os,0,ns),new L(0,ns,-Os),new L(0,ns,Os),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],$p=new L,Wo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:A=256,position:o=$p}=r;bl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(A);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,s,a,o),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ng(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bl,El,Dl),this._renderer.xr.enabled=Tl,e.scissorTest=!1,Qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ji||e.mapping===ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:Ns,format:kt,colorSpace:Wi,depthBuffer:!1},s=eg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eg(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=em(r)),this._blurMaterial=tm(r,e,t)}return s}_compileMaterial(e){let t=new Bt(this._lodPlanes[0],e);this._renderer.compile(t,Sl)}_sceneToCubeUV(e,t,i,s,r){let a=new Kt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,g=h.autoClear,u=h.toneMapping;h.getClearColor(jh),h.toneMapping=gi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let m=new xi({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),f=new Bt(new ai,m),d=!1,M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,d=!0):(m.color.copy(jh),d=!0);for(let x=0;x<6;x++){let _=x%3;_===0?(a.up.set(0,l[x],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x+c[x],r.y,r.z)):_===1?(a.up.set(0,0,l[x]),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y+c[x],r.z)):(a.up.set(0,l[x],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y,r.z+c[x]));let E=this._cubeSize;Qo(s,_*E,x>2?E:0,E,E),h.setRenderTarget(s),d&&h.render(f,a),h.render(e,a)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=u,h.autoClear=g,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ji||e.mapping===ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ng()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tg());let r=s?this._cubemapMaterial:this._equirectMaterial,A=new Bt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let a=this._cubeSize;Qo(t,0,0,3*a,2*a),i.setRenderTarget(t),i.render(A,Sl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let A=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=$h[(s-r-1)%$h.length];this._blur(e,r-1,r,A,o)}t.autoClear=i}_blur(e,t,i,s,r){let A=this._pingPongRenderTarget;this._halfBlur(e,A,t,i,s,"latitudinal",r),this._halfBlur(A,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,A,o){let a=this._renderer,l=this._blurMaterial;A!=="latitudinal"&&A!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new Bt(this._lodPlanes[s],l),g=l.uniforms,u=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*is-1),m=r/p,f=isFinite(r)?1+Math.floor(c*m):is;f>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${is}`);let d=[],M=0;for(let w=0;w<is;++w){let T=w/m,v=Math.exp(-T*T/2);d.push(v),w===0?M+=v:w<f&&(M+=2*v)}for(let w=0;w<d.length;w++)d[w]=d[w]/M;g.envMap.value=e.texture,g.samples.value=f,g.weights.value=d,g.latitudinal.value=A==="latitudinal",o&&(g.poleAxis.value=o);let{_lodMax:x}=this;g.dTheta.value=p,g.mipInt.value=x-i;let _=this._sizeLods[s],E=3*_*(s>x-zs?s-x+zs:0),b=4*(this._cubeSize-_);Qo(t,E,b,3*_,2*_),a.setRenderTarget(t),a.render(h,Sl)}};function em(n){let e=[],t=[],i=[],s=n,r=n-zs+1+Jh.length;for(let A=0;A<r;A++){let o=Math.pow(2,s);t.push(o);let a=1/o;A>n-zs?a=Jh[A-n+zs-1]:A===0&&(a=0),i.push(a);let l=1/(o-2),c=-l,h=1+l,g=[c,c,h,c,h,h,c,c,h,h,c,h],u=6,p=6,m=3,f=2,d=1,M=new Float32Array(m*p*u),x=new Float32Array(f*p*u),_=new Float32Array(d*p*u);for(let b=0;b<u;b++){let w=b%3*2/3-1,T=b>2?0:-1,v=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];M.set(v,m*p*b),x.set(g,f*p*b);let I=[b,b,b,b,b,b];_.set(I,d*p*b)}let E=new xt;E.setAttribute("position",new It(M,m)),E.setAttribute("uv",new It(x,f)),E.setAttribute("faceIndex",new It(_,d)),e.push(E),s>zs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function eg(n,e,t){let i=new Wn(n,e,t);return i.texture.mapping=Pr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function tm(n,e,t){let i=new Float32Array(is),s=new L(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function tg(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function ng(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Ol(){return`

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
	`}function nm(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let a=o.mapping,l=a===so||a===ro,c=a===Ji||a===ji;if(l||c){let h=e.get(o),g=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==g)return t===null&&(t=new Wo(n)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let u=o.image;return l&&u&&u.height>0||c&&u&&s(u)?(t===null&&(t=new Wo(n)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let a=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&a++;return a===l}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function A(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:A}}function im(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ss("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function sm(n,e,t,i){let s={},r=new WeakMap;function A(h){let g=h.target;g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",A),delete s[g.id];let u=r.get(g);u&&(e.remove(u),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function o(h,g){return s[g.id]===!0||(g.addEventListener("dispose",A),s[g.id]=!0,t.memory.geometries++),g}function a(h){let g=h.attributes;for(let u in g)e.update(g[u],n.ARRAY_BUFFER)}function l(h){let g=[],u=h.index,p=h.attributes.position,m=0;if(u!==null){let M=u.array;m=u.version;for(let x=0,_=M.length;x<_;x+=3){let E=M[x+0],b=M[x+1],w=M[x+2];g.push(E,b,b,w,w,E)}}else if(p!==void 0){let M=p.array;m=p.version;for(let x=0,_=M.length/3-1;x<_;x+=3){let E=x+0,b=x+1,w=x+2;g.push(E,b,b,w,w,E)}}else return;let f=new(_l(g)?fr:dr)(g,1);f.version=m;let d=r.get(h);d&&e.remove(d),r.set(h,f)}function c(h){let g=r.get(h);if(g){let u=h.index;u!==null&&g.version<u.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:a,getWireframeAttribute:c}}function rm(n,e,t){let i;function s(g){i=g}let r,A;function o(g){r=g.type,A=g.bytesPerElement}function a(g,u){n.drawElements(i,u,r,g*A),t.update(u,i,1)}function l(g,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,g*A,p),t.update(u,i,p))}function c(g,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,g,0,p);let f=0;for(let d=0;d<p;d++)f+=u[d];t.update(f,i,1)}function h(g,u,p,m){if(p===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<g.length;d++)l(g[d]/A,u[d],m[d]);else{f.multiDrawElementsInstancedWEBGL(i,u,0,r,g,0,m,0,p);let d=0;for(let M=0;M<p;M++)d+=u[M]*m[M];t.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function Am(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,A,o){switch(t.calls++,A){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",A);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function om(n,e,t){let i=new WeakMap,s=new ot;function r(A,o,a){let l=A.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,g=i.get(o);if(g===void 0||g.count!==h){let v=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",v)};g!==void 0&&g.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],x=0;u===!0&&(x=1),p===!0&&(x=2),m===!0&&(x=3);let _=o.attributes.position.count*x,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*E*4*h),w=new ur(b,_,E,h);w.type=Un,w.needsUpdate=!0;let T=x*4;for(let I=0;I<h;I++){let F=f[I],U=d[I],O=M[I],V=_*E*4*I;for(let X=0;X<F.count;X++){let K=X*T;u===!0&&(s.fromBufferAttribute(F,X),b[V+K+0]=s.x,b[V+K+1]=s.y,b[V+K+2]=s.z,b[V+K+3]=0),p===!0&&(s.fromBufferAttribute(U,X),b[V+K+4]=s.x,b[V+K+5]=s.y,b[V+K+6]=s.z,b[V+K+7]=0),m===!0&&(s.fromBufferAttribute(O,X),b[V+K+8]=s.x,b[V+K+9]=s.y,b[V+K+10]=s.z,b[V+K+11]=O.itemSize===4?s.w:1)}}g={count:h,texture:w,size:new De(_,E)},i.set(o,g),o.addEventListener("dispose",v)}if(A.isInstancedMesh===!0&&A.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",A.morphTexture,t);else{let u=0;for(let m=0;m<l.length;m++)u+=l[m];let p=o.morphTargetsRelative?1:1-u;a.getUniforms().setValue(n,"morphTargetBaseInfluence",p),a.getUniforms().setValue(n,"morphTargetInfluences",l)}a.getUniforms().setValue(n,"morphTargetsTexture",g.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}return{update:r}}function am(n,e,t,i){let s=new WeakMap;function r(a){let l=i.render.frame,c=a.geometry,h=e.get(a,c);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),s.get(a)!==l&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),s.set(a,l))),a.isSkinnedMesh){let g=a.skeleton;s.get(g)!==l&&(g.update(),s.set(g,l))}return h}function A(){s=new WeakMap}function o(a){let l=a.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:A}}var vg=new Jt,ig=new vr(1,1),_g=new ur,Mg=new RA,xg=new mr,sg=[],rg=[],Ag=new Float32Array(16),og=new Float32Array(9),ag=new Float32Array(4);function Qs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=sg[s];if(r===void 0&&(r=new Float32Array(s),sg[s]=r),e!==0){i.toArray(r,0);for(let A=1,o=0;A!==e;++A)o+=t,n[A].toArray(r,o)}return r}function bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Et(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xo(n,e){let t=rg[e];t===void 0&&(t=new Int32Array(e),rg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function lm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function cm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2fv(this.addr,e),Et(t,e)}}function hm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;n.uniform3fv(this.addr,e),Et(t,e)}}function gm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4fv(this.addr,e),Et(t,e)}}function um(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,i))return;ag.set(i),n.uniformMatrix2fv(this.addr,!1,ag),Et(t,i)}}function dm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,i))return;og.set(i),n.uniformMatrix3fv(this.addr,!1,og),Et(t,i)}}function fm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,i))return;Ag.set(i),n.uniformMatrix4fv(this.addr,!1,Ag),Et(t,i)}}function pm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function mm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2iv(this.addr,e),Et(t,e)}}function Cm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;n.uniform3iv(this.addr,e),Et(t,e)}}function Im(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4iv(this.addr,e),Et(t,e)}}function ym(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2uiv(this.addr,e),Et(t,e)}}function _m(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;n.uniform3uiv(this.addr,e),Et(t,e)}}function Mm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4uiv(this.addr,e),Et(t,e)}}function xm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ig.compareFunction=Il,r=ig):r=vg,t.setTexture2D(e||r,s)}function Bm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Mg,s)}function wm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||xg,s)}function Sm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||_g,s)}function bm(n){switch(n){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return gm;case 35674:return um;case 35675:return dm;case 35676:return fm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return Cm;case 35669:case 35673:return Im;case 5125:return ym;case 36294:return vm;case 36295:return _m;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return Bm;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Sm}}function Em(n,e){n.uniform1fv(this.addr,e)}function Dm(n,e){let t=Qs(e,this.size,2);n.uniform2fv(this.addr,t)}function Tm(n,e){let t=Qs(e,this.size,3);n.uniform3fv(this.addr,t)}function Fm(n,e){let t=Qs(e,this.size,4);n.uniform4fv(this.addr,t)}function Rm(n,e){let t=Qs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Lm(n,e){let t=Qs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Pm(n,e){let t=Qs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Um(n,e){n.uniform1iv(this.addr,e)}function Nm(n,e){n.uniform2iv(this.addr,e)}function Hm(n,e){n.uniform3iv(this.addr,e)}function Gm(n,e){n.uniform4iv(this.addr,e)}function km(n,e){n.uniform1uiv(this.addr,e)}function Om(n,e){n.uniform2uiv(this.addr,e)}function zm(n,e){n.uniform3uiv(this.addr,e)}function Vm(n,e){n.uniform4uiv(this.addr,e)}function Qm(n,e,t){let i=this.cache,s=e.length,r=Xo(t,s);bt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));for(let A=0;A!==s;++A)t.setTexture2D(e[A]||vg,r[A])}function Km(n,e,t){let i=this.cache,s=e.length,r=Xo(t,s);bt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));for(let A=0;A!==s;++A)t.setTexture3D(e[A]||Mg,r[A])}function Wm(n,e,t){let i=this.cache,s=e.length,r=Xo(t,s);bt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));for(let A=0;A!==s;++A)t.setTextureCube(e[A]||xg,r[A])}function qm(n,e,t){let i=this.cache,s=e.length,r=Xo(t,s);bt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));for(let A=0;A!==s;++A)t.setTexture2DArray(e[A]||_g,r[A])}function Xm(n){switch(n){case 5126:return Em;case 35664:return Dm;case 35665:return Tm;case 35666:return Fm;case 35674:return Rm;case 35675:return Lm;case 35676:return Pm;case 5124:case 35670:return Um;case 35667:case 35671:return Nm;case 35668:case 35672:return Hm;case 35669:case 35673:return Gm;case 5125:return km;case 36294:return Om;case 36295:return zm;case 36296:return Vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return qm}}var Rl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=bm(t.type)}},Ll=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xm(t.type)}},Pl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,A=s.length;r!==A;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Fl=/(\w+)(\])?(\[|\.)?/g;function lg(n,e){n.seq.push(e),n.map[e.id]=e}function Ym(n,e,t){let i=n.name,s=i.length;for(Fl.lastIndex=0;;){let r=Fl.exec(i),A=Fl.lastIndex,o=r[1],a=r[2]==="]",l=r[3];if(a&&(o=o|0),l===void 0||l==="["&&A+2===s){lg(t,l===void 0?new Rl(o,n,e):new Ll(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Pl(o),lg(t,h)),t=h}}}var Vs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),A=e.getUniformLocation(t,r.name);Ym(r,A,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,A=t.length;r!==A;++r){let o=t[r],a=i[o.id];a.needsUpdate!==!1&&o.setValue(e,a.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let A=e[s];A.id in t&&i.push(A)}return i}};function cg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Zm=37297,Jm=0;function jm(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let A=s;A<r;A++){let o=A+1;i.push(`${o===e?">":" "} ${o}: ${t[A]}`)}return i.join(`
`)}var hg=new Ge;function $m(n){Ze._getMatrix(hg,Ze.workingColorSpace,n);let e=`mat3( ${hg.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case hr:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function gg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let A=/ERROR: 0:(\d+)/.exec(r);if(A){let o=parseInt(A[1]);return t.toUpperCase()+`

`+r+`

`+jm(n.getShaderSource(e),o)}else return r}function eC(n,e){let t=$m(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tC(n,e){let t;switch(e){case bh:t="Linear";break;case Eh:t="Reinhard";break;case Dh:t="Cineon";break;case Th:t="ACESFilmic";break;case Rh:t="AgX";break;case Lh:t="Neutral";break;case Fh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ko=new L;function nC(){Ze.getLuminanceCoefficients(Ko);let n=Ko.x.toFixed(4),e=Ko.y.toFixed(4),t=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iC(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function sC(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rC(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),A=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[A]={type:r.type,location:n.getAttribLocation(e,A),locationSize:o}}return t}function zr(n){return n!==""}function ug(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var AC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(n){return n.replace(AC,aC)}var oC=new Map;function aC(n,e){let t=Ve[e];if(t===void 0){let i=oC.get(e);if(i!==void 0)t=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ul(t)}var lC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fg(n){return n.replace(lC,cC)}function cC(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function hC(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Lr?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===oh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Yn&&(e="SHADOWMAP_TYPE_VSM"),e}function gC(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ji:case ji:e="ENVMAP_TYPE_CUBE";break;case Pr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function uC(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ji:e="ENVMAP_MODE_REFRACTION";break}return e}function dC(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case al:e="ENVMAP_BLENDING_MULTIPLY";break;case wh:e="ENVMAP_BLENDING_MIX";break;case Sh:e="ENVMAP_BLENDING_ADD";break}return e}function fC(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function pC(n,e,t,i){let s=n.getContext(),r=t.defines,A=t.vertexShader,o=t.fragmentShader,a=hC(t),l=gC(t),c=uC(t),h=dC(t),g=fC(t),u=iC(t),p=sC(r),m=s.createProgram(),f,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(zr).join(`
`),f.length>0&&(f+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(zr).join(`
`),d.length>0&&(d+=`
`)):(f=[pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),d=[pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?Ve.tonemapping_pars_fragment:"",t.toneMapping!==gi?tC("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,eC("linearToOutputTexel",t.outputColorSpace),nC(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),A=Ul(A),A=ug(A,t),A=dg(A,t),o=Ul(o),o=ug(o,t),o=dg(o,t),A=fg(A),o=fg(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,f=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,d=["#define varying in",t.glslVersion===yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=M+f+A,_=M+d+o,E=cg(s,s.VERTEX_SHADER,x),b=cg(s,s.FRAGMENT_SHADER,_);s.attachShader(m,E),s.attachShader(m,b),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(F){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(E)||"",V=s.getShaderInfoLog(b)||"",X=U.trim(),K=O.trim(),j=V.trim(),z=!0,re=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,E,b);else{let he=gg(s,E,"vertex"),Ce=gg(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+X+`
`+he+`
`+Ce)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(K===""||j==="")&&(re=!1);re&&(F.diagnostics={runnable:z,programLog:X,vertexShader:{log:K,prefix:f},fragmentShader:{log:j,prefix:d}})}s.deleteShader(E),s.deleteShader(b),T=new Vs(s,m),v=rC(s,m)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,Zm)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jm++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=b,this}var mC=0,Nl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),A=this._getShaderCacheForMaterial(e);return A.has(s)===!1&&(A.add(s),s.usedTimes++),A.has(r)===!1&&(A.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Hl(e),t.set(e,i)),i}},Hl=class{constructor(e){this.id=mC++,this.code=e,this.usedTimes=0}};function CC(n,e,t,i,s,r,A){let o=new Es,a=new Nl,l=new Set,c=[],h=s.logarithmicDepthBuffer,g=s.vertexTextures,u=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function f(v,I,F,U,O){let V=U.fog,X=O.geometry,K=v.isMeshStandardMaterial?U.environment:null,j=(v.isMeshStandardMaterial?t:e).get(v.envMap||K),z=j&&j.mapping===Pr?j.image.height:null,re=p[v.type];v.precision!==null&&(u=s.getMaxPrecision(v.precision),u!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));let he=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ce=he!==void 0?he.length:0,Oe=0;X.morphAttributes.position!==void 0&&(Oe=1),X.morphAttributes.normal!==void 0&&(Oe=2),X.morphAttributes.color!==void 0&&(Oe=3);let et,st,Ye,q;if(re){let je=Zn[re];et=je.vertexShader,st=je.fragmentShader}else et=v.vertexShader,st=v.fragmentShader,a.update(v),Ye=a.getVertexShaderID(v),q=a.getFragmentShaderID(v);let Z=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),Ee=O.isInstancedMesh===!0,we=O.isBatchedMesh===!0,Xe=!!v.map,zt=!!v.matcap,D=!!j,ut=!!v.aoMap,He=!!v.lightMap,Re=!!v.bumpMap,Ie=!!v.normalMap,dt=!!v.displacementMap,ye=!!v.emissiveMap,ze=!!v.metalnessMap,Lt=!!v.roughnessMap,_t=v.anisotropy>0,B=v.clearcoat>0,C=v.dispersion>0,H=v.iridescence>0,W=v.sheen>0,J=v.transmission>0,Q=_t&&!!v.anisotropyMap,Be=B&&!!v.clearcoatMap,ie=B&&!!v.clearcoatNormalMap,ve=B&&!!v.clearcoatRoughnessMap,_e=H&&!!v.iridescenceMap,te=H&&!!v.iridescenceThicknessMap,le=W&&!!v.sheenColorMap,Fe=W&&!!v.sheenRoughnessMap,Me=!!v.specularMap,oe=!!v.specularColorMap,ke=!!v.specularIntensityMap,R=J&&!!v.transmissionMap,ne=J&&!!v.thicknessMap,se=!!v.gradientMap,fe=!!v.alphaMap,$=v.alphaTest>0,Y=!!v.alphaHash,me=!!v.extensions,Ne=gi;v.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ne=n.toneMapping);let At={shaderID:re,shaderType:v.type,shaderName:v.name,vertexShader:et,fragmentShader:st,defines:v.defines,customVertexShaderID:Ye,customFragmentShaderID:q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:we,batchingColor:we&&O._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&O.instanceColor!==null,instancingMorph:Ee&&O.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Wi,alphaToCoverage:!!v.alphaToCoverage,map:Xe,matcap:zt,envMap:D,envMapMode:D&&j.mapping,envMapCubeUVHeight:z,aoMap:ut,lightMap:He,bumpMap:Re,normalMap:Ie,displacementMap:g&&dt,emissiveMap:ye,normalMapObjectSpace:Ie&&v.normalMapType===Hh,normalMapTangentSpace:Ie&&v.normalMapType===Cl,metalnessMap:ze,roughnessMap:Lt,anisotropy:_t,anisotropyMap:Q,clearcoat:B,clearcoatMap:Be,clearcoatNormalMap:ie,clearcoatRoughnessMap:ve,dispersion:C,iridescence:H,iridescenceMap:_e,iridescenceThicknessMap:te,sheen:W,sheenColorMap:le,sheenRoughnessMap:Fe,specularMap:Me,specularColorMap:oe,specularIntensityMap:ke,transmission:J,transmissionMap:R,thicknessMap:ne,gradientMap:se,opaque:v.transparent===!1&&v.blending===Qi&&v.alphaToCoverage===!1,alphaMap:fe,alphaTest:$,alphaHash:Y,combine:v.combine,mapUv:Xe&&m(v.map.channel),aoMapUv:ut&&m(v.aoMap.channel),lightMapUv:He&&m(v.lightMap.channel),bumpMapUv:Re&&m(v.bumpMap.channel),normalMapUv:Ie&&m(v.normalMap.channel),displacementMapUv:dt&&m(v.displacementMap.channel),emissiveMapUv:ye&&m(v.emissiveMap.channel),metalnessMapUv:ze&&m(v.metalnessMap.channel),roughnessMapUv:Lt&&m(v.roughnessMap.channel),anisotropyMapUv:Q&&m(v.anisotropyMap.channel),clearcoatMapUv:Be&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:ie&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:te&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:le&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&m(v.sheenRoughnessMap.channel),specularMapUv:Me&&m(v.specularMap.channel),specularColorMapUv:oe&&m(v.specularColorMap.channel),specularIntensityMapUv:ke&&m(v.specularIntensityMap.channel),transmissionMapUv:R&&m(v.transmissionMap.channel),thicknessMapUv:ne&&m(v.thicknessMap.channel),alphaMapUv:fe&&m(v.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ie||_t),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!X.attributes.uv&&(Xe||fe),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ue,skinning:O.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Oe,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:A.numPlanes,numClipIntersection:A.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ne,decodeVideoTexture:Xe&&v.map.isVideoTexture===!0&&Ze.getTransfer(v.map.colorSpace)===tt,decodeVideoTextureEmissive:ye&&v.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(v.emissiveMap.colorSpace)===tt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===sn,flipSided:v.side===jt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:me&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&v.extensions.multiDraw===!0||we)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function d(v){let I=[];if(v.shaderID?I.push(v.shaderID):(I.push(v.customVertexShaderID),I.push(v.customFragmentShaderID)),v.defines!==void 0)for(let F in v.defines)I.push(F),I.push(v.defines[F]);return v.isRawShaderMaterial===!1&&(M(I,v),x(I,v),I.push(n.outputColorSpace)),I.push(v.customProgramCacheKey),I.join()}function M(v,I){v.push(I.precision),v.push(I.outputColorSpace),v.push(I.envMapMode),v.push(I.envMapCubeUVHeight),v.push(I.mapUv),v.push(I.alphaMapUv),v.push(I.lightMapUv),v.push(I.aoMapUv),v.push(I.bumpMapUv),v.push(I.normalMapUv),v.push(I.displacementMapUv),v.push(I.emissiveMapUv),v.push(I.metalnessMapUv),v.push(I.roughnessMapUv),v.push(I.anisotropyMapUv),v.push(I.clearcoatMapUv),v.push(I.clearcoatNormalMapUv),v.push(I.clearcoatRoughnessMapUv),v.push(I.iridescenceMapUv),v.push(I.iridescenceThicknessMapUv),v.push(I.sheenColorMapUv),v.push(I.sheenRoughnessMapUv),v.push(I.specularMapUv),v.push(I.specularColorMapUv),v.push(I.specularIntensityMapUv),v.push(I.transmissionMapUv),v.push(I.thicknessMapUv),v.push(I.combine),v.push(I.fogExp2),v.push(I.sizeAttenuation),v.push(I.morphTargetsCount),v.push(I.morphAttributeCount),v.push(I.numDirLights),v.push(I.numPointLights),v.push(I.numSpotLights),v.push(I.numSpotLightMaps),v.push(I.numHemiLights),v.push(I.numRectAreaLights),v.push(I.numDirLightShadows),v.push(I.numPointLightShadows),v.push(I.numSpotLightShadows),v.push(I.numSpotLightShadowsWithMaps),v.push(I.numLightProbes),v.push(I.shadowMapType),v.push(I.toneMapping),v.push(I.numClippingPlanes),v.push(I.numClipIntersection),v.push(I.depthPacking)}function x(v,I){o.disableAll(),I.supportsVertexTextures&&o.enable(0),I.instancing&&o.enable(1),I.instancingColor&&o.enable(2),I.instancingMorph&&o.enable(3),I.matcap&&o.enable(4),I.envMap&&o.enable(5),I.normalMapObjectSpace&&o.enable(6),I.normalMapTangentSpace&&o.enable(7),I.clearcoat&&o.enable(8),I.iridescence&&o.enable(9),I.alphaTest&&o.enable(10),I.vertexColors&&o.enable(11),I.vertexAlphas&&o.enable(12),I.vertexUv1s&&o.enable(13),I.vertexUv2s&&o.enable(14),I.vertexUv3s&&o.enable(15),I.vertexTangents&&o.enable(16),I.anisotropy&&o.enable(17),I.alphaHash&&o.enable(18),I.batching&&o.enable(19),I.dispersion&&o.enable(20),I.batchingColor&&o.enable(21),I.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),I.fog&&o.enable(0),I.useFog&&o.enable(1),I.flatShading&&o.enable(2),I.logarithmicDepthBuffer&&o.enable(3),I.reversedDepthBuffer&&o.enable(4),I.skinning&&o.enable(5),I.morphTargets&&o.enable(6),I.morphNormals&&o.enable(7),I.morphColors&&o.enable(8),I.premultipliedAlpha&&o.enable(9),I.shadowMapEnabled&&o.enable(10),I.doubleSided&&o.enable(11),I.flipSided&&o.enable(12),I.useDepthPacking&&o.enable(13),I.dithering&&o.enable(14),I.transmission&&o.enable(15),I.sheen&&o.enable(16),I.opaque&&o.enable(17),I.pointsUvs&&o.enable(18),I.decodeVideoTexture&&o.enable(19),I.decodeVideoTextureEmissive&&o.enable(20),I.alphaToCoverage&&o.enable(21),v.push(o.mask)}function _(v){let I=p[v.type],F;if(I){let U=Zn[I];F=Yh.clone(U.uniforms)}else F=v.uniforms;return F}function E(v,I){let F;for(let U=0,O=c.length;U<O;U++){let V=c[U];if(V.cacheKey===I){F=V,++F.usedTimes;break}}return F===void 0&&(F=new pC(n,I,v,r),c.push(F)),F}function b(v){if(--v.usedTimes===0){let I=c.indexOf(v);c[I]=c[c.length-1],c.pop(),v.destroy()}}function w(v){a.remove(v)}function T(){a.dispose()}return{getParameters:f,getProgramCacheKey:d,getUniforms:_,acquireProgram:E,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:T}}function IC(){let n=new WeakMap;function e(A){return n.has(A)}function t(A){let o=n.get(A);return o===void 0&&(o={},n.set(A,o)),o}function i(A){n.delete(A)}function s(A,o,a){n.get(A)[o]=a}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function yC(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function mg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Cg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function A(h,g,u,p,m,f){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:g,material:u,groupOrder:p,renderOrder:h.renderOrder,z:m,group:f},n[e]=d):(d.id=h.id,d.object=h,d.geometry=g,d.material=u,d.groupOrder=p,d.renderOrder=h.renderOrder,d.z=m,d.group=f),e++,d}function o(h,g,u,p,m,f){let d=A(h,g,u,p,m,f);u.transmission>0?i.push(d):u.transparent===!0?s.push(d):t.push(d)}function a(h,g,u,p,m,f){let d=A(h,g,u,p,m,f);u.transmission>0?i.unshift(d):u.transparent===!0?s.unshift(d):t.unshift(d)}function l(h,g){t.length>1&&t.sort(h||yC),i.length>1&&i.sort(g||mg),s.length>1&&s.sort(g||mg)}function c(){for(let h=e,g=n.length;h<g;h++){let u=n[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:a,finish:c,sort:l}}function vC(){let n=new WeakMap;function e(i,s){let r=n.get(i),A;return r===void 0?(A=new Cg,n.set(i,[A])):s>=r.length?(A=new Cg,r.push(A)):A=r[s],A}function t(){n=new WeakMap}return{get:e,dispose:t}}function _C(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Pe};break;case"SpotLight":t={position:new L,direction:new L,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function MC(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var xC=0;function BC(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function wC(n){let e=new _C,t=MC(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new $e,A=new $e;function o(l){let c=0,h=0,g=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let u=0,p=0,m=0,f=0,d=0,M=0,x=0,_=0,E=0,b=0,w=0;l.sort(BC);for(let v=0,I=l.length;v<I;v++){let F=l[v],U=F.color,O=F.intensity,V=F.distance,X=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)c+=U.r*O,h+=U.g*O,g+=U.b*O;else if(F.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(F.sh.coefficients[K],O);w++}else if(F.isDirectionalLight){let K=e.get(F);if(K.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let j=F.shadow,z=t.get(F);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,i.directionalShadow[u]=z,i.directionalShadowMap[u]=X,i.directionalShadowMatrix[u]=F.shadow.matrix,M++}i.directional[u]=K,u++}else if(F.isSpotLight){let K=e.get(F);K.position.setFromMatrixPosition(F.matrixWorld),K.color.copy(U).multiplyScalar(O),K.distance=V,K.coneCos=Math.cos(F.angle),K.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),K.decay=F.decay,i.spot[m]=K;let j=F.shadow;if(F.map&&(i.spotLightMap[E]=F.map,E++,j.updateMatrices(F),F.castShadow&&b++),i.spotLightMatrix[m]=j.matrix,F.castShadow){let z=t.get(F);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,i.spotShadow[m]=z,i.spotShadowMap[m]=X,_++}m++}else if(F.isRectAreaLight){let K=e.get(F);K.color.copy(U).multiplyScalar(O),K.halfWidth.set(F.width*.5,0,0),K.halfHeight.set(0,F.height*.5,0),i.rectArea[f]=K,f++}else if(F.isPointLight){let K=e.get(F);if(K.color.copy(F.color).multiplyScalar(F.intensity),K.distance=F.distance,K.decay=F.decay,F.castShadow){let j=F.shadow,z=t.get(F);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,z.shadowCameraNear=j.camera.near,z.shadowCameraFar=j.camera.far,i.pointShadow[p]=z,i.pointShadowMap[p]=X,i.pointShadowMatrix[p]=F.shadow.matrix,x++}i.point[p]=K,p++}else if(F.isHemisphereLight){let K=e.get(F);K.skyColor.copy(F.color).multiplyScalar(O),K.groundColor.copy(F.groundColor).multiplyScalar(O),i.hemi[d]=K,d++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=g;let T=i.hash;(T.directionalLength!==u||T.pointLength!==p||T.spotLength!==m||T.rectAreaLength!==f||T.hemiLength!==d||T.numDirectionalShadows!==M||T.numPointShadows!==x||T.numSpotShadows!==_||T.numSpotMaps!==E||T.numLightProbes!==w)&&(i.directional.length=u,i.spot.length=m,i.rectArea.length=f,i.point.length=p,i.hemi.length=d,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=_+E-b,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=w,T.directionalLength=u,T.pointLength=p,T.spotLength=m,T.rectAreaLength=f,T.hemiLength=d,T.numDirectionalShadows=M,T.numPointShadows=x,T.numSpotShadows=_,T.numSpotMaps=E,T.numLightProbes=w,i.version=xC++)}function a(l,c){let h=0,g=0,u=0,p=0,m=0,f=c.matrixWorldInverse;for(let d=0,M=l.length;d<M;d++){let x=l[d];if(x.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(f),h++}else if(x.isSpotLight){let _=i.spot[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(f),u++}else if(x.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(f),A.identity(),r.copy(x.matrixWorld),r.premultiply(f),A.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(A),_.halfHeight.applyMatrix4(A),p++}else if(x.isPointLight){let _=i.point[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(f),g++}else if(x.isHemisphereLight){let _=i.hemi[m];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(f),m++}}}return{setup:o,setupView:a,state:i}}function Ig(n){let e=new wC(n),t=[],i=[];function s(c){l.camera=c,t.length=0,i.length=0}function r(c){t.push(c)}function A(c){i.push(c)}function o(){e.setup(t)}function a(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:a,pushLight:r,pushShadow:A}}function SC(n){let e=new WeakMap;function t(s,r=0){let A=e.get(s),o;return A===void 0?(o=new Ig(n),e.set(s,[o])):r>=A.length?(o=new Ig(n),A.push(o)):o=A[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var bC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,EC=`uniform sampler2D shadow_pass;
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
}`;function DC(n,e,t){let i=new Ts,s=new De,r=new De,A=new ot,o=new GA({depthPacking:Nh}),a=new kA,l={},c=t.maxTextureSize,h={[Ai]:jt,[jt]:Ai,[sn]:sn},g=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:bC,fragmentShader:EC}),u=g.clone();u.defines.HORIZONTAL_PASS=1;let p=new xt;p.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Bt(p,g),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let d=this.type;this.render=function(b,w,T){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;let v=n.getRenderTarget(),I=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),U=n.state;U.setBlending(hi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=d!==Yn&&this.type===Yn,V=d===Yn&&this.type!==Yn;for(let X=0,K=b.length;X<K;X++){let j=b[X],z=j.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let re=z.getFrameExtents();if(s.multiply(re),r.copy(z.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/re.x),s.x=r.x*re.x,z.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/re.y),s.y=r.y*re.y,z.mapSize.y=r.y)),z.map===null||O===!0||V===!0){let Ce=this.type!==Yn?{minFilter:Wt,magFilter:Wt}:{};z.map!==null&&z.map.dispose(),z.map=new Wn(s.x,s.y,Ce),z.map.texture.name=j.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let he=z.getViewportCount();for(let Ce=0;Ce<he;Ce++){let Oe=z.getViewport(Ce);A.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),U.viewport(A),z.updateMatrices(j,Ce),i=z.getFrustum(),_(w,T,z.camera,j,this.type)}z.isPointLightShadow!==!0&&this.type===Yn&&M(z,T),z.needsUpdate=!1}d=this.type,f.needsUpdate=!1,n.setRenderTarget(v,I,F)};function M(b,w){let T=e.update(m);g.defines.VSM_SAMPLES!==b.blurSamples&&(g.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,g.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Wn(s.x,s.y)),g.uniforms.shadow_pass.value=b.map.texture,g.uniforms.resolution.value=b.mapSize,g.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(w,null,T,g,m,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(w,null,T,u,m,null)}function x(b,w,T,v){let I=null,F=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)I=F;else if(I=T.isPointLight===!0?a:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let U=I.uuid,O=w.uuid,V=l[U];V===void 0&&(V={},l[U]=V);let X=V[O];X===void 0&&(X=I.clone(),V[O]=X,w.addEventListener("dispose",E)),I=X}if(I.visible=w.visible,I.wireframe=w.wireframe,v===Yn?I.side=w.shadowSide!==null?w.shadowSide:w.side:I.side=w.shadowSide!==null?w.shadowSide:h[w.side],I.alphaMap=w.alphaMap,I.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,I.map=w.map,I.clipShadows=w.clipShadows,I.clippingPlanes=w.clippingPlanes,I.clipIntersection=w.clipIntersection,I.displacementMap=w.displacementMap,I.displacementScale=w.displacementScale,I.displacementBias=w.displacementBias,I.wireframeLinewidth=w.wireframeLinewidth,I.linewidth=w.linewidth,T.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let U=n.properties.get(I);U.light=T}return I}function _(b,w,T,v,I){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===Yn)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let O=e.update(b),V=b.material;if(Array.isArray(V)){let X=O.groups;for(let K=0,j=X.length;K<j;K++){let z=X[K],re=V[z.materialIndex];if(re&&re.visible){let he=x(b,re,v,I);b.onBeforeShadow(n,b,w,T,O,he,z),n.renderBufferDirect(T,null,O,he,b,z),b.onAfterShadow(n,b,w,T,O,he,z)}}}else if(V.visible){let X=x(b,V,v,I);b.onBeforeShadow(n,b,w,T,O,X,null),n.renderBufferDirect(T,null,O,X,b,null),b.onAfterShadow(n,b,w,T,O,X,null)}}let U=b.children;for(let O=0,V=U.length;O<V;O++)_(U[O],w,T,v,I)}function E(b){b.target.removeEventListener("dispose",E);for(let T in l){let v=l[T],I=b.target.uuid;I in v&&(v[I].dispose(),delete v[I])}}}var TC={[JA]:jA,[$A]:no,[eo]:io,[Ki]:to,[jA]:JA,[no]:$A,[io]:eo,[to]:Ki};function FC(n,e){function t(){let R=!1,ne=new ot,se=null,fe=new ot(0,0,0,0);return{setMask:function($){se!==$&&!R&&(n.colorMask($,$,$,$),se=$)},setLocked:function($){R=$},setClear:function($,Y,me,Ne,At){At===!0&&($*=Ne,Y*=Ne,me*=Ne),ne.set($,Y,me,Ne),fe.equals(ne)===!1&&(n.clearColor($,Y,me,Ne),fe.copy(ne))},reset:function(){R=!1,se=null,fe.set(-1,0,0,0)}}}function i(){let R=!1,ne=!1,se=null,fe=null,$=null;return{setReversed:function(Y){if(ne!==Y){let me=e.get("EXT_clip_control");Y?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),ne=Y;let Ne=$;$=null,this.setClear(Ne)}},getReversed:function(){return ne},setTest:function(Y){Y?Z(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(Y){se!==Y&&!R&&(n.depthMask(Y),se=Y)},setFunc:function(Y){if(ne&&(Y=TC[Y]),fe!==Y){switch(Y){case JA:n.depthFunc(n.NEVER);break;case jA:n.depthFunc(n.ALWAYS);break;case $A:n.depthFunc(n.LESS);break;case Ki:n.depthFunc(n.LEQUAL);break;case eo:n.depthFunc(n.EQUAL);break;case to:n.depthFunc(n.GEQUAL);break;case no:n.depthFunc(n.GREATER);break;case io:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=Y}},setLocked:function(Y){R=Y},setClear:function(Y){$!==Y&&(ne&&(Y=1-Y),n.clearDepth(Y),$=Y)},reset:function(){R=!1,se=null,fe=null,$=null,ne=!1}}}function s(){let R=!1,ne=null,se=null,fe=null,$=null,Y=null,me=null,Ne=null,At=null;return{setTest:function(je){R||(je?Z(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(je){ne!==je&&!R&&(n.stencilMask(je),ne=je)},setFunc:function(je,jn,Qn){(se!==je||fe!==jn||$!==Qn)&&(n.stencilFunc(je,jn,Qn),se=je,fe=jn,$=Qn)},setOp:function(je,jn,Qn){(Y!==je||me!==jn||Ne!==Qn)&&(n.stencilOp(je,jn,Qn),Y=je,me=jn,Ne=Qn)},setLocked:function(je){R=je},setClear:function(je){At!==je&&(n.clearStencil(je),At=je)},reset:function(){R=!1,ne=null,se=null,fe=null,$=null,Y=null,me=null,Ne=null,At=null}}}let r=new t,A=new i,o=new s,a=new WeakMap,l=new WeakMap,c={},h={},g=new WeakMap,u=[],p=null,m=!1,f=null,d=null,M=null,x=null,_=null,E=null,b=null,w=new Pe(0,0,0),T=0,v=!1,I=null,F=null,U=null,O=null,V=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,j=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(z)[1]),K=j>=1):z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),K=j>=2);let re=null,he={},Ce=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),et=new ot().fromArray(Ce),st=new ot().fromArray(Oe);function Ye(R,ne,se,fe){let $=new Uint8Array(4),Y=n.createTexture();n.bindTexture(R,Y),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let me=0;me<se;me++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,$):n.texImage2D(ne+me,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,$);return Y}let q={};q[n.TEXTURE_2D]=Ye(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=Ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=Ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=Ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),A.setClear(1),o.setClear(0),Z(n.DEPTH_TEST),A.setFunc(Ki),Re(!1),Ie(sl),Z(n.CULL_FACE),ut(hi);function Z(R){c[R]!==!0&&(n.enable(R),c[R]=!0)}function ue(R){c[R]!==!1&&(n.disable(R),c[R]=!1)}function Ee(R,ne){return h[R]!==ne?(n.bindFramebuffer(R,ne),h[R]=ne,R===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ne),R===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function we(R,ne){let se=u,fe=!1;if(R){se=g.get(ne),se===void 0&&(se=[],g.set(ne,se));let $=R.textures;if(se.length!==$.length||se[0]!==n.COLOR_ATTACHMENT0){for(let Y=0,me=$.length;Y<me;Y++)se[Y]=n.COLOR_ATTACHMENT0+Y;se.length=$.length,fe=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,fe=!0);fe&&n.drawBuffers(se)}function Xe(R){return p!==R?(n.useProgram(R),p=R,!0):!1}let zt={[_i]:n.FUNC_ADD,[lh]:n.FUNC_SUBTRACT,[ch]:n.FUNC_REVERSE_SUBTRACT};zt[hh]=n.MIN,zt[gh]=n.MAX;let D={[uh]:n.ZERO,[dh]:n.ONE,[fh]:n.SRC_COLOR,[wA]:n.SRC_ALPHA,[vh]:n.SRC_ALPHA_SATURATE,[Ih]:n.DST_COLOR,[mh]:n.DST_ALPHA,[ph]:n.ONE_MINUS_SRC_COLOR,[SA]:n.ONE_MINUS_SRC_ALPHA,[yh]:n.ONE_MINUS_DST_COLOR,[Ch]:n.ONE_MINUS_DST_ALPHA,[_h]:n.CONSTANT_COLOR,[Mh]:n.ONE_MINUS_CONSTANT_COLOR,[xh]:n.CONSTANT_ALPHA,[Bh]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(R,ne,se,fe,$,Y,me,Ne,At,je){if(R===hi){m===!0&&(ue(n.BLEND),m=!1);return}if(m===!1&&(Z(n.BLEND),m=!0),R!==ah){if(R!==f||je!==v){if((d!==_i||_!==_i)&&(n.blendEquation(n.FUNC_ADD),d=_i,_=_i),je)switch(R){case Qi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rl:n.blendFunc(n.ONE,n.ONE);break;case Al:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ol:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case Qi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Al:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ol:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}M=null,x=null,E=null,b=null,w.set(0,0,0),T=0,f=R,v=je}return}$=$||ne,Y=Y||se,me=me||fe,(ne!==d||$!==_)&&(n.blendEquationSeparate(zt[ne],zt[$]),d=ne,_=$),(se!==M||fe!==x||Y!==E||me!==b)&&(n.blendFuncSeparate(D[se],D[fe],D[Y],D[me]),M=se,x=fe,E=Y,b=me),(Ne.equals(w)===!1||At!==T)&&(n.blendColor(Ne.r,Ne.g,Ne.b,At),w.copy(Ne),T=At),f=R,v=!1}function He(R,ne){R.side===sn?ue(n.CULL_FACE):Z(n.CULL_FACE);let se=R.side===jt;ne&&(se=!se),Re(se),R.blending===Qi&&R.transparent===!1?ut(hi):ut(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),A.setFunc(R.depthFunc),A.setTest(R.depthTest),A.setMask(R.depthWrite),r.setMask(R.colorWrite);let fe=R.stencilWrite;o.setTest(fe),fe&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ye(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function Re(R){I!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),I=R)}function Ie(R){R!==rh?(Z(n.CULL_FACE),R!==F&&(R===sl?n.cullFace(n.BACK):R===Ah?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),F=R}function dt(R){R!==U&&(K&&n.lineWidth(R),U=R)}function ye(R,ne,se){R?(Z(n.POLYGON_OFFSET_FILL),(O!==ne||V!==se)&&(n.polygonOffset(ne,se),O=ne,V=se)):ue(n.POLYGON_OFFSET_FILL)}function ze(R){R?Z(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)}function Lt(R){R===void 0&&(R=n.TEXTURE0+X-1),re!==R&&(n.activeTexture(R),re=R)}function _t(R,ne,se){se===void 0&&(re===null?se=n.TEXTURE0+X-1:se=re);let fe=he[se];fe===void 0&&(fe={type:void 0,texture:void 0},he[se]=fe),(fe.type!==R||fe.texture!==ne)&&(re!==se&&(n.activeTexture(se),re=se),n.bindTexture(R,ne||q[R]),fe.type=R,fe.texture=ne)}function B(){let R=he[re];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function W(){try{n.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function J(){try{n.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Be(){try{n.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ie(){try{n.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ve(){try{n.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function _e(){try{n.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function te(){try{n.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function le(R){et.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),et.copy(R))}function Fe(R){st.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),st.copy(R))}function Me(R,ne){let se=l.get(ne);se===void 0&&(se=new WeakMap,l.set(ne,se));let fe=se.get(R);fe===void 0&&(fe=n.getUniformBlockIndex(ne,R.name),se.set(R,fe))}function oe(R,ne){let fe=l.get(ne).get(R);a.get(ne)!==fe&&(n.uniformBlockBinding(ne,fe,R.__bindingPointIndex),a.set(ne,fe))}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),A.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},re=null,he={},h={},g=new WeakMap,u=[],p=null,m=!1,f=null,d=null,M=null,x=null,_=null,E=null,b=null,w=new Pe(0,0,0),T=0,v=!1,I=null,F=null,U=null,O=null,V=null,et.set(0,0,n.canvas.width,n.canvas.height),st.set(0,0,n.canvas.width,n.canvas.height),r.reset(),A.reset(),o.reset()}return{buffers:{color:r,depth:A,stencil:o},enable:Z,disable:ue,bindFramebuffer:Ee,drawBuffers:we,useProgram:Xe,setBlending:ut,setMaterial:He,setFlipSided:Re,setCullFace:Ie,setLineWidth:dt,setPolygonOffset:ye,setScissorTest:ze,activeTexture:Lt,bindTexture:_t,unbindTexture:B,compressedTexImage2D:C,compressedTexImage3D:H,texImage2D:_e,texImage3D:te,updateUBOMapping:Me,uniformBlockBinding:oe,texStorage2D:ie,texStorage3D:ve,texSubImage2D:W,texSubImage3D:J,compressedTexSubImage2D:Q,compressedTexSubImage3D:Be,scissor:le,viewport:Fe,reset:ke}}function RC(n,e,t,i,s,r,A){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,c=new WeakMap,h,g=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(B,C){return u?new OffscreenCanvas(B,C):ws("canvas")}function m(B,C,H){let W=1,J=_t(B);if((J.width>H||J.height>H)&&(W=H/Math.max(J.width,J.height)),W<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Q=Math.floor(W*J.width),Be=Math.floor(W*J.height);h===void 0&&(h=p(Q,Be));let ie=C?p(Q,Be):h;return ie.width=Q,ie.height=Be,ie.getContext("2d").drawImage(B,0,0,Q,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Q+"x"+Be+")."),ie}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),B;return B}function f(B){return B.generateMipmaps}function d(B){n.generateMipmap(B)}function M(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(B,C,H,W,J=!1){if(B!==null){if(n[B]!==void 0)return n[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Q=C;if(C===n.RED&&(H===n.FLOAT&&(Q=n.R32F),H===n.HALF_FLOAT&&(Q=n.R16F),H===n.UNSIGNED_BYTE&&(Q=n.R8)),C===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.R8UI),H===n.UNSIGNED_SHORT&&(Q=n.R16UI),H===n.UNSIGNED_INT&&(Q=n.R32UI),H===n.BYTE&&(Q=n.R8I),H===n.SHORT&&(Q=n.R16I),H===n.INT&&(Q=n.R32I)),C===n.RG&&(H===n.FLOAT&&(Q=n.RG32F),H===n.HALF_FLOAT&&(Q=n.RG16F),H===n.UNSIGNED_BYTE&&(Q=n.RG8)),C===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RG8UI),H===n.UNSIGNED_SHORT&&(Q=n.RG16UI),H===n.UNSIGNED_INT&&(Q=n.RG32UI),H===n.BYTE&&(Q=n.RG8I),H===n.SHORT&&(Q=n.RG16I),H===n.INT&&(Q=n.RG32I)),C===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),H===n.UNSIGNED_INT&&(Q=n.RGB32UI),H===n.BYTE&&(Q=n.RGB8I),H===n.SHORT&&(Q=n.RGB16I),H===n.INT&&(Q=n.RGB32I)),C===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),H===n.UNSIGNED_INT&&(Q=n.RGBA32UI),H===n.BYTE&&(Q=n.RGBA8I),H===n.SHORT&&(Q=n.RGBA16I),H===n.INT&&(Q=n.RGBA32I)),C===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),C===n.RGBA){let Be=J?hr:Ze.getTransfer(W);H===n.FLOAT&&(Q=n.RGBA32F),H===n.HALF_FLOAT&&(Q=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Q=Be===tt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(B,C){let H;return B?C===null||C===Di||C===Hs?H=n.DEPTH24_STENCIL8:C===Un?H=n.DEPTH32F_STENCIL8:C===Us&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Di||C===Hs?H=n.DEPTH_COMPONENT24:C===Un?H=n.DEPTH_COMPONENT32F:C===Us&&(H=n.DEPTH_COMPONENT16),H}function E(B,C){return f(B)===!0||B.isFramebufferTexture&&B.minFilter!==Wt&&B.minFilter!==Zt?Math.log2(Math.max(C.width,C.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?C.mipmaps.length:1}function b(B){let C=B.target;C.removeEventListener("dispose",b),T(C),C.isVideoTexture&&c.delete(C)}function w(B){let C=B.target;C.removeEventListener("dispose",w),I(C)}function T(B){let C=i.get(B);if(C.__webglInit===void 0)return;let H=B.source,W=g.get(H);if(W){let J=W[C.__cacheKey];J.usedTimes--,J.usedTimes===0&&v(B),Object.keys(W).length===0&&g.delete(H)}i.remove(B)}function v(B){let C=i.get(B);n.deleteTexture(C.__webglTexture);let H=B.source,W=g.get(H);delete W[C.__cacheKey],A.memory.textures--}function I(B){let C=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(C.__webglFramebuffer[W]))for(let J=0;J<C.__webglFramebuffer[W].length;J++)n.deleteFramebuffer(C.__webglFramebuffer[W][J]);else n.deleteFramebuffer(C.__webglFramebuffer[W]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[W])}else{if(Array.isArray(C.__webglFramebuffer))for(let W=0;W<C.__webglFramebuffer.length;W++)n.deleteFramebuffer(C.__webglFramebuffer[W]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let W=0;W<C.__webglColorRenderbuffer.length;W++)C.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[W]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let H=B.textures;for(let W=0,J=H.length;W<J;W++){let Q=i.get(H[W]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),A.memory.textures--),i.remove(H[W])}i.remove(B)}let F=0;function U(){F=0}function O(){let B=F;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),F+=1,B}function V(B){let C=[];return C.push(B.wrapS),C.push(B.wrapT),C.push(B.wrapR||0),C.push(B.magFilter),C.push(B.minFilter),C.push(B.anisotropy),C.push(B.internalFormat),C.push(B.format),C.push(B.type),C.push(B.generateMipmaps),C.push(B.premultiplyAlpha),C.push(B.flipY),C.push(B.unpackAlignment),C.push(B.colorSpace),C.join()}function X(B,C){let H=i.get(B);if(B.isVideoTexture&&ze(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&H.__version!==B.version){let W=B.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(H,B,C);return}}else B.isExternalTexture&&(H.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+C)}function K(B,C){let H=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&H.__version!==B.version){q(H,B,C);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+C)}function j(B,C){let H=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&H.__version!==B.version){q(H,B,C);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+C)}function z(B,C){let H=i.get(B);if(B.version>0&&H.__version!==B.version){Z(H,B,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+C)}let re={[bA]:n.REPEAT,[vi]:n.CLAMP_TO_EDGE,[EA]:n.MIRRORED_REPEAT},he={[Wt]:n.NEAREST,[Ph]:n.NEAREST_MIPMAP_NEAREST,[Ur]:n.NEAREST_MIPMAP_LINEAR,[Zt]:n.LINEAR,[Ao]:n.LINEAR_MIPMAP_NEAREST,[Mn]:n.LINEAR_MIPMAP_LINEAR},Ce={[Gh]:n.NEVER,[Kh]:n.ALWAYS,[kh]:n.LESS,[Il]:n.LEQUAL,[Oh]:n.EQUAL,[Qh]:n.GEQUAL,[zh]:n.GREATER,[Vh]:n.NOTEQUAL};function Oe(B,C){if(C.type===Un&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Zt||C.magFilter===Ao||C.magFilter===Ur||C.magFilter===Mn||C.minFilter===Zt||C.minFilter===Ao||C.minFilter===Ur||C.minFilter===Mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,re[C.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,re[C.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,re[C.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,he[C.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,he[C.minFilter]),C.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,Ce[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Wt||C.minFilter!==Ur&&C.minFilter!==Mn||C.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(B,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function et(B,C){let H=!1;B.__webglInit===void 0&&(B.__webglInit=!0,C.addEventListener("dispose",b));let W=C.source,J=g.get(W);J===void 0&&(J={},g.set(W,J));let Q=V(C);if(Q!==B.__cacheKey){J[Q]===void 0&&(J[Q]={texture:n.createTexture(),usedTimes:0},A.memory.textures++,H=!0),J[Q].usedTimes++;let Be=J[B.__cacheKey];Be!==void 0&&(J[B.__cacheKey].usedTimes--,Be.usedTimes===0&&v(C)),B.__cacheKey=Q,B.__webglTexture=J[Q].texture}return H}function st(B,C,H){return Math.floor(Math.floor(B/H)/C)}function Ye(B,C,H,W){let Q=B.updateRanges;if(Q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,H,W,C.data);else{Q.sort((te,le)=>te.start-le.start);let Be=0;for(let te=1;te<Q.length;te++){let le=Q[Be],Fe=Q[te],Me=le.start+le.count,oe=st(Fe.start,C.width,4),ke=st(le.start,C.width,4);Fe.start<=Me+1&&oe===ke&&st(Fe.start+Fe.count-1,C.width,4)===oe?le.count=Math.max(le.count,Fe.start+Fe.count-le.start):(++Be,Q[Be]=Fe)}Q.length=Be+1;let ie=n.getParameter(n.UNPACK_ROW_LENGTH),ve=n.getParameter(n.UNPACK_SKIP_PIXELS),_e=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let te=0,le=Q.length;te<le;te++){let Fe=Q[te],Me=Math.floor(Fe.start/4),oe=Math.ceil(Fe.count/4),ke=Me%C.width,R=Math.floor(Me/C.width),ne=oe,se=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ke),n.pixelStorei(n.UNPACK_SKIP_ROWS,R),t.texSubImage2D(n.TEXTURE_2D,0,ke,R,ne,se,H,W,C.data)}B.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ie),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(n.UNPACK_SKIP_ROWS,_e)}}function q(B,C,H){let W=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(W=n.TEXTURE_3D);let J=et(B,C),Q=C.source;t.bindTexture(W,B.__webglTexture,n.TEXTURE0+H);let Be=i.get(Q);if(Q.version!==Be.__version||J===!0){t.activeTexture(n.TEXTURE0+H);let ie=Ze.getPrimaries(Ze.workingColorSpace),ve=C.colorSpace===ui?null:Ze.getPrimaries(C.colorSpace),_e=C.colorSpace===ui||ie===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let te=m(C.image,!1,s.maxTextureSize);te=Lt(C,te);let le=r.convert(C.format,C.colorSpace),Fe=r.convert(C.type),Me=x(C.internalFormat,le,Fe,C.colorSpace,C.isVideoTexture);Oe(W,C);let oe,ke=C.mipmaps,R=C.isVideoTexture!==!0,ne=Be.__version===void 0||J===!0,se=Q.dataReady,fe=E(C,te);if(C.isDepthTexture)Me=_(C.format===Gs,C.type),ne&&(R?t.texStorage2D(n.TEXTURE_2D,1,Me,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,Me,te.width,te.height,0,le,Fe,null));else if(C.isDataTexture)if(ke.length>0){R&&ne&&t.texStorage2D(n.TEXTURE_2D,fe,Me,ke[0].width,ke[0].height);for(let $=0,Y=ke.length;$<Y;$++)oe=ke[$],R?se&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,oe.width,oe.height,le,Fe,oe.data):t.texImage2D(n.TEXTURE_2D,$,Me,oe.width,oe.height,0,le,Fe,oe.data);C.generateMipmaps=!1}else R?(ne&&t.texStorage2D(n.TEXTURE_2D,fe,Me,te.width,te.height),se&&Ye(C,te,le,Fe)):t.texImage2D(n.TEXTURE_2D,0,Me,te.width,te.height,0,le,Fe,te.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){R&&ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,Me,ke[0].width,ke[0].height,te.depth);for(let $=0,Y=ke.length;$<Y;$++)if(oe=ke[$],C.format!==kt)if(le!==null)if(R){if(se)if(C.layerUpdates.size>0){let me=wl(oe.width,oe.height,C.format,C.type);for(let Ne of C.layerUpdates){let At=oe.data.subarray(Ne*me/oe.data.BYTES_PER_ELEMENT,(Ne+1)*me/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,Ne,oe.width,oe.height,1,le,At)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,oe.width,oe.height,te.depth,le,oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,Me,oe.width,oe.height,te.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,oe.width,oe.height,te.depth,le,Fe,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,$,Me,oe.width,oe.height,te.depth,0,le,Fe,oe.data)}else{R&&ne&&t.texStorage2D(n.TEXTURE_2D,fe,Me,ke[0].width,ke[0].height);for(let $=0,Y=ke.length;$<Y;$++)oe=ke[$],C.format!==kt?le!==null?R?se&&t.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,oe.width,oe.height,le,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,$,Me,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?se&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,oe.width,oe.height,le,Fe,oe.data):t.texImage2D(n.TEXTURE_2D,$,Me,oe.width,oe.height,0,le,Fe,oe.data)}else if(C.isDataArrayTexture)if(R){if(ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,Me,te.width,te.height,te.depth),se)if(C.layerUpdates.size>0){let $=wl(te.width,te.height,C.format,C.type);for(let Y of C.layerUpdates){let me=te.data.subarray(Y*$/te.data.BYTES_PER_ELEMENT,(Y+1)*$/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Y,te.width,te.height,1,le,Fe,me)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,le,Fe,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Me,te.width,te.height,te.depth,0,le,Fe,te.data);else if(C.isData3DTexture)R?(ne&&t.texStorage3D(n.TEXTURE_3D,fe,Me,te.width,te.height,te.depth),se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,le,Fe,te.data)):t.texImage3D(n.TEXTURE_3D,0,Me,te.width,te.height,te.depth,0,le,Fe,te.data);else if(C.isFramebufferTexture){if(ne)if(R)t.texStorage2D(n.TEXTURE_2D,fe,Me,te.width,te.height);else{let $=te.width,Y=te.height;for(let me=0;me<fe;me++)t.texImage2D(n.TEXTURE_2D,me,Me,$,Y,0,le,Fe,null),$>>=1,Y>>=1}}else if(ke.length>0){if(R&&ne){let $=_t(ke[0]);t.texStorage2D(n.TEXTURE_2D,fe,Me,$.width,$.height)}for(let $=0,Y=ke.length;$<Y;$++)oe=ke[$],R?se&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,le,Fe,oe):t.texImage2D(n.TEXTURE_2D,$,Me,le,Fe,oe);C.generateMipmaps=!1}else if(R){if(ne){let $=_t(te);t.texStorage2D(n.TEXTURE_2D,fe,Me,$.width,$.height)}se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,Fe,te)}else t.texImage2D(n.TEXTURE_2D,0,Me,le,Fe,te);f(C)&&d(W),Be.__version=Q.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function Z(B,C,H){if(C.image.length!==6)return;let W=et(B,C),J=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+H);let Q=i.get(J);if(J.version!==Q.__version||W===!0){t.activeTexture(n.TEXTURE0+H);let Be=Ze.getPrimaries(Ze.workingColorSpace),ie=C.colorSpace===ui?null:Ze.getPrimaries(C.colorSpace),ve=C.colorSpace===ui||Be===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let _e=C.isCompressedTexture||C.image[0].isCompressedTexture,te=C.image[0]&&C.image[0].isDataTexture,le=[];for(let Y=0;Y<6;Y++)!_e&&!te?le[Y]=m(C.image[Y],!0,s.maxCubemapSize):le[Y]=te?C.image[Y].image:C.image[Y],le[Y]=Lt(C,le[Y]);let Fe=le[0],Me=r.convert(C.format,C.colorSpace),oe=r.convert(C.type),ke=x(C.internalFormat,Me,oe,C.colorSpace),R=C.isVideoTexture!==!0,ne=Q.__version===void 0||W===!0,se=J.dataReady,fe=E(C,Fe);Oe(n.TEXTURE_CUBE_MAP,C);let $;if(_e){R&&ne&&t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,ke,Fe.width,Fe.height);for(let Y=0;Y<6;Y++){$=le[Y].mipmaps;for(let me=0;me<$.length;me++){let Ne=$[me];C.format!==kt?Me!==null?R?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me,0,0,Ne.width,Ne.height,Me,Ne.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me,ke,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me,0,0,Ne.width,Ne.height,Me,oe,Ne.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me,ke,Ne.width,Ne.height,0,Me,oe,Ne.data)}}}else{if($=C.mipmaps,R&&ne){$.length>0&&fe++;let Y=_t(le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,ke,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(te){R?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,le[Y].width,le[Y].height,Me,oe,le[Y].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,ke,le[Y].width,le[Y].height,0,Me,oe,le[Y].data);for(let me=0;me<$.length;me++){let At=$[me].image[Y].image;R?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me+1,0,0,At.width,At.height,Me,oe,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me+1,ke,At.width,At.height,0,Me,oe,At.data)}}else{R?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Me,oe,le[Y]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,ke,Me,oe,le[Y]);for(let me=0;me<$.length;me++){let Ne=$[me];R?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me+1,0,0,Me,oe,Ne.image[Y]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,me+1,ke,Me,oe,Ne.image[Y])}}}f(C)&&d(n.TEXTURE_CUBE_MAP),Q.__version=J.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function ue(B,C,H,W,J,Q){let Be=r.convert(H.format,H.colorSpace),ie=r.convert(H.type),ve=x(H.internalFormat,Be,ie,H.colorSpace),_e=i.get(C),te=i.get(H);if(te.__renderTarget=C,!_e.__hasExternalTextures){let le=Math.max(1,C.width>>Q),Fe=Math.max(1,C.height>>Q);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,Q,ve,le,Fe,C.depth,0,Be,ie,null):t.texImage2D(J,Q,ve,le,Fe,0,Be,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,B),ye(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,J,te.__webglTexture,0,dt(C)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,J,te.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(B,C,H){if(n.bindRenderbuffer(n.RENDERBUFFER,B),C.depthBuffer){let W=C.depthTexture,J=W&&W.isDepthTexture?W.type:null,Q=_(C.stencilBuffer,J),Be=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=dt(C);ye(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,Q,C.width,C.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,Q,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Q,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Be,n.RENDERBUFFER,B)}else{let W=C.textures;for(let J=0;J<W.length;J++){let Q=W[J],Be=r.convert(Q.format,Q.colorSpace),ie=r.convert(Q.type),ve=x(Q.internalFormat,Be,ie,Q.colorSpace),_e=dt(C);H&&ye(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,ve,C.width,C.height):ye(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e,ve,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,ve,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(B,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,B),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=i.get(C.depthTexture);W.__renderTarget=C,(!W.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),X(C.depthTexture,0);let J=W.__webglTexture,Q=dt(C);if(C.depthTexture.format===xs)ye(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(C.depthTexture.format===Gs)ye(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Xe(B){let C=i.get(B),H=B.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==B.depthTexture){let W=B.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),W){let J=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,W.removeEventListener("dispose",J)};W.addEventListener("dispose",J),C.__depthDisposeCallback=J}C.__boundDepthTexture=W}if(B.depthTexture&&!C.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let W=B.texture.mipmaps;W&&W.length>0?we(C.__webglFramebuffer[0],B):we(C.__webglFramebuffer,B)}else if(H){C.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[W]),C.__webglDepthbuffer[W]===void 0)C.__webglDepthbuffer[W]=n.createRenderbuffer(),Ee(C.__webglDepthbuffer[W],B,!1);else{let J=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=C.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,Q)}}else{let W=B.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Ee(C.__webglDepthbuffer,B,!1);else{let J=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,Q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(B,C,H){let W=i.get(B);C!==void 0&&ue(W.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Xe(B)}function D(B){let C=B.texture,H=i.get(B),W=i.get(C);B.addEventListener("dispose",w);let J=B.textures,Q=B.isWebGLCubeRenderTarget===!0,Be=J.length>1;if(Be||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=C.version,A.memory.textures++),Q){H.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(C.mipmaps&&C.mipmaps.length>0){H.__webglFramebuffer[ie]=[];for(let ve=0;ve<C.mipmaps.length;ve++)H.__webglFramebuffer[ie][ve]=n.createFramebuffer()}else H.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){H.__webglFramebuffer=[];for(let ie=0;ie<C.mipmaps.length;ie++)H.__webglFramebuffer[ie]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Be)for(let ie=0,ve=J.length;ie<ve;ie++){let _e=i.get(J[ie]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),A.memory.textures++)}if(B.samples>0&&ye(B)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ie=0;ie<J.length;ie++){let ve=J[ie];H.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ie]);let _e=r.convert(ve.format,ve.colorSpace),te=r.convert(ve.type),le=x(ve.internalFormat,_e,te,ve.colorSpace,B.isXRRenderTarget===!0),Fe=dt(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,le,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,H.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Ee(H.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,C);for(let ie=0;ie<6;ie++)if(C.mipmaps&&C.mipmaps.length>0)for(let ve=0;ve<C.mipmaps.length;ve++)ue(H.__webglFramebuffer[ie][ve],B,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve);else ue(H.__webglFramebuffer[ie],B,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);f(C)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let ie=0,ve=J.length;ie<ve;ie++){let _e=J[ie],te=i.get(_e),le=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(le=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,te.__webglTexture),Oe(le,_e),ue(H.__webglFramebuffer,B,_e,n.COLOR_ATTACHMENT0+ie,le,0),f(_e)&&d(le)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ie=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,W.__webglTexture),Oe(ie,C),C.mipmaps&&C.mipmaps.length>0)for(let ve=0;ve<C.mipmaps.length;ve++)ue(H.__webglFramebuffer[ve],B,C,n.COLOR_ATTACHMENT0,ie,ve);else ue(H.__webglFramebuffer,B,C,n.COLOR_ATTACHMENT0,ie,0);f(C)&&d(ie),t.unbindTexture()}B.depthBuffer&&Xe(B)}function ut(B){let C=B.textures;for(let H=0,W=C.length;H<W;H++){let J=C[H];if(f(J)){let Q=M(B),Be=i.get(J).__webglTexture;t.bindTexture(Q,Be),d(Q),t.unbindTexture()}}}let He=[],Re=[];function Ie(B){if(B.samples>0){if(ye(B)===!1){let C=B.textures,H=B.width,W=B.height,J=n.COLOR_BUFFER_BIT,Q=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Be=i.get(B),ie=C.length>1;if(ie)for(let _e=0;_e<C.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer);let ve=B.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let _e=0;_e<C.length;_e++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Be.__webglColorRenderbuffer[_e]);let te=i.get(C[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,H,W,0,0,H,W,J,n.NEAREST),a===!0&&(He.length=0,Re.length=0,He.push(n.COLOR_ATTACHMENT0+_e),B.depthBuffer&&B.resolveDepthBuffer===!1&&(He.push(Q),Re.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Re)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,He))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let _e=0;_e<C.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,Be.__webglColorRenderbuffer[_e]);let te=i.get(C[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&a){let C=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function dt(B){return Math.min(s.maxSamples,B.samples)}function ye(B){let C=i.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ze(B){let C=A.render.frame;c.get(B)!==C&&(c.set(B,C),B.update())}function Lt(B,C){let H=B.colorSpace,W=B.format,J=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||H!==Wi&&H!==ui&&(Ze.getTransfer(H)===tt?(W!==kt||J!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),C}function _t(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=X,this.setTexture2DArray=K,this.setTexture3D=j,this.setTextureCube=z,this.rebindTextures=zt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ye}function LC(n,e){function t(i,s=ui){let r,A=Ze.getTransfer(s);if(i===Pn)return n.UNSIGNED_BYTE;if(i===ao)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ul)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===dl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===hl)return n.BYTE;if(i===gl)return n.SHORT;if(i===Us)return n.UNSIGNED_SHORT;if(i===oo)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===Un)return n.FLOAT;if(i===Ns)return n.HALF_FLOAT;if(i===fl)return n.ALPHA;if(i===pl)return n.RGB;if(i===kt)return n.RGBA;if(i===xs)return n.DEPTH_COMPONENT;if(i===Gs)return n.DEPTH_STENCIL;if(i===co)return n.RED;if(i===ho)return n.RED_INTEGER;if(i===ml)return n.RG;if(i===go)return n.RG_INTEGER;if(i===uo)return n.RGBA_INTEGER;if(i===Nr||i===Hr||i===Gr||i===kr)if(A===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fo||i===po||i===mo||i===Co)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Io||i===yo||i===vo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Io||i===yo)return A===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===vo)return A===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===_o||i===Mo||i===xo||i===Bo||i===wo||i===So||i===bo||i===Eo||i===Do||i===To||i===Fo||i===Ro||i===Lo||i===Po)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_o)return A===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mo)return A===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xo)return A===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bo)return A===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wo)return A===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===So)return A===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bo)return A===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Eo)return A===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Do)return A===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===To)return A===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fo)return A===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ro)return A===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lo)return A===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Po)return A===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uo||i===No||i===Ho)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Uo)return A===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===No)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Go||i===ko||i===Oo||i===zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Go)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var PC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,UC=`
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

}`,Gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new _r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ln({vertexShader:PC,fragmentShader:UC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new Yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kl=class extends Kn{constructor(e,t){super();let i=this,s=null,r=1,A=null,o="local-floor",a=1,l=null,c=null,h=null,g=null,u=null,p=null,m=typeof XRWebGLBinding<"u",f=new Gl,d={},M=t.getContextAttributes(),x=null,_=null,E=[],b=[],w=new De,T=null,v=new Kt;v.viewport=new ot;let I=new Kt;I.viewport=new ot;let F=[v,I],U=new ZA,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Z=E[q];return Z===void 0&&(Z=new Ds,E[q]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(q){let Z=E[q];return Z===void 0&&(Z=new Ds,E[q]=Z),Z.getGripSpace()},this.getHand=function(q){let Z=E[q];return Z===void 0&&(Z=new Ds,E[q]=Z),Z.getHandSpace()};function X(q){let Z=b.indexOf(q.inputSource);if(Z===-1)return;let ue=E[Z];ue!==void 0&&(ue.update(q.inputSource,q.frame,l||A),ue.dispatchEvent({type:q.type,data:q.inputSource}))}function K(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",j);for(let q=0;q<E.length;q++){let Z=b[q];Z!==null&&(b[q]=null,E[q].disconnect(Z))}O=null,V=null,f.reset();for(let q in d)delete d[q];e.setRenderTarget(x),u=null,g=null,h=null,s=null,_=null,Ye.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||A},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return g!==null?g:u},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",K),s.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Ee=null,we=null;M.depth&&(we=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=M.stencil?Gs:xs,Ee=M.stencil?Hs:Di);let Xe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};h=this.getBinding(),g=h.createProjectionLayer(Xe),s.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),_=new Wn(g.textureWidth,g.textureHeight,{format:kt,type:Pn,depthTexture:new vr(g.textureWidth,g.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{let ue={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Wn(u.framebufferWidth,u.framebufferHeight,{format:kt,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(a),l=null,A=await s.requestReferenceSpace(o),Ye.setContext(s),Ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function j(q){for(let Z=0;Z<q.removed.length;Z++){let ue=q.removed[Z],Ee=b.indexOf(ue);Ee>=0&&(b[Ee]=null,E[Ee].disconnect(ue))}for(let Z=0;Z<q.added.length;Z++){let ue=q.added[Z],Ee=b.indexOf(ue);if(Ee===-1){for(let Xe=0;Xe<E.length;Xe++)if(Xe>=b.length){b.push(ue),Ee=Xe;break}else if(b[Xe]===null){b[Xe]=ue,Ee=Xe;break}if(Ee===-1)break}let we=E[Ee];we&&we.connect(ue)}}let z=new L,re=new L;function he(q,Z,ue){z.setFromMatrixPosition(Z.matrixWorld),re.setFromMatrixPosition(ue.matrixWorld);let Ee=z.distanceTo(re),we=Z.projectionMatrix.elements,Xe=ue.projectionMatrix.elements,zt=we[14]/(we[10]-1),D=we[14]/(we[10]+1),ut=(we[9]+1)/we[5],He=(we[9]-1)/we[5],Re=(we[8]-1)/we[0],Ie=(Xe[8]+1)/Xe[0],dt=zt*Re,ye=zt*Ie,ze=Ee/(-Re+Ie),Lt=ze*-Re;if(Z.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Lt),q.translateZ(ze),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),we[10]===-1)q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let _t=zt+ze,B=D+ze,C=dt-Lt,H=ye+(Ee-Lt),W=ut*D/B*_t,J=He*D/B*_t;q.projectionMatrix.makePerspective(C,H,W,J,_t,B),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Ce(q,Z){Z===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Z.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Z=q.near,ue=q.far;f.texture!==null&&(f.depthNear>0&&(Z=f.depthNear),f.depthFar>0&&(ue=f.depthFar)),U.near=I.near=v.near=Z,U.far=I.far=v.far=ue,(O!==U.near||V!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,V=U.far),U.layers.mask=q.layers.mask|6,v.layers.mask=U.layers.mask&3,I.layers.mask=U.layers.mask&5;let Ee=q.parent,we=U.cameras;Ce(U,Ee);for(let Xe=0;Xe<we.length;Xe++)Ce(we[Xe],Ee);we.length===2?he(U,v,I):U.projectionMatrix.copy(v.projectionMatrix),Oe(q,U,Ee)};function Oe(q,Z,ue){ue===null?q.matrix.copy(Z.matrixWorld):(q.matrix.copy(ue.matrixWorld),q.matrix.invert(),q.matrix.multiply(Z.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Bs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(g===null&&u===null))return a},this.setFoveation=function(q){a=q,g!==null&&(g.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(U)},this.getCameraTexture=function(q){return d[q]};let et=null;function st(q,Z){if(c=Z.getViewerPose(l||A),p=Z,c!==null){let ue=c.views;u!==null&&(e.setRenderTargetFramebuffer(_,u.framebuffer),e.setRenderTarget(_));let Ee=!1;ue.length!==U.cameras.length&&(U.cameras.length=0,Ee=!0);for(let D=0;D<ue.length;D++){let ut=ue[D],He=null;if(u!==null)He=u.getViewport(ut);else{let Ie=h.getViewSubImage(g,ut);He=Ie.viewport,D===0&&(e.setRenderTargetTextures(_,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(_))}let Re=F[D];Re===void 0&&(Re=new Kt,Re.layers.enable(D),Re.viewport=new ot,F[D]=Re),Re.matrix.fromArray(ut.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(ut.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(He.x,He.y,He.width,He.height),D===0&&(U.matrix.copy(Re.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ee===!0&&U.cameras.push(Re)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){h=i.getBinding();let D=h.getDepthInformation(ue[0]);D&&D.isValid&&D.texture&&f.init(D,s.renderState)}if(we&&we.includes("camera-access")&&m){e.state.unbindTexture(),h=i.getBinding();for(let D=0;D<ue.length;D++){let ut=ue[D].camera;if(ut){let He=d[ut];He||(He=new _r,d[ut]=He);let Re=h.getCameraImage(ut);He.sourceTexture=Re}}}}for(let ue=0;ue<E.length;ue++){let Ee=b[ue],we=E[ue];Ee!==null&&we!==void 0&&we.update(Ee,Z,l||A)}et&&et(q,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),p=null}let Ye=new yg;Ye.setAnimationLoop(st),this.setAnimationLoop=function(q){et=q},this.dispose=function(){}}},ts=new Rn,NC=new $e;function HC(n,e){function t(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function i(f,d){d.color.getRGB(f.fogColor.value,Ml(n)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function s(f,d,M,x,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(f,d):d.isMeshToonMaterial?(r(f,d),h(f,d)):d.isMeshPhongMaterial?(r(f,d),c(f,d)):d.isMeshStandardMaterial?(r(f,d),g(f,d),d.isMeshPhysicalMaterial&&u(f,d,_)):d.isMeshMatcapMaterial?(r(f,d),p(f,d)):d.isMeshDepthMaterial?r(f,d):d.isMeshDistanceMaterial?(r(f,d),m(f,d)):d.isMeshNormalMaterial?r(f,d):d.isLineBasicMaterial?(A(f,d),d.isLineDashedMaterial&&o(f,d)):d.isPointsMaterial?a(f,d,M,x):d.isSpriteMaterial?l(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,t(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===jt&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,t(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===jt&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,t(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,t(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let M=e.get(d),x=M.envMap,_=M.envMapRotation;x&&(f.envMap.value=x,ts.copy(_),ts.x*=-1,ts.y*=-1,ts.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),f.envMapRotation.value.setFromMatrix4(NC.makeRotationFromEuler(ts)),f.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,f.aoMapTransform))}function A(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform))}function o(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function a(f,d,M,x){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*M,f.scale.value=x*.5,d.map&&(f.map.value=d.map,t(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function l(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function h(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function g(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function u(f,d,M){f.ior.value=d.ior,d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===jt&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,f.specularIntensityMapTransform))}function p(f,d){d.matcap&&(f.matcap.value=d.matcap)}function m(f,d){let M=e.get(d).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function GC(n,e,t,i){let s={},r={},A=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(M,x){let _=x.program;i.uniformBlockBinding(M,_)}function l(M,x){let _=s[M.id];_===void 0&&(p(M),_=c(M),s[M.id]=_,M.addEventListener("dispose",f));let E=x.program;i.updateUBOMapping(M,E);let b=e.render.frame;r[M.id]!==b&&(g(M),r[M.id]=b)}function c(M){let x=h();M.__bindingPointIndex=x;let _=n.createBuffer(),E=M.__size,b=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,E,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,_),_}function h(){for(let M=0;M<o;M++)if(A.indexOf(M)===-1)return A.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(M){let x=s[M.id],_=M.uniforms,E=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let b=0,w=_.length;b<w;b++){let T=Array.isArray(_[b])?_[b]:[_[b]];for(let v=0,I=T.length;v<I;v++){let F=T[v];if(u(F,b,v,E)===!0){let U=F.__offset,O=Array.isArray(F.value)?F.value:[F.value],V=0;for(let X=0;X<O.length;X++){let K=O[X],j=m(K);typeof K=="number"||typeof K=="boolean"?(F.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,U+V,F.__data)):K.isMatrix3?(F.__data[0]=K.elements[0],F.__data[1]=K.elements[1],F.__data[2]=K.elements[2],F.__data[3]=0,F.__data[4]=K.elements[3],F.__data[5]=K.elements[4],F.__data[6]=K.elements[5],F.__data[7]=0,F.__data[8]=K.elements[6],F.__data[9]=K.elements[7],F.__data[10]=K.elements[8],F.__data[11]=0):(K.toArray(F.__data,V),V+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,F.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,x,_,E){let b=M.value,w=x+"_"+_;if(E[w]===void 0)return typeof b=="number"||typeof b=="boolean"?E[w]=b:E[w]=b.clone(),!0;{let T=E[w];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return E[w]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function p(M){let x=M.uniforms,_=0,E=16;for(let w=0,T=x.length;w<T;w++){let v=Array.isArray(x[w])?x[w]:[x[w]];for(let I=0,F=v.length;I<F;I++){let U=v[I],O=Array.isArray(U.value)?U.value:[U.value];for(let V=0,X=O.length;V<X;V++){let K=O[V],j=m(K),z=_%E,re=z%j.boundary,he=z+re;_+=re,he!==0&&E-he<j.storage&&(_+=E-he),U.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=j.storage}}}let b=_%E;return b>0&&(_+=E-b),M.__size=_,M.__cache={},this}function m(M){let x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function f(M){let x=M.target;x.removeEventListener("dispose",f);let _=A.indexOf(x.__bindingPointIndex);A.splice(_,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function d(){for(let M in s)n.deleteBuffer(s[M]);A=[],s={},r={}}return{bind:a,update:l,dispose:d}}var qo=class{constructor(e={}){let{canvas:t=Wh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:A=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:g=!1}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=A;let p=new Uint32Array(4),m=new Int32Array(4),f=null,d=null,M=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=Gt;let b=0,w=0,T=null,v=-1,I=null,F=new ot,U=new ot,O=null,V=new Pe(0),X=0,K=t.width,j=t.height,z=1,re=null,he=null,Ce=new ot(0,0,K,j),Oe=new ot(0,0,K,j),et=!1,st=new Ts,Ye=!1,q=!1,Z=new $e,ue=new L,Ee=new ot,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function zt(){return T===null?z:1}let D=i;function ut(y,P){return t.getContext(y,P)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",$,!1),D===null){let P="webgl2";if(D=ut(P,y),D===null)throw ut(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let He,Re,Ie,dt,ye,ze,Lt,_t,B,C,H,W,J,Q,Be,ie,ve,_e,te,le,Fe,Me,oe,ke;function R(){He=new im(D),He.init(),Me=new LC(D,He),Re=new Zp(D,He,e,Me),Ie=new FC(D,He),Re.reversedDepthBuffer&&g&&Ie.buffers.depth.setReversed(!0),dt=new Am(D),ye=new IC,ze=new RC(D,He,Ie,ye,Re,Me,dt),Lt=new jp(_),_t=new nm(_),B=new hd(D),oe=new Xp(D,B),C=new sm(D,B,dt,oe),H=new am(D,C,B,dt),te=new om(D,Re,ze),ie=new Jp(ye),W=new CC(_,Lt,_t,He,Re,oe,ie),J=new HC(_,ye),Q=new vC,Be=new SC(He),_e=new qp(_,Lt,_t,Ie,H,u,a),ve=new DC(_,H,Re),ke=new GC(D,dt,Re,Ie),le=new Yp(D,He,dt),Fe=new rm(D,He,dt),dt.programs=W.programs,_.capabilities=Re,_.extensions=He,_.properties=ye,_.renderLists=Q,_.shadowMap=ve,_.state=Ie,_.info=dt}R();let ne=new kl(_,D);this.xr=ne,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let y=He.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=He.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(y){y!==void 0&&(z=y,this.setSize(K,j,!1))},this.getSize=function(y){return y.set(K,j)},this.setSize=function(y,P,G=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=y,j=P,t.width=Math.floor(y*z),t.height=Math.floor(P*z),G===!0&&(t.style.width=y+"px",t.style.height=P+"px"),this.setViewport(0,0,y,P)},this.getDrawingBufferSize=function(y){return y.set(K*z,j*z).floor()},this.setDrawingBufferSize=function(y,P,G){K=y,j=P,z=G,t.width=Math.floor(y*G),t.height=Math.floor(P*G),this.setViewport(0,0,y,P)},this.getCurrentViewport=function(y){return y.copy(F)},this.getViewport=function(y){return y.copy(Ce)},this.setViewport=function(y,P,G,k){y.isVector4?Ce.set(y.x,y.y,y.z,y.w):Ce.set(y,P,G,k),Ie.viewport(F.copy(Ce).multiplyScalar(z).round())},this.getScissor=function(y){return y.copy(Oe)},this.setScissor=function(y,P,G,k){y.isVector4?Oe.set(y.x,y.y,y.z,y.w):Oe.set(y,P,G,k),Ie.scissor(U.copy(Oe).multiplyScalar(z).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(y){Ie.setScissorTest(et=y)},this.setOpaqueSort=function(y){re=y},this.setTransparentSort=function(y){he=y},this.getClearColor=function(y){return y.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(y=!0,P=!0,G=!0){let k=0;if(y){let N=!1;if(T!==null){let ee=T.texture.format;N=ee===uo||ee===go||ee===ho}if(N){let ee=T.texture.type,ae=ee===Pn||ee===Di||ee===Us||ee===Hs||ee===ao||ee===lo,pe=_e.getClearColor(),ge=_e.getClearAlpha(),Te=pe.r,Le=pe.g,Se=pe.b;ae?(p[0]=Te,p[1]=Le,p[2]=Se,p[3]=ge,D.clearBufferuiv(D.COLOR,0,p)):(m[0]=Te,m[1]=Le,m[2]=Se,m[3]=ge,D.clearBufferiv(D.COLOR,0,m))}else k|=D.COLOR_BUFFER_BIT}P&&(k|=D.DEPTH_BUFFER_BIT),G&&(k|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",$,!1),_e.dispose(),Q.dispose(),Be.dispose(),ye.dispose(),Lt.dispose(),_t.dispose(),H.dispose(),oe.dispose(),ke.dispose(),W.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Qn),ne.removeEventListener("sessionend",Bc),Ni.stop()};function se(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let y=dt.autoReset,P=ve.enabled,G=ve.autoUpdate,k=ve.needsUpdate,N=ve.type;R(),dt.autoReset=y,ve.enabled=P,ve.autoUpdate=G,ve.needsUpdate=k,ve.type=N}function $(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Y(y){let P=y.target;P.removeEventListener("dispose",Y),me(P)}function me(y){Ne(y),ye.remove(y)}function Ne(y){let P=ye.get(y).programs;P!==void 0&&(P.forEach(function(G){W.releaseProgram(G)}),y.isShaderMaterial&&W.releaseShaderCache(y))}this.renderBufferDirect=function(y,P,G,k,N,ee){P===null&&(P=we);let ae=N.isMesh&&N.matrixWorld.determinant()<0,pe=cu(y,P,G,k,N);Ie.setMaterial(k,ae);let ge=G.index,Te=1;if(k.wireframe===!0){if(ge=C.getWireframeAttribute(G),ge===void 0)return;Te=2}let Le=G.drawRange,Se=G.attributes.position,qe=Le.start*Te,nt=(Le.start+Le.count)*Te;ee!==null&&(qe=Math.max(qe,ee.start*Te),nt=Math.min(nt,(ee.start+ee.count)*Te)),ge!==null?(qe=Math.max(qe,0),nt=Math.min(nt,ge.count)):Se!=null&&(qe=Math.max(qe,0),nt=Math.min(nt,Se.count));let Ct=nt-qe;if(Ct<0||Ct===1/0)return;oe.setup(N,k,pe,G,ge);let at,rt=le;if(ge!==null&&(at=B.get(ge),rt=Fe,rt.setIndex(at)),N.isMesh)k.wireframe===!0?(Ie.setLineWidth(k.wireframeLinewidth*zt()),rt.setMode(D.LINES)):rt.setMode(D.TRIANGLES);else if(N.isLine){let be=k.linewidth;be===void 0&&(be=1),Ie.setLineWidth(be*zt()),N.isLineSegments?rt.setMode(D.LINES):N.isLineLoop?rt.setMode(D.LINE_LOOP):rt.setMode(D.LINE_STRIP)}else N.isPoints?rt.setMode(D.POINTS):N.isSprite&&rt.setMode(D.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))rt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let be=N._multiDrawStarts,ft=N._multiDrawCounts,Je=N._multiDrawCount,cn=ge?B.get(ge).bytesPerElement:1,As=ye.get(k).currentProgram.getUniforms();for(let hn=0;hn<Je;hn++)As.setValue(D,"_gl_DrawID",hn),rt.render(be[hn]/cn,ft[hn])}else if(N.isInstancedMesh)rt.renderInstances(qe,Ct,N.count);else if(G.isInstancedBufferGeometry){let be=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ft=Math.min(G.instanceCount,be);rt.renderInstances(qe,Ct,ft)}else rt.render(qe,Ct)};function At(y,P,G){y.transparent===!0&&y.side===sn&&y.forceSinglePass===!1?(y.side=jt,y.needsUpdate=!0,$r(y,P,G),y.side=Ai,y.needsUpdate=!0,$r(y,P,G),y.side=sn):$r(y,P,G)}this.compile=function(y,P,G=null){G===null&&(G=y),d=Be.get(G),d.init(P),x.push(d),G.traverseVisible(function(N){N.isLight&&N.layers.test(P.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),y!==G&&y.traverseVisible(function(N){N.isLight&&N.layers.test(P.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();let k=new Set;return y.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ee=N.material;if(ee)if(Array.isArray(ee))for(let ae=0;ae<ee.length;ae++){let pe=ee[ae];At(pe,G,N),k.add(pe)}else At(ee,G,N),k.add(ee)}),d=x.pop(),k},this.compileAsync=function(y,P,G=null){let k=this.compile(y,P,G);return new Promise(N=>{function ee(){if(k.forEach(function(ae){ye.get(ae).currentProgram.isReady()&&k.delete(ae)}),k.size===0){N(y);return}setTimeout(ee,10)}He.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let je=null;function jn(y){je&&je(y)}function Qn(){Ni.stop()}function Bc(){Ni.start()}let Ni=new yg;Ni.setAnimationLoop(jn),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(y){je=y,ne.setAnimationLoop(y),y===null?Ni.stop():Ni.start()},ne.addEventListener("sessionstart",Qn),ne.addEventListener("sessionend",Bc),this.render=function(y,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(P),P=ne.getCamera()),y.isScene===!0&&y.onBeforeRender(_,y,P,T),d=Be.get(y,x.length),d.init(P),x.push(d),Z.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),st.setFromProjectionMatrix(Z,Fn,P.reversedDepth),q=this.localClippingEnabled,Ye=ie.init(this.clippingPlanes,q),f=Q.get(y,M.length),f.init(),M.push(f),ne.enabled===!0&&ne.isPresenting===!0){let ee=_.xr.getDepthSensingMesh();ee!==null&&Ma(ee,P,-1/0,_.sortObjects)}Ma(y,P,0,_.sortObjects),f.finish(),_.sortObjects===!0&&f.sort(re,he),Xe=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Xe&&_e.addToRenderList(f,y),this.info.render.frame++,Ye===!0&&ie.beginShadows();let G=d.state.shadowsArray;ve.render(G,y,P),Ye===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=f.opaque,N=f.transmissive;if(d.setupLights(),P.isArrayCamera){let ee=P.cameras;if(N.length>0)for(let ae=0,pe=ee.length;ae<pe;ae++){let ge=ee[ae];Sc(k,N,y,ge)}Xe&&_e.render(y);for(let ae=0,pe=ee.length;ae<pe;ae++){let ge=ee[ae];wc(f,y,ge,ge.viewport)}}else N.length>0&&Sc(k,N,y,P),Xe&&_e.render(y),wc(f,y,P);T!==null&&w===0&&(ze.updateMultisampleRenderTarget(T),ze.updateRenderTargetMipmap(T)),y.isScene===!0&&y.onAfterRender(_,y,P),oe.resetDefaultState(),v=-1,I=null,x.pop(),x.length>0?(d=x[x.length-1],Ye===!0&&ie.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?f=M[M.length-1]:f=null};function Ma(y,P,G,k){if(y.visible===!1)return;if(y.layers.test(P.layers)){if(y.isGroup)G=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(P);else if(y.isLight)d.pushLight(y),y.castShadow&&d.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||st.intersectsSprite(y)){k&&Ee.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Z);let ae=H.update(y),pe=y.material;pe.visible&&f.push(y,ae,pe,G,Ee.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||st.intersectsObject(y))){let ae=H.update(y),pe=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ee.copy(y.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),Ee.copy(ae.boundingSphere.center)),Ee.applyMatrix4(y.matrixWorld).applyMatrix4(Z)),Array.isArray(pe)){let ge=ae.groups;for(let Te=0,Le=ge.length;Te<Le;Te++){let Se=ge[Te],qe=pe[Se.materialIndex];qe&&qe.visible&&f.push(y,ae,qe,G,Ee.z,Se)}}else pe.visible&&f.push(y,ae,pe,G,Ee.z,null)}}let ee=y.children;for(let ae=0,pe=ee.length;ae<pe;ae++)Ma(ee[ae],P,G,k)}function wc(y,P,G,k){let N=y.opaque,ee=y.transmissive,ae=y.transparent;d.setupLightsView(G),Ye===!0&&ie.setGlobalState(_.clippingPlanes,G),k&&Ie.viewport(F.copy(k)),N.length>0&&jr(N,P,G),ee.length>0&&jr(ee,P,G),ae.length>0&&jr(ae,P,G),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Sc(y,P,G,k){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[k.id]===void 0&&(d.state.transmissionRenderTarget[k.id]=new Wn(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?Ns:Pn,minFilter:Mn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));let ee=d.state.transmissionRenderTarget[k.id],ae=k.viewport||F;ee.setSize(ae.z*_.transmissionResolutionScale,ae.w*_.transmissionResolutionScale);let pe=_.getRenderTarget(),ge=_.getActiveCubeFace(),Te=_.getActiveMipmapLevel();_.setRenderTarget(ee),_.getClearColor(V),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),Xe&&_e.render(G);let Le=_.toneMapping;_.toneMapping=gi;let Se=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),d.setupLightsView(k),Ye===!0&&ie.setGlobalState(_.clippingPlanes,k),jr(y,G,k),ze.updateMultisampleRenderTarget(ee),ze.updateRenderTargetMipmap(ee),He.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let nt=0,Ct=P.length;nt<Ct;nt++){let at=P[nt],rt=at.object,be=at.geometry,ft=at.material,Je=at.group;if(ft.side===sn&&rt.layers.test(k.layers)){let cn=ft.side;ft.side=jt,ft.needsUpdate=!0,bc(rt,G,k,be,ft,Je),ft.side=cn,ft.needsUpdate=!0,qe=!0}}qe===!0&&(ze.updateMultisampleRenderTarget(ee),ze.updateRenderTargetMipmap(ee))}_.setRenderTarget(pe,ge,Te),_.setClearColor(V,X),Se!==void 0&&(k.viewport=Se),_.toneMapping=Le}function jr(y,P,G){let k=P.isScene===!0?P.overrideMaterial:null;for(let N=0,ee=y.length;N<ee;N++){let ae=y[N],pe=ae.object,ge=ae.geometry,Te=ae.group,Le=ae.material;Le.allowOverride===!0&&k!==null&&(Le=k),pe.layers.test(G.layers)&&bc(pe,P,G,ge,Le,Te)}}function bc(y,P,G,k,N,ee){y.onBeforeRender(_,P,G,k,N,ee),y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),N.onBeforeRender(_,P,G,k,y,ee),N.transparent===!0&&N.side===sn&&N.forceSinglePass===!1?(N.side=jt,N.needsUpdate=!0,_.renderBufferDirect(G,P,k,N,y,ee),N.side=Ai,N.needsUpdate=!0,_.renderBufferDirect(G,P,k,N,y,ee),N.side=sn):_.renderBufferDirect(G,P,k,N,y,ee),y.onAfterRender(_,P,G,k,N,ee)}function $r(y,P,G){P.isScene!==!0&&(P=we);let k=ye.get(y),N=d.state.lights,ee=d.state.shadowsArray,ae=N.state.version,pe=W.getParameters(y,N.state,ee,P,G),ge=W.getProgramCacheKey(pe),Te=k.programs;k.environment=y.isMeshStandardMaterial?P.environment:null,k.fog=P.fog,k.envMap=(y.isMeshStandardMaterial?_t:Lt).get(y.envMap||k.environment),k.envMapRotation=k.environment!==null&&y.envMap===null?P.environmentRotation:y.envMapRotation,Te===void 0&&(y.addEventListener("dispose",Y),Te=new Map,k.programs=Te);let Le=Te.get(ge);if(Le!==void 0){if(k.currentProgram===Le&&k.lightsStateVersion===ae)return Dc(y,pe),Le}else pe.uniforms=W.getUniforms(y),y.onBeforeCompile(pe,_),Le=W.acquireProgram(pe,ge),Te.set(ge,Le),k.uniforms=pe.uniforms;let Se=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Se.clippingPlanes=ie.uniform),Dc(y,pe),k.needsLights=gu(y),k.lightsStateVersion=ae,k.needsLights&&(Se.ambientLightColor.value=N.state.ambient,Se.lightProbe.value=N.state.probe,Se.directionalLights.value=N.state.directional,Se.directionalLightShadows.value=N.state.directionalShadow,Se.spotLights.value=N.state.spot,Se.spotLightShadows.value=N.state.spotShadow,Se.rectAreaLights.value=N.state.rectArea,Se.ltc_1.value=N.state.rectAreaLTC1,Se.ltc_2.value=N.state.rectAreaLTC2,Se.pointLights.value=N.state.point,Se.pointLightShadows.value=N.state.pointShadow,Se.hemisphereLights.value=N.state.hemi,Se.directionalShadowMap.value=N.state.directionalShadowMap,Se.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Se.spotShadowMap.value=N.state.spotShadowMap,Se.spotLightMatrix.value=N.state.spotLightMatrix,Se.spotLightMap.value=N.state.spotLightMap,Se.pointShadowMap.value=N.state.pointShadowMap,Se.pointShadowMatrix.value=N.state.pointShadowMatrix),k.currentProgram=Le,k.uniformsList=null,Le}function Ec(y){if(y.uniformsList===null){let P=y.currentProgram.getUniforms();y.uniformsList=Vs.seqWithValue(P.seq,y.uniforms)}return y.uniformsList}function Dc(y,P){let G=ye.get(y);G.outputColorSpace=P.outputColorSpace,G.batching=P.batching,G.batchingColor=P.batchingColor,G.instancing=P.instancing,G.instancingColor=P.instancingColor,G.instancingMorph=P.instancingMorph,G.skinning=P.skinning,G.morphTargets=P.morphTargets,G.morphNormals=P.morphNormals,G.morphColors=P.morphColors,G.morphTargetsCount=P.morphTargetsCount,G.numClippingPlanes=P.numClippingPlanes,G.numIntersection=P.numClipIntersection,G.vertexAlphas=P.vertexAlphas,G.vertexTangents=P.vertexTangents,G.toneMapping=P.toneMapping}function cu(y,P,G,k,N){P.isScene!==!0&&(P=we),ze.resetTextureUnits();let ee=P.fog,ae=k.isMeshStandardMaterial?P.environment:null,pe=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Wi,ge=(k.isMeshStandardMaterial?_t:Lt).get(k.envMap||ae),Te=k.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Le=!!G.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Se=!!G.morphAttributes.position,qe=!!G.morphAttributes.normal,nt=!!G.morphAttributes.color,Ct=gi;k.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ct=_.toneMapping);let at=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,rt=at!==void 0?at.length:0,be=ye.get(k),ft=d.state.lights;if(Ye===!0&&(q===!0||y!==I)){let Xt=y===I&&k.id===v;ie.setState(k,y,Xt)}let Je=!1;k.version===be.__version?(be.needsLights&&be.lightsStateVersion!==ft.state.version||be.outputColorSpace!==pe||N.isBatchedMesh&&be.batching===!1||!N.isBatchedMesh&&be.batching===!0||N.isBatchedMesh&&be.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&be.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&be.instancing===!1||!N.isInstancedMesh&&be.instancing===!0||N.isSkinnedMesh&&be.skinning===!1||!N.isSkinnedMesh&&be.skinning===!0||N.isInstancedMesh&&be.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&be.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&be.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&be.instancingMorph===!1&&N.morphTexture!==null||be.envMap!==ge||k.fog===!0&&be.fog!==ee||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==ie.numPlanes||be.numIntersection!==ie.numIntersection)||be.vertexAlphas!==Te||be.vertexTangents!==Le||be.morphTargets!==Se||be.morphNormals!==qe||be.morphColors!==nt||be.toneMapping!==Ct||be.morphTargetsCount!==rt)&&(Je=!0):(Je=!0,be.__version=k.version);let cn=be.currentProgram;Je===!0&&(cn=$r(k,P,N));let As=!1,hn=!1,tr=!1,pt=cn.getUniforms(),Cn=be.uniforms;if(Ie.useProgram(cn.program)&&(As=!0,hn=!0,tr=!0),k.id!==v&&(v=k.id,hn=!0),As||I!==y){Ie.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),pt.setValue(D,"projectionMatrix",y.projectionMatrix),pt.setValue(D,"viewMatrix",y.matrixWorldInverse);let nn=pt.map.cameraPosition;nn!==void 0&&nn.setValue(D,ue.setFromMatrixPosition(y.matrixWorld)),Re.logarithmicDepthBuffer&&pt.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&pt.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),I!==y&&(I=y,hn=!0,tr=!0)}if(N.isSkinnedMesh){pt.setOptional(D,N,"bindMatrix"),pt.setOptional(D,N,"bindMatrixInverse");let Xt=N.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),pt.setValue(D,"boneTexture",Xt.boneTexture,ze))}N.isBatchedMesh&&(pt.setOptional(D,N,"batchingTexture"),pt.setValue(D,"batchingTexture",N._matricesTexture,ze),pt.setOptional(D,N,"batchingIdTexture"),pt.setValue(D,"batchingIdTexture",N._indirectTexture,ze),pt.setOptional(D,N,"batchingColorTexture"),N._colorsTexture!==null&&pt.setValue(D,"batchingColorTexture",N._colorsTexture,ze));let In=G.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&te.update(N,G,cn),(hn||be.receiveShadow!==N.receiveShadow)&&(be.receiveShadow=N.receiveShadow,pt.setValue(D,"receiveShadow",N.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Cn.envMap.value=ge,Cn.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&P.environment!==null&&(Cn.envMapIntensity.value=P.environmentIntensity),hn&&(pt.setValue(D,"toneMappingExposure",_.toneMappingExposure),be.needsLights&&hu(Cn,tr),ee&&k.fog===!0&&J.refreshFogUniforms(Cn,ee),J.refreshMaterialUniforms(Cn,k,z,j,d.state.transmissionRenderTarget[y.id]),Vs.upload(D,Ec(be),Cn,ze)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Vs.upload(D,Ec(be),Cn,ze),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&pt.setValue(D,"center",N.center),pt.setValue(D,"modelViewMatrix",N.modelViewMatrix),pt.setValue(D,"normalMatrix",N.normalMatrix),pt.setValue(D,"modelMatrix",N.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let Xt=k.uniformsGroups;for(let nn=0,xa=Xt.length;nn<xa;nn++){let Hi=Xt[nn];ke.update(Hi,cn),ke.bind(Hi,cn)}}return cn}function hu(y,P){y.ambientLightColor.needsUpdate=P,y.lightProbe.needsUpdate=P,y.directionalLights.needsUpdate=P,y.directionalLightShadows.needsUpdate=P,y.pointLights.needsUpdate=P,y.pointLightShadows.needsUpdate=P,y.spotLights.needsUpdate=P,y.spotLightShadows.needsUpdate=P,y.rectAreaLights.needsUpdate=P,y.hemisphereLights.needsUpdate=P}function gu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(y,P,G){let k=ye.get(y);k.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),ye.get(y.texture).__webglTexture=P,ye.get(y.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:G,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,P){let G=ye.get(y);G.__webglFramebuffer=P,G.__useDefaultFramebuffer=P===void 0};let uu=D.createFramebuffer();this.setRenderTarget=function(y,P=0,G=0){T=y,b=P,w=G;let k=!0,N=null,ee=!1,ae=!1;if(y){let ge=ye.get(y);if(ge.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(D.FRAMEBUFFER,null),k=!1;else if(ge.__webglFramebuffer===void 0)ze.setupRenderTarget(y);else if(ge.__hasExternalTextures)ze.rebindTextures(y,ye.get(y.texture).__webglTexture,ye.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Se=y.depthTexture;if(ge.__boundDepthTexture!==Se){if(Se!==null&&ye.has(Se)&&(y.width!==Se.image.width||y.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(y)}}let Te=y.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ae=!0);let Le=ye.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Le[P])?N=Le[P][G]:N=Le[P],ee=!0):y.samples>0&&ze.useMultisampledRTT(y)===!1?N=ye.get(y).__webglMultisampledFramebuffer:Array.isArray(Le)?N=Le[G]:N=Le,F.copy(y.viewport),U.copy(y.scissor),O=y.scissorTest}else F.copy(Ce).multiplyScalar(z).floor(),U.copy(Oe).multiplyScalar(z).floor(),O=et;if(G!==0&&(N=uu),Ie.bindFramebuffer(D.FRAMEBUFFER,N)&&k&&Ie.drawBuffers(y,N),Ie.viewport(F),Ie.scissor(U),Ie.setScissorTest(O),ee){let ge=ye.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,ge.__webglTexture,G)}else if(ae){let ge=P;for(let Te=0;Te<y.textures.length;Te++){let Le=ye.get(y.textures[Te]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Te,Le.__webglTexture,G,ge)}}else if(y!==null&&G!==0){let ge=ye.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ge.__webglTexture,G)}v=-1},this.readRenderTargetPixels=function(y,P,G,k,N,ee,ae,pe=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=ye.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ae!==void 0&&(ge=ge[ae]),ge){Ie.bindFramebuffer(D.FRAMEBUFFER,ge);try{let Te=y.textures[pe],Le=Te.format,Se=Te.type;if(!Re.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(Se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=y.width-k&&G>=0&&G<=y.height-N&&(y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+pe),D.readPixels(P,G,k,N,Me.convert(Le),Me.convert(Se),ee))}finally{let Te=T!==null?ye.get(T).__webglFramebuffer:null;Ie.bindFramebuffer(D.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(y,P,G,k,N,ee,ae,pe=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=ye.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ae!==void 0&&(ge=ge[ae]),ge)if(P>=0&&P<=y.width-k&&G>=0&&G<=y.height-N){Ie.bindFramebuffer(D.FRAMEBUFFER,ge);let Te=y.textures[pe],Le=Te.format,Se=Te.type;if(!Re.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(Se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,qe),D.bufferData(D.PIXEL_PACK_BUFFER,ee.byteLength,D.STREAM_READ),y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+pe),D.readPixels(P,G,k,N,Me.convert(Le),Me.convert(Se),0);let nt=T!==null?ye.get(T).__webglFramebuffer:null;Ie.bindFramebuffer(D.FRAMEBUFFER,nt);let Ct=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await qh(D,Ct,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,qe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ee),D.deleteBuffer(qe),D.deleteSync(Ct),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,P=null,G=0){let k=Math.pow(2,-G),N=Math.floor(y.image.width*k),ee=Math.floor(y.image.height*k),ae=P!==null?P.x:0,pe=P!==null?P.y:0;ze.setTexture2D(y,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,ae,pe,N,ee),Ie.unbindTexture()};let du=D.createFramebuffer(),fu=D.createFramebuffer();this.copyTextureToTexture=function(y,P,G=null,k=null,N=0,ee=null){ee===null&&(N!==0?(Ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=N,N=0):ee=0);let ae,pe,ge,Te,Le,Se,qe,nt,Ct,at=y.isCompressedTexture?y.mipmaps[ee]:y.image;if(G!==null)ae=G.max.x-G.min.x,pe=G.max.y-G.min.y,ge=G.isBox3?G.max.z-G.min.z:1,Te=G.min.x,Le=G.min.y,Se=G.isBox3?G.min.z:0;else{let In=Math.pow(2,-N);ae=Math.floor(at.width*In),pe=Math.floor(at.height*In),y.isDataArrayTexture?ge=at.depth:y.isData3DTexture?ge=Math.floor(at.depth*In):ge=1,Te=0,Le=0,Se=0}k!==null?(qe=k.x,nt=k.y,Ct=k.z):(qe=0,nt=0,Ct=0);let rt=Me.convert(P.format),be=Me.convert(P.type),ft;P.isData3DTexture?(ze.setTexture3D(P,0),ft=D.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(ze.setTexture2DArray(P,0),ft=D.TEXTURE_2D_ARRAY):(ze.setTexture2D(P,0),ft=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);let Je=D.getParameter(D.UNPACK_ROW_LENGTH),cn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),As=D.getParameter(D.UNPACK_SKIP_PIXELS),hn=D.getParameter(D.UNPACK_SKIP_ROWS),tr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,at.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,at.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Te),D.pixelStorei(D.UNPACK_SKIP_ROWS,Le),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Se);let pt=y.isDataArrayTexture||y.isData3DTexture,Cn=P.isDataArrayTexture||P.isData3DTexture;if(y.isDepthTexture){let In=ye.get(y),Xt=ye.get(P),nn=ye.get(In.__renderTarget),xa=ye.get(Xt.__renderTarget);Ie.bindFramebuffer(D.READ_FRAMEBUFFER,nn.__webglFramebuffer),Ie.bindFramebuffer(D.DRAW_FRAMEBUFFER,xa.__webglFramebuffer);for(let Hi=0;Hi<ge;Hi++)pt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ye.get(y).__webglTexture,N,Se+Hi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ye.get(P).__webglTexture,ee,Ct+Hi)),D.blitFramebuffer(Te,Le,ae,pe,qe,nt,ae,pe,D.DEPTH_BUFFER_BIT,D.NEAREST);Ie.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(N!==0||y.isRenderTargetTexture||ye.has(y)){let In=ye.get(y),Xt=ye.get(P);Ie.bindFramebuffer(D.READ_FRAMEBUFFER,du),Ie.bindFramebuffer(D.DRAW_FRAMEBUFFER,fu);for(let nn=0;nn<ge;nn++)pt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,In.__webglTexture,N,Se+nn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,In.__webglTexture,N),Cn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xt.__webglTexture,ee,Ct+nn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Xt.__webglTexture,ee),N!==0?D.blitFramebuffer(Te,Le,ae,pe,qe,nt,ae,pe,D.COLOR_BUFFER_BIT,D.NEAREST):Cn?D.copyTexSubImage3D(ft,ee,qe,nt,Ct+nn,Te,Le,ae,pe):D.copyTexSubImage2D(ft,ee,qe,nt,Te,Le,ae,pe);Ie.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Cn?y.isDataTexture||y.isData3DTexture?D.texSubImage3D(ft,ee,qe,nt,Ct,ae,pe,ge,rt,be,at.data):P.isCompressedArrayTexture?D.compressedTexSubImage3D(ft,ee,qe,nt,Ct,ae,pe,ge,rt,at.data):D.texSubImage3D(ft,ee,qe,nt,Ct,ae,pe,ge,rt,be,at):y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ee,qe,nt,ae,pe,rt,be,at.data):y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ee,qe,nt,at.width,at.height,rt,at.data):D.texSubImage2D(D.TEXTURE_2D,ee,qe,nt,ae,pe,rt,be,at);D.pixelStorei(D.UNPACK_ROW_LENGTH,Je),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,cn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,As),D.pixelStorei(D.UNPACK_SKIP_ROWS,hn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,tr),ee===0&&P.generateMipmaps&&D.generateMipmap(ft),Ie.unbindTexture()},this.initRenderTarget=function(y){ye.get(y).__webglFramebuffer===void 0&&ze.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?ze.setTextureCube(y,0):y.isData3DTexture?ze.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?ze.setTexture2DArray(y,0):ze.setTexture2D(y,0),Ie.unbindTexture()},this.resetState=function(){b=0,w=0,T=null,Ie.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var Bg={type:"change"},Vl={type:"start"},Sg={type:"end"},Yo=new Mi,wg=new vn,OC=Math.cos(70*Or.DEG2RAD),Dt=new L,rn=2*Math.PI,it={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zl=1e-6,Zo=class extends Rr{constructor(e,t=null){super(e,t),this.state=it.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:bi.ROTATE,MIDDLE:bi.DOLLY,RIGHT:bi.PAN},this.touches={ONE:Ei.ROTATE,TWO:Ei.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new _n,this._lastTargetPosition=new L,this._quat=new _n().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ps,this._sphericalDelta=new Ps,this._scale=1,this._panOffset=new L,this._rotateStart=new De,this._rotateEnd=new De,this._rotateDelta=new De,this._panStart=new De,this._panEnd=new De,this._panDelta=new De,this._dollyStart=new De,this._dollyEnd=new De,this._dollyDelta=new De,this._dollyDirection=new L,this._mouse=new De,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=VC.bind(this),this._onPointerDown=zC.bind(this),this._onPointerUp=QC.bind(this),this._onContextMenu=JC.bind(this),this._onMouseWheel=qC.bind(this),this._onKeyDown=XC.bind(this),this._onTouchStart=YC.bind(this),this._onTouchMove=ZC.bind(this),this._onMouseDown=KC.bind(this),this._onMouseMove=WC.bind(this),this._interceptControlDown=jC.bind(this),this._interceptControlUp=$C.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Bg),this.update(),this.state=it.NONE}update(e=null){let t=this.object.position;Dt.copy(t).sub(this.target),Dt.applyQuaternion(this._quat),this._spherical.setFromVector3(Dt),this.autoRotate&&this.state===it.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=rn:i>Math.PI&&(i-=rn),s<-Math.PI?s+=rn:s>Math.PI&&(s-=rn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let A=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=A!=this._spherical.radius}if(Dt.setFromSpherical(this._spherical),Dt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Dt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let A=null;if(this.object.isPerspectiveCamera){let o=Dt.length();A=this._clampDistance(o*this._scale);let a=o-A;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),r=!!a}else if(this.object.isOrthographicCamera){let o=new L(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=a!==this.object.zoom;let l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),A=Dt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;A!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(A).add(this.object.position):(Yo.origin.copy(this.object.position),Yo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Yo.direction))<OC?this.object.lookAt(this.target):(wg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Yo.intersectPlane(wg,this.target))))}else if(this.object.isOrthographicCamera){let A=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),A!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>zl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zl||this._lastTargetPosition.distanceToSquared(this.target)>zl?(this.dispatchEvent(Bg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?rn/60*this.autoRotateSpeed*e:rn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Dt.setFromMatrixColumn(t,0),Dt.multiplyScalar(-e),this._panOffset.add(Dt)}_panUp(e,t){this.screenSpacePanning===!0?Dt.setFromMatrixColumn(t,1):(Dt.setFromMatrixColumn(t,0),Dt.crossVectors(this.object.up,Dt)),Dt.multiplyScalar(e),this._panOffset.add(Dt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Dt.copy(s).sub(this.target);let r=Dt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,A=i.width,o=i.height;this._mouse.x=s/A*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/t.clientHeight),this._rotateUp(rn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/t.clientHeight),this._rotateUp(rn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let A=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(A,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new De,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function zC(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function VC(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function QC(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Sg),this.state=it.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function KC(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case bi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=it.DOLLY;break;case bi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=it.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=it.ROTATE}break;case bi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=it.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=it.PAN}break;default:this.state=it.NONE}this.state!==it.NONE&&this.dispatchEvent(Vl)}function WC(n){switch(this.state){case it.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case it.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case it.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function qC(n){this.enabled===!1||this.enableZoom===!1||this.state!==it.NONE||(n.preventDefault(),this.dispatchEvent(Vl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Sg))}function XC(n){this.enabled!==!1&&this._handleKeyDown(n)}function YC(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ei.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=it.TOUCH_ROTATE;break;case Ei.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=it.TOUCH_PAN;break;default:this.state=it.NONE}break;case 2:switch(this.touches.TWO){case Ei.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=it.TOUCH_DOLLY_PAN;break;case Ei.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=it.TOUCH_DOLLY_ROTATE;break;default:this.state=it.NONE}break;default:this.state=it.NONE}this.state!==it.NONE&&this.dispatchEvent(Vl)}function ZC(n){switch(this._trackPointer(n),this.state){case it.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case it.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case it.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case it.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=it.NONE}}function JC(n){this.enabled!==!1&&n.preventDefault()}function jC(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $C(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var S=n=>document.getElementById(n),mt=n=>n.toLocaleString("en-US"),en=L;yt.DEFAULT_UP.set(0,0,1);var wt;try{wt=new qo({antialias:!0,alpha:!0,logarithmicDepthBuffer:!0})}catch(n){throw S("loading").innerHTML='\u6D4F\u89C8\u5668\u672A\u5F00\u542F WebGL 2\u3002<br><a href="\u6A21\u578B/LH.png">\u4E34\u6D77\u9547\u6E32\u67D3\u56FE</a>\u3000<a href="\u6A21\u578B/NX.png">\u5357\u5C0F\u543E\u6751\u6E32\u67D3\u56FE</a>',n}var Ht=S("stage"),mn=new Ir,Ke=new Kt(42,1,.6,135e3),Js=wt.domElement;Ht.append(Js);wt.setPixelRatio(Math.min(Math.max(window.devicePixelRatio,innerWidth<1800?1.35:1),1.75));wt.shadowMap.enabled=!0;wt.shadowMap.type=Lr;wt.shadowMap.autoUpdate=!1;wt.shadowMap.needsUpdate=!0;var xe=new Zo(Ke,Js);xe.minDistance=38;xe.maxDistance=95e3;xe.maxPolarAngle=1.35;xe.screenSpacePanning=!1;xe.zoomSpeed=1.3;xe.zoomToCursor=!0;var eI=new Er(16776954,12831958,1.33),on=new Tr(16774369,2.84);on.castShadow=!0;on.shadow.mapSize.set(2048,2048);on.shadow.normalBias=.13;on.shadow.bias=-16e-5;on.shadow.radius=2.2;mn.add(eI,on,on.target);mn.background=new Pe(14477291);mn.fog=new Cr(14477291,400,1600);var da=["#188873","#dfb04b","#ce6045"],Lg=["\u4F30\u503C\u63A5\u8FD1","\u8BC1\u636E\u6709\u9650","\u9AD8\u5EA6\u5F85\u67E5"],bg={LH:{name:"\u4E34\u6D77\u9547",reg:"\u6C5F\u82CF \xB7 \u76D0\u57CE\u5E02\u5C04\u9633\u53BF",dates:["2026-10-14","2026-11-30"],sample:"20250106",cx:120.232594,cy:33.991267,views:[["\u68C0\u7D22\u7A97"],["\u9547\u4E2D\u5FC3",0,0,444],["\u6CB3\u9053",65,-53,262],["\u6865\u5934\u8FD1\u666F",141,-64,91],["\u540C\u80DC\u793E\u533A"],["\u53CC\u6D0B\u6E2F\u793E\u533A"]]},NX:{name:"\u5357\u5C0F\u543E\u6751",reg:"\u6CB3\u5317 \xB7 \u664B\u5DDE\u5E02\u4E1C\u91CC\u5E84\u9547",dates:["2026-09-23","2026-11-22"],sample:"20250716",cx:115.079899,cy:37.944841,views:[["\u68C0\u7D22\u7A97"],["\u6751\u4E2D\u5FC3",0,0,415],["\u4E3B\u8857",10,0,239],["\u8857\u89D2\u8FD1\u666F",16,6,89],["\u6751\u5317",0,410,800],["\u6751\u5357",0,-400,780]]}},ce,St,Ue,Tt;var $t=!1,bn=0,de={},ln={},Ql=!1,pn=null,Pg=1,oc,Rt=!1;var Jn=new dn;var wn=!1,Ug=null,gt=0,fa=!1,ac={value:1};function tI(n,e){function t(i,s,r,A){let o=r*A,a=s*A,l=s/r,c=new Uint8Array(n,i,a),h=new Uint8Array(a);for(let u=0;u<o;u++){let p=u*l;for(let m=u;m<a;m+=o)h[m]=c[p++]}let g=A===4?new Uint32Array(h.buffer):h;for(let u=r;u<s;u++)g[u]+=g[u-r];c.set(h)}for(let i of e)t(i.start,i.n*3,3,4),t(i.start+i.n*12,i.f*3,1,4),i.faces!=null&&t(i.faces,i.f,1,4),i.colors!=null&&t(i.colors,i.n*3,3,1);return n}var nI={LH:"AACA4QAAgOEAAIDhAACA1wAAgNwAAIClWCiAqtgAgH24AIBa0ACAZKgAgF8IAIBzMACAeNAAgFrgAIBQYACAeLAAgLT4AICRsACAfTAAgFUAAIB4AACAeAAAgGkAAIBQAACAVQAAgFoAAIBVAACAVQAAgFAAAIBLAACASwAAgFBgAIBzkACAX1AAgGTYAICC6ACAWugAgEG4AIBV8ACAVfgAgEH4AIBL+ACAWtgAgF/4AIBQ+ACAZKgAgFr4AIBpgACAWgAAgG4AAIDNAACAzQAAgMgAAICbAACAUAAAgDcAAIBBAACAWgAAgEsAAIBzAACAX1gAgFq4AIBQqACARvgAgEv4AIBL+ACAS/gAgFX4AIBf+CiAX8CWgKAYAICRAACAXwAAgHMAAIBQAACAQQAAgEsAAIBpAACAZAAAgGkAAIBLAACASwAAgFUAAIBkAACAZAAAgIcAAICqAG6AfQAAJHNgAAQ8+AB8LcAKgCjYAIAy+ACAS/gAgEHwAIA8AACA5gAAgOYAAIDhAACA0gAAgNcAAICMSACAtOAAgHPoAIBzaACAblgAgG4AAICCCACAeLAAgGngAIBuWACAeGgAgLSIAICH2ACAh0AAgIwARoB4CGSAaSgAgFUAAIBuAACAbgAAgGQAAIBVAACASwAAgEsAAIBGAACAVQAAgFqQAIBk+ACAS4AAgHPgAICC+ACAWvgAgEHAAIBV6ACAVfAAgDzgAIA84ACAWqgAgF+wAIBGsACAX5AAgFW4AIBLUACAXwAAgHMAAIDNAACA0gAAgM0AAICWAACAUAAAgDcAAIBGAACAggAAgFAAAIB4AACAS2gAgFD4AIBQ+ACARvgAgEv4AIBf+ACAX/gAgHP4AIBf+ACAX7h4gKUQAICCAACAWgAAgGQAAIBQAACARgAAgFAAAIBVAACAVQAAgFoAAIBVAACASwAAgGQAAIBfAACAXwAAgH0AAIDNAGSAhwAAJFVgAARL+AB8PMAAgCjgAIBG+ACAS/gAgFX4AIA8AACA4QAAgOEAAIDcWACAr4gAgLlwAIC0MACApdgAgFXgAIBk+ACAbrgAgIIQAICWKACAbqAAgFrQAIBQkACAbqAAgH34AIA8sACAc4AAgIdwAIDIgACA18gAgK+AAICgYACAoFAAgG4AAIBaMACAcxgAgG4AAIBVAACAVQAAgFowAIBuoACAWoAAgH2gAIB4qACAc6gAgFWgAIBBsACAULAAgEu4AIBBuACAUOAAgGnwAIBB8ACAWqAAgFq4AIBuUACAXwAAgGkAAIDNAACAzQAegMgAAICMAACARgAAgEEAAIBBAACAXwAAgEsAAIB9AACARnBQgEv4AIBG+ACARvgAgEv4AIBf+ACAX/gAgGn4AIBa+ACAX5h4gK8AAICHAHiAjABkgIcARoBzADKAaXBGgHiAZIBpQAqAfSgAgHgoAIBfKACAWiAAgFoYAIBkGACAXygAgJE4AIDIIKqAqgAAJGRgAARB+AB8RsgAgFWAAIB4mACAjLAAgHO4AIB4AACA4QAAgOFIAIDcyACAfegAgH2oKICCOACAh9AAgGnQAIBz4ACAh6gAgHgICoCMUACAZPAAgFq4AIBVgACAaZgAgH3QAIAy8ACAacAAgG7QAICW4ACAlvAAgHP4AIB48ACAgtAAgF9AAIBa0ACAgogAgGkAAIBVAACAVQAAgFB4AICH0ACAeKAAgILoAIBz+ACAVfgAgFDAAIA8+ACARvgAgFD4AIBQ+ACAQfAAgHj4AIBu+ACAVZgAgEsYAIC5AACAoGAAgJZQAIDNAACAyABQgMMAAICCAACAUAAAgEYAAIA8AACAPAAegEYAAIBzAACAQXgAgEv4AIBG+ACARvgAgEv4AIBa+ACAX/gAgGmwAIBV4DyAWqCMgKAAAICMAACAbgAAgGkAAIBfOACAX8AAgGn4AIBVoACApcAAgKXQAIBayACAeMgAgKrAAIBkuACAbrAAgILYHoCCmAqAWgAAJEZQAARG8AB8RsAKgEsYAICWAACAhxAAgFoQAIBfAACA4QAAgOFQAIDc8CiAfcAogGTYRoBkSB6Ac6gAgKCoAIB4sACAaZAAgH0IAICWAACAaaAAgFrgAIBVeACAjBAAgIxAAIBpUACAX0gAgGloAIBzeACAZIgAgFqQAIBQmACAUJgAgFowAIBfqACAX3AAgFUAAIBVAACAUAAAgFWYAICq+ACAZIgAgH3gAICH4ACAVeAAgEuAAIBaqACAeNAAgEvIAIBayACAS7gAgGngAIBz4ACAVaAAgFUAAICbQACAyNAAgLTQAIC5YACA4QA8gJsAAIB4AACAWgAAgFoAAIBBAACAVQAAgDwAAICCAACARigAgFBYAIBLYACARmAAgFBoAIBacACAWngAgGQoAIBQWB6AVUCCgK8AAIB4AACAUAAAgFAAAIBQUACAUPAAgF/4AIBf4ACAZJgAgGmoAIBVqACAPLAAgFWwAIBQuACAS9gAgFXAAIBViAqASwAAJEtYAARL+AB8QbhGgEuwAIBpUACAcwAAgFAAAIBVAACA4QAAgOEQAIDcWAqAglAAgF9AAIB9SACAr+hGgMPwFICW8ACAfegKgHNgCoB4KACAfdAAgF/wAIBkUACAkTgAgKXYAICC6ACAjGgUgJv4AICC+ACAc+gAgG7IAIBf0ACAX5gAgHi4AIBzyACAZHAAgGmYAIBaeCiAUGgAgGSAAIB4kACAUFAAgGTQAIBu0ACAVdAAgEF4AIBuqACAc9AAgEHQAIBB6ACAPKgAgH3QAICH0ACAZJgAgF8AAICbWACApdAAgJb4AIBp4ACAfUAUgH0AAICCAACAbgAAgIIAAIBQAACAggAAgEsAAICHAACAUAAAgFAAAIBVAACAUAAAgFoAAIBfAACAXwAAgGkAAIBaAAqAVQCMgK8AAIBuAACAUAAAgFAAAIBLGACAULgAgFrgAIB4qACAXwgAgG5gAIBfoACAabgAgFXIAIBaeACAWlAAgF+oAIBQiAqAUAAAJEFQAARG+AB8RrhGgFX4AIBaeACAggAAgFAAAIBVAACA5gAAgOYAAIDcAACAmwAAgG4AAICREACAr3AAgM1YAICqaACAc6gAgGRAAIBzUACApfAAgHPwAIBkUACAoKgAgLTAAIBauACAc4gAgKWoAIBaqACAUKgAgG6wAIBQqACAWoAAgILQAIB94ACAWtgAgJH4AIBz+ACAS8gAgFDIAIBa+ACAUGgKgFDwAIBQ8ACARvgAgFD4AIBGwACAWvgAgEvAAIBQuACAX/AAgHj4AIBa+ACAaZgAgFUYAIB9EACAfUgAgHh4AIA8aACAPBAAgGkAAICRAACAbgAAgFAAAIBaAACAggAAgEsAAICHAACAUAAAgGQAAIBaAACAVQAAgFoAAIBVAACAVQAAgG4AAIBkAACAXwCCgKUAAIB9AACAUAAAgFoAAIBLAACAS2AAgF/4AICCkACAWgAAgGSAAICq0ACAoMAAgIeoAICWaACAh2gAgGT4AIBQqACASwgAJEZQAARG+AB8QcAogEaAAICHQACAjAAAgG4AAIBQAACAaQAAgG4AAIBpAACASwAAgBQAAIBpAACAaQAAgHOQAICC8ACAaWgAgG44AIBp0ACAabAAgJHgAICRSACAh6AKgKDQAIBB6ACAWqgAgFX4AIBfsACAc+gAgIz4AIBQ8ACAWvAAgGToAIBfmACAc+gAgFWoAIBVcACAh6gAgJagAIBLmACAUEgAgG54AIBViACARvgAgFCgAIBViACAQZgAgEvgAIBV4ACAQYgAgFCIAIBV+ACAPLAAgEG4AICluACAoLAAgKCoAIA8oACALSgAgIcAAICgAACAjAAAgJYAAICRAACAmwAAgEsAAICWAACAVQAAgFAAAIBLAACASwAAgFAAAIBVAACAVQAAgGkAAIBaAAqAWgCCgKoAAIBfAACAUAAAgFAAAIBQAACAUJAAgHPwAICCiACAXwAAgF+YAID68ACAr1AAgH0IAIDNGACAeHAAgGn4CoBaqAqAUAAAJEFQAARG8AB8S8AUgFXQAIBGgACAoAAAgIIAAIBQAACAWgAAgEEAAIBfAACALQAAgBQAAIBfAACAZAAAgF+IAIBz+ACAZOAAgHN4AICM2ACAabgAgJbgAICHQACAjEAAgJbgAIA82ACAUGAAgEuIAIBuaACAgrAAgKW4AIBQwACAS8gAgEvIAIBLkACARugAgEbgAIBQUACAffgAgJH4AIBB+ACAS2AAgF9AAIBVyACAVdAAgEtwAIBGAACAUAAAgJY4AICRqACAUPgAgEb4AIA3+ACAUNAAgDL4AIBa+ACAQfgAgEv4AIBV4ACAUDhGgJEAAIDIAACAyAAAgNIAAIDcAACArwAAgFAAAICWAACAWgAAgGkAAIBuAACAcwB4gHMAgoBzAHiAbgB4gH0AeIBpAFCAZAAygJYAAIBfAACAUAAAgFAAAIBQMACAVYgAgG6oAIBpeACAcwAAgG5AAIBQUACAUCgAgII4AIBkmACAPNAAgGTgAIBGoACARggAJDxIAARB8AB8S8hagEbgAIBBqACAlggAgIwAAIBQAABsWgAAbFoAAHB4AAB0lgAAfIIAAHx9AACAWgAAgEuAAIBV+ACAaZAAgJtQPIDDQACAczAAgJFAAIB4AACAoAAAgLlIAIBLQACAVQAAgFAAAIBkAACAZBAAgGQYAIBLGACAQSAAgEYoAIBBWACAVYAAgEGAAIA8MACAm7AAgIeYAIBGiACAPDgAgFUAAIBGKACAUCgAgEYIAIBBAACAQQAAgMgAAIDDeACAyJgAgFqYAIBLoACAQXgAgDxoAIBfcACAS3gAgDd4AIBQeACARhAygJYAAIC5AACA3AAAgNcAAIDcAACA3AAAgFUACoC5AACAuQAAgNIAAIDXAACA5gAAgOYAAIDrAACA6wAAgOYAAIDNAACArwBGgHMAAIBLAACARgAAgEYAAIBGYACAWvgAgIf4AICboACAmwgAgIygAIA84ACAQbgAgDzgAIA8qACAQfgegEv4FIBLqACAaQgAJFBQAARB8AB8ULCCgHPYAIBVuACAmyAAgJsAAIBaAHgEeAAABH0AAAR4aAoEeKAABIJAAARaAAAERgAABFBAAARacAAEVTAABJEAAASWAAAEZAAABHMAAARfAAAEkQAABJsAAARGAAAIeAAAEF8AABBzAAAUZAAAGFoAABxGAAAcPAAAJDwAACg8AAAoQQAALDwAADQ8AAA4myAAOIIYADw8AAA8PAAAQGkAAEhVAABIUAAATDcAAEw8AABQPAAAVL4AAFjXAABczQAAXF8AAGBLAABgPAAAaDcAAGxfAABsSwAAcDwAAHBQAAB0SwAeeJYAWny0AJaA5gCWgPAAloDrAHiA0gCCgFAAKIClAACAfQBQgM0AWoDhAG6A3ACMgOEAjIDmAHiA4QBugOEAboDNAFqAzQB4gJYAZIBfAGSAZACCgIwAgoCCUACAS6gAgJHAAIDNiACAoBh4gIeojIA86IKAPNAAgDfYMoA3eBSAPFgAgFVgAIBGSACAVQAAJEZYAAQ8+AB8S8BkgF/QAIBf4ACAqoAAgJYAAIBuiACAzaAAgLkgAIDDkAB8jPgAdHOoAHRpoABwUIgAbFVIAGigGABoeDAAYF8AAFxQAABYWgAAWIcAAFBzAABMjDAASGkwAEhBMABAUAAAPKCAADxfkAA4S3gANFA4ACxaMAAsbiAAKEZQACRGGAAcXwgKHHgAABiMAAAEUAAAFGlgABBkYAAIPCgACEYoAAQ8IAAEMkAABEYQAARBAAAEQQAABEsAAARGAAAEUAAABFAAAARGEAAEUCgABFoAAARaAAAEQQAABDwAAARGAAAEQQAABIcAAARfAAAEbgAABGQAAARaAIIEcwAABEsAAARVAAAEVQAABG4AAARuAAAEeAAABIwAAAR9AAAEhwAABIcAAARzAAAEbgAABGkAAAhpAAAIXwAAEGkAABBuCAAUVXAAFG5wABiWSAAYfQAAHFUYABx4QAAkabAAJF+gAChLGAAoQQAALEsAACw8AAA0NwAAJDdgAAQ3+AB8S8AAgDzQAIBfyACAZMAAgG4wAICbqACAyOAAgJFIAIBzqACAgvgKgHPwAIBf0ACAUPgAgF94AICHiACAadgAgFpYAIBVIACARkgAgHgQAIBzIBSAyLgAgHPYAIBk0ACAXzgAgILAAICg+ACAeNAAgH3YAIBa2ACAS4gAgGTwAIBVoACAfbAAgG6gAIB4MAAESzAAYEHQAIBa+ACAVcgAgEbIAIBayACAX+AAgEZoAIBkmACARqAAgEaYAIBfiACARoAAgFqAAIBQgACARsAAgEFgAIBaWACAPFAAgDw4AIBVAAB8WogedKWgAHRfeABwbnAAcFB4AGxQkABoZEAABEYYAGBVIABgUEAAXG4wAFxpMABYVWAAWIeYAFBaOABQbgAATFpYAExLcABIQTAASFAoAEBaKABAQRgAPF8gADxQMAA4WtgAOFX4ADRGiAA0VQgALFoIACxBGAAoNxAAKEYIACQ8CAAkRgAAHEYAABw3AAAYNwAAFDJgAAQyyAB0RrgAgFXIAIBQ0ACAPMAAgEtAAICH8ACAqtgAgH2YAICC+ACAlvgAgIKYAIBzuACAX9gAgHhgAICMgACAX9AAgEFgAIBVgACAUOgAgF9gAIBVSACAuegAgH3gAIBLwACAczAAgIeYAIB9yACAadgUgJHwAIBa8ACAWogAgGn4AIBf+ACAc8gAgFrgAIBLUAAEN8AAaEGgAIBGsACARvgAgEb4AIBL+ACAWtgAgEtgAIBVyACAUOgAgFDoAIBLwACAUNgAgDzwAIBLuACAVfgAgFr4CoBa+ACAbvAAgG6gAIBQSACAS7gKgKroAIBu+ACAlvgAgGTQAIBQ+AB8S2gABDeYAIBkwACAUNgAgHjIAIBp0ACAX9AAgHj4AIBVgACAVYAAgDyoAIBL+ACAMtAAgFXQAIBQ0ACAS7AAgGTIAIBkyACAWsAAgGS4CoBQsACARrAAgFWwAIBLuACALagAgEGwAIBGqACAPJAAgEZoAIBQSACAQQAAEDc4AAQy4AB8RuAAgEHwAIBQ8ACAX9gAgF9wAICvoACAWpgAgGSoAICW8ACAc/AAgG6QAICCwACAZMgAgFVoAIClcACAZPAAgFp4AIBacACAUNAAgEu4AIBLSACAkcAAgH3IAIBugACAVQAAgF8oAIBkQACAWkAogIJIMoB9UACAfTgAgHNoCoCM6ACAtMAAgGTwAIA8qAAEVfgAbEu4AIBk+ACAVZgAgDzwAIBB+ACAS7gAgFrgAIBV0ACAUFAAgIyQAICRcACAN4AAgFrgAIBQSACAWpAAgG6YAIB9oACAjKgAgG7YAIBfYACAWmBagKB4AICqcACAyNgAgGnYCoBf+AB0UMAABEvIAIBL8ACAaaAAgIyoAICCuACARqAAgFCoAIBzgACAZPgAgFDAAIBL2ACAWvAAgEb4CoBL+ACAS6gAgGngAIBfyACAacgAgFrQAIBk0ACAZNgAgGTYKIBV4B6AS+AAgEvwAIBQ8ACAWvgAgFr4AIBasACAQQgACDJQAARG+ACAN+AAgDz4AIA8+ACAVfgAgFpoAIC+AACAaQAAgJGgAICv+ACAWvgAgGSIAIB9iACAbqAAgHMwAICMsACAWsgAgFowAIBfgACAS8gAgEa4AIA8WAqAqvgAgHO4AICCMACAX1gAgF+IAIBagACAVVBGgJsAAICCAACAfQAAgF8QAIB4sACAyNAAgFD4AIBBoAAERvgAcEHQAIB4wACAeNAAgHj4AIBQ6ACAUFgAgFXwAIBf6ACAVVAAgGnwAIBzuACAQSgAgF9QAIBaAACAeAAAgIwAAIB4kACAgvgAgIL4AIBfuACAWhAygKAAAIDNAACAyGgAgH34AICM+ABsVbgABEb4AIBVoACAglAAgKAIAICCEACAXwgAgF8QAIBuaACAZKgAgEboAIBQgACAc1AAgFqIAIBfmACAZEAAgF+IAIBpQACAaSAAgIIoAIBpMACAfbAAgGTgAIBVQACAVUAAgFWYAIBfiACAc4gAgH3IAIB9yACAQSAABEFQAARG8ACAQeAAgEv4AIA8+ACAN/gAgEGAAIDIQACAWggAgGmIAICH4ACAX/gAgF94AICMqACAm9AAgHNAAICbMACAjEAAgFoYAIBziACAX9AAgEugAIBQIACAkXgegGS4MoBkuACAgpAAgIL4AIBV+ACAWogAgKogAIBzMACAbgAAgHMAAICgMACAjFBQgHNgAIBVuAAERuAAdF/4AIB4+ACAgtgKgJH4AIBa4ACAUGAAgFX4AIBL6ACAS0AAgEa4AIBB6ACAWlgAgEsAAIBLAACAVQAAgIwAAICvaACAqqAAgIKgAIBfiACAWlA8gM1wAIDcOACArzgAgKrYAICM+ABoWsgACEb4AIBf+ACAbtAAgJF4AIB4AACApSgAgIcYAIBaAACAWngAgEvQAIBfcACAggAAgHgAAIBfAACAaQAAgGQAAIBaAACAqggAgK8AAICRAACAc1AAgHhoAIBpCACAWgAAgG4AAIBaOACAWsgAgGToAIBa0ACAQSgABEZYAAQ30ACAQcgygDL4AIBL8ACAPNgKgEuoAICg4ACAaWAAgG4QAICHOACAaWgAgGQoCoCbqACAgvgAgGlYKIB9AACAVQAAgFVAAIBz4ACAafAAgEu4AIBfEACAqgAAgG5wFIBz+ACAZKgAgIKYAIBQqACAWmgAgKXAAIB4wACAgiAAgLkAAIDcAACApQAygGQAAIBVcAAEUHgAfEF4AIBp0ACApeAAgKD4AIBV2ACAVVAAgFDAAIBauACARigAgHhAAIBzSACApQgAgGQAAIBGAACAUAAAgHMAAIBVGACAX8AAgGn4AIBVuACAX6gKgMP4AICWcACAtIgAgLngAICC8ABgVcAAFEbIAIBL8ACAaeAAgHiAAIBpeACAh8AAgHi4AIBLcACAQYgAgDLgAICMkACAjAAAgIcAAIBVAACAVQAAgEsAAIBaMACAoLBagKWYFICHaEaAm3AKgMNwAIC5YACAqhgKgG4AAICWKACAm8AAgKD4AIBuwACANyAABDx4AARV+ACAQdAKgEb4AIBk+ACAS/gAgGmQAICR4ACAaYAAgH2QAICRyACAh5gAgH2wAICluACAoHgAgJEoCoCgAACAjAAKgH0YPICleACAjPgAgFXIAIBkMAqArwAAgGQwAICCcACAeNAAgIf4AIBL+ACAX4AAgJbYAIBu0ACAgjgAgKAAAICRAACApQAAgGQAAIBaGAAES8AAgEboAIBkuACAtLgAgKDIAIBauACAVWAAgFX4AIBa0ACASygAgG4AAIBpAACAh0AAgG6YAIBakACAZIAAgHiQAIBfcBSAboAAgGnAAIBaiACAX1gKgM1oFICqQACAtIgAgKXoAICC8ABcS3gAGEF4AIBpgACAfVAAgIIgAIBamACAZOgAgF/4AIBQeACAQRAAgDJoAIB9SACAhwAAgJEAAIBaAACAXwAAgEsAAIBaUACAoPAAgJH4AIA8mACAWvgAgILwAICR+ACAglgAgEsAAICCMACAkcgAgH3gAIBVuACAQRAABEZoAARGuACAUNgAgDz4AIBa+ACARvgAgFWIAICW+ACAbvgAgGm4AICH+ACAWvgAgEa4AICC0ACAZPgAgHNgFIDSAACA5gAAgGQAAIC0qACAbugAgIKoAIBuCACAuYAAgKWgAIBzMACAgtAAgGTwAIBu+ACAWoAygKVIAICCOACAZAAAgGRgAIBGiACAlmAAgEZoAHxQqAAERsgAgFWAAICMaACAZBgAgIIgAIBaIACAWiAAgIxgAIBzYACAbgAAgGkAAIBpAACAWlgAgGT4AIBa+ACAX8gAgGnwAIBf+ACAZKgKgIf4AIBf0ACAWjh4gNwAgoCMgACAqvgAgH34AIBa6ABYWsgAHGSoAIBQUACAggAAgIIAAIBfIACAbngAgGS4AICMUACAcwAAgDwAAIAyAACAUAAAgIcAAIBkAACAXwAAgJYAAICvcACAufhkgKD4AIA3eACARnAAgGmAAIBpkACAWjAAgDcAAIBfKACAabgAgHjYAIBpsACAQQgABDxwAAQ3+ACALfgAgEFwAIBB4ACAN/gAgDyYAICb8ACAePAAgIegAICMwACAS/gAgFXYAICHsACAaYAAgG44AIDcAACA6wAAgG4AAICvmACAX+AAgFCoAIBaCACAr6gAgIzYAIBpQACAbsAAgF/YAIBGsACARtAUgKrwAIBaUACAUDgAgGS4AIBQ+ACAbpgKgFDIAHRGuAAEWvAAgEbYAIBpOACAmwAAgKoAAIB4AACAggAAgJEAAICWAACAggAAgGkAAIBkOACAVVAAgGlgAIBkYACAbmAAgHOQAIBVqDKAabAAgIL4AIB44ACAeDh4gNcAeIB4eDyAoPgAgF/gAIBLuABQVcAAJFXwAIA3kACAgiAAgH0AAICHAACAkQAAgHgYAICWCACAc3gAgEF4AIA3KACASwAAgIcAAIBuAACAXwAAgM0AAIDDKACAjHAKgKXQAIA8sACAZBAAgJYYAICbEACAfQAAgFUAAIBGIACAVcAAgJv4AIBpsACAQQgABEZYAARL+ACAMrgAgDyoAIBGsACAN7gAgEZYAIClwACAkdAAgGSAAIB4kACAWrgAgGTIAICR+ACAfYAAgHhAAIDIaACA0ngAgH04AICqYACAX5gAgEuAAIBfOACAuWAAgG5YAIB4UACAZNAAgH3wAIBV4DKAX7gegIzIAIBzSACAX9AAgHjIAIBVeACAh8AAgFWgAHBQsAAEPPgAgFDIAIBpKACApQAAgIcAAIBaAACAXwAAgJsAAICHAACAbgAAgFAAAIBGoACAUPAAgEHIAIBQWACAUPA8gG7oUIB98ACAkdAAgIfAAIBuwACAbiBugNIAboBuSHiAeIAAgKB4AIB4QABMVcgAKEG4AIBL4ACAaUAAgHMAAIBpAACAggAAgIcAAIBaMACARtAAgDz4AIBVUACAPAAAgKAAAICvAACAZAAAgJEAAICCYACAffgAgJbIAIAysACAS7gAgF+4AIBLsACAUCgAgFoAAIBzSACAZIAAgIz4AIBuuACARhAABEZ4AAQ8+ACAUPgAgDf4AIA8+ACAUPgAgEFwAIDIwACAjJgAgJbgAICq+ACAX/gAgGnQAICl8ACAjPgAgGRwAICbuACAZPgAgGlwAICCiACAX/gAgFp4AIBakACAvvgAgH34AIBL8ACAZLgAgJHYAIBk2CiAX4BQgHMgAIBQOACAWrgAgGnAAIBVeACAffgKgFXIAGxLoAAEX+g8gFWIAIB9EACAbgAAgIcAAICgAACAggAAgIwAAIB4AACAeAAAgH0AAIB9eACAUKAAgF+gAIBVUACAacAAgHPIAICCyACAoGAAgILIAIBayACAWihkgLkAMoB9IDKAjJgAgJaYAIB9eABIS/AALFWoAIBVuACAoFgAgIwAAIBkAACAWgAAgF8AAIBVMACAQdgAgDzwAIBLUACASwAAgG4AAIBaAACAWgAAgF8AAIBfSACAc/AAgJv4AIA36ACAPOgAgDzgAIBB0ACAQTAAgFUAAIBziACAafgAgFr4AIBQuACAQRgABDyIAAQy+ACAN/gKgDf4AIA3+ACAUPgAgEZoAIDD8ACAbvgAgGngAICl+ACAVfAAgFqICoCvyACApfgAgEtYAICCmACAadAAgGlYAICHkACAUPgAgFqoCoBkeACApbgAgF+4AIBQwACAX8AAgKDoAIBQ+ACAULAKgHMwAIBaKACAVXgAgHNQAIBaUACAh8AAgFrIAGhVyAAERvgAgFCQAICHAACAbgAAgJYAAIB9AACAfQgAgIcAAIBfAACAZAAAgG4AAIBuAACAVQAAgFUAAIBVaACAVfgAgG7oAIC0uB6AuSgAgH1AAIBVQACAZAA8gMMAAIBzUACAgsAAgH3gAIBpuABAS+AANEvQAIBk+ACAh4AAgIIAAICMAACARgAAgFAAAIBLCACAPGgAgDdwAIA3GACAQQAAgH0AAIBaAACAXwAAgF8AAIBkWACAeKgAgJa4AIA8yACAMrgAgDdYAIA8OACANwAAgFoAAIBaYACAX5gAgEv4AIBGwACANxgABDyYAAg8+ACAKPgAgEa4AIBG+ACAPPgAgEFwAIC+qACAeLgAgG7QAICC8ACAQfgAgEt4AICWiACAgogAgGQ4AIB4iACAUMAAgGlQAICguACAkfgAgG6QCoB9kACAm/gAgGn4AIBakACAeNAAgJbgAIBG+ACAVdgAgKDQAIBQyACAVfgAgFrgAIBaQACAjNgAgFDIAGBQyAAES/gKgF9gAICHAACAkQAAgM0AAIC0aACAr6gAgL6gAIBkGACAZEAAgGSgAIBaoACAVSgAgG4AAICWUACAkagAgGnAAIClqEaApcgAgIfgAIBksACAhxAAgNwAAICCaACAgvgAgIL4CoB4yAA4UOAAOFD4AIBVyACAeDgAgHgAAICRAACAQQAAgF8AAIBkAACAUAAAgDcAAIA3AACAXwAAgG4AAIBfAACAWgAAgGQAAIBkcACAffg8gG7oAIAyqACALfAAgC2wAIAtCACALQAAgF8AAIBQgACAZJgAgGT4AIBuwAB8RiAABEaQABBB+ACAPNgogEbQAIBGyACAS8gAgGlYAIC+4ACAgvgAgHNgAICH+ACAX8gAgF/YAIB9+ACAc/gAgFp4AIBuyACAUPgAgF94AICbgACAoPAUgFqgMoB4mACAr/AAgHjYAIBk2ACAbrgAgHjIAIBV8ACAVdgAgIzgAIBQ2ACAWrgAgF+wAIBkQACAgugAgEu4AFxVuAAES+gAgFpYAIB4AACAkQAAgMMAAIDNeACAw/AAgLTIAIBfIACAWlAAgGn4AIBp4ACAVVAAgGlAAIB4aACAfcgAgH3IAIDNsGSApcAAgIKwAIBkkACAfQgAgNwAAICgKACAfWgAgJvwFICCqAA0S/gAQFX4AIBQiACAeAgAgFAAAIBkAACAWgAAgGkAAIB4MACAeIAAgEGAAIBQUACAcwAAgF8AAIBaCACAXwgAgG4AAIBuIACAglgAgIxIAIBQKACAPHAAgDdgAIA3WACAQZgAgH2AAIBzuACAbvgAgHPwAIBpqAB0UAgABDeYABQ8+ACAPPgAgFD4AIA80ACAUDAAgHgAAIDNiACAlpAAgHMwAIB4cACAc1gAgG6wAICR+ACAVcgAgHhgAIBpqACAVdAAgGRYAICRkACAbvgAgFqgKIBkMACApZgAgGnQAIBVUACAZNgAgIzYAIBa4ACAVfgKgHP4AIBQ6ACAUPAAgGSQAIB4UACAffAAgGSoAFhL0AAIUNAAgFBAAICWAACAmxAAgHNgAIBaUACAWlAAgJtIAIB9AACAbkAAgGSoAIBaeACAX/AAgFWoAIBVaACAVdAAgJvQAICHuB6AgvgAgGngAIB4UACAmwAAgMgAAIC+KACAlnAAgJvYAIBuwAAsRvgASEvwAIBzSACArwAAgJEAAIBVAACAhwAAgIcAAIBVWACAWvgAgFD4AIB9iACAggAAgF8IAIBVmACAZKAAgHiIAIBpeACAgogAgLl4AICgUB6AqnAAgH1gAIB4eACAePgAgFD4AIBpuACAN9AAgJHYAIBakABwPAAABDyoABha8ACAKPgKgEvQAICMwEaAX7gUgFBYAIDI2ACAkfAAgFBQAIB4eACAWnAAgFXgAIB46ACAWvAAgFBYAIB9aACAVSgAgG4AAICRcACAX/gAgF+QCoBVKACAh6AAgG6oAIBkWACAgpgAgIyYAIBfqACAc8gAgG7gAIBByACAUOAAgFXAAIBfSACAkegAgHigAFBQ0AAQQfgAgFC4AICqoACAm2gAgHj4AICC6ACAeEAAgMgAAIB9OACAX4AAgGloAIBfcACAafgAgEugAIBaUACAZCgAgJYwAICMaB6AoPgAgHOYAIBpAACAXwAAgM0AAIC5aACAr/gAgIfIFIBauAAoRvgATGngAIBfQACAhwAAgIwAAIBkAACAkQAAgJEAAIBVKACAX3gAgGmAAIBfUACAWgAAgFAgAIBQwACAfcAAgFrAAIBVqACAX/gAgGT4AIBVmACAoPgAgKr4AIBVsACAVdgAgEbQAIBfmCiAbqgAgEv4AIBBkABoSwgABDyoABxu4ACAPPgAgFqgHoCH+ACAVfgAgEZgAIClYACAaWgAgFqgAIB9+ACAZMAAgFqwAICH+ACAZLgAgFqwFICb8ACAeGgAgIc4AICMYACAeHAAgFVIAIBLQCiAvuAAgHjQAICCgACAqvgAgHPoAIBV0ACAWvgAgFr4AIBLyACAUPgAgFDIAIBauACAm9gAgF+QAExV0AAUWvAAgEv4AICR+ACAc/gAgHiYAIBzoACAeDAAgNIAAICbcACAgvgAgH3YAIBkyACAeOAAgFD4AIBpiACAbigAgH1AAICbWACAh6gAgGl4AIBaAACAZAAAgKoAAICMWFCAkcgAgFroAIBBuAAkQfgAUF/IAIBVcACAXwgAgH0AAIB9AACAoCAAgJEAAIBVAACAZAAAgFoAAIBVAFCAWgAAgFoAAIBfOACAaUgAgFA4AIBQOACAS2gAgFV4AIBfYDyAlqBGgKqwUIBzkACAc/gAgHPIAIBuyACAkegAgEbwAIBBiABgQTAABDzIACh4yACAX5gAgGSIAICH+ACAS/gegFBgAICvkACAXxAAgG5wAIB4wACAWogAgFpgAICMwACAc6AAgIJQAICRmACAllAAgIKAAIC0+ACAc5AAgEFIAIBkSACAvlgAgH1QAICRUACAm8gAgJHQAIBpuACAZLgAgEHAAIBLsACAQZgKgDeIAIBViACAqvAAgGSIAEha0AAYRuAAgF+gAIBzoACAfaAAgHiQAIBukACAkZAAgIKAAICMeACAfYAAgGToAIBusBSAaXhagH1gKIBzgBSAh9AAgJu4AIBpuAqAh7hugIKQAIBfWACAaWBugMOAboC+WGSAw1AAgH3wAIBpsAAcRvgAWFX4AIBV8ACAaYAAgGlwAIBpeDyAfcAAgIeAAIC0aACApYgAgF9YCoBQEEaAS0gAgFpoAIBuUACAc3gAgIKgAIB9kEaAbogAgFpwAIBQSFqAX5gAgG6YAIBaaACAX1gAgJZIAICbUACAlqgAgHP4AIBLeABYRjgABEbgACxp+B6AS6gAgIJYAICRqACAX6AAgF8wAIC+yACASygAgGQAAICHIACAaQAAgGQ4AICW2ACAgogAgH1wAICH8ACAgnAAgKCQAIDD+ACAh/gAgEaAAIBzsACAm/gAgGn4AIBz8ACAfeAAgHjYAIBVyACAVfAAgFX4AIBL+ACAQfgAgFr4AIBa2ACApcgogFpAAEBL4AAcVfgAgFrYAIBp2ACAePAAgIL4AIBp2ACAZPAAgGnQAIBuyACAafgAgGToAIB9uACAZOgAgG7wAIBzuACAqvgAgJG4AIBVmACAZPgAgG7YAIBkiAqAWqgUgJb4AICH8DyAjPAAgIzwAIBzqAAYS/gAXGSoAIBVqACAZPgAgG6oAIBa2ACAc/gAgFX4AIB9uACAh/gAgGmQAIBLiG6AUPAAgF/4CoBkoACAafgKgH34AICMyACAbvgAgFD4AIBfmACAafgAgIL4AIBfkACAX+gAgKDYAICMmACApbgAgGnwAIBQcABMS0AABEbgADha6ACAS4AAgH1wAIBk+ACAVeAKgFA4AIDDgACAeBAAgJYgAICMeACAkXAAgIwQAICbQACAjCgAgIdIAICWkACAr1AAgJaQAICloACApcAAgH14AICHoACAjIgAgGmIAIBpiACAVUAAgFBAAIBLOACAVVAAgGloAIBfoACAWqgAgFqwAIBG4ACAUJAAgEtIADxB0AAkVdAAgFV4AIBpYACAffAAgIKoAICgcACAm1AAgG6YAIBfYACAZGgAgG5gAIB4UACAX2AAgG5oAIBfgACAeLgAgFXAAIBk0ACAVfAAgFVgAIBaSACAVegAgG7AAIBQyACAUNgAgFrgAIBpoAAURtAAYFXYAIB4oACAS3gAgFCoAIBa2ACAc2gAgHhwAIBkWACAaXAAgL5IAIBasGSAUPAAgFWAAIBfoACAaagAgFqQAIBVeACAWpAAgFqIAIBVYACAaYAAgGSAAIBfqACAacgAgF+wAIBagACASzgAgH1QAIBQIABIWkAABDfgADxa+ACARpgAgFpwAIBGuACAQXgAgF8IAIC+AACAWgAAgGloAIB48ACAX9gAgFAwAICCAACAVQAAgHOIAIBk+ACAbpAAgG7wAIB42ACAkfgAgHOAAIBz+ACAeNgAgHP4AIBu8ACAeNgAgIzYAIBp4ACAadgAgGTQAIB4uACAgvgKgIf4AIBLqACAUPgAgFCIADhG+AAoRvgAgFVwAIDXWACAqnAAgF+AAICCcACAcwAAgHgAAIBucACAfdgAgJbIAICggACAjMAAgIzIFICWMACAr7AKgJagCoCRmACAkdAAgJFwAICCeACAc/AAgJbIAIBfyACAaZAegFpQAIBfmAAMRvgAaGSQAIBukAqAjBA8gJsgAICbMACAoAAAgJYAAICRAACAkQAAgKoAAICCQACAh2AAgLkQKIC0MB6Ar7AAgJuwAIBQuACAUKgAgF+4AIBfiAqAh5gAgJaQAIClUAqAjGgAgGQ4AIBkIBSAZIAegH2IUIBuOAo8UEgABEvYAEhQwACAUMgAgH14AIBQ8ACAS7gAgFowAIDDAACAVQAAgF+AAICR8ACAZNAAgEYoAIBfAACASwAAgHNQAIBpoACAZHAAgHOoAIBu0ACAc8gAgHN4FIBzoACAafgAgGTwAIBfsACAX6gAgF/IAIBk0ACAaeAAgFrgAIBfwACAc5AAgIf4AIBL4ACAWvgAgFWAADBL+AAsVeAAgF/gAIDIuACAm/gAgGn4AIBzuACAaXgAgG54AIBpeACAbsgAgF/YAIBa8ACAbsAAgH3IAICMqACAjNgAgGTIAIBk8ACAWvAAgFXIAIBzcACAeMAAgH2oAIBawACAaZAAgEvwAIBfqAAES/gAbGTAAIBuwACAeCAAgHMAAIB4AACAaQAAgGQAAIBpAACAZAAAgJEAAICCMACAjIgAgOtYAIDrOB6A69gAgK/4AIBa2ACAPPgKgFD4FIBkwBSAh/gAgH34AICCgACAh/gAgG7gAIBViACAacAAgIf4AIB9WAA4X1gABEv4AExQ4ACAVaAAgHiACoB94ACAWvAAgFVIAIC+AACAmwAAgKB4AICMyACAaagAgG4oAIB4AACAUAAAgGQAAIClAACAkQAAgIJgAICb+ACAgvAAgFCYAIBz6ACAc6gKgG6gAIBkmACAX4gAgH14AIBVOACAWjgAgFBAAIBpkACAkfgAgIK4AIBpcACAjJgAgEFoAChLyAo0RtgAgFDYAIBfoACAadgAgG7IAIB9WB6AeNA8gIz4AIBQ4ACAafgAgJH4AICRyACAZHgAgF/YAIBpmACAgtgAgH3AAICC4ACAafgAgFXIAIBzmACAgvgAgG74AIBf2ACAePAAgF+oHoBkqAAEQfgAdFpwAIBfMB6AkQBagG4AKIBfAACAaQAAgGkAAIBuAACAbgAAgFUAAIBzWAqAafgAgG6IAIB4AACAuUAAgIxwAIB9cACAgtAAgG6AAIBfeACAjIgAgH2YAICWWACAc5gAgGmoAICC+B6AjNh4gFrgAIBfOAAsX2AABEb4AFRa6ACAS8AAgF8oMoCbQACAh1AygJEAAIC+AACAaQAAgG44AICCiACAWngAgGQIAIBuAACAUAAAgGkAAIBzAACAcwAAgII4AICv0ACAgvgKgFqoFIBp+ACAc+AAgJHgAIBV6ACAWsAAgGT4AIBkgACAVQAAgGQAAIBkWACAfYgAgG7wAIBpiACAfcAAgFBwACRQ6AA4QdAAgFXQAIBfuACAbvgAgGTIAIBucACAZGgKgIeAAIBQgCiAaagAgIfAAICHeACAZMgAgG6wAIBpkACAc8gAgGnoAICCyACAWsgAgFWwAIBkmACAbvAAgHPwAIBLuACAUJAAgHOIAIBpqAAES/gAfFVwAIBaKDyAjAAogHgAAIBfAACAggAAgIIAAIB4AACAaQAAgFUAAIBVEACAZFgAgF8wAIBaAACAggAAgHMAAIB9AACAhzgAgGQYAIBfAACAuXgAgMioAIDDeACAlgAAgHiIAICb+ACAh/AAgEvAAIAtIAAkQWAABGT4AFxp2ACAS9gAgHOgCoC5AACAwwAAgKoAAICgSACAXwAAgGlgAICg+ACAeMgAgHMgAIBkQACAWigAgG4AAIBzAACAggAAgKA4AICH4ACAZPgAgFqoAICC+ACAbvgAgF/wAIBk6ACAVagAgGSAAIBuMACAVQAAgH0AAIBpYACAgvgAgGT4AIBL2ACAbvgAgFB4ABxG+ABAS8gAgEvgAIBpuACAbugAgHPwAIBfeACAfdAAgHP4AIBk0ACAX/gAgGn4AIBQmACAbvgAgF/YAIBk0ACAc+gAgGlgAIBzUACAbuAAgILIAIB9iACAoMAAgFrAAIBQoACAVXgAgHP4AIBLsAAEQcgAgG7YHoBfoB6AmwAAgH0AAIBfAACAmwAAgLkAAIDNAACAyAAAgF8AAIBQAACAXwAAgFAAAIBQAACAaQAAgJEAAICCAACAbgAAgFoAAIBVAACAeJgAgFrwAIA8kACASwAAgFB4AIBLsACARuAAgEbwAIA8UAAcN2AABFD4AGRV8ACAUNAAgF+YAICqAACA0gAAgKUAAICvqACAbggAgGlgAIBuwACAaagAgF9IAIBu4ACAWsAAgHggAIBLAACASwAAgGlQAICW8ACAafAAgF+oAIB48ACAbvAAgIz4AIBf+ACAS6gogF8AAIBpAACAXwAAgG4AAIBuWACAh7gAgFqoAIBL8ACAafgAgFp4ABhL+ABIS8gKgEbgAIBfwACAc7gAgH1gAIClcBSA1/gAgKqgAICMiACAjJAAgHP4AIBkmACAkYAAgK9gHoCvuACAc8gAgFBYAIClUACAfdAAgG7QAIBuqACAqsAAgHOoAIBk8ACAWqgAgFr4CoBVyAAES/gAgH3gAIBVqACAbggAgIIAAIBzAACA1wAAgOYAAIDNAACAqgAAgF8AAIBfAACAbgAAgFAAAIBQAACAggAAgL4AAICqGACAeJAAgFqAAIBVUACAbpAAgFWgAIBVeACAbmAAgG5gAIBkUACAh9AAgGTgAIBkOAAUX2gABDzwAGxV0ACAQXAAgG4YAIC5AACAzQAAgKoAAICvaACAXwgAgHNgAIBu8ACAWsAAgFBoAIBf+ACAVaAAgIIYAIBLeACARnAAgG5AAICMyACAX5gAgFWoCoBu8ACAZPgKgG74FIBp8AqAS2AygGR4AIBumACAVVgAgFWIAIBfsACAjLgAgGTIAIBB2ACAS/AAgEtwABRQ+BRMUMgAgDfwAIB4uACAc/gAgHioAIC5mFCA0sgAgKroAICbuACAgoAAgK/QAICWeAqAoPgAgJaYMoCq2ACApZgAgIdAAIC+KACAkTAAgHNIAIB4uACAoKgAgGnAAIBQ8ACAUKgAgF/4AIBQmAAERsAAgGSIAIBpeDyAlohugIKIgoBkOACA1wAAgOYAAIDcAACArwAAgGQAAIBkAACAeAAAgFUAAIBQAACAfQAAgMgAAIC5KACAc9AAgFq4AIBpmACAbvgAgF/4AIBaqACAZPgAgG74AIBkuACAePgAgHPIAIBaIAAIaWgABFX4AHRQ+B6ARtAAgG5QAIC0AACAzQAAgJYAAICquACAWqAAgG5YAIBp4ACAZMAAgHNoAIBkuACAVZAAgHhAAIBQ4ACAWtAAgH1wAICR+ACAZOAAgGTACoCl4ACAaYgAgHOQAIBBmACARkgAgFqIAICRyACAjHAAgIKYAICH6ACAX/gAgEv4KIBB8ACAS/gAgEGAABBB+ABQUPgAgFDQAIBpoACAfcgAgG7YAICgyACAc5gegHhQAIB9QACAkYAAgKDgAIBzeACAqmAAgNd4AIDD+ACAr9gAgHPgAICCyAqAfYgAgIzwAIB9wACAm/gAgHP4AIBV+ACAULgAgGT4AIBfuAAEQeAAgGmYAICqqACAr/gAgIL4AICWYAqA1wAAgOYAAIDhAACAuQAAgGQAAIBpAACAeAAAgFAAAIBVAACAhwAAgJYAAICMAACAaWAAgFVQAIBfSACAaXAAgFW4AIBayACAZIAAgG6IAIBpiACAc6gAgEGwAIA3GAAEQXgABEv4AHxQoACAX9gAgH04AICvAACA9QAAgOYAAICqwACAUKgAgF9QAIBfwACAc6gAgHhwAIB4+ACAZKgAgHNQAIBk0ACAVbgAgIIoAICRYACAeIAAgFrAAICRyACAX/gAgG74AIBLiACAUAAAgFAgAIBpyACAX9gAgGToAIBp6ACAQXAAgFBwAIBVcACAVdAAgEF4AAg86ABYN/AAgEvAAIBfwACAabgAgGSIAICMgDKAltgAgGRgAIBfoACAeNgAgGRoAIBaOACAqlAAgOE4AIDheACAm+AAgGnoAIB48B6Ac5gAgIfQAIB4yAqAoPgAgFr4AIBfmACAZPgAgGT4AIBByAAEN9AUgF/4AIBuoACAlsgAgIy4AIDXKACA0gAAgNIAAICqAACAmwAAgGQAAIBpAACAfQAAgFUAAIBVAACAggAAgF8AAIBfAACAZAAAgFUAAIBagACAeMAAgF+4AIB4yACAkdAAgLSQAICC+DyAqvgAgGSoAIBGCAAEZJAABEv4AIBfyBSAX5AAgIwAAICbAACA+gAAgOYAAICqoACAaYAAgGngAIClyACAm4AAgJGoAIBk+ACAbrgAgIxIAIBfyACAVagAgH2gAIBz0ACAX+AAgFrACoCH0ACAWugAgF+YAIBQsACAS5AAgFCIAIC5eACAtLgAgKrwAIB9+ACAZMgAgJv4AICM2ACAgpgAgFBwAAQ82ABcS7AUgEvoAIBpyACAWtgAgF/4AIBuoBSAePgAgGT4AIB9sACAc/AAgGl4AICC4ACAZPAAgIeQAICWIACAjEAegIJAAICCSACAeKgAgIL4AIBzoAqAkbAAgEGwAIBaiACAc7AAgKrgAHxk4AAERtAKgGnQAICguACAr/AAgH3IAICgMACAuTAAgLQwAIBfAACAbgAAgGkAAIBpAACAhwAAgF8AAIBkAACAhwAAgFUAAIBVAACAaQAAgF8AAIB4oACAffAAgFXgAIBkyACAgtgAgG74AICCmBSAqvgAgEuQAIBBAAAEUKgABHP4AIBV+ACAVZgAgFUAAICCAACA6wAAgOEAAICl2ACAUKgAgFrwAIBz2ACAkZgAgKr4AIBu+ACAWqgAgIJgAIBp+ACAc8gAgIegAICH4ACARtAAgGnQFIC5wACAVeAAgF+AAIB4qACAjOAAgILoAIBViACAgqAAgJawAICRuACAm7gAgLTgAICl8ACAloAAgEZ4AARByABgVbgegEbAAIAygACAX4AAgHN4AICCuACAh/gAgFDoAIBa2ACAjPgAgHPgAIBk0ACAoLAAgJtwAIC0yB6AkYAAgJEAAIDcAACAjDgAgH1YMoBpyACAm+AAgF/gAIBVkACAX7gAgFr4AHRLuAAEN8AAgFrQAIBVyACAc/gAgGSQAICv0ACAZNgAgF+4AIBVQACAX0AAgFVAAIB9QACAh4AAgG6AAIBpSACAh1gAgFVAAIBVGACAmwAAgJsAAICqMACAfVAAgGRYAIBpMACAgkgAgFWIAIBV+CiAacBQgEtoAIBBAAAEUIgABF/4AIBQyDKAZIAAgF8AAIB9AACA1wAAgNcAAICl2ACAS8gAgF/oAIBu4ACAjIAAgIeoAIBkkACAaXgAgH1AAIB9kACAfYgAgKBQAIDI2ACAc6gAgGSYAICb+ACAUFgAgG5oAICbuACAqvgAgG74AIBkoACAkegAgFXwAIBu0ACAeNAAgFW4AIBp0ACAgpgAgEaIAARB+ABoVdAAgEH4AIBBiACAeOgAgJv4KICCwDyAoJgAgFXIAIBfcACAfeAAgG7wAIBaUACA3PAAgIegAIB9+ACAjJAAgFA4AIBLOACAaTAAgFA4RoBV4AqAafgAgFX4AIBG+ACAVagAgFrwAHBLcAAEQYA8gEuQAIBkkACAaagogHh4AIC54ACAZNgAgFW4AIBQ4ACAZKgAgG7gAICgoACApfgAgHP4AIBpqACAffgAgFrgAIBVgDKAlnAAgLRgCoDNEACAkQAAgIIAAICHCACAhzAAgEtwAIBQqACAUPgAgFCYAIBBAAAEWpAABGn4AIBa0ACAZIgAgGkAAICgAACAzQAAgNcAAICb6ACAc5AAgHOIAIB4kACAUHAAgJb4AIBf+ACAVZAAgFrgFIBa8ACAbqAAgIx4AICH+ACAeMgAgFrgAIB9sACAUKgAgGT4AIBkqACAoPgAgKD4AICC6ACAc/gAgGn4AIB98ACAgvAAgFrgAIBa+ACAaXgAgEaIAARG+ABsVfAAgFrwAIBLuACAbqgAgIfwAIBpyACAX7gAgGQwAIBQuACAX/AAgFqgAIBV8ACAkegAgIdwMoCb8EaAWvAAgDe4AIBG2ACAS9AAgDxYPIBG6ACAUOgAgGTgAIBf+ACAS6gogFWAAGxL+B4IQcgUgFUoAICCcACAc7AAgJFgCoCluACAbqgAgH3APIBp6ACAVcgAgG64AIBkoACAZPgAgFroCoBfcACAh8AAgGT4AIBkeACAlvAAgIfoCoCHmACAm4gAgHggAIBkoACAZNgAgF/YAICHqEaAm+gAgEaIAHxGAAAERpgABF/4AIBBuACAh3gAgIIAAICbEACAvgAAgM0AAICvuACApXAUgIf4AIBz+ACAUJAAgKWIAIBz8ACAX5gAgF/QAIBawACAX8AAgJHQAICWyACAacAAgFrgAICRsACAS2AAgFCIAIBzgACAr/gAgJb4AIBk6ACAX8gAgIf4AIB98ACAePgAgFD4AIBG+ACAafAAgEGIAARVyABwVbAAgGmQMoA3+ACAS/gAgF/gAIBueACAkRAAgIIAAIBacACAbpAAgF/4AIBa+ACAbqAAgGlYAIB4sB6AVbAAgDKoAIA8yACARsgAgEFQAIBG8ACAafAAgF/wAIBfuACARqgAgGnoAGha+AAQN8AygEvAAIBpyACAeLgAgFpwAIB4sACAadgAgG54AIBf+ACAUKAKgHNQAIB96ACAX/gAgFq4AIBfEACAh0gAgFpYAIBuMACAaYAAgGSIAIBk2ACAoNgAgHM4AIBauACAWvAAgFroAIB98B6Am/gAgDygAHRGAAAERpgABFr4AIBa+ACApZgAgJtAAICWuACAkYAAgKp4AICq0BSAboAAgH34AIB9+ACAfZgAgJaIAIBfkACAbnAAgFowAIBkQACAWsgAgLn4AICRsDKAc6AAgIKIAICM4ACAc3gAgKCAAIC5iIyAw5gAgKqIAICbiACAltAAgH34AICb4ACAc/AAgF/4AIBa8ACAh+AAgEGgAARV+AB0UPgAgEv4AIB4yACAltAAgKqwAICRYACAjEAAgIxwAICHYACAoGgAgIyoAIB4oACAfWgAgH0oCoCCcACAjOAAgHhoAIBQIACAfSAAgIcYAIBuaACAeJAAgFCIAIBGgACAVegAgFDoAGBV+AAURsA8gFC4AIBayACAkfgAgG74AIBfqBSAVbAAgFCAAIBukACAeGgAgKAAAIBzSACAeLgAgHigAIB4MACAaSgAgF8AAIBaCACAhzgAgIdQAICRoACAeKAAgGQYAIBfKACAZFgAgFVIAIBaoACAZPgAgDeYAGw8AAAES6AAEGn4AIBkqACAX3AAgGlAAICWwACAkYAAgMPQAICg6ACAgogAgF/oAIBp0ACAc+AUgF+4AIB4yACAlsAAgG6YAIBu6ACAWrgAgGn4AIB4uAqAc5AAgFX4AIBuqACAeHgAgKD4AICCsACAbtAKgGn4CoBu+ACAeKgAgHj4AIBf+ACAZPAAgEbwAIBa+ACAWmgAgFCoAARB+AB8UPgogEbgAIBLsACAc7gygJvwAIBQ+ACARngAgF/4AIBQ+ACAZPgAgF/4AIBzaACApQAAgKpoAICg+ACAffgAgG5oAIBLiB6AULiCgFCoFICCQACAlnAAgGmgAIBk+ACAQfgAgFXwAFxVeAAYRmgUgGTYAIBfyACAbvgAgFX4AIBB4ACAWtgAgFqYAIB9iBSAkZAKgJuYAIClIACAlkAAgK9wAICR0ACAr5gUgLQIAICvgACAqtAAgLTwAICbcACAlgBQgJYACoClYACAjPgUgHPAAIBVqACAWrAAgJtQCmBuCAAEPKgAFF/4CoBGuFCAc2AAgIIAAIB9GACApRAAgMiIAICqyAA0jNAAOEb4lkBVyG5IWvgATFDoClBV4ApYafgKXFr4CmBa+ABoUOgAbF/QAHBuyAB0gvAAfHhwAICWaACAabgAgIf4AIB4+ACAZMgAgGT4AIBp4ACAX/gAgGTgAIBa+ACAX8AAgDzQAIBksB6AXzAAgEuwAARB+ACAS+AAgDfwAIBVqACAbtgKgHOoAIBL8ACAUNAAgFCoAIBfsACAbrAAgEvwAIBGwACAhzAAgJF4AIB44BSAX6gogDyAAIA82ACALdAAgC34FIB42ACAqtAAgGT4AIBV+ACAQfgAgFroAFRVQAAcQTAegFWYAIBkoACAeKgAgEugCoBawB6AeLgAgG64AIBp+ACAc8gAgHPgAIBuqACAgrAAgKr4AICR2ACAc+AAgJZgAIC0cACAltAAgIfwAICReACAc4AAgIyYAICHuACAffAAgF+4AIBLoACAS8AAgIc4AFxzEAAEPKAAGEHwAIA80ACAeGgAgIxIAIBuOACAeCgUgKrIAICqQAA8VagAOFDQADRk6AAsS6gKKEvwACRfsAAcVdgAGFXIABRVuAAQVcAACFWgAARQuAoEVZgABGm4AARzkAAEVcAABEuoAARQuAAES8gABFCoAARVsAAEULgABEu4AARLqAAERrAABDKwAARGkAAEQZAABEGgAARGwAAERrgABDegAARBuAAEPKAABEHAAARGwAAERqAABEGwAARQuAAEULgABEGYAARLwAAEVXAABDJwAAhL0AAIS6AACEZ4AAg3yAAQPMgAEDewABBLyAAUUKgAFEvIABRLwAAURsgAGFCwABhBIAAYPFgeHDdwACRLiAAkX+AAKFqwACxa4AAsWuAANFr4ADhQ+AA4ZPgAPF/4ADxV0ABAVdgUSGT4AEhL8ABMUKgAUFBgAFBL+ChYafAAWEv4AFxL8ABgX/gKYFX4Cmhf0ABsVbgAbF+YAHBQmAB0oLgKdL4wAFCbKAAERsgAJHP4AIBG8AqAZPAAgG7oAIB92ACAjHgAgMPgAICCAADkeEAA3H2wWtyR8ADYc+AA2FrgANSM6ADUfdgAzFX4AMxaqADIc/gKyEvwAMRQwADEWsgAwG7QAMBumAq4btgAtGnwALRQyACwVfgAsFrAFKh4+ACoUOAApG7wAKRf+ACgWvgAoFD4AJha+ACYUPgAlEvQAARB+ACQS9AAkEvwAIw8+ACIRtgAfEbAAHxL6AB8QcAAdDfwAHQ3yAB0RugAdEGQFHBawChwPPAAcEvIAGwyMABsNyAAbEYAAGxLkABoPPAAaEb4AGhL4ABgWugAYFDQAGBB8ABcPMAAXFWQAEhGaAAsUPgAWGn4AFA88ABQUPAATFXwAEhLwABIS5gAQEv4ADw3+AA8N/gAOGnIFDRayAA0VeAALFXICixBmAAoN6gAJEu4ACRLyAAcQeAAGEbQABg8+AAURtAAFEbQABBL8AAIRmAACFAIAARQmAAEgtAABKVAAASbIAAEQcgABIfQAARQ2AAES5gABFqgAARasAAEUGgABIfIAARGSAD8gngA/G5wAPxpUAD8vmAA/KBIAPybSAD8jDgA/GRYAPxaSAD8h2AA/FBQAPweMAD8S0AA/AAoAPwZGAD8fVAA/Hh4APxBYAD8ZGAA/G4wAPwtYAD8S1gA/EtwAPw8cAD8fXAA/GSAAPxLiAD8QYgA/FWIAAQ8iAD8WngA/EaQAPwtiAD8X3gA/F+AAPxGcAD8ZIgA/G6YAPxfoAD8eJAA/F8wAPxzOAD8S0gA/FBAAPxGAAD8XwAA/FUAAPxaMAD8X1gA/F+IAPxzkAD8m6AA+JGoAPhzcADwh4gA8Id4AOx4OADsbngA7KV4AOhueADoUJAA5G6QAORBgADcX2AA3GSIANhVkADYX5gA1HOQANRpsADMWrAAzFrAAMhL2ADIVegAxG7YHsSlqArAabgAuHOYALhpsAC0abgAtHN4CrBfmCiwX0AAqIIAAKhkmAqkc9AApJFIADy0CAAIPJAANGmQCphaiACUllAAlIcAAJBQEAqQm1AAjKrIAIhu8ACAeNAAgIe4AICM4ACAkfgAgLTwHoSgwAqEuag8jOuwAIyW6ACQqpgAkHgAAJRuAACYaQAAmDcQAKDIcACgadgApIewAKRzcACojIgAqJawALCWUACwhwAAtIIgALR9aAq4faAAuIeYAMBuWADAeCAAxFVYAARQ+ADIS8gAzFDIAMxV2FrUUNgA1F/QANhLyFrYVZAA3EFwPNxQoADkVSgA5FAAMuhQAADoUIgK7FDACuwyWB7wVQA88DIgCvhaqAD4eOAA/G7gAPxakAD8ZMAU/F/AHvwtyBT8UHgA/C0QAPxBoAD8S5gA/GR4APxGyAD8VaAA/Ea4APxVuAD8WqAA/F+QAPwyiAD8I3gA/F9AAPwPECj8NwgA/C0YAPwKQBT8S1AA/EtoAPxViAD8QWgo/HMQAPxBgAD8GYAA/IJwAPw3qAD8fZAA/EGIAPxGkAD8gpAA/BRQAPwtAAD8QQAA/ABAAPwAQAD8DxgA/IwAAPwKAAD8ACgA/ABAAPwA4ACAWvAAgFrwAIBp0ACAVYgAgKCQAIC0iHiAtMh4gNz4AIBu+ACAeNAAgGRoAIBkAACAVTgAgH2wAIC5oACAS8gAgFqwAIB4wACAePAAgG74AIBkqACAc5gAgHhgAIBu+ACAbvAAgGnoAIBQ+BSAaXAAYEGQAAQ8yAAEQcgABFDIAAha2AAIQdgAEEbgABRQ4AAURqAAGDygABxB0AAcRqgAJEGoAChQUAAoRpAALEbgADRGYAA0MlgAOC1gADxLuABARuAAQEb4AEhL4ABMS/AATFDwAFBV8ABYS4AAWEFoADhBwAA8ULAAYFroAGhL+ABsS8gAbEb4AHBB+AB0LfgAdC3gFHxL0ACAPPgAhEuAAIRLQACMN1AAjEtAPJBGiACUUNAAlFCYKJhf+ACYaZgAoEE4AKBf4AqkVfgUpFX4CqhL+ACoPMAAsFXwALBp+AC0ZPgAtEFwAChBAAAIQVgAQF/gCsBQ4ADEPJAAyH1IAMi0AArMRpAAzEHgANRVuACAgvgAgF/4AIA84ACAS/gAgFX4MoBQgFqAaTAogK9gAIBkqACAWtAAgGlwAIBpAACAX0AAgKXAAICqyACAQYgAgGmAAICH2ACAjNAAgH2IAICH0ACAgtgAgFr4AIBa8ACAafgAgGTgAICH+ACAZGgAXDeoAAQ3+AqAWqgKfFrgAHQ88BR0UPgKcFXwAGxGyABsUPgAaEbwAGBV+ABgX/gAXEv4AFhGaABUUGAAUEaIAExa8ABIPMAASEH4AEBQ+AA8POAAPDz4ADhL8AA0PLAANFrYACxBeAAoRvgAKEuwACRL8AAcS6AAHGT4ABhk+AAUUNgAFFDgABBB8AAIQegACFXoAARQ4B4EQeAABEHgHgRB6B4ERuAUBEvgCgRL2AAEQdgABEHQAARGwAAEPOAABEvIAARVwAAEQbgABDywAAhLqAAQQZAAEDyYABRfmAAYWpAAGF9QABxLUAAEQYAASEvwMoBL4ACAS+gAgEG4AIBfWACAUIgAgFXQAIBLiACApWgAgFp4AIAyoACAULgAgEvwAIBamBSAblgygKD4AIBf4ACAVeAAgGRQAIBaAACAWlgAgIeAAICquACAUJgAgG6AAIBu+ACAbtAAgHOYAIBz4ACAgqgAgHjIAIBVqACAX+AAgGngAIBz+ACAX2gAUDyoAAg3+ACAWvAAgFDgAIBu4ACAWugAgHOYAIBfmACAX/AAgFqgAIBfaACAeOAAgFDIAIBQuACAX9AAgF/4AIBp+ACAS7AAgFDgAIBLsACAS+AAgEvIAIBLoACAS9gAgFXAAIAyeACAQfAAgEHIACxQmABIS/gAgFWgAIBBsACAh7AAgILgAIBLsACAVeAUgFrwAIBa4AqAWvgAgEvgAIBQ4ACAVfAAgFrAAIBfyACAX/gAgFXwAIBf4ACAX7gAgFrQAIBL4AB8ZOgAeGTwAHRG8ABwVbgAcEsYAGyRAABofQAAaIwAACRzgAAEPPgAUFXYAIBQ+ACAVcAAgFD4AIBVYACAS3gAgEHQAIBGyACARigAgEsQAIBVuACAh/gAgFXwAIBVqACAc0AAgK+gAIBzsACAaagAgFVgAIBVIACAaZAAgJvoCoCW8ACAX+gAgFWwAICb+ACAacgAgILAAIBz8ACAabgAgIL4AIBa6ACAZLgAgFq4AIBp+ACAS4AATDd4ABQ8+ACAVfgAgFXAAIBkkACAWkgAgHMoAIBzSACAbuAAgEbYAIBpYACAuWAAgH2QAIBp+ACAbrgAgJG4AIB4qACAfegAgGS4AIBQuACAgugAgHPQAIBL+ACAS9gAgFX4AIBQ4ACAUPgAgFq4AChamABMQbgogEaYCoBaWACAm/gAgKDQAIB9YACAw1AAgK9oAIC5wACAjJgAgF+oAIBk+ACAX6AAgHM4AIB4OACAkYAAgId4RoB9iACAkfgAgFrQAIBQUEaAr0BQgIxIAICRUACAlkgAgLQAAIC0AACAbgAAgKAAAByviAAES/gAWF/QAIBa8ACALcgAgDf4AIBuYACALVAAgDJwAIBGmACAglgAgG4AAIBpWACApXgAgH2IAICRcACAqmAAgMP4AIBpyACAZIAAgFX4AIBLaFqAeDgAgIJYAIC0WACAWogAgIeAAIC0oACAZNgAgH1IAIBpqACAfZgAgGnwAIBawACAacgAgFrgAICC+BSAUFgASEGAABg88ACAUPAAgFqQAIB9MACAh7AAgIeoAICbOACAoMAAgIzYAIBa+ACAZPgAgG74AIBuWACAZPAAgHPIAIBk4ACAc8AAgJvQAICMcACAgvAAgIy4AIBQWACAX4AAgH14AICHmACAgvgAgGmwACBQkABQS/AAgGnYAIB9uACAWvgAgFDgAIBf8ACAUNAAgFWIAIB9+ACAafgAgEvAAIBL+ACAWtAAgFCwAIBaYACAWqgAgF+gAIBLSACAZHgAgFCoAIBz8ACAkegAgILgAICHeACAjFAAgKAgAIB4UACAblgAgF8AABhLgAAERsgAYF+ICoBLgACAeHAAgHOwAICgWACAbpgAgHP4AIB9+ACAVXgAgGkoAIBuuACAlvgAgG7YAIBusACAkRgAgKpgAIBkYACAX+gAgFqIAIBaMHiAfQAAgIIAAIC+EACAXwAAgHNgAICb+ACAacgAgHggAIBpAACAc4gAgG64AIBa+ACAafgAgGn4AIB4+ACAVWAAQEaoABxB+ACAZOgAgGSgAICMQACAh+AAgGTQAIBuqACAh+AAgHjIAIBawACAUPAAgFXgAIBa4ACAc/gAgHP4AIBu+ACAc5AAgJEoAIBpUACAafAAgHjYAIBQiACAbvAAgGnwAIB9eACAkfgAgIeoABhQKABYVagAgJagAICRkACARrAAgEGwAIBQuACAS/gAgFCAAIBfmACAaXgAgFV4AIBLmACAVZgAgFWIAIBpcACAVfgAgEHQAIBBKACAVRAAgFW4AIBf+ACAh/gAgILgAIB9+ACAbvAAgH2gAICM0ACAkcAAgEYgABRQiAAERvgAbEvoAIBL+ACAgvgAgG74AIBz+ACAjPAAgJF4AIBz+ACAPNgAgHPQAIB4sACApYgAgM2IAICqsACAoGAegKrwAIBzwACAadgAgGTQAIBzUACAcwAAgK94AICvqACAUDAAgFpQAIC5qACAX5gAgGQQAIBkAACAX0gAgHNwAIBfuACAjIgAgIfgAICC+ACAWlAAOEGoACQ3+ACAtOAKgJtwAIBLaACARugAgGnAAICqoACAqsAAgGmoAIBp8ACAbvgAgHO4AIBkgACAfbAAgFrICoBksACAfaAAgJGoAIBkuACAWqAAgHiIAIBf+ACAgtgAgFqoAICMsACAlvgAgEaoABRBqABgS6gAgFr4AIBG+ACAZPgAgEvIAIBG+ACAWvgAgFqAAIBVoACAc+gUgFW4AIBVuACAbnAAgHMIAIBzMACAaXAAgGRgAIBuAACAZCAAgGSoAIBz2ACAguAAgILYAIBuoACAacgAgG6QAIC+eACAyGgAgFoAAAhfoAAEaeAAcFrgAICCoACAUJgAgFCgAIBVsACAVbgAgF+IAIBGiACAS/AAgEb4AIA3wACAjEgAgMiIAIDSqACAoFgAgL6wAIBpoACAZMgAgGnoAIBQYACAbmAAgKWQAIC+0ACAWlAAgG4AAIDDIACAaQgAgHMAAIBVIACAacgAgHPwAIBV+ACAgvAAgILQCoBu4ACAVVAANDyIACxB8ACAeNgAgHPwAIBVaACAULAAgGTYAIB98ACAoPgAgH3IAIBu+ACAeIAAgHhgAIBa4ACAbqgAgG6QCoBusACAeNgAgH3wAIBV4ACAX/AAgIzIAIBVsACAafgAgFqwAIB90ACAjPgAgFCYABBG8ABoULgAgFWoAIBVyACAaeAAgEuwAIA8yACAbugAgHO4AIBV+ACAVeAAgFDYAIBQ+ACAS+gAgHhwAICMYACAm0gAgHhIAIBuSACAeLAUgGmgWoB9mDKAeKgAgH2YAIBu2ACAaeAAgF+QAICqgACAtJgAgF8oAARfoAAEVfgAfHh4AIC08ACAc/gAgG7QAIBf6ACAVegAgG74AIBQaACAyNgAgLnYAIC+uACAvvAAgLTgAICgwACAkXAAgJHwAIBkuACAVcAAgFrYAIBaUACAeJAKgJboAIC06ACAZEgAgJZ4AIDIyACAyIAAgLQAAIBpKACAbtAAgIzwAIB4+ACAgvgAgEHQAIA30ACAS1AALDeYADQ82ACAWvAAgFXQCoBGaACAVVgAgFpwAICgeACAfXAAgG5YAIBpWACAfTAAgHgQAIBzcACAglAAgIJYAICMgACAX6gAgH2YAIB9QACAWmAAgH1gAIBuaACAc4gogH1IAIBzuACAaeAKgFqQAAg8yAAYQdAAJEbgADRGyAA8RugATEvIAFhL8ABkZMAAcFrYAHxV+ACAafgAgG7gAIBf8ACAWvgAgF/4AIBa4ACAX/AAgGnwAIB42ACAWvAAgFrwAIBQ+ACAafgAgG7QAIBa8ACAX8gAgFW4CoB9uACAX+AAgDw4AAQ3mAAEUPgAgDKgAIBB+ACAUPgAgEvwAIBa+ACAgvgAgIf4AIBVeACAufgAgIfQAIBfqACAvrAAgMjIAIDNwACAm6gAgKqoAIBuUACAX9AAgFrgAIBVWACAWqAAgJvoAICb8ACAVZgAgGSAAICH+ACAaYgAgIIAAIBuWACAjOAAgHPIAIBf4ACAc/gAgG64AIB9wCiAVUAAKEaYADhG8ACAZOAKgFrgWoBB8CiAZPgAgGTQAICC+ACAfeAAgFWQAIBuwACAbpAAgGRAAIBaoACAgoAAgGSYAIB4+ACAc/AAgIfgAIBfeACAX/gAgHjIAIBfoACAkfgAgHNwAICCyACAjPgogGm4AARB+ABoRugAWFroAExp4EY8aeAyNG5YACRLUAAYpVgAEJFoAARzeAAEc4AABIyIAARfmAAMS6gAGEuoACRQoAAsS8gAOEvIAEBQuABMUOAAVFrgAFxG4ABoUPgAcFDgAHw8+ACARvgAgEv4AIBLqBSAS8AAgDwwAARBiAAES7gAgF/YAIBV8ACAS/gUgGT4AIA30BSAfbAAgJa4AIC5mB6AlsAAgF/QAIBL0ACAvsgAgObIAIDmuACAvsgAgJvoAIBkaACAWugAgF/QAIBpaACAX0AAgJFYAICbuACAX2AAgGloCoCHoACAZHAAgJGAAIBuoACAh5AAgFCIAIBVgACAlvgAgHjoAICC8ACAUFAAJDzIADxL+ACAS/gAgEv4AIBu2ACAeMgAgHjIAIB9wACAbsAAgFqYAIBp4ACAVaAAgGRgAIBa8ACAbrAAgHiYAICMyACAX5gAgH2AAIBuSACAboAKgIdoAIBpeACApegAgJa4AIBu+ACAePgAgFrIAARB+AB0RuAAgEbYAIBa0ACAePAAgH1QAIBkqBSAlrh4gJugloCWeJaAlnCWgLm4Cnyg+ABwWugAaGToAARz+ABMVfgASFW4Cjxk8AA0RvAUKEboABxa2AoYPNAAEEGgAARBiAAES2gABDyYAARBqAAEQZgABDcAAAQ3cAAEUIgAgGngAIBkkACAUGAAgFCIAIBGiACAWqAAgJH4AICboACANyAAgEFIAIBG2ACAPPgAgDzwAIA80ACAUKAAgKWIAIBkeACAafAAgFrwAIBVYACAjAAAgJGIAICH8ACAVXAAgIwgAIB4iACAZGgAgIKoAIBf+ACAc/gAgF/QAIBu+ACAZPgAgHjgAIBu6ACARkgAGDzIAEQ8+ACAUPgAgFX4AICH+ACAr/gAgK/4AICq+ACAqvgAgK+gAIBz+ACAfZAAgGloAIBV+ACAaagAgIKoAIB44ACAZLAAgKoIAICbSACAbpAAgG54AIBziACAjOgAgKWYAIBayACAVfgAgFCwAARB+AB8VbgygEbQAIBB+JaAkfiMgKBYAIBpmDyAoJAAgGTQAIBfiACAX7AAgIzwAICC+ACAgvgAgEuoAARVqACAbrAAgF+YAIB4+ACAX7gAgFrgAIBk+ACAX+AAgF+wAIBa8ACAUHgAgEvYAIBpyACAX5AAeEsYAARauAAEX/gAgF+gAIBz2ACAjDgAgIzgAIBVyACAUJAAgIL4AICHGACAcwAAgHMAAIBfWACAZKgAgFqAAIBVaACAWqgAgK+gAICCYACAlvgAgF/gAIBfQAqAoCAAgLTAAICb+ACAX6AAgIxIAICR8ACAWpgAgHMwAIBaWACAbsgKgGS4AIBpYACAeNAAgK/YCoCC4ACARjgAFEHQAEwy+ACAUPgAgFD4AIBV+ACAqvgAgKr4AICq+ACAqvgAgK+YAIBp0ACAaZAAgGlwAIBpuACAeOAAgIewAICH0ACAfXAAgL4QAICWaACAePgAgH2oAIBuuACAZMgAgKXQAIBuoACAabgAgEbgAAQ82ACAUOgAgGTIAIBa0ACAfaAKgH1AAICCCBSAzQAAgHMwAIBVGACAVZgAgG7IAICCwACAfXAAgEZoAARQUACAmwgAgJFYAIClcACAWsAAgF+gAIBzmACAfWAAgIxQAIBzsACAc+gAgGT4AIBpoACAS2gAgEsgAARVyAAEX/AAgEtQAIBzaACAc6AAgGTAAIBV0ACAX2AUgIz4AIB9AACAzQAAgMgAAIDXAACAzTAAgNLYAIDNsACAgqgAgMPwAIC+iACAkbgAgG64AICHKACAlhAAgIygAIB4uACAblgAgHNAHoBzYACAaUgKgJYAMoCRQACAc8gAgIfAAICMYACApfgAgLT4AIBu0ACASzAAEEbIAFBG+ACARvgKgEb4AIBpmACAfXgAgGnIAIBf+ACAaYgAgGmIAIBuyACAjIgAgF+IAIBV6ACAZNAAgEuoAIBQ0ACAfYAAgJGwAIBfsACAkfAAgKCgAICR+ACAjMgAgIywAIBa+ACAbnAAgFrIAARGsACAN7gAgFqwCoBasACALbAKgDJAAICRAACArwAKgJsAFICCeACAjJAegJaQAIB9aACAh2AAgIf4AAR4qACAXxgAgFqoAICW+ACAc+AAgGl4AIClmACAufgAgKBwAICWqACAadAAgH34AIBa+ACARpgAgEsoAARG0AAEWvAKgF9wAICCgACAh9AAgIfwAIBawACAX5AKgK+wAIB4AACA0gAAgMgAAIDcAACA0iAAgOaoAIB9kACAh2gAgHiIAIBLmACAUPgAgFq4AIBfKACAkRgAgLSoAICH8AqAWvgAgG7IFIBVQACAgqgUgIdgAICHAACAmygAgHioAICRyACAvsAAgJH4AIBzwACAVVgACEHgAFgy4ACAZPAAgFDQAICb+ACAbvgAgFrIAIBkoACAUGAAgEt4AIC5yACA3HAAgIc4AIB4qACAafgAgFXIAIBz+ACAgoAAgJHYAIBk4ACAm/BGgJaoAIBz+ACAgrgAgJHwAIB9+AqAX8AAgFDQAARG6ACAUNgAgEvwKIBL8AqAZPAAgFBQAIB4AACArwAAgK8IAICHsACAh/gAgG7wAICWSACAkSAAeGRgAARfQACAbigAgIzIAICguACAafgAgGR4AIC5qACAeLgAgG5QAICboACAjMgAgFD4AIBusACAUHgAfFAoAARLyAAEVfgKgFDwAIBf+ACAWoAAgFrgAIBG4ACAUOAAgFDYAExGAACAzQAAgMgAAIDmAACAzQAAgOYIAIClAACAqggAgHOwAIBk+ACAafgAgFrYAIBpOACAlhAAgKqYAICgwCiAWsgAgFWwAIBGcACAm9AAgJZwAIBVgACAWoAAgH2oAICg+ACAm/gAgFD4AIBk0ACAVWAABEb4AFw8+ACAUPAAgEH4AICg+ACAjOgAgF/IAIBQ+ACAUOAAgEagAICbyACAm+AAgHOoAICC+ACAbsgAgEvAAIBa4ACAaVgAgJHYAIBz8ACAgvgAgHigAIBzyACAaagAgH34AICCqACAgpAAgEvQAARB0ACAUPAAgEvwCoBGaACAllAAgH0AAICCAACAmwAAgIcAAIBkQACAblAAgGRQAICCAACAfQAAcG4AABBkQACAVVgAgFrAAIBaqACAVdgAgFWAAICb4ACAWuAAgFVYAICWEACAZHAAgFXAAIBaiACARgAAdEEgAAQ8wAAERvgogFDwAIBk+ACAboAAgFD4AIBQ6ABsPKgAGFBQAAw8AACAfQAAgJEAAIClAACAlgAAgLQAAIDSQACAvpgAgGnYAIBf+ACAbpgAgF+QAIBkEACArwAAgL4YAICquACAN+AAgDzYAIBa+ACAWthQgC3QAIA34ACAQfgAgDz4FIA80ACARrgAgEGwAIBQ2ACAMjgABDfgAGhGsACAS5gAgEvYAIBf6ACAUKAAgFDICoA8+ACAPPgAgEuoAIBakACAZMAAgFCgAIBG0ACAN/AAgEaQAIBf2ACAVZgAgFC4CoBQ6ACAZMgAgFp4AIBfqACAUKgAgK/4AIBp8ACAfcgAgEbYAARByACAN/gAgEv4AIBV6ACAS7AAgFVgAIB9aACAh3AAgJZQAICCiACA15AAgFpQAIBQYACAZGgAbIKQABR4oACAm/gAgHhwAICWyACAPMgAgEbIAIBf6ACAWlgAgFpwAICHaACAc2gAgKBwAICCGACAXwAAcEY4AARG2AAIUPAAgF/oAICC+ACAX4AAgFBgADRGSAAEN1AARDx4AIBfCACAeAAAgG4AAIBQAACARgAKgHgAAIC+WACAtPgAgHP4FIBVwB6AZOgAgFCwAIBpEACApQAAgMMQAICMkACAN6gUgDyoAIBB8ACARrAAgC24AIA3yACAPNAAgDLQAIAy0ACAPMgAgEvQAIBLyACAN0AABDzYAGw88ACARvAAgEb4AIAy8ACAVZgAgDfAAIA84ACAPNAAgFCgAIBGUACAPPAAgDeoAIA8+ACAKKgAgDIYAIA8gACAUGgAgFD4AIAo+ACAPPgAgEvwAIA8qACAQfgAgJH4KIBGmACARmgAfEGwAAQ80ACAPPgAgDz4AIBLiACAQeAAgEv4AIBf+ACAZPgKgHjwAICC8ACAvtgAgGTwFIA8+ACAVfgAYFDYABhV8ACAVdAAgFqYAIBp2ACALeAAgFX4CoBL6ACAQfgAgEb4KIB4+ACAePgUgG7wAIB9UAqAVQAAaDxAAARByAAQPNgAgEvoAIBQyABUS4AABEGQACQ3gAB4RtgAgEbwAIBVoAAEPIgABDyAAAQ3kAAEMoAABDJwAAQ8eAAEPIgABDyoAARBmAAERoAABEFwAARGAAAEbgAABFpgAAhVcAAQPHgAEDeAABRBoAAUQXgAGFUQABxLIAAcRigAJFAwAChQMAAsVTAANFA4ADhQKAA8VQAABDdAADg3UAA8X0gAPFVYADxQUABAWjAAQFU4AEBBQABIUEgASEtQAEhBYABIS3AATEtIAExGWABMRkAAUEsgAFBGMABQSzAAWEtgAFg8cABYUHAAWEuIAFxGSApcS4AAXEuIAGA8WABgQRgAYEYQAAQ3MABoRogAaEuIAGhGQABsQXgAbEGgAGxGmABwS5gAcEaQAHA8mAB0RpgAdEaYAHRLqAB8RqgAXDyoACQyqACAQaAAgDx4AIA8qACAN7gAgDy4AIBGyACAS7gAgDywAIA8sACARrAAgEaQAIAyEACALQAAYDcAAAQ3MAAQMlgAUEGAAAwyqAAQMvgAXEvwAIBQ0ACAabgAgHj4AIB42ACAUPgAgFWwAIBV2B6AVfgAgFX4AIBkyACAePgAgEb4AIBB+AB8S/gAdEGoAHRLCABwwxgAcK+4AGyM+ABoPPgAaDz4HmBL+ABgQbgAXDeQABgykAAkS4gAUEG4AExLsABIVbAAQEGoADxBqAA4X2AABDeQACRLsAAkX7gAJFqoHiRLiAAcVYAAHEuIABxB2AAYS+gAGFD4ABg8+AAYN/gAFFC4ABQ3aAAUX8AAEFDAABBQwAAQZNAACEagAAhkwAAIZLgACFq4AARLsAAEaZgABFqwAARawAAEbrgABDxoAAQ3iAAEVYAyBF+AAARfaAAEVVAABGQ4CgRaiAAEbngABFpQAARzcBQEZEAABEs4CgRuCAAElgAABDwQAAQ3OAAEaSgABF8YAARaMAAES3gABFBoAARVcAAEWoAABFV4AARQeAAEVXAABFpAAARLKAAEPAAABDcIAARBqAAEN9gAHEH4AFRL+ACAPLAAgEH4AIBayACAuXAAgLRYAICWYACAeGAAgHPoCoB4kACAZIAAgEuIAIBkcACAfYAAgC3QAIAtqACAMugAgDegAIBBAACAyCgAgL6gAICHiACAS4AAgEa4AIBGcACAQYgAFDzYACw3+ACAN/gAgFD4AIA84ACALfAAgEH4AIBL+ACAN5gABDfgAIBB+ACAUOgAgFDwAIBQ+ACAMvgAgDzYAIA8+ACAN/gAgC34AIAt+ACAN8gAgC3QAIAtiACARvAAgEb4AIAy8ACAS/gAgFDYAIBB8ACARvAAgFD4AIA8+ACAQcAAgEv4AIA8+ACAMtgKaEaoABA8+ACAQfgAgFr4AIBasACAPPAAgEZwAIBa+ACAS8AAgFWgAIA8+ACAQeAAgF/AAIBakACAUIAUTDdwCjRB2ACAS8gAgFq4AIBk0ACAQegAgEbYAIBV+ACAadAAfEvQAHw3+AB8UPAAdFDoAHRQyAB0QWAAUDcQAAQ3mAAcPLgKgEb4AIBQwACAQeAAgEb4AIBV8ACAqlAAgMMAAIDIAACAjEgAgIKgAICMwACAtPgAgIz4KIBkcACAglgAgDe4AIA3iACAN/AAgDKYAIA8AACAuUgAgJbgAIB9+ACAX8AAgFXAAHhGiAAIQfgANDf4AIBV+ACAS7AAgF/IAIBpuACAWkgAgHOQAIBk+ACAS6AABFDYAIBBwACAX9CWgHjoAIBpyACAbsgAgFXYAIBL0ACAaagAgG7QAIBLkACAQZgAgEF4AIA8gACAc7AAgFrYAIBV6ACARnAAgEHwAIBL+ACAePgAgGnIAIBayACAX8AegEvYAIBa8ACAQdAAYEFwABRBiACAaYgAgGTgAIBLkACAQYAAgFBYAIB4+AqAVaAAgFV4AIBBiACAVbgAgFrQAIBG+ACARrgASEbgADhV+AqAS/gAgEv4AIA80ACARuAAgEHQAIBL+ACAQZgAgEa4AIBB0ACARtAAgEbQAIBa+FqAWmAATFAoAAQ30AAoPOgAgFD4AIB9sACAWmgAgHP4AIB9uACAwzgAgNwAAICbAACAtAAAgH0IAICHiACAuegAgJbYAIBQoACAfQAAgDIYAIAtgACAMvgAgDKIAIBBAACAuRAAgKqoAIBz4ACAWpgAcFqoAARBcABAX6gAgFqwAIBQ8ACAVcgAgFpQAICCEACAeFAAgH3wAIBp+ACAVaAABEb4AIBL4ACAaeAAgH34AIBa+ACAafgAgG74AIBf+ACAeKgAgH34AIBG4ACAS+gAgEaoAIA3UACAX0AAgGm4AIBuwACAUPgAgEa4AIBpYACAlngAgHj4AIBf+ACAVfgAgEv4AIBL+ACAZMAAXEbwABg80ACAc+AAgJH4AIBp4ACARlgAgF/IFICgwACAUMAogEuYAIBQyACAabAAgGTAAIBp6ACAaYgAQEvoADxL4ACAc/AAgGT4AIBV4ACARvgAgFD4AIBV4ACAQfgygEb4AIAy+ACAMvgAgFD4AIBV+ACAZGAAQIcoAAhLyAAsN+gAgFWgAIBpOACAS0gAgHOoAICRkACAzQgAgLQAAIBVAACAmwAAgF8AAIBaWACAgqAAgHiwAIB4kACAeAAAgF8AAIA3cACAMvgAgC2AAIBQMACApbAAgJuIAIBpQABoS7gABEv4AERpqACAX/gAgGSwAICM4ACAfeAAgHhoAICHIACAcyAAgJaYCoCH+ACAS7gABEH4AIBB8ACAgugAgL6oAIBfsACAS7AAgEa4AIBGuACAPMAAgEboAIBG6ACARvAAgDf4AIA3+ACAQbgUgFXYCoB98ACAUOgAgFq4AIBVsACAVfAAgFq4AIBLoACAS/gAgGm4AIB9+ACARrgAWEb4ABw8uACAN9gAgEH4AIBQ+ACAX+AAgHPgAIBf0AAsWtAAgF/YAIBQ0ACAX7gAgH2YAIBumACAUHgAOFWwAEhVsACAjNgAgGnwAIBB+ACAS/AAgEH4AIBLkACAS4gAgFqQAIBBuACAN6gAgFX4AIBV8B6AX1gAPFA4ABA82AA4X9gUgFW4AICHWACAaQAAgHgAAIBpAACA0gAAgKUAAIBVAACAzQAAgLkAAIDIAACAbqAAgH34AIBGmACAXwAAgEsAAIBQoACAVeAAgFVQAIBQSACAqvAAgJbgAGhkmAAEULAATEuoAIBpYACAX3gAgGmoAICH4ACAffAAgGRgAIBksACAUMgAgHjIAIB9+ACAS6gABEHwCoBB2ACAltAAgKXIAIBzyACAZNAAgF/IAIBVyACAS/AAgEv4AIBL6ACARtAAgDx4AIA3kACAVYAAgGmoFICRuACApcgAgFr4AICl+ACAafgAgFCwAIBf2ACAUHgAgEZwAIA8+ACAUKgAUFD4ACRawACAUNgAgFWwAIBGqACAWsAAgF/AAHRGyAAIVcgAgFrYAIBL4ACAUNgAgHOoAIBkqACAZEgANFroAEw8+ACAS4AAgFVQAIBVYACARoAAgDywAIBG8ACAVfgAgFqoAIBG+ACAQfgAgFXACoBa8ACAZFAANFVIAAhB6ABAUMgAgGT4AIBVmACAaQgAgHgAAICMAACA1wAAgKUAAIBVAACAvgAAgIwAAICWKACAbsAKgH3gAIBLiACAXwAAgEsAAIBVkACAULgAgFBQAIBfIACAr5AAgIL4Hgw8+ABMZIAygFBwAICM+ACAX/gAgHNwAICHOACAc0gAgF8YAIBuqACAX8gAgFqwFIBu8ACAWrgABEGwAIBQeACAgqAAgILQAIBu2ACAWtAAgFDwAIBV8ACAUPAAgEu4AIBBuACAN7AAgDz4AIBB+ACALfgAgH3IAICW0ACAkfAAgGnwCoC04AqAaeAAgEbQAIBVcACAMnAAgEF4AIA3+ACAUKAATFD4AChQqACAVcgAgFBgAIBQ+ACAUPgAgFD4AHBaiAAQS+gAgEH4AIBa+ACAUMgAgG7wAIBp+ACAX8gALFBYAFBVgACAWtgAgF+oAIBakACAS/gAgEH4AIA8yACALfgAgDyYAIBB+ACAS/gAgG7oAIBk6ACAS0AALH0oAARGiABIRqAAgG7AAIBVuACAfTAAgJsAAICqAACA1wAAgJsAAIBVAACAmwAAgGQAAIBVEACAfYgAgFC4AIBLeACAXwAAgEtYAIBamACAWpgAgJsQAICCAACArzgeeIK4AARG+ACAadAAgF/YAIBzoACAWvgAgH1YAICbAACAcwAAgHgAAIBzEACAZCAAgJGQMoB9wAB8MrAABFDQAIA38DKAbuAAgIf4AIBQ+ACAUPgAgFD4AIBa+ACAS/gAgEb4AIA8+ACAPPAAgEu4AIBGuACAULgAgFrQAIB9yACAX8gAgG6oAIBuwACAUNAAgEG4AIBG+ACAUPgAgEaoAIBL+AqAQZgASEv4ACxLqACAVcgAgEvAAIBk+ACAUPAAgFDwAGxkwAAURsgAgEbQAIBQ0ACAVbgAgHjwAIB44ACAX5gAJFpgAFxQeACAPNgAgGT4AIBfwACARvgAgEH4AIA30ACAPOgAgDy4AIBG8ACAPJgAgEvwMoBQ2ACAPDAAJFVIAAQ3wABQRrgAgG6YAIB48ACAblAAgG4AAIBuAACA0gAAgJEAAIBGAACAhwAAgFAAAIBQAACAcwAAgFAgAIBLAACAaVAAgFrgAIB9+ACAVcgAgHMoAIBfAACAoFgAaHP4ABBG+ACAZOAAgGm4AICHwACAVegAgHigAICgoACAWlAAgKoAAIB4AACAXwgAgL6oAIB9+AB0RsAABEb4AIBByACAX8gAgF/AAIBGuACAS7AAgEvQAIBGwACAQbgAgEHoAIBQ4ACAS+AAgEHwAIA3+ACAUPgAgFXIAIBk2ACAafgAgGmQAIBuiACAWoAegDxgAIBLcACAVXAAgEuIAIBL+ACAUIgAQEb4ADRLmACAX7gAgFXIAIBGqACAS9gAgFXYAGRQqAAYUKgAgEuwAIBByACAS6gAgHiAAICCuACAfagUHG74AGBf+ACARtAAgGT4AIBVuACAVfgAgEb4AIAy4ACARuAAgDygAIBB+ACAQfgAgEv4AIA30ACAQSgAHGlQAARB+ABcUNAKgFVAAIBuYACAX2gAgF9YAIBzAACA1wAAgIwAAIBGAACAyAAAgL4AAICMAACAeAAAgEsAAIBLAACAgoAAgFrQAIBVsACAS6AAgEYYAIBQAACAqmgAYHj4ABRL8ACAVZgAgIfYMoC54ACAZMgAgHO4AIB96ACAS2gAgIcAAICCUACAWlgAgGngAIBf8ABwUMgABEboAIBL+ACAZOAAgEHIAIBG0ACAS9AAgFDgAIBG4ACAQdgAgEaoAIBLsACAQbgAgEawAIBBqACAPKgAgDfAAIBk6ACAVdAAgF/4AIB4+ACAWvgAgFCwAIBL8ACAS0gAgEuoAIBL+ACAWoAAOHj4ADhkuACAUNAAgEHAAIBGuACAWtgAgFrgAFxQ+AAgS/gAgFr4AIBL+ACAUMgAgHOIAIBf4ACAX8AAGEvIAGha0ACARsAAgF+YAICRqACAS9gAgEGoAIBBiACAS4AAgEGIAIA8sACAQbgAgFDAAIBBsACAQRgAFFBYAARL+ABoX9AAgFAoAICCYACAePgAgH3QAIBVKACAzQAAgHMAAIBBAACAjAAAgF8AAIBaAACAbgAAgFUAAIBVAACAaZgAgFXwAIBaqACARggAgFUAAIBaAACAlmgAXGn4ABha6ACAc5AAgJHwCoCq+ACAVfgAgFXYAIBf6ACAUEAAgIJAAIBz4ACAX9AAgJHwAIBp4ABsS9AACF/YAIBQ+ACAWtAAgFX4AIBa+ACAWvgAgGT4AIBa+ACAS/gAgFrgAIBV+ACAS/gAgFrIAIBQ4ACAZNgAgFXgAICH4ACAWsgAgFpYAIB4YACAWmgAgH1YAIBzYACAQRAAgEuwAIBp+ACAZIgANEv4AEBQ0ACAULgAgEbYAIBQ8ACAX+gAgGRQAFiviAAoyPAAgLngAIBG8ACAWvgAgG74AIBa+ACAVcAAEFDwAHBa+ACAWmAAgGn4UIBzoACAUOgAgEH4AIBV+ACAZNAAgFX4AIA3+ACAPOA8gEboPIA8wACAQRgAEGlwAAQ84ABsUMAAgFCAAIBVWACAaagAgGSgAIBuEACAqgAAgGkAAIBGAACAkQAAgFUAAIBVAACAbgAAgFUAAIBQEACAabAAgFD4AIBB4ACAS2AAgEEAAIBQAACAm3AoWHP4ABxL6ACAX5gAgIKgAICRqACAeJAAgH2IAIBzuACAVagAgKA4AIBuwACAZLAAgJbQAIBpuABsS7AACEvAAIBQyACAX6AAgFWoAIBfsACAWrgAgGSoAIBVsACAX7gAgDy4AIBVyACAVcgAgEHYAIBB0ACAUNgAgFpIAICb8ACAafAAgFB4AIBuAACAIwAAgCgAAIA3AACALRAAgDK4AIBk+ACAbpAALEH4AEhQyACAULAAgFCAAIBQ2ACAacgAgFpQAFCgmAAstNAAgJaoAIBf0ACAX8gAgEvwAIBGyACAS7gACEG4AHRVsACAS6AAgG54AIBpsACARtgAgEGYCoBQoACAX5gAgF/4AIBB+ACAQdAegFrwAIA3uACAPBgACGl4AARL+AB0ULgAgFqwAIBV8ACAVXAKgFAIHoCHABSAtAAAgF8AAIBLAACAggAAgFUAAIBQACiAfQBQgFAAFIBaAACAeIgAgF/4AIDI8ACAzWAAgFUAAIBkAACAoGgAUHP4ACRQ+ACAZPgAgG74AICb0ACAWtgAgFr4AIB46ACAX9AAgGRQAIB98ACAadgAgF/AAIBzaABoZNAAEGTgAIBa+ACAgsgAgFr4AIBk+ACAS/gAgEH4AIBa+ACAZPAAgEv4AIBL+ACAUPgAgEH4AIBB8ACAUPgAgF9QAIB4qACAVZgAgEtYAICCAACAkQAAgHMAAIBGAACAQSgAgDzIAICR+ACAfZgAKEv4AEw80ACAS6AAgDyAAIBQyACAQdAAgDxoAEylmAA0m/AAgF/wAIBa6ACAS6AAgEu4AIBaOACAX7gABEvIAHxf0ACAS8gAgHMoAIB9uACAS8AAgEEgMoBLAAqAX5AAgFr4AIBB+ACAS9AAgHP4AIBVsACARggABGR4AARQ+ACAX6gAgG7wAICRkACAaTgAgHMAKIBzAACAtAAAgGQAAIBLAACAfQAAgFoAAIBQAACAfQA8gF8AFIBuAB6AhyAegFWoAIB9+ACAabAAgEYIAIB9AACAljgeSG6IAChLyACAX3gAgF/4AICl4ACAX/gAgFWAAICHiACAZFAAgGkIAICRUACAgngAgG7YAICMsABgbqgAFFqgAIBV4ACAgsgAgFD4AIBf+ACAVfgAgGn4AIBG+ACAS/gAgFXwAIBG8ACAQegAgFXwAIBB8ACAQeAAgGRAAIB4CACAXwAAgG4AAICvAACAqgAAgIIAAIBaAACAczAAgJbQAIDI+ACAeKgAJFX4AFBQ2ACAS5AAgDw4AIBB0ACAVfgAgDyoAEhasAA4ffgAgHP4AIA8+ACAUMgAgHi4AIBkaACAX7gABFCwAIBQMACAZCgAgHMYAIBusACAUKgAgEEIUIBVKACAZNAAgF/4AIA8+ACAUPgAgGn4AIBQqACARggABFqAAARG+ACAVagAgHj4AICR2ACAfZAAgHMYKIBuADKAoAAAgGkAAIBLAACAeAAAgFAAAIBVAACAoAAAgIIAAIB4AACAbgAAgEtIAIBQmACARkgAgEYAAICbAACAc3gAQGTgADBQqACAZHAAgGnAAIClyACAZMgAgFD4AIBp2ACAWjAAgH0AAIB9AACAeGgAgIz4AIB9yABcVdgAGEvYAIBVqACAWqAAgFrAAIBpuACAS7gAgGTIAIA8qACAQbgAgDLAAIBGsACAN7gAgEbIAIA8yACAPMgAgF9AAIBVAACARgAAgEsAAICRCACAaVAAgGlQAIB4AACAhygAgMjQAIDS+ACAbrgAHEv4AFhaeACARigAgEaQAIAy4ACAVfAAgEvIADxBwAA8acgAgFrYAIBL4ACAWsAAgH34AIBkiACAfdgABGTwAIBLuACAWnAAgFAoAIBayACARsAAgEYYAIBaCACAaagAgF/4AIBG8ACAS+AAgGnIAIBpkACAPAAABDeIAARG+ACAN5AAgG74AIBz0ACAffAAgG5wAIBuABSAuQAAgF8AAIBLAACAXwAAgEsAAIBQAACAhwAAgF8AAIBaAACARgAAgB4IAIAeCACAHgAAgDIAAIBfAACAS4AAPFr4ADhpuACAbngAgJH4AIB94ACAVfgAgFr4AIBasACAUAgAgF8AAIBpAACAboAAgHPwAIBuyABYRvgAHEbQAIBL8ACAX8gAgFXgAIBf4ACAS+AAgFX4AIB4+ACAZNgAgFDwAIBG+ACARvgAgEH4AIBB+ACAPNAAgFqYAIB9cACASxgAgFAAAICqUACAgvAAgJHgAIBpQACAkTgAgMjYAIDX+ACAabgAGHj4AFxpeACAS8AAgDfAAIBGuACAVbgAgFWwADhLoABEX8AAgFrIAIBQwACAWsAAgHjoAIBueACApagABHjIAIBL0ACAVfAAgFVQAIBBmACARpAAgDwAAIBVEACAX7gAgFr4AIBG+ACAUPgAgGn4AIBGoACARgAABEaIAARQ+ACAS4AAgHigAICRoACAm9AAgIdQAIBaADyAhwAAgF8AAIBQAACAZAAAgFAAAIBVAACAkQAAgG4AAIBVAG6AQUBkgBmwZIAZqACAGYAAgDcAAIBLAACALXAAOFW4ADxuqACAZHAAgGTwAIBz+ACAVegAgFXYAIBzsACASzAAgF8AAICRKACAeHAAgGT4AIBziABUS7gAHFD4AIBQ0ACAgsgAgHPgAIA34ACAS9AAgEugAIBkuACAWrgAgEv4AIBa8ACAUPAAgDzgAIAy2ACAS7AAgFX4AIBpuACAVbgAgFpAAIC0SACApcgAgL7AAIBzMACAm0gAgMPoAIDc8ACAabgAFEv4AGBfcACARugAgFXgAIBV4ACAQcgAgFWoADRaqABMQegAgFD4AIBQ+ACAS7gAgFrIAIBacACAmxAABIIgAIBaQACAUHAAgGQQAIBGAACAQQAAgDwAAIBQEACAX6gAgFrQAIBB+ACAWvgAgF/4AIBBmACARgAABEGQAARG+ACARogAgH34AIBp8ACAUPgAgFBoAIBLAACAZAAAgFoAAIBVAACAbgAAgFUAAIBzAACA3AAAgMgAAICbMB6AS2BagDL4WoBV+DKAUJgAgDcAAIBLAACARnAANFDQAEBGuACAZGgAgIL4AICW8ACAX9gAgG7wAIBV0ACAUNgAgIJQAIBzyACARsgAgGTgAIBpoABQQdAAJDzwAIBVwACAbsgAgF/gAIBL6ACAUNgAgEG4AIBk4ACAWtAAgFrQAIBG0ACAQdgAgEHoAIBB8ACAPPgAgEGoAIBk+ACAQfAAgFVQAICgQACAVcgAgG6oAIBzwACAkcAAgNfYAIC+4ACAX8AAEGT4AGhfqACARvgAgFrYAIBQ0ACAUPAAgFC4ACxQ+ABQVeAAgFr4AIBV+ACAQegAgFD4AIBQcACAVQAABIIAAIBzAACAQQAAgF8AAIBLAACAQQAAgEsQCoBQQACAeJAAgFrgAIBL+ACAVfgAgF/4AIA8mAB8SwAABEagAAhf8ACAQegAgFD4AIBQqBSARmAUgFooHoBaAACAoAAAgFoAAIBQAACAaQAAgFoAAIBpAACA4QAAgNwgAIDNwBSAZNBQgDf4MoBB+DyAVZAAgDwAAIBaAACAABgALEuwAEhG0ACAN2gAgG6QAICCqACAbpgAgHh4AIBk4ACAX8AAgHhQAIBfyACAUNAAgGTwAIBuqABMQfAAKFDIAIBakACAjHAAgGlAAIBumACARpAAgDKYAIBQiACAQUAAgDzgAIBL2ACAS9AAgDf4AIBB+ACARugAgC3gAIA36ACAQdgAgEvQAICg0ACAc8AAgIdwAIBuyACAc8gAgK/gAICl0ACAX8AACGT4AGxfkACAS4gAgEuAAIBVkACAWpAAgFWIAChQmABYUJAAgFCYAIBVoACAWqgAgEGoAIBBOAB8RgAABHMAAIB4AACAUAAAgF8AAIBLAACARgAAgEZoCoBL6ACAX7gAgFrgAIBB+ACAUPgAgGn4AIA3kAB0SwgABEaoABBk+ACAQbAAgFD4AIBVsACASxAAgFAAAIBzADKAjAAAgFoAAIBQAACAvgAAgMMAAICqAACAoAAAgM0wAIC50ACAZPAAgH34AIBL+B6AX4AAgHMAAICvAACASygAKFCIAARfkAAIQYAAEFWQABBQwAAURqgAGEaAABxG0AAgQbgAJF+YACib+AAsfZgANFX4ADRpmAA4VfgALEb4AEA88ABAZJgASHNQAExByABMRpgAUEHQAFhLoABYQVgAXEGYAGBGsABgS8AAaEbQAGw80ABsPMgAcEbQAHRL0AB0UNAAfEv4AIBL+ACAS9AAgFAwAIBuKACAm0AAgLnAAICHsACAUMgABGn4AHBzmACARhAAgEu4AIBG8ACARvgAgEvIACRL+ABcVfgAgEb4AIBV+G6AUPgAgF/gAIBVQAB0PAAACH0AAIBzAACAVQAAgG4AAIBGAACAPFgAgDzgRoBViACAX6gAgF/wAIBB+ACAS/gAgJH4AIBBiABsZAgABEawABhG+ACARnAAgIKwAICH2ACAgngAgGQAAICMAACAfQAAgFoAAIBQAACAyAAAgM0AAIDNAACA1wAAgNcAAIDDOACAvlAAgMNYAIC0aBSApTgogIwAAIC+AACAWkgAHHjwAFRa+ABsZMAAaJYYAGiqKABgRsAAXEb4AFhG+ABQQfAAUFX4AExL+ABIS/gUQFr4ADxLmAA8PPgAOEH4ADRQ+AA0PPgALEb4AChQ+AAoS8gAJFr4ABxa+AAcQeAUGEb4ABRV8AAUQcgAEEHQAAhG0AAIRtAABFDQAARLwAAERrgABFWwAAQ8qAAEPNAABDzQAARpyAAEkagABKWYAAQ8IAAEVUgABF+gAARpuAAEQbgABFCwAARLqAAEQaAACEaYABBGmAAQS6AAFEaAABhfgAAcZIgAHGRoACRBUAAoMjAAEG4IACxuGAA0jHgAOG5wADxQcABAQWgASEGAAEhQSABMQYAAUDyoAFg8oABcQbAAYEHIAGhGeApoXxAABEa4ACRz8ACAZIAAgH3wAIBkkACAUFAAgFAAAIB9AACAeAAAgFAAAIBLAACA0gAAgNcAAIDXAACA3AAAgOEAAIDSAACAyAAAgNcAAIDIAACAqgAogJYAAIC+AACAh0AAGGnIAFxVqACAaXAAgJaAAIDDYACARqAAgEvYAIBVmACAUJAAgEagAIBLmACAS5AAgEv4AIBLkACAQfgAgEvIAIBBuACARqgAgEGoAIBQqACARpgAgEvAAIBQyACAUMAAgEbQAIBL2ACAUMAAgEbgAIBV4ACAVeAAgFDgAIBayACAUNAAgFDYAIBQ4ACAN8gAgEvQAIBa2ACAZPgAgFrIACRQIABMlhAAfGS4AESR+AAsaeAAdEv4AHBB+ABwS/gAbFD4AGhG4ABoVfgAYFr4glyg0HhYgvgAWKD4AFBQ+ABMX7gASG6YAESRQChAjOgAPIf4ADhu+AA0ZPgALFXQACg8sAAoZPgAJEH4ABxG+AoYVfgKFEvoABBBcAAIWigABEbIAChV2ACAm8AAgIJQAIBVoACAUKgAgEZwAIBuAACAVQAAgFAAAIBQABSAzQAUgNcAAIDcAACA5gAAgOYAAIDXAACAzQAAgOEAAIDXAACA3AAKgLkAAIDDAACAoFAAFGT4AGBV+ACAaYgAgILoAICCmACAZGgAgF+IAICvUACApcgAgJHwAIBksACAWigAgGlwAIBfSACAUHAAgGnQAIBuWACAZAAAgF8AAIBGAACAhwgAgJYYAIBuIACAXyAAgFooAICCMACAjDAAgHM4AIBumACAfdAAgHNIAIB9yACAWtgAgHM4AIBLWACAQfAAgFDwAIBV8ACAWvgAgFXgAFhfiAAYfWgAfGTQAAiHuABkVYgAgEawAIBQgACAS7AAgEGgAIBpaACAc7gAgF/AAIBfuACAULgAgH3AAIBLyACAS/AAgFqoAICHYACAyPgAgGT4AIBk+ACAabgAgFrQAIA30ACAS7gAgDzIHoBu2ACAX5gAgFD4AIBVcABYSygABDzQADQ8+ACAULgAgGS4AIBk+ACAafgAgG6QAIDIAACAWgAAgFAAAIBQACiAzQAegNcAFIDcAACA5gAAgOYAAIDXAACA0gAAgOEAAIDcAACA4QAAgNcAAIDXAACAm3gACFrYAGhVqACAc4AAgIKYCoCCKB6AULAAgEvAAIC5GACAw1gAgJFQAIBVUACAVQAAgG4AAIBVAACAUAAAgGkwAIBkAACAXwAAgGQAAIBuAACAbgAAgHgAAIBaAACAVQAAgGQAAIBpAACAlgAAgJYAAIBpIACAbjAAgHgAAIBzWACAaVAAgJsAAIBLSACARrgAgFq4AIBfuACAVdAAgFXQAIBkyAAsX9gABG74AERk4ACAS/gAgDf4AIBQ+ACAbsgAgFqoAICvCACAzRgAgHggAIBkOACAX9gAgJHgAIBQ2ACAVfAAgF+wFICMWACAyPgAgHP4AIB9+ACAePgAgGnoAIAy+ACAN4gAgDyQAIBk6ACAUPA8gIf4AIBVYABMUCgABDfQADhG6ACAS+AAgFXAAIBV+ACAePgAgHN4AICgAACAXwAAgEsAAIBQ",NX:"AACAyAAAgMgAAIDNAACAyAAAgMgAAIDSAACA1wAAgNIAAIDSAACA0gAAgNIAAIDSAACA0gAegMgAFIDDAACAyAAUgM0AAIDNAACAzQAegLkAHoC5ABSAzQAUgMgA0ljNAB4svmAUgMO4AICRUACAyAAegM0AFIDIABSAzQAegLkAAIC+ABSAwwAegLkAHoC+AB6AuQAegMgAFIDSAACAyAAAgM0AFIDNAACAzQAAgM0AAIDIAACAyAAAgM0AAIDNAACA0gAegM0ACoDNABSA0gAUgNIAHoDSABSAyAAAgM0AACjDAB5cwwAAgMgACoDNACiAyAAogMMAKIDIACiA0gAygNIAMoDNAB6A0gAegNIAAIDNACiA0gAegM0AKIDDAB6AyAAogNIAKIDIAB6AyAAegMMAKIC+AB6AwwAogMgAMoDIACiAuQAegLkACoC0AACArwAegK8AHoC0AOZ8pQAeCKoAMoC0ADKArwAogLQAMoC5ACiAuQAygK8AKICbAACAzQAAgM0AAIDSAACA0gAAgNcAAIDSAACA0gAAgNIAAIDSAACAzQAAgNIAAIDSAACA0gAUgMgACoDIAACAyAAegM0AAIDNAACAzQAUgLQAHoC0ABSA0gAUgMgAUGjNAAAYtHAegM3gAICbYB6AyAAegNIAHoDIABSAyAAUgMMAAIDDABSAzQAegLkAHoDDAB6AuQAegMgAAIDXABSAzQAAgNIAHoDSAB6A0gAegNIAHoDSABSA0gAegNIAHoDNAACA0gAegNIAFIDXAAqA0gAegNIAFIDNABSAzQAAgMgAAASlAB54rwAAgLkAFIDDACiAvgAogL4AKIDIACiAwwA8gMgAMoDIACiAzQAegM0AAIDIACiA0gAogM0AKIDDACiAyAAegNIAMoDNAB6AyAAegMMAKIC+AB6AzQAogM0AMoDNACiAuQAegLkACoC0ABSArwAogLQAFIC0ALSAqgAoBH0AKICbACiApQAogKoAKIClADKAtAAygLkAMoC5AACAzQAAgNIAAIDSAACA0gAAgNcAAIDXAACA0gAAgNIAAIDSAACAzQAAgNIAAIDSAACAzQAUgM0AFIDIAACAwwAUgM0AAIDNAACAzQAUgLQAHoC0ABSA0gAUgMgAMnjNAAAIwxAegMhAAICqCB6AvgAegM0AHoDIAB6AyAAegMgAAIDIABSAzQAegLkAHoDDAB6AuQAogMMACoDXABSAzQAAgNIAHoDNAB6AzQAegM0AHoDSABSAzQAUgNIAHoDIAACA1wAKgNIAFIDXAAqA0gAUgNIAHoDSABSAyAAAYM0AFCSvADKAyAAUgMgAHoDIAB6AyAAygMgAHoDSACiAwwAogL4AMoC+AB6AwwAAgL4AKIDDACiA1wAogNIAMoDIACiAyAAogNIAMoDNAB6AyAAogMMAKIC5AB6AyAAogMgAMoDIACiAvgAogL4AHoC0ABSAtAAogLQACoC5AJaArwAoBG4AMoCRACiAqgAogK8AKIC5ADKAyAAygMMAMoC5AACAyAAAgNIAAIDSAACA0gAAgNcAAIDXAACA1wAAgNcAAIDSAACA1wAAgNIAAIDXAACA0gAUgNIAFIDIAACAyAAUgNIAAIDSAACAzQAUgLQAFIC5ABSAzQAUgM0AFIDIAAAEqgAegL4AHoCvAB6AyAAegNcAHoDSAB6AyAAegMgAFIDDABSAwwAegLQAHoC+AB6AvgAegMMAFIDXABSA0gAAgNcAFIDNAB6AzQAUgM0AFIDNAB6AzQAUgNIAFIDIAACA0gAUgNIAFIDNABSAyAAAgMgAFIDSABSAzQAebMgAABSvACiAzQAAgNIAHoDXAAqA0gAygNcAMoDcACiA0gAogNIAKIDNACiAzQAAgM0AKIDSACiA0gAAgNcAKIDIACiAwwAogNIAKIDXAB6A0gAogMgAHoDDAB6AzQAegNIAKIDSAAqAwwAogMMAFIC5ABSArwAogK8AHoDDAOaAvgAoBIIAHoCvACiAuQAygLQAMoC5ADKAwwAygLQAMoCRAACAzQAAgNIAAIDNAACA1wAAgNcAAIDXAACA1wAAgNIAAIDXAACA1wAAgNcAAIDSAACA0gAUgNIACoDDAACAwwAUgNIAFIDSAACA0gAUgLkACoC+ABSAzQAUgNIAWoDIAAAEwwAKgL4AHoDNAB6A1wAegNIAHoDSAB6AyAAegM0AHoDIAACAyAAegLkAHoC5AB6AvgAUgL4AHoDXAB6A0gAAgNIAFIDSABSA0gAUgM0AHoDIABSAyAAegNIAHoDNAACAzQAAgNIACoDNABSA1wAUgNwAFIDSAB6AzQAUfMgAAASlACiAzQAKgNIAFIDXAACA0gAygM0AKIDXACiA1wAogM0AKIDDACiAzQAUgNIAKIDSAB6A0gAAgNcAHoDNACiAwwAogNcAKIDXACiA0gAogMgAHoDNAB6AzQAogNIAMoDcAACAzQAogMMAKIC0ABSAyAAAgMgAMoDDAAqAvgAABKUAKIDDAB6AyAAogMMAKIDDADKAvgAygL4AMoC+AACAyAAAgNIAAIDNAACA1wAAgNcAAIDXAACA1wAAgNcAAIDXAACA1wAAgNcAAIDSAACA0gAKgNIACoDDAACAyAAKgNIACoDSAACA0gAUgLkAAIC5ABSAzUAUgNKoAIC5mAAQvggodMMAKIDNAB6A0gAegNIAHoDNABSAyAAegM0AKIDIAACAzQAegLQAKIC+ACiAwwAUgMMAKIDXABSA0gAAgNIAHoDSABSA0gAUgM0AFIDIABSAyAAegM0AHoDNAAqA0gAAgNIAHoDNABSA0gAegM0AFIDSACiAyAAUgM0AAASvAB6AwwAogNIAFIDSAACA0gAygM0AMoDXACiA1wAogM0AKICqACiAyAAegM0AMoDSAB6A0gAAgNcAKIDNACiAwwAogNIAHoDXADKA1wAogMgAHoDNAB6AzQAegNIAKIDXAACA0gAegL4AHoCvAB6AwwAAgM0AHoDDAACAqgAABJsAHoDDACiAwwAegM0AHoDIACiAwwAogMgAKIDDAACA0gAAgNIAAIDSAACA1wAAgNcAAIDXAACA1wAAgNcAAIDXAACA1wAAgNIAAIDSAACAzQAAgNIAAIDIAACAyAAUgNIACoDSAACA0gAUgLkACoCvABSAzVAUgM3wAICbyNwcrygAYL4AHoDNAB6A0gAogNIAHoDIACiAzQAegMgAKIDIAACAzQAUgLQAHoC5ACiAvgAegMMAKIDXADKAzQAAgM0AAIDSAAqAzQAUgM0AFIDIAB6AyAAegNcAHoDNAACA0gAAgNIAFIDXABSAyAAUgLQAHoDSACiA0gAUgM0AAASqAB6AvgAegM0AKIDSAACA0gAogMMAKIDXACiA0gAogNIAKICvACiAyAAogM0AMoDXAB6AzQAAgNIAHoDSAB6AwwAegNcAKIDXACiA1wAogMMAKIDSACiA0gAegNIAMoDcAACA0gAegMgAFIC+AB6AwwAAgMgAFIC+AB6AvgAABK8AHoDIAB6AwwAegM0AHoDIACiAyAAegMgAFIDDAACAzQAAgNIAAIDNAACA1wAAgNcAAIDXAACA1wAAgNcAAIDXAACA1wAAgNIAAIDSAACA0gAAgNIAAIDIAAqAzQAUgM0AAIDSAACA0gAUgLkAFIC0ABSAyDAUgNKoAIClmJYwpRgAUL4AKIDIAB6A0gAogNIAMoDNAB6AzQAegM0AKIDIAACAyAAUgK8AHoDDACiAwwAegL4AKIDSACiAzQAKgNIAAIDSABSAzQAAgNIAFIDNAB6AyAAegNIAHoDNABSA0gAAgNIAHoDSAB6AzQAAgKoAHoDNACiA0gAegMgAABCvABR0uQAogNIAKIDSAACA0gAogM0AMoDSACiA0gAogM0AKIC0ACiAwwAogM0AKIDSAB6A0gAAgNIAKIDSACiAyAAogNIAHoDXACiA1wAogMMAKIDSADKA0gAegNIAKIDXABSA0gAegMgAHoDIAB6AwwAAgM0AFIC+AB6AvgAABKoAHoDDAB6AwwAegM0AHoDIACiAyAAegMgAFIDIAACAzQAAgNIAAIDSAACA0gAAgNIAAIDSAACA1wAAgNcAAIDXAACA1wAAgNcAAIDNAACA1wAAgNIAAIDIAAqAyAAUgNIAAIDSAACA0gAUgLQAFIC0AB6Aw4gUgNLQCoC+UABAkQAAPIwAKIDDAB6AzQAogNIAKIDIACiAyEgegMiAHoDDSACAwwAegLQAHoC5ABSAwwAUgMMAMoDNAACA0gAegNIAAIDSABSAzQAUgM0AHoDNABSAzQAUgNIAHoDNAB6AzQAUgNIAHoDSABSAyAAAgKUAHoDIAB6AyAAegMgAAByvAB5otAAUgNIAKIDXAACA0gAogL4AKIDSAB6A0gAogNIAKIDIACiAyAAegM0AHoDSAB6AzQAAgNIAHoDSACiAyAAogNIAHoDXACiA1wAegMgAKIDNADKA0gAegM0AKIDSAB6A1wAUgM0AKIDIAACAwwAAgMgAAIDIAACAwwA8BLkAFIDDAB6AwwAegMMAHoDNACiAyAAegMgAHoDDAACA0gAAgNIAAIDNAACA1wAAgNIAAIDXAACA1wAAgNcAAIDXAACA1wAAgNcAAIDSAACA0gAAgNIAAIDIAAqAwwAUgNIACoDXAACA0gAUgL4AFICvAB6Aw3gegNK4AIC+UABUvgAALKUAHoDIABSAzQAegM0AKIDIADKAw4AegMP4AIClgAqAvgAegLkAHoC0AB6AvgAUgL4AKIDNUACAzYgAgMhQAIDNAB6AzQAegMgAHoDNABSAyAAUgNIAKIDNABSAzQAAgNIAFIDSABSAzQAAgMgAFIDDAB6AyAAegMMAACy5AB5UpQAegNIAHoDSAACA0gAogM0AMoDSACiA0gAogNIAKIDNACiAwwAogMgAAIDSAB6AzQAAgNIAFIDIACiAyAAogM0AKIDXADKA3AAegL4AKIDDADKAzQAogMgAKIDSACiA1wAAgM0AHoDIAACAwwAAgM0AAIDDABSAvgDcCKoAFHi5ACiAwwAegM0AKIDNACiAyAAUgMMAHoDDAACAzQAAgMgAAIDDAACA0gAAgNIAAIDSAACA1wAAgNcAAIDXAACA1wAAgNcAAIDSAACA0gAAgNIACoDIAAqAyAAAgM0ACoDSAACA0gAegMgAFIC0ABSAuZgKgMj4HoDIUABowwAAGJYAHoDIAB6AyAAAgM0AKIDIQB6AyOAegMP4AIClwACAr1gegLQAHoC5AB6AtAAegL4AMoDIgAqAyPgAgJaAAIDNABSAzQAegMgAFIDIABSAyAAegM0AHoDIAB6AzQAAgM0AHoDSAACAyAAAgMgAFIC5ABSAyAAegMMAADy0ABREqgAogM0AHoDSABSA0gAogM0AgoDSADKA0gAegNIAKIDNAB6AwwA8gMMAAIDSACiAzQAKgNIAAIDSACiAzQAogM0AKIDXACiA1wAKgL4AMoDDACiAzQAegMgAMoDNACiA0gAAgM0AKIDIAACAvgAAgMgAAIC+AB6AvgAAGL4AHmy+AB6AwwAegM0AHoDNACiAyAAegMMAHoDIAACAzQAAgL4AAICqAACA0gAAgM0AAIDSAACA1wgAgNdAAIDXGACA1wAAgNcAAIDSAACA0gAAgNIAFIDIAAqAyAAAgMgAFIDSAACA0gAKgMgAFIC5AB6AuVgAgMOAAIDIKAB4yAAACLQAAIDIACiAyEAAgMMoKIDNWACAw9gegMPYAIC5+ACAkXAAgL44KIC0cB6ArzAegLQAHoC0aB6A0vgAgIKQAIC0IBSAvgAegMgAFIDIAB6AyAAegM0AFIDNAB6AzQAAgM0AHoDNAACAzQAUgM0AFIC+ABSAwwAegLkAHky+AB40mwAegM0AHoDNACiAzQAogNIAKIDSADyA0gAegNIAMoDIACiAtAAygMgAAIDIAB6A0gAegNIAAIDSADKA0gAogM0AKIDXACiA1wAUgMMAMoDNAB6AzQAegM0AKIDNACiA1wAAgNIAKIDIABSAvgAUgMMAAIC5ACiAvgAAJLkAKFy5AB6AvgAogMgAKIDNACiAyAAogL4AKIDDAACAyAAAgMMAAICqAACA0gAAgMgAAIDNAACA12AAgNLgAIDSeACA0gAAgNIAAIDSAACA0gAAgMgAFIDIAAqAwwAAgMMAFIDSAACA0gAAgM0AHoC5AB6AuQAAgLQAAIDDADKAvgAABKoAAIDIUCiAw+AAgK+QHoC0qACAr/gAgKXgCoCl+ACApYAAgL6IHoCv+ACAlngogLkACoC0SB6A0ugAgKDIAICloBSArwAUgMgAFIDIAB6AyAAUgM0ACoDNACiAyAAKgMgAHoDNAAqAyAAKgMgAFIC+AB6AwwAegLkAHly+ABQkpQAegM0AHoDNACiA0gAygNIAMoDNAEaAzQAogNIAHoDIAB6AvgAogNIAAIDIAB6A0gAegNIAAIDSACiA0gAogMgAKIDXACiA1wAegMMAKIDNAB6AzQAogMgAHoDNACiA1wAAgNIAHoDIABSAwwAUgMgAAIC+ACiAvgAANL4AKEy5AB6AvgAegMgAKIDNACiAyAAogL4AKIDDAACAvgAAgMMAAIDDAACA1wAAgM0AAIDNAACA0kAAgNKIAICCUACAzQAAgNIAAIDSAACA0gAAgNIACoDNABSAwwAAgMgAFIDSAACAzTAAgMh4FIC0aB6AuWgAgKUoAIC+GAqAyAAABL4AAIC+SCiAvvAAgIegAICb0DKAtPgAgILYeICM8ACAjJgAgL5wCoC0+ACAh4gogKUAHoC0OCiA0sAAgLnwAIB9uACAghgAgMgACoDIAAqAyAAegM0AAIDNABSAyAAAgM0AAIDNAB6AzQAKgMgAAIC+AB6AwwAogLkAHnDDAAAUmwAegMgAHoDNAB6A0gAygM0AKIDNACiAzQAogNIAKIDIACiAuQAogM0AHoDIACiAyAAegMgAAIDNACiAzQAogM0AKIDSACiA1wAegMMAKIDIAB6AzQAogMgAKIDNACiA1wAAgM0AKIDSABSAvgAKgMMAAIDIACiAvgAAQLQAHkC5AB6AvgAegMgAKIDIACiAwwAogL4AHoDDAACAvgAAgL4AAIC0AACAzQAAgNIAAIDNAACA0gAAgM0AAICgAACAyAAAgM0AAIDSAACA0gAAgNIAFIDIABSAvgAAgMMAFIDNABSAzVgAgMj4AICWsB6AoPgAgLlwMoC5uHiAvoAADL4AAHS5MCiAvpgAgK94AICWqFCAquAAgKW4AIB98ACAc7gAgL5gAIC5+ACAkaAogJsAHoC+IACAzcgAgMPQAICHwACAeCgAgMgACoDDABSAyAAegMgAAIDNABSAvgAUgM0AFIDNABSAyAgegL4AAIC5ABSAvgAegLkAHoDIAAAErwAogMgAHoDDAB6AzQAogNIAKIC+ADKAzQAogNIAKIDNAB6AtAAygMgAKIDNACiAyAAUgM0AAIDSACiA0gAogMgAKIDNACiAzQAegL4AKIDIAB6AzQAogMMAKIDNAB6A1wAAgM0AKIDIABSAyAAUgMMAAIDNACiAwwAAUKoAHjS5AB6AwwAegMgAKIDIACiAwwAogL4AHoC+AACAvgAAgLkAAIC0AACAvgAAgM0AAIDNAACA0gAAgNIAAIClAACAuQAAgM0AAIDSAACA0gAAgM0AAIDNABSAvgAAgMMAFIDNAB6A0lAAgM3wAICbwB6AqvAAgLSAFIC5+B6AvpgAHL6AAGSqSCiAvgAUgLRQZIB9oACAlvAAgKX4AICC+ACAbsgAgK9IFIC56B6AkbgegJEQHoC0CBSAzagAgMP4AICH8ACAeFgAgMMAFIDIAB50yAAebM0AAGTNAB5YvlAUUL54FEi+aAo8vqgUNKpgACilABQcqgAoFK8AHgivAAAEoAAegMMAHoC+AB6AzQAogM0AKIC5ADKAyAAogM0AKIDSAB6AtAAogMgAFIDNACiAzQAegM0AAIDSAB6A0gAegMMAFIC+AB6AwwAegL4AHoC+AB6AvgAogMMAKIDDAB6AwwAAgL4AHoDIAB6AwwAKgMMAAIDIAB6AvgAKXLQAHiS0AB6AwwAegMgAHoDIAB6AwwAogL4AHoC+AACAyAAAgMMAAIDDAACAwwAAgM0AAIDDAACA0gAAgNIAAIC+AACAvgAAgM0AAIDNAACAzQAAgM0AAIDIAAqAvgAUgLkAFIDDABSAzUAAgMjoCoCl0B6Am+gUgLmIHoCv+ACAw6AAMLn4AFRfeCiAmwAefLloAHCM+B5om6BQXKrgAFSg0ABMlrgAQKooKDiqYAAsgkgUJJsAKBigAAAQr5AABL7AAASlgEYEqjAABK8AAASqAAAIrwAAFLkAFBy5AAAotJAeNJb4CjxzeABIm8gAUH1wRlxkAABoqgAAcKoAFHjDAB4ErwAogMgAHoC+ACiAzQAegM0AKIC0ACiAzQAygM0AKIDNAB6AtAAogL4AKIDNACiAzQAogM0AAIDSAB6AzQAegMgAAIC+AB6AyAAegMgAAIDIAACA0gAAgNIAAIDSAACAzQAAgNIAAIDXAACArwAUgLkAAIC+AACAuQAAbLkAHhi0AB6AyAAKgMgAHoDIAB6AzQAogMMAHoC5AACAyAAAgMMAAIC+AACAyAAAgMgAAIDDAACAzQAAgM0AAIC5AACAtAAAgM0AAIDNAACAzQAAgM0AAIDIABSAwwAUgL4QFIC+ABSAw2AAgLlgAIClUAqAoJgogKq4KICl+ACApagUSKDQAARkcAAElgAACJsoABCHcAAYh1BQJJs4WiyvKHg4qhgyQKoAMkygAG5YoAAeYKAAFGy+ABR0uRAefMOAFICg6AqAgpgAgLkAAIDDAACAwwAAgMgAKIDNCACAyKgogIzgAIBfiHiAlihGgIcAPIBzAB6ArwAegL4AHoDDAB4UtAAebMMAHoDDACiAzQAegM0AKIC+ACiAyAAogM0AKIDNAB6AtAAegMMAMoDNAB6AzQAegMMAAIDNAB6AzQAogMMAAIC+AB6AzQAegM0AAIDNAACA0gAAgNIAAIDSAACAzQAAgNIAAIDXAACAwwAUgMgAAIDNAACAzQAKeM0AAAi0ABSAwwAegMgAFIDDAB6AyAAogMMAKIC+IACAwwAAgLkAAIC5AACAvgAAgLQAAIC0AACArwAAgK8AAIClgACAoKAAgKCAAICqAACAqgAAgKAACoCvAACAtEAKgK+4AICMcACAqtgAgHOYAIBpAACAtAgAgMioAICb4AqAvkgUgL4wKIC0CB6AqgAegLkAKIC5AB6AvgAegMgAKIDIABSAuQAegMMAFIDDAKCAvgAegKoAHoDIAB6AwxAUgMOwAICM8ACAgrAAgKoQAIDIAACAyAAAgMMAHoDIAACAyKgUgKr4AIBzqGSApQgAgJYAAIBuAACAuQAegMMAFIDIACgoyAAeWK8AHoC5ACiAwwAygM0AKIDIACiAzQAogMgAKIDNAB6AtAAegLkAMoDSAB6AyAAegM0AHoCqAB6AjAAegL4AAIC0AB6AwwAegM0AFIDIAACAzQAAgM0AAIDNAACAyAAAgNIAAIDcAACAyAAUgMgAAIDNAACAyAAKgNIAAAS5AB6AzQAUgMMAHoDDACiAyAAogMgAFIC5uAqAmzCWgMMACoDDABSAwwAegL4AMoDDABSAyAAUgM0IFIDIsACAtPgAgIKwFIC0CBSAwwAUgNIAFIDIAACAw1AUgMjwFICq8B6AuYgUgJFoAIB9AACArwgAgMOgMoCRyACAyEAUgMgAHoC5AB6AtAAegL4AHoC0AB6AuQAogMgAMoDIAB6AvgAogL4AHoDDAB6AwwAegLkAHoDIAB6AwwAegMM4AICC2ACAc8gAgKUoAIDIAACAyAAAgMgAAIDIAACAyJAegLn4AIC0sOaAoAiMgL4AAICRAACAtAAogLkAAIDDACg8wwAeRJYAHoCCACiAlgAogL4AHoC0OCiAvmAogMMQHoDDAB6ArwAogLQAMoC+ACiAwwAegL4AHoCvABSAmwAAgLkAAICqABSAvgAegMgAHoDIAACA0gAAgM0AAIDNAACAyAAAgMgAAIDXAACA0gAAgMgAAIDNAACAzQAAgM0AAAS0ABSAyAAUgMMAHoDIACiAyAAegMgAHoDD6AqAh0AegNIAFIDSABSAzQAUgM0AFIDIAB6AyAAUgMgAFIDImACAvvgAgIfAHoCvIBSAyAAUgM0AFIDIAAqAw0gKgMjwKICq4BSAqrgUgJYYAIB4ADyAuQAAgMMYAICCKCiAwwAUgMgAHoC5AB6ArwAogLkAKICvAB6AuQAogMgAKIDIABSAwwAogLkAHoC+AB6AwwAegLkAHoC+ACiAwwAegMMYAICHsEaAgrAAgJsoAIDDAACAyAAAgMgAAIDDAACAyIgegLnwAICqSKqApQAAgMgAMoDDAGSAvgAogMMAHoDIAChQyAAoNKUAKICCACiAkQAogL4AHoC+iDKAyPAAgKpIKIC+ADKAwwAygMMAKIDDABSAyAAAgL4AAIC+AACAqgAAgIcAAICWAACAuQAegMgAHoDDAACAyAAAgM0AAIDNAACAwwAAgMgAAIC+AACA0gAAgMgAAIDNAACAyAAAgM0AAAS0ABSAwwAUgMMAHoDIAB6AzQAegMgAFIDD+ACAfVAegNIAKIDNAB6A0gAUgMgAFIDIAB6AyAAUgM0AHoDNiACAvvgAgIzAHoC0GBSAwwAUgM0AFIDIABSAw0AAgMPgKIC50CiAoMgUgIyYAIBuMCiAuQAUgLkAAICHACiAwwAKgMMAFIC+ABSAtAAegLkAHoCqAB6AtAAogMgAKIDNACiAwwAegK8AKIC+AB6AwwAegL4AHoCvAB6AwyAegL54AICCaB6AkRgAgIwAKIDDAACAyAAAgMMAAIDIAAqAyGgUgLnQAIClWIKAhwAAgMMAAIDDAACAvgAogL4AKIDDAB5kwwAeHKAAHoCMACiAggAogLkAHoC+eCiAzbgAgJFAHoC0ACiAzQAygMgAKIDNABSAyAAAgL4AAIC+AACAyAAAgLQAAICvAB6AuQAegM0AHoDIAACAzQAAgMgAAIDNAACAwwAAgMgAAICMAACAzQAAgMgAAIDIAACAzQAAgM0AABCvAB50uQAegL4AFIDIAB6AyAAegMMAHoC++ACAc2AUgNIAHoDNAB6AzQAUgM0AFIDIAB6AyAAUgM0AFIDNeACAw/gAgJvQFIC0KBSAvgAUgNIAFIDIABSAwyAAgMPAMoC5yDKAltAUgJvwAIBaUIyAuQBagMMAAICWACiAvgAUgMMAHoDDAB6AtAAegLkAKICqAB6AtAAogMMAKIDIACiAwwAogKoAHoC+AB6AwwAegL4AHoClAB6Aw1AegL7wCoCRqCiAgggAgJYAHoDDAACAyAAAgMMAAIDDAB6AyAAAgLkwKIC0AACAeAAAgKoAAIC+AACAvgAAgL4AKIDDACh4vgAACKAAKICbAB6AfQAogLQAAIC+ADKAyBgUgKAAKIDDACiAyAAogMMAKIDIAB6AyAAKgL4AAIC5ABSAvgAAgL4A0oC+ACiAwwAegMgAHoDDAACAyAAAgM0AAIDNAACAyAAAgMgAAICvAACA0gAAgMMAFIDIAACAyAAAgM0AChylAB5ouQAegL4AFIDDAB6AyAAegLkACoCv4ACAh2gUgM0AHoDSAB6AzQAegM0ACoC+AB6AyAAUgM0AHoDNMBSAw2gUgLlQCoCqAB6AuQAUgM0AFIDDABSAvgAAgLlwMoC+0DKAguAegIz4AIBpYGSAtAAAgKoAAICbAB6AwwAegMgAHoDDAB6AuQAegLQIMoCqCB6ArzAogMMAKIDIACiAwwAegKoAKIDDEB6AvjgogL5AHoDNACiAwzgegL7QMoCqsCiAqigAgLlQHoDDUACAwwAAgL4AAIDDAB6AwwAAgK8AFICgACiAtAAegLkAKIDDAACAvgAAgK8AHoC+ABSAuQAABJsAFICqACiAfQAygK8ACoC5ACiAyABGgMgAKIDDACiAyAAogMgAKIDIAB6AwwAegMMAAICqAACAlgAygIwACoCHACiAtAAegMMAHoDDAACAyAAAgMgAAIDNAACAyAAAgMMAAIC+AACAzQAAgM0ACoDIAACAyAAAgM0AFCyqABRcrwAegK8AAIClAB6AqgAAgK8AAIDDmACAoFgUgM0AFIDNAB6AzQAegM0AFIDDAB6AwwAUgMgAHoDIAB6AwwAUgL4AHoCvABSAuQAUgM0AAIDIABSAuQAAgLkgMoC5yCiAbvAKgJH4AIBkcHiAqgAogL4ACoC+AB6AwwAegMMAHoC5OBSAvqAegK+wKICqkB6AqtAogMOgHoDDSCiAvgAAgKAAKIC0cB6AueAogJbYHoB4cFqAuZi0gKXwZIClqFCAjJCggK/wAIBuwACAhyAegLkAHoCRAACAmwAKgJEAHoCRACiAvgAegL4AFIDIAB6AvgAAgNIAHoDIAB6AvgAABKoAFIC+AB6AhwAogK8AFIC+AB6AuQBagMgAMoC+ACiAzQAogMgAKIDIABSAyAAegMMAAIC0AACAkQAUgGkAAIBzAB6AoAAegL4AHoDDAACAmwAAgMMAAIDIAACAwwAAgL4AAIC+AACArwAAgMMAFFjDAAAotAAABKoAKBSlAB5grwAegMMAHoC5ACiAuQAUgLkAAIDDAAqAyAAUgM0AFIDNAB6AzQAegM0ACoDDABSAwwAUgMgAHoDIAB6AwwAKgMMACoCvABSAuQAKgL4AAIDIABSAvgAAgLkQHoC+sBSAbvgAgIL4AIBzgACApQAAgL4AMoDDAB6AwwAUgMMACoC5UB6AvvAKgKD4AICH+ACAkegAgKr4AIC5cCiAuQAKgKAAFIC0YB6AtMAAgJGwAICRoACApfAKgJHwCoCbsACAc4AegKX4AIBu0ACAeDAKgLkAHoCbABSAhwAUgKUAAICMACiAwwAegL4AFIDDAB6AwwAKgNIAHoDIAB6AwwAeFKoAHnC+ACiAjAAogLkAHoC5AB6AuQBGgMgAAIC5AB6AyAAygMgAKIDIABSAwwAegL4AAICvGACAqhgAgJEQAICWAAqApQAegL5QKIDDcACAh1gAgL4AAIDIAACAyAAAdL4AAESbAAAYmwAABL4AACSvAFBQtAAAgL4AFIC0AB6AtAAegL4AHoC5ACiAuQAUgLkAAIDDAACAzQAUgM0AHoDNAB6AzQAegM0AFIDIAB6AvgAegMgAHoDIAB6AyAAAgMMAFICvAAqArwAUgMMACoC5AAqArwAAgLQAHoC5oACAgvgAgIxwAICMwACAjEgAgK8AFIC0AB6AuQAUgLkACoC+OB6AueAegKD4AIBz+ACAlvgAgIL4AICvgB6AuQAKgKUYFICvIBSApSAAgKoQFICgiACApfgAgIewFICgmB6Ah2gKgKr4AIBu6ACAbkgAgLQAFIClAB6AcwAegKoAAICHACiApQAegLQAFIC+CBSAvhgKgMgYHoDIIB6AuSgeJK84Hly0QB6AjEgegKVoKICvWDKAvgBGgMMACoC+AB6AwwAogMMAHoDDABSAvmgegL6oFICluBSApbgAgH2oFICCGACAkQgUgL6oFIDD+ACAS6gAgLkwAFC5AAAIoAAeCKoAljSvAB5kwwAygM0AHoC+AACAzQAAgMMAHoCqAACAtAAAgM0AHoC+ACiAuQAUgLQAAIDDABSAzQAUgM0AHoDNACiAzQAegM0AFIDIAB6AvgAegMgAFIDIAB6AyAAAgMMAFICvABSArwAKgLkACoCvAAqAtAAAgLQAHoC0SFqAeGAAgH1YAICboCiAfTgAgLQAKICvMCiAtDgegLQACoC0KB6AtMgygKXwAIB44ACAltgAgJv4AICveB6AtIAUgKXAFICgyBSAlsAKgKBAAICWYACAh+gAgHPwCoB4+BSAblgAgH3wAIBp+ACAaWAAgKpgFIClcBSAaXgegKqAAICHSCiAh4gegKWAboC5qB6AubgogL6wKIC5yBSAr9AUQJHgHjyb6B6Ac6gegJv4FIB4qBSArzgogL5AAICqGBSAw1gogMNoHoDDaB6AvoAUgLn4AICg8ACAh/AAgFWoCoBkGACAeAAegMOIFIC+yACAX9AAgJa4ABCHIAB0vgAAgMgAAIDDACiAyAAegM0AFIC+AACAzQAAgMMAHoCvAACArwAAgMMAKIC+ACiAtAAUgLQAAIC+ABSAwwAUgM0AFIDNAB6AzQAegM0AFIDIAB6AwwAUgMMAHoDIAB6AyAgAgMMACoC0AAqArwAAgKoAAICvAACArwAAgLQgHoCvgKCAeLgUgHOoAICMsGSAVVgAgJE4RoCguCiAfcg8gG4wCoCgMBSApVgogK9YAICb4ACAoPAAgJvgAICgkCiAqogUgKX4AIBk8ACAZNgKgGSYAICH+ACAWvgAgFD4AIBf+ACAWtAAgFXIAIBpsCiAZPAAgG74AIBk2DyAbvgAgGn4AIBugAqAWvAAgGnIvoBQ+ACAUPAAgEvIKICR+ACAc/gKaFr4FBRa8BSAX5AogJvwFIBkuCiAh8gygJbgAIBugCiAvvAegLTwCoBa4ACAfXAUgL74AIBz4ACAZFAAgF8QeICgAFqAmzgAgKWQvoCv4ACAZOAAgFrAABhpKABszQAAgNIAFIDDAB6AwwAegM0AFIC5AACAyAAAgMMAHoC+AACAtAAAgMgAKIC+ACiAuQAKgLkAAIDIABSAwwAUgM0AHoDNABSAyAAegMgAFIDIABSAvgAegMMAFIDNYB6Aw7AAgKpwFICvABSAqgAAgKoAAIC0CACAqlgAgKBoFICg6AB0bvgAdFrgCoBu8ACAVaBkgIyoAIBz6ACAZPgAgFp4ZICH0ACAguAAgF/YAIBf8ACAZPgAgEbYAIBG+ACAWvgAgFCgAIBG2ACAbphugFr4AIBp8ACAZMgKgFrAAIBpyACAX/AAgHPoAIBk4ACAVdgAgFrgAIBVwDyAVcgAgFX4AIBk+ACAX/gAgFrYAIBVwACAS7AAgEugCoCb+ACAjPgAfFD4AAhQ4ACAX3gegKXAHoCCoB6Ar9AygJv4AIBViBSAr6AKgKWQFIB9aBSAX+gAgF/wAIBk8EaAVVB4gK8AqoC0CLSAm6gKgLn4goCggACAafgAgFXgACBagABguXgAgMMAFIDDAB6AyAAegM0ACoC0AACAvgAAgL4AFIDDAACAtAAAgM0AKIDDAB6ArwAUgLQAAIDDABSAwwAUgM0AFIDNAB6AyAAUgM0AFIDIABSAuQAUgL4AFIDNaB6AzfgAgJaQHoCvAAqApQAAgKqIRoCgqKCAeOAeBGn4AIBa+ABIX/gAPFX4yIBa+IyAUPgAgGT4AIBf4ACAaeAAgG74AIBVuB6AWvAAgGTgAIBa4ACAS+AAgFXYAIBL+ACAVegAgEvoAIBQ8ACAX7iMgF/wAIBa+AqAX+gAgFX4AIBV+ACAVfgAgFX4AIBp+ACAX7gAgHiwCoBpeCiAc8gAgGS4AICHmACAc+AAgGmgWoBuyACAWpgKgF+4AIC08ACAafgAgGSwAARQ+ACAWrgegKAwHoClSB6Ar7gKgKD4AIBViB6AqrgegJuoAIBVcG6AePAAgF/wAIBu8CiAVVC0gLkA3IC5AHiAr4AAgL6gMoCl+ACAZPgAgGnoAChf+ABYfcgAgKAgCoC+AB6AwwAegMgAFIC0AACAuQAAgL4AFIDDAB6AvgAogM0AKIDDACiArwAUgLQAAIDIABSAyAAegMgAHoDNAB6A0gAegM0ACoDIAB6AuQAegMMAFIDDYBSAzfgAgKCgHoCvABSAmwgAgKqoHoCg8ACAbtAUBFX4AIBQ8ABQRvgANEboAIBQ6ACARvgAgEv4AIBpyB6AWvAUgFr4AIBQ8ACAS/AAgEvwAIBQ+ACAS/gAgEbgAIBL+DyAUPAUgFrwAIBG+ACAS7gAgG6oAIBawDyAc9gAgF/4AICH2ACAeHgKgGR4AICCwACAaagUgFW4PIBVuB6AZMBagFWwPIBayACAVfAAgFXYAIBfODKAeBAegIKggoBf8ACAVXAegIe4AARV4ACAVXAAgJuYCoBzyKCAc4gUgKCYUIBpyCiAfdgogF/gAIBp4AqAffAAgF/4AIBp+ACAWliggLQAyIDDAIKAvgDIgLlgWoC5+ACAbuAAgGngHjRf8ABMX9AAgH0oFIDDABSAwwAUgM0AFICvAACAuQAAgL4AFIC+AACAtAAUgMMAKIDDACiAtAAegLkAAIDDABSAyAAegMgAHoDIACiA0gAegM0AHoDNAB6AtAAegL4AHoDIUB6AzfAAgKqoHoCgCBSAoAAAgK+YAICl8ACAeMA8BF/4AIBk+ABcS/gAKFDoAIBG0ACAVegAgFDwAIBfoHiAVdAAgFXIHoBVsG6AS9gKgFDwFIBL+ACAUPBGgEv4PIBB+FqAS+gUgEb4AIBLwGSAaZCWgKD4MoBu+DKAWvgAgFroAIBa+ACAS9AKgFrgboCl+ACAjPgAgEb4AIBQ6CiAVfgAgFXoAIBL+ACAZPgAgFDwHoCHoIKAoJhugKWggoBuYDyAghAygJaQRgRpoFCAeMAAgHi4AIBk0KqAeNAogJHQgoBz8KCAZMgogFrIAIBk8ACAc/gAgFDgCoBp+FCAX3iCgKBQloDDALSAvmg8gL6IoIC+yAqAjPAAgGn4ADxp+ABEUOAAgHM4FIC+ABSAwwAUgM0AFICvAACAtAAAgLkAHoC+AAqAtAAAgK8AHoC5ACiAvgAegMMAMoDIAB6AzQAegMgAFIDNAB6AzQAegM0AHoDNABSAuQAegMMAHoDDQB6AzeAAgLS4HoCgGB6AlgAKgK+YAICq+ACAbsAABFrgAIBG0ABoafAAHEv4AIBQ+ACAS8AAgF/IAIBaoAqAkdgAgIKYKIBpkBSAZNgAgFX4AIBk+ACAZPgAgEvwAIBV+ACAS9AUgEvYAIBQ4BSAVegAgF/4AIBa8ACAUJAAgFCAAIBQeACAUNgygEvQKIBu8ACAh/gAgEb4AIBG8DyAZPhQgHj4AIBQ8ACAUOgAgFDQPICM+ACAh/gAgILgFIBaQACAkRiggGm4HgSCuACAc/gAgEboAIBL+ACAc/gAgGS4AIBp6ACAUKgKgFDwWoBL+AqAX/gAgEHQAIBz+ACAX/gAgFXAAICHMLSAoKBugF/4AIBp+ACAWvgAgHj4AEhz+AA4WvAAgGlICoC+AB6AvgAegM0AHoC0AACArwAAgL4AHoC+ABSAtAAAgHgAAIB4ACiAzQAogMMAMoDIABSAwwAegLkAHoDDAB6AyAAegMMAHoDDABSAvgAegLkAHoDDWCiAzfgAgK+YFICbCBSApQAUgLSIAICq+ACAeMgyCGT4AHxL+ABwVegAFEv4AIBL+ACAVXhugGT4AIBu+ACAafgAgHP4AIBL+ACAS9gAgFX4AIBp4ACAbvgAgEv4FIBz+ACAVYgogF/wAIBG0ACAZPAKgFqYAIBVgACAVUgAgFpQAIBVUACAVdAygEbwAIBk2ACAUOgAgEHgAIBB0ACAWtgogEvoAIBG6ACAVfgAgEvgHoBusACAc/gAgHjwAIBaSACAhxAAgIK4AAR9+AB8VfgAgFrwAIBQ8ACAUOgAgFD4AIBQ6ACAZNA8gGTwZIBV+ACAafgAgEbwAIBa6G6AVegAgEbIeIBVuFqAX+gAgFD4AIBG+ACAUPgAgFr4AFBf+AA0ZPAAgFpQAIClAB6AtAAegJEQHoCWKFqAviAAgMMAHoDDAB6AuQAAgKAAAICgACiAzQAogMgAMoDIAACAuQAAgL4AMoC5AB6AvgAKgLkAFIC+ABSAuQAegK8AHoC+MCiAw9AUgLTACoCbGAqAoAAegLSACoC0+ACAgtAyEGngAHBQyAB8X+AABFr4AIBQ+ACAVfgAgEboAIBa4ACAUPAAgEb4AIBQ+ACAUNgAgEawUIB48AqAjPgAgEuYFIBp+ACAWvgAgFXgAIBLmAqAbpgAgGTgAIBG6ACAVfAAgFX4CoBk+ACAVcBkgEv4AIBV+ACAUPAUgEv4AIBV6AqAUPgAgEHgAIBG0CiAX7AAgFr4AIBfcB6AbvBGgH3wWoBf0PCAjIjwgH2oUBBp6AB0VfAAgFW4AIBQ6ACAUPgAgEv4AIBL+ACAS/gAgFX4AIBQ6ACAZNgAgFXwAIBf8ACAc/gAgEb4AIBfyDJ0ZPgAaGTgAFxQ8ABMVfgAQFXgHjRa4AAoX+gAHGlAFICgAAqArwAAgHigFIB4yFCAtLAAgMMYHoC5AB6ArwAogLQAMoC0ACiAyAAogMMAMoDIABSAwwAAgL4AHoDIABSAyAAUgMgAFIDNAB6AyAAogL4AZIDDCCiAuXgAgL5wWoC5ABSAtAAKgKBoAIC50GSAkcgAGF/4AGxQwAqAadgABFXAAIBa+ACAX+AKgG74AIBL8ACAZPgAgFX4AIBQsACAWvAAgEZQUIB9UFCAh5BugJHYAICq8ACAZPgAgFD4AIBG8ACAUNg8gF/4AIBQ+ACAS/gAgEH4AIBQ8ACAS7gAgFD4AIBB6ACAS9gAgFrIAIBVyACAVeAKgFDoAIBQuACAPMgAgEHoCoBVcHiAffgAgF/ItHhfqDJweHAebG6YABha+B5cbqgAVGRwCkxV6ABIVdgoPFDoADhL8AAsUKgyKGTwUBxayFAYX7AKEFXIAARkuAAEZIAABFWoCgRVaDwQWrCCGFDQKChQ0AA0S+gAQFrwAExu4DIcZPgKaG5YHoC5ABSAuQgKgH2oCoBp+ACAqsgAgMMgHoCvAMiAtAAAgLkAAIC+ACiAzQAogMgAMoDIABSAwwAAgMMAHoDIABSAwwAegMMAHoDNAB6AyAAogL4AHoC+AB6AuQAAgL4AFIC5ABSAuQAAgK9oAIC58ACAjOAAJF/4AGBV+ACAZNAKBEv4AIBpgDyAgoBagJv4AIBL8ACAS/gAgFD4AIBa+AqAX7AAgFBgAIBaaACAacBkgIL4AIB96BSAWvgAgEbQAIBL2ACAS+gygFDwAIBV8ACAS+gAgEboAIBG4ACAVbBagFC4AIBV+CiAX+gegFqwFIBawACAePgAgHPwAIBkcACAWuAAgFCwHjRVoAoEaYAKBF9wMghVuAAUabAAGFqYABxpyAAoX6AKLHPIADhp4AA8VegeRFD4AExL6ApUPNgAXEb4AGBVwGRsX9gecFCoAIBV8ACAWrhugHjIFIBz8ACAafgAgFD4AIBL0AqAS8AKgGT4AHBp4AAUX/AAgFVoHoC0ABSAtAAUgIJQAIBkYB6AlkgAgL4AHoC0ACiAtAAegLkAHoC0ACiAyAAegMgAKIDIABSAvgAAgMgAFIDIAB6AyAAUgMMAFIDNAB6AwwAegL4AHoC+AB6AuQAAgL4AFIC5ABSAuQAAgLR4AICv+ACAaeAAKFD4AFhV+ACAUPAABEv4AIBQ4KCAS/iCgEvgAIBL4ACAS+AAgF/wAIBQ+ACAULAegH2oAICCwFCAWqgUgHPIAIBVyB6AgvgAgGTgAIBa4ACAfXgAgIewRoBzqCiAUJAAgEGYPIBLoACAVZgAgFDwAIBa0ACAZNAUgH3wAIBz4ACAgvAAgFDgAIBu+ACAVfgANFqoFCRk4ACAWqgygF9oboBf+ACAVdgAgG7wACx42ABYS6gKgIzQAIB48ACAUOgAgFX4AIBGwACAS7AygEZ4AICHuFCAh5gAgG7gAIBG8ACAX4iCgJGoAIBp8ACAX4iqgJH4AICC4CiAUPgAgGT4AHxz2AAIX/gAgFp4FICqAACAvgAegIcACoBLABSAhwAAgL4ACoC0ABSArwAKgLQAFIDDABSAyAAUgMgAHoDIABSAwwAKgM0AAIDNACiAwwAUgMMAHoDIAB6AyAAegL4AHoC5AB6AtAAKgL4ACoC5ABSAuQAAgLRoAICq4ACAjOgANF94glCHwFCAr+AABFrQHoBG0ACAWtgAgFXAAIBa+ACAUNAygFr4AIBL+ACAQZgogHigUIBuyACAVbgygF/ARoBa4ACAZPAAgEuoFIBz+ACAZPgAgFXgAIBL+ACAUOAogGT4AIBf+ACAZMgAgF/gAIBa4ACAULAygIegRoCg8ACAh/gAgFqYHoCW6AAkWtA8JFXwAIBL+ACAUPAAgFX4AIBQ8ACARvgAgG74ADhL+ABMS/gAgF/QAIBk+ACAVfgAgFX4AIBQ6ACAaeA8gGlYWoCl+ACAZOgAgFqwAIBVoACAfcBGgJHAAIBQyB6AWriCgIL4AICR4ACAS/gAgEv4AIBa0DIEWvgAgFWAHoClAAqAvgAUgJEAAIBpABSAfQAAgLkACoDDABSAwwAUgKoAHoC+ABSAyAAUgMgAHoDDABSAvgAUgM0AAIDNACiAvgAegL4AHoDIAB6AwwAUgL4AHoC0ABSAtAAUgL4ACoDDABSAuQAKgLRIAIC+0BSApeAAPFroUEhz8ACAlvgAEFr4AHRV4B6AjNgegIyIAIBz+ACARvgAgEHoAIBL6ACAQfgAgG74AIBu8ACAX8gegG74AIBu8ACAS/AAgFWQHoB98AqAaegAgF/YZIBB0BSAWqBGgHP4AIBfsACAX+AAgFX4AIBV6ACARtA8gIzgFICgwAqAbvgAcEvAUAyHkFA4brgKgHj4AIBV+ACAVegAgF/oAIBB0AqARuAAgEvwAEBQqG5AX/gAgG7QAIB9+ACAZPgAgFWoPIBzyIyAoLAAgIx4CoCWmACAZIAAgEuQAIBQ8ACAX/gAgFrIAIBB+ACAUMiMgG74AICW6ACARuAAgEvwAIBLyBQEX/gAgFCICoCgAAqAvgAAgJEAAIBfAAqAfQAKgLkAAIDDAB6AwwAUgKoAFIDIABSAyAAUgMgAHoDIABSAvgAegMgAAIDNAB6AuQAegL4AKIDDACiAyAAegL4AKICqUAqAtGgKgLl4FICleACApRAegLRAAICq4FqApfAAREb4ADxL+ACAS/gAGEb4AGhL8ACAVdAAgF/4AIBa0DyAffgAgFrwHoBf6ACARtAegH3oAIBf+ACAS9gegIL4AIBk2ACAc8gKgH2gRoB4yDKAeOAAgHjYAIA84ACAS9gAgG7gAIBLsACAVegAgHPoFIBL8ACAS6gKgILwAIB4+DJYZOgABFDgPFBQSACAaXhagJHQAICM0ACAWugAgF+4AIBu2BSAVfAAgEb4CkxQgBQ0eOAKgJHQAIBk0ACAX6gAgGnQPIBu+ACAafgAgFWoAIBpCG6Ah5gAgHioAIBa2BSAVfgogGTAHoBz2B6Am8hQgH34MoCR8ACAUPgAgEb4AIBGuAoEUPgAgFCICoCMABSArwAAgJYAAIBVAACAZAAAgK8AAIDDAAqAyAAKgK8AAIC+AACAwwAUgMMAFIC+ABSAvgAUgMgAAIDNAB6AuQAegLQAHoDDAB6AwwAegL5YHoCq8BSAtPgAgJv4AIBz2ACAeDgUgL6AqoC00BSAjOAATEb4ADhL8ACAUPAAJEH4AFxL+ACAS/gAgEbwAIBG8FqAafh4gFXQHoBz6ACAQagKgIL4AIBQ+ACAX/gAgGSwPIBV+ACAX/gAgFrICoBfyACAfdgAgHjgAIBL0AqAVdgygG7AAIBp4ACAaYgygH2gAIBa6ACAZHgKYJaQCjh42AAERtgycEvQAIBGeAqAfeAAgG7oAICRyACAUMA8gHN4eICg0GSAZPhagDz4AFhLuHgokcBugKr4AIBz2EaAbtgAgH2wMoBa8ACAX+BQgF+YHoCCoFqAlpBkgIzYRoBu+CiARvgAgFXIAIBz0CiAlsgogFX4eIBp+ACAUPgUgF/4AIBkoAAEVcAAHFqAtBiWIMgYuUCqGKoAABRuAJYUggB4FLkAABC5AAAQrwAAFKUQABSvSBQYuSAKGLkAKBy+AAqAvgAUgMgAAIDNACiAvgAegL4AKIC+AB6AwwAegLkgHoCvsAqAkfgAgHPwAIBk2ACAjFgUgLT4qoCg+ACAc/gAWEvwACxQ+ACAUPgAMEb4AFBQ+ACAS+gAgFX4AIBG0ACAPPgegFDwAHxV4AB0S+AAcFX4AHBp8Apwh/gAdDy4AHRG6BR0ZLgUfG7wAIBG4ACARuAAgFDIAIBz+ACAS/gAgF/YCoBfsABgc3goOHiAABSMmAAEkWgAGG7wAERk+ACARvgAgEH4AIBLkG6AqvAAgJH4AIBu6ACAadAAgGm4KIBQyG6ARrhugFD4AGRG+AAcVehagJGICoCgwAqAm/AegFXgPIBk+ACAZPAAgFXYAIBkwEaAoFhkgKCoZICgoACAZOAAgFqgAIBf2BSAaZAegHjoAIBQ+ACARvgAgFD4AIBVuAAIc1jIaKAYgmygiGRsueAobJuAAHBuiChwbggAcL4AAHS5AAB0uShQcLSYtHC+8G5sjHiqbMgACmjIAACAwwAUgMMAAIDDAB6AtAAegLQAKIC+ACiAuQAeeLQAKHC5eBRoc/gAXG6wClC0SABIuTAAPJuARjSWgAooc4gAHEbAHhRQsAAIQdAABEFoAARBqAAEUKAABEa4AARLyAAERuAoBFDYAAh40AAQUJA8FFCYFBRk2DwUacAAEEuYABBGyAAQZOAACFDQAARByAAERsAUBEHAAARVwFAERrAKBFpQFARzOAAceGgARJHgAGxVwACAUEgAgHNwFICH+ACAacgAgHOwAIBzyGSAadgAgF/YAIBayACAeLgKgG6gAIBz4AqAS9AogEbgAHBfuAoUVcBQgHOAKICgwB6AjOgAgHiYCoCC+ACAafgAgEawCoCRyAqAc8gAgF9IAICHWACAbvAAgIfYAIBV4ACAWtAAgIfYRoB4+ACAVfgAgEbwAIBB0AAUVfgAcGRgCoB4gAqAr/gAgJaoAIBVsACAZBgAgMMAAIC+AACAw0AAgLngCoCq+ACAoIAUgL4AAIDDAAAcrwAAFLQAbgi+AFAEuQAABKUYRgSbMIIEqiBuCK8wvhTDwKocm7AAKJvoUDS+uII8qiiWSKrQAFCgyABcX/hGaEbgFBhQ+AB8RvgAgEbYAIBBuACAVYgAgFDwAIBV+ACAWuAAgG6oAIB4wB6AZPgAgEv4AIBfqDyAkfAAgFXAAIBQyBSAZPgAgF/wAIBL+ACAUPgAgFXoAIBG+ACARvAAgFXQPIB94BSAjLgAgIJAAIB4OAqAWpgAgHjgAIBV4ACAc6gAgJGoPICM2ACAbugAgFX4AIBVyEaAfdgogIKgCoCH4ACAS/AAgEvgAHxG0AAIS/AAgFDgAIBz4ACAZPgAgGTwAIBz4ACAc/gAgFWgWoCl6ACAbvgAgFBoKICCUACAfbgAgKCoAIBa6ACARvgAgG7QAHRu8ABsZPgAZF/wAFxGqAAYUPAAYGSQAICMWBSAtLAAgILQAIBQ6AqAVVAAgMMAAIDDAACAyDCqgLnQAIC08B6AkYAegL4AAIC+KABojDgAcJEw0ny5OL6AyKiMgLS4AICC0ACAkZAKgLRgKIDD8BSApdAAgKDYCoClgAqAmwAAgLSIAIC54ACAh/gAcFDQMhRQ+ACAVfgAgFX4AIBG+ACAbvgAgFqYAIB98ACAbqhagHjoWoB94EaAgqgygG74AIBQ2B6AbvgAgFX4AIBL2ACAabBGgJHgCoBp8ACAPPgAgEuwKIBp+ACAUPgAgFDQAIBaoACAVagAgEsoCoBzyFqAX+AAgFXoAIBB6ACAeKgAgHPQCoBk+ACAWuAAgFXICoBz+ACAS/AAgFqoMoB9yDyAh/gAgEH4AIBL0DwERugAcFq4KGhkuABcafAAUF+YCkh4+AA8S+AKNFXYCihu0AAgVbgAGFpQABBfaBQEZGgABHiIAARLoAAEUJAABEuwAAxLuAAUS8gUHFDQAChG2BQkVYAoTIxoAICleBSAr/gAgHPwAIBB+ACARlgUgL4AAIC+AACAwyi0gL7IAIC+4ACAkZAogLQAAIC+0ACAguAAgH2wHoCvSAqAyOgAgL74AIC58AqAr6AUgK8wHoDDyB6AuehQgL6wFIC0oCiAuQAAgL4AFIC5qAqAqvgAfFDAHgha+ACAQfAAgFD4AIBL4AqAX/AAgGn4AIBV6FqAbqhugHPAAIB9+ACAoMhGgF/gAIBLyACAS/gAgEH4AIBQ4B6AaZgAcGngCmxB+ACAQfgAgEvAAIBk8ACAS+gAgEbYMoBkSACAXwhagFAgPIBfqACAVagAdFDwAGhG+ABcX8goUHP4AEhQ4AA4VfgALEuoCiRauAAURsgACEvQAARQoAAEX7gABEGgAAQ8mAAIS7AAFFrAABxQYAAoVdAANFDYADxa4ApERuAUTFXoAFhL+ABgc2AUbJHgAHRV4ACAX7AAgEb4AIBL+ACAUOAAgFD4CoBf+ACAX/gAgEb4AIBf+BQsVdgAVIyoRoCbaB6AtPgAgG74AIA8+ACAUGgUgLkAAIC+AACAwxCggLmgKIC+sEaAoIAegLQAAIC+8ACAluAUgIywHoCgGB6Aw3gKgMNoHoC+UB6AjDAegHMgHoC+wB6AtNAAgLmgHoCvIBSAvgAAgL4AFIC0mBSAoPAAgGSwAARQ+ACAN/gAgEv4AIBL+ACAUPgAgFD4AIBL0FCAULiCgG64AIBkqACAS/gAgFD4AHxG4ChwRugAXFW4ABRQiBQEWrgoFFXIABhGqFoEUMgAHFCwABhG4AAUN8gACDzAAARBgAAEQVAABFCgCgRLsAAERrgAEDfAABhGyAAkQdAANF/YADxQ4ABIS/AAVEvwAGBV+DJsS/gAeEb4AIBQ4AAERvgAgFDYUICR0ACAePAAgG7QUICgWBSAm9gAgFrgAIBa+ACAVfgAgEvQAIBGsACAabgegJb4AIBV2AqAX+gUgEv4AIBL+ACAUOAAgFrwAIB4+ACAQfgAgEv4AIBV8AA4UOgATGTQAIB9YBSAqvgAgKD4AICH+ACAVXAUgLkAAIC+AACAvgCMgL4AAIDICBSAqgAegLQAAIC+aBSAm4gegK+IKICvEB6AyAAegMMAHoDDAB6AmwAegHMAHoDDMB6AvigUgMgQHoCvAAqAuQAAgMMAFIC0cACAh/gegJG4PARk+ABMRuAAQEbgFDhGyAAsS7gUJEFwABhQmG4QQcBkBFWIAARLyAAES5AABEaoAARGwAAQQcAAJEG4AFhVsFCAS4A8gFWIPIBVqACARvgAaEH4AGhL+ABwQfgAeFDYAIBG+ACAVYgAgGnYAIBB+ACAS/gAgEbgAIBG0ACARtAAgF/wAIBQ4ACAWtgAgFXYFICH+ACAPOAAgEHgAIBLyAAQRvgAdFDgAIBkyBSAaagAgH2wRoCqyAqAbqAAgHPwAICC8ACAS/gAgFDQZIBL+ACAUPgAgFDQAIBz2EaAgvgAgFXwAIBa+ACAWuAAgIfoZIB48B6AffgAgEb4AIBG+ABAUPgAQFrwAIB9SACAtGAUgLSYKIBzqB6AWkAUgLkAAIC+AACAwwDIgL4AFIC0AAqAqgAegK8AHoC+oACApfgAgJvQHoClKB6AwwAegMMAHoC+MCiApUgAgHMAHoDDAB6AvgAogMMAHoCvAACAtAAAgMMACoC0SACAh+AAgJGoAARkiII0QeAAPFroZEhV8ChUUPgAYEv4AGxL+AB0RuAAgEH4AIBa+ACAbvAAgEvgAIA38EaAQfgAgEHwAIBGyJaAS/gUgDzgAIBL+ACAS/gAgEa4AIBB2ACARuAAgEbYAIBLuACAZPgAgF/IAIBL+ACAX9gUgG6YCoBpuACAc7hGgGloPIB4mFqAkdg8gJbAZICW6ACAVfgAgEbQKIBpwDwYS/gAaFr4AICH2ACAgvAAgF/wCoCg8ACAVcAAgFXgWoCH0ACAUPgAgFrIAIBu+ACAX/gAgF/oAIBz2AqAeOgAgF/4AIBVmAqAboBkgJGoeIB48ACAbugAgF/YAIBp0ABMVeAAOF/oCoCCUB6AuXgUgKr4HoBk+B6AVVgUgLQAAIC+AACAwwAAgMMAAICbABSApQAegLQAHoC50BSAr/gUgGT4KIBaUCiAwwAegMMYHoC+uB6AtOgAgG5IKIDDAB6AuQAegL4AHoC0AAqAqgAUgMMAFIC5UACAkfAAgGSobgRf+ACAQfgAgEvgAIA8+ACAWvAAgFr4AIBQ8ACAVegUgEaYPICR+ACAaegAgFD4AIBV+ACAUIBkgH2wUIBVoB6AafAAgFXYAIBV+ACAWvgKgFX4AIBGyACAS+AKgEugHoBVwDyAbsgUgF+wboCHYAqAqjDSgK9AZIC0iACApYhQgKUIZICqYEaAoPgAgJv4AIBa8ACAUNBkgGmIAIB4gBQkVcgKXGT4AIBu4AqAkbgUgJu4MoCv+ACAUOgAgG74AIBu6ACAX/AAgHPoAIBa+ACAX/gAgFCoAIBa+AqARsgAgIKoCoBpYB6AlnCWgLSQZIC00ACAeIiqgGm4UICM+ABUULAKLF+4CoCHSB6AuXAegKX4HoBf+B6AUGAUgK8AAIDDAACAwwAAgMgAAIDDABSAqgAegK8AHoC5oBSAm6AegIKYHoCWQB6AvgAUgMMIFIC5sB6AtPgAgFpgCoC5ABSAvgAUgL4AFIC0AAqArwAegMMwHoC5SACAlvAAgGSwWghV+AB8S/AAgEHQCoBG4ACAS/gAgFX4AIBL0B6AX9AAgEbQFIB4+ACAX9AAgEvACoBf+ACAUNgUgG7gFIBQ6CiAafgAgDzoAIBQ+ACAUPgAgFD4AIBL+ACAQfgAgEuwAIBB0ACAVfgAgEuoWoCgIACAqpiCgKrgZICqyACAcyBQgKpAPICvaDKApfAKgKD4AIBQ8ACAUOgAgF/wAICbwAA0ZMgAUFqgAIBpyFqAoOAUgKWYUIC0mB6Ah+AUgIfIAIB94ACAWvgKgH3wAIBQ6AqAgvAAgFWYCoBa+ACAUOiggJa43ICHyG6ApfgAgH34AIB4+ACAS+AAgFD4AIBQ+ABcVeAUJFr4AIBkWB6AuWAUgKD4FIBp+B6AUHAUgLQAAIC+AACAvgAAgMMgRoDDUB6AuSgegLQAHoC0aB6AkSAegKAAHoC5ACiAwwAUgMMAFIC+mBSAr/gAgGl4FIDIAAqAyAAKgMMAAIC0WACAr2gAgIfQCoB4cG6Ac/AUgGmoeBRV+ABwRvgAgFrYAIBQ+ACAUPgAgF/wAIBG4ACAeKgAgHOYAIBf4ACAZOAAgFrwFIBk+ACAWvBGgH3IAIBkqACAc9gAgFC4AIB90ACAbtgUgIyQAIBG+ACAUPAAgFDQCoBLoDyAWsgAgEZoPICCkGSAm/BagH34AIB42ACAVYBGgKqwZIC5+ACAkeAAgIz4AIBQ+ACAUPgAgFDoAIBpmDw8ePgASFWgMoCM+CiApfAogIyoWoCv4ACAfeAKgFX4AIBQ0ACAgvAAgH3YAIBG+ACARvgAgEaYPIBp+ACAX5BugJtAoICquCiAh9gAgFrgAIBV8ACAVdAAgFD4AIBL+ABoX6g8GFWoAIBkSAqAtEAKgKWgFICRmAqAllAUgK8AAIDDAACAvgAUgMh4CoDI8ACAfYAUgK8AFIC0+B6AfVgegKAAKICvAGSAvgAUgL4AHoC0cBSAr6gAgIxoAICvWBSAtEAegKoAAICRqFCApfAAgJHoAIBfmACAfaAygH2IoBxV4ABkUOAAgFXwAIBV+ACAUPgAgFXwAIBV6CiAc8hGgJF4UIC5uACAqugAgJvQAICRkACAkfgAgIzwAIBu+ACAbuAUgF/YAIBk+ACAbqhagIJwWoCW4ACAVfAAgFDwAIBV8ACAVfAAgEuIRoCgwACAgsAAgGTwAIBf8DyAbohGgKXICoCWuAqAc6B4gJv4AIBk+ACAWrgKgIf4AIBf6ABIX+AAOEbwAIBu0DKAePgAgEvYUIBaqACAZNgAgFDwAIBLwACAVeAAgFX4AIBG+ACAQdAUgEawAIBQ+AqAX9iMgKXYWoCMwDKAgqAAgFCYAIBfuBSAabgAgFrQAIBV2Ap0ZMg8EGSQAIBfAACAtAAKgKoAFIClAACAtAAUgLQAAIDDAACAwwAKgMhwPIDN+ACAgogegLQAHoCvkBSAtDgegLkAKIC5ADKAuQAUgL4AFIC5AB6AuQgegK9oCoC++ACAqqAegKUAAICMSBSAlpAAgKDQFIB4qACAgvgegHjQHihf+ABYbvgAgFroAIBL+ACAVfgAgFrIAIBVwBSAVfAAgGnwAICH0IyAjOAogLT4AIClyACAh7gAgIyYUICHqAqAeNgKgG7YAIBf6ACAZNA8gGmIWoCb+ACAWtAAgFrAAIBpqACAVagogFCAWoCb0ACAjLgAgGTgKIBu4CiAeFgAgHiAKIBa6ACAWrg8gHP4AIBf8ACAabAAgHjgAIBVsABUX/AALEH4AIBL4CiAX+AKgG7gAIBp+ACAZPgAgEbgAIBV0AqAUOAAgFDwAIBG+ACAVfCqgEagtIBf+ACAVZgogKC4AICguEaAltAAgGl4AIBuuACAfeAAgF/IAIBzwAB8aXgABF8oMoBpGACAuQAAgKoAAICqAACAtAAKgK8AFIDDAACAwwAAgMhgHoDI+ACAh5gUgK8AHoCvABSAvgAegL4AKIDDABSAwwAUgMMAHoDDABSAyAAegL5gFIDD+ACAaagegH0IFICbAB6AoBAygMNoAIDDUACAr8B4gJH4ADRf+ABMVfgKgFX4AIBQ6ACAZPgAgHiwWoBfqB6AX7gogGTIAIBpyDKAeNAAgJvoAIB46ACAVchGgH0oAICMcACAc/gAgEbIAIBf+ACAUPgAgEH4AIBa8ACAQfgAgFX4AIBp+AqAVfAAgGn4AIBL8ACAVYgegKBQeICvQACAoJhGgILoAIBayEaAWvgAgF/4AIBQmG6Am5AAgJH4AIB9eEZgc9gKJFDgAIBL+ACAVYBQgHOoAIBpuACAUMAAgFX4AIBQqDyAWvgAgEv4AIBQ4AqAWvgAgGmYqoBVaHiAX0hagHhoyICCaNyAkXDwgIyYtICbuKqAr5hugH2ojIBQuHiAX6AABFXIZIB4kACAuQAAgK8AAIClAACAtAAAgLQAAIDDAACAwwAUgMg4PIDNgACAqlgUgKUAFICqAB6AtAAegL4AKIDDAB6AwwAUgMgAHoDIAB6AyAAegL5YHoDD+ACAabAogH0QHoCbAB6AoGBGgL64CoC+iJaAuch4gJvoAEBf+ABAWvgAgF/4AIBV6ACAX5AAgGTwAIB9yBSAZPgAgEboAIBk8ACAabhkgJaYAIBz6ACAVbiCgJGQKICRiEaAlqgAgGTgAIBa+ACAVfgAgEH4AIBQ0CiARugAgFWQHoCH+ACAZPBGgJb4AIBa+ACAUPgKgJFwboClAGSAoGhkgKCIHoBzyDyAffgAgFrwAIBLkDKAc1AUgH2gKICgsApsm7AAGFrICoBamAqAX3gAgFC4AIBacACAS+AAgFrwAIBfoFCAULgAgEbIAIBBcHiAWmC+gFWYgoBa8FqAVbjIgFXgAIBa+ACAX/gegFDIUICM8ACAoPAAgGTwAIBV6ACAVbgABFXQAIBamACAtAAAgK8AAICqAACAuQAAgLQAAIDIAACAwwAUgMgAWoDNAACArwAUgKAAHoCqAB6AqgAegL4AHoDDAB6AyAAUgMgAHoDIACiAwwAogMNQFIDD8ACAubgogKoYHoCgQB6Am2CCgLTAHoC5kDKAw7hQgKDgCkxf8AA4ZOgAgFDoAIBG4ACAX+gAgFD4AIBp0FCAS8AAgEuoFIBfyACAUGBkgH3wAIBLmCiAguAAgFroAIBL4ACAZKgAgKD4AIBu8ACAS+gAgGngAIBzyACAUNBQgFqYRoBk+ACAUJgegKWAKIBa6ACAWngAgG5oeICbWG6Am6BQgJt4boC0qFCAoOgAgHjIRoBV0ACAUOAAgGT4CoCW+AB4jJBaCFAwKIBuQGSAqtgAgHi4CoBpcB6AbqgAgGn4AIBQ4ACAUOAAgFXQAIBVkACAVZgAgFWQWoBV+ACAVfgogGTgKIB9+ACAjPAAgFDwCoBf+ACAWvgAgFDwAIBL+ACAS7gABFX4AIBVoAqAtAAAgK8AAICqAAqArwAAgK8AAIDDAACAwwAUgMgAAIDNAACArwAegJYAFICqAB6ArwAUgLkAFIDDAB6AvgAUgMgAFIDIACiAwwAegMMAFIDISACAuTgygLkAFIClkBSAoPgAgHiIHoCvCACAr5i0gKrwWlh48AAsZPgAgFDoFIBV2ACAVeAAgFX4AIBuyACAZNAAgIzAAIBu+ACAUFhkgGmQboBVmEaAVdAUgILIAIBuwCiAWtAUgFD4AIBf4ACAX8AAgJbAAIBzwACAbsAAgFqoHoBLiACAQXBagGTgFICbmACAm9AKgKD4AIBzmB6AfdgAgF+gAIBk0DyAX7AKgGS4AIBayAqAafgKgG74AICW+ACAgqgABGTYAIBa4ACAZMg8gFD4AIBQoFCAkfgAgFr4AIBfyACAbsAKgKr4AIBu6ACAVeAAgFWQPIBk+ACAX6iCgIxggoCviEaAlqAAgFrIAIBVyFCAWpAAgIfgAICH4AqAadA8BF/4AIBkqACAuQAAgLQACoCqABSArwAKgLQACoDIAAqAwwAUgMgAAIDIAACApQAegJYAFICvABSArwAUgLkAHoC5ABSAvgAKgMgAFIDIACiAvgAegMMAFIDDAACAwwAegL4AHoCqiB6ApfgAgHOYHoC0OACAtFiWgK9wAGCHgAAkS7AKgFDAAIBG+BSAfdgAgHPwAIBz0ACAVfgAgGTAAIBp+ACAWlgAgIK4AIBu+ACAVbgygIe4FIB9+ACAWqgUgFroAIBL6ACAVfgAgGTQAIBpuACAkfgAgFroAIBkwDKAUPAAgFqYAICM0ACAh/AAgIKYAIBu4ACAaYhkgF+gAIBk0DKAUGAAgFrgAIBQyACAaeAAgId4AICgmAqAkagABGT4AIBQsACAWogogF/wAIBVeBSAc4gAgF94AIBpcACAh3AAgKpggoCRUACAePAAgF+4RoBa+ACAWrAAgG6wWoB4+ACAbvgogGTYAIBQ2ACAc1AAgKpwRoC5+ACAfdAAEFr4AHRfqACAtAgUgK8ACoCqAB6AqgAUgLQACoDDAAqAwwAUgMgAAIDDABSArwAUgIwAHoCvABSAwwAAgKoAKICvAB6AvgAKgMgAHoDIAB6AvgAegMMAHoDDAACAwwAogL4AHoCgeB6Am/gAgG6oHoCvyDKAubBQgKD4HmxfcAAUX8AAgHj4AIBQ+ACAUPgAgFDAAIBfqFqAabgAgFrYKIBaqG6AWogygF/4AIBL2ACAVfgAgFC4KIBG8ACAjJBugFDIAIBa6ACAadAAgFrgAIBL4CiAaeAAgFDwAIBLyACAUHg8gJtQAIBp0ACAX6gegFrQAIBG2ACAZMhkgGTQPIBp8AqAWvgAgFX4AIBQ+ACAWqAAgGnwAIBu+ACAWsgKBFr4AIBG+ACAVbhGgJH4AICCmFCApaBQgFD4boBV0ACAX+gAgHNYMoCvSJaAr+gogIzwFIBVuG6AaehagJGIeICloFqAr5iCgK9wWoCgQACAqgBkgLlwWoCv8ACAc9gUFFDwAGxaqACAmxAKgJsAHoC0AAqAqgAegK8AAICvAACAvgAKgMMAAIC+AAqAqgAAgIcAAICbCBSAwxAKgK8gHoCvKB6AuQgAgMgAHoDIAB6AvgAogMgAHoDDABSAyAAUgLkAHoCgcB6Am/gAgGSwHoCq8ACAvqBQgKr4AHhk0B4IVfgAgFr4AIBV+ACAS9gKgHPYAICWwACAX/AAgFXwAIBQ+ACAUIAAgFXQAIBL+ACAVdAAgFCYPIBBsACAh8gAgEvwAIBLuAqAaeAAgFrIKIBL6ACAc8gAgGnoAIBL4ACAWtgAgH3gAIBakDyAbpg8gH2YAIBu+ACAUMgAgEu4RoBV8DKAVdAAgFXYFIBL4DyAUPAogG74AIBf+ACAZMgeBFr4AIBL+ACAS8BkgJH4AICMkACApfgAgFDwAIBQ8ACAWvgAgFVwboCqQDKAtOAygJb4AIBfgKCAeMgAgILAZICMgG6AoFg8gK8YWoCgAACAwwAAgL5gAIC0+ACAffAAIGT4AGBpyACAqiAAgLQAAIC5AB6AvgAAgL4AAIDDAACAvgAAgMgAAIDNAACAqgAUgKUAAICqmACAtKAegLTIHoCq0B6AqngAgMgAHoDIAB6AvgAegMMAFIC+ABSAw3gygMOIHoClYBSAm/AAgJa4HoCv+ACAuaB4gKrwAIBpwAoEZPAAgGT4AIBk+ACAUOgAgGn4AICHyACAffgAgGngAIBa8ACAUFhkgKBggoCM+EaAh/AAgEv4AIBGyAqAVbgAgEaoFIBL4ACAS+gAgEvQAIBVkG6Agrg8gKDgAIBk6ACAWvgAgF/4AIBQ4BSAWvAAgF/wAIBV4ACAWuAAgFD4CoBa0BSAWvgAgFXwAIBG0B6AafgAgFr4AIBL4ACAWuAKBFDgAIBL4ACARtAKgF/4AIBf+ACAkfgAgF/YoIB4sFCAoKAAgKpQgoCvQACAvuBagLT4AICRcLSAoKi0gG7oAIBQ+ACAS/AUgGR4AIBpAACAvgAAgLRgAICv8ACAh/gAKF/4AFhf0BSApTAAgMgAAIDIABSAwwAAgL4AAIDDAACAuQAAgMMAAIDNAACA0gAUgMgACoDD2AqAltgAgJv4AICW+ACApYgAgMgAHoDDAB6AwwAogMMAFIC5QB6Aw8g8gL7wAIC0UACAw1CWgMOIoIDDyACAw5hagL74AICHuBQEafAAgGT4AIBk4BSAS9gAgFD4AICH0ACAaegAgGnQAIBL8B6AS+AKgFqIqoCW8B6Am/AAgEv4AIBG+B6AX8gAgF+wAIBaqACAjMAogKDIMoB9aIKAgpiMgGS4WoBzwDyAkfgAgFr4AIBawHiAVfgAgFVwMoCgqG6AoNBGgHP4AIBQ+ACAS/AAgGTYCoBL4BSAUPgAgFD4AIBa0ACAVcgyCGmYHnxV8ACAabAAgF/YAIBV0ACAZOgAgF/YCoBuMGSArwAAgLQAgoC0MACAtNBagKr4AIBQqKqAaeBugGTgAIBa+ACAVeAAgKBYAICvAACAvgAAgL5QAIC+0ACAoNAANIL4AExk4ACAqkAAgM0AAIDIAAqAwwAAgLkAAIC+AACAtAAAgMMAAIDNAACA0gAUgMgAFIDD2BSAoOgUgJHIKICv0CiAtJgKgMgAFIDDAB6AvgAogMMAFIC+cBSAvugAgMPwloC+UACAwwAegM0QMoDIIBSAw4i0gMP4AICCuB4EafgAgFr4AIBzwBSAS8AAgFX4AICM0ACAVfgAgFXgAIBL6AqAS9gAgEugUIBu8EaAePgAgEv4AIBG+ACAUPAAgGlQAIBaYACAfbhGgJvAMoCqmIyAlvgAgGngFIBk0FCAZPgAgFXwAIBV4AqAWsgegF/IPICM4BSAoOAAgG74AIBV+ACARvgAgFDgAIBV+ACAWvgAgG74AIBQ4CiAVbAAEILQAHRauACAkYh4gH2wRoBa+ACAWqgAgGmAHoBzAGSAtAAAgL4AgoC5aACAueAAgLTwAIBkoKCAffAAgH34AIBVwACAfaAAgLQQAIC5AACAwwAAgMMAAIC+cACAvngAPKr4AERp8ACAoFAAgMgAAIDNAACAwwAAgLQAAIDDAACAuQAAgMMAAIDNAACA0gAUgMgAFIDD+ACAm/gAgGn4AICC+ACAh6gKgMM4FIDDAB6AwwAegMMAHoDDkACAyPAAgMPwWoDDSIKAzQAogMgAKIDDAAqAyIjcgM34AICluAoEffgAgIf4AIBp6BSAUPgAgF/4AIBfyCiAWtgAgF/QAIBk0AqAX+AAgFCwFIBLuAqAUMgAgFDYAIBL4ACAVfAAgEvwMoBQ+ACAadAAgG74AIBVqLSAVXAAgEvAAIBpoBSAWvgAgFD4HoBa8ACAVfAAgGnoAIBz+ACAX+AAgHPwAIBf+ACARtAygFDQAIBf6ACAbvAKgGTwAICC8ACAc/AAGF+IAGxucACAc3i+gHP4AIBuiG6AqkiCgLQAoIC0AHiArwBugK8AZIC+WACAuagAgLmgAIC+8ACAr/AAgHj4PIB4mACArxAAgMgAAIDIAACAzQAAgM0AAIDNAACAzVAAbMi4AHC0qACAw0AAgM0AAIDNAACAzQAKgK8AAIC0AACAtAAAgMMAAIDNAACA1wAegM0AHoDI8ACApeAAgJv4AICH+BSAjKgUgMPAAIC0IB6AwwAegL4AFIDDaAqAyKAAgM2IAIDSKBSA1wAUgM0AKIDIAACAyHgAgMjwCoCvwB4MkfgAdG74AIBk4BSAUPgAgFD4AIBayACAVfgAgFXwAIBQ+ACAUPgAgFDYAIBV8ACAX/gUgG74AIBL2AqAaegAgFX4CoBV8ACAc8gAgF/YAIBa4ACAS4AAgFAoAIBfmACAVfgAgFX4AIBQ4AqAUOAAgFrwAIBfoACAm8gAdGTYMmxQ+ABgZPgKWF+4AExfuDJAZJhaOFqQKCyR4DIkeKgAGGQwbmB9ADyAm0AogIx4goCbUHiArwBagKUAloCvAACAuQAAgLlYPIC+yACAr/gAgLT4AICqqB6AtHAegJZoAIC5SACAwwAAgMgAAIDIAACAzQAAgM0AAIDNAACAzQAAgM0YAIDICACAzQAAgNIAAIDNAACAyAAUgK8AAICvAACAtAAAgL4AAIDSAACA1wAegNIAHoDIUB6AuWAegMP4AICg+ACAbsAUgK/QAICROAqAuQAegMMAFIDDAACAyAAAgNIACoDNAACAzQAAgMgAAIDIAACAzSAAgMNQAIC5mAAYufgAbF/4AIBf0ACAWugAgFDoAIBVuG6AWtAAgFrQCoBQ+ACAX/gAgF/YCoBV+ACAVfAAgFrwAIBf4AB8RtgAcFVYAGhQ+ABcX9AKUFrwAEhQ+AA8WqgKNFoAAChkkAAcZMgAFG7ICghz4AAEfcgABIfQPASCoDIEoKBkCIeoZBSWiEYglnhkLKBwgjigENxArwDITLQAtFi5SIJgryigLKoAblS0AHiAuRiCgLSAjIC+kG6AuSAogKUAZICgADKAvgAAgLlAFIDDmACAh2AAgIdgAIC0SB6ArwAegKoAHoC0ABSAtAAKgK8AFIC0AAqAuQAKgLkAAIC+AACAvgAAgL4AAIDDAACAzQAAgNIAAIDNAACAzQAUgLkAAIC5AACAvgAAgL4AAIDSAACA0gAegM0AKIC+iBSAqpgUgKDwAICM8ACAbtgKgJbwAICgcACAuQAegLQAFICvAB6AvgAAgL4AAIC5AACAvgAAgLkAAICqAACAqgAAgKUAeICviIwkm/AoYG7wAHB44ABkgtgAWIL4AExzwIxAlsgANIz4ACiMcAAckfgAFILAWghpwAAEkZgABJtIAASqQFAItFjSFLQg3ByvYMgotGi0NLmA0jy+cJZIuUjIULQo3FybkOZojIBGcL74AHyC6ACAfaB4gJZQ0oCgyACAoOAegJbAAIBzIACAkQCggJsAgoCvAGSAuQAegLkAFIC+AACArwCqPLQAlki+AHiAvjiCgK/YloC56ACAlkBkgLkAZIC5ADKAuQB4gLkAAIC+AACAoAAAgKAAAICqABSAqgAegKoAHoC0ADKAtAAogLkAHoC5ACiAvgAogL4AKIC5ACiAvgAegL4AAIDIAACAzQAAgNIAAIDSAACAyAAUgLkAAIC+AACAwwAAgLkAAIDSAACA0gAegM0AKIDD+ACAlvgAgGngAIBu+ACAWtBGgKXwAICqeBSAuQAegLkAboC+ANKAwwAAgL4AAICvAACAuQAAgK8AAIC0AAqAuQAAgK8AZIC0UAA0kXgUCKBgtBS0YKoctKhQKKWYgjileL5AuWDITLlweFi5MABouXgocKDIWnxkqBSAhxAUgLkAFIC+iACAw/i0gJGYtICqAKCAvgB4gMMAtIDNAG6AyABugMOQZICM+AqAaZAAgLmYCoCgqACAlqCCgIwwWoCv2ACAqqBugKVIAICHAACAmwCCgK8AeIC5ABSAuQAegLkAFIDDAACArwBuTLkAUDi5AFqAwyCqgLm4goC++ACAoFh4gL4AgoC+AGSAuQBugMMAAIDDADyAtAAAgLkAAICvAAqArwAegKoAKIC0ACiArwAogLQAHoCvAB6AoAAegK8AHoClAB6AqgAUgK8AAIDDAACAzQAAgNIAAIDSAACAzQAegLkAAIC5AACAwwAAgLQAAIDNAACA0gAUgNIAKIDDkLSAvojSgKpwoICvcLSAvmDcgKpQ3IC5KNKAvjjwgL4g8IClAOaAyFi0gMNoAIDIqIKAyJh4gLkIvoDIAOaAyACqgMgAZIDIACiAyAAAgK8AHoC+cFqAoPgAgJa4AICRYB6AtPgegIeoAIClCACApXgogLTAHoBzoAqAZBAegKAAHoC0iBSAvvgAgGnIoIB9IIKAuQAKgL4AHoC+AB6AuQAegLloHoC0qEaAuTAAgLkQAIC+oB6Ar5gUgKoQCoC5SDKAuTBugLkAMoC0AIyAtABkgL4AtIC5ABSAvgAegLQAHoC+AACAtAC0WLkAACi+AAqAtACCgL5AAIDIYG6AyBiWgMgAAIDIAACAuQAAgL4AAIDIAACAwwDSgM0AAIDDAACAvgAAgL4AHoC5AB6AtAAUgKUAHoCWAAqAqgAegKoAFICqABSApQAKgKUAAIC0AACAyAAAgM0AAIDSAACAzQAegMgAAIDIAACAyAAAgKoAAIDIAACA1wAAgM0AKIDDcOaAw6BugLTgUICbeL6Aqri0gILAqoCMyEaApdiWgK+QHoCvGG6Aw8AUgLTYAICq4ACAvsAKgKAgHoDDABSAyAAUgMgAHoDIACiAzQAegLkAHoC5gB6ApcgAgJvAHoCgWBSAr/gAgH2wAIClCACAr3gegLm4KICCgBSAcwAegKUAHoCviB6AvvgAgHjIFIB9KCiAtAAAgLkACoC0ABSArwAKgK8AAIC0AACAtAAAgLkAAIDDCBSAuQAegLQAAIC5AACAvgCggL4AZIC+AAqAvgAygLQAjICvAAqAvgAogLQAHoC+AACAtABkaMMAABi+AACAoAAAgLQAAIDDAFCAyAAAgMgAAIDIAACAwwAAgMMAAIDDAACAyAAAgM0AAIDNAACAyAAAgMgAFIDIAB6AwwAUgLkAHoCvAB6AvgAegMgAFIDIAKCAwwDIgL4AFIC5AB6AyAAegMgAKIDNABSAyAAegMgAKIDNAACAzQAAgMMAHoDNAACA0gAogLkAKIC0qB6AkaAKgLn4AIBzsACAh/AKgHPwAIB9wFCAuegAgLSoAIC5oB6AqrAUgKXoAICR0AqAudAAgIwwHoDDABSAwwAUgMMAFIDIACiAwwAegLkAHoC+gB6Ar9gAgLTIHoCgUCiApfgAgIy4AIClGACAtAAegL4QKIC0ACiAqgAegK8AKIC0YB6AvvgAgHOAHoCCCB6AvgAygLkAHoDDACiAuQAegLkAFIC5ABSAvgAAgKUAAIC5AACAvgAAgLkAAIDDAACAwwAAgMMAAIC+AACAuQA8gLkAZIC0AACAvgAegLkAHoDDAB6AvgAAeL4AAAi+AACApQAAgKUAAIDDAGSAyAAUgM0AAIDNAACAwwAAgMMAAIC5AACAzQAAgM0AAIDNAACAyAAAgMMAFIDNAB6AyAAegMMAKIC5AB6AwwAegMgAHoDNAIKAyAC0gMMACoC+ABSAyAAegMgAHoDIAB6AyAAegMgAHoDNAACAzQAAgMgAAIDNAACAyAAogKoAMoCbMBSAjEgUgL6QAICCgACAh3AUgHOQAIB4uPCAw+BQgL6gCoC+mACAqpgUgLl4AICMeBSAtHgAgIIQHoC5AB6AwwAegMMAHoDNACiAyAAegL4AHoC+WCiAr6gKgJuIFICqSB6AoNAegJawAIClEACAuQAUgLkAHoCvAACArwAegKoAKIC0GB6AvlAUgK8gHoCqACiApQAegK8AHoCqAB6ArwAUgLQAFIC+ABSAuQAAgL4AAIDIAACAyAAAgMgAAIDIAACAyAAAgMMAeIDDAACArwA8gK8AgoC5AACAvgAUgLkAHoDDABSAwwBagM0AAAS+ABSAuQAAgJYAAIC+AFqAzQA8gM0AAIDNAACAwwAAgL4AAICqAACAyAAAgMgAAIDNAACAyAAAgMMAHoDNAB6AzQAUgMMAKIC+ACiAyAAogM0AHoDNAEaAzQB4gMMAAIC+AB6AyAAogMMAKIDIAB6AzQAegMgAHoDNAACAzQAAgMgAAIDIAACAyAAygLQAPICWABSAggAegL4AAICRAACAfQAogHiIHoCMwHiAvtBQgMPwAICg8ACAudAAgLkwAICRACiAtAAAgHgAHoDDAB6AvgAegMMAHoDIAB6AwwAegLkAFIDDUCiAr9gAgJaAHoClACiAoDAogJsoAICqAACAuQAUgLkAKIC5AB6ApQAogLQAKIC5AB6AvgAegKoAKIC0ACiAtAAegKoAHoCgAB6ApQAegKoAHoClABSAqgAAgLQAAIDIAACAyAAAgMgAAIDIAACAyAAAgMgAAIDDAACAtAAAgK8AgoC5AACAwwAKgL4AHoDIAACAyAAegM0AAAS0ABSAuQAAgJsAAIDDAFCAzQBGgM0AAIDNAACAwwAAgLQAAIClAACAyAAAgMgAAIDNAACAyAAAgMgAHoDNABSAzQAegMMAKIC5AB6AyAAogM0AHoDNAB6AzQB4gMgAZIDDAB6AzQAKgMgAHoDIAB6AyAAUgMMAHoDNABSAzQAAgMgAAIDIABSAyAAogLkAKICbAACAkQAegMMAAIDDAACAggAegIw4AICCsCiAr8gogK+4HoC5aB6AuVgKgK8AAICRACiArwAAgIwAKIC+AB6AvgAUgMMAHoDNACiAyAAogLkAHoC+WDKAr9AAgJFwHoClADKAoAAKgKoAAIC+AACAtAAogLQAKIC5AAqArwAogLQAMoC5ACiAvgAogLkAKIC5AB6AwwAegMMAKIC5ACiAuQAegLQAHoCvAPCAtABagLQAKICvAB6AqgAegK8AHoCvABSArwAKgLQAAIC5AACAwwAAgMMAloC5AACAwwAAgL4AFIDDAACAwwC+gMgAggTDAFCAwwAAgLkAAIDIAACAyABagM0AAIDNAACAwwAAgLkAAICqAACAyAAAgMgAAIDIAACAzQAAgMgAHoDNABSA0gAogMgAKIDDAB6AzQAogM0AKIDNAB6AzQCCgM0AgoDDAB6AyAAUgL4AHoDDAB6AwwAUgL4AHoDNAB6AzQAAgM0AAIDNAB6AzQAogMgAKICvAB6ArwAegMgAAIDIAACArwAegK8AHoCgEB6AtCAogL4QFIC0AB6AwwAAgLQAKIC0ACiAtAAKgKAAHoC+AB6AvgAegMgAKIDNACiAwwAegLQAHoDDACiArzAAgJsIKIClACiAmwAegKoAAIDDAACAuQAogLkAKIC5ABSAvgAogLQAPIC+ACiAvgAogMMAKIC+AB6AwwAegMMAHoC+ACiAuQAegLkAHoC0ABSAvgAegLQAHoCvAB6ArwAegKoAHoCqABSAtAAKgLQAWoC5AAqAwwAAgL4AAIDDAACAwwAUgL4AFIDIAAqAyAC0gMgARhC+AApwwwAAgL4AAIDDAKCAzQBugM0AAIDNAACAyAAAgLQAAICqAACAyAAAgMgAAIDNAACAyAAAgMgAFIDNABSAzQAegMgAHoDDAB6AyAAogM0AHoDNAB6A0gCqgM0AoIDDAB6AyAAKgL4AHoDDAB6AwwAKgMMAFIDIABSA0gAAgNIAAIDNABSAzQAAgMgAKIC0AB6AwwAogMgAAIDIAB6AyAAogLkAKICgAB6AqgAogLQAHoC0AB6AuQAAgJsAKIC+ACiAtAAygL4AKIDDACiAwwAegMgAKIDNACiAwwAegLkAKIC+ADKArwAUgK8AHoC0ACiAmwAogK8AAIDDAACAvgAogL4AKIC5ACiAwwAogL4AMoC+ACiAvgAogL4AKIC5ACiAwwAegMMAHoC5AB6AvgAegL4AFIC5AACAwwAAgLQAHoDDAB6AwwAegMMAFIC+ABSAwwAUgMMAAIDDAACAvgAUgL4AAICqAACAuQAUgLkAFIDIABSAyAAAgMgAeByvAGRktAAAgLkAAIDIALSAzQBugMgAAIDNAACAwwAAgLkAAIC5AACAzQAAgMgAAIDIAACAzQAAgMgACoDNABSAzQAUgMMAKIDDAB6AyAAogM0AHoDSAB6A0gCMgM0AoIDIAB6AwwAogMMAHoC+AB6AvgAegMMAFIDDAAqAzQAAgMgAAIDNAACAzQAAgMgAKIC+AB6AwwAogMgAAIDIAB6AyAAUgL4AKICHACiApQAegKoAHoCvAB6AvgAAgKoAMoDDACiAtAAygL4APIC5ACiAvgAogM0AHoDIADKAvgAegLkAHoDDADKAtAAKgK8AHoC5ACiAoAAogKoAAIDDAACAwwAygL4APIC5ADyAyAAygLkAPIDDACiAwwAygL4AMoC+ACiAyAAegMMAKIC5ACiAvgAegMMAHoC+ABSAvgAAgKAAHoC+AB6AuQAegLkAFIC+ABSAuQAegL4AAIDDAACAvgAKgL4AAICvAACAtAAegL4AFIDIAB6AyAAAgL4AeCylAChUqgAAgLQAAIC5ANyAuQBagLkAAIC5AACAqgAAgKoAAICqUACAqoAAgIyIAICbKACArwAAgLQAMoCvADyAtAAUgNIACoDSAAqA0gAUgNIAHoDNAB6A0gDSgNIAeIDDAAqAyAAogM0AHoDDAB6AtAAUgK8AHoC5AB6ArwAAgMgAAIDIAACAzQAAgMgAKIC+ACiAzQAogMgAKIDIACiAyAAAgL4AHoCMACiAmwAogKoAFICvAB6AyAAAgLQAKIDDACiAtAAogL4APIC+ADKAvgAegM0AHoDIADKAwwAegL4AHoC+ADKArwAegLQAKIC5ADKAoAAogKoAAIDDAACAyAAogL4AMoC5ADKAzQAogLkAMoC5ACiAwwAogL4AMoC5ACiAwwAegMgAKIC5AB6AvgAegMMAHoC+AB6AwwAAgKUAAIC5AACAtAAAgLkAAIC5AACAuQAAgLkAAIDDAACAwwAKgL4AAIC0AACAuQAegMMAHoDIAAqAzQAAgMMAoDyqAABIrwAAgL4AAIDDAACAwwAUgMgAAIDIAACAtAAAgLkAAIC5gACAvvgAgILwAICgSACAuQAAgMMAAICqAACAuQAegM0APIDNAACAzQAAgNIAAIDNAACAzQAAgM0AAIDNAACA0gCqgM0AAIDIAACArwAAgKAAAICqAACApQAAgMMAAIDIAACAyAAegMgAMoC+AB6AzQAegM0AKIDIAAqAzQAAgLkAHoCgACiAmwAogK8AHoC0ABSAwwAUgMMAKIC5ACiAtAAogLkAPIC+ADKAvgAogM0AHoDNADyAvgAogL4AFIC+ADKAtAAygKoAMoCvAB6ApQAogK8AAIDIAACAwwAogL4AKIDDADKAzQAogLkAMoDDAB6AwwAogL4AKIC+ACiAwwAegMgAKIC+ACiAwwAegMMAFIC+ABSAvgAKgK8AKIC0AB6ArwAogK8AKICvAB6AtAAegLkAAIC+AACAuQAUgLkAAIC0AACAvgAAgL4APIDIABSAyAAAgMMAgky+AAA4rwAAgL4AAIC+AACAwwAUgMgAAIDDAACAqgAAgKAAAICveACAw/gAgIz4AICWWACAyAAAgL4AAICWAACAlgAAgL4ARoDNAACA0gAAgM0AAIDIAACAyAAAgMMAAIDIAACAyACqgL4AAIC5AACArwAAgJYAAIClAACArwAAgLQAAIDDAACAyAAegMMACoDIAB6AzQAegM0AKIDIAACAyAAAgMMAKIClACiAkQAogLQAHoCvAB6AwwAegL4AMoC5AB6AuQAygLkAPIDDADyAwwAegNIAHoDNADKAwwAygMMAHoC+ADKAtAAogKoAMoCvADKApQAygK8AAIDIAACAwwAogL4AKIDDADKAzQAygLkAMoDDAB6AwwAogL4AKIC+AB6AwwAUgMgAKIC+ACiAwwAegL4AHoC+AB6AvgAKgKoAKICqAB6AqgAogKoAHoCvAB6AqgAegLQACoC5AACAtAAegLQAAIC5AACAvgAAgL4AMoDIABSAzQAAgMMAjFy5AAAooAAAgLkAAIDDAACAyAAUgMgAAIC+AACAtAAAgKoAAIC0cACAyPgAgIf4AICWYACAwwAAgLkAAICMAACAeAAAgK8AMoDDAACA0gAAgM0AAIDNAACAyAAAgMgAAIDIAACAwwAAgLkAAIC5AACArwAAgKAAAICqAACApQAAgK8AAIDDAACAyAAAgMgAAIDIAB6AzQAogMgAKIDNAACAzQAegM0AKIC0ACiAmwAogK8AHoC0AB6AtAAogK8AMoC0ACiAvgAygLkAPIC+ADKAvgAogMgAKIDIADKAwwAygMMAHoC0ADKAuQAogK8AMoC5ADKAqgAygK8AAIDIAACAwwAegMMAKIC+ADyAzQAygLkAMoC5ACiAvgAegMMAMoDDACiAvgAegMMAHoC+AB6AwwAegMMAHoC+AB6AuQAegJsAHoC+AB6AuQAUgL4AFIC5AB6AuQAUgL4AAIDIAACAwwAUgMMAAIC+AACAvgAAgL4AKIDDABSAzQAAgMMAAGivAAAYmwAAgLkAAIC+AACAwwAUgM0AAIDDAACAvgAAgL4AAIC0YACAw/gAgKD4AICHcACAwwAAgLkAgoC5AACAjAAAgK8AAIDIAACA0gAAgM0AAIDNAACAzQAAgM0AAIDIAACApQAAgKoAAIClAACAoAAAgIwAAIC0AACApQAAgKUAAIC5AACAyAAAgMgAAIDDACiAyAAogM0AKIDNAACAzQAogMgAKIDDACiAqgAegJYAHoC5AB6AtAAegK8AKIC5ADKAwwAygL4AMoC+ADyAvgAogM0AKIDNADKAyAAogMgAKIC0ADKAvgAogK8AKIC5ADKAqgAygK8AAIDIAACAyAAegL4ACoDIADyA0gAygLkAMoDDACiAyAAogMgAMoDDADKAwwAegMgAKIC+ACiAwwAegMMAHoC+ACiAvgAUgLQAHoC0AB6AtAAUgLkAHoC0ABSAtAAUgLkAAIC+AACAvgAAgL4AAIC5AACAtAAAgL4AMoDIABSAzQAAgMgAlni+ABQIoAAAgLkAAIDIAACAvgAUgM0AAIC+AACAvgAAgLkAAICqSACAvrAAgMioAIDNWACA0gAAgL4AUIC5AACApQAAgMMAMoDNAACAzQAAgM0AAIDNAACAzQAAgM0AAIDDAACAtAAAgKAAAICqAACAlgBGgKoAAIC+AACAuQAAgJsAAICvAACAwwAAgMgAFIDNAB6AzQAegNIAKIDNAACAzQAegMgAHoDIACiArwAogJYAFIC0AB6AtAAogLQAMoC5ADKAwwAygL4APIDDADKAwwAogM0AHoDIADKAwwAogM0AKIC5ADKAvgA8gLQAKIC5ADyAqgA8gK8AAIDDAACAyAAogL4AAIDIADyA0gAygL4APIC+ACiAyAAygMgAKIDIACiAyAAegMgAKIC+AB6AyAAegMMAHoC+AB6AvgAUgLkAHoC5AB6AtAAUgLkAAIC0AACAtAAKgLkAFIC+AACAwwAAgL4AAIC5AACAtAAAgL4AHoDDABSAyAAAgMgAMoDIAAAErwAAgL4AAIDDAACAvgAUgMgAAIC+AACAvgAAgL4AAIC0AACAwwgAgM0AAIDSAACA0gAAgL4AMoC+AACApQAAgL4AHoDNAACA0gAAgM0AAIDNAACAzQAAgM0AAIDDAACAuQAAgK8AAIC0AACAqgAAgKoAAIDNAACAwwAAgJsAAIClAACAyAAAgM0AKIDNACiAyAAegM0AKIDNAACAzQAegM0AAIDIACiAuQAegK8AFIClAACAvgAogLQAMoC+ADKAwwAygL4AMoDDADKAwwAogM0AKIDNACiAzQAogM0AHoC5ACiAwwAygLQAKIC5ADyAtAAygK8AAIDIAACAyAAegMMAFIC+ADyA0gAygL4AMoDIACiAyAAygMgAMoDIACiAyAAegMMAKIC+AB6AwwAegMgAHoC+ABSAwwAAgLQAAIC+AACAwwAAgMMAAIDDAACAwwAAgMgAAIDIAACAwwAAgL4AAIC5AACAuQAAgL4AFIDDABSAyAAAgMgAoIC+AAAErwAAgMMAAIDIAACAvgAUgM0AAIDDAACAyAAAgL4AAIDIAACAyAAAgM0AAIDXAACA0gAAgM0A8IDNAACAyAAUgM0AHoDXAACA0gAAgM0AAIDNAACAzQAAgM0AAIC5AACAtAAAgMgAAIC+AACAuQAAgKAAAICqAACAtAAAgJsAAICRAACAuQAAgL4AAIC0ABSAyAAegMMAKIDIAACAzQAegM0AAIDIACiAvgAegK8AHoCqAACAtAAegLkAHoC0ABSAwwAUgLkAFIC5AB6AvgAUgMgAHoDNABSAyAAUgM0AFIC5ABSAwwAogLQAHoC0ACiAtAAegLQAAIDIAACAyAAegMMACoC5ADKA0gAygL4AMoDIAB6AwwAygMgAKIDIADKAyAAegMgAKIC+AB6AvgAegMgAFIDDAAqAuQC+gKoAAICvAACAuQAAgL4AAIC5AACAvgAAgMMAAIDIAACAyAAAgMMACoC5AACAwwAAgLkAAIDDABSAyAAAgMMAAIDIAAAcyAAAVMMAAIDIAACAvgAegM0AAIDDABSAyAAAgLkAFIDDAACAzQAAgM0AAIDSABSAzQAUgM0A0oDSADyA0gAUgNIAFIDXAACA0gAAgMgAAIDNAACAzQAAgM0AAIC5AACAwwAAgMgAAIC0AACAqgAAgKUAAICHAACAjAAUgHgAHoBzAACAvgAAgMgAAIC5AB6AyAAegMMAKIDDAACAzQAogMgAAIDIACiAvgAegLkAAIClAACAtAAUgLkAKIC5AB6AyAAUgL4AFIC+ABSAvgAUgMgACoDIABSAzQAUgM0ACoDDABSAwwAogLQAHoC5ACiAtAAegK8ACoDDAACAyAAUgL4AAIDDADKAzQAogL4AKIDDAB6AyAAogMgAHoDIADKAwwAegMgAKIC5AB6AwwAegMMAFIC+ABSAvgDmgKoAAIC0AACAuQAAgL4AAIC+AACAwwAAgMgAAIDDAACAyAAKgMgAAIC+AIKAtAAKgKUAAICvACiAqgAAgLQAAIDIAABQwwAALL4AAIDIAACAqgAAgMMAFIDDAAqAzQAAgL4AFIDIAACAzQAAgM0AAIDNABSAzQAUgM0AAIDSAACA0gAUgNIACoDNAACA0gAAgM0AAIDSAACAwwAAgMMAAIClACiAtAAAgLkAAIB9AACAhwAAgL4AFIBpABSAaQAegGQAFIBfAACAtAAAgM0AAIDDAAqAwwAegMgAKIDIAACAyAAogMgAAIDIACiAyAAegL4AAICgAACApQAAgMMAHoC5ABSAyAAUgLkAFIC+AB6AvgAUgMgAFIDNABSAzQAUgM0ACoDDAAqAwwAegLkAHoC0ACiArwAegK8AFIDDAACAyAAegL4ACoC5ACiAzQAogL4AKIDIAB6AyAAogMMAKIDIACiAyAAUgMgAHoC+AB6AvgAegMMAFIC5ABSAvgDcgKoAAICqAACAqgAAgK8AAIC5AACAvgAAgL4AAIC+AACAvgAAgL4AAIC0AFqApQCqgKUAgoDDAKqAqgAogLkAAIDDAABguQAAHK8AAIDIAACAtAAAgL4AFIDDABSAyAAAgL4AHoDIAAqA0gAAgNIAAIDNABSAyAAUgM0AAIDNAACAzQAUgNIAAIDSAACAzQAAgM0AAIDNAACAwwAAgMgAAIClAACApQAAgLkAAIB9AACAcwAAgLkACoB4AAqAaQAUgGQAHoBfAACAmwAAgM0AAIDNAACAuQAAgL4AAIDIAACAyAAAgMgAAIDIAACAyAAAgMgAAIC0AACAtAAAgMMAFIDDAACAyAAAgLkAAIC+AACAvgAAgMgAAIDNAACAzQAAgM0AAIDIAACAyAAKgLkACoC0ABSAtAAUgKoAFIDDAACAyAAUgLQAAIC+AB6AzQAegL4AHoDDAB6AyAAogMMAHoDDACiAwwAUgMMAHoC0AB6AuQAogL4AFIC0AAqAuQDcgKUAAICqAACArwAAgK8AAIC0AACAvgAAgL4AAIC5AACAvgAAgLkAAICqAB6AmwBagJYAHoC5AEaArwAygL4AAIDDAABsuQAAGK8AAIDIAACAuQAAgLQACoDDAAqAyAAAgL4AHoDIAAqAzQAAgNIAAIDNABSAzQAUgMgAAIDNAACAzQAUgNIAAIDSAACA0gAAgM0AAIDNAACAzQAAgMgAAICWAACAoAAAgKoAAICHAACAbgAAgL4AAICHAACAXwAUgGQAFIBfAAqAggAAgM0AAIDNAACAqgAAgKoAAIC+AACAuQAAgMMAAIDDAACAwwAAgM0AAIDIAACAyAAAgMgAAIDIAACAyAAAgMgAAIDDAACAvgAAgMgAAIDNAACAzQAAgMgAAIDIAACAwwAUgL4ACoCvABSArwAUgK8AFIC+AACAwwAUgL4AAICqAB6AzQAUgL4AHoDDABSAwwAogMMAHoCvAB6AjAAKgJEAFICCABSAfQAogIIAHoBpABSAbgCggHgAAICqAACAtAAAgK8AAICvAAqAvgAAgL4AAIC5ABSAwwAAgL4AAICvAACApQBkgKoAZICqAIKAuQAegLkAAIDIAABwrwAAEKoAAIC+AACAvgAAgJsACoC5AACAyAAAgL4AFIDIAAqAzQAAgM0AAIDIABSAzQAUgM0AAIDNAACA0gAegM0AAIDNAACAyAAAgMgAAIDIAACAzQAAgMgAAIDDAACAvgAAgLQAAICbAACAcwAAgKoAAICbAACAaQAKgF8AFIBkAAqAbgAAgM0AAIDNAACAqgAAgKoAAIC+AACAvgAAgMMAAIC+AACAyAAAgMgAAIDIAACAwwAAgMMAAIC+AACAwwAAgMgAAIC0AACAvgAAgMgAAIDNAACAzQAAgMgAAIDNAACAwwAUgL4AFICvABSArwAUgKoAAIC5AACAvgAegL4AAIC0ACiAzQAegLkAKIDDABSAvgAegL4AAICqAACAVQAAgFUAAIBLAACASwAAgEsAAIBGAACAQQAAgFoAAICqAACAqgAAgK8AAIC0AAqAvgAAgLkAAIC5ABSAwwAAgL4AAICvAACAqgAAgK8AAICvACiAuQAogLQAAIC+AAB4tAAACKAAAIC+AACAvgAAgJYAAIC5AACAyAAAgMMACoDDABSAzQAAgM0AAIDIABSAyAAUgM0AAIDIAACAzQAegNIAAIDNAACAzQAAgMgAAIDIAACAzQAAgMgAAIDDAACAuQAAgLQAAICvAACAfQAAgJsAAICgAACAbgAKgGQAFIBfABSAaQAAgMgAAIDNAACArwAAgKoAAIC0AACAwwAAgL4AAIC5AACAyAAAgMMAAIDDAACAwwAAgL4AAIC5AACAvgAAgL4AAICgAACAuQAAgMMAAIDIAACAzQAAgMgAAIDIAACAwwAUgL4ACoCqABSArwAKgKUACoC0AB6AwwAegMgACoC5AFqAuQAAgMMARoDIAFCAwwBkgMMACoC0AACASwAAgEEAAIA8AACAQQAAgDwAAIA8AACAPAAAgFoAAICgAACArwAAgLQAAIC0ABSAvgAAgL4AAIC+ABSAwwAAgL4AAIC0AACAqgAKgKoAPIC0AACApQAAgK8AAIDIAAB8rwAABKAAHoCbAACAyAAAgMMAAIDDAACAwwAAgL4AAIDNAACAyAAAgMgAAIDIAACAzQAegMgAAIDNQACAzTgUgMMAAIC+aACAvoAAgL5wAIDDaACAw1gAgL4AAIC+AACAvgAAgL4AAIDDAACAlgAAgJEAAIC5ABSAhwAKgGQAFIBpABSAZAAAgL4AAIDNAACAvgAAgLkAAIC0AACAwwAAgL4AAIC0AACAwwAAgMMAAIDDAACAvgAAgLkAAIC0AACAtAgAgH0AAIB9AACAhwAAgKAAAICvAACAwwAAgMMAAIDIAACAwwAKgL4AFICqABSAwwAUgK8AHoCvAB6AuQAegLQAAIC5OACArzAAgKowPIC0MACAtBgogK8AAIClAACAPAAAgDwAAIA8AACAPAAAgDwAAIA8AACAPAAAgEsAAICbAACArwAAgLQAAIC0AB6AvgAAgL4AAIC+ABSAvgAAgL4AHoC0AACAtAAAgKAAAIB9AGSAjABkgKUAAIC+AACAtAAABK8AHoCWAACAyAAAgMgAAIDDAACAvgAAgL4AAIDIAACAyAAAgMMAAIDDABSAyAAegMNYAIC+4ACAubAogL4QMoDNoACAvvgAgGngAIB9+ACAeNAUgGkwAIC0AACApQAAgK8AAIC0AACAmwAAgIIAAIC5ABSAoAAKgGQAFIBfABSAZAAAgK8AAIDNAACAwwAAgLkAAIC5AACAwwAAgLkAAIC0AACAwwAAgMMAAIDDAACAvgAAgLQAAICvcACAqqgAgGQwAIBkAACAaQAAgGkAAIB4AACAoAAAgKoAFIC+AAqAyAAUgMMAAIC5AACAyAAegL4AKICvAB6AuQAegKo4AICq0ACApdAAgH3QAICH0ACAeJAKgJsAAICRAACAQQAAgDwAAIBGAACAQQAAgEYAAIBGAB6APAAAgFAAAICWAACArwAAgK8AAICqAACAuQAAgLQAAIC0AB6AvgAAgL4AFIC5AACAtAAAgKUAAICCAL6AkQCqgK8AAIC+AACAuQAUBLQACoCgAACAyAAAgMgAAIDDAACAvgAAgMMAAIDNAACAzQAAgMgAAIDIABSAwwAUgLRYAIDD2ACAuagAgLkQMoDIuB6Aw/gogEvgAIBk8ACAZMgAgF8oAICvAKCAlgAAgK8AAICbAACAkQAAgH0AAIDDAACArwAUgHgAFIB4AACAhwAUgLkAAIDI"},Ng=0,Kl=0,Wr=!1,lc=!1,ql="";function iI(){let n=Uint8Array.from(atob(nI[ce]),t=>t.charCodeAt(0)),e=new li(n,96,96,kt);e.flipY=!0,e.generateMipmaps=!0,e.minFilter=Mn,e.magFilter=Zt,e.needsUpdate=!0,js.value=e,Ca.value.set(0,0,1536,1)}async function Hg(n,e,t){let i=n+"_"+e+".bin.gz";try{let s=await Ft("web/stream/"+i);return tI(s,t[e+"_chunks"])}catch{return Ft("web/data/"+i)}}async function Ft(n,e=!1){let t=await Jr(n);if(!t.ok)throw new Error("HTTP "+t.status+" "+n);let i=await t.arrayBuffer(),s=new Uint8Array(i,0,2),r=s[0]===31&&s[1]===139?new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))):new Response(i);return e?r.json():r.arrayBuffer()}mn.add(Jn);var Xl=(n,e=!0)=>new Bi({color:n,roughness:1,metalness:0,flatShading:e,side:sn}),sI=new Sr,qr=document.createElement("div");qr.id="maplabels";Ht.append(qr);function rI(n){if(qr.replaceChildren(),!Ue||n<540)return;Ke.updateMatrixWorld();let e=Ht.clientWidth,t=Ht.clientHeight,i=[],s=S("insideLine").checked&&window.areas?.[ce]?window.areas[ce].divs.map(r=>[r.name,...r.center]):[...Ue.labels];for(let[r,A,o]of s.sort((a,l)=>+(l[0]===St.name)-+(a[0]===St.name))){if(Gn&&ce==="NX"&&r!==St.name||n<2400&&r!==St.name&&Math.hypot(A-xe.target.x,o-xe.target.y)>n*.83)continue;let a=new en(A,o,11).project(Ke);if(a.z>1||a.z<0)continue;let l=(a.x+1)*e/2,c=(1-a.y)*t/2;if(l<55||l>e-75||c<55||c>t-88||l<Math.min(270,e*.48)&&c<(e<650?215:520)||i.some(([g,u])=>Math.abs(l-g)<85&&Math.abs(c-u)<44))continue;i.push([l,c]);let h=document.createElement("div");h.className="marker"+(r===St.name?" primary":""),h.style.cssText="left:"+l+"px;top:"+c+"px",h.textContent=r,qr.append(h)}}function We(){Ql||(Ql=!0,requestAnimationFrame(()=>{Ql=!1;let n=xe.getAzimuthalAngle(),e=Ke.position.distanceTo(xe.target),t=[];mn.fog.near=Math.max(96,e*1.55),mn.fog.far=Math.max(395,e*3.8),S("needle").style.transform="rotate("+n*180/Math.PI+"deg)";let i=2*Math.tan(Ke.fov*Math.PI/360)*e/Ht.clientHeight,s=Math.pow(10,Math.floor(Math.log10(i*90)));s*5<=i*96?s*=5:s*2<=i*96&&(s*=2),S("scale").textContent=s>=1e3?s/1e3+" km":s+" m",S("scale").style.width=20+s/i+"px";let r=Math.min(1500,e*.68),A=on.shadow.camera;on.target.position.copy(xe.target),on.position.copy(xe.target).add(new en(r*.96,-r*.65,r*1.14)),Object.assign(A,{left:-r,right:r,top:r,bottom:-r,near:1,far:r*4+200}),A.updateProjectionMatrix();let o=e<1400;if(o){let a=[Math.round(xe.target.x/10),Math.round(xe.target.y/10),Math.round(e/10)].join(",");a!==on.userData.shadowTag&&(on.userData.shadowTag=a,wt.shadowMap.needsUpdate=!0)}if(on.castShadow!==o&&(on.castShadow=o,wt.shadowMap.needsUpdate=!0),Ue){let a=xe.target.x,l=xe.target.y,c={newyard:1700,detail:1500,suppdetail:1500,yard:1700,crown:2600,trim:3200,tree:9e3},h=g=>{let u=S("layers").querySelector("[data-layer="+g+"]");return!u||u.getAttribute("aria-pressed")==="true"};for(let[g,u]of Object.entries(de)){if(g==="backdrop"&&!h("ground")||!h(g)||g==="trim"&&!h("segment")||g==="crown"&&!h("tree")||g==="suppdetail"&&!h("detail")){u.visible=!1;continue}let p=c[g];u.visible=!p||e<=p,p&&u.visible&&t.push(g),g==="detail"&&de.build&&!de.build.visible&&(u.visible=!1),g==="suppdetail"&&de.supp&&!de.supp.visible&&(u.visible=!1);let m=Ue.core_r||2220;for(let f of u.children){let d=f.userData.core,M=(!wn||f.userData.inCounty==null||!!(f.userData.inCounty&1))&&(!Gn||!["build","supp","hold"].includes(g)||f.userData.inCounty>=2);f.visible=M&&(f.userData.key!=="roof9"||Sn&&e<1500&&!$t)&&(f.userData.key!=="joinery8"||e<380)&&(d==null||d===!0||e>1300||Math.max(Math.abs(a),Math.abs(l))+e*1.6>m)}}for(let g of["detail","suppdetail","yard","hold"])if(de[g])for(let u of de[g].children)u.castShadow=!1}if(Ue&&$I(e),Ue&&KI(e),FI(e),eu(),Nn&&(Nn.visible=!S("landLegend").hidden),fI(e),document.body.classList.contains("noModels")){for(let[a,l]of Object.entries(de))["ground","backdrop"].includes(a)||(l.visible=!1);if(An&&(An.visible=!1),Nn&&(Nn.visible=!1),Ui)for(let a of[Ui,uc,dc])a.visible=!1;er.getContext("2d").clearRect(0,0,Ht.clientWidth,Ht.clientHeight),qr.replaceChildren()}else rI(e);wt.render(mn,Ke),window.__perf={triangles:wt.info.render.triangles,calls:wt.info.render.calls,dist:Math.round(e),lod:t}}))}xe.addEventListener("change",We);function Gg(){let n=Ht.clientWidth,e=Ht.clientHeight;wt.setSize(n,e),Ke.aspect=n/e,Ke.updateProjectionMatrix(),We()}Gg();window.addEventListener("resize",Gg);function Yl(n,e=!1){Rt||(ht=""),tn(),Pg=n;let[t,i,s,r]=St.views[n];if(n)i==null&&([,i,s]=Ue.labels.find(A=>A[0]==t),r=1480);else{let[A,o,a,l]=Ue.ext;i=(A+a)*.5,s=(o+l)*.5,r=Math.max(l-o,(a-A)/Ke.aspect)*1.45,e=!0}n===3&&Nt&&!e?(xe.target.set(i,s,2),Ke.position.copy(xe.target).add(ce==="LH"?new en(-42,-51,54):new en(-36,-46,49))):n===3&&!Nt?(xe.target.set(i,s,2),Ke.position.copy(xe.target).add(ce==="LH"?new en(-58,-45,28):new en(-57,-39,26))):(xe.target.set(i,s,0),Ke.position.set(i+(e?0:r*.1),s-(e?1e-5:r*(Nt?.57:.72)),r*(e?1:Nt?.8:.65))),xe.update(),Rt||kn(),document.querySelectorAll("#views button").forEach((A,o)=>A.classList.toggle("on",n===o)),We()}function cc(){ql="",++Zl;let n=ln.ground;if(!n)return;let e=++Kl;n.map||(n.color.set(10328435),n.needsUpdate=!0),Wr=!!n.map;let t=s=>{if(e!==Kl||ln.ground!==n){s.dispose();return}s.colorSpace=Gt,s.anisotropy=4,n.map?.dispose(),n.map=s,n.color.set(16777215),n.needsUpdate=!0,Wr=!0,We(),S("compare").open&&Vn()};sI.load(oc.img[bn],t,void 0,()=>{e===Kl&&(Wr=!1,We())}),S("caption").textContent="Sentinel-2 \xB7 "+St.dates[bn]+" \xB7 10 m / \u5916\u56F4 40 m";let i="\u975E\u5546\u4E1A\u7814\u7A76 \xB7 \u9AD8\u5EA6\u4E0E\u5916\u89C2\u4E3A\u4F30\u7B97";S("source").textContent=i+"\u3000\xB7\u3000\u68C0\u7D22\u8303\u56F4\u542B\u90BB\u533A\u3000\xB7\u3000"+Ue.epsg}function AI(){pc(),tn(),Jn.traverse(n=>{n.isInstancedMesh&&n.dispose(),n.geometry?.dispose(),n.userData?.key==="context"&&n.material?.map?.dispose(),(n.userData?.key==="ortho"||n.userData?.key==="areaRef"||n.userData?.key==="context"||n.userData?.key==="admin"||n.userData?.key==="hull")&&(n.material?.map?.dispose(),n.material?.dispose())});for(let n of Object.values(ln))n.map?.dispose(),n.dispose();Jn.clear(),de={},ln={},Tt=null,Ue=null,Ug=null,Ui=null,Gn=!1,wn=!1,fa=!1,S("bgstatus")&&(S("bgstatus").hidden=!0)}var oI=Float32Array.from({length:256},(n,e)=>e<11?e/3294.6:Math.pow((e/255+.055)/1.055,2.4));function aI(n,e,t){if(ln[e])return ln[e];let i=ln[e]=Xl({ground:16777215,segment:10198420,gap:15769927,bridge:13879216,water:3766910,tree:5797952}[e]||14537924,n!=="tree");if(t&&(i.vertexColors=!0,i.color.set(16777215),n==="crown"&&(i.flatShading=!1)),n==="newyard"&&i.color.setRGB(.87,.86,.84),n==="water"&&(i.roughness=.31,i.color.set(3432280)),i.customProgramCacheKey=()=>n,["ground","build","tree","crown","segment","water","yard","supp"].includes(n)){let s={ground:.28,build:.145,yard:.32,supp:.15,tree:.29,crown:.53,segment:.15,water:.15}[n],r=n==="ground"?1.4:n==="water"?2.5:5.2,A=n==="build"||n==="supp";i.customProgramCacheKey=()=>A?n+"_fac2":n,i.onBeforeCompile=o=>{o.uniforms.uFacade=ac,A?o.vertexShader=`attribute vec4 aFac;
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
vec3 pp=vec3(vP.x+vP.z*.03,vP.y+vP.z*.57,vP.z*.1)*`+r.toFixed(2)+";float fade=1.-smoothstep(0.55,4.,length(fwidth(pp)));float nA=nz(pp*.23)*.42+nz(pp)*.32+nz(pp*4.)*.26;diffuseColor.rgb*=1.+(nA-.5)*"+(s*2.5).toFixed(3)+"*fade;"+l),SI(o,n)}}if($t&&["b0","b1","b2","supp"].includes(e)){let s=e==="supp"?1:Number(e[1]);i.vertexColors=!1,i.color.set(da[s])}return i}function lI(n,e,t,i,s){let r=new Float32Array(t*4);for(let o=0;o<t;o++)r[o*4+2]=-999;let A=e.length/3;for(let o=0;o+1<A;){let a=e[o*3],l=e[o*3+1],c=e[o*3+2],h=e[(o+1)*3],g=e[(o+1)*3+1],u=e[(o+1)*3+2];if(a===h&&c===g){let p=n[3*a],m=n[3*a+1],f=n[3*a+2],d=n[3*l],M=n[3*l+1],x=n[3*l+2],_=n[3*c],E=n[3*c+1],b=n[3*c+2],w=n[3*u],T=n[3*u+1],v=n[3*u+2];if(Math.abs(f-x)<.05&&Math.hypot(_-d,E-M)<.05&&Math.hypot(w-p,T-m)<.05&&b>x+.3&&v>f+.3){let I=Math.hypot(d-p,M-m),F=Math.min(f,x)+.2,U=Math.min(b,v)-F,O=f-F,V=x-F,X=b-F,K=v-F,j=-1,z=3.35,re=U;if(I>=24&&I<=180&&U<=7.5&&U>=3)j=Math.max(4,Math.min(40,Math.round(I/5))),z=U,re=-U;else if(I>=4.2&&U>=2.38&&U<=30&&I<=85){let q=Math.max(1,Math.round(U/3.35));z=U/q,j=Math.max(1,Math.min(20,Math.round(I/3.35))),re=U}let Ce=(q,Z,ue)=>{let Ee=q*4;r[Ee]=Z,r[Ee+1]=ue/z,r[Ee+2]=ue,r[Ee+3]=re},Oe=i?.[s[o]]||0;Oe===1&&(j=-1);let et=Oe*64,st=j<0?-1:et,Ye=j<0?-1:j+et;Ce(a,st,O),Ce(l,Ye,V),Ce(c,Ye,X),Ce(u,st,K),o+=2;continue}}o++}return new It(r,4)}function hc(n,e){let t=n.layer,i=n.key;if(!de[t]){let h=new dn;Jn.add(h),de[t]=h}let s=new Float32Array(e,n.start,n.n*3),r=new Uint32Array(e,n.start+n.n*12,n.f*3),A=new xt;A.setAttribute("position",new It(s,3)),A.setIndex(new It(r,1)),A.computeVertexNormals(),(t==="build"||t==="supp")&&A.setAttribute("aFac",lI(s,r,n.n,nu[t],new Uint32Array(e,n.faces,n.f)));let o=n.colors!=null;if(o){let h=new Uint8Array(e,n.colors,n.n*3),g=new Float32Array(h.length);for(let u=0;u<g.length;u++)g[u]=oI[h[u]];A.setAttribute("color",new It(g,3))}if(t==="ground"){let[h,g,u,p]=Ue.ext,m=new Float32Array(n.n*2);for(let f=0;f<n.n;f++)m[2*f]=(s[3*f]-h)/(u-h),m[2*f+1]=(s[3*f+1]-g)/(p-g);A.setAttribute("uv",new It(m,2))}let a=aI(t,i,o),l=new Bt(A,a);l.castShadow=["inferred","newyard","build","tree","bridge","crown","detail","supp","suppdetail","yard","hold"].includes(t),l.receiveShadow=!0;let c=n.faces!=null?new Uint32Array(e,n.faces,n.f):[];r0(t,c,r,A),l.userData={key:i,core:n.core,inCounty:n.inCounty,faces:c},de[t].add(l)}async function cI(n,e){try{let t=await Jr("\u6570\u636E/"+n+"_admin.json").then(r=>{if(!r.ok)throw 0;return r.json()});if(n!==ce||e!==gt)return;Ug=t;let i=new dn,s=0;for(let r of t.boundaries||[]){let A=new ci({color:r.color||"#d94f30",transparent:!0,opacity:r.target?.95:.7});for(let o of r.lines||[]){let a=new xt().setFromPoints(o.map(c=>new en(c[0],c[1],c[2]))),l=new Fs(a,A);l.renderOrder=5,l.userData={key:"admin"},i.add(l),s++}}if(s&&(Jn.add(i),de.admin=i,!S("layers").querySelector("[data-layer=admin]"))){let r=document.createElement("button");r.className="row",r.dataset.layer="admin",r.setAttribute("aria-pressed","false"),r.innerHTML='<u class="dot" style="background:#d94f30"></u>\u53BF\u754C\u53C2\u8003<span>DataV</span><i></i>',r.onclick=()=>{let A=de.admin;A.visible=A.visible===!1,r.setAttribute("aria-pressed",A.visible),We()},S("layers").append(r)}We()}catch{}}function kg(){let n=S("layers")?.querySelector("[data-layer=detail]"),e=!n||n.getAttribute("aria-pressed")==="true";ac.value=e?$t?.22:1:0}function Og(){let n=S("layers").querySelector("[data-layer=detail]");de.detail&&de.build&&(de.detail.visible=de.build.visible&&(!n||n.getAttribute("aria-pressed")==="true")),de.suppdetail&&de.supp&&(de.suppdetail.visible=de.supp.visible&&(!n||n.getAttribute("aria-pressed")==="true")),de.crown&&de.tree&&(de.crown.visible=de.tree.visible),de.trim&&de.segment&&(de.trim.visible=de.segment.visible),kg()}function pa(){if(!Tt)return;mI(),Vg();let n=Gn?Tt.filter(e=>!e[29]&&e[35]):wn?Tt.filter(e=>!e[29]&&e[30]===1):Tt.filter(e=>!e[29]);S("legend").innerHTML=Lg.map((e,t)=>'<div class="row"><u class="dot" style="background:'+da[t]+'"></u>'+e+"<b>"+mt(n.filter(i=>i[8]===t).length)+"</b></div>").join("")}function hI(n){Ui=null,Gn=!1,cI(ce,n);let e=Ue.stats,t=Ue.admin_stats;HI(),LI(n),$t=!1,ac.value=1,wn=!1,bn=0,S("verify").classList.remove("on"),S("verify").textContent="\u67E5\u770B\u9AD8\u5EA6\u5DEE\u5F02",S("legend").hidden=!0;let i=S("countyFilter");t&&t.neighbor_bfp>0?(i.hidden=!1,i.classList.remove("on"),i.textContent="\u4EC5\u663E"+t.target_county+"\u5185\uFF08\u9690\u85CF\u90BB\u53BF\uFF09"):i.hidden=!0,S("place").textContent=St.name,S("region").textContent=St.reg,t&&t.neighbor_bfp>0?S("summary").innerHTML=t.target_county+"\u5185 "+mt(t.target_bfp)+" \u680B\uFF08"+t.target_pct+"%\uFF09<br>\u90BB\u53BF\u8FC7\u6E21\u5E26 "+mt(t.neighbor_bfp)+" \u680B \xB7 \u9547\u754C\u5F85\u6838":S("summary").innerHTML="\u4E2D\u5FC3 1 km\xB2\u3000"+mt(e.core)+" \u4E2A\u57FA\u51C6\u4F53\u5757<br>100% \u4F4D\u4E8E"+(t?.target_county||"\u76EE\u6807\u53BF")+" \xB7 \u6751\u754C\u5F85\u6838",S("views").replaceChildren(),St.views.forEach(([A],o)=>{let a=document.createElement("button");a.textContent=A,a.onclick=()=>{o===0&&Ri(!1),Yl(o)},S("views").append(a)}),S("layers").replaceChildren();for(let[A,o,a,l]of[["build","\u57FA\u51C6\u4F53\u5757","#bd9573",e.source-e.hold],["supp","\u8865\u5145\u4F53\u5757","#938778",e.supp],["segment","\u9053\u8DEF\u5206\u6BB5","#959d94",e.segment],["bridge","\u6865\u6881","#b6a989",e.bridge],["water","\u6C34\u7CFB","#377e83",e.water],["detail","\u95E8\u7A97\u4E0E\u5C4B\u6A90","#a39281","\u63A8\u6F14"],["yard","\u9662\u5730\u4E0E\u77EE\u5899","#b19681","\u63A8\u6F14"],["hold","\u7591\u4F3C\u51B2\u7A81","#a56147",e.hold],["gap","\u5F85\u6838\u8F6E\u5ED3","#d69647",e.gap],["tree","\u6811\u51A0\u9AD8\u5EA6","#719050","CHM"],["ground","\u5E95\u56FE\u4E0E\u5730\u5F62","#aab382","DSM"]]){if(!de[A])continue;let c=document.createElement("button");c.className="row",c.dataset.layer=A,c.setAttribute("aria-pressed","true"),c.innerHTML='<u class="dot" style="background:'+a+'"></u>'+o+"<span>"+mt(l)+"</span><i></i>",c.onclick=()=>{let h=de[A];h.visible=c.getAttribute("aria-pressed")!=="true",c.setAttribute("aria-pressed",h.visible),(A==="build"||A==="supp"||A==="hold")&&tn(),wt.shadowMap.needsUpdate=!0,Og(),We()},S("layers").append(c)}pa(),S("tip").textContent="\u70B9\u9009\u623F\u5C4B\u67E5\u770B\u65B0\u65E7\u4F30\u9AD8\u4E0E\u5C4B\u9762\u5224\u65AD\u3002\u89C6\u89D2\u4E0E\u6295\u5F71\u53EF\u80FD\u5BFC\u81F4\u5C40\u90E8\u9519\u4F4D\u3002";let s=S("layers").querySelector("[data-layer=gap]");s&&s.click();let r=S("layers").querySelector("[data-layer=hold]");r&&r.click(),dI(),MI(n),yI(n),WI(n),VI(n),JI(n),A0(),cc(),Yl(new URLSearchParams(location.search).get("view")==="near"?3:1),gc(innerWidth<650)}function gc(n){S("layers").hidden=S("checks").hidden=n,S("arrow").textContent=n?"\u2304":"\u2303"}S("collapse").onclick=()=>gc(!S("layers").hidden);function gI(n){console.error(n),S("loading").hidden=!1,S("loading").innerHTML='\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u4F7F\u7528\u65B0\u7248 Chrome \u6216 Edge \u6253\u5F00\u3002<br><a href="\u6A21\u578B/'+ce+'.png">\u67E5\u770B\u6E32\u67D3\u56FE</a>',Rt=!1}async function uI(n,e){let t=await Jr("web/data/"+n+"_meta.json");if(!t.ok)return!1;let i=await t.json();if(e!==gt)return!0;let[s,r,A,o]=await Promise.all([Ft("web/update/"+n+"_epoch.json.gz",!0).catch(a=>(console.warn("\u672C\u6B21\u672A\u53D6\u5F97\u5C4B\u9762\u65F6\u5E8F",a),null)),YI(n),Hg(n,"core",i),Ft("web/data/"+n+"_rows_core.json.gz",!0)]);if(e!==gt)return!0;AI(),s0(s),Ue=i,Tt=o,nu=r;for(let a of[...Ue.fine_chunks||[],...Ue.core_chunks||[],...Ue.outer_chunks||[]])if(!de[a.layer]){let l=new dn;Jn.add(l),de[a.layer]=l}for(let a of Ue.core_chunks||[])hc(a,A);return hI(e),S("loading").hidden=!0,Rt=!1,vI(n,e),!0}async function zg(n){if(!bg[n]||Rt||n===ce&&Ue&&S("loading").hidden)return;ce&&ce!==n&&(ht="",document.body.classList.contains("noModels")&&S("onlyPhoto").click()),Rt=!0;let e=++gt;ce=n,St=bg[ce],S("loading").hidden=!1,S("bgstatus").hidden=!0,S("loading").textContent="\u6B63\u5728\u8BFB\u53D6"+St.name+"\u7684\u5730\u5F62\u4E0E\u5EFA\u7B51\u2026",document.querySelectorAll("[data-k]").forEach(t=>t.classList.toggle("on",t.dataset.k===ce)),oc={img:[0,1].map(t=>"web/data/"+ce+"_s2_"+t+".jpg")},Nt&&Xg().catch(()=>{}),Ng=performance.now();try{if(!await uI(n,e))throw Error("\u8BFB\u53D6\u573A\u666F\u7D22\u5F15\u5931\u8D25");RI()}catch(t){gI(t)}}document.querySelectorAll("[data-k]").forEach(n=>n.onclick=()=>zg(n.dataset.k));S("verify").onclick=()=>{if(!(!Ue||Rt)){$t=!$t,kg(),S("legend").hidden=!$t,S("verify").classList.toggle("on",$t),S("verify").textContent=$t?"\u8FD4\u56DE\u81EA\u7136\u914D\u8272":"\u67E5\u770B\u9AD8\u5EA6\u5DEE\u5F02";for(let n=0;n<4;n++){let e=ln[n===3?"supp":"b"+n];e&&(e.vertexColors=!$t,e.color.set($t?da[n===3?1:n]:16777215),e.needsUpdate=!0)}Vg(),S("tip").textContent=$t?"\u7EDF\u8BA1\u9ED8\u8BA4\u4F53\u5757\uFF0C\u7591\u4F3C\u51B2\u7A81\u53E6\u5217\u3002\u7EA2\u8272\u8868\u793A\u4F30\u9AD8\u51B2\u7A81\u6216\u9700\u8981\u590D\u6838\u3002":"\u70B9\u9009\u623F\u5C4B\u67E5\u770B\u65B0\u65E7\u4F30\u9AD8\u4E0E\u5C4B\u9762\u5224\u65AD\u3002\u89C6\u89D2\u4E0E\u6295\u5F71\u53EF\u80FD\u5BFC\u81F4\u5C40\u90E8\u9519\u4F4D\u3002",We()}};S("countyFilter").onclick=()=>{let n=Ue?.admin_stats;n&&(Gn&&Ri(!1),wn=!wn,tn(),S("countyFilter").classList.toggle("on",wn),S("countyFilter").textContent=wn?"\u5DF2\u9690\u85CF\u90BB\u53BF\u8FC7\u6E21\u5E26\uFF08\u70B9\u51FB\u6062\u590D\uFF09":"\u4EC5\u663E"+n.target_county+"\u5185\uFF08\u9690\u85CF\u90BB\u53BF\uFF09",pa(),We())};S("season").onclick=()=>{!Ue||Rt||(S("landLegend").hidden||S("land").click(),Nt&&mc(!1),bn=1-bn,cc(),We())};function ma(n,e,t=1){let i=Ke.position.clone().sub(xe.target),s=Or.clamp(i.length()*t,40,95e3);Ke.position.copy(xe.target).add(new en(Math.sin(n)*Math.sin(e)*s,-Math.cos(n)*Math.sin(e)*s,Math.cos(e)*s)),xe.update(),We()}S("plus").onclick=()=>ma(xe.getAzimuthalAngle(),xe.getPolarAngle(),.62);S("minus").onclick=()=>ma(xe.getAzimuthalAngle(),xe.getPolarAngle(),1.6);S("north").onclick=()=>ma(0,xe.getPolarAngle());S("plan").onclick=()=>ma(xe.getAzimuthalAngle(),xe.getPolarAngle()<.1?.85:1e-5);S("home").onclick=()=>{!Ue||Rt||(tn(),Yl(1))};var jo;Js.addEventListener("pointerdown",n=>{jo=[n.clientX,n.clientY]});function tn(){pn&&(pn.removeFromParent(),pn.geometry.dispose(),pn.material.dispose(),pn=null),S("detail").hidden=!0,We()}Js.addEventListener("pointerup",n=>{if(Rt||!jo||n.button!==0||Math.hypot(n.clientX-jo[0],n.clientY-jo[1])>4||!Ue||!de.build)return;let e=Js.getBoundingClientRect(),t=new Fr;t.setFromCamera(new De((n.clientX-e.left)/e.width*2-1,1-(n.clientY-e.top)/e.height*2),Ke);let i=t.intersectObjects([de.inferred,de.build,de.supp,de.hold].filter(w=>w?.visible).flatMap(w=>w.children.filter(T=>T.visible)),!1)[0];if(tn(),!i){ht="",kn();return}if(i.object.userData.key==="inferred")return _a(an.find(w=>w.start<=i.faceIndex&&w.end>i.faceIndex),!1);let s=i.object,r=s.userData.faces[i.faceIndex],A=Tt.find(w=>!!w[29]==(s.userData.key==="hold")&&!!w[28]==(s.userData.key==="supp")&&w[10]<=r&&w[11]>r);if(!A)return;let[o,a,l,c,h,g,u,p,m,f,d,M]=A,x=s.geometry.index.array,_=s.geometry.attributes.position.array,E=[];for(let w=Math.max(0,i.faceIndex-(r-d));w<Math.min(s.userData.faces.length,i.faceIndex+M-r);w++)if(s.userData.faces[w]>=d&&s.userData.faces[w]<M)for(let T=0;T<3;T++){let v=x[w*3+T]*3;E.push(_[v],_[v+1],_[v+2])}let b=new xt;b.setAttribute("position",new ct(E,3)),pn=new Bt(b,new xi({color:16761703,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,side:sn})),mn.add(pn),Cc(A),We()});async function Jr(n){let e=/(_core\.|_meta\.json|terrain\/(LH|NX)\.json)/.test(n)?"high":/(_fine\.|_TCI|_outer\.)/.test(n)?"low":"auto";return fetch(n+(n.includes("update/")?"?v=11":n.includes("terrain/")?"?v=9":"?v=7"),{priority:e})}var Gn=!1,Ui,uc,dc;function Wl(n,e,t,i){let s=[];for(let o of n)for(let a=1;a<o.length;a++)s.push(...o[a-1],6,...o[a],6);let r=new xt;r.setAttribute("position",new ct(s,3));let A=new Xi(r,new ci({color:e,transparent:!0,opacity:t,depthTest:!1,depthWrite:!1}));return A.renderOrder=i,A.userData.key="areaRef",Jn.add(A),A}function Vr(n){ht="",kn(),tn();let[e,t,i,s]=n,r=Ht.clientWidth,A=Ht.clientHeight,o=r>820?260:0,a=Math.min(94e3,1.48*Math.max((s-t)*A/Math.max(180,A-135),(i-e)/Ke.aspect*r/(r-o))),l=(e+i)/2-o*.37*a/A,c=(t+s)/2-.03*a;xe.target.set(l,c,0),Ke.position.set(l,c-a*1e-5,a),xe.update(),document.querySelectorAll("#views button").forEach(h=>h.classList.remove("on")),We()}function Ri(n){Gn=n,wt.shadowMap.needsUpdate=!0,tn();let e=window.areas[ce];S("onlyArea").setAttribute("aria-pressed",String(n)),S("onlyArea").textContent=n?"\u6062\u590D\u5468\u8FB9\u5EFA\u7B51":"\u53EA\u770B\u8303\u56F4\u5185\u5EFA\u7B51",S("download").href="\u6A21\u578B/"+ce+"_\u8303\u56F4\u5185\u5EFA\u7B51.glb?v=11",S("download").download=St.name+"-\u5EFA\u7B51\u4E0E\u9662\u843D.glb",S("download").title="\u4E0B\u8F7D"+St.name+"\u53C2\u8003\u8303\u56F4\u5185\u53EF\u89C1\u5EFA\u7B51\uFF0C\u4E0D\u542B\u73AF\u5883\u548C\u7ACB\u9762\u88C5\u9970",n&&wn&&S("countyFilter").click(),pa(),We()}function dI(){let n=window.areas[ce];S("scopebox").open=!1,S("info").scrollTop=0,Ui=Wl(n.target,10420185,.98,101),uc=Wl(n.divs.flatMap(t=>t.rings),16316122,.69,99),dc=Wl(n.extra,16757591,.98,100),S("summary").innerHTML="<strong>"+mt(n.visible)+"</strong> \u4E2A\u53EF\u89C1\u4F53\u5757\u3000"+n.area+" km\xB2<br>\u7814\u7A76\u53C2\u8003\u8303\u56F4 \xB7 \u542B\u8865\u5145\u4F53\u5757",S("areaview").textContent=ce==="LH"?"\u5168\u9547":"\u5168\u6751",S("areaview").onclick=()=>{Ri(!0),S("district").value="",S("refline").checked=!0,Vr(n.bbox)},S("onlyArea").onclick=()=>Ri(!Gn),S("othername").textContent=n.extraTitle;let e=S("district");e.replaceChildren(new Option("\u5B9A\u4F4D\u6751\u5C45 \xB7 "+n.divs.length+" \u5904","")),n.divs.forEach((t,i)=>e.add(new Option(t.name,String(i)))),e.onchange=()=>{if(e.value==="")return;Ri(!1),S("insideLine").checked=!0;let t=n.divs[Number(e.value)];Vr(t.bbox)},S("refline").checked=!0,S("insideLine").checked=!1,S("otherline").checked=!1;for(let t of["refline","insideLine","otherline"])S(t).onchange=We;S("contextView").textContent=ce==="LH"?"\u5BF9\u7167\u4E24\u79CD\u9547\u57DF\u8303\u56F4":"\u4E1C\u91CC\u5E84\u9547\u5168\u8C8C",S("contextView").onclick=()=>{if(Ri(!1),S("otherline").checked=!0,S("refline").checked=!0,ce==="NX")S("insideLine").checked=!0,Vr(n.townbox);else{let t=[...n.target,...n.extra].flat(),i=t.map(r=>r[0]),s=t.map(r=>r[1]);Vr([Math.min(...i),Math.min(...s),Math.max(...i),Math.max(...s)])}},Ri(!1)}function fI(n){!Ui||!Ue||(CI(n),Ui.visible=S("refline").checked,uc.visible=S("insideLine").checked,dc.visible=S("otherline").checked)}var Zl=0;async function pI(){let n=(ce==="LH"?["LH_TCI_oct","LH_TCI"]:["NX_TCI","NX_TCI_nov"])[bn],e=++Zl,t=gt,i=window.backdrops[n];if(i)try{let s=await Ft("web/data/"+n+".bin.gz");if(t!==gt||e!==Zl||!Ue)return;let r=new li(new Uint8Array(s),i.w,i.h,kt);r.flipY=!0,r.colorSpace=Gt,r.generateMipmaps=!0,r.minFilter=cl,r.magFilter=Zt,r.needsUpdate=!0;let[A,o,a,l]=i.ext;if(de.backdrop){for(let g of de.backdrop.children)g.material.map?.dispose(),g.material.dispose(),g.geometry.dispose();de.backdrop.removeFromParent()}let c=new dn;de.backdrop=c,Jn.add(c);let h=new Bt(new Yi(a-A,l-o),new Bi({map:r,roughness:1,alphaTest:.5}));h.position.set((a+A)/2,(o+l)/2,-75),h.userData.key="context",c.add(h),We()}catch(s){console.warn("\u5916\u56F4\u5F71\u50CF\u52A0\u8F7D\u5931\u8D25",s)}}function mI(){if(!Ue)return;let n=window.areas[ce],e=Ue.stats,t=Gn?[n.base-n.hold,n.supp,n.hold]:[e.source-e.hold,e.supp,e.hold];if(wn){let s=Ue.admin_stats.by_county[Ue.admin_stats.target_county];t=[s.visible,s.supp,s.hold]}for(let[s,r]of["build","supp","hold"].entries()){let A=S("layers").querySelector("[data-layer="+r+"] span");A&&(A.textContent=mt(t[s]))}let i=S("summary");i.innerHTML=Gn?"<strong>"+mt(n.visible)+"</strong> \u4E2A\u8303\u56F4\u5185\u4F53\u5757\u3000"+n.area+" km\xB2<br>\u53C2\u8003\u754C\u7B5B\u9009\u4E2D \xB7 \u542B\u8865\u5145\u4F53\u5757":wn?"<strong>"+mt(t[0]+t[1])+"</strong> \u4E2A\u53BF\u5185\u4F53\u5757<br>\u6309\u53BF\u754C\u7B5B\u9009 \xB7 \u542B\u8865\u5145\u4F53\u5757":"<strong>"+mt(n.visible)+"</strong> \u4E2A\u8303\u56F4\u5185\u4F53\u5757\u3000"+n.area+" km\xB2<br>\u7814\u7A76\u53C2\u8003\u8303\u56F4 \xB7 \u5F53\u524D\u663E\u793A\u5468\u8FB9"}function Vg(){for(let n of["build","supp"]){if(!de[n])continue;let e=n==="supp";for(let s of de[n].children)s.material&&!s.isInstancedMesh&&(s.material.vertexColors||(s.material.vertexColors=!0,s.material.needsUpdate=!0),s.material.color.set(16777215));let t;if($t){let s=0;for(let r of Tt)!r[29]&&!!r[28]===e&&(s=Math.max(s,r[11]));t=new Uint8Array(s),t.fill(1);for(let r of Tt)!r[29]&&!!r[28]===e&&t.fill(r[8],r[10],r[11])}let i=da.map(s=>new Pe(s));for(let s of de[n].children){if(s.isInstancedMesh)continue;let r=s.geometry,A=s.userData;if(A.orig||(A.orig=r.getAttribute("color")),$t&&!A.audit){let o=new It(new Float32Array(A.orig.array.length),3),a=r.index.array;for(let l=0;l<A.faces.length;l++){let c=i[t[A.faces[l]]??1];for(let h=0;h<3;h++)o.setXYZ(a[l*3+h],c.r,c.g,c.b)}A.audit=o}r.setAttribute("color",$t?A.audit:A.orig)}}}var er=document.createElement("canvas");er.id="studyOutline";er.style.cssText="position:absolute;inset:0;pointer-events:none;z-index:1;width:100%;height:100%";Ht.append(er);er.style.zIndex="1";function CI(n){let e=er,t=e.getContext("2d"),i=Ht.clientWidth,s=Ht.clientHeight,r=Math.min(1.5,window.devicePixelRatio||1);if((e.width!==Math.round(i*r)||e.height!==Math.round(s*r))&&(e.width=Math.round(i*r),e.height=Math.round(s*r)),t.setTransform(r,0,0,r,0,0),t.clearRect(0,0,i,s),Ue&&XI(t,i,s,n),!Ue||n<1450||xe.getPolarAngle()>.32||!Ui)return;Ke.updateMatrixWorld();let A=window.areas[ce];function o(a,l){t.beginPath();for(let c of a)c.forEach(([h,g],u)=>{let p=new L(h,g,6).project(Ke);t[u?"lineTo":"moveTo"]((p.x+1)*i/2,(1-p.y)*s/2)});t.lineJoin="round",t.strokeStyle="rgba(20,41,30,.62)",t.lineWidth=4,t.stroke(),t.strokeStyle=l,t.lineWidth=2.1,t.stroke()}S("otherline").checked&&o(A.extra,"#ffc569"),S("refline").checked&&o(A.target,"#9bffcf")}var qs=null,Nn=null,Xs=-1;function Eg(n){let e=window.geoFlags[ce]?.[n];return e?e[0]+(e[1]?" \xB7 "+e[1]:""):""}function II(n){if(!qs)return"\u672A\u8F7D\u5165";let e=window.landcover[ce],[t,i,s,r]=e.ext,A=Math.floor((n[21]-t)/10),o=Math.floor((r-n[22])/10);if(A<0||A>=e.w||o<0||o>=e.h)return"\u8303\u56F4\u5916";let a=qs[o*e.w+A];return e.rows.find(l=>l.code===a)?.name||"\u8303\u56F4\u5916\u6216\u8FB9\u754C"}function Jl(){let n=Object.keys(window.geoFlags[ce]).length,e=S("nextIssue"),t=Object.keys(window.geoFlags[ce]).every(i=>vt.has(Number(i))||vt.has(i));e.textContent=t?"\u51E0\u4F55\u590D\u6838 \xB7 "+(Xs<0?n+" \u5904":Xs+1+" / "+n):"\u5916\u56F4\u8F7D\u5165\u540E\u590D\u6838\u51E0\u4F55",e.disabled=!t}function yI(n){qs=null,Nn=null,Xs=-1,Jl();let e=window.landcover[ce],t=S("land"),i=S("landLegend");i.hidden=!0,t.disabled=!0,t.setAttribute("aria-pressed","false"),t.innerHTML='<u class="dot" style="background:#dbae50"></u>\u5730\u8868\u5206\u7C7B<span>2021</span><i></i>',i.innerHTML=e.rows.map(s=>'<div class="row"><u class="dot" style="background:'+s.color+'"></u>'+s.name+"<b>"+(100*s.km2/e.km2).toFixed(1)+"%</b></div>").join("")+'<div class="credit">\u76EE\u6807\u8303\u56F4\u5185\u7684 10 \u7C73\u50CF\u5143\u5360\u6BD4<br>\xA9 ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium</div>',Ft("web/data/"+ce+"_cover.bin.gz").then(s=>{if(n===gt){if(s.byteLength!==e.w*e.h)throw Error("\u6570\u636E\u7EF4\u5EA6\u6709\u8BEF");qs=new Uint8Array(s),t.disabled=!1}}).catch(s=>{n===gt&&(t.textContent="\u5730\u8868\u5206\u7C7B\u6682\u4E0D\u53EF\u7528"),console.warn(s)}),t.onclick=()=>{if(qs){if(!Nn){let{w:s,h:r,rows:A,ext:[o,a,l,c]}=e,h=new Uint8Array((s+2)*(r+2)*4),g=new Uint8Array(256*4);for(let M of A){let x=parseInt(M.color.slice(1),16);g.set([x>>16,x>>8&255,x&255,255],4*M.code)}for(let M=0,x=0;x<r;x++)for(let _=0;_<s;_++,M++){let E=qs[M];if(!E)continue;let b=((x+1)*(s+2)+_+1)*4;for(let w=0;w<4;w++)h[b+w]=g[E*4+w]}let u=new li(h,s+2,r+2,kt);u.colorSpace=Gt,u.flipY=!0,u.generateMipmaps=!0,u.minFilter=Mn,u.magFilter=Wt,u.needsUpdate=!0;let p=de.ground.children[0].geometry.clone(),m=p.getAttribute("position"),f=p.getAttribute("uv");for(let M=0;M<m.count;M++)f.setXY(M,(m.getX(M)-o+10)/(l-o+20),(m.getY(M)-a+10)/(c-a+20));let d=new xi({map:u,side:sn,alphaTest:.24,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,depthWrite:!1});Nn=new Bt(p,d),Nn.userData.key="context",Nn.position.z=.08,Nn.renderOrder=1,Jn.add(Nn)}i.hidden=!i.hidden,t.setAttribute("aria-pressed",String(!i.hidden)),i.hidden||(S("refline").checked=!0,Vr(window.areas[ce].bbox),S("info").scrollTop=Math.max(0,t.offsetTop-34)),We()}},S("nextIssue").onclick=()=>{let s=Object.keys(window.geoFlags[ce]);Xs=(Xs+1)%s.length;let r=s[Xs];zn(vt.get(Number(r))||vt.get(r)),Jl()},S("lookupForm").onsubmit=s=>{s.preventDefault();let r=S("recordId"),A=r.value.trim().toUpperCase(),o=an.find(l=>l.id===A);if(o){r.setCustomValidity(""),_a(o);return}let a=vt.get(Number(A))||vt.get(A);a?(r.setCustomValidity(""),zn(a)):(r.setCustomValidity(fa?"\u672A\u627E\u5230\u8BE5\u5730\u533A\u7684\u7F16\u53F7":"\u5916\u56F4\u8BB0\u5F55\u5C1A\u5728\u8F7D\u5165\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5"),r.reportValidity())},S("recordId").value="",S("recordId").setCustomValidity(""),S("recordId").oninput=s=>s.target.setCustomValidity("")}async function vI(n,e){let t=S("bgstatus");t.hidden=!1,t.textContent="\u6B63\u5728\u8F7D\u5165\u8FD1\u666F\u6811\u51A0\u548C\u5916\u56F4\u5EFA\u7B51\u2026";let i=async a=>{let[l,c]=await Promise.all([Hg(n,a,Ue),a==="outer"?Ft("web/data/"+n+"_rows_outer.json.gz",!0):Promise.resolve([])]);if(!(e!==gt||!Ue)){for(let h of Ue[a+"_chunks"])hc(h,l);for(let h of c)Tt.push(h),vt.set(h[0],h);a==="outer"&&(fa=!0,sc(),Jg(),tu(),vc(),pa(),Jl()),wt.shadowMap.needsUpdate=!0,Og(),We()}},r=ht&&!ht.startsWith("R-")&&!vt.has(Number(ht))&&!vt.has(ht)?["outer","fine"]:["fine","outer"],A=await Promise.allSettled(r.map(async(a,l)=>{l===1&&await new Promise(c=>setTimeout(c,1500)),e===gt&&await i(a)}));if(e!==gt)return;let o=r.filter((a,l)=>A[l].status==="rejected");t.hidden=!o.length,o.length&&(t.textContent=(o.includes("outer")?"\u5916\u56F4\u533A\u57DF":"\u8FD1\u666F\u7EC6\u8282")+"\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5",console.warn(A))}var js={value:null},Ca={value:new ot(0,0,1,0)},Qg={value:1},$s=null,jl=0,$l="",$o=0,Qr=!0;function _I(){++$o,clearTimeout(jl),$l="",$s=null,js.value?.dispose(),js.value=null,Ca.value.w=0}async function MI(n){_I(),iI();try{let e=await Jr("web/terrain/"+ce+".json");if(!e.ok)throw Error("Missing field index");let t=await e.json();if(n!==gt)return;$s=t,We()}catch(e){console.warn("\u5730\u8868\u7EC6\u8282\u672A\u52A0\u8F7D",e)}}function xI(n){if(!$s||!Qr||n>2450||!Ue)return;let e=xe.target.x,t=xe.target.y,i=Math.max(Math.abs(e),Math.abs(t))<510&&n<1170,s=Math.round(e/2048),r=Math.round(t/2048),A=i?"near":s+"_"+r;if(!$s.keys.includes(A)||$l===A)return;$l=A,clearTimeout(jl);let o=++$o,a=ce;jl=setTimeout(async()=>{try{let l=await Ft("web/terrain/"+a+"_"+A+".bin.gz");if(o!==$o||ce!==a)return;let c=new Uint8Array(l),h=i?3072:1536,g=h*h;if(c.length!==g*4)throw Error("\u5730\u8868\u5206\u5757\u5C3A\u5BF8\u4E0D\u7B26");let u=new Uint8Array(c.length);for(let m=0;m<g;m++){let f=m*4;u[f]=c[m],u[f+1]=c[g+m],u[f+2]=c[2*g+m],u[f+3]=c[3*g+m]}let p=new li(u,h,h,kt);p.flipY=!0,p.generateMipmaps=!0,p.minFilter=Mn,p.magFilter=Zt,p.anisotropy=2,p.needsUpdate=!0,js.value?.dispose(),js.value=p,Ca.value.set(i?0:s*2048,i?0:r*2048,i?1536:3072,1),We()}catch(l){o===$o&&console.warn("\u7EC6\u8282\u4E0D\u53EF\u7528\uFF0C\u4FDD\u7559\u539F\u59CB\u5730\u8868",l)}},i?0:200)}var BI=`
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
`,wI=`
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
 #ifdef SURFACE8
 if(focus8.w>.5&&max(abs(p.x),abs(p.y))<925.&&distance(focus8.xy,p.xy)<focus8.z)discard;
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
`;function SI(n,e){if(e==="ground")Object.assign(n.uniforms,{fieldMap:js,fieldBox:Ca,fieldFade:Qg}),n.fragmentShader=n.fragmentShader.replace("#include <common>",BI+`
#include <common>`).replace("#include <alphamap_fragment>",`diffuseColor.rgb=landscape(diffuseColor.rgb,vP.xy);
#include <alphamap_fragment>`);else if(["water","segment","tree","crown","yard"].includes(e)){e==="tree"&&(n.uniforms.focus8=ua);let t=e==="water"?"WATER":e==="segment"||e==="yard"?"ROAD":"TREE";n.fragmentShader=n.fragmentShader.replace("#include <common>","#define VIS_"+t+`
`+(e==="tree"?`#define SURFACE8
uniform vec4 focus8;
`:"")+wI+`
#include <common>`).replace("#include <alphamap_fragment>",`diffuseColor.rgb=surfaces(diffuseColor.rgb,vP);
#include <alphamap_fragment>`)}}function Kg(n,e){let t=$s?.grid;if(!t)return[St.cx,St.cy];let i=Math.min(44.99999,Math.max(0,n/1e3+20)),s=Math.min(32.99999,Math.max(0,e/1e3+12)),r=Math.floor(i),A=Math.floor(s),o=i-r,a=s-A;return[0,1].map(l=>(1-a)*((1-o)*t[A][r][l]+o*t[A][r+1][l])+a*((1-o)*t[A+1][r][l]+o*t[A+1][r+1][l]))}var Wg=new Pe(14477291),Zs=S("geoBase"),Nt=new URLSearchParams(location.search).get("base")!=="sentinel",xn=!1,ea=null,Kr=null,ta=0,ra=0,fc=null,Aa=!1,oa=!1,Ys="",An=null,Ia=([n,e])=>[n*111319.49079327357,6378137*Math.asinh(Math.tan(e*Math.PI/180))],Dg=(n,e)=>Ia(Kg(n,e)),Xr=innerWidth>760?2400:1536,Yr=innerWidth>760?1920:1664,qg=S("esriAttribution");function Xg(){return Kr||(Kr=new Promise((n,e)=>{let t=document.createElement("script");t.type="module",t.src="https://js.arcgis.com/5.2/embeddable-components/",t.onerror=()=>{t.remove(),e(Error("\u5730\u56FE\u7EC4\u4EF6\u4E0D\u53EF\u7528"))},customElements.whenDefined("arcgis-embedded-map").then(n),document.head.append(t)}),Kr)}function Fi(n){S("basestate").textContent=n,S("split").textContent=Nt?"\u5207\u56DE Sentinel-2":"\u9AD8\u6E05\u5F71\u50CF\u5E95\u56FE",S("split").setAttribute("aria-pressed",String(Nt))}function pc(){++ra,clearTimeout(ta),oa=!1,Ys="",fc=null,Aa=!1,xn=!1,Zs.style.visibility="hidden",qg.hidden=!0,An&&(An.removeFromParent(),An.material.dispose()),An=null,mn.background=Wg,xe.maxPolarAngle=1.35}function mc(n){if(!(!Ue||Rt)){if(pc(),Nt=n,lc=!1,!n)Fi("Sentinel-2 \xB7 \u53EF\u5207\u6362\u65F6\u76F8");else{S("land").getAttribute("aria-pressed")==="true"&&S("land").click();let e=S("layers").querySelector("[data-layer=ground]");e?.getAttribute("aria-pressed")==="false"&&e.click(),Fi("\u6B63\u5728\u6253\u5F00\u5728\u7EBF\u5F71\u50CF\u2026")}kn(),We()}}function bI(){Ke.updateMatrixWorld();let n=1/0,e=-1/0,t=1/0,i=-1/0;for(let s of[-1,1])for(let r of[-1,1]){let A=new en(s,r,.4).unproject(Ke).sub(Ke.position),o=A.z-A.x*Bn.a-A.y*Bn.b;if(o>=-1e-9)return null;let a=A.multiplyScalar((_c(Ke.position.x,Ke.position.y)-Ke.position.z)/o).add(Ke.position);n=Math.min(n,a.x),e=Math.max(e,a.x),t=Math.min(t,a.y),i=Math.max(i,a.y)}return{x0:n,x1:e,y0:t,y1:i}}function EI(){let n=bI();if(!n)return null;let{x0:e,x1:t,y0:i,y1:s}=n,r=(e+t)/2,A=(i+s)/2;if(r<-19500||r>24500||A<-11500||A>32500)return null;let o=Kg(r,A),[a,l]=Ia(o),c=Dg(r+20,A),h=Dg(r,A+20),g=(c[0]-a)/20,u=(c[1]-l)/20,p=(h[0]-a)/20,m=(h[1]-l)/20,f=g*m-u*p;if(!Number.isFinite(f)||f<.5)return null;let d=Math.abs(g)*(t-e)+Math.abs(p)*(s-i),M=Math.abs(u)*(t-e)+Math.abs(m)*(s-i),x=Math.max(d/(Xr-116),M/(Yr-136)),_=Math.max(9,Math.min(19,Math.floor(Math.log2(156543.033928/x))));return{x:r,y:A,mx:a,my:l,ll:o,a:g,b:u,c:p,d:m,det:f,lod:_,box:n,cd:156543.033928/2**_}}function DI(n){if(!n)return;let e=ea,t=e?.center,i=n.x,s=n.y,r=n.cd;if(t&&typeof t.longitude=="number"&&Number.isFinite(t.longitude)&&Number.isFinite(t.latitude)){let[g,u]=Ia([t.longitude,t.latitude]);if(Math.abs(g-n.mx)+Math.abs(u-n.my)<n.cd*12){i+=((g-n.mx)*n.d-(u-n.my)*n.c)/n.det,s+=((u-n.my)*n.a-(g-n.mx)*n.b)/n.det;let p=(Number(e.scale)||0)*.0254/96;p>r*.8&&p<r*1.25&&(r=p)}}let A=r/n.det,o=new $e().set(n.d*A,n.c*A,0,i,-n.b*A,-n.a*A,0,s,(n.d*Bn.a-n.b*Bn.b)*A,(n.c*Bn.a-n.a*Bn.b)*A,1,_c(i,s),0,0,0,1);o.multiply(new $e().makeTranslation(-Xr/2,-Yr/2,0));let a=Ht.clientWidth/2,l=Ht.clientHeight/2,c=new $e().set(a,0,0,a,0,-l,0,l,0,0,1,0,0,0,0,1);c.multiply(Ke.projectionMatrix).multiply(Ke.matrixWorldInverse).multiply(o);let h=c.elements;h[2]=h[6]=h[14]=0,h[10]=1,Zs.style.transform="matrix3d("+h.map(g=>Number(g.toFixed(10))).join(",")+")"}function Tg(n,e){let t;return Promise.race([n,new Promise((i,s)=>{t=setTimeout(()=>s(Error("\u5730\u56FE\u670D\u52A1\u8D85\u65F6")),e)})]).finally(()=>clearTimeout(t))}async function TI(n,e,t){let i=()=>t!==ra||!Nt;try{if(await Tg(Xg(),65e3),i())return;let s=!ea,r=ea||document.createElement("arcgis-embedded-map"),A=n.cd*96/.0254;if(s){if(ea=r,r.style.cssText="width:"+Xr+"px;height:"+Yr+"px;display:block;",r.setAttribute("item-id","86265e5a4bbb4187a59719cf134e0018"),r.setAttribute("fullscreen-disabled",""),r.setAttribute("center",n.ll.join(",")),r.setAttribute("scale",String(A)),Zs.style.width=Xr+"px",Zs.style.height=Yr+"px",Zs.replaceChildren(r),await Tg(r.componentOnReady(),75e3),i())return}else r.setAttribute("scale",String(A)),r.setAttribute("center",n.ll.join(","));let o=!1;for(let a=0;a<420;a++){if(await new Promise(c=>setTimeout(c,190)),i())return;let l=r.center;if(r.webMap?.loaded&&l&&Number.isFinite(l.longitude)&&Number.isFinite(l.latitude)){let[c,h]=Ia([l.longitude,l.latitude]);if(Math.abs(c-n.mx)+Math.abs(h-n.my)<n.cd*9&&Math.abs(Number(r.scale)/A-1)<.12){o=!0;break}}}if(!o)throw Error("\u5730\u56FE\u5B9A\u4F4D\u672A\u5B8C\u6210");if(await new Promise(a=>setTimeout(a,s?1450:420)),i())return;fc=n,oa=!0,Aa=!1,Ys="",We()}catch{if(i())return;customElements.get("arcgis-embedded-map")||(Kr=null),pc(),lc=!0,Nt=!1,kn(),We()}}function FI(n){xn=!1;let e=!1,t=S("layers").querySelector("[data-layer=ground]")?.getAttribute("aria-pressed")!=="false";xe.maxPolarAngle=Nt?.98:1.35;let i=Nt&&$s&&Ue&&!Rt&&t&&S("landLegend").hidden;if(Ue&&!Rt&&n>1100&&ql!==ce+bn&&(ql=ce+bn,pI()),i){let s=EI();if(e=!!s,s){let r=fc,A=!1;if(r){let l=s.mx-r.mx,c=s.my-r.my,h=s.box.x1-s.box.x0,g=s.box.y1-s.box.y0;A=Math.abs(l)+.5*(Math.abs(r.a)*h+Math.abs(r.c)*g)<(Xr*.5-15)*r.cd&&Math.abs(c)+.5*(Math.abs(r.b)*h+Math.abs(r.d)*g)<(Yr*.5-49)*r.cd}let o=!r||!A||r.lod+1<=s.lod||r.lod>s.lod+1,a=[ce,s.lod,Math.round(s.x/Math.max(10,s.cd*40)),Math.round(s.y/Math.max(10,s.cd*40))].join(".");if(!o&&Ys&&!Aa&&(clearTimeout(ta),Ys="",++ra),o&&Ys!==a){clearTimeout(ta);let l=++ra;Ys=a,ta=setTimeout(()=>{Aa=!0,oa=!1,We(),TI(s,a,l)},r?290:90)}oa&&r&&A&&(xn=!0,DI(r)),Fi(xn?"\u5728\u7EBF\u9AD8\u6E05\u5F71\u50CF \xB7 \u5730\u9762\u793A\u610F\u914D\u51C6":Wr?"\u9AD8\u6E05\u5F71\u50CF\u52A0\u8F7D\u4E2D \xB7 \u6682\u7528 Sentinel-2":"\u9AD8\u6E05\u5F71\u50CF\u52A0\u8F7D\u4E2D \xB7 \u6682\u7528\u5730\u8868\u793A\u610F")}else Fi("\u5F53\u524D\u89C6\u89D2\u4F7F\u7528 Sentinel-2 \xB7 \u4FEF\u89C6\u6062\u590D\u9AD8\u6E05")}else Nt?t?S("landLegend").hidden?Fi("\u51C6\u5907\u5728\u7EBF\u5E95\u56FE\u2026"):Fi("\u5730\u8868\u5206\u7C7B \xB7 ESA WorldCover"):Fi("\u5730\u9762\u5DF2\u9690\u85CF"):Fi((lc?"\u9AD8\u6E05\u5F71\u50CF\u6682\u4E0D\u53EF\u7528 \xB7 ":"")+(Wr?"Sentinel-2 \xB7 \u8FD1\u666F\u5730\u8868\u63A8\u6F14":"\u5730\u8868\u793A\u610F \xB7 \u536B\u661F\u5E95\u56FE\u52A0\u8F7D\u4E2D"));Zs.style.visibility=xn?"visible":"hidden",qg.hidden=!xn,xn?(mn.background=null,wt.setClearColor(0,0),de.ground&&(de.ground.visible=!1),de.backdrop&&(de.backdrop.visible=!1),S("caption").hidden=!0,!An&&de.ground?.children.length&&(An=new Bt(de.ground.children[0].geometry,new Br({color:2433066,opacity:.22,depthWrite:!1})),An.receiveShadow=!0,An.userData.key="areaRef",An.renderOrder=-1,Jn.add(An))):(mn.background=Wg,S("caption").hidden=!1),An&&(An.visible=xn),!xn&&(!Nt||!e||performance.now()-Ng>24e3)&&xI(n),S("surfaceToggle").disabled=xn}S("split").onclick=()=>mc(!Nt);S("onlyPhoto").onclick=()=>{let n=document.body.classList.toggle("noModels");S("onlyPhoto").textContent=n?"\u6062\u590D\u6A21\u578B":"\u53EA\u770B\u5E95\u56FE",S("onlyPhoto").setAttribute("aria-pressed",String(n)),tn(),We()};function kn(){let n=new URLSearchParams({site:ce});ht&&n.set("building",ht),Nt||n.set("base","sentinel"),Pg===3&&n.set("view","near"),history.replaceState(null,"",location.pathname+"?"+n)}function RI(){kn(),We()}S("surfaceToggle").onclick=()=>{Qr=!Qr,Qg.value=Qr?1:0,S("surfaceToggle").setAttribute("aria-pressed",String(Qr)),We()};var aa=null,Ws=!1;async function LI(n){let e=S("roofCheck");e.disabled=!0,e.textContent="\u5C4B\u9762\u53C2\u8003",e.setAttribute("aria-pressed","false"),aa=null,Ws=!1;let t=ce;try{let i=new Uint8Array(await Ft("web/terrain/"+ce+"_roofs.bin.gz"));if(n!==gt||t!==ce)return;if(i.length!==432*432)throw Error("Unexpected roof data");let s=document.createElement("canvas");s.width=s.height=432;let r=s.getContext("2d"),A=r.createImageData(432,432);for(let o=0;o<i.length;o++)if(i[o]){let a=o*4;A.data[a]=255,A.data[a+1]=148,A.data[a+2]=72,A.data[a+3]=182}r.putImageData(A,0,0),aa=s,e.disabled=!1}catch(i){console.warn("\u5C4B\u9762\u53C2\u8003\u672A\u52A0\u8F7D",i)}e.onclick=()=>{Ws=!Ws,e.setAttribute("aria-pressed",String(Ws)),e.textContent=Ws?"\u9690\u85CF\u5C4B\u9762":"\u5C4B\u9762\u53C2\u8003",Vn()}}function PI(n){!Ws||!aa||(n.save(),n.globalAlpha=1,n.imageSmoothingEnabled=!1,n.drawImage(aa,0,0,800,800),n.restore())}var vt,Ut,la,On,na=!1,ia=!1,Ks=n=>n==null?"\u2014":n.toFixed(2)+" m",Fg=n=>n==null?"\u2014":Math.round(n*100)+"%",UI={consensus2:"\u4E24\u6E90\u63A5\u8FD1\u53D6\u5747\u503C",gba_add:"\u8865\u5145 \xB7 GBA \u5355\u6E90",gba_cnbh_pair:"\u8865\u5145 \xB7 GBA+CNBH \u5747\u503C",cnbh_add:"\u8865\u5145 \xB7 CNBH \u5355\u6E90",neighbor_infill:"\u8865\u5145 \xB7 \u90BB\u57DF\u4E2D\u4F4D\u9AD8\u63A8\u6F14",bfp:"BFP \u539F\u4F30\u9AD8",median3:"\u4E09\u6E90\u4E2D\u4F4D\u6570",pair:"BFP \u4E0E GBA \u5747\u503C",gba_local:"\u90BB\u533A\u6838\u67E5\u540E\u91C7\u7528 GBA",gba_outlier_fix:"\u4E61\u6751\u79BB\u7FA4\u9AD8\u503C GBA \u7EA0\u504F",neighbor_proxy:"\u90BB\u8FD1\u5EFA\u7B51\u4E2D\u4F4D\u6570\u5360\u4F4D",sliver_clamped:"\u72ED\u5C0F\u9644\u623F\u9AD8\u5BBD\u6BD4\u4FEE\u6B63"},Ot=null,Zr={},Ti=null;function NI(n){let e=n.o,t=n.e500,i=n.n500;return{a:(t[0]-e[0])/500,b:(i[0]-e[0])/500,c:e[0],d:(t[1]-e[1])/500,e:(i[1]-e[1])/500,f:e[1]}}function HI(){if(S("reviewHeight").textContent="\u9AD8\u5EA6\u590D\u6838 \xB7 "+Object.keys(window.auditIds[ce]).length,vt=new Map(Tt.map(t=>[t[0],t])),Ot=window.align?.[ce]||null,Ti=Ot?NI(Ot.anchors):null,Zr={},Ot)for(let t of Ot.polys)Zr[t[0]]={cx:t[1],cy:t[2],ring:t[3],zone:t[4]??0,lx:t[5],ly:t[6]};Ut=[...Ot?.polys?.length?Ot.polys.filter(t=>vt.has(t[0])).map(t=>[t[0],t[5]??0,t[6]??0,t[3],t[4]??0]):window.review].sort((t,i)=>+(typeof t[0]=="string")-+(typeof i[0]=="string")||(t[4]??(vt.get(t[0])[20]==="edge"?1:0))-(i[4]??(vt.get(i[0])[20]==="edge"?1:0))||Math.floor(i[2]/25)-Math.floor(t[2]/25)||t[1]-i[1]),la=new Map(Ut.map((t,i)=>[t[0],i])),On=Ut.reduce((t,i,s)=>Math.hypot(i[1],i[2])<Math.hypot(...Ut[t].slice(1,3))?s:t,0),S("original").hidden=!0,S("adjust").hidden=!0;let e=Ot.stats;S("metadata").textContent=St.name+" \xB7 \u4E2D\u5FC3 1.08 \xD7 1.08 km \xB7 "+Ut.length+" \u4E2A\u4F53\u5757 \xB7 \u4E24\u671F Sentinel-2 \u53EF\u5207\u6362",S("aligninfo").textContent=Ue.epsg+"\uFF0C\u5C40\u90E8\u539F\u70B9 "+Ue.origin.map(t=>t.toFixed(1)).join(" / ")+" m\u3002\u5B8C\u6574 "+e.inside+" \u4E2A\uFF0C\u8FB9\u7F18 "+e.edge+" \u4E2A\u3002\u8FB9\u7F18\u542B\u8DDD\u89C6\u7A97\u8FB9\u754C 8 \u7C73\u4EE5\u5185\u7684\u8F6E\u5ED3\u3002"}function Yg(n){let e=(l,c)=>'<div class="row">'+l+"<b>"+c+"</b></div>",t=l=>'<span class="patch" style="background:#'+l+'" title="#'+l+'"></span>',i=Zr[n[0]],s=window.auditIds[ce][n[0]],r=i?i.zone===0?"\u4E2D\u5FC3\u5BF9\u7167\u533A\u5185":"\u4E2D\u5FC3\u5BF9\u7167\u533A\u8FB9\u7F18":"\u4E2D\u5FC3\u5BF9\u7167\u533A\u5916",A=n[31]?n[30]===0?n[31]+" \xB7 \u90BB\u53BF\u8FC7\u6E21\u5E26":n[31]:"\u2014",o=n[33]?n[34]?n[33]+"\uFF08"+n[34]+"\u5206\uFF09":n[33]:"",a=n[28]?"Overture \u8865\u5145 \xB7 S2 \u8272\u8C03":{multi:"\u591A\u50CF\u5143\u8FD1\u4F3C",mixed:"\u6DF7\u5408\u5730\u7269",weak:"\u5F31\u4FE1\u53F7"}[n[18]];return"<small>"+(n[28]?"Overture \u8865\u5145\u5EFA\u6A21":"3D-GloBFP")+"\u3000/\u3000"+n[0]+"</small><h3>"+Ks(n[4])+' <span style="color:'+["#147c69","#95691a","#b34a30"][n[8]]+'">'+Lg[n[8]]+"</span></h3>"+lu(n[0])+e0(n,e)+zI(n,e,t)+(Eg(n[0])?'<p class="note">\u51E0\u4F55\u5F85\u67E5 \xB7 '+Eg(n[0])+"</p>":"")+e("2021 \u5730\u8868\u50CF\u5143",II(n))+e("\u53BF\u57DF\u53C2\u8003",A)+e("\u6751\u5C45\u53C2\u8003",n[36]||"\u8303\u56F4\u5916")+(n[37]!=null?e("\u6765\u6E90\u6781\u5DEE",Ks(n[37])):"")+(n[38]?e("\u91C7\u7528\u6765\u6E90",n[38]):"")+(o?e("\u9AD8\u5EA6\u7F6E\u4FE1",o):"")+(s?'<p class="note">\u539F\u6807\u6CE8 '+s[0]+" \xB7 "+s[1]+" \u7EA7 \xB7 "+s[2]+" m\u3002\u73B0\u4FDD\u7559\u9AD8\u5EA6\u5206\u6B67\u3002</p>":"")+e("\u9AD8\u5EA6\u53D6\u503C",UI[n[24]]||n[24])+e("BFP \u4F30\u9AD8",Ks(n[12]))+e("CNBH \u4F30\u9AD8",Ks(n[5]))+e("GBA \u6805\u683C",Ks(n[13])+(n[13]!=null&&(n[14]<3||n[13]<1.8)?" \xB7 \u5F31":""))+e("\u5360\u5730\u9762\u79EF",n[9].toFixed(1)+" m\xB2")+e("Overture \u91CD\u53E0\u5EA6",Fg(n[7]))+e("CBRA \u5C4B\u9762\u8986\u76D6",Fg(n[15]))+e("\u5C4B\u9876\u5047\u8BBE",["\u5E73\u9876\u5360\u4F4D","\u53CC\u5761\u63A8\u65AD","\u7F13\u5761\u63A8\u65AD"][n[16]])+(n[25]?e("\u5C4B\u810A\u62AC\u5347",Ks(n[25])):"")+(n[28]?e("\u5360\u4F4D\u8272",t(n[17])):e("\u4E24\u671F\u5730\u8868 \u2192 \u57FA\u51C6\u8272",t(n[26])+t(n[27])+" \u2192 "+t(n[17])))+e("\u8272\u8C03\u4F9D\u636E",a)+"<p>"+n[1].toFixed(6)+"\xB0 E\u3000"+n[2].toFixed(6)+"\xB0 N<br>"+(n[29]?"\u7591\u4F3C\u51B2\u7A81 \xB7 "+(n[29]==="water"?"\u6C34\u7CFB\u8303\u56F4\u5185":"\u8F6E\u5ED3\u72ED\u5C0F\u3001\u4F30\u9AD8\u504F\u9AD8")+"\uFF0C\u9ED8\u8BA4\u9690\u85CF\u3002<br>":"")+(n[28]?n[28]+"<br>":"")+(n[23]?"\u8F6E\u5ED3\u4E0E\u9053\u8DEF\u6216\u6C34\u7CFB\u8F74\u7EBF\u4EA4\u53C9\uFF0C\u9700\u6838\u5B9E\u3002<br>":"")+r+"</p>"}function Cc(n){ht=String(n[0]),kn();let e=S("detail");e.hidden=!1,e.scrollTop=0,e.innerHTML='<button id="unselect" aria-label="\u53D6\u6D88\u9009\u62E9">\xD7</button>'+Yg(n)+(la.has(n[0])?'<button id="inspect">\u5BF9\u7167\u5468\u8FB9\u8F6E\u5ED3 \u2197</button>':"");let t=document.createElement("button");t.id="realLink",t.textContent="\u5728\u9AD8\u6E05\u5E95\u56FE\u4E0A\u5B9A\u4F4D",t.onclick=()=>{zn(n),Nt||mc(!0),tn()},e.append(t),S("unselect").onclick=()=>{ht="",kn(),tn()};let i=document.createElement("button");i.className="clearTrees",i.textContent=de.tree.visible?"\u9690\u85CF\u6811\u51A0\u67E5\u770B\u5EFA\u7B51":"\u663E\u793A\u6811\u51A0",i.onclick=()=>{S("layers").querySelector("[data-layer=tree]").click(),i.textContent=de.tree.visible?"\u9690\u85CF\u6811\u51A0\u67E5\u770B\u5EFA\u7B51":"\u663E\u793A\u6811\u51A0"},e.appendChild(i),S("inspect")&&(S("inspect").onclick=()=>Zg(n[0]))}function ya(n,e){let t=Ot?.W||2039,i=Ot?.H||2048;return[n/t*800,e/i*800]}function GI(n,e){return Ti?[Ti.a*n+Ti.b*e+Ti.c,Ti.d*n+Ti.e*e+Ti.f]:[(n+2039/2/1.99)*1.99,2048/2-e*1.99]}function Ic(n,e){return ya(...GI(n,e))}function kI(n){let e=new Path2D;return n.forEach(([t,i],s)=>e[s?"lineTo":"moveTo"](...Ic(t,i))),e}function OI(n){let e=new Path2D;return n.forEach(([t,i],s)=>e[s?"lineTo":"moveTo"](...ya(t,i))),e}function ec(n){let e=Zr[n[0]],t=new Path2D;return(e?e.ring.map(([s,r])=>ya(s,r)):n[3].map(([s,r])=>Ic(s,r))).forEach(([s,r],A)=>t[A?"lineTo":"moveTo"](s,r)),t}function tc(n){let e=Zr[n[0]];return e?ya(e.cx,e.cy):Ic(n[1],n[2])}function Vn(){let n=S("overlay").getContext("2d");n.clearRect(0,0,800,800),n.globalAlpha=1,n.fillStyle="#192824",n.fillRect(0,0,800,800);let e=ln.ground?.map?.image;if(e?.width&&e?.height){let[o,a,l,c]=Ue.ext,h=e.width/(l-o),g=e.height/(c-a);n.globalAlpha=.85,n.drawImage(e,(-540-o)*h,(c-540)*g,1080*h,1080*g,0,0,800,800)}if(PI(n),n.globalAlpha=Number(S("opacity").value)/100,Ot?.gaps||Ot?.roads||Ot?.waters)for(let[o,a,l]of[[Ot.gaps,"#ff8726",1.8],[Ot.roads,"#ffdf50",1.8],[Ot.waters,"#41b2ff",2.1]]){n.strokeStyle=a,n.lineWidth=l;for(let c of o||[])n.stroke(OI(c))}else for(let[o,a]of[["gap","#ff8726"],["segment","#ffdf50"],["water","#41b2ff"]]){n.strokeStyle=a,n.lineWidth=2.3;for(let l of oc[o]||[])n.stroke(kI(l))}n.lineWidth=1.2;for(let o of Ut)n.strokeStyle=typeof o[0]=="string"?"#fa93ff":"#2cfff4",n.stroke(ec(o));n.globalAlpha=1;let t=Ut[On],i=ec(t);n.strokeStyle="#172621",n.lineWidth=6,n.stroke(i),n.strokeStyle="#fff031",n.lineWidth=3.7,n.stroke(i),ia&&(n.font="bold 9px Arial",n.fillStyle="white",n.textAlign="center",n.strokeStyle="#122c24",n.lineWidth=2.2,Ut.forEach((o,a)=>{let[l,c]=tc(o);n.strokeText(a+1,l,c+3),n.fillText(a+1,l,c+3)}));let[s,r]=tc(t),A=document.querySelector(".comparebox");A.style.transformOrigin=Math.max(0,Math.min(100,s/8))+"% "+Math.max(0,Math.min(100,r/8))+"%",A.style.transform=na?"scale(2.4)":"none",S("jump").max=Ut.length,S("jump").value=On+1,S("total").textContent=" / "+Ut.length,S("item").innerHTML=Yg(vt.get(t[0]))}function Zg(n){!vt||Rt||(la.has(n)&&(On=la.get(n)),S("examples").textContent="\u5E95\u56FE "+St.dates[bn],Vn(),S("compare").showModal())}S("aerial").onclick=()=>Zg();S("imageframe").onclick=n=>{let e=S("overlay"),t=e.getContext("2d"),i=e.getBoundingClientRect(),s=(n.clientX-i.left)*800/i.width,r=(n.clientY-i.top)*800/i.height,A=30,o=-1;Ut.forEach((a,l)=>{let[c,h]=tc(a),g=t.isPointInPath(ec(a),s,r)?0:Math.hypot(s-c,r-h);g<A&&(A=g,o=l)}),o>=0&&(On=o,Vn())};function yc(n){On=(Ut.length+On+n)%Ut.length,Vn()}S("jump").onchange=()=>{On=Math.min(Ut.length,Math.max(1,Math.round(Number(S("jump").value))))-1,Vn()};S("jump").onkeydown=n=>{n.key==="Enter"&&S("jump").blur()};S("examples").onclick=()=>{bn=1-bn,cc(),S("examples").textContent="\u5E95\u56FE "+St.dates[bn],Vn()};S("reviewHeight").onclick=()=>{for(let n=1;n<=Ut.length;n++){let e=(On+n)%Ut.length;if(window.auditIds[ce][Ut[e][0]]){On=e,Vn();break}}};S("prior").onclick=()=>yc(-1);S("next").onclick=()=>yc(1);S("compare").onkeydown=n=>{n.target.tagName!=="INPUT"&&["ArrowLeft","ArrowRight"].includes(n.key)&&(n.preventDefault(),yc(n.key==="ArrowRight"?1:-1))};S("magnify").onclick=()=>{na=!na,S("magnify").textContent=na?"\u8FD8\u539F\u89C6\u5E45":"\u5C40\u90E8\u653E\u5927",Vn()};S("numbers").onclick=()=>{ia=!ia,S("numbers").textContent=ia?"\u9690\u85CF\u5E8F\u53F7":"\u663E\u793A\u5E8F\u53F7",Vn()};S("toModel").onclick=()=>{let n=vt.get(Ut[On][0]);S("compare").close(),zn(n)};function zn(n){if(!n)return;va(),tn(),S("landLegend").hidden||S("land").click(),!n[35]&&Gn&&Ri(!1),!n[30]&&wn&&S("countyFilter").click();let e=n[29]?"hold":n[28]?"supp":"build";S("layers").querySelector("[data-layer="+e+"]")?.getAttribute("aria-pressed")==="false"&&S("layers").querySelector("[data-layer="+e+"]").click(),xe.target.set(n[21],n[22],n[3]+n[4]*.4),Ke.position.copy(xe.target).add(new en(.23,-.48,1).multiplyScalar(Math.max(42,Math.sqrt(n[9])*4.2))),xe.update(),o0();let t=[];for(let s of de[e].children){let r=s.userData.faces;if(!r||!r.length)continue;let A=r.indexOf(n[10]);if(A<0)continue;let o=s.geometry.attributes.position.array,a=s.geometry.index.array;for(let l=A;l<r.length&&r[l]<n[11];l++)for(let c=0;c<3;c++){let h=a[l*3+c]*3;t.push(o[h],o[h+1],o[h+2])}}let i=new xt;i.setAttribute("position",new ct(t,3)),pn=new Xi(new Rs(i,16),new ci({color:16766003,depthTest:!1})),pn.renderOrder=30,i.dispose(),mn.add(pn),document.querySelectorAll("#views button").forEach(s=>s.classList.remove("on")),Cc(n),We()}S("opacity").oninput=Vn;S("correction").onclick=()=>{S("adjust").hidden=!S("adjust").hidden};for(let n of document.querySelectorAll(".close"))n.onclick=()=>n.closest("dialog").close();S("more").onclick=()=>{if(!Ue||Rt)return;let n=Ue.stats,e=Ot?.stats,t=window.areas[ce];S("sources").innerHTML="<h3>"+St.name+" \xB7 "+mt(t.visible)+" \u4E2A\u53EF\u89C1\u4F53\u5757</h3><p>\u4EE5\u8F6E\u5ED3\u4E2D\u5FC3\u5F52\u5C5E\u53C2\u8003\u8303\u56F4\u3002\u57FA\u51C6 "+mt(t.base)+" \u4E2A\uFF0C\u9ED8\u8BA4\u9690\u85CF "+mt(t.hold)+" \u4E2A\u7591\u4F3C\u51B2\u7A81\u9879\uFF0C\u53E6\u6709 "+mt(t.supp)+" \u4E2A Overture \u8865\u5145\u4F53\u5757\u3002\u5168\u68C0\u7D22\u7A97\u542B\u5468\u8FB9\uFF0C\u5171 "+mt(n.source)+" \u4E2A\u57FA\u51C6\u8BB0\u5F55\u3002GLB \u5305\u542B\u4E0A\u8FF0\u8303\u56F4\u5185\u7684\u4E3B\u4F53\u3001\u5C4B\u9876\u4EE5\u53CA\u72EC\u7ACB\u7684\u8865\u5EFA\u5019\u9009\u548C\u65B0\u589E\u9662\u5730\u95E8\u5899\u3002\u65B0\u589E\u5019\u9009\u4E0D\u8BA1\u5165\u539F\u53EF\u89C1\u6570\u3002</p><h3>\u771F\u5B9E\u5F71\u50CF\u4E0E\u6A21\u578B</h3><p>\u5728\u7EBF\u5E95\u56FE\u7531 ArcGIS \u5B98\u65B9\u5730\u56FE\u5C55\u793A\uFF0C\u4E09\u7EF4\u6A21\u578B\u6309\u5730\u7406\u5750\u6807\u6295\u5F71\u5728\u540C\u4E00\u89C6\u7A97\u4E2D\u3002\u6309\u5F53\u524D\u89C6\u91CE\u5185 25 \u4E2A\u4E09\u89D2\u5730\u5F62\u91C7\u6837\u70B9\u62DF\u5408\u5C40\u90E8\u5730\u9762\uFF0C\u4ECD\u53EF\u80FD\u5B58\u5728\u65F6\u76F8\u3001\u659C\u89C6\u3001\u51E0\u4F55\u4E0E\u5730\u5F62\u504F\u5DEE\u3002\u9009\u62E9\u300C\u6838\u5BF9\u8F6E\u5ED3\u300D\u8FDB\u5165\u4FEF\u89C6\uFF0C\u6ED1\u52A8\u300C\u6A21\u578B\u663E\u793A\u300D\u67E5\u770B\u53E0\u5408\u3002\u5F71\u50CF\u4E0D\u5199\u5165\u6A21\u578B\u3002\u53EF\u5207\u56DE Sentinel-2\uFF0C\u6216\u7528\u300C\u53EA\u770B\u5E95\u56FE\u300D\u68C0\u67E5\u51E0\u4F55\u504F\u5DEE\u3002\u4E34\u6D77\u9547 358 \u4E2A\u4F53\u5757\u4F9D\u636E\u8865\u91C7\u540E\u7684\u591A\u6E90\u4F30\u9AD8\u4FEE\u8BA2\uFF0C\u539F\u503C\u5728\u9AD8\u7A0B\u8868\u4E2D\u4FDD\u7559\u3002\u5357\u5C0F\u543E\u6751\u65B0\u589E\u4E24\u4E2A\u7531\u72EC\u7ACB\u77E2\u91CF\u652F\u6301\u7684\u5019\u9009\u4F53\u5757\u3002\u8FD1\u666F\u5730\u9762\u6839\u636E\u5EFA\u7B51\u4E0E\u9053\u8DEF\u8DDD\u79BB\u3001\u6811\u51A0\u9AD8\u5EA6\u548C\u7B2C\u4E00\u671F\u7EA2\u5149\u53CA\u8FD1\u7EA2\u5916\u690D\u88AB\u6307\u6570\u63A8\u6F14\u3002\u5730\u8868\u7EC6\u8282\u5F00\u5173\u53EF\u5207\u56DE\u536B\u661F\u5E95\u56FE\u3002\u6750\u8D28\u7F51\u683C\u95F4\u8DDD\u4E0D\u4EE3\u8868\u5F71\u50CF\u5206\u8FA8\u7387\u3002</p><h3>\u9010\u680B\u6838\u67E5</h3><p>\u4E2D\u5FC3 1.08 \xD7 1.08 \u516C\u91CC\u5BF9\u7167\u533A\u5171 "+mt(e.total)+" \u4E2A\u8F6E\u5ED3\u3002\u9AD8\u5EA6\u590D\u6838\u4FDD\u7559\u65E7\u7248\u6807\u8BB0\u5206\u6B67\u3002\u51E0\u4F55\u590D\u6838\u53EF\u9010\u4E00\u5B9A\u4F4D "+Object.keys(window.geoFlags[ce]).length+" \u4E2A\u4E0E\u9053\u8DEF\u3001\u6C34\u7CFB\u8F74\u7EBF\u4EA4\u53C9\u6216\u8F6E\u5ED3\u660E\u663E\u91CD\u53E0\u7684\u53EF\u89C1\u4F53\u5757\uFF0C\u9700\u53E6\u884C\u6838\u5B9E\u3002\u53EF\u6309\u9010\u680B\u8868\u7F16\u53F7\u68C0\u7D22\u3002</p><h3>\u9AD8\u5EA6\u3001\u5C4B\u9876\u548C\u7ACB\u9762</h3><p>3D-GloBFP\u3001CNBH \u4E0E GBA \u7684\u4F30\u9AD8\u5B58\u5728\u65F6\u76F8\u548C\u65B9\u6CD5\u5DEE\u5F02\u3002\u4E00\u822C\u4F18\u5148\u91C7\u7528\u57FA\u51C6\u503C\u6216\u4E09\u6E90\u4E2D\u503C\uFF0C\u4E2A\u522B\u79BB\u7FA4\u503C\u91C7\u7528\u63A5\u8FD1\u7684\u4E24\u6E90\u5747\u503C\u3002\u6765\u6E90\u5DEE\u5F02\u8D85\u8FC7 4 \u7C73\u6807\u4E3A\u5F85\u67E5\u3002CBRA \u4E0E Overture \u7528\u4E8E\u5C4B\u9762\u548C\u8F6E\u5ED3\u5BF9\u7167\u3002\u5761\u9876\u3001\u8272\u8C03\u3001\u7A97\u6237\u3001\u95E8\u5ECA\u5747\u4E3A\u63A8\u65AD\uFF0C\u7F3A\u5C11\u8857\u666F\u4E0E\u5B9E\u6D4B\u7ACB\u9762\u300210 \u7C73\u5F71\u50CF\u4E0D\u80FD\u8FA8\u8BA4\u5355\u680B\u5C4B\u74E6\u3002</p><h3>\u7814\u7A76\u8303\u56F4</h3><p>"+(ce==="LH"?"\u4E34\u6D77\u9547\u91C7\u7528\u6751\u7EA7\u53C2\u8003\u5E93\u4E2D\u540C\u4E00\u7F16\u7801\u7684 20 \u4E2A\u6751\u5C45\uFF0C\u53E6\u516D\u4E2A\u793E\u533A\u4EE5\u6A59\u7EBF\u5BF9\u7167\u3002":"\u4EC5\u5357\u5C0F\u543E\u6751\u4E3A\u76EE\u6807\uFF0C\u4E1C\u91CC\u5E84\u9547\u53E6\u4F5C\u5BF9\u7167\uFF0C\u90E8\u5206\u5730\u533A\u53EA\u6709\u80CC\u666F\u5F71\u50CF\u3002")+'\u6751\u7EA7\u8D44\u6599\u672A\u7ECF\u5B98\u65B9\u6838\u51C6\uFF0C\u65E0\u6CD5\u7528\u4E8E\u786E\u6743\u548C\u5DE5\u7A0B\u6D4B\u91CF\u3002\u5730\u8868\u5206\u7C7B\u4E3A ESA WorldCover 2021 \u7248\uFF0C\u6309\u50CF\u5143\u4E2D\u5FC3\u8986\u76D6\u8BA1\u7B97\u5360\u6BD4\uFF0C\u4E0D\u80FD\u7528\u6765\u786E\u5B9A\u5EFA\u7B51\u662F\u5426\u5B58\u5728\u3002</p><h3>\u975E\u5546\u4E1A\u7814\u7A76 \xB7 \u6570\u636E\u4E0B\u8F7D</h3><p><a href="https://raw.githubusercontent.com/huangyuke914235/jianmo/0568912601d773aef120297152958994fb98413c/'+ce+'.blend" target="_blank" rel="noopener">Blender \u8BFE\u5802\u5DE5\u7A0B</a>\u3000<a href="\u6A21\u578B/'+ce+'_\u8303\u56F4\u5185\u5EFA\u7B51.glb?v=11" download>\u5EFA\u7B51\u4E0E\u9662\u843D GLB</a>\u3000<a href="\u6570\u636E/'+ce+'_\u516C\u5F00\u6838\u67E5.csv" download>\u4E0A\u7248\u6838\u67E5 CSV</a>\u3000<a href="\u6A21\u578B/'+ce+'.png?v=7" target="_blank">Blender \u6E32\u67D3\u56FE</a>\u3000<a href="../sources.html" target="_blank">\u6570\u636E\u51FA\u5904\u4E0E\u4F7F\u7528\u6761\u4EF6 \u2197</a></p>',S("doc").showModal()};S("gotoCheck").onclick=()=>{gc(!1),S("info").scrollTop=S("checks").offsetTop,S("recordId").focus({preventScroll:!0})};var ca={},an=[],rs=[],Jo=-1,ha=-1;function zI(n,e,t){let i=ca[n[0]];return i?'<div class="assessment">'+e("\u591A\u6E90\u7B5B\u67E5",i.flag)+e("\u5916\u8F6E\u5ED3",i.outline)+e("\u5C4B\u9762",i.roof)+e("\u4F30\u9AD8",i.height)+e("\u8272\u5F69",i.color)+(i.s2tone?e("\u4E24\u671F\u8C03\u8272\u53C2\u8003",t(i.s2tone)+" "+i.cleanCount+" \u4E2A\u50CF\u5143"):"")+(i.ridgeSupported?"<p>\u4E2D\u5E26\u9AD8\u51FA\u4FA7\u5E26\u7EA6 "+Number(i.ridgeRise).toFixed(2)+" \u7C73\u3002"+(i.strong?"\u4E24\u7AEF\u5256\u9762\u5747\u6709\u4FE1\u53F7\uFF0C\u4FDD\u7559\u7F13\u5761\u5047\u8BBE\u3002":"\u53EF\u80FD\u53D7\u90BB\u8FD1\u5730\u7269\u5F71\u54CD\uFF0C\u5F85\u6838\u5B9E\u3002")+"</p>":"")+"</div>"+qI(n,e):""}function va(){document.body.classList.contains("noModels")&&S("onlyPhoto").click(),S("landLegend").hidden||S("land").click()}function _a(n,e=!0){if(!n||Rt)return;va(),tn();let t=S("layers").querySelector("[data-layer=inferred]");t?.getAttribute("aria-pressed")==="false"&&t.click(),ha=an.indexOf(n),ht=n.id,kn();let[i,s]=n.center;e&&(xe.target.set(i,s,n.z-n.height*.5),Ke.position.copy(xe.target).add(new en(.12,-.58,1).multiplyScalar(Math.max(64,Math.sqrt(n.area)*5.2))),xe.update(),document.querySelectorAll("#views button").forEach(a=>a.classList.remove("on")));let r=de.inferred.children[0].geometry,A=new xt;A.setAttribute("position",r.attributes.position.clone()),A.setIndex(new It(r.index.array.slice(n.start*3,n.end*3),1)),pn=new Xi(new Rs(A,15),new ci({color:16767573,depthTest:!1})),pn.renderOrder=30,mn.add(pn),A.dispose();let o=S("detail");o.hidden=!1,o.scrollTop=0,o.innerHTML='<button id="unselect" aria-label="\u53D6\u6D88\u9009\u62E9">\xD7</button><small>\u8865\u5EFA\u5019\u9009 \xB7 '+n.id+"\u3000"+(ha+1)+" / "+an.length+"</small><h3>\u63A8\u4F30 "+n.height.toFixed(2)+" m</h3><p>"+n.why+"</p>"+lu(n.id)+t0(n)+"<p>\u4F30\u7B97\u5360\u5730 "+n.area.toFixed(1)+' m\xB2\uFF0C\u6682\u7528\u5E73\u5C4B\u9876\u3002\u672A\u8BA1\u5165\u539F\u5EFA\u7B51\u7EDF\u8BA1\u3002</p><button id="another">\u4E0B\u4E00\u5904\u5019\u9009 \u2192</button>',S("unselect").onclick=()=>{ht="",kn(),tn()},S("another").onclick=()=>S("nextCandidate").click(),We()}function Jg(){Tt&&(rs=Tt.filter(n=>ca[n[0]]?.flag==="\u4F18\u5148\u590D\u6838"),S("nextUrgent").disabled=!rs.length,S("nextUrgent").textContent="\u4F18\u5148\u590D\u6838 \xB7 "+mt(rs.length))}async function VI(n){ca={},rs=[],an=[],Jo=-1,ha=-1,S("nextCandidate").disabled=S("nextUrgent").disabled=!0,S("auditNote").textContent="\u6B63\u5728\u6821\u9A8C\u5EFA\u7B51\u7F16\u53F7\u2026",S("nextCandidate").textContent="\u8865\u5EFA\u5019\u9009",S("nextUrgent").textContent="\u4F18\u5148\u590D\u6838",S("auditCSV").href="\u6570\u636E/"+ce+"_\u9010\u680B\u590D\u6838.csv?v=7";try{let e="web/update/"+ce+"_",[t,i,s,r]=await Promise.all([Ft(e+"audit.json.gz",!0),Ft(e+"extra.bin.gz"),Ft(e+"yards.bin.gz"),Jr(e+"details.json").then(A=>A.json())]);if(n!==gt||!Ue)return;ca=t,an=r.candidates;for(let[A,o,a,l,c,h,g]of[["inferred","\u8865\u5EFA\u5019\u9009","#a77e56",an.length,i,r.extra,"supp"],["newyard","\u9662\u5730\u4E0E\u95E8\u5899","#bcad92",r.yard.stats.paved_areas,s,r.yard,"yard"]]){hc({layer:A,key:A,n:h.n,f:h.f,colors:12*(h.n+h.f),start:0,inCounty:3,core:!0},c);let u=document.createElement("button");u.className="row",u.dataset.layer=A,u.setAttribute("aria-pressed","true"),u.innerHTML='<u class="dot" style="background:'+a+'"></u>'+o+"<span>\u63A8\u6D4B "+mt(l)+"</span><i></i>",u.onclick=()=>{u.setAttribute("aria-pressed",String(u.getAttribute("aria-pressed")!=="true")),wt.shadowMap.needsUpdate=!0,tn(),We()};let p=S("layers").querySelector("[data-layer="+g+"]");p?p.after(u):S("layers").append(u)}S("auditNote").textContent=mt(r.verified)+" \u4E2A\u4F53\u5757\u5DF2\u6BD4\u5BF9\uFF0C"+mt(r.tinted)+" \u4E2A\u5C4B\u9876\u6309\u4E24\u671F\u5F71\u50CF\u8C03\u8272\u3002\u9662\u5730\u548C "+mt(r.yard.stats.gate_openings)+" \u5904\u95E8\u6D1E\u4E3A\u63A8\u6F14\u3002",S("nextCandidate").textContent="\u8865\u5EFA\u5019\u9009 \xB7 "+an.length,S("nextCandidate").disabled=!an.length,S("nextCandidate").onclick=()=>_a(an[(ha+1)%an.length]),S("nextUrgent").onclick=()=>{!rs.length||Rt||(Jo=(Jo+1)%rs.length,zn(rs[Jo]))},Jg(),vc(),wt.shadowMap.needsUpdate=!0,We()}catch(e){n===gt&&(S("auditNote").textContent="\u590D\u6838\u8D44\u6599\u6682\u4E0D\u53EF\u7528\uFF0C\u53EF\u4E0B\u8F7D\u8868\u683C\u3002",console.warn(e))}}var ht=(new URLSearchParams(location.search).get("building")||"").toUpperCase();/^(?:O-|R-)?[0-9]{1,10}$/.test(ht)||(ht="");var Rg=!!ht;function vc(){if(!Rg||!ht||Rt||!an.length||!Object.keys(Hn).length)return;let n=an.find(t=>t.id===ht),e=vt.get(Number(ht))||vt.get(ht);!n&&!e&&!fa||(Rg=!1,n?_a(n):e?zn(e):(ht="",kn()))}var jg=null,Bn={x:0,y:0,z:0,a:0,b:0},Hn={},nc=null,Li=null,ss=!1;function QI(){let n=de.ground.children[0].geometry.attributes.position.array,e=1;for(;e*3<n.length&&n[e*3+1]===n[1];)e++;jg={pos:n,cols:e,rows:n.length/3/e,x0:n[0],y0:n[1],ix:(e-1)/(n[n.length-3]-n[0]),iy:(n.length/3/e-1)/(n[n.length-2]-n[1])}}function $g(n,e){let t=jg;if(!t)return 0;let i=Math.min(t.cols-1.000001,Math.max(0,(n-t.x0)*t.ix)),s=Math.min(t.rows-1.000001,Math.max(0,(e-t.y0)*t.iy)),r=Math.floor(i),A=Math.floor(s),o=i-r,a=s-A,l=(A*t.cols+r)*3+2,c=t.cols*3,h=t.pos;return o+a<=1?(1-o-a)*h[l]+o*h[l+3]+a*h[l+c]:(1-a)*h[l+3]+(1-o)*h[l+c]+(o+a-1)*h[l+c+3]}function KI(n){let e=xe.target.x,t=xe.target.y,i=Math.max(20,Math.min(3500,n*.65)),s=0,r=0,A=0;for(let o=-2;o<=2;o++)for(let a=-2;a<=2;a++){let l=$g(e+a*i*.5,t+o*i*.5);s+=l,r+=a*l,A+=o*l}Bn={x:e,y:t,z:s/25,a:r/(25*i),b:A/(25*i)}}function _c(n,e){return Bn.z+Bn.a*(n-Bn.x)+Bn.b*(e-Bn.y)}function eu(){let n=document.body.classList.contains("noModels"),e=xn&&!n;S("modelAlpha").disabled=!e,S("alphaValue").textContent=e?S("modelAlpha").value+"%":"\u2014",Js.style.opacity=e?String(Number(S("modelAlpha").value)/100):"1"}function tu(){if(!Ue)return;let n=Object.keys(Hn).length>0,e=Tt.filter(s=>Hn[s[0]]?.used!=null).sort((s,r)=>Math.abs(Hn[r[0]].old-r[4])-Math.abs(Hn[s[0]].old-s[4])),t=ce==="NX";t&&(e=Tt.filter(s=>Hn[s[0]]?.spread>4).sort((s,r)=>Hn[r[0]].spread-Hn[s[0]].spread)),S("heightWalk").disabled=!e.length,S("heightWalk").textContent=e.length?(t?"\u67E5\u770B\u4F30\u9AD8\u5206\u6B67 \xB7 ":"\u67E5\u770B\u4FEE\u8BA2\u4F30\u9AD8 \xB7 ")+mt(e.length):n?"\u6B63\u5728\u8BFB\u53D6\u5916\u56F4\u8BB0\u5F55":"\u6B63\u5728\u8F7D\u5165\u9AD8\u7A0B";let i=-1;S("heightWalk").onclick=()=>{e.length&&(i=(i+1)%e.length,zn(e[i]))}}async function WI(n){i0(n),QI(),Hn={},nc=null,Li=null,ss=!1,S("shapeToggle").setAttribute("aria-pressed","false"),S("overlayNote").hidden=!0,S("shapeToggle").disabled=!0,S("modelAlpha").value="100",S("heightWalk").disabled=!0,S("heightCSV").href="\u6570\u636E/"+ce+"_\u9AD8\u7A0B\u590D\u6838.csv";let e=ce;Ft("web/update/"+e+"_heights.json.gz",!0).then(t=>{n===gt&&(Hn=t,tu(),vc())}).catch(()=>{n===gt&&(S("heightWalk").textContent="\u9AD8\u7A0B\u8D44\u6599\u6682\u4E0D\u53EF\u7528")});try{let t=await Ft("web/update/"+e+"_foot.json.gz",!0);if(n!==gt)return;nc=t,Li=new Map;for(let[i,s]of Object.entries(t)){let r=s[0],A=r[0],o=r[1],a=Math.floor(A/256)*1e4+Math.floor(o/256);Li.has(a)||Li.set(a,[]),Li.get(a).push(i)}S("shapeToggle").disabled=!1}catch{n===gt&&(S("shapeToggle").textContent="\u8F6E\u5ED3\u6682\u4E0D\u53EF\u7528")}}function qI(n,e){let t=Hn[n[0]];if(!t)return"";let i=e("\u6709\u6548\u4F30\u9AD8\u6765\u6E90",t.count+" \u9879");return t.count>1&&(i+=e("\u4F30\u503C\u8DE8\u5EA6",t.lo.toFixed(2)+" \u2013 "+t.hi.toFixed(2)+" m")),t.newGba&&t.gba!=null&&(i+=e("\u8865\u91C7 GBA",t.gba.toFixed(2)+" m \xB7 "+t.gbaN+" \u50CF\u5143"+(t.gbaValid?"":" \xB7 \u5F31"))),t.used!=null&&(i+=e("\u5916\u5F62\u9AD8\u5EA6\u4FEE\u8BA2",t.old.toFixed(2)+" \u2192 "+t.used.toFixed(2)+" m")),t.reason&&(i+="<p>"+t.reason+"</p>"),'<div class="surveyHeight">'+i+"</div>"}function XI(n,e,t,i){if(!ss||!Li||document.body.classList.contains("noModels"))return;let s=S("overlayNote");if(i>2400){s.textContent="\u62C9\u8FD1\u81F3\u8857\u533A\u540E\u67E5\u770B\u5EFA\u7B51\u8F6E\u5ED3";return}s.textContent="\u9752\u8272\u4E3A\u539F\u8F6E\u5ED3\uFF0C\u91D1\u8272\u4E3A\u8865\u5EFA\u5019\u9009\u3002\u53EF\u8C03\u4F4E\u6A21\u578B\u663E\u793A\u6BD4\u4F8B\u3002";let r=i*3*Math.max(1,Ke.aspect)+300,A=xe.target.x,o=xe.target.y,a=new en,l=(g,u)=>(a.set(g,u,xn?_c(g,u):$g(g,u)).project(Ke),a);function c(g){for(let u=0;u<g.length;u+=2){let p=l(g[u],g[u+1]);n[u===0?"moveTo":"lineTo"]((1+p.x)*e*.5,(1-p.y)*t*.5)}n.closePath()}function h(g){n.lineJoin="round",n.strokeStyle="rgba(17,34,37,.7)",n.lineWidth=i>800?1.9:3,n.stroke(),n.strokeStyle=g,n.lineWidth=i>800?.9:1.45,n.stroke()}n.save(),n.beginPath();for(let g=Math.floor((A-r)/256);g<=Math.floor((A+r)/256);g++)for(let u=Math.floor((o-r)/256);u<=Math.floor((o+r)/256);u++){let p=Li.get(g*1e4+u);if(p)for(let m of p){let f=vt.get(m)||vt.get(Number(m));if(!f||!de[f[28]?"supp":"build"]?.visible)continue;let d=l(f[21],f[22]);if(!(d.z>1||d.z<-1||Math.abs(d.x)>1.55||Math.abs(d.y)>1.55))for(let M of nc[m])c(M)}}if(h("#76f3e1"),de.inferred?.visible){n.beginPath();for(let g of an){let u=l(...g.center);u.z<1&&u.z>-1&&Math.max(Math.abs(u.x),Math.abs(u.y))<1.55&&c(g.ring.flat())}h("#ffce64")}n.restore()}S("modelAlpha").oninput=()=>{va(),eu(),We()};S("shapeToggle").onclick=()=>{if(!(Rt||!Li)){if(va(),ss=!ss,S("shapeToggle").setAttribute("aria-pressed",String(ss)),S("overlayNote").hidden=!ss,ss){S("modelAlpha").value=28;let n=Ke.position.distanceTo(xe.target);Ke.position.copy(xe.target).add(new en(0,-n*1e-5,n)),xe.update()}else S("modelAlpha").value=100;We()}};var Pi={},nu={},iu=0;async function YI(n){try{let e=new Uint32Array(await Ft("web/update/"+n+"_walls.bin.gz"));if(!(e[0]<e.length))throw new Error("\u5899\u6BB5\u7D22\u5F15\u65E0\u6548");let t={};for(let i of["build","supp"]){let s=i==="build"?e.subarray(1,e[0]+1):e.subarray(e[0]+1),r=new Uint8Array((s[s.length-1]>>>8)+1);for(let A of s)r[A>>>8]=A&255;t[i]=r}return t}catch(e){return console.warn("\u5899\u6BB5\u4F9D\u636E\u6682\u4E0D\u53EF\u7528\uFF0C\u4FDD\u7559\u539F\u6750\u8D28",e),{}}}function ZI(n,e=null){let t=n[11]*24,i=e||n[12],s=(g,u)=>'<path d="M'+g.map((p,m)=>(96+p*(m%2?-1:1)*192/t).toFixed(2)).join(" ")+'Z" '+u+"/>",r=e?48:24,A=192/r,o=e?["#f5f3ee","#eab774","#7ca281","#a5b578","#c1d69d","#e1de9d","#c6b9ad","#ead4bc","#fff","#88b7c5","#a7c6bc","#ededeb","#b7bd8f"]:["#f5f3ee","#e2ded3","#90b28a","#d6dc9f","#f1d197","#c6b9ad","#8fc4ce"],a=e?["\u672A\u77E5","\u4EA4\u901A","\u4E54\u6728","\u704C\u6728","\u8349\u5730","\u8015\u5730","\u5EFA\u6210","\u88F8\u5730","\u51B0\u96EA","\u6C34\u4F53","\u6E7F\u5730","\u5176\u4ED6","\u82D4\u85D3"]:["\u672A\u77E5","\u5176\u4ED6","\u7EFF\u5730","\u8015\u5730","\u9053\u8DEF","\u5EFA\u6210","\u6C34\u57DF"],l=o.map(()=>"");for(let g=0;g<r;g++)for(let u=0,p;u<r;u=p){let m=i[r*g+u];for(p=u+1;p<r&&i[r*g+p]===m;)p++;let f=m.charCodeAt(0)-(e?65:48);l[f]+="M"+u*A+" "+g*A+"h"+(p-u)*A+"v"+A+"H"+u*A+"Z"}let c=l.map((g,u)=>g?'<path fill="'+o[u]+'" d="'+g+'"/>':"").join(""),h=t>=200?50:t>=100?20:10;return'<svg role="img" aria-label="\u6A21\u578B\u8F6E\u5ED3\u4E0E\u5468\u56F4\u5730\u7C7B\uFF0C\u5317\u671D\u4E0A" viewBox="0 0 192 192"><g shape-rendering="crispEdges">'+c+"</g>"+(n[14].length?s(n[14],'fill="#fff7" stroke="#80472a" stroke-width="1.75" stroke-dasharray="4 2"'):"")+(n[26].length?s(n[26],'fill="none" stroke="#b24f0c" stroke-width="1.65"'):"")+n[13].map(g=>s(g,'fill="#ffffff42" stroke="white" stroke-width="4"')+s(g,'fill="none" stroke="#074538" stroke-width="2"')).join("")+'<g fill="#123e35" font-family="system-ui" font-size="10"><rect fill="#fffe" x="5" y="5" rx="3" width="18" height="29"/><path d="M14 8 9 21 14 18 19 21Z"/><text x="10" y="31">N</text><rect fill="#fffe" rx="3" x="5" y="169" width="'+(40+192*h/t)+'" height="18"/><path stroke="#123e35" stroke-width="1.5" fill="none" d="M10 176v5h'+192*h/t+'v-5"/><text x="'+(14+192*h/t)+'" y="181">'+h+' m</text></g></svg><div class="soilKeys">'+a.map((g,u)=>l[u]?'<span><i style="background:'+o[u]+'"></i>'+g+"</span>":"").join("")+"</div>"}async function JI(n){jI(n);let e=ce;try{let t=await Ft("web/update/"+e+"_detail.json.gz",!0);if(ce!==e||n!==gt)return;let i=new ai(1,1,1),s=i.attributes.position,r=ln.joinery8=new Bi({vertexColors:!0,roughness:.64,metalness:.08,flatShading:!0});r.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.23,step(.016,diffuseColor.b-diffuseColor.r));`)};let A={};for(let[a,l]of Object.entries(t.templates)){let c=[],h=[],g=[];for(let[p,m,f,d,M,x,_]of l){let E=new Pe("#"+_),b=c.length/3;for(let w=0;w<s.count;w++)c.push(s.getX(w)<0?p:m,s.getY(w)<0?f:d,s.getZ(w)<0?M:x),h.push(E.r,E.g,E.b);for(let w of i.index.array)g.push(b+w)}let u=A[a]=new xt;u.setAttribute("position",new ct(c,3)),u.setAttribute("color",new ct(h,3)),u.setIndex(g),u.computeVertexNormals()}i.dispose();let o=new yt;for(let a of t.sets){let l=de[a.layer];if(!l)continue;let c=new Map;for(let h of a.items){let g=Math.floor(h[0]/100)*100+Math.floor(h[1]/100);c.has(g)||c.set(g,[]),c.get(g).push(h)}for(let h of c.values()){let g=new qi(A[a.style],r,h.length);h.forEach(([u,p,m,f,d,M],x)=>{o.position.set(u,p,m),o.rotation.set(0,0,f),o.scale.set(d,1,M),o.updateMatrix(),g.setMatrixAt(x,o.matrix)}),g.instanceMatrix.needsUpdate=!0,g.computeBoundingSphere(),g.userData={key:"joinery8",core:!0,inCounty:3},g.receiveShadow=!0,g.raycast=()=>{},l.add(g)}}We()}catch(t){n===gt&&console.warn("\u4FDD\u7559\u57FA\u7840\u95E8\u7A97\uFF0C\u8FD1\u666F\u6784\u4EF6\u6682\u7F3A",t)}}var ga=null,ua={value:new ot(0,0,0,0)};async function jI(n){let e=ce;ga=null,ua.value.set(0,0,0,0);try{let t=await Ft("web/update/"+e+"_grove8.json.gz",!0);if(n!==gt||!de.tree)return;let i=new Map;for(let c of t){let h=Math.floor(c[0]/100)*100+Math.floor(c[1]/100);i.has(h)||i.set(h,[]),i.get(h).push(c)}let s=new Mr(.68,1,1,6);s.rotateX(Math.PI/2);let r=new xr(1,1),A=r.getAttribute("position");for(let c=0;c<A.count;c++){let h=new en().fromBufferAttribute(A,c);h.multiplyScalar(1+.115*Math.sin(7*h.x+1.48)*Math.cos(h.y*5+h.z*5.3)),A.setXYZ(c,h.x,h.y,h.z)}r.computeVertexNormals();let o=ln.bark8=Xl(6443584),a=ln.foliage8=Xl(16777215,!1);a.onBeforeCompile=c=>{c.vertexShader=`varying vec3 leafWorld;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
leafWorld=(instanceMatrix*vec4(position,1.)).xyz;`),c.fragmentShader=`varying vec3 leafWorld;
`+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 vp=leafWorld;float fine=fract(sin(dot(floor(vp*15.),vec3(32.234,18.02,3.66)))*1475.2);float grain=sin(vp.x*5.9+vp.y*3.2)*cos(vp.z*6.3+vp.y*2.8);diffuseColor.rgb*=.92+grain*.18+fine*.23;`)};let l=(c,h,g)=>{let u=new qi(c,h,g);return u.userData={key:"grove8",core:!0,inCounty:3},u.raycast=()=>{},u.frustumCulled=!1,u.count=0,u.receiveShadow=!0,de.tree.add(u),u};ga={tiles:i,trunk:l(s,o,15e3),leaves:l(r,a,45e3),tile:"",active:!1},We()}catch(t){n===gt&&console.warn("\u8FD1\u666F\u6811\u51A0\u672A\u52A0\u8F7D\uFF0C\u4F7F\u7528\u539F\u59CB\u9AD8\u5EA6\u8868\u9762",t)}}function $I(n){if(!ga)return;let e=ga,t=xe.target,i=Math.round(t.x/20)*20,s=Math.round(t.y/20)*20,r=n<230&&Math.max(Math.abs(i),Math.abs(s))<1120&&Math.max(Math.abs(i),Math.abs(s))>210;if(e.trunk.visible=e.leaves.visible=r,!r){ua.value.w=0;return}let A=190;ua.value.set(i,s,A,1);let o=i+"-"+s;if(e.tile===o)return;e.tile=o;let a=new yt,l=new Pe,c=0,h=0;for(let g=Math.floor((i-A)/100);g<=Math.floor((i+A)/100);g++)for(let u=Math.floor((s-A)/100);u<=Math.floor((s+A)/100);u++){let p=e.tiles.get(g*100+u);if(p)for(let[m,f,d,M,x,_]of p){if((m-i)**2+(f-s)**2>A*A||c>=15e3)continue;let E=(m*9.57+f*3.76)%6.283,b=M*.44,w=Math.min(.24,.051+M*.011);a.rotation.set(0,0,E),a.position.set(m,f,d+b*.5-.07),a.scale.set(w,b+.19,w),a.scale.y=w,a.scale.z=b+.19,a.updateMatrix(),e.trunk.setMatrixAt(c++,a.matrix);let T=.91+.14*Math.sin(3.27*m+f),v=_===2?.9:1.05;for(let I=0;I<3;I++){let F=E+I*2.09,U=I===0?.79:.62;a.position.set(m+(I?.35:0)*x*Math.cos(F),f+(I?.35:0)*x*Math.sin(F),d+M*(I===0?.676:I===1?.56:.493)),a.scale.set(x*U,x*U*.92,M*(I===0?.324:.24)),a.rotation.set(.05,-.1,F),a.updateMatrix(),e.leaves.setMatrixAt(h,a.matrix),l.setRGB(.09,.141,.045).multiplyScalar(T*v*(I===0?1.07:I===1?.87:.72)),e.leaves.setColorAt(h++,l)}}}e.trunk.count=c,e.leaves.count=h;for(let g of[e.trunk,e.leaves])g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0);wt.shadowMap.needsUpdate=!0}var ic=[],sa=new Map,su=0;function Mc(n,e){let t=n.dataset.record,i=Pi[t],s=ce;if(!i||!n.isConnected)return;let r=n.querySelector(".map8");n.dataset.mode=e;for(let a of n.querySelectorAll("[data-mode8]"))a.setAttribute("aria-pressed",String(a.dataset.mode8===e));let A=a=>{if(!n.isConnected||s!==ce||n.dataset.mode!==e)return;let l=a?i[11]/2:i[11];r.innerHTML=ZI(i,a)+"<p>\u6DF1\u7EFF\u4E3A\u5EFA\u7B51"+(i[14].length?"\uFF0C\u68D5\u865A\u7EBF\u4E3A\u539F\u63A8\u6F14\u9662\u5730":"")+(i[26].length?"\uFF0C\u6A59\u7EBF\u4E3A\u8C03\u6574\u540E\u9662\u5730":"")+"\u3002\u6309 "+Number(l.toFixed(2))+" \u7C73\u95F4\u8DDD\u53D6\u6837\uFF0C\u5317\u671D\u4E0A\u3002</p>"};if(e==="old"){A(null);return}sa.has(i[30])||sa.set(i[30],Ft("web/update/"+s+"_sino_"+i[30]+".json.gz",!0));let o=sa;r.setAttribute("aria-busy","true"),o.get(i[30]).then(a=>{if(!a[t])throw Error("missing");A(a[t])}).catch(()=>{o.delete(i[30]),n.isConnected&&n.dataset.mode==="new"&&(Mc(n,"old"),r.insertAdjacentHTML("beforeend","<p>\u4E00\u7C73\u5206\u7C7B\u6682\u7F3A\uFF0C\u70B9\u51FB\u4E0A\u65B9\u6309\u94AE\u53EF\u91CD\u8BD5\u3002</p>"))}).finally(()=>r.removeAttribute("aria-busy"))}document.addEventListener("click",n=>{let e=n.target.closest?.("[data-mode8]");e&&Mc(e.closest(".spaceReview"),e.dataset.mode8)});document.addEventListener("toggle",n=>{let e=n.target;e.classList?.contains("spaceReview")&&e.open&&!e.dataset.mode&&Mc(e,"new")},!0);function e0(n,e){let t=Pi[n[0]];if(!t)return"";let i=n[0],s=ic[t[22]],r=s?.[2],A=r?"https://cmr.earthdata.nasa.gov/search/concepts/"+r+".umm_json":"",o=(h,g)=>g?Math.round(100*h/g)+"% \xB7 "+mt(g)+" \u50CF\u5143":"\u65E0\u6837\u672C",a=t[9]==="\u9662\u5730\u9700\u6838\u67E5"||t[23]==="\u9662\u524D\u9000\u8BA9"||t[23]==="\u94FA\u88C5\u8C03\u8272"||t[23]==="\u91CD\u5408\u5F85\u67E5",l=t[23]==="\u539F\u8303\u56F4"||t[23]==="\u65E0\u63A8\u6F14\u9662\u5730"?t[9]:t[23],c={Residential:"\u5C45\u4F4F",Educational:"\u6559\u80B2","Public service":"\u516C\u5171\u670D\u52A1",Commercial:"\u5546\u4E1A","Sport and art":"\u6587\u4F53"}[t[35]];return'<details class="spaceReview" data-record="'+i+'"'+(a?" open":"")+"><summary>\u9662\u5730\u4E0E\u7ACB\u9762\u6838\u5BF9 <em>"+l+'</em></summary><div class="choose8"><button type="button" data-mode8="new" aria-pressed="true">SinoLC \xB7 1 \u7C73</button><button type="button" data-mode8="old" aria-pressed="false">PDLC \xB7 2 \u7C73</button></div><div class="map8"><p>\u6B63\u5728\u8BFB\u53D6\u5730\u8868\u5206\u7C7B\u2026</p></div>'+(t[24]?'<p class="flag8">\u5730\u576A\u524D\u7F18\u5185\u6536 '+t[24]+" \u7C73\u300225 \u7EC4\u504F\u79FB\u6D4B\u8BD5\u4E2D\uFF0C\u4E24\u5957\u5206\u7C7B\u7684\u8DEF\u6C34\u91CD\u53E0\u6BD4\u4F8B\u5747\u672A\u589E\u52A0\u3002</p>":"")+(t[23]==="\u94FA\u88C5\u8C03\u8272"?'<p class="flag8">\u4E24\u5957\u5730\u7C7B\u5747\u6709\u690D\u88AB\u4FE1\u53F7\uFF0C\u964D\u4F4E\u5730\u576A\u786C\u5316\u8272\uFF0C\u8FB9\u754C\u4FDD\u7559\u3002</p>':"")+e("\u4E1C\u4E9A\u8F6E\u5ED3\u4EA4\u5E76\u6BD4",t[0]?(t[0]/10).toFixed(1)+"%":"\u672A\u5339\u914D")+e("SinoLC \u5EFA\u6210\u7C7B",o(t[17],t[16]))+e("PDLC \u5EFA\u6210\u7C7B",o(t[2],t[1]))+e("\u5185\u7F29 1 \u7C73 \xB7 \u5EFA\u6210",o(t[34],t[33]))+(t[18]?e("\u5185\u5EFA\u6210\u3001\u5916\u975E\u5EFA\u6210",t[19]+" / "+t[18]+" \u5BF9"):"")+"<p>\u7ED3\u5408 CBRA \u5C4B\u9762\u5206\u7C7B\uFF0C"+t[20]+"\u3002\u786C\u5316\u5730\u9762\u4E5F\u53EF\u80FD\u88AB\u8BC6\u522B\u4E3A\u5EFA\u6210\u7C7B\u3002</p>"+(c?e("SinoBF \u7528\u9014\u63A8\u65AD",c+" \xB7 \u5F85\u6838\u5B9E"):"")+e("\u5899\u6BB5 / \u53D7\u963B",t[3]+" / "+t[4])+(t[25].length?e("\u539F\u9662\u5730\u8DEF\u6C34 \xB7 1 \u7C73",t[25].join(" / "))+e("\u539F\u9662\u5730\u8DEF\u6C34 \xB7 2 \u7C73",t[6]+" / "+t[5]):"")+(t[24]?e("\u8C03\u6574\u540E \xB7 1 \u7C73",t[31].join(" / "))+e("\u8C03\u6574\u540E \xB7 2 \u7C73",t[32].join(" / ")):"")+(t[7]?e(t[15]?"\u63A8\u6F14\u5165\u53E3":"\u5F00\u53E3\u5907\u67E5",t[7]+"\u4FA7 \xB7 "+t[8]):"")+(t[27]+t[28]+t[29]?e("\u63A8\u6F14\u7EC6\u90E8","\u7A97 "+t[27]+" \xB7 \u95E8 "+t[28]+" \xB7 \u6A90\u6C9F "+t[29]):"")+'<div class="orbit8">\u5386\u53F2\u5F71\u50CF\u6863\u6848 \xB7 \u672A\u53D6\u5F97\u539F\u7247</div>'+e("\u5168\u8272 / \u591A\u5149\u8C31\u914D\u5BF9",t[21]+" \u6761 / "+t[10]+" \u7EC4")+(s?e("\u6700\u7EC6\u5168\u8272\u91C7\u6837",s[1]+" \u7C73")+e("\u62CD\u6444\u65E5\u671F",s[0])+'<a target="_blank" rel="noopener" href="'+A+'">NASA \xB7 '+s[3]+" \u2197</a>":"")+'<p>\u6863\u6848\u8986\u76D6\u65E0\u6CD5\u786E\u8BA4\u623F\u5C4B\u5F53\u65F6\u662F\u5426\u5B58\u5728\u3002\u7ACB\u9762\u65E0\u5BF9\u5E94\u5B9E\u62CD\u3002<a href="../sources.html#eighth" target="_blank" rel="noopener">\u6570\u636E\u4E0E\u65B9\u6CD5 \u2197</a></p></details>'}function t0(n){let e=n.ground8;return e?"<p>\u5EFA\u6210\u7C7B\u50CF\u5143\u5360\u6BD4 \xB7 SinoLC "+(e[3]?Math.round(100*e[2]/e[3])+"%":"\u65E0\u6837\u672C")+"\uFF0CPDLC "+(e[1]?Math.round(100*e[0]/e[1])+"%":"\u65E0\u6837\u672C")+"\u3002\u786C\u5316\u5730\u8868\u4E5F\u53EF\u80FD\u8BA1\u5165\uFF0C\u4ECD\u5C5E\u8865\u5EFA\u5019\u9009\u3002</p>":""}function n0(){let n=S("changes8"),e=Tt.filter(t=>["\u9662\u524D\u9000\u8BA9","\u94FA\u88C5\u8C03\u8272"].includes(Pi[t[0]]?.[23]));n.disabled=!e.length,n.textContent=e.length?"\u67E5\u770B\u9662\u5730\u8C03\u6574 \xB7 "+e.length:"\u6B63\u5728\u8BFB\u53D6\u8C03\u6574\u8BB0\u5F55",n.onclick=()=>{e.length&&zn(e[su++%e.length])}}function sc(){n0(),au();let n=S("spaceWalk"),e=Tt.filter(t=>Pi[t[0]]?.[9]==="\u9662\u5730\u9700\u6838\u67E5");n.disabled=!e.length,n.textContent=e.length?"\u590D\u67E5\u9662\u5730 \xB7 "+e.length:"\u6B63\u5728\u8F7D\u5165\u9662\u5730",n.onclick=()=>{if(!e.length)return;let t=e[iu++%e.length];zn(t);let i=S("detail").querySelector(".spaceReview");i&&(i.open=!0)}}async function i0(n){Pi={},ic=[],sa=new Map,iu=0,su=0,sc(),S("multi8").href="\u6570\u636E/"+ce+"_\u591A\u6E90\u590D\u6838.csv",S("spaceCSV").href="\u6570\u636E/"+ce+"_\u7A7A\u95F4\u6838\u5BF9.csv",S("orbitCSV").href="\u6570\u636E/"+ce+"_\u6863\u6848\u5019\u9009.csv";try{let e=await Ft("web/update/"+ce+"_space.json.gz",!0);if(n!==gt)return;Pi=e.items;for(let i of Object.values(Pi))i[23]==="\u964D\u4F4E\u786C\u5316\u8272"&&(i[23]="\u94FA\u88C5\u8C03\u8272");ic=e.archives,sc();let t=vt.get(Number(ht))||vt.get(ht);t&&!S("detail").hidden&&Pi[ht]&&Cc(t)}catch{n===gt&&(S("spaceWalk").textContent="\u9662\u5730\u8D44\u6599\u6682\u4E0D\u53EF\u7528")}}function ru(n){S("stage").classList.toggle("compactInfo",n),S("foldInfo").textContent=n?"\u56FE\u5C42\u4E0E\u6838\u5BF9 \u2193":"\u6536\u8D77\u9762\u677F \u2191",S("foldInfo").setAttribute("aria-expanded",String(!n))}S("foldInfo").onclick=()=>ru(!S("stage").classList.contains("compactInfo"));matchMedia("(max-width:650px)").matches&&ru(!0);var di=null,rc={},xc=[],Au=0,ou=0,Sn=!0;function s0(n){di=n,xc=[],Au=ou=0,rc={},Sn=!0;for(let[e,t]of Object.entries(n?.patch||{})){let i=rc[e]=new Map;for(let[s,r,A]of t){let o=new Pe("#"+A);for(let a of r)i.set(a,o)}}}function r0(n,e,t,i){let s=rc[n];if(!s||!e.length)return;let r=i.getAttribute("color"),A=new Set,o=[],a=[];for(let c=0;c<e.length;c++){let h=s.get(e[c]);if(h)for(let g=0;g<3;g++){let u=t[c*3+g];A.has(u)||(A.add(u),o.push(r.getX(u),r.getY(u),r.getZ(u)),a.push(h.r,h.g,h.b))}}if(!A.size)return;let l=()=>{let c=Sn?a:o,h=0;for(let g of A)r.setXYZ(g,c[h],c[h+1],c[h+2]),h+=3;r.needsUpdate=!0};xc.push(l),l()}function A0(){if(!di)return;let n=new Map;for(let s of di.parts){let r=[s[0],s[2]==="panel"?"pv":"trim",Math.floor(s[3]/300),Math.floor(s[4]/300)].join("|");n.has(r)||n.set(r,[]),n.get(r).push(s)}let e=new yt,t=new ai,i=new Map;for(let s of n.values()){let r=de[s[0][0]];if(!r)continue;let A=s[0][2]==="panel",o=A?"panel9":"edge9",a=ln[o]||(ln[o]=new Bi({metalness:A?.3:.13,roughness:A?.32:.68})),l=new qi(t,a,s.length);for(let c=0;c<s.length;c++){let[,,,h,g,u,p,m,f,d,M]=s[c];e.position.set(h,g,u),e.rotation.set(0,0,p),e.scale.set(m,f,d),e.updateMatrix(),i.has(M)||i.set(M,new Pe("#"+M)),l.setMatrixAt(c,e.matrix),l.setColorAt(c,i.get(M))}l.userData={key:"roof9",core:!0,inCounty:3},l.raycast=()=>{},l.receiveShadow=!0,l.computeBoundingSphere(),r.add(l)}}function Ac(){Sn=!Sn;for(let t of xc)t();au();let n=S("swap9");n&&(n.textContent=Sn?"\u67E5\u770B\u6539\u52A8\u524D":"\u67E5\u770B\u6539\u52A8\u540E");let e=S("mode9");e&&(e.textContent=Sn?"\u8C03\u8272\u540E":"\u6539\u52A8\u524D"),We()}function au(){let n=S("walk9"),e=S("flags9"),t=S("reset9"),i=Tt.filter(r=>di?.items[r[0]]?.[6]).sort((r,A)=>{let o=di.items[r[0]],a=di.items[A[0]];return(a[8][2]>0)-(o[8][2]>0)||a[3]-o[3]||a[2]-o[2]}),s=Tt.filter(r=>{let A=di?.items[r[0]];return A&&(A[11]||A[12])});n.disabled=t.disabled=!i.length,e.disabled=!s.length,S("csv9").href="\u6570\u636E/"+ce+"_\u5C4B\u9762\u65F6\u5E8F.csv",n.textContent=i.length?"\u5DE1\u770B\u5C4B\u9762\u8C03\u8272 \xB7 "+i.length:"\u6682\u65E0\u8C03\u8272\u8BB0\u5F55",e.textContent=s.length?"\u6838\u67E5\u8F6E\u5ED3\u548C\u9662\u5730 \xB7 "+s.length:"\u6682\u65E0\u7591\u70B9",t.textContent=Sn?"\u663E\u793A\u6539\u52A8\u524D\u7684\u5C4B\u9762":"\u6062\u590D\u8DE8\u671F\u8C03\u8272\u548C\u6784\u4EF6",t.setAttribute("aria-pressed",String(!Sn)),t.onclick=Ac,n.onclick=()=>{Sn||Ac(),zn(i[Au++%i.length])},e.onclick=()=>zn(s[ou++%s.length])}function lu(n){let e=di?.items[n];if(!e)return"";let[t,i,s,r,A,o,a,l,c,h,g,u,p,m,f]=e,d=i.map((w,T)=>{let v=t?Math.round(100*w/t):0;return'<div title="'+(2016+T)+" \u5E74\uFF0C\u547D\u4E2D "+w+" / "+t+'"><span>'+(t?v+"%":"\u2014")+'</span><i style="--load:'+v+'%"></i><span>'+(2016+T)+"</span></div>"}).join(""),M=w=>'<i style="background:#'+w+'" title="#'+w+'"></i>',x=a?'<div class="paint9">'+M(o)+" \u2192 "+M(a)+' <span id="mode9">'+(Sn?"\u8C03\u8272\u540E":"\u6539\u52A8\u524D")+'</span><button id="swap9">'+(Sn?"\u67E5\u770B\u6539\u52A8\u524D":"\u67E5\u770B\u6539\u52A8\u540E")+"</button></div>":"",_=u||p?'<p class="warn9">'+(u?"\u8F6E\u5ED3\u5916\u4FA7\u591A\u6B21\u51FA\u73B0\u5C4B\u9762\u4FE1\u53F7\u3002":"")+(p?"\u63A8\u6F14\u9662\u5730\u4E0E\u5386\u53F2\u5C4B\u9762\u53CD\u590D\u91CD\u53E0\u3002":"")+"\u5EFA\u8BAE\u590D\u67E5\u3002</p>":"",E=c[2]?"\u7591\u4F3C\u5149\u4F0F\u9635\u5217\uFF0C\u6392\u5E03\u672A\u7ECF\u5B9E\u6D4B\u3002":c[1]?"\u5C4B\u810A\u76D6\u677F\u6309\u6A21\u578B\u5761\u9762\u63A8\u6F14\u3002":c[0]?"\u5E73\u9876\u538B\u8FB9\u6309\u6A21\u578B\u8FB9\u7F18\u63A8\u6F14\u3002":"",b=di.dates.map((w,T)=>"<div><span>"+w.slice(0,2)+"/"+w.slice(2)+"</span><i "+(f[T]?'style="background:#'+f[T]+'" title="#'+f[T]+'"':'class="na9"')+"></i><span>"+(m[T]||"\u2014")+"</span></div>").join("");return'<section class="series9"><div class="title9"><b>\u5C4B\u9762\u65F6\u5E8F</b><small>'+A+"</small></div>"+x+"<details "+(a||u||p?"open":"")+'><summary>2016\u20132021 \u5E74\u5C4B\u9762\u547D\u4E2D\u7387</summary><div class="bars9">'+d+"</div><p>CBRA \u5206\u7C7B \xB7 \u6BCF\u5E74 "+t+" \u4E2A\u6837\u672C\u3002\u4EC5\u4F5C\u6BD4\u5BF9\uFF0C\u4E0D\u80FD\u636E\u6B64\u8BA4\u5B9A\u5EFA\u9020\u5E74\u4EFD\u3002</p><p>2026 \u5E74\u771F\u5F69\u8272 \xB7 "+r+" / 6 \u671F\u53EF\u7528\u3002\u8F6E\u5ED3\u8986\u76D6\u81F3\u5C11 85% \u7684 10 \u7C73\u50CF\u5143\u6709 "+s+' \u4E2A\u3002</p><p>\u5404\u671F\u4E2D\u503C\u8272\u4E0E\u6709\u6548\u50CF\u5143\u6570</p><div class="bars9 colors9">'+b+"</div>"+(h.length?"<p>\u8F6E\u5ED3\u5185\u5916\u6709\u6548\u70B9\u5BF9 "+h[0]+" \u7EC4\uFF0C\u81F3\u5C11\u56DB\u5E74\u5185\u6709\u5916\u65E0 "+h[1]+" \u7EC4\uFF0C\u5185\u65E0\u5916\u6709 "+h[2]+" \u7EC4\u3002</p>":"")+(g.length?"<p>\u9662\u5730\u5185\u6BCF\u5E74 "+g[0]+" \u4E2A\u6837\u672C\uFF0C\u5C4B\u9762\u5206\u7C7B\u547D\u4E2D\u6570\u4F9D\u6B21\u4E3A "+g.slice(1).join("\u3001")+"\u3002</p>":"")+(l?"<p>ChinaPV \u6591\u5757\u91CD\u53E0 "+l+"%\uFF0C\u53EF\u80FD\u5305\u542B\u5468\u8FB9\u8BBE\u65BD\u3002</p>":"")+(E?"<p>"+E+"</p>":"")+'<a href="../sources.html#ninth" target="_blank" rel="noopener">\u91C7\u6837\u65B9\u6CD5\u4E0E\u7CBE\u5EA6\u8BF4\u660E \u2197</a></details>'+_+"</section>"}S("detail").addEventListener("click",n=>{n.target.id==="swap9"&&Ac()});function o0(){if(Ht.clientWidth>650||Ht.clientHeight<410)return;let n=Ke.position.clone().sub(xe.target);if(n.z<=0)return;let e=new en(0,1,0).applyQuaternion(Ke.quaternion);e.addScaledVector(n,-e.z/n.z);let t=e.multiplyScalar(-.75*n.length()*Math.tan(Math.PI*Ke.getEffectiveFOV()/360));xe.target.add(t),Ke.position.add(t),xe.update()}zg(new URLSearchParams(location.search).get("site")==="NX"?"NX":"LH");})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
