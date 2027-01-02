(()=>{var Fi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ri={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hg=0,ec=1,gg=2;var oA=1,ug=2,ni=3,ui=0,on=1,Qt=2,mi=0,Zi=1,tc=2,nc=3,ic=4,dg=5,Si=100,fg=101,pg=102,mg=103,Cg=104,Ig=200,yg=201,vg=202,Mg=203,io=204,so=205,_g=206,xg=207,Bg=208,wg=209,Sg=210,bg=211,Eg=212,Dg=213,Tg=214,Po=0,Uo=1,No=2,Ji=3,Ho=4,Go=5,ko=6,Oo=7,sc=0,Fg=1,Rg=2,Ci=0,Lg=1,Pg=2,Ug=3,Ng=4,Hg=5,Gg=6,kg=7;var rc=300,ss=301,rs=302,zo=303,Vo=304,aA=306,ro=1e3,wi=1001,Ao=1002,en=1003,Og=1004;var lA=1005;var rn=1006,Qo=1007;var bn=1008,Ac=1008,On=1009,oc=1010,ac=1011,Ys=1012,Wo=1013,Li=1014,zn=1015,Zs=1016,Ko=1017,qo=1018,Js=1020,lc=35902,cc=35899,hc=1021,gc=1022,Wt=1023,Ps=1026,js=1027,Xo=1028,Yo=1029,uc=1030,Zo=1031;var Jo=1033,cA=33776,hA=33777,gA=33778,uA=33779,jo=35840,$o=35841,ea=35842,ta=35843,na=36196,ia=37492,sa=37496,ra=37808,Aa=37809,oa=37810,aa=37811,la=37812,ca=37813,ha=37814,ga=37815,ua=37816,da=37817,fa=37818,pa=37819,ma=37820,Ca=37821,Ia=36492,ya=36494,va=36495,Ma=36283,_a=36284,xa=36285,Ba=36286;var br=2300,oo=2301,to=2302,zl=2400,Vl=2401,Ql=2402;var zg=3200,Vg=3201;var dc=0,Qg=1,Ii="",Vt="srgb",ji="srgb-linear",Er="linear",nt="srgb";var Yi=7680;var Wl=519,Wg=512,Kg=513,qg=514,fc=515,Xg=516,Yg=517,Zg=518,Jg=519,Kl=35044;var pc="300 es",Nn=2e3,Dr=2001;var Zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,A=s.length;r<A;r++)s[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fh=1234567,Fs=Math.PI/180,Us=180/Math.PI;function As(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function We(n,e,t){return Math.max(e,Math.min(t,n))}function mc(n,e){return(n%e+e)%e}function Fd(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Rd(n,e,t){return n!==e?(t-n)/(e-n):0}function Br(n,e,t){return(1-t)*n+t*e}function Ld(n,e,t,i){return Br(n,e,1-Math.exp(-t*i))}function Pd(n,e=1){return e-Math.abs(mc(n,e*2)-e)}function Ud(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Nd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Hd(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Gd(n,e){return n+Math.random()*(e-n)}function kd(n){return n*(.5-Math.random())}function Od(n){n!==void 0&&(Fh=n);let e=Fh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zd(n){return n*Fs}function Vd(n){return n*Us}function Qd(n){return(n&n-1)===0&&n!==0}function Wd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Kd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function qd(n,e,t,i,s){let r=Math.cos,A=Math.sin,o=r(t/2),a=A(t/2),l=r((e+i)/2),c=A((e+i)/2),h=r((e-i)/2),g=A((e-i)/2),u=r((i-e)/2),p=A((i-e)/2);switch(s){case"XYX":n.set(o*c,a*h,a*g,o*l);break;case"YZY":n.set(a*g,o*c,a*h,o*l);break;case"ZXZ":n.set(a*h,a*g,o*c,o*l);break;case"XZX":n.set(o*c,a*p,a*u,o*l);break;case"YXY":n.set(a*u,o*c,a*p,o*l);break;case"ZYZ":n.set(a*p,a*u,o*c,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ts(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function sn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var dA={DEG2RAD:Fs,RAD2DEG:Us,generateUUID:As,clamp:We,euclideanModulo:mc,mapLinear:Fd,inverseLerp:Rd,lerp:Br,damp:Ld,pingpong:Pd,smoothstep:Ud,smootherstep:Nd,randInt:Hd,randFloat:Gd,randFloatSpread:kd,seededRandom:Od,degToRad:zd,radToDeg:Vd,isPowerOfTwo:Qd,ceilPowerOfTwo:Wd,floorPowerOfTwo:Kd,setQuaternionFromProperEuler:qd,normalize:sn,denormalize:Ts},oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,A=this.y-e.y;return this.x=r*i-A*s+e.x,this.y=r*s+A*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,A,o){let a=i[s+0],l=i[s+1],c=i[s+2],h=i[s+3],g=r[A+0],u=r[A+1],p=r[A+2],m=r[A+3];if(o===0){e[t+0]=a,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(o===1){e[t+0]=g,e[t+1]=u,e[t+2]=p,e[t+3]=m;return}if(h!==m||a!==g||l!==u||c!==p){let f=1-o,d=a*g+l*u+c*p+h*m,x=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let E=Math.sqrt(v),b=Math.atan2(E,d*x);f=Math.sin(f*b)/E,o=Math.sin(o*b)/E}let C=o*x;if(a=a*f+g*C,l=l*f+u*C,c=c*f+p*C,h=h*f+m*C,f===1-o){let E=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=E,l*=E,c*=E,h*=E}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,A){let o=i[s],a=i[s+1],l=i[s+2],c=i[s+3],h=r[A],g=r[A+1],u=r[A+2],p=r[A+3];return e[t]=o*p+c*h+a*u-l*g,e[t+1]=a*p+c*g+l*h-o*u,e[t+2]=l*p+c*u+o*g-a*h,e[t+3]=c*p-o*h-a*g-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,A=e._order,o=Math.cos,a=Math.sin,l=o(i/2),c=o(s/2),h=o(r/2),g=a(i/2),u=a(s/2),p=a(r/2);switch(A){case"XYZ":this._x=g*c*h+l*u*p,this._y=l*u*h-g*c*p,this._z=l*c*p+g*u*h,this._w=l*c*h-g*u*p;break;case"YXZ":this._x=g*c*h+l*u*p,this._y=l*u*h-g*c*p,this._z=l*c*p-g*u*h,this._w=l*c*h+g*u*p;break;case"ZXY":this._x=g*c*h-l*u*p,this._y=l*u*h+g*c*p,this._z=l*c*p+g*u*h,this._w=l*c*h-g*u*p;break;case"ZYX":this._x=g*c*h-l*u*p,this._y=l*u*h+g*c*p,this._z=l*c*p-g*u*h,this._w=l*c*h+g*u*p;break;case"YZX":this._x=g*c*h+l*u*p,this._y=l*u*h+g*c*p,this._z=l*c*p-g*u*h,this._w=l*c*h-g*u*p;break;case"XZY":this._x=g*c*h-l*u*p,this._y=l*u*h-g*c*p,this._z=l*c*p+g*u*h,this._w=l*c*h+g*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+A)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],A=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10],g=i+o+h;if(g>0){let u=.5/Math.sqrt(g+1);this._w=.25/u,this._x=(c-a)*u,this._y=(r-l)*u,this._z=(A-s)*u}else if(i>o&&i>h){let u=2*Math.sqrt(1+i-o-h);this._w=(c-a)/u,this._x=.25*u,this._y=(s+A)/u,this._z=(r+l)/u}else if(o>h){let u=2*Math.sqrt(1+o-i-h);this._w=(r-l)/u,this._x=(s+A)/u,this._y=.25*u,this._z=(a+c)/u}else{let u=2*Math.sqrt(1+h-i-o);this._w=(A-s)/u,this._x=(r+l)/u,this._y=(a+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,A=e._w,o=t._x,a=t._y,l=t._z,c=t._w;return this._x=i*c+A*o+s*l-r*a,this._y=s*c+A*a+r*o-i*l,this._z=r*c+A*l+i*a-s*o,this._w=A*c-i*o-s*a-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,A=this._w,o=A*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=A,this._x=i,this._y=s,this._z=r,this;let a=1-o*o;if(a<=Number.EPSILON){let u=1-t;return this._w=u*A+t*this._w,this._x=u*i+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let l=Math.sqrt(a),c=Math.atan2(l,o),h=Math.sin((1-t)*c)/l,g=Math.sin(t*c)/l;return this._w=A*h+this._w*g,this._x=i*h+this._x*g,this._y=s*h+this._y*g,this._z=r*h+this._z*g,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,A=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*A,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*A,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*A,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,A=e.y,o=e.z,a=e.w,l=2*(A*s-o*i),c=2*(o*t-r*s),h=2*(r*i-A*t);return this.x=t+a*l+A*h-o*c,this.y=i+a*c+o*l-r*h,this.z=s+a*h+r*c-A*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,A=t.x,o=t.y,a=t.z;return this.x=s*a-r*o,this.y=r*A-i*a,this.z=i*o-s*A,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fl.copy(this).projectOnVector(e),this.sub(fl)}reflect(e){return this.sub(fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fl=new R,Rh=new Sn,Oe=class n{constructor(e,t,i,s,r,A,o,a,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,A,o,a,l)}set(e,t,i,s,r,A,o,a,l){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=a,c[6]=i,c[7]=A,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,A=i[0],o=i[3],a=i[6],l=i[1],c=i[4],h=i[7],g=i[2],u=i[5],p=i[8],m=s[0],f=s[3],d=s[6],x=s[1],v=s[4],C=s[7],E=s[2],b=s[5],S=s[8];return r[0]=A*m+o*x+a*E,r[3]=A*f+o*v+a*b,r[6]=A*d+o*C+a*S,r[1]=l*m+c*x+h*E,r[4]=l*f+c*v+h*b,r[7]=l*d+c*C+h*S,r[2]=g*m+u*x+p*E,r[5]=g*f+u*v+p*b,r[8]=g*d+u*C+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],A=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*A*c-t*o*l-i*r*c+i*o*a+s*r*l-s*A*a}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],A=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=c*A-o*l,g=o*a-c*r,u=l*r-A*a,p=t*h+i*g+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=h*m,e[1]=(s*l-c*i)*m,e[2]=(o*i-s*A)*m,e[3]=g*m,e[4]=(c*t-s*a)*m,e[5]=(s*r-o*t)*m,e[6]=u*m,e[7]=(i*a-l*t)*m,e[8]=(A*t-i*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,A,o){let a=Math.cos(r),l=Math.sin(r);return this.set(i*a,i*l,-i*(a*A+l*o)+A+e,-s*l,s*a,-s*(-l*A+a*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(pl.makeScale(e,t)),this}rotate(e){return this.premultiply(pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pl=new Oe;function Cc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ns(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jg(){let n=Ns("canvas");return n.style.display="block",n}var Lh={};function Hs(n){n in Lh||(Lh[n]=!0,console.warn(n))}function $g(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Ph=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uh=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xd(){let n={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(s,r,A){return this.enabled===!1||r===A||!r||!A||(this.spaces[r].transfer===nt&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[A].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[A].fromXYZ)),this.spaces[A].transfer===nt&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,A){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[A].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Hs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Hs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ji]:{primaries:e,whitePoint:i,transfer:Er,toXYZ:Ph,fromXYZ:Uh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:i,transfer:nt,toXYZ:Ph,fromXYZ:Uh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),n}var Ze=Xd();function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ms,ao=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ms===void 0&&(ms=Ns("canvas")),ms.width=e.width,ms.height=e.height;let s=ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ms}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ns("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let A=0;A<r.length;A++)r[A]=gi(r[A]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(gi(t[i]/255)*255):t[i]=gi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yd=0,Gs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=As(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let A=0,o=s.length;A<o;A++)s[A].isDataTexture?r.push(ml(s[A].image)):r.push(ml(s[A]))}else r=ml(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ml(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ao.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zd=0,Cl=new R,An=class n extends Zn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=wi,s=wi,r=rn,A=bn,o=Wt,a=On,l=n.DEFAULT_ANISOTROPY,c=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=As(),this.name="",this.source=new Gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=A,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cl).x}get height(){return this.source.getSize(Cl).y}get depth(){return this.source.getSize(Cl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ro:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case Ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ro:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case Ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=rc;An.DEFAULT_ANISOTROPY=1;var gt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,A=e.elements;return this.x=A[0]*t+A[4]*i+A[8]*s+A[12]*r,this.y=A[1]*t+A[5]*i+A[9]*s+A[13]*r,this.z=A[2]*t+A[6]*i+A[10]*s+A[14]*r,this.w=A[3]*t+A[7]*i+A[11]*s+A[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,a=e.elements,l=a[0],c=a[4],h=a[8],g=a[1],u=a[5],p=a[9],m=a[2],f=a[6],d=a[10];if(Math.abs(c-g)<.01&&Math.abs(h-m)<.01&&Math.abs(p-f)<.01){if(Math.abs(c+g)<.1&&Math.abs(h+m)<.1&&Math.abs(p+f)<.1&&Math.abs(l+u+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,C=(u+1)/2,E=(d+1)/2,b=(c+g)/4,S=(h+m)/4,F=(p+f)/4;return v>C&&v>E?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=b/i,r=S/i):C>E?C<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),i=b/s,r=F/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=S/r,s=F/r),this.set(i,s,r,t),this}let x=Math.sqrt((f-p)*(f-p)+(h-m)*(h-m)+(g-c)*(g-c));return Math.abs(x)<.001&&(x=1),this.x=(f-p)/x,this.y=(h-m)/x,this.z=(g-c)/x,this.w=Math.acos((l+u+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lo=class extends Zn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new An(s);this.textures=[];let A=i.count;for(let o=0;o<A;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends lo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Tr=class extends An{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var co=class extends An{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let A=0,o=r.count;A<o;A++)e.isMesh===!0?e.getVertexPosition(A,Ln):Ln.fromBufferAttribute(r,A),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bA.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bA.copy(i.boundingBox)),bA.applyMatrix4(e.matrixWorld),this.union(bA)}let s=e.children;for(let r=0,A=s.length;r<A;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mr),EA.subVectors(this.max,mr),Cs.subVectors(e.a,mr),Is.subVectors(e.b,mr),ys.subVectors(e.c,mr),yi.subVectors(Is,Cs),vi.subVectors(ys,Is),Wi.subVectors(Cs,ys);let t=[0,-yi.z,yi.y,0,-vi.z,vi.y,0,-Wi.z,Wi.y,yi.z,0,-yi.x,vi.z,0,-vi.x,Wi.z,0,-Wi.x,-yi.y,yi.x,0,-vi.y,vi.x,0,-Wi.y,Wi.x,0];return!Il(t,Cs,Is,ys,EA)||(t=[1,0,0,0,1,0,0,0,1],!Il(t,Cs,Is,ys,EA))?!1:(DA.crossVectors(yi,vi),t=[DA.x,DA.y,DA.z],Il(t,Cs,Is,ys,EA))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new R,new R,new R,new R,new R,new R,new R,new R],Ln=new R,bA=new jn,Cs=new R,Is=new R,ys=new R,yi=new R,vi=new R,Wi=new R,mr=new R,EA=new R,DA=new R,Ki=new R;function Il(n,e,t,i,s){for(let r=0,A=n.length-3;r<=A;r+=3){Ki.fromArray(n,r);let o=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),a=e.dot(Ki),l=t.dot(Ki),c=i.dot(Ki);if(Math.max(-Math.max(a,l,c),Math.min(a,l,c))>o)return!1}return!0}var Jd=new jn,Cr=new R,yl=new R,di=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Jd.setFromPoints(e).getCenter(i);let s=0;for(let r=0,A=e.length;r<A;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Cr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(yl)),this.expandByPoint(Cr.copy(e.center).sub(yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},oi=new R,vl=new R,TA=new R,Mi=new R,Ml=new R,FA=new R,_l=new R,bi=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){vl.copy(e).add(t).multiplyScalar(.5),TA.copy(t).sub(e).normalize(),Mi.copy(this.origin).sub(vl);let r=e.distanceTo(t)*.5,A=-this.direction.dot(TA),o=Mi.dot(this.direction),a=-Mi.dot(TA),l=Mi.lengthSq(),c=Math.abs(1-A*A),h,g,u,p;if(c>0)if(h=A*a-o,g=A*o-a,p=r*c,h>=0)if(g>=-p)if(g<=p){let m=1/c;h*=m,g*=m,u=h*(h+A*g+2*o)+g*(A*h+g+2*a)+l}else g=r,h=Math.max(0,-(A*g+o)),u=-h*h+g*(g+2*a)+l;else g=-r,h=Math.max(0,-(A*g+o)),u=-h*h+g*(g+2*a)+l;else g<=-p?(h=Math.max(0,-(-A*r+o)),g=h>0?-r:Math.min(Math.max(-r,-a),r),u=-h*h+g*(g+2*a)+l):g<=p?(h=0,g=Math.min(Math.max(-r,-a),r),u=g*(g+2*a)+l):(h=Math.max(0,-(A*r+o)),g=h>0?r:Math.min(Math.max(-r,-a),r),u=-h*h+g*(g+2*a)+l);else g=A>0?-r:r,h=Math.max(0,-(A*g+o)),u=-h*h+g*(g+2*a)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(vl).addScaledVector(TA,g),u}intersectSphere(e,t){oi.subVectors(e.center,this.origin);let i=oi.dot(this.direction),s=oi.dot(oi)-i*i,r=e.radius*e.radius;if(s>r)return null;let A=Math.sqrt(r-s),o=i-A,a=i+A;return a<0?null:o<0?this.at(a,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,A,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,g=this.origin;return l>=0?(i=(e.min.x-g.x)*l,s=(e.max.x-g.x)*l):(i=(e.max.x-g.x)*l,s=(e.min.x-g.x)*l),c>=0?(r=(e.min.y-g.y)*c,A=(e.max.y-g.y)*c):(r=(e.max.y-g.y)*c,A=(e.min.y-g.y)*c),i>A||r>s||((r>i||isNaN(i))&&(i=r),(A<s||isNaN(s))&&(s=A),h>=0?(o=(e.min.z-g.z)*h,a=(e.max.z-g.z)*h):(o=(e.max.z-g.z)*h,a=(e.min.z-g.z)*h),i>a||o>s)||((o>i||i!==i)&&(i=o),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,i,s,r){Ml.subVectors(t,e),FA.subVectors(i,e),_l.crossVectors(Ml,FA);let A=this.direction.dot(_l),o;if(A>0){if(s)return null;o=1}else if(A<0)o=-1,A=-A;else return null;Mi.subVectors(this.origin,e);let a=o*this.direction.dot(FA.crossVectors(Mi,FA));if(a<0)return null;let l=o*this.direction.dot(Ml.cross(Mi));if(l<0||a+l>A)return null;let c=-o*Mi.dot(_l);return c<0?null:this.at(c/A,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class n{constructor(e,t,i,s,r,A,o,a,l,c,h,g,u,p,m,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,A,o,a,l,c,h,g,u,p,m,f)}set(e,t,i,s,r,A,o,a,l,c,h,g,u,p,m,f){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=A,d[9]=o,d[13]=a,d[2]=l,d[6]=c,d[10]=h,d[14]=g,d[3]=u,d[7]=p,d[11]=m,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/vs.setFromMatrixColumn(e,0).length(),r=1/vs.setFromMatrixColumn(e,1).length(),A=1/vs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*A,t[9]=i[9]*A,t[10]=i[10]*A,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,A=Math.cos(i),o=Math.sin(i),a=Math.cos(s),l=Math.sin(s),c=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let g=A*c,u=A*h,p=o*c,m=o*h;t[0]=a*c,t[4]=-a*h,t[8]=l,t[1]=u+p*l,t[5]=g-m*l,t[9]=-o*a,t[2]=m-g*l,t[6]=p+u*l,t[10]=A*a}else if(e.order==="YXZ"){let g=a*c,u=a*h,p=l*c,m=l*h;t[0]=g+m*o,t[4]=p*o-u,t[8]=A*l,t[1]=A*h,t[5]=A*c,t[9]=-o,t[2]=u*o-p,t[6]=m+g*o,t[10]=A*a}else if(e.order==="ZXY"){let g=a*c,u=a*h,p=l*c,m=l*h;t[0]=g-m*o,t[4]=-A*h,t[8]=p+u*o,t[1]=u+p*o,t[5]=A*c,t[9]=m-g*o,t[2]=-A*l,t[6]=o,t[10]=A*a}else if(e.order==="ZYX"){let g=A*c,u=A*h,p=o*c,m=o*h;t[0]=a*c,t[4]=p*l-u,t[8]=g*l+m,t[1]=a*h,t[5]=m*l+g,t[9]=u*l-p,t[2]=-l,t[6]=o*a,t[10]=A*a}else if(e.order==="YZX"){let g=A*a,u=A*l,p=o*a,m=o*l;t[0]=a*c,t[4]=m-g*h,t[8]=p*h+u,t[1]=h,t[5]=A*c,t[9]=-o*c,t[2]=-l*c,t[6]=u*h+p,t[10]=g-m*h}else if(e.order==="XZY"){let g=A*a,u=A*l,p=o*a,m=o*l;t[0]=a*c,t[4]=-h,t[8]=l*c,t[1]=g*h+m,t[5]=A*c,t[9]=u*h-p,t[2]=p*h-u,t[6]=o*c,t[10]=m*h+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jd,e,$d)}lookAt(e,t,i){let s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),_i.crossVectors(i,mn),_i.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),_i.crossVectors(i,mn)),_i.normalize(),RA.crossVectors(mn,_i),s[0]=_i.x,s[4]=RA.x,s[8]=mn.x,s[1]=_i.y,s[5]=RA.y,s[9]=mn.y,s[2]=_i.z,s[6]=RA.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,A=i[0],o=i[4],a=i[8],l=i[12],c=i[1],h=i[5],g=i[9],u=i[13],p=i[2],m=i[6],f=i[10],d=i[14],x=i[3],v=i[7],C=i[11],E=i[15],b=s[0],S=s[4],F=s[8],y=s[12],M=s[1],T=s[5],P=s[9],k=s[13],z=s[2],K=s[6],W=s[10],j=s[14],V=s[3],Ae=s[7],de=s[11],ye=s[15];return r[0]=A*b+o*M+a*z+l*V,r[4]=A*S+o*T+a*K+l*Ae,r[8]=A*F+o*P+a*W+l*de,r[12]=A*y+o*k+a*j+l*ye,r[1]=c*b+h*M+g*z+u*V,r[5]=c*S+h*T+g*K+u*Ae,r[9]=c*F+h*P+g*W+u*de,r[13]=c*y+h*k+g*j+u*ye,r[2]=p*b+m*M+f*z+d*V,r[6]=p*S+m*T+f*K+d*Ae,r[10]=p*F+m*P+f*W+d*de,r[14]=p*y+m*k+f*j+d*ye,r[3]=x*b+v*M+C*z+E*V,r[7]=x*S+v*T+C*K+E*Ae,r[11]=x*F+v*P+C*W+E*de,r[15]=x*y+v*k+C*j+E*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],A=e[1],o=e[5],a=e[9],l=e[13],c=e[2],h=e[6],g=e[10],u=e[14],p=e[3],m=e[7],f=e[11],d=e[15];return p*(+r*a*h-s*l*h-r*o*g+i*l*g+s*o*u-i*a*u)+m*(+t*a*u-t*l*g+r*A*g-s*A*u+s*l*c-r*a*c)+f*(+t*l*h-t*o*u-r*A*h+i*A*u+r*o*c-i*l*c)+d*(-s*o*c-t*a*h+t*o*g+s*A*h-i*A*g+i*a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],A=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=e[9],g=e[10],u=e[11],p=e[12],m=e[13],f=e[14],d=e[15],x=h*f*l-m*g*l+m*a*u-o*f*u-h*a*d+o*g*d,v=p*g*l-c*f*l-p*a*u+A*f*u+c*a*d-A*g*d,C=c*m*l-p*h*l+p*o*u-A*m*u-c*o*d+A*h*d,E=p*h*a-c*m*a-p*o*g+A*m*g+c*o*f-A*h*f,b=t*x+i*v+s*C+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return e[0]=x*S,e[1]=(m*g*r-h*f*r-m*s*u+i*f*u+h*s*d-i*g*d)*S,e[2]=(o*f*r-m*a*r+m*s*l-i*f*l-o*s*d+i*a*d)*S,e[3]=(h*a*r-o*g*r-h*s*l+i*g*l+o*s*u-i*a*u)*S,e[4]=v*S,e[5]=(c*f*r-p*g*r+p*s*u-t*f*u-c*s*d+t*g*d)*S,e[6]=(p*a*r-A*f*r-p*s*l+t*f*l+A*s*d-t*a*d)*S,e[7]=(A*g*r-c*a*r+c*s*l-t*g*l-A*s*u+t*a*u)*S,e[8]=C*S,e[9]=(p*h*r-c*m*r-p*i*u+t*m*u+c*i*d-t*h*d)*S,e[10]=(A*m*r-p*o*r+p*i*l-t*m*l-A*i*d+t*o*d)*S,e[11]=(c*o*r-A*h*r-c*i*l+t*h*l+A*i*u-t*o*u)*S,e[12]=E*S,e[13]=(c*m*s-p*h*s+p*i*g-t*m*g-c*i*f+t*h*f)*S,e[14]=(p*o*s-A*m*s-p*i*a+t*m*a+A*i*f-t*o*f)*S,e[15]=(A*h*s-c*o*s+c*i*a-t*h*a-A*i*g+t*o*g)*S,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,A=e.x,o=e.y,a=e.z,l=r*A,c=r*o;return this.set(l*A+i,l*o-s*a,l*a+s*o,0,l*o+s*a,c*o+i,c*a-s*A,0,l*a-s*o,c*a+s*A,r*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,A){return this.set(1,i,r,0,e,1,A,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,A=t._y,o=t._z,a=t._w,l=r+r,c=A+A,h=o+o,g=r*l,u=r*c,p=r*h,m=A*c,f=A*h,d=o*h,x=a*l,v=a*c,C=a*h,E=i.x,b=i.y,S=i.z;return s[0]=(1-(m+d))*E,s[1]=(u+C)*E,s[2]=(p-v)*E,s[3]=0,s[4]=(u-C)*b,s[5]=(1-(g+d))*b,s[6]=(f+x)*b,s[7]=0,s[8]=(p+v)*S,s[9]=(f-x)*S,s[10]=(1-(g+m))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=vs.set(s[0],s[1],s[2]).length(),A=vs.set(s[4],s[5],s[6]).length(),o=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Pn.copy(this);let l=1/r,c=1/A,h=1/o;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=c,Pn.elements[5]*=c,Pn.elements[6]*=c,Pn.elements[8]*=h,Pn.elements[9]*=h,Pn.elements[10]*=h,t.setFromRotationMatrix(Pn),i.x=r,i.y=A,i.z=o,this}makePerspective(e,t,i,s,r,A,o=Nn,a=!1){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),g=(t+e)/(t-e),u=(i+s)/(i-s),p,m;if(a)p=r/(A-r),m=A*r/(A-r);else if(o===Nn)p=-(A+r)/(A-r),m=-2*A*r/(A-r);else if(o===Dr)p=-A/(A-r),m=-A*r/(A-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=g,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,A,o=Nn,a=!1){let l=this.elements,c=2/(t-e),h=2/(i-s),g=-(t+e)/(t-e),u=-(i+s)/(i-s),p,m;if(a)p=1/(A-r),m=A/(A-r);else if(o===Nn)p=-2/(A-r),m=-(A+r)/(A-r);else if(o===Dr)p=-1/(A-r),m=-r/(A-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=g,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},vs=new R,Pn=new $e,jd=new R(0,0,0),$d=new R(1,1,1),_i=new R,RA=new R,mn=new R,Nh=new $e,Hh=new Sn,Hn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],A=s[4],o=s[8],a=s[1],l=s[5],c=s[9],h=s[2],g=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-A,r)):(this._x=Math.atan2(g,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-A,l)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(g,u),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-A,l));break;case"YZX":this._z=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-We(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(g,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Nh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hh.setFromEuler(this),this.setFromQuaternion(Hh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ef=0,Gh=new R,Ms=new Sn,ai=new $e,LA=new R,Ir=new R,tf=new R,nf=new Sn,kh=new R(1,0,0),Oh=new R(0,1,0),zh=new R(0,0,1),Vh={type:"added"},sf={type:"removed"},_s={type:"childadded",child:null},xl={type:"childremoved",child:null},Bt=class n extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new R,t=new Hn,i=new Sn,s=new R(1,1,1);function r(){i.setFromEuler(t,!1)}function A(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(A),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new Oe}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(kh,e)}rotateY(e){return this.rotateOnAxis(Oh,e)}rotateZ(e){return this.rotateOnAxis(zh,e)}translateOnAxis(e,t){return Gh.copy(e).applyQuaternion(this.quaternion),this.position.add(Gh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kh,e)}translateY(e){return this.translateOnAxis(Oh,e)}translateZ(e){return this.translateOnAxis(zh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?LA.copy(e):LA.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Ir,LA,this.up):ai.lookAt(LA,Ir,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(ai),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vh),_s.child=e,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sf),xl.child=e,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vh),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let A=this.children[i].getObjectByProperty(e,t);if(A!==void 0)return A}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,A=s.length;r<A;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,e,tf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,nf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,A=s.length;r<A;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];r(e.shapes,h)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(r(e.materials,this.material[a]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];s.animations.push(r(e.animations,a))}}if(t){let o=A(e.geometries),a=A(e.materials),l=A(e.textures),c=A(e.images),h=A(e.shapes),g=A(e.skeletons),u=A(e.animations),p=A(e.nodes);o.length>0&&(i.geometries=o),a.length>0&&(i.materials=a),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),g.length>0&&(i.skeletons=g),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function A(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Bt.DEFAULT_UP=new R(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new R,li=new R,Bl=new R,ci=new R,xs=new R,Bs=new R,Qh=new R,wl=new R,Sl=new R,bl=new R,El=new gt,Dl=new gt,Tl=new gt,hi=class n{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Un.subVectors(e,t),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Un.subVectors(s,t),li.subVectors(i,t),Bl.subVectors(e,t);let A=Un.dot(Un),o=Un.dot(li),a=Un.dot(Bl),l=li.dot(li),c=li.dot(Bl),h=A*l-o*o;if(h===0)return r.set(0,0,0),null;let g=1/h,u=(l*a-o*c)*g,p=(A*c-o*a)*g;return r.set(1-u-p,p,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,i,s,r,A,o,a){return this.getBarycoord(e,t,i,s,ci)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,ci.x),a.addScaledVector(A,ci.y),a.addScaledVector(o,ci.z),a)}static getInterpolatedAttribute(e,t,i,s,r,A){return El.setScalar(0),Dl.setScalar(0),Tl.setScalar(0),El.fromBufferAttribute(e,t),Dl.fromBufferAttribute(e,i),Tl.fromBufferAttribute(e,s),A.setScalar(0),A.addScaledVector(El,r.x),A.addScaledVector(Dl,r.y),A.addScaledVector(Tl,r.z),A}static isFrontFacing(e,t,i,s){return Un.subVectors(i,t),li.subVectors(e,t),Un.cross(li).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Un.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,A,o;xs.subVectors(s,i),Bs.subVectors(r,i),wl.subVectors(e,i);let a=xs.dot(wl),l=Bs.dot(wl);if(a<=0&&l<=0)return t.copy(i);Sl.subVectors(e,s);let c=xs.dot(Sl),h=Bs.dot(Sl);if(c>=0&&h<=c)return t.copy(s);let g=a*h-c*l;if(g<=0&&a>=0&&c<=0)return A=a/(a-c),t.copy(i).addScaledVector(xs,A);bl.subVectors(e,r);let u=xs.dot(bl),p=Bs.dot(bl);if(p>=0&&u<=p)return t.copy(r);let m=u*l-a*p;if(m<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(Bs,o);let f=c*p-u*h;if(f<=0&&h-c>=0&&u-p>=0)return Qh.subVectors(r,s),o=(h-c)/(h-c+(u-p)),t.copy(s).addScaledVector(Qh,o);let d=1/(f+m+g);return A=m*d,o=g*d,t.copy(i).addScaledVector(xs,A).addScaledVector(Bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},PA={h:0,s:0,l:0};function Fl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ze.workingColorSpace){if(e=mc(e,1),t=We(t,0,1),i=We(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,A=2*i-r;this.r=Fl(A,r,e+1/3),this.g=Fl(A,r,e),this.b=Fl(A,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,A=s[1],o=s[2];switch(A){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],A=r.length;if(A===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(A===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let i=eu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Ze.workingToColorSpace(Jt.copy(this),e),Math.round(We(Jt.r*255,0,255))*65536+Math.round(We(Jt.g*255,0,255))*256+Math.round(We(Jt.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Jt.copy(this),t);let i=Jt.r,s=Jt.g,r=Jt.b,A=Math.max(i,s,r),o=Math.min(i,s,r),a,l,c=(o+A)/2;if(o===A)a=0,l=0;else{let h=A-o;switch(l=c<=.5?h/(A+o):h/(2-A-o),A){case i:a=(s-r)/h+(s<r?6:0);break;case s:a=(r-i)/h+2;break;case r:a=(i-s)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Vt){Ze.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,i=Jt.g,s=Jt.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(PA);let i=Br(xi.h,PA.h,t),s=Br(xi.s,PA.s,t),r=Br(xi.l,PA.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new Ue;Ue.NAMES=eu;var rf=0,$n=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=As(),this.name="",this.type="Material",this.blending=Zi,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=io,this.blendDst=so,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(i.blending=this.blending),this.side!==ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==io&&(i.blendSrc=this.blendSrc),this.blendDst!==so&&(i.blendDst=this.blendDst),this.blendEquation!==Si&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let A=[];for(let o in r){let a=r[o];delete a.metadata,A.push(a)}return A}if(t){let r=s(e.textures),A=s(e.images);r.length>0&&(i.textures=r),A.length>0&&(i.images=A)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fi=class extends $n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ft=new R,UA=new oe,Af=0,it=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Af++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Kl,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)UA.fromBufferAttribute(this,t),UA.applyMatrix3(e),this.setXY(t,UA.x,UA.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ts(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=sn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ts(t,this.array)),t}setX(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ts(t,this.array)),t}setY(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ts(t,this.array)),t}setZ(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ts(t,this.array)),t}setW(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),i=sn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),i=sn(i,this.array),s=sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),i=sn(i,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kl&&(e.usage=this.usage),e}};var Fr=class extends it{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Rr=class extends it{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var rt=class extends it{constructor(e,t,i){super(new Float32Array(e),t,i)}},of=0,Bn=new $e,Rl=new Bt,ws=new R,Cn=new jn,yr=new jn,Ot=new R,yt=class n extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cc(e)?Rr:Fr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Oe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,i){return Bn.makeTranslation(e,t,i),this.applyMatrix4(Bn),this}scale(e,t,i){return Bn.makeScale(e,t,i),this.applyMatrix4(Bn),this}lookAt(e){return Rl.lookAt(e),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let A=e[s];i.push(A.x,A.y,A.z||0)}this.setAttribute("position",new rt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,A=t.length;r<A;r++){let o=t[r];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(Cn.min,yr.min),Cn.expandByPoint(Ot),Ot.addVectors(Cn.max,yr.max),Cn.expandByPoint(Ot)):(Cn.expandByPoint(yr.min),Cn.expandByPoint(yr.max))}Cn.getCenter(i);let s=0;for(let r=0,A=e.count;r<A;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ot));if(t)for(let r=0,A=t.length;r<A;r++){let o=t[r],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)Ot.fromBufferAttribute(o,l),a&&(ws.fromBufferAttribute(e,l),Ot.add(ws)),s=Math.max(s,i.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*i.count),4));let A=this.getAttribute("tangent"),o=[],a=[];for(let F=0;F<i.count;F++)o[F]=new R,a[F]=new R;let l=new R,c=new R,h=new R,g=new oe,u=new oe,p=new oe,m=new R,f=new R;function d(F,y,M){l.fromBufferAttribute(i,F),c.fromBufferAttribute(i,y),h.fromBufferAttribute(i,M),g.fromBufferAttribute(r,F),u.fromBufferAttribute(r,y),p.fromBufferAttribute(r,M),c.sub(l),h.sub(l),u.sub(g),p.sub(g);let T=1/(u.x*p.y-p.x*u.y);isFinite(T)&&(m.copy(c).multiplyScalar(p.y).addScaledVector(h,-u.y).multiplyScalar(T),f.copy(h).multiplyScalar(u.x).addScaledVector(c,-p.x).multiplyScalar(T),o[F].add(m),o[y].add(m),o[M].add(m),a[F].add(f),a[y].add(f),a[M].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let F=0,y=x.length;F<y;++F){let M=x[F],T=M.start,P=M.count;for(let k=T,z=T+P;k<z;k+=3)d(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let v=new R,C=new R,E=new R,b=new R;function S(F){E.fromBufferAttribute(s,F),b.copy(E);let y=o[F];v.copy(y),v.sub(E.multiplyScalar(E.dot(y))).normalize(),C.crossVectors(b,y);let T=C.dot(a[F])<0?-1:1;A.setXYZW(F,v.x,v.y,v.z,T)}for(let F=0,y=x.length;F<y;++F){let M=x[F],T=M.start,P=M.count;for(let k=T,z=T+P;k<z;k+=3)S(e.getX(k+0)),S(e.getX(k+1)),S(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let g=0,u=i.count;g<u;g++)i.setXYZ(g,0,0,0);let s=new R,r=new R,A=new R,o=new R,a=new R,l=new R,c=new R,h=new R;if(e)for(let g=0,u=e.count;g<u;g+=3){let p=e.getX(g+0),m=e.getX(g+1),f=e.getX(g+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,m),A.fromBufferAttribute(t,f),c.subVectors(A,r),h.subVectors(s,r),c.cross(h),o.fromBufferAttribute(i,p),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,f),o.add(c),a.add(c),l.add(c),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let g=0,u=t.count;g<u;g+=3)s.fromBufferAttribute(t,g+0),r.fromBufferAttribute(t,g+1),A.fromBufferAttribute(t,g+2),c.subVectors(A,r),h.subVectors(s,r),c.cross(h),i.setXYZ(g+0,c.x,c.y,c.z),i.setXYZ(g+1,c.x,c.y,c.z),i.setXYZ(g+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,a){let l=o.array,c=o.itemSize,h=o.normalized,g=new l.constructor(a.length*c),u=0,p=0;for(let m=0,f=a.length;m<f;m++){o.isInterleavedBufferAttribute?u=a[m]*o.data.stride+o.offset:u=a[m]*c;for(let d=0;d<c;d++)g[p++]=l[u++]}return new it(g,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let a=s[o],l=e(a,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let a=[],l=r[o];for(let c=0,h=l.length;c<h;c++){let g=l[c],u=e(g,i);a.push(u)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let A=this.groups;for(let o=0,a=A.length;o<a;o++){let l=A[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let a in i){let l=i[a];e.data.attributes[a]=l.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,g=l.length;h<g;h++){let u=l[h];c.push(u.toJSON(e.data))}c.length>0&&(s[a]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let A=this.groups;A.length>0&&(e.data.groups=JSON.parse(JSON.stringify(A)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],h=r[l];for(let g=0,u=h.length;g<u;g++)c.push(h[g].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let A=e.groups;for(let l=0,c=A.length;l<c;l++){let h=A[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wh=new $e,qi=new bi,NA=new di,Kh=new R,HA=new R,GA=new R,kA=new R,Ll=new R,OA=new R,qh=new R,zA=new R,wt=class extends Bt{constructor(e=new yt,t=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,A=s.length;r<A;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,A=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){OA.set(0,0,0);for(let a=0,l=r.length;a<l;a++){let c=o[a],h=r[a];c!==0&&(Ll.fromBufferAttribute(h,e),A?OA.addScaledVector(Ll,c):OA.addScaledVector(Ll.sub(t),c))}t.add(OA)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),NA.copy(i.boundingSphere),NA.applyMatrix4(r),qi.copy(e.ray).recast(e.near),!(NA.containsPoint(qi.origin)===!1&&(qi.intersectSphere(NA,Kh)===null||qi.origin.distanceToSquared(Kh)>(e.far-e.near)**2))&&(Wh.copy(r).invert(),qi.copy(e.ray).applyMatrix4(Wh),!(i.boundingBox!==null&&qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,i){let s,r=this.geometry,A=this.material,o=r.index,a=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,g=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(A))for(let p=0,m=g.length;p<m;p++){let f=g[p],d=A[f.materialIndex],x=Math.max(f.start,u.start),v=Math.min(o.count,Math.min(f.start+f.count,u.start+u.count));for(let C=x,E=v;C<E;C+=3){let b=o.getX(C),S=o.getX(C+1),F=o.getX(C+2);s=VA(this,d,e,i,l,c,h,b,S,F),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let f=p,d=m;f<d;f+=3){let x=o.getX(f),v=o.getX(f+1),C=o.getX(f+2);s=VA(this,A,e,i,l,c,h,x,v,C),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(A))for(let p=0,m=g.length;p<m;p++){let f=g[p],d=A[f.materialIndex],x=Math.max(f.start,u.start),v=Math.min(a.count,Math.min(f.start+f.count,u.start+u.count));for(let C=x,E=v;C<E;C+=3){let b=C,S=C+1,F=C+2;s=VA(this,d,e,i,l,c,h,b,S,F),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let f=p,d=m;f<d;f+=3){let x=f,v=f+1,C=f+2;s=VA(this,A,e,i,l,c,h,x,v,C),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function af(n,e,t,i,s,r,A,o){let a;if(e.side===on?a=i.intersectTriangle(A,r,s,!0,o):a=i.intersectTriangle(s,r,A,e.side===ui,o),a===null)return null;zA.copy(o),zA.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(zA);return l<t.near||l>t.far?null:{distance:l,point:zA.clone(),object:n}}function VA(n,e,t,i,s,r,A,o,a,l){n.getVertexPosition(o,HA),n.getVertexPosition(a,GA),n.getVertexPosition(l,kA);let c=af(n,e,t,i,HA,GA,kA,qh);if(c){let h=new R;hi.getBarycoord(qh,HA,GA,kA,h),s&&(c.uv=hi.getInterpolatedAttribute(s,o,a,l,h,new oe)),r&&(c.uv1=hi.getInterpolatedAttribute(r,o,a,l,h,new oe)),A&&(c.normal=hi.getInterpolatedAttribute(A,o,a,l,h,new R),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let g={a:o,b:a,c:l,normal:new R,materialIndex:0};hi.getNormal(HA,GA,kA,g.normal),c.face=g,c.barycoord=h}return c}var ei=class n extends yt{constructor(e=1,t=1,i=1,s=1,r=1,A=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:A};let o=this;s=Math.floor(s),r=Math.floor(r),A=Math.floor(A);let a=[],l=[],c=[],h=[],g=0,u=0;p("z","y","x",-1,-1,i,t,e,A,r,0),p("z","y","x",1,-1,i,t,-e,A,r,1),p("x","z","y",1,1,e,i,t,s,A,2),p("x","z","y",1,-1,e,i,-t,s,A,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(a),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2));function p(m,f,d,x,v,C,E,b,S,F,y){let M=C/S,T=E/F,P=C/2,k=E/2,z=b/2,K=S+1,W=F+1,j=0,V=0,Ae=new R;for(let de=0;de<W;de++){let ye=de*T-k;for(let Ve=0;Ve<K;Ve++){let tt=Ve*M-P;Ae[m]=tt*x,Ae[f]=ye*v,Ae[d]=z,l.push(Ae.x,Ae.y,Ae.z),Ae[m]=0,Ae[f]=0,Ae[d]=b>0?1:-1,c.push(Ae.x,Ae.y,Ae.z),h.push(Ve/S),h.push(1-de/F),j+=1}}for(let de=0;de<F;de++)for(let ye=0;ye<S;ye++){let Ve=g+ye+K*de,tt=g+ye+K*(de+1),lt=g+(ye+1)+K*(de+1),Ye=g+(ye+1)+K*de;a.push(Ve,tt,Ye),a.push(tt,lt,Ye),V+=6}o.addGroup(u,V,y),u+=V,g+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function os(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function tn(n){let e={};for(let t=0;t<n.length;t++){let i=os(n[t]);for(let s in i)e[s]=i[s]}return e}function lf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ic(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var tu={clone:os,merge:tn},cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends $n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cf,this.fragmentShader=hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=lf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let A=this.uniforms[s].value;A&&A.isTexture?t.uniforms[s]={type:"t",value:A.toJSON(e).uuid}:A&&A.isColor?t.uniforms[s]={type:"c",value:A.getHex()}:A&&A.isVector2?t.uniforms[s]={type:"v2",value:A.toArray()}:A&&A.isVector3?t.uniforms[s]={type:"v3",value:A.toArray()}:A&&A.isVector4?t.uniforms[s]={type:"v4",value:A.toArray()}:A&&A.isMatrix3?t.uniforms[s]={type:"m3",value:A.toArray()}:A&&A.isMatrix4?t.uniforms[s]={type:"m4",value:A.toArray()}:t.uniforms[s]={value:A}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Lr=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bi=new R,Xh=new oe,Yh=new oe,jt=class extends Lr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,Xh,Yh),t.subVectors(Yh,Xh)}setViewOffset(e,t,i,s,r,A){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=A,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,A=this.view;if(this.view!==null&&this.view.enabled){let a=A.fullWidth,l=A.fullHeight;r+=A.offsetX*s/a,t-=A.offsetY*i/l,s*=A.width/a,i*=A.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ss=-90,bs=1,ho=class extends Bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(Ss,bs,e,t);s.layers=this.layers,this.add(s);let r=new jt(Ss,bs,e,t);r.layers=this.layers,this.add(r);let A=new jt(Ss,bs,e,t);A.layers=this.layers,this.add(A);let o=new jt(Ss,bs,e,t);o.layers=this.layers,this.add(o);let a=new jt(Ss,bs,e,t);a.layers=this.layers,this.add(a);let l=new jt(Ss,bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,A,o,a]=t;for(let l of t)this.remove(l);if(e===Nn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),A.up.set(0,0,1),A.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),A.up.set(0,0,-1),A.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,A,o,a,l,c]=this.children,h=e.getRenderTarget(),g=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,A),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,a),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=m,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(h,g,u),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Pr=class extends An{constructor(e=[],t=ss,i,s,r,A,o,a,l,c){super(e,t,i,s,r,A,o,a,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},go=class extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Pr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ei(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:mi});r.uniforms.tEquirect.value=t;let A=new wt(s,r),o=t.minFilter;return t.minFilter===bn&&(t.minFilter=rn),new ho(1,10,this).update(e,A),t.minFilter=o,A.geometry.dispose(),A.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let A=0;A<6;A++)e.setRenderTarget(this,A),e.clear(t,i,s);e.setRenderTarget(r)}},$t=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},gf={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,A=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){A=!0;for(let m of e.hand.values()){let f=t.getJointPose(m,i),d=this._getHandJoint(l,m);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],g=c.position.distanceTo(h.position),u=.02,p=.005;l.inputState.pinching&&g>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&g<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gf)))}return o!==null&&(o.visible=s!==null),a!==null&&(a.visible=r!==null),l!==null&&(l.visible=A!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new $t;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Ur=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Nr=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var pi=class extends An{constructor(e=null,t=1,i=1,s,r,A,o,a,l=en,c=en,h,g){super(null,A,o,a,l,c,s,r,h,g),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hr=class extends it{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Es=new $e,Zh=new $e,QA=[],Jh=new jn,uf=new $e,vr=new wt,Mr=new di,Ei=class extends wt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,uf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Es),Jh.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(Jh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Es),Mr.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(Mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,A=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[A+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(i),e.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),Zh.multiplyMatrices(i,Es),vr.matrixWorld=Zh,vr.raycast(e,QA);for(let A=0,o=QA.length;A<o;A++){let a=QA[A];a.instanceId=r,a.object=this,t.push(a)}QA.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new pi(new Float32Array(s*this.count),s,this.count,Xo,zn));let r=this.morphTexture.source.data.data,A=0;for(let l=0;l<i.length;l++)A+=i[l];let o=this.geometry.morphTargetsRelative?1:1-A,a=s*e;r[a]=o,r.set(i,a+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pl=new R,df=new R,ff=new Oe,wn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Pl.subVectors(i,t).cross(df.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Pl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ff.getNormalMatrix(e),s=this.coplanarPoint(Pl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new di,pf=new oe(.5,.5),WA=new R,zs=class{constructor(e=new wn,t=new wn,i=new wn,s=new wn,r=new wn,A=new wn){this.planes=[e,t,i,s,r,A]}set(e,t,i,s,r,A){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(A),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Nn,i=!1){let s=this.planes,r=e.elements,A=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],g=r[6],u=r[7],p=r[8],m=r[9],f=r[10],d=r[11],x=r[12],v=r[13],C=r[14],E=r[15];if(s[0].setComponents(l-A,u-c,d-p,E-x).normalize(),s[1].setComponents(l+A,u+c,d+p,E+x).normalize(),s[2].setComponents(l+o,u+h,d+m,E+v).normalize(),s[3].setComponents(l-o,u-h,d-m,E-v).normalize(),i)s[4].setComponents(a,g,f,C).normalize(),s[5].setComponents(l-a,u-g,d-f,E-C).normalize();else if(s[4].setComponents(l-a,u-g,d-f,E-C).normalize(),t===Nn)s[5].setComponents(l+a,u+g,d+f,E+C).normalize();else if(t===Dr)s[5].setComponents(a,g,f,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){Xi.center.set(0,0,0);let t=pf.distanceTo(e.center);return Xi.radius=.7071067811865476+t,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(WA.x=s.normal.x>0?e.max.x:e.min.x,WA.y=s.normal.y>0?e.max.y:e.min.y,WA.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(WA)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ti=class extends $n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},uo=new R,fo=new R,jh=new $e,_r=new bi,KA=new di,Ul=new R,$h=new R,$i=class extends Bt{constructor(e=new yt,t=new ti){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)uo.fromBufferAttribute(t,s-1),fo.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=uo.distanceTo(fo);e.setAttribute("lineDistance",new rt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,A=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),KA.copy(i.boundingSphere),KA.applyMatrix4(s),KA.radius+=r,e.ray.intersectsSphere(KA)===!1)return;jh.copy(s).invert(),_r.copy(e.ray).applyMatrix4(jh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,l=this.isLineSegments?2:1,c=i.index,g=i.attributes.position;if(c!==null){let u=Math.max(0,A.start),p=Math.min(c.count,A.start+A.count);for(let m=u,f=p-1;m<f;m+=l){let d=c.getX(m),x=c.getX(m+1),v=qA(this,e,_r,a,d,x,m);v&&t.push(v)}if(this.isLineLoop){let m=c.getX(p-1),f=c.getX(u),d=qA(this,e,_r,a,m,f,p-1);d&&t.push(d)}}else{let u=Math.max(0,A.start),p=Math.min(g.count,A.start+A.count);for(let m=u,f=p-1;m<f;m+=l){let d=qA(this,e,_r,a,m,m+1,m);d&&t.push(d)}if(this.isLineLoop){let m=qA(this,e,_r,a,p-1,u,p-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,A=s.length;r<A;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function qA(n,e,t,i,s,r,A){let o=n.geometry.attributes.position;if(uo.fromBufferAttribute(o,s),fo.fromBufferAttribute(o,r),t.distanceSqToSegment(uo,fo,Ul,$h)>i)return;Ul.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Ul);if(!(l<e.near||l>e.far))return{distance:l,point:$h.clone().applyMatrix4(n.matrixWorld),index:A,face:null,faceIndex:null,barycoord:null,object:n}}var eg=new R,tg=new R,es=class extends $i{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)eg.fromBufferAttribute(t,s),tg.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+eg.distanceTo(tg);e.setAttribute("lineDistance",new rt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Gr=class extends An{constructor(e,t,i=Li,s,r,A,o=en,a=en,l,c=Ps,h=1){if(c!==Ps&&c!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:e,height:t,depth:h};super(g,s,r,A,o,a,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},kr=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Or=class n extends yt{constructor(e=1,t=1,i=1,s=32,r=1,A=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:A,thetaStart:o,thetaLength:a};let l=this;s=Math.floor(s),r=Math.floor(r);let c=[],h=[],g=[],u=[],p=0,m=[],f=i/2,d=0;x(),A===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(g,3)),this.setAttribute("uv",new rt(u,2));function x(){let C=new R,E=new R,b=0,S=(t-e)/i;for(let F=0;F<=r;F++){let y=[],M=F/r,T=M*(t-e)+e;for(let P=0;P<=s;P++){let k=P/s,z=k*a+o,K=Math.sin(z),W=Math.cos(z);E.x=T*K,E.y=-M*i+f,E.z=T*W,h.push(E.x,E.y,E.z),C.set(K,S,W).normalize(),g.push(C.x,C.y,C.z),u.push(k,1-M),y.push(p++)}m.push(y)}for(let F=0;F<s;F++)for(let y=0;y<r;y++){let M=m[y][F],T=m[y+1][F],P=m[y+1][F+1],k=m[y][F+1];(e>0||y!==0)&&(c.push(M,T,k),b+=3),(t>0||y!==r-1)&&(c.push(T,P,k),b+=3)}l.addGroup(d,b,0),d+=b}function v(C){let E=p,b=new oe,S=new R,F=0,y=C===!0?e:t,M=C===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,f*M,0),g.push(0,M,0),u.push(.5,.5),p++;let T=p;for(let P=0;P<=s;P++){let z=P/s*a+o,K=Math.cos(z),W=Math.sin(z);S.x=y*W,S.y=f*M,S.z=y*K,h.push(S.x,S.y,S.z),g.push(0,M,0),b.x=K*.5+.5,b.y=W*.5*M+.5,u.push(b.x,b.y),p++}for(let P=0;P<s;P++){let k=E+P,z=T+P;C===!0?c.push(z,z+1,k):c.push(z+1,z,k),F+=3}l.addGroup(d,F,C===!0?1:2),d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var po=class n extends yt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],A=[];o(s),l(i),c(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(A,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let v=new R,C=new R,E=new R;for(let b=0;b<t.length;b+=3)u(t[b+0],v),u(t[b+1],C),u(t[b+2],E),a(v,C,E,x)}function a(x,v,C,E){let b=E+1,S=[];for(let F=0;F<=b;F++){S[F]=[];let y=x.clone().lerp(C,F/b),M=v.clone().lerp(C,F/b),T=b-F;for(let P=0;P<=T;P++)P===0&&F===b?S[F][P]=y:S[F][P]=y.clone().lerp(M,P/T)}for(let F=0;F<b;F++)for(let y=0;y<2*(b-F)-1;y++){let M=Math.floor(y/2);y%2===0?(g(S[F][M+1]),g(S[F+1][M]),g(S[F][M])):(g(S[F][M+1]),g(S[F+1][M+1]),g(S[F+1][M]))}}function l(x){let v=new R;for(let C=0;C<r.length;C+=3)v.x=r[C+0],v.y=r[C+1],v.z=r[C+2],v.normalize().multiplyScalar(x),r[C+0]=v.x,r[C+1]=v.y,r[C+2]=v.z}function c(){let x=new R;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let C=f(x)/2/Math.PI+.5,E=d(x)/Math.PI+.5;A.push(C,1-E)}p(),h()}function h(){for(let x=0;x<A.length;x+=6){let v=A[x+0],C=A[x+2],E=A[x+4],b=Math.max(v,C,E),S=Math.min(v,C,E);b>.9&&S<.1&&(v<.2&&(A[x+0]+=1),C<.2&&(A[x+2]+=1),E<.2&&(A[x+4]+=1))}}function g(x){r.push(x.x,x.y,x.z)}function u(x,v){let C=x*3;v.x=e[C+0],v.y=e[C+1],v.z=e[C+2]}function p(){let x=new R,v=new R,C=new R,E=new R,b=new oe,S=new oe,F=new oe;for(let y=0,M=0;y<r.length;y+=9,M+=6){x.set(r[y+0],r[y+1],r[y+2]),v.set(r[y+3],r[y+4],r[y+5]),C.set(r[y+6],r[y+7],r[y+8]),b.set(A[M+0],A[M+1]),S.set(A[M+2],A[M+3]),F.set(A[M+4],A[M+5]),E.copy(x).add(v).add(C).divideScalar(3);let T=f(E);m(b,M+0,x,T),m(S,M+2,v,T),m(F,M+4,C,T)}}function m(x,v,C,E){E<0&&x.x===1&&(A[v]=x.x-1),C.x===0&&C.z===0&&(A[v]=E/2/Math.PI+.5)}function f(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var XA=new R,YA=new R,Nl=new R,ZA=new hi,Vs=class extends yt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Fs*t),A=e.getIndex(),o=e.getAttribute("position"),a=A?A.count:o.count,l=[0,0,0],c=["a","b","c"],h=new Array(3),g={},u=[];for(let p=0;p<a;p+=3){A?(l[0]=A.getX(p),l[1]=A.getX(p+1),l[2]=A.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);let{a:m,b:f,c:d}=ZA;if(m.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),d.fromBufferAttribute(o,l[2]),ZA.getNormal(Nl),h[0]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,h[1]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,h[2]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let x=0;x<3;x++){let v=(x+1)%3,C=h[x],E=h[v],b=ZA[c[x]],S=ZA[c[v]],F=`${C}_${E}`,y=`${E}_${C}`;y in g&&g[y]?(Nl.dot(g[y].normal)<=r&&(u.push(b.x,b.y,b.z),u.push(S.x,S.y,S.z)),g[y]=null):F in g||(g[F]={index0:l[x],index1:l[v],normal:Nl.clone()})}}for(let p in g)if(g[p]){let{index0:m,index1:f}=g[p];XA.fromBufferAttribute(o,m),YA.fromBufferAttribute(o,f),u.push(XA.x,XA.y,XA.z),u.push(YA.x,YA.y,YA.z)}this.setAttribute("position",new rt(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let A=1;A<=e;A++)i=this.getPoint(A/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,A;t?A=t:A=e*i[r-1];let o=0,a=r-1,l;for(;o<=a;)if(s=Math.floor(o+(a-o)/2),l=i[s]-A,l<0)o=s+1;else if(l>0)a=s-1;else{a=s;break}if(s=a,i[s]===A)return s/(r-1);let c=i[s],g=i[s+1]-c,u=(A-c)/g;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let A=this.getPoint(s),o=this.getPoint(r),a=t||(A.isVector2?new oe:new R);return a.copy(o).sub(A).normalize(),a}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new R,s=[],r=[],A=[],o=new R,a=new $e;for(let u=0;u<=e;u++){let p=u/e;s[u]=this.getTangentAt(p,new R)}r[0]=new R,A[0]=new R;let l=Number.MAX_VALUE,c=Math.abs(s[0].x),h=Math.abs(s[0].y),g=Math.abs(s[0].z);c<=l&&(l=c,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),g<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),A[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),A[u]=A[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(We(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(a.makeRotationAxis(o,p))}A[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(We(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let p=1;p<=e;p++)r[p].applyMatrix4(a.makeRotationAxis(s[p],u*p)),A[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:A}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Qs=class extends In{constructor(e=0,t=0,i=1,s=1,r=0,A=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=A,this.aClockwise=o,this.aRotation=a}getPoint(e,t=new oe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,A=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(A?r=0:r=s),this.aClockwise===!0&&!A&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),g=a-this.aX,u=l-this.aY;a=g*c-u*h+this.aX,l=g*h+u*c+this.aY}return i.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},mo=class extends Qs{constructor(e,t,i,s,r,A){super(e,t,i,i,s,r,A),this.isArcCurve=!0,this.type="ArcCurve"}};function yc(){let n=0,e=0,t=0,i=0;function s(r,A,o,a){n=r,e=o,t=-3*r+3*A-2*o-a,i=2*r-2*A+o+a}return{initCatmullRom:function(r,A,o,a,l){s(A,o,l*(o-r),l*(a-A))},initNonuniformCatmullRom:function(r,A,o,a,l,c,h){let g=(A-r)/l-(o-r)/(l+c)+(o-A)/c,u=(o-A)/c-(a-A)/(c+h)+(a-o)/h;g*=c,u*=c,s(A,o,g,u)},calc:function(r){let A=r*r,o=A*r;return n+e*r+t*A+i*o}}}var JA=new R,Hl=new yc,Gl=new yc,kl=new yc,Co=class extends In{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new R){let i=t,s=this.points,r=s.length,A=(r-(this.closed?0:1))*e,o=Math.floor(A),a=A-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:a===0&&o===r-1&&(o=r-2,a=1);let l,c;this.closed||o>0?l=s[(o-1)%r]:(JA.subVectors(s[0],s[1]).add(s[0]),l=JA);let h=s[o%r],g=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(JA.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=JA),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(g),u),f=Math.pow(g.distanceToSquared(c),u);m<1e-4&&(m=1),p<1e-4&&(p=m),f<1e-4&&(f=m),Hl.initNonuniformCatmullRom(l.x,h.x,g.x,c.x,p,m,f),Gl.initNonuniformCatmullRom(l.y,h.y,g.y,c.y,p,m,f),kl.initNonuniformCatmullRom(l.z,h.z,g.z,c.z,p,m,f)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(l.x,h.x,g.x,c.x,this.tension),Gl.initCatmullRom(l.y,h.y,g.y,c.y,this.tension),kl.initCatmullRom(l.z,h.z,g.z,c.z,this.tension));return i.set(Hl.calc(a),Gl.calc(a),kl.calc(a)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ng(n,e,t,i,s){let r=(i-e)*.5,A=(s-t)*.5,o=n*n,a=n*o;return(2*t-2*i+r+A)*a+(-3*t+3*i-2*r-A)*o+r*n+t}function mf(n,e){let t=1-n;return t*t*e}function Cf(n,e){return 2*(1-n)*n*e}function If(n,e){return n*n*e}function wr(n,e,t,i){return mf(n,e)+Cf(n,t)+If(n,i)}function yf(n,e){let t=1-n;return t*t*t*e}function vf(n,e){let t=1-n;return 3*t*t*n*e}function Mf(n,e){return 3*(1-n)*n*n*e}function _f(n,e){return n*n*n*e}function Sr(n,e,t,i,s){return yf(n,e)+vf(n,t)+Mf(n,i)+_f(n,s)}var zr=class extends In{constructor(e=new oe,t=new oe,i=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new oe){let i=t,s=this.v0,r=this.v1,A=this.v2,o=this.v3;return i.set(Sr(e,s.x,r.x,A.x,o.x),Sr(e,s.y,r.y,A.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Io=class extends In{constructor(e=new R,t=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new R){let i=t,s=this.v0,r=this.v1,A=this.v2,o=this.v3;return i.set(Sr(e,s.x,r.x,A.x,o.x),Sr(e,s.y,r.y,A.y,o.y),Sr(e,s.z,r.z,A.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vr=class extends In{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends In{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qr=class extends In{constructor(e=new oe,t=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new oe){let i=t,s=this.v0,r=this.v1,A=this.v2;return i.set(wr(e,s.x,r.x,A.x),wr(e,s.y,r.y,A.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends In{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){let i=t,s=this.v0,r=this.v1,A=this.v2;return i.set(wr(e,s.x,r.x,A.x),wr(e,s.y,r.y,A.y),wr(e,s.z,r.z,A.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wr=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let i=t,s=this.points,r=(s.length-1)*e,A=Math.floor(r),o=r-A,a=s[A===0?A:A-1],l=s[A],c=s[A>s.length-2?s.length-1:A+1],h=s[A>s.length-3?s.length-1:A+2];return i.set(ng(o,a.x,l.x,c.x,h.x),ng(o,a.y,l.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},ig=Object.freeze({__proto__:null,ArcCurve:mo,CatmullRomCurve3:Co,CubicBezierCurve:zr,CubicBezierCurve3:Io,EllipseCurve:Qs,LineCurve:Vr,LineCurve3:yo,QuadraticBezierCurve:Qr,QuadraticBezierCurve3:vo,SplineCurve:Wr}),Mo=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ig[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let A=s[r]-i,o=this.curves[r],a=o.getLength(),l=a===0?0:1-A/a;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let A=r[s],o=A.isEllipseCurve?e*2:A.isLineCurve||A.isLineCurve3?1:A.isSplineCurve?e*A.points.length:e,a=A.getPoints(o);for(let l=0;l<a.length;l++){let c=a[l];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ig[s.type]().fromJSON(s))}return this}},Kr=class extends Mo{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Vr(this.currentPoint.clone(),new oe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Qr(this.currentPoint.clone(),new oe(e,t),new oe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,A){let o=new zr(this.currentPoint.clone(),new oe(e,t),new oe(i,s),new oe(r,A));return this.curves.push(o),this.currentPoint.set(r,A),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Wr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,A){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+o,t+a,i,s,r,A),this}absarc(e,t,i,s,r,A){return this.absellipse(e,t,i,i,s,r,A),this}ellipse(e,t,i,s,r,A,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,i,s,r,A,o,a),this}absellipse(e,t,i,s,r,A,o,a){let l=new Qs(e,t,i,s,r,A,o,a);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ws=class extends Kr{constructor(e){super(e),this.uuid=As(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Kr().fromJSON(s))}return this}};function xf(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=nu(n,0,s,t,!0),A=[];if(!r||r.next===r.prev)return A;let o,a,l;if(i&&(r=Ef(n,e,r,t)),n.length>80*t){o=1/0,a=1/0;let c=-1/0,h=-1/0;for(let g=t;g<s;g+=t){let u=n[g],p=n[g+1];u<o&&(o=u),p<a&&(a=p),u>c&&(c=u),p>h&&(h=p)}l=Math.max(c-o,h-a),l=l!==0?32767/l:0}return qr(r,A,t,o,a,l,0),A}function nu(n,e,t,i,s){let r;if(s===kf(n,e,t,i)>0)for(let A=e;A<t;A+=i)r=sg(A/i|0,n[A],n[A+1],r);else for(let A=t-i;A>=e;A-=i)r=sg(A/i|0,n[A],n[A+1],r);return r&&Ks(r,r.next)&&(Yr(r),r=r.next),r}function ts(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ks(t,t.next)||xt(t.prev,t,t.next)===0)){if(Yr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function qr(n,e,t,i,s,r,A){if(!n)return;!A&&r&&Lf(n,i,s,r);let o=n;for(;n.prev!==n.next;){let a=n.prev,l=n.next;if(r?wf(n,i,s,r):Bf(n)){e.push(a.i,n.i,l.i),Yr(n),n=l.next,o=l.next;continue}if(n=l,n===o){A?A===1?(n=Sf(ts(n),e),qr(n,e,t,i,s,r,2)):A===2&&bf(n,e,t,i,s,r):qr(ts(n),e,t,i,s,r,1);break}}}function Bf(n){let e=n.prev,t=n,i=n.next;if(xt(e,t,i)>=0)return!1;let s=e.x,r=t.x,A=i.x,o=e.y,a=t.y,l=i.y,c=Math.min(s,r,A),h=Math.min(o,a,l),g=Math.max(s,r,A),u=Math.max(o,a,l),p=i.next;for(;p!==e;){if(p.x>=c&&p.x<=g&&p.y>=h&&p.y<=u&&xr(s,o,r,a,A,l,p.x,p.y)&&xt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function wf(n,e,t,i){let s=n.prev,r=n,A=n.next;if(xt(s,r,A)>=0)return!1;let o=s.x,a=r.x,l=A.x,c=s.y,h=r.y,g=A.y,u=Math.min(o,a,l),p=Math.min(c,h,g),m=Math.max(o,a,l),f=Math.max(c,h,g),d=ql(u,p,e,t,i),x=ql(m,f,e,t,i),v=n.prevZ,C=n.nextZ;for(;v&&v.z>=d&&C&&C.z<=x;){if(v.x>=u&&v.x<=m&&v.y>=p&&v.y<=f&&v!==s&&v!==A&&xr(o,c,a,h,l,g,v.x,v.y)&&xt(v.prev,v,v.next)>=0||(v=v.prevZ,C.x>=u&&C.x<=m&&C.y>=p&&C.y<=f&&C!==s&&C!==A&&xr(o,c,a,h,l,g,C.x,C.y)&&xt(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;v&&v.z>=d;){if(v.x>=u&&v.x<=m&&v.y>=p&&v.y<=f&&v!==s&&v!==A&&xr(o,c,a,h,l,g,v.x,v.y)&&xt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;C&&C.z<=x;){if(C.x>=u&&C.x<=m&&C.y>=p&&C.y<=f&&C!==s&&C!==A&&xr(o,c,a,h,l,g,C.x,C.y)&&xt(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function Sf(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Ks(i,s)&&su(i,t,t.next,s)&&Xr(i,s)&&Xr(s,i)&&(e.push(i.i,t.i,s.i),Yr(t),Yr(t.next),t=n=s),t=t.next}while(t!==n);return ts(t)}function bf(n,e,t,i,s,r){let A=n;do{let o=A.next.next;for(;o!==A.prev;){if(A.i!==o.i&&Nf(A,o)){let a=ru(A,o);A=ts(A,A.next),a=ts(a,a.next),qr(A,e,t,i,s,r,0),qr(a,e,t,i,s,r,0);return}o=o.next}A=A.next}while(A!==n)}function Ef(n,e,t,i){let s=[];for(let r=0,A=e.length;r<A;r++){let o=e[r]*i,a=r<A-1?e[r+1]*i:n.length,l=nu(n,o,a,i,!1);l===l.next&&(l.steiner=!0),s.push(Uf(l))}s.sort(Df);for(let r=0;r<s.length;r++)t=Tf(s[r],t);return t}function Df(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Tf(n,e){let t=Ff(n,e);if(!t)return e;let i=ru(t,n);return ts(i,i.next),ts(t,t.next)}function Ff(n,e){let t=e,i=n.x,s=n.y,r=-1/0,A;if(Ks(n,t))return t;do{if(Ks(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,A=t.x<t.next.x?t:t.next,h===i))return A}t=t.next}while(t!==e);if(!A)return null;let o=A,a=A.x,l=A.y,c=1/0;t=A;do{if(i>=t.x&&t.x>=a&&i!==t.x&&iu(s<l?i:r,s,a,l,s<l?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);Xr(t,n)&&(h<c||h===c&&(t.x>A.x||t.x===A.x&&Rf(A,t)))&&(A=t,c=h)}t=t.next}while(t!==o);return A}function Rf(n,e){return xt(n.prev,n,e.prev)<0&&xt(e.next,n,n.next)<0}function Lf(n,e,t,i){let s=n;do s.z===0&&(s.z=ql(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Pf(s)}function Pf(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let A=i,o=0;for(let l=0;l<t&&(o++,A=A.nextZ,!!A);l++);let a=t;for(;o>0||a>0&&A;)o!==0&&(a===0||!A||i.z<=A.z)?(s=i,i=i.nextZ,o--):(s=A,A=A.nextZ,a--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=A}r.nextZ=null,t*=2}while(e>1);return n}function ql(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Uf(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function iu(n,e,t,i,s,r,A,o){return(s-A)*(e-o)>=(n-A)*(r-o)&&(n-A)*(i-o)>=(t-A)*(e-o)&&(t-A)*(r-o)>=(s-A)*(i-o)}function xr(n,e,t,i,s,r,A,o){return!(n===A&&e===o)&&iu(n,e,t,i,s,r,A,o)}function Nf(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Hf(n,e)&&(Xr(n,e)&&Xr(e,n)&&Gf(n,e)&&(xt(n.prev,n,e.prev)||xt(n,e.prev,e))||Ks(n,e)&&xt(n.prev,n,n.next)>0&&xt(e.prev,e,e.next)>0)}function xt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ks(n,e){return n.x===e.x&&n.y===e.y}function su(n,e,t,i){let s=$A(xt(n,e,t)),r=$A(xt(n,e,i)),A=$A(xt(t,i,n)),o=$A(xt(t,i,e));return!!(s!==r&&A!==o||s===0&&jA(n,t,e)||r===0&&jA(n,i,e)||A===0&&jA(t,n,i)||o===0&&jA(t,e,i))}function jA(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function $A(n){return n>0?1:n<0?-1:0}function Hf(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&su(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Xr(n,e){return xt(n.prev,n,n.next)<0?xt(n,e,n.next)>=0&&xt(n,n.prev,e)>=0:xt(n,e,n.prev)<0||xt(n,n.next,e)<0}function Gf(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ru(n,e){let t=Xl(n.i,n.x,n.y),i=Xl(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function sg(n,e,t,i){let s=Xl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Yr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Xl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kf(n,e,t,i){let s=0;for(let r=e,A=t-i;r<t;r+=i)s+=(n[A]-n[r])*(n[r+1]+n[A+1]),A=r;return s}var Yl=class{static triangulate(e,t,i=2){return xf(e,t,i)}},Ls=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];rg(e),Ag(i,e);let A=e.length;t.forEach(rg);for(let a=0;a<t.length;a++)s.push(A),A+=t[a].length,Ag(i,t[a]);let o=Yl.triangulate(i,s);for(let a=0;a<o.length;a+=3)r.push(o.slice(a,a+3));return r}};function rg(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ag(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Zr=class n extends po{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ns=class n extends yt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,A=t/2,o=Math.floor(i),a=Math.floor(s),l=o+1,c=a+1,h=e/o,g=t/a,u=[],p=[],m=[],f=[];for(let d=0;d<c;d++){let x=d*g-A;for(let v=0;v<l;v++){let C=v*h-r;p.push(C,-x,0),m.push(0,0,1),f.push(v/o),f.push(1-d/a)}}for(let d=0;d<a;d++)for(let x=0;x<o;x++){let v=x+l*d,C=x+l*(d+1),E=x+1+l*(d+1),b=x+1+l*d;u.push(v,C,b),u.push(C,E,b)}this.setIndex(u),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(m,3)),this.setAttribute("uv",new rt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Jr=class n extends yt{constructor(e=new Ws([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],A=[],o=0,a=0;if(Array.isArray(e)===!1)l(e);else for(let c=0;c<e.length;c++)l(e[c]),this.addGroup(o,a,c),o+=a,a=0;this.setIndex(i),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(r,3)),this.setAttribute("uv",new rt(A,2));function l(c){let h=s.length/3,g=c.extractPoints(t),u=g.shape,p=g.holes;Ls.isClockWise(u)===!1&&(u=u.reverse());for(let f=0,d=p.length;f<d;f++){let x=p[f];Ls.isClockWise(x)===!0&&(p[f]=x.reverse())}let m=Ls.triangulateShape(u,p);for(let f=0,d=p.length;f<d;f++){let x=p[f];u=u.concat(x)}for(let f=0,d=u.length;f<d;f++){let x=u[f];s.push(x.x,x.y,0),r.push(0,0,1),A.push(x.x,x.y)}for(let f=0,d=m.length;f<d;f++){let x=m[f],v=x[0]+h,C=x[1]+h,E=x[2]+h;i.push(v,C,E),a+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Of(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let A=t[e.shapes[s]];i.push(A)}return new n(i,e.curveSegments)}};function Of(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var jr=class extends $n{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ue(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var kn=class extends $n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var _o=class extends $n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xo=class extends $n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function eo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function zf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var is=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let A;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}A=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let a=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=r,r=t[--i-1],e>=r)break e}A=i,i=0;break t}break n}for(;i<A;){let o=i+A>>>1;e<t[o]?A=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let A=0;A!==s;++A)t[A]=i[r+A];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bo=class extends is{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zl,endingEnd:zl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,A=e+1,o=s[r],a=s[A];if(o===void 0)switch(this.getSettings_().endingStart){case Vl:r=e,o=2*t-i;break;case Ql:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(a===void 0)switch(this.getSettings_().endingEnd){case Vl:A=e,a=2*i-t;break;case Ql:A=1,a=i+s[1]-s[0];break;default:A=e-1,a=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-i),this._offsetPrev=r*c,this._offsetNext=A*c}interpolate_(e,t,i,s){let r=this.resultBuffer,A=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,g=this._weightPrev,u=this._weightNext,p=(i-t)/(s-t),m=p*p,f=m*p,d=-g*f+2*g*m-g*p,x=(1+g)*f+(-1.5-2*g)*m+(-.5+g)*p+1,v=(-1-u)*f+(1.5+u)*m+.5*p,C=u*f-u*m;for(let E=0;E!==o;++E)r[E]=d*A[c+E]+x*A[l+E]+v*A[a+E]+C*A[h+E];return r}},wo=class extends is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,A=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(i-t)/(s-t),h=1-c;for(let g=0;g!==o;++g)r[g]=A[l+g]*h+A[a+g]*c;return r}},So=class extends is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=eo(t,this.TimeBufferType),this.values=eo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:eo(e.times,Array),values:eo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case br:t=this.InterpolantFactoryMethodDiscrete;break;case oo:t=this.InterpolantFactoryMethodLinear;break;case to:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return to}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,A=s-1;for(;r!==s&&i[r]<e;)++r;for(;A!==-1&&i[A]>t;)--A;if(++A,r!==0||A!==s){r>=A&&(A=Math.max(A,1),r=A-1);let o=this.getValueSize();this.times=i.slice(r,A),this.values=this.values.slice(r*o,A*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let A=null;for(let o=0;o!==r;o++){let a=i[o];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(A!==null&&A>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,A),e=!1;break}A=a}if(s!==void 0&&zf(s))for(let o=0,a=s.length;o!==a;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===to,r=e.length-1,A=1;for(let o=1;o<r;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(s)a=!0;else{let h=o*i,g=h-i,u=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[g+p]||m!==t[u+p]){a=!0;break}}}if(a){if(o!==A){e[A]=e[o];let h=o*i,g=A*i;for(let u=0;u!==i;++u)t[g+u]=t[h+u]}++A}}if(r>0){e[A]=e[r];for(let o=r*i,a=A*i,l=0;l!==i;++l)t[a+l]=t[o+l];++A}return A!==e.length?(this.times=e.slice(0,A),this.values=t.slice(0,A*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=oo;var Di=class extends yn{constructor(e,t,i){super(e,t,i)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=br;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends yn{constructor(e,t,i,s){super(e,t,i,s)}};bo.prototype.ValueTypeName="color";var Eo=class extends yn{constructor(e,t,i,s){super(e,t,i,s)}};Eo.prototype.ValueTypeName="number";var Do=class extends is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,A=this.sampleValues,o=this.valueSize,a=(i-t)/(s-t),l=e*o;for(let c=l+o;l!==c;l+=4)Sn.slerpFlat(r,0,A,l-o,A,l,a);return r}},$r=class extends yn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends yn{constructor(e,t,i){super(e,t,i)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=br;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends yn{constructor(e,t,i,s){super(e,t,i,s)}};To.prototype.ValueTypeName="vector";var no={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Fo=class{constructor(e,t,i){let s=this,r=!1,A=0,o=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,A,o),r=!0},this.itemEnd=function(c){A++,s.onProgress!==void 0&&s.onProgress(c,A,o),A===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return a?a(c):c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,g=l.length;h<g;h+=2){let u=l[h],p=l[h+1];if(u.global&&(u.lastIndex=0),u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Au=new Fo,qs=class{constructor(e){this.manager=e!==void 0?e:Au,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};qs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ds=new WeakMap,Ro=class extends qs{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,A=no.get(`image:${e}`);if(A!==void 0){if(A.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(A),r.manager.itemEnd(e)},0);else{let h=Ds.get(A);h===void 0&&(h=[],Ds.set(A,h)),h.push({onLoad:t,onError:s})}return A}let o=Ns("img");function a(){c(),t&&t(this);let h=Ds.get(this)||[];for(let g=0;g<h.length;g++){let u=h[g];u.onLoad&&u.onLoad(this)}Ds.delete(this),r.manager.itemEnd(e)}function l(h){c(),s&&s(h),no.remove(`image:${e}`);let g=Ds.get(this)||[];for(let u=0;u<g.length;u++){let p=g[u];p.onError&&p.onError(h)}Ds.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){o.removeEventListener("load",a,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",a,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),no.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var eA=class extends qs{constructor(e){super(e)}load(e,t,i,s){let r=new An,A=new Ro(this.manager);return A.setCrossOrigin(this.crossOrigin),A.setPath(this.path),A.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},tA=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},nA=class extends tA{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ol=new $e,og=new R,ag=new R,Zl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;og.setFromMatrixPosition(e.matrixWorld),t.position.copy(og),ag.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ag),t.updateMatrixWorld(),Ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ol,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ol)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var iA=class extends Lr{constructor(e=-1,t=1,i=1,s=-1,r=.1,A=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=A,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,A){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=A,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,A=i+e,o=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,A=r+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,A,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jl=class extends Zl{constructor(){super(new iA(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sA=class extends tA{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Jl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Lo=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var vc="\\[\\]\\.:\\/",Vf=new RegExp("["+vc+"]","g"),Mc="[^"+vc+"]",Qf="[^"+vc.replace("\\.","")+"]",Wf=/((?:WC+[\/:])*)/.source.replace("WC",Mc),Kf=/(WCOD+)?/.source.replace("WCOD",Qf),qf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mc),Xf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mc),Yf=new RegExp("^"+Wf+Kf+qf+Xf+"$"),Zf=["material","materials","bones","map"],jl=class{constructor(e,t,i){let s=i||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vf,"")}static parseTrackName(e){let t=Yf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Zf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let A=0;A<r.length;A++){let o=r[A];if(o.name===t||o.uuid===t)return o;let a=i(o.children);if(a)return a}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let A=e[s];if(A===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}a=this.BindingType.ArrayElement,this.resolvedProperty=A,this.propertyIndex=r}else A.fromArray!==void 0&&A.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=A):Array.isArray(A)?(a=this.BindingType.EntireArray,this.resolvedProperty=A):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=jl;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sv=new Float32Array(1);var lg=new $e,rA=class{constructor(e,t,i=0,s=1/0){this.ray=new bi(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return lg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lg),this}intersectObject(e,t=!0,i=[]){return $l(e,this,i,t),i.sort(cg),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)$l(e[s],this,i,t);return i.sort(cg),i}};function cg(n,e){return n.distance-e.distance}function $l(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let A=0,o=r.length;A<o;A++)$l(r[A],e,t,!0)}}var Xs=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=We(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(We(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var AA=class extends Zn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function _c(n,e,t,i){let s=Jf(i);switch(t){case hc:return n*e;case Xo:return n*e/s.components*s.byteLength;case Yo:return n*e/s.components*s.byteLength;case uc:return n*e*2/s.components*s.byteLength;case Zo:return n*e*2/s.components*s.byteLength;case gc:return n*e*3/s.components*s.byteLength;case Wt:return n*e*4/s.components*s.byteLength;case Jo:return n*e*4/s.components*s.byteLength;case cA:case hA:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case gA:case uA:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $o:case ta:return Math.max(n,16)*Math.max(e,8)/4;case jo:case ea:return Math.max(n,8)*Math.max(e,8)/2;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Aa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case oa:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case aa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case la:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ca:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ha:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ga:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ua:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case da:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fa:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case pa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ma:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ca:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ia:case ya:case va:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ma:case _a:return Math.ceil(n/4)*Math.ceil(e/4)*8;case xa:case Ba:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jf(n){switch(n){case On:case oc:return{byteLength:1,components:1};case Ys:case ac:case Zs:return{byteLength:2,components:1};case Ko:case qo:return{byteLength:2,components:4};case Li:case Wo:case zn:return{byteLength:4,components:1};case lc:case cc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Du(){let n=null,e=!1,t=null,i=null;function s(r,A){t(r,A),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function $f(n){let e=new WeakMap;function t(o,a){let l=o.array,c=o.usage,h=l.byteLength,g=n.createBuffer();n.bindBuffer(a,g),n.bufferData(a,l,c),o.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:g,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,a,l){let c=a.array,h=a.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,c);else{h.sort((u,p)=>u.start-p.start);let g=0;for(let u=1;u<h.length;u++){let p=h[g],m=h[u];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++g,h[g]=m)}h.length=g+1;for(let u=0,p=h.length;u<p;u++){let m=h[u];n.bufferSubData(l,m.start*c.BYTES_PER_ELEMENT,c,m.start,m.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let a=e.get(o);a&&(n.deleteBuffer(a.buffer),e.delete(o))}function A(o,a){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,a));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,a),l.version=o.version}}return{get:s,remove:r,update:A}}var ep=`#ifdef USE_ALPHAHASH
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
#endif`,np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ap=`#ifdef USE_AOMAP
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
#endif`,gp=`float G_BlinnPhong_Implicit( ) {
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
#endif`,dp=`#ifdef USE_BUMPMAP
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_p=`#define PI 3.141592653589793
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
} // validated`,xp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bp=`vec3 transformedNormal = objectNormal;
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
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Op=`#ifdef USE_GRADIENTMAP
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
}`,zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xp=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jp=`PhysicalMaterial material;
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
#endif`,jp=`struct PhysicalMaterial {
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
}`,$p=`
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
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
#endif`,nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Am=`#ifdef USE_MAP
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
#endif`,gm=`#ifdef USE_INSTANCING_MORPH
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
#endif`,dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`#ifdef USE_MORPHTARGETS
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
#endif`,pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mm=`#ifdef USE_NORMALMAP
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
#endif`,_m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hm=`float getShadowMask() {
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
}`,Gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,Vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eC=`uniform sampler2D t2D;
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
}`,tC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nC=`#ifdef ENVMAP_TYPE_CUBE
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
}`,iC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sC=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rC=`#include <common>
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
}`,AC=`#if DEPTH_PACKING == 3200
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
}`,oC=`#define DISTANCE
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
}`,aC=`#define DISTANCE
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
}`,lC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cC=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hC=`uniform float scale;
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
}`,gC=`uniform vec3 diffuse;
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
}`,uC=`#include <common>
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
}`,dC=`uniform vec3 diffuse;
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
}`,fC=`#define LAMBERT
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
}`,pC=`#define LAMBERT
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
}`,mC=`#define MATCAP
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
}`,CC=`#define MATCAP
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
}`,IC=`#define NORMAL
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
}`,yC=`#define NORMAL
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
}`,vC=`#define PHONG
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
}`,MC=`#define PHONG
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
}`,_C=`#define STANDARD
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
}`,xC=`#define STANDARD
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
}`,BC=`#define TOON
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
}`,wC=`#define TOON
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
}`,SC=`uniform float size;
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
}`,bC=`uniform vec3 diffuse;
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
}`,EC=`#include <common>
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
}`,DC=`uniform vec3 color;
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
}`,TC=`uniform float rotation;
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
}`,FC=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:ep,alphahash_pars_fragment:tp,alphamap_fragment:np,alphamap_pars_fragment:ip,alphatest_fragment:sp,alphatest_pars_fragment:rp,aomap_fragment:Ap,aomap_pars_fragment:op,batching_pars_vertex:ap,batching_vertex:lp,begin_vertex:cp,beginnormal_vertex:hp,bsdfs:gp,iridescence_fragment:up,bumpmap_pars_fragment:dp,clipping_planes_fragment:fp,clipping_planes_pars_fragment:pp,clipping_planes_pars_vertex:mp,clipping_planes_vertex:Cp,color_fragment:Ip,color_pars_fragment:yp,color_pars_vertex:vp,color_vertex:Mp,common:_p,cube_uv_reflection_fragment:xp,defaultnormal_vertex:Bp,displacementmap_pars_vertex:wp,displacementmap_vertex:Sp,emissivemap_fragment:bp,emissivemap_pars_fragment:Ep,colorspace_fragment:Dp,colorspace_pars_fragment:Tp,envmap_fragment:Fp,envmap_common_pars_fragment:Rp,envmap_pars_fragment:Lp,envmap_pars_vertex:Pp,envmap_physical_pars_fragment:Kp,envmap_vertex:Up,fog_vertex:Np,fog_pars_vertex:Hp,fog_fragment:Gp,fog_pars_fragment:kp,gradientmap_pars_fragment:Op,lightmap_pars_fragment:zp,lights_lambert_fragment:Vp,lights_lambert_pars_fragment:Qp,lights_pars_begin:Wp,lights_toon_fragment:qp,lights_toon_pars_fragment:Xp,lights_phong_fragment:Yp,lights_phong_pars_fragment:Zp,lights_physical_fragment:Jp,lights_physical_pars_fragment:jp,lights_fragment_begin:$p,lights_fragment_maps:em,lights_fragment_end:tm,logdepthbuf_fragment:nm,logdepthbuf_pars_fragment:im,logdepthbuf_pars_vertex:sm,logdepthbuf_vertex:rm,map_fragment:Am,map_pars_fragment:om,map_particle_fragment:am,map_particle_pars_fragment:lm,metalnessmap_fragment:cm,metalnessmap_pars_fragment:hm,morphinstance_vertex:gm,morphcolor_vertex:um,morphnormal_vertex:dm,morphtarget_pars_vertex:fm,morphtarget_vertex:pm,normal_fragment_begin:mm,normal_fragment_maps:Cm,normal_pars_fragment:Im,normal_pars_vertex:ym,normal_vertex:vm,normalmap_pars_fragment:Mm,clearcoat_normal_fragment_begin:_m,clearcoat_normal_fragment_maps:xm,clearcoat_pars_fragment:Bm,iridescence_pars_fragment:wm,opaque_fragment:Sm,packing:bm,premultiplied_alpha_fragment:Em,project_vertex:Dm,dithering_fragment:Tm,dithering_pars_fragment:Fm,roughnessmap_fragment:Rm,roughnessmap_pars_fragment:Lm,shadowmap_pars_fragment:Pm,shadowmap_pars_vertex:Um,shadowmap_vertex:Nm,shadowmask_pars_fragment:Hm,skinbase_vertex:Gm,skinning_pars_vertex:km,skinning_vertex:Om,skinnormal_vertex:zm,specularmap_fragment:Vm,specularmap_pars_fragment:Qm,tonemapping_fragment:Wm,tonemapping_pars_fragment:Km,transmission_fragment:qm,transmission_pars_fragment:Xm,uv_pars_fragment:Ym,uv_pars_vertex:Zm,uv_vertex:Jm,worldpos_vertex:jm,background_vert:$m,background_frag:eC,backgroundCube_vert:tC,backgroundCube_frag:nC,cube_vert:iC,cube_frag:sC,depth_vert:rC,depth_frag:AC,distanceRGBA_vert:oC,distanceRGBA_frag:aC,equirect_vert:lC,equirect_frag:cC,linedashed_vert:hC,linedashed_frag:gC,meshbasic_vert:uC,meshbasic_frag:dC,meshlambert_vert:fC,meshlambert_frag:pC,meshmatcap_vert:mC,meshmatcap_frag:CC,meshnormal_vert:IC,meshnormal_frag:yC,meshphong_vert:vC,meshphong_frag:MC,meshphysical_vert:_C,meshphysical_frag:xC,meshtoon_vert:BC,meshtoon_frag:wC,points_vert:SC,points_frag:bC,shadow_vert:EC,shadow_frag:DC,sprite_vert:TC,sprite_frag:FC},le={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},ii={basic:{uniforms:tn([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:tn([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:tn([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:tn([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:tn([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:tn([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:tn([le.points,le.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:tn([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:tn([le.common,le.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:tn([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:tn([le.sprite,le.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:tn([le.common,le.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:tn([le.lights,le.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};ii.physical={uniforms:tn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var wa={r:0,b:0,g:0},as=new Hn,RC=new $e;function LC(n,e,t,i,s,r,A){let o=new Ue(0),a=r===!0?0:1,l,c,h=null,g=0,u=null;function p(v){let C=v.isScene===!0?v.background:null;return C&&C.isTexture&&(C=(v.backgroundBlurriness>0?t:e).get(C)),C}function m(v){let C=!1,E=p(v);E===null?d(o,a):E&&E.isColor&&(d(E,1),C=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,A):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,A),(n.autoClear||C)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(v,C){let E=p(C);E&&(E.isCubeTexture||E.mapping===aA)?(c===void 0&&(c=new wt(new ei(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:os(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),as.copy(C.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),c.material.uniforms.envMap.value=E,c.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(RC.makeRotationFromEuler(as)),c.material.toneMapped=Ze.getTransfer(E.colorSpace)!==nt,(h!==E||g!==E.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,g=E.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new wt(new ns(2,2),new Gn({name:"BackgroundMaterial",uniforms:os(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(E.colorSpace)!==nt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||g!==E.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=E,g=E.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function d(v,C){v.getRGB(wa,Ic(n)),i.buffers.color.setClear(wa.r,wa.g,wa.b,C,A)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,C=1){o.set(v),a=C,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,d(o,a)},render:m,addToRenderList:f,dispose:x}}function PC(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=g(null),r=s,A=!1;function o(M,T,P,k,z){let K=!1,W=h(k,P,T);r!==W&&(r=W,l(r.object)),K=u(M,k,P,z),K&&p(M,k,P,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(K||A)&&(A=!1,C(M,T,P,k),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function a(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function c(M){return n.deleteVertexArray(M)}function h(M,T,P){let k=P.wireframe===!0,z=i[M.id];z===void 0&&(z={},i[M.id]=z);let K=z[T.id];K===void 0&&(K={},z[T.id]=K);let W=K[k];return W===void 0&&(W=g(a()),K[k]=W),W}function g(M){let T=[],P=[],k=[];for(let z=0;z<t;z++)T[z]=0,P[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:P,attributeDivisors:k,object:M,attributes:{},index:null}}function u(M,T,P,k){let z=r.attributes,K=T.attributes,W=0,j=P.getAttributes();for(let V in j)if(j[V].location>=0){let de=z[V],ye=K[V];if(ye===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(ye=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(ye=M.instanceColor)),de===void 0||de.attribute!==ye||ye&&de.data!==ye.data)return!0;W++}return r.attributesNum!==W||r.index!==k}function p(M,T,P,k){let z={},K=T.attributes,W=0,j=P.getAttributes();for(let V in j)if(j[V].location>=0){let de=K[V];de===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(de=M.instanceColor));let ye={};ye.attribute=de,de&&de.data&&(ye.data=de.data),z[V]=ye,W++}r.attributes=z,r.attributesNum=W,r.index=k}function m(){let M=r.newAttributes;for(let T=0,P=M.length;T<P;T++)M[T]=0}function f(M){d(M,0)}function d(M,T){let P=r.newAttributes,k=r.enabledAttributes,z=r.attributeDivisors;P[M]=1,k[M]===0&&(n.enableVertexAttribArray(M),k[M]=1),z[M]!==T&&(n.vertexAttribDivisor(M,T),z[M]=T)}function x(){let M=r.newAttributes,T=r.enabledAttributes;for(let P=0,k=T.length;P<k;P++)T[P]!==M[P]&&(n.disableVertexAttribArray(P),T[P]=0)}function v(M,T,P,k,z,K,W){W===!0?n.vertexAttribIPointer(M,T,P,z,K):n.vertexAttribPointer(M,T,P,k,z,K)}function C(M,T,P,k){m();let z=k.attributes,K=P.getAttributes(),W=T.defaultAttributeValues;for(let j in K){let V=K[j];if(V.location>=0){let Ae=z[j];if(Ae===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(Ae=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(Ae=M.instanceColor)),Ae!==void 0){let de=Ae.normalized,ye=Ae.itemSize,Ve=e.get(Ae);if(Ve===void 0)continue;let tt=Ve.buffer,lt=Ve.type,Ye=Ve.bytesPerElement,X=lt===n.INT||lt===n.UNSIGNED_INT||Ae.gpuType===Wo;if(Ae.isInterleavedBufferAttribute){let Z=Ae.data,pe=Z.stride,De=Ae.offset;if(Z.isInstancedInterleavedBuffer){for(let Se=0;Se<V.locationSize;Se++)d(V.location+Se,Z.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Se=0;Se<V.locationSize;Se++)f(V.location+Se);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Se=0;Se<V.locationSize;Se++)v(V.location+Se,ye/V.locationSize,lt,de,pe*Ye,(De+ye/V.locationSize*Se)*Ye,X)}else{if(Ae.isInstancedBufferAttribute){for(let Z=0;Z<V.locationSize;Z++)d(V.location+Z,Ae.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Z=0;Z<V.locationSize;Z++)f(V.location+Z);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Z=0;Z<V.locationSize;Z++)v(V.location+Z,ye/V.locationSize,lt,de,ye*Ye,ye/V.locationSize*Z*Ye,X)}}else if(W!==void 0){let de=W[j];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(V.location,de);break;case 3:n.vertexAttrib3fv(V.location,de);break;case 4:n.vertexAttrib4fv(V.location,de);break;default:n.vertexAttrib1fv(V.location,de)}}}}x()}function E(){F();for(let M in i){let T=i[M];for(let P in T){let k=T[P];for(let z in k)c(k[z].object),delete k[z];delete T[P]}delete i[M]}}function b(M){if(i[M.id]===void 0)return;let T=i[M.id];for(let P in T){let k=T[P];for(let z in k)c(k[z].object),delete k[z];delete T[P]}delete i[M.id]}function S(M){for(let T in i){let P=i[T];if(P[M.id]===void 0)continue;let k=P[M.id];for(let z in k)c(k[z].object),delete k[z];delete P[M.id]}}function F(){y(),A=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:m,enableAttribute:f,disableUnusedAttributes:x}}function UC(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function A(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,i,1)}function a(l,c,h,g){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<l.length;p++)A(l[p],c[p],g[p]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,c,0,g,0,h);let p=0;for(let m=0;m<h;m++)p+=c[m]*g[m];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=A,this.renderMultiDraw=o,this.renderMultiDrawInstances=a}function NC(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function A(S){return!(S!==Wt&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let F=S===Zs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==On&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==zn&&!F)}function a(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=a(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let h=t.logarithmicDepthBuffer===!0,g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),C=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:A,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:g,maxTextures:u,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:C,vertexTextures:E,maxSamples:b}}function HC(n){let e=this,t=null,i=0,s=!1,r=!1,A=new wn,o=new Oe,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,g){let u=h.length!==0||g||i!==0||s;return s=g,i=h.length,u},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,g){t=c(h,g,0)},this.setState=function(h,g,u){let p=h.clippingPlanes,m=h.clipIntersection,f=h.clipShadows,d=n.get(h);if(!s||p===null||p.length===0||r&&!f)r?c(null):l();else{let x=r?0:i,v=x*4,C=d.clippingState||null;a.value=C,C=c(p,g,v,u);for(let E=0;E!==v;++E)C[E]=t[E];d.clippingState=C,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,g,u,p){let m=h!==null?h.length:0,f=null;if(m!==0){if(f=a.value,p!==!0||f===null){let d=u+m*4,x=g.matrixWorldInverse;o.getNormalMatrix(x),(f===null||f.length<d)&&(f=new Float32Array(d));for(let v=0,C=u;v!==m;++v,C+=4)A.copy(h[v]).applyMatrix4(x,o),A.normal.toArray(f,C),f[C+3]=A.constant}a.value=f,a.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,f}}function GC(n){let e=new WeakMap;function t(A,o){return o===zo?A.mapping=ss:o===Vo&&(A.mapping=rs),A}function i(A){if(A&&A.isTexture){let o=A.mapping;if(o===zo||o===Vo)if(e.has(A)){let a=e.get(A).texture;return t(a,A.mapping)}else{let a=A.image;if(a&&a.height>0){let l=new go(a.height);return l.fromEquirectangularTexture(n,A),e.set(A,l),A.addEventListener("dispose",s),t(l.texture,A.mapping)}else return null}}return A}function s(A){let o=A.target;o.removeEventListener("dispose",s);let a=e.get(o);a!==void 0&&(e.delete(o),a.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var er=4,ou=[.125,.215,.35,.446,.526,.582],hs=20,xc=new iA,au=new Ue,Bc=null,wc=0,Sc=0,bc=!1,cs=(1+Math.sqrt(5))/2,$s=1/cs,lu=[new R(-cs,$s,0),new R(cs,$s,0),new R(-$s,0,cs),new R($s,0,cs),new R(0,cs,-$s),new R(0,cs,$s),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],kC=new R,Ea=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:A=256,position:o=kC}=r;Bc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(A);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,s,a,o),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bc,wc,Sc),this._renderer.xr.enabled=bc,e.scissorTest=!1,Sa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ss||e.mapping===rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:Zs,format:Wt,colorSpace:ji,depthBuffer:!1},s=cu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cu(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=OC(r)),this._blurMaterial=zC(r,e,t)}return s}_compileMaterial(e){let t=new wt(this._lodPlanes[0],e);this._renderer.compile(t,xc)}_sceneToCubeUV(e,t,i,s,r){let a=new jt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,g=h.autoClear,u=h.toneMapping;h.getClearColor(au),h.toneMapping=Ci,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let m=new fi({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),f=new wt(new ei,m),d=!1,x=e.background;x?x.isColor&&(m.color.copy(x),e.background=null,d=!0):(m.color.copy(au),d=!0);for(let v=0;v<6;v++){let C=v%3;C===0?(a.up.set(0,l[v],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x+c[v],r.y,r.z)):C===1?(a.up.set(0,0,l[v]),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y+c[v],r.z)):(a.up.set(0,l[v],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y,r.z+c[v]));let E=this._cubeSize;Sa(s,C*E,v>2?E:0,E,E),h.setRenderTarget(s),d&&h.render(f,a),h.render(e,a)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=u,h.autoClear=g,e.background=x}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ss||e.mapping===rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hu());let r=s?this._cubemapMaterial:this._equirectMaterial,A=new wt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let a=this._cubeSize;Sa(t,0,0,3*a,2*a),i.setRenderTarget(t),i.render(A,xc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let A=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=lu[(s-r-1)%lu.length];this._blur(e,r-1,r,A,o)}t.autoClear=i}_blur(e,t,i,s,r){let A=this._pingPongRenderTarget;this._halfBlur(e,A,t,i,s,"latitudinal",r),this._halfBlur(A,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,A,o){let a=this._renderer,l=this._blurMaterial;A!=="latitudinal"&&A!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new wt(this._lodPlanes[s],l),g=l.uniforms,u=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*hs-1),m=r/p,f=isFinite(r)?1+Math.floor(c*m):hs;f>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${hs}`);let d=[],x=0;for(let S=0;S<hs;++S){let F=S/m,y=Math.exp(-F*F/2);d.push(y),S===0?x+=y:S<f&&(x+=2*y)}for(let S=0;S<d.length;S++)d[S]=d[S]/x;g.envMap.value=e.texture,g.samples.value=f,g.weights.value=d,g.latitudinal.value=A==="latitudinal",o&&(g.poleAxis.value=o);let{_lodMax:v}=this;g.dTheta.value=p,g.mipInt.value=v-i;let C=this._sizeLods[s],E=3*C*(s>v-er?s-v+er:0),b=4*(this._cubeSize-C);Sa(t,E,b,3*C,2*C),a.setRenderTarget(t),a.render(h,xc)}};function OC(n){let e=[],t=[],i=[],s=n,r=n-er+1+ou.length;for(let A=0;A<r;A++){let o=Math.pow(2,s);t.push(o);let a=1/o;A>n-er?a=ou[A-n+er-1]:A===0&&(a=0),i.push(a);let l=1/(o-2),c=-l,h=1+l,g=[c,c,h,c,h,h,c,c,h,h,c,h],u=6,p=6,m=3,f=2,d=1,x=new Float32Array(m*p*u),v=new Float32Array(f*p*u),C=new Float32Array(d*p*u);for(let b=0;b<u;b++){let S=b%3*2/3-1,F=b>2?0:-1,y=[S,F,0,S+2/3,F,0,S+2/3,F+1,0,S,F,0,S+2/3,F+1,0,S,F+1,0];x.set(y,m*p*b),v.set(g,f*p*b);let M=[b,b,b,b,b,b];C.set(M,d*p*b)}let E=new yt;E.setAttribute("position",new it(x,m)),E.setAttribute("uv",new it(v,f)),E.setAttribute("faceIndex",new it(C,d)),e.push(E),s>er&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function cu(n,e,t){let i=new Jn(n,e,t);return i.texture.mapping=aA,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sa(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function zC(n,e,t){let i=new Float32Array(hs),s=new R(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function hu(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function gu(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Hc(){return`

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
	`}function VC(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let a=o.mapping,l=a===zo||a===Vo,c=a===ss||a===rs;if(l||c){let h=e.get(o),g=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==g)return t===null&&(t=new Ea(n)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let u=o.image;return l&&u&&u.height>0||c&&u&&s(u)?(t===null&&(t=new Ea(n)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let a=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&a++;return a===l}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function A(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:A}}function QC(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Hs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function WC(n,e,t,i){let s={},r=new WeakMap;function A(h){let g=h.target;g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",A),delete s[g.id];let u=r.get(g);u&&(e.remove(u),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function o(h,g){return s[g.id]===!0||(g.addEventListener("dispose",A),s[g.id]=!0,t.memory.geometries++),g}function a(h){let g=h.attributes;for(let u in g)e.update(g[u],n.ARRAY_BUFFER)}function l(h){let g=[],u=h.index,p=h.attributes.position,m=0;if(u!==null){let x=u.array;m=u.version;for(let v=0,C=x.length;v<C;v+=3){let E=x[v+0],b=x[v+1],S=x[v+2];g.push(E,b,b,S,S,E)}}else if(p!==void 0){let x=p.array;m=p.version;for(let v=0,C=x.length/3-1;v<C;v+=3){let E=v+0,b=v+1,S=v+2;g.push(E,b,b,S,S,E)}}else return;let f=new(Cc(g)?Rr:Fr)(g,1);f.version=m;let d=r.get(h);d&&e.remove(d),r.set(h,f)}function c(h){let g=r.get(h);if(g){let u=h.index;u!==null&&g.version<u.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:a,getWireframeAttribute:c}}function KC(n,e,t){let i;function s(g){i=g}let r,A;function o(g){r=g.type,A=g.bytesPerElement}function a(g,u){n.drawElements(i,u,r,g*A),t.update(u,i,1)}function l(g,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,g*A,p),t.update(u,i,p))}function c(g,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,g,0,p);let f=0;for(let d=0;d<p;d++)f+=u[d];t.update(f,i,1)}function h(g,u,p,m){if(p===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<g.length;d++)l(g[d]/A,u[d],m[d]);else{f.multiDrawElementsInstancedWEBGL(i,u,0,r,g,0,m,0,p);let d=0;for(let x=0;x<p;x++)d+=u[x]*m[x];t.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function qC(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,A,o){switch(t.calls++,A){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",A);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function XC(n,e,t){let i=new WeakMap,s=new gt;function r(A,o,a){let l=A.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,g=i.get(o);if(g===void 0||g.count!==h){let y=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",y)};g!==void 0&&g.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],v=0;u===!0&&(v=1),p===!0&&(v=2),m===!0&&(v=3);let C=o.attributes.position.count*v,E=1;C>e.maxTextureSize&&(E=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let b=new Float32Array(C*E*4*h),S=new Tr(b,C,E,h);S.type=zn,S.needsUpdate=!0;let F=v*4;for(let M=0;M<h;M++){let T=f[M],P=d[M],k=x[M],z=C*E*4*M;for(let K=0;K<T.count;K++){let W=K*F;u===!0&&(s.fromBufferAttribute(T,K),b[z+W+0]=s.x,b[z+W+1]=s.y,b[z+W+2]=s.z,b[z+W+3]=0),p===!0&&(s.fromBufferAttribute(P,K),b[z+W+4]=s.x,b[z+W+5]=s.y,b[z+W+6]=s.z,b[z+W+7]=0),m===!0&&(s.fromBufferAttribute(k,K),b[z+W+8]=s.x,b[z+W+9]=s.y,b[z+W+10]=s.z,b[z+W+11]=k.itemSize===4?s.w:1)}}g={count:h,texture:S,size:new oe(C,E)},i.set(o,g),o.addEventListener("dispose",y)}if(A.isInstancedMesh===!0&&A.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",A.morphTexture,t);else{let u=0;for(let m=0;m<l.length;m++)u+=l[m];let p=o.morphTargetsRelative?1:1-u;a.getUniforms().setValue(n,"morphTargetBaseInfluence",p),a.getUniforms().setValue(n,"morphTargetInfluences",l)}a.getUniforms().setValue(n,"morphTargetsTexture",g.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}return{update:r}}function YC(n,e,t,i){let s=new WeakMap;function r(a){let l=i.render.frame,c=a.geometry,h=e.get(a,c);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),s.get(a)!==l&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),s.set(a,l))),a.isSkinnedMesh){let g=a.skeleton;s.get(g)!==l&&(g.update(),s.set(g,l))}return h}function A(){s=new WeakMap}function o(a){let l=a.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:A}}var Tu=new An,uu=new Gr(1,1),Fu=new Tr,Ru=new co,Lu=new Pr,du=[],fu=[],pu=new Float32Array(16),mu=new Float32Array(9),Cu=new Float32Array(4);function nr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=du[s];if(r===void 0&&(r=new Float32Array(s),du[s]=r),e!==0){i.toArray(r,0);for(let A=1,o=0;A!==e;++A)o+=t,n[A].toArray(r,o)}return r}function Pt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ut(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ta(n,e){let t=fu[e];t===void 0&&(t=new Int32Array(e),fu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ZC(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function JC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2fv(this.addr,e),Ut(t,e)}}function jC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;n.uniform3fv(this.addr,e),Ut(t,e)}}function $C(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4fv(this.addr,e),Ut(t,e)}}function eI(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Pt(t,i))return;Cu.set(i),n.uniformMatrix2fv(this.addr,!1,Cu),Ut(t,i)}}function tI(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Pt(t,i))return;mu.set(i),n.uniformMatrix3fv(this.addr,!1,mu),Ut(t,i)}}function nI(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Pt(t,i))return;pu.set(i),n.uniformMatrix4fv(this.addr,!1,pu),Ut(t,i)}}function iI(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function sI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2iv(this.addr,e),Ut(t,e)}}function rI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3iv(this.addr,e),Ut(t,e)}}function AI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4iv(this.addr,e),Ut(t,e)}}function oI(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function aI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2uiv(this.addr,e),Ut(t,e)}}function lI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3uiv(this.addr,e),Ut(t,e)}}function cI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4uiv(this.addr,e),Ut(t,e)}}function hI(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(uu.compareFunction=fc,r=uu):r=Tu,t.setTexture2D(e||r,s)}function gI(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ru,s)}function uI(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Lu,s)}function dI(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Fu,s)}function fI(n){switch(n){case 5126:return ZC;case 35664:return JC;case 35665:return jC;case 35666:return $C;case 35674:return eI;case 35675:return tI;case 35676:return nI;case 5124:case 35670:return iI;case 35667:case 35671:return sI;case 35668:case 35672:return rI;case 35669:case 35673:return AI;case 5125:return oI;case 36294:return aI;case 36295:return lI;case 36296:return cI;case 35678:case 36198:case 36298:case 36306:case 35682:return hI;case 35679:case 36299:case 36307:return gI;case 35680:case 36300:case 36308:case 36293:return uI;case 36289:case 36303:case 36311:case 36292:return dI}}function pI(n,e){n.uniform1fv(this.addr,e)}function mI(n,e){let t=nr(e,this.size,2);n.uniform2fv(this.addr,t)}function CI(n,e){let t=nr(e,this.size,3);n.uniform3fv(this.addr,t)}function II(n,e){let t=nr(e,this.size,4);n.uniform4fv(this.addr,t)}function yI(n,e){let t=nr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function vI(n,e){let t=nr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function MI(n,e){let t=nr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function _I(n,e){n.uniform1iv(this.addr,e)}function xI(n,e){n.uniform2iv(this.addr,e)}function BI(n,e){n.uniform3iv(this.addr,e)}function wI(n,e){n.uniform4iv(this.addr,e)}function SI(n,e){n.uniform1uiv(this.addr,e)}function bI(n,e){n.uniform2uiv(this.addr,e)}function EI(n,e){n.uniform3uiv(this.addr,e)}function DI(n,e){n.uniform4uiv(this.addr,e)}function TI(n,e,t){let i=this.cache,s=e.length,r=Ta(t,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let A=0;A!==s;++A)t.setTexture2D(e[A]||Tu,r[A])}function FI(n,e,t){let i=this.cache,s=e.length,r=Ta(t,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let A=0;A!==s;++A)t.setTexture3D(e[A]||Ru,r[A])}function RI(n,e,t){let i=this.cache,s=e.length,r=Ta(t,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let A=0;A!==s;++A)t.setTextureCube(e[A]||Lu,r[A])}function LI(n,e,t){let i=this.cache,s=e.length,r=Ta(t,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let A=0;A!==s;++A)t.setTexture2DArray(e[A]||Fu,r[A])}function PI(n){switch(n){case 5126:return pI;case 35664:return mI;case 35665:return CI;case 35666:return II;case 35674:return yI;case 35675:return vI;case 35676:return MI;case 5124:case 35670:return _I;case 35667:case 35671:return xI;case 35668:case 35672:return BI;case 35669:case 35673:return wI;case 5125:return SI;case 36294:return bI;case 36295:return EI;case 36296:return DI;case 35678:case 36198:case 36298:case 36306:case 35682:return TI;case 35679:case 36299:case 36307:return FI;case 35680:case 36300:case 36308:case 36293:return RI;case 36289:case 36303:case 36311:case 36292:return LI}}var Dc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=fI(t.type)}},Tc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=PI(t.type)}},Fc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,A=s.length;r!==A;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Ec=/(\w+)(\])?(\[|\.)?/g;function Iu(n,e){n.seq.push(e),n.map[e.id]=e}function UI(n,e,t){let i=n.name,s=i.length;for(Ec.lastIndex=0;;){let r=Ec.exec(i),A=Ec.lastIndex,o=r[1],a=r[2]==="]",l=r[3];if(a&&(o=o|0),l===void 0||l==="["&&A+2===s){Iu(t,l===void 0?new Dc(o,n,e):new Tc(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Fc(o),Iu(t,h)),t=h}}}var tr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),A=e.getUniformLocation(t,r.name);UI(r,A,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,A=t.length;r!==A;++r){let o=t[r],a=i[o.id];a.needsUpdate!==!1&&o.setValue(e,a.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let A=e[s];A.id in t&&i.push(A)}return i}};function yu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var NI=37297,HI=0;function GI(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let A=s;A<r;A++){let o=A+1;i.push(`${o===e?">":" "} ${o}: ${t[A]}`)}return i.join(`
`)}var vu=new Oe;function kI(n){Ze._getMatrix(vu,Ze.workingColorSpace,n);let e=`mat3( ${vu.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case Er:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Mu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let A=/ERROR: 0:(\d+)/.exec(r);if(A){let o=parseInt(A[1]);return t.toUpperCase()+`

`+r+`

`+GI(n.getShaderSource(e),o)}else return r}function OI(n,e){let t=kI(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function zI(n,e){let t;switch(e){case Lg:t="Linear";break;case Pg:t="Reinhard";break;case Ug:t="Cineon";break;case Ng:t="ACESFilmic";break;case Gg:t="AgX";break;case kg:t="Neutral";break;case Hg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ba=new R;function VI(){Ze.getLuminanceCoefficients(ba);let n=ba.x.toFixed(4),e=ba.y.toFixed(4),t=ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QI(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fA).join(`
`)}function WI(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function KI(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),A=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[A]={type:r.type,location:n.getAttribLocation(e,A),locationSize:o}}return t}function fA(n){return n!==""}function _u(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qI=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(n){return n.replace(qI,YI)}var XI=new Map;function YI(n,e){let t=Ke[e];if(t===void 0){let i=XI.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Rc(t)}var ZI=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(n){return n.replace(ZI,JI)}function JI(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function jI(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===oA?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ug?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ni&&(e="SHADOWMAP_TYPE_VSM"),e}function $I(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ss:case rs:e="ENVMAP_TYPE_CUBE";break;case aA:e="ENVMAP_TYPE_CUBE_UV";break}return e}function e0(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case rs:e="ENVMAP_MODE_REFRACTION";break}return e}function t0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case sc:e="ENVMAP_BLENDING_MULTIPLY";break;case Fg:e="ENVMAP_BLENDING_MIX";break;case Rg:e="ENVMAP_BLENDING_ADD";break}return e}function n0(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function i0(n,e,t,i){let s=n.getContext(),r=t.defines,A=t.vertexShader,o=t.fragmentShader,a=jI(t),l=$I(t),c=e0(t),h=t0(t),g=n0(t),u=QI(t),p=WI(r),m=s.createProgram(),f,d,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(fA).join(`
`),f.length>0&&(f+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(fA).join(`
`),d.length>0&&(d+=`
`)):(f=[wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fA).join(`
`),d=[wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Ci?zI("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,OI("linearToOutputTexel",t.outputColorSpace),VI(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fA).join(`
`)),A=Rc(A),A=_u(A,t),A=xu(A,t),o=Rc(o),o=_u(o,t),o=xu(o,t),A=Bu(A),o=Bu(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,d=["#define varying in",t.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=x+f+A,C=x+d+o,E=yu(s,s.VERTEX_SHADER,v),b=yu(s,s.FRAGMENT_SHADER,C);s.attachShader(m,E),s.attachShader(m,b),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(T){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",k=s.getShaderInfoLog(E)||"",z=s.getShaderInfoLog(b)||"",K=P.trim(),W=k.trim(),j=z.trim(),V=!0,Ae=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,E,b);else{let de=Mu(s,E,"vertex"),ye=Mu(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+K+`
`+de+`
`+ye)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(W===""||j==="")&&(Ae=!1);Ae&&(T.diagnostics={runnable:V,programLog:K,vertexShader:{log:W,prefix:f},fragmentShader:{log:j,prefix:d}})}s.deleteShader(E),s.deleteShader(b),F=new tr(s,m),y=KI(s,m)}let F;this.getUniforms=function(){return F===void 0&&S(this),F};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(m,NI)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=HI++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=b,this}var s0=0,Lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),A=this._getShaderCacheForMaterial(e);return A.has(s)===!1&&(A.add(s),s.usedTimes++),A.has(r)===!1&&(A.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Pc(e),t.set(e,i)),i}},Pc=class{constructor(e){this.id=s0++,this.code=e,this.usedTimes=0}};function r0(n,e,t,i,s,r,A){let o=new ks,a=new Lc,l=new Set,c=[],h=s.logarithmicDepthBuffer,g=s.vertexTextures,u=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function f(y,M,T,P,k){let z=P.fog,K=k.geometry,W=y.isMeshStandardMaterial?P.environment:null,j=(y.isMeshStandardMaterial?t:e).get(y.envMap||W),V=j&&j.mapping===aA?j.image.height:null,Ae=p[y.type];y.precision!==null&&(u=s.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let de=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ye=de!==void 0?de.length:0,Ve=0;K.morphAttributes.position!==void 0&&(Ve=1),K.morphAttributes.normal!==void 0&&(Ve=2),K.morphAttributes.color!==void 0&&(Ve=3);let tt,lt,Ye,X;if(Ae){let et=ii[Ae];tt=et.vertexShader,lt=et.fragmentShader}else tt=y.vertexShader,lt=y.fragmentShader,a.update(y),Ye=a.getVertexShaderID(y),X=a.getFragmentShaderID(y);let Z=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),De=k.isInstancedMesh===!0,Se=k.isBatchedMesh===!0,Xe=!!y.map,Yt=!!y.matcap,D=!!j,Ct=!!y.aoMap,ke=!!y.lightMap,Le=!!y.bumpMap,ve=!!y.normalMap,It=!!y.displacementMap,Me=!!y.emissiveMap,Qe=!!y.metalnessMap,kt=!!y.roughnessMap,Tt=y.anisotropy>0,w=y.clearcoat>0,I=y.dispersion>0,H=y.iridescence>0,q=y.sheen>0,J=y.transmission>0,Q=Tt&&!!y.anisotropyMap,we=w&&!!y.clearcoatMap,se=w&&!!y.clearcoatNormalMap,_e=w&&!!y.clearcoatRoughnessMap,xe=H&&!!y.iridescenceMap,te=H&&!!y.iridescenceThicknessMap,ge=q&&!!y.sheenColorMap,Re=q&&!!y.sheenRoughnessMap,Be=!!y.specularMap,ce=!!y.specularColorMap,ze=!!y.specularIntensityMap,L=J&&!!y.transmissionMap,ne=J&&!!y.thicknessMap,re=!!y.gradientMap,me=!!y.alphaMap,$=y.alphaTest>0,Y=!!y.alphaHash,Ie=!!y.extensions,Ge=Ci;y.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ge=n.toneMapping);let ht={shaderID:Ae,shaderType:y.type,shaderName:y.name,vertexShader:tt,fragmentShader:lt,defines:y.defines,customVertexShaderID:Ye,customFragmentShaderID:X,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:Se,batchingColor:Se&&k._colorsTexture!==null,instancing:De,instancingColor:De&&k.instanceColor!==null,instancingMorph:De&&k.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ji,alphaToCoverage:!!y.alphaToCoverage,map:Xe,matcap:Yt,envMap:D,envMapMode:D&&j.mapping,envMapCubeUVHeight:V,aoMap:Ct,lightMap:ke,bumpMap:Le,normalMap:ve,displacementMap:g&&It,emissiveMap:Me,normalMapObjectSpace:ve&&y.normalMapType===Qg,normalMapTangentSpace:ve&&y.normalMapType===dc,metalnessMap:Qe,roughnessMap:kt,anisotropy:Tt,anisotropyMap:Q,clearcoat:w,clearcoatMap:we,clearcoatNormalMap:se,clearcoatRoughnessMap:_e,dispersion:I,iridescence:H,iridescenceMap:xe,iridescenceThicknessMap:te,sheen:q,sheenColorMap:ge,sheenRoughnessMap:Re,specularMap:Be,specularColorMap:ce,specularIntensityMap:ze,transmission:J,transmissionMap:L,thicknessMap:ne,gradientMap:re,opaque:y.transparent===!1&&y.blending===Zi&&y.alphaToCoverage===!1,alphaMap:me,alphaTest:$,alphaHash:Y,combine:y.combine,mapUv:Xe&&m(y.map.channel),aoMapUv:Ct&&m(y.aoMap.channel),lightMapUv:ke&&m(y.lightMap.channel),bumpMapUv:Le&&m(y.bumpMap.channel),normalMapUv:ve&&m(y.normalMap.channel),displacementMapUv:It&&m(y.displacementMap.channel),emissiveMapUv:Me&&m(y.emissiveMap.channel),metalnessMapUv:Qe&&m(y.metalnessMap.channel),roughnessMapUv:kt&&m(y.roughnessMap.channel),anisotropyMapUv:Q&&m(y.anisotropyMap.channel),clearcoatMapUv:we&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:se&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:te&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:Re&&m(y.sheenRoughnessMap.channel),specularMapUv:Be&&m(y.specularMap.channel),specularColorMapUv:ce&&m(y.specularColorMap.channel),specularIntensityMapUv:ze&&m(y.specularIntensityMap.channel),transmissionMapUv:L&&m(y.transmissionMap.channel),thicknessMapUv:ne&&m(y.thicknessMap.channel),alphaMapUv:me&&m(y.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(ve||Tt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!K.attributes.uv&&(Xe||me),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:k.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ve,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:A.numPlanes,numClipIntersection:A.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Xe&&y.map.isVideoTexture===!0&&Ze.getTransfer(y.map.colorSpace)===nt,decodeVideoTextureEmissive:Me&&y.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(y.emissiveMap.colorSpace)===nt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Qt,flipSided:y.side===on,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ie&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&y.extensions.multiDraw===!0||Se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function d(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let T in y.defines)M.push(T),M.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(x(M,y),v(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function x(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function v(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),y.push(o.mask)}function C(y){let M=p[y.type],T;if(M){let P=ii[M];T=tu.clone(P.uniforms)}else T=y.uniforms;return T}function E(y,M){let T;for(let P=0,k=c.length;P<k;P++){let z=c[P];if(z.cacheKey===M){T=z,++T.usedTimes;break}}return T===void 0&&(T=new i0(n,M,y,r),c.push(T)),T}function b(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),y.destroy()}}function S(y){a.remove(y)}function F(){a.dispose()}return{getParameters:f,getProgramCacheKey:d,getUniforms:C,acquireProgram:E,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:F}}function A0(){let n=new WeakMap;function e(A){return n.has(A)}function t(A){let o=n.get(A);return o===void 0&&(o={},n.set(A,o)),o}function i(A){n.delete(A)}function s(A,o,a){n.get(A)[o]=a}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function o0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Su(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function bu(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function A(h,g,u,p,m,f){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:g,material:u,groupOrder:p,renderOrder:h.renderOrder,z:m,group:f},n[e]=d):(d.id=h.id,d.object=h,d.geometry=g,d.material=u,d.groupOrder=p,d.renderOrder=h.renderOrder,d.z=m,d.group=f),e++,d}function o(h,g,u,p,m,f){let d=A(h,g,u,p,m,f);u.transmission>0?i.push(d):u.transparent===!0?s.push(d):t.push(d)}function a(h,g,u,p,m,f){let d=A(h,g,u,p,m,f);u.transmission>0?i.unshift(d):u.transparent===!0?s.unshift(d):t.unshift(d)}function l(h,g){t.length>1&&t.sort(h||o0),i.length>1&&i.sort(g||Su),s.length>1&&s.sort(g||Su)}function c(){for(let h=e,g=n.length;h<g;h++){let u=n[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:a,finish:c,sort:l}}function a0(){let n=new WeakMap;function e(i,s){let r=n.get(i),A;return r===void 0?(A=new bu,n.set(i,[A])):s>=r.length?(A=new bu,r.push(A)):A=r[s],A}function t(){n=new WeakMap}return{get:e,dispose:t}}function l0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Ue};break;case"SpotLight":t={position:new R,direction:new R,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new R,halfWidth:new R,halfHeight:new R};break}return n[e.id]=t,t}}}function c0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var h0=0;function g0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function u0(n){let e=new l0,t=c0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new R);let s=new R,r=new $e,A=new $e;function o(l){let c=0,h=0,g=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let u=0,p=0,m=0,f=0,d=0,x=0,v=0,C=0,E=0,b=0,S=0;l.sort(g0);for(let y=0,M=l.length;y<M;y++){let T=l[y],P=T.color,k=T.intensity,z=T.distance,K=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)c+=P.r*k,h+=P.g*k,g+=P.b*k;else if(T.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(T.sh.coefficients[W],k);S++}else if(T.isDirectionalLight){let W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let j=T.shadow,V=t.get(T);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,i.directionalShadow[u]=V,i.directionalShadowMap[u]=K,i.directionalShadowMatrix[u]=T.shadow.matrix,x++}i.directional[u]=W,u++}else if(T.isSpotLight){let W=e.get(T);W.position.setFromMatrixPosition(T.matrixWorld),W.color.copy(P).multiplyScalar(k),W.distance=z,W.coneCos=Math.cos(T.angle),W.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),W.decay=T.decay,i.spot[m]=W;let j=T.shadow;if(T.map&&(i.spotLightMap[E]=T.map,E++,j.updateMatrices(T),T.castShadow&&b++),i.spotLightMatrix[m]=j.matrix,T.castShadow){let V=t.get(T);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,i.spotShadow[m]=V,i.spotShadowMap[m]=K,C++}m++}else if(T.isRectAreaLight){let W=e.get(T);W.color.copy(P).multiplyScalar(k),W.halfWidth.set(T.width*.5,0,0),W.halfHeight.set(0,T.height*.5,0),i.rectArea[f]=W,f++}else if(T.isPointLight){let W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),W.distance=T.distance,W.decay=T.decay,T.castShadow){let j=T.shadow,V=t.get(T);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,V.shadowCameraNear=j.camera.near,V.shadowCameraFar=j.camera.far,i.pointShadow[p]=V,i.pointShadowMap[p]=K,i.pointShadowMatrix[p]=T.shadow.matrix,v++}i.point[p]=W,p++}else if(T.isHemisphereLight){let W=e.get(T);W.skyColor.copy(T.color).multiplyScalar(k),W.groundColor.copy(T.groundColor).multiplyScalar(k),i.hemi[d]=W,d++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=g;let F=i.hash;(F.directionalLength!==u||F.pointLength!==p||F.spotLength!==m||F.rectAreaLength!==f||F.hemiLength!==d||F.numDirectionalShadows!==x||F.numPointShadows!==v||F.numSpotShadows!==C||F.numSpotMaps!==E||F.numLightProbes!==S)&&(i.directional.length=u,i.spot.length=m,i.rectArea.length=f,i.point.length=p,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=C,i.spotShadowMap.length=C,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=C+E-b,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=S,F.directionalLength=u,F.pointLength=p,F.spotLength=m,F.rectAreaLength=f,F.hemiLength=d,F.numDirectionalShadows=x,F.numPointShadows=v,F.numSpotShadows=C,F.numSpotMaps=E,F.numLightProbes=S,i.version=h0++)}function a(l,c){let h=0,g=0,u=0,p=0,m=0,f=c.matrixWorldInverse;for(let d=0,x=l.length;d<x;d++){let v=l[d];if(v.isDirectionalLight){let C=i.directional[h];C.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),h++}else if(v.isSpotLight){let C=i.spot[u];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),u++}else if(v.isRectAreaLight){let C=i.rectArea[p];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(f),A.identity(),r.copy(v.matrixWorld),r.premultiply(f),A.extractRotation(r),C.halfWidth.set(v.width*.5,0,0),C.halfHeight.set(0,v.height*.5,0),C.halfWidth.applyMatrix4(A),C.halfHeight.applyMatrix4(A),p++}else if(v.isPointLight){let C=i.point[g];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(f),g++}else if(v.isHemisphereLight){let C=i.hemi[m];C.direction.setFromMatrixPosition(v.matrixWorld),C.direction.transformDirection(f),m++}}}return{setup:o,setupView:a,state:i}}function Eu(n){let e=new u0(n),t=[],i=[];function s(c){l.camera=c,t.length=0,i.length=0}function r(c){t.push(c)}function A(c){i.push(c)}function o(){e.setup(t)}function a(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:a,pushLight:r,pushShadow:A}}function d0(n){let e=new WeakMap;function t(s,r=0){let A=e.get(s),o;return A===void 0?(o=new Eu(n),e.set(s,[o])):r>=A.length?(o=new Eu(n),A.push(o)):o=A[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var f0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p0=`uniform sampler2D shadow_pass;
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
}`;function m0(n,e,t){let i=new zs,s=new oe,r=new oe,A=new gt,o=new _o({depthPacking:Vg}),a=new xo,l={},c=t.maxTextureSize,h={[ui]:on,[on]:ui,[Qt]:Qt},g=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:f0,fragmentShader:p0}),u=g.clone();u.defines.HORIZONTAL_PASS=1;let p=new yt;p.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new wt(p,g),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oA;let d=this.type;this.render=function(b,S,F){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;let y=n.getRenderTarget(),M=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),P=n.state;P.setBlending(mi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let k=d!==ni&&this.type===ni,z=d===ni&&this.type!==ni;for(let K=0,W=b.length;K<W;K++){let j=b[K],V=j.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Ae=V.getFrameExtents();if(s.multiply(Ae),r.copy(V.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/Ae.x),s.x=r.x*Ae.x,V.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/Ae.y),s.y=r.y*Ae.y,V.mapSize.y=r.y)),V.map===null||k===!0||z===!0){let ye=this.type!==ni?{minFilter:en,magFilter:en}:{};V.map!==null&&V.map.dispose(),V.map=new Jn(s.x,s.y,ye),V.map.texture.name=j.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let de=V.getViewportCount();for(let ye=0;ye<de;ye++){let Ve=V.getViewport(ye);A.set(r.x*Ve.x,r.y*Ve.y,r.x*Ve.z,r.y*Ve.w),P.viewport(A),V.updateMatrices(j,ye),i=V.getFrustum(),C(S,F,V.camera,j,this.type)}V.isPointLightShadow!==!0&&this.type===ni&&x(V,F),V.needsUpdate=!1}d=this.type,f.needsUpdate=!1,n.setRenderTarget(y,M,T)};function x(b,S){let F=e.update(m);g.defines.VSM_SAMPLES!==b.blurSamples&&(g.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,g.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Jn(s.x,s.y)),g.uniforms.shadow_pass.value=b.map.texture,g.uniforms.resolution.value=b.mapSize,g.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(S,null,F,g,m,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(S,null,F,u,m,null)}function v(b,S,F,y){let M=null,T=F.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(T!==void 0)M=T;else if(M=F.isPointLight===!0?a:o,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let P=M.uuid,k=S.uuid,z=l[P];z===void 0&&(z={},l[P]=z);let K=z[k];K===void 0&&(K=M.clone(),z[k]=K,S.addEventListener("dispose",E)),M=K}if(M.visible=S.visible,M.wireframe=S.wireframe,y===ni?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:h[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,F.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=n.properties.get(M);P.light=F}return M}function C(b,S,F,y,M){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===ni)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,b.matrixWorld);let k=e.update(b),z=b.material;if(Array.isArray(z)){let K=k.groups;for(let W=0,j=K.length;W<j;W++){let V=K[W],Ae=z[V.materialIndex];if(Ae&&Ae.visible){let de=v(b,Ae,y,M);b.onBeforeShadow(n,b,S,F,k,de,V),n.renderBufferDirect(F,null,k,de,b,V),b.onAfterShadow(n,b,S,F,k,de,V)}}}else if(z.visible){let K=v(b,z,y,M);b.onBeforeShadow(n,b,S,F,k,K,null),n.renderBufferDirect(F,null,k,K,b,null),b.onAfterShadow(n,b,S,F,k,K,null)}}let P=b.children;for(let k=0,z=P.length;k<z;k++)C(P[k],S,F,y,M)}function E(b){b.target.removeEventListener("dispose",E);for(let F in l){let y=l[F],M=b.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var C0={[Po]:Uo,[No]:ko,[Ho]:Oo,[Ji]:Go,[Uo]:Po,[ko]:No,[Oo]:Ho,[Go]:Ji};function I0(n,e){function t(){let L=!1,ne=new gt,re=null,me=new gt(0,0,0,0);return{setMask:function($){re!==$&&!L&&(n.colorMask($,$,$,$),re=$)},setLocked:function($){L=$},setClear:function($,Y,Ie,Ge,ht){ht===!0&&($*=Ge,Y*=Ge,Ie*=Ge),ne.set($,Y,Ie,Ge),me.equals(ne)===!1&&(n.clearColor($,Y,Ie,Ge),me.copy(ne))},reset:function(){L=!1,re=null,me.set(-1,0,0,0)}}}function i(){let L=!1,ne=!1,re=null,me=null,$=null;return{setReversed:function(Y){if(ne!==Y){let Ie=e.get("EXT_clip_control");Y?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),ne=Y;let Ge=$;$=null,this.setClear(Ge)}},getReversed:function(){return ne},setTest:function(Y){Y?Z(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(Y){re!==Y&&!L&&(n.depthMask(Y),re=Y)},setFunc:function(Y){if(ne&&(Y=C0[Y]),me!==Y){switch(Y){case Po:n.depthFunc(n.NEVER);break;case Uo:n.depthFunc(n.ALWAYS);break;case No:n.depthFunc(n.LESS);break;case Ji:n.depthFunc(n.LEQUAL);break;case Ho:n.depthFunc(n.EQUAL);break;case Go:n.depthFunc(n.GEQUAL);break;case ko:n.depthFunc(n.GREATER);break;case Oo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=Y}},setLocked:function(Y){L=Y},setClear:function(Y){$!==Y&&(ne&&(Y=1-Y),n.clearDepth(Y),$=Y)},reset:function(){L=!1,re=null,me=null,$=null,ne=!1}}}function s(){let L=!1,ne=null,re=null,me=null,$=null,Y=null,Ie=null,Ge=null,ht=null;return{setTest:function(et){L||(et?Z(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(et){ne!==et&&!L&&(n.stencilMask(et),ne=et)},setFunc:function(et,ri,Yn){(re!==et||me!==ri||$!==Yn)&&(n.stencilFunc(et,ri,Yn),re=et,me=ri,$=Yn)},setOp:function(et,ri,Yn){(Y!==et||Ie!==ri||Ge!==Yn)&&(n.stencilOp(et,ri,Yn),Y=et,Ie=ri,Ge=Yn)},setLocked:function(et){L=et},setClear:function(et){ht!==et&&(n.clearStencil(et),ht=et)},reset:function(){L=!1,ne=null,re=null,me=null,$=null,Y=null,Ie=null,Ge=null,ht=null}}}let r=new t,A=new i,o=new s,a=new WeakMap,l=new WeakMap,c={},h={},g=new WeakMap,u=[],p=null,m=!1,f=null,d=null,x=null,v=null,C=null,E=null,b=null,S=new Ue(0,0,0),F=0,y=!1,M=null,T=null,P=null,k=null,z=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=j>=2);let Ae=null,de={},ye=n.getParameter(n.SCISSOR_BOX),Ve=n.getParameter(n.VIEWPORT),tt=new gt().fromArray(ye),lt=new gt().fromArray(Ve);function Ye(L,ne,re,me){let $=new Uint8Array(4),Y=n.createTexture();n.bindTexture(L,Y),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<re;Ie++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,$):n.texImage2D(ne+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,$);return Y}let X={};X[n.TEXTURE_2D]=Ye(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=Ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=Ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=Ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),A.setClear(1),o.setClear(0),Z(n.DEPTH_TEST),A.setFunc(Ji),Le(!1),ve(ec),Z(n.CULL_FACE),Ct(mi);function Z(L){c[L]!==!0&&(n.enable(L),c[L]=!0)}function pe(L){c[L]!==!1&&(n.disable(L),c[L]=!1)}function De(L,ne){return h[L]!==ne?(n.bindFramebuffer(L,ne),h[L]=ne,L===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ne),L===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function Se(L,ne){let re=u,me=!1;if(L){re=g.get(ne),re===void 0&&(re=[],g.set(ne,re));let $=L.textures;if(re.length!==$.length||re[0]!==n.COLOR_ATTACHMENT0){for(let Y=0,Ie=$.length;Y<Ie;Y++)re[Y]=n.COLOR_ATTACHMENT0+Y;re.length=$.length,me=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,me=!0);me&&n.drawBuffers(re)}function Xe(L){return p!==L?(n.useProgram(L),p=L,!0):!1}let Yt={[Si]:n.FUNC_ADD,[fg]:n.FUNC_SUBTRACT,[pg]:n.FUNC_REVERSE_SUBTRACT};Yt[mg]=n.MIN,Yt[Cg]=n.MAX;let D={[Ig]:n.ZERO,[yg]:n.ONE,[vg]:n.SRC_COLOR,[io]:n.SRC_ALPHA,[Sg]:n.SRC_ALPHA_SATURATE,[Bg]:n.DST_COLOR,[_g]:n.DST_ALPHA,[Mg]:n.ONE_MINUS_SRC_COLOR,[so]:n.ONE_MINUS_SRC_ALPHA,[wg]:n.ONE_MINUS_DST_COLOR,[xg]:n.ONE_MINUS_DST_ALPHA,[bg]:n.CONSTANT_COLOR,[Eg]:n.ONE_MINUS_CONSTANT_COLOR,[Dg]:n.CONSTANT_ALPHA,[Tg]:n.ONE_MINUS_CONSTANT_ALPHA};function Ct(L,ne,re,me,$,Y,Ie,Ge,ht,et){if(L===mi){m===!0&&(pe(n.BLEND),m=!1);return}if(m===!1&&(Z(n.BLEND),m=!0),L!==dg){if(L!==f||et!==y){if((d!==Si||C!==Si)&&(n.blendEquation(n.FUNC_ADD),d=Si,C=Si),et)switch(L){case Zi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case tc:n.blendFunc(n.ONE,n.ONE);break;case nc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ic:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Zi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case tc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case nc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ic:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}x=null,v=null,E=null,b=null,S.set(0,0,0),F=0,f=L,y=et}return}$=$||ne,Y=Y||re,Ie=Ie||me,(ne!==d||$!==C)&&(n.blendEquationSeparate(Yt[ne],Yt[$]),d=ne,C=$),(re!==x||me!==v||Y!==E||Ie!==b)&&(n.blendFuncSeparate(D[re],D[me],D[Y],D[Ie]),x=re,v=me,E=Y,b=Ie),(Ge.equals(S)===!1||ht!==F)&&(n.blendColor(Ge.r,Ge.g,Ge.b,ht),S.copy(Ge),F=ht),f=L,y=!1}function ke(L,ne){L.side===Qt?pe(n.CULL_FACE):Z(n.CULL_FACE);let re=L.side===on;ne&&(re=!re),Le(re),L.blending===Zi&&L.transparent===!1?Ct(mi):Ct(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),A.setFunc(L.depthFunc),A.setTest(L.depthTest),A.setMask(L.depthWrite),r.setMask(L.colorWrite);let me=L.stencilWrite;o.setTest(me),me&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Me(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le(L){M!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),M=L)}function ve(L){L!==hg?(Z(n.CULL_FACE),L!==T&&(L===ec?n.cullFace(n.BACK):L===gg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),T=L}function It(L){L!==P&&(W&&n.lineWidth(L),P=L)}function Me(L,ne,re){L?(Z(n.POLYGON_OFFSET_FILL),(k!==ne||z!==re)&&(n.polygonOffset(ne,re),k=ne,z=re)):pe(n.POLYGON_OFFSET_FILL)}function Qe(L){L?Z(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)}function kt(L){L===void 0&&(L=n.TEXTURE0+K-1),Ae!==L&&(n.activeTexture(L),Ae=L)}function Tt(L,ne,re){re===void 0&&(Ae===null?re=n.TEXTURE0+K-1:re=Ae);let me=de[re];me===void 0&&(me={type:void 0,texture:void 0},de[re]=me),(me.type!==L||me.texture!==ne)&&(Ae!==re&&(n.activeTexture(re),Ae=re),n.bindTexture(L,ne||X[L]),me.type=L,me.texture=ne)}function w(){let L=de[Ae];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{n.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{n.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{n.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{n.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _e(){try{n.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xe(){try{n.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{n.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ge(L){tt.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),tt.copy(L))}function Re(L){lt.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),lt.copy(L))}function Be(L,ne){let re=l.get(ne);re===void 0&&(re=new WeakMap,l.set(ne,re));let me=re.get(L);me===void 0&&(me=n.getUniformBlockIndex(ne,L.name),re.set(L,me))}function ce(L,ne){let me=l.get(ne).get(L);a.get(ne)!==me&&(n.uniformBlockBinding(ne,me,L.__bindingPointIndex),a.set(ne,me))}function ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),A.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},Ae=null,de={},h={},g=new WeakMap,u=[],p=null,m=!1,f=null,d=null,x=null,v=null,C=null,E=null,b=null,S=new Ue(0,0,0),F=0,y=!1,M=null,T=null,P=null,k=null,z=null,tt.set(0,0,n.canvas.width,n.canvas.height),lt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),A.reset(),o.reset()}return{buffers:{color:r,depth:A,stencil:o},enable:Z,disable:pe,bindFramebuffer:De,drawBuffers:Se,useProgram:Xe,setBlending:Ct,setMaterial:ke,setFlipSided:Le,setCullFace:ve,setLineWidth:It,setPolygonOffset:Me,setScissorTest:Qe,activeTexture:kt,bindTexture:Tt,unbindTexture:w,compressedTexImage2D:I,compressedTexImage3D:H,texImage2D:xe,texImage3D:te,updateUBOMapping:Be,uniformBlockBinding:ce,texStorage2D:se,texStorage3D:_e,texSubImage2D:q,texSubImage3D:J,compressedTexSubImage2D:Q,compressedTexSubImage3D:we,scissor:ge,viewport:Re,reset:ze}}function y0(n,e,t,i,s,r,A){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new oe,c=new WeakMap,h,g=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,I){return u?new OffscreenCanvas(w,I):Ns("canvas")}function m(w,I,H){let q=1,J=Tt(w);if((J.width>H||J.height>H)&&(q=H/Math.max(J.width,J.height)),q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Q=Math.floor(q*J.width),we=Math.floor(q*J.height);h===void 0&&(h=p(Q,we));let se=I?p(Q,we):h;return se.width=Q,se.height=we,se.getContext("2d").drawImage(w,0,0,Q,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Q+"x"+we+")."),se}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),w;return w}function f(w){return w.generateMipmaps}function d(w){n.generateMipmap(w)}function x(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(w,I,H,q,J=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Q=I;if(I===n.RED&&(H===n.FLOAT&&(Q=n.R32F),H===n.HALF_FLOAT&&(Q=n.R16F),H===n.UNSIGNED_BYTE&&(Q=n.R8)),I===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.R8UI),H===n.UNSIGNED_SHORT&&(Q=n.R16UI),H===n.UNSIGNED_INT&&(Q=n.R32UI),H===n.BYTE&&(Q=n.R8I),H===n.SHORT&&(Q=n.R16I),H===n.INT&&(Q=n.R32I)),I===n.RG&&(H===n.FLOAT&&(Q=n.RG32F),H===n.HALF_FLOAT&&(Q=n.RG16F),H===n.UNSIGNED_BYTE&&(Q=n.RG8)),I===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RG8UI),H===n.UNSIGNED_SHORT&&(Q=n.RG16UI),H===n.UNSIGNED_INT&&(Q=n.RG32UI),H===n.BYTE&&(Q=n.RG8I),H===n.SHORT&&(Q=n.RG16I),H===n.INT&&(Q=n.RG32I)),I===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),H===n.UNSIGNED_INT&&(Q=n.RGB32UI),H===n.BYTE&&(Q=n.RGB8I),H===n.SHORT&&(Q=n.RGB16I),H===n.INT&&(Q=n.RGB32I)),I===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),H===n.UNSIGNED_INT&&(Q=n.RGBA32UI),H===n.BYTE&&(Q=n.RGBA8I),H===n.SHORT&&(Q=n.RGBA16I),H===n.INT&&(Q=n.RGBA32I)),I===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),I===n.RGBA){let we=J?Er:Ze.getTransfer(q);H===n.FLOAT&&(Q=n.RGBA32F),H===n.HALF_FLOAT&&(Q=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Q=we===nt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function C(w,I){let H;return w?I===null||I===Li||I===Js?H=n.DEPTH24_STENCIL8:I===zn?H=n.DEPTH32F_STENCIL8:I===Ys&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Li||I===Js?H=n.DEPTH_COMPONENT24:I===zn?H=n.DEPTH_COMPONENT32F:I===Ys&&(H=n.DEPTH_COMPONENT16),H}function E(w,I){return f(w)===!0||w.isFramebufferTexture&&w.minFilter!==en&&w.minFilter!==rn?Math.log2(Math.max(I.width,I.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?I.mipmaps.length:1}function b(w){let I=w.target;I.removeEventListener("dispose",b),F(I),I.isVideoTexture&&c.delete(I)}function S(w){let I=w.target;I.removeEventListener("dispose",S),M(I)}function F(w){let I=i.get(w);if(I.__webglInit===void 0)return;let H=w.source,q=g.get(H);if(q){let J=q[I.__cacheKey];J.usedTimes--,J.usedTimes===0&&y(w),Object.keys(q).length===0&&g.delete(H)}i.remove(w)}function y(w){let I=i.get(w);n.deleteTexture(I.__webglTexture);let H=w.source,q=g.get(H);delete q[I.__cacheKey],A.memory.textures--}function M(w){let I=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(I.__webglFramebuffer[q]))for(let J=0;J<I.__webglFramebuffer[q].length;J++)n.deleteFramebuffer(I.__webglFramebuffer[q][J]);else n.deleteFramebuffer(I.__webglFramebuffer[q]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[q])}else{if(Array.isArray(I.__webglFramebuffer))for(let q=0;q<I.__webglFramebuffer.length;q++)n.deleteFramebuffer(I.__webglFramebuffer[q]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let q=0;q<I.__webglColorRenderbuffer.length;q++)I.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[q]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let H=w.textures;for(let q=0,J=H.length;q<J;q++){let Q=i.get(H[q]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),A.memory.textures--),i.remove(H[q])}i.remove(w)}let T=0;function P(){T=0}function k(){let w=T;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),T+=1,w}function z(w){let I=[];return I.push(w.wrapS),I.push(w.wrapT),I.push(w.wrapR||0),I.push(w.magFilter),I.push(w.minFilter),I.push(w.anisotropy),I.push(w.internalFormat),I.push(w.format),I.push(w.type),I.push(w.generateMipmaps),I.push(w.premultiplyAlpha),I.push(w.flipY),I.push(w.unpackAlignment),I.push(w.colorSpace),I.join()}function K(w,I){let H=i.get(w);if(w.isVideoTexture&&Qe(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&H.__version!==w.version){let q=w.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(H,w,I);return}}else w.isExternalTexture&&(H.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+I)}function W(w,I){let H=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){X(H,w,I);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+I)}function j(w,I){let H=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){X(H,w,I);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+I)}function V(w,I){let H=i.get(w);if(w.version>0&&H.__version!==w.version){Z(H,w,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+I)}let Ae={[ro]:n.REPEAT,[wi]:n.CLAMP_TO_EDGE,[Ao]:n.MIRRORED_REPEAT},de={[en]:n.NEAREST,[Og]:n.NEAREST_MIPMAP_NEAREST,[lA]:n.NEAREST_MIPMAP_LINEAR,[rn]:n.LINEAR,[Qo]:n.LINEAR_MIPMAP_NEAREST,[bn]:n.LINEAR_MIPMAP_LINEAR},ye={[Wg]:n.NEVER,[Jg]:n.ALWAYS,[Kg]:n.LESS,[fc]:n.LEQUAL,[qg]:n.EQUAL,[Zg]:n.GEQUAL,[Xg]:n.GREATER,[Yg]:n.NOTEQUAL};function Ve(w,I){if(I.type===zn&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===rn||I.magFilter===Qo||I.magFilter===lA||I.magFilter===bn||I.minFilter===rn||I.minFilter===Qo||I.minFilter===lA||I.minFilter===bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,Ae[I.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Ae[I.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Ae[I.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,de[I.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,de[I.minFilter]),I.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,ye[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===en||I.minFilter!==lA&&I.minFilter!==bn||I.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function tt(w,I){let H=!1;w.__webglInit===void 0&&(w.__webglInit=!0,I.addEventListener("dispose",b));let q=I.source,J=g.get(q);J===void 0&&(J={},g.set(q,J));let Q=z(I);if(Q!==w.__cacheKey){J[Q]===void 0&&(J[Q]={texture:n.createTexture(),usedTimes:0},A.memory.textures++,H=!0),J[Q].usedTimes++;let we=J[w.__cacheKey];we!==void 0&&(J[w.__cacheKey].usedTimes--,we.usedTimes===0&&y(I)),w.__cacheKey=Q,w.__webglTexture=J[Q].texture}return H}function lt(w,I,H){return Math.floor(Math.floor(w/H)/I)}function Ye(w,I,H,q){let Q=w.updateRanges;if(Q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,H,q,I.data);else{Q.sort((te,ge)=>te.start-ge.start);let we=0;for(let te=1;te<Q.length;te++){let ge=Q[we],Re=Q[te],Be=ge.start+ge.count,ce=lt(Re.start,I.width,4),ze=lt(ge.start,I.width,4);Re.start<=Be+1&&ce===ze&&lt(Re.start+Re.count-1,I.width,4)===ce?ge.count=Math.max(ge.count,Re.start+Re.count-ge.start):(++we,Q[we]=Re)}Q.length=we+1;let se=n.getParameter(n.UNPACK_ROW_LENGTH),_e=n.getParameter(n.UNPACK_SKIP_PIXELS),xe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let te=0,ge=Q.length;te<ge;te++){let Re=Q[te],Be=Math.floor(Re.start/4),ce=Math.ceil(Re.count/4),ze=Be%I.width,L=Math.floor(Be/I.width),ne=ce,re=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ze),n.pixelStorei(n.UNPACK_SKIP_ROWS,L),t.texSubImage2D(n.TEXTURE_2D,0,ze,L,ne,re,H,q,I.data)}w.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,se),n.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),n.pixelStorei(n.UNPACK_SKIP_ROWS,xe)}}function X(w,I,H){let q=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(q=n.TEXTURE_3D);let J=tt(w,I),Q=I.source;t.bindTexture(q,w.__webglTexture,n.TEXTURE0+H);let we=i.get(Q);if(Q.version!==we.__version||J===!0){t.activeTexture(n.TEXTURE0+H);let se=Ze.getPrimaries(Ze.workingColorSpace),_e=I.colorSpace===Ii?null:Ze.getPrimaries(I.colorSpace),xe=I.colorSpace===Ii||se===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let te=m(I.image,!1,s.maxTextureSize);te=kt(I,te);let ge=r.convert(I.format,I.colorSpace),Re=r.convert(I.type),Be=v(I.internalFormat,ge,Re,I.colorSpace,I.isVideoTexture);Ve(q,I);let ce,ze=I.mipmaps,L=I.isVideoTexture!==!0,ne=we.__version===void 0||J===!0,re=Q.dataReady,me=E(I,te);if(I.isDepthTexture)Be=C(I.format===js,I.type),ne&&(L?t.texStorage2D(n.TEXTURE_2D,1,Be,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,Be,te.width,te.height,0,ge,Re,null));else if(I.isDataTexture)if(ze.length>0){L&&ne&&t.texStorage2D(n.TEXTURE_2D,me,Be,ze[0].width,ze[0].height);for(let $=0,Y=ze.length;$<Y;$++)ce=ze[$],L?re&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,ce.width,ce.height,ge,Re,ce.data):t.texImage2D(n.TEXTURE_2D,$,Be,ce.width,ce.height,0,ge,Re,ce.data);I.generateMipmaps=!1}else L?(ne&&t.texStorage2D(n.TEXTURE_2D,me,Be,te.width,te.height),re&&Ye(I,te,ge,Re)):t.texImage2D(n.TEXTURE_2D,0,Be,te.width,te.height,0,ge,Re,te.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){L&&ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Be,ze[0].width,ze[0].height,te.depth);for(let $=0,Y=ze.length;$<Y;$++)if(ce=ze[$],I.format!==Wt)if(ge!==null)if(L){if(re)if(I.layerUpdates.size>0){let Ie=_c(ce.width,ce.height,I.format,I.type);for(let Ge of I.layerUpdates){let ht=ce.data.subarray(Ge*Ie/ce.data.BYTES_PER_ELEMENT,(Ge+1)*Ie/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,Ge,ce.width,ce.height,1,ge,ht)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,ce.width,ce.height,te.depth,ge,ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,Be,ce.width,ce.height,te.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,ce.width,ce.height,te.depth,ge,Re,ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,$,Be,ce.width,ce.height,te.depth,0,ge,Re,ce.data)}else{L&&ne&&t.texStorage2D(n.TEXTURE_2D,me,Be,ze[0].width,ze[0].height);for(let $=0,Y=ze.length;$<Y;$++)ce=ze[$],I.format!==Wt?ge!==null?L?re&&t.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,ce.width,ce.height,ge,ce.data):t.compressedTexImage2D(n.TEXTURE_2D,$,Be,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?re&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,ce.width,ce.height,ge,Re,ce.data):t.texImage2D(n.TEXTURE_2D,$,Be,ce.width,ce.height,0,ge,Re,ce.data)}else if(I.isDataArrayTexture)if(L){if(ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Be,te.width,te.height,te.depth),re)if(I.layerUpdates.size>0){let $=_c(te.width,te.height,I.format,I.type);for(let Y of I.layerUpdates){let Ie=te.data.subarray(Y*$/te.data.BYTES_PER_ELEMENT,(Y+1)*$/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Y,te.width,te.height,1,ge,Re,Ie)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ge,Re,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Be,te.width,te.height,te.depth,0,ge,Re,te.data);else if(I.isData3DTexture)L?(ne&&t.texStorage3D(n.TEXTURE_3D,me,Be,te.width,te.height,te.depth),re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ge,Re,te.data)):t.texImage3D(n.TEXTURE_3D,0,Be,te.width,te.height,te.depth,0,ge,Re,te.data);else if(I.isFramebufferTexture){if(ne)if(L)t.texStorage2D(n.TEXTURE_2D,me,Be,te.width,te.height);else{let $=te.width,Y=te.height;for(let Ie=0;Ie<me;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,Be,$,Y,0,ge,Re,null),$>>=1,Y>>=1}}else if(ze.length>0){if(L&&ne){let $=Tt(ze[0]);t.texStorage2D(n.TEXTURE_2D,me,Be,$.width,$.height)}for(let $=0,Y=ze.length;$<Y;$++)ce=ze[$],L?re&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,ge,Re,ce):t.texImage2D(n.TEXTURE_2D,$,Be,ge,Re,ce);I.generateMipmaps=!1}else if(L){if(ne){let $=Tt(te);t.texStorage2D(n.TEXTURE_2D,me,Be,$.width,$.height)}re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Re,te)}else t.texImage2D(n.TEXTURE_2D,0,Be,ge,Re,te);f(I)&&d(q),we.__version=Q.version,I.onUpdate&&I.onUpdate(I)}w.__version=I.version}function Z(w,I,H){if(I.image.length!==6)return;let q=tt(w,I),J=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+H);let Q=i.get(J);if(J.version!==Q.__version||q===!0){t.activeTexture(n.TEXTURE0+H);let we=Ze.getPrimaries(Ze.workingColorSpace),se=I.colorSpace===Ii?null:Ze.getPrimaries(I.colorSpace),_e=I.colorSpace===Ii||we===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let xe=I.isCompressedTexture||I.image[0].isCompressedTexture,te=I.image[0]&&I.image[0].isDataTexture,ge=[];for(let Y=0;Y<6;Y++)!xe&&!te?ge[Y]=m(I.image[Y],!0,s.maxCubemapSize):ge[Y]=te?I.image[Y].image:I.image[Y],ge[Y]=kt(I,ge[Y]);let Re=ge[0],Be=r.convert(I.format,I.colorSpace),ce=r.convert(I.type),ze=v(I.internalFormat,Be,ce,I.colorSpace),L=I.isVideoTexture!==!0,ne=Q.__version===void 0||q===!0,re=J.dataReady,me=E(I,Re);Ve(n.TEXTURE_CUBE_MAP,I);let $;if(xe){L&&ne&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,ze,Re.width,Re.height);for(let Y=0;Y<6;Y++){$=ge[Y].mipmaps;for(let Ie=0;Ie<$.length;Ie++){let Ge=$[Ie];I.format!==Wt?Be!==null?L?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ie,0,0,Ge.width,Ge.height,Be,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ie,ze,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ie,0,0,Ge.width,Ge.height,Be,ce,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ie,ze,Ge.width,Ge.height,0,Be,ce,Ge.data)}}}else{if($=I.mipmaps,L&&ne){$.length>0&&me++;let Y=Tt(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,ze,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(te){L?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ge[Y].width,ge[Y].height,Be,ce,ge[Y].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,ze,ge[Y].width,ge[Y].height,0,Be,ce,ge[Y].data);for(let Ie=0;Ie<$.length;Ie++){let ht=$[Ie].image[Y].image;L?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ie+1,0,0,ht.width,ht.height,Be,ce,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ie+1,ze,ht.width,ht.height,0,Be,ce,ht.data)}}else{L?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Be,ce,ge[Y]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,ze,Be,ce,ge[Y]);for(let Ie=0;Ie<$.length;Ie++){let Ge=$[Ie];L?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ie+1,0,0,Be,ce,Ge.image[Y]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ie+1,ze,Be,ce,Ge.image[Y])}}}f(I)&&d(n.TEXTURE_CUBE_MAP),Q.__version=J.version,I.onUpdate&&I.onUpdate(I)}w.__version=I.version}function pe(w,I,H,q,J,Q){let we=r.convert(H.format,H.colorSpace),se=r.convert(H.type),_e=v(H.internalFormat,we,se,H.colorSpace),xe=i.get(I),te=i.get(H);if(te.__renderTarget=I,!xe.__hasExternalTextures){let ge=Math.max(1,I.width>>Q),Re=Math.max(1,I.height>>Q);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,Q,_e,ge,Re,I.depth,0,we,se,null):t.texImage2D(J,Q,_e,ge,Re,0,we,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),Me(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,J,te.__webglTexture,0,It(I)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,J,te.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function De(w,I,H){if(n.bindRenderbuffer(n.RENDERBUFFER,w),I.depthBuffer){let q=I.depthTexture,J=q&&q.isDepthTexture?q.type:null,Q=C(I.stencilBuffer,J),we=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=It(I);Me(I)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,Q,I.width,I.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,Q,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Q,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,w)}else{let q=I.textures;for(let J=0;J<q.length;J++){let Q=q[J],we=r.convert(Q.format,Q.colorSpace),se=r.convert(Q.type),_e=v(Q.internalFormat,we,se,Q.colorSpace),xe=It(I);H&&Me(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,_e,I.width,I.height):Me(I)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe,_e,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,_e,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Se(w,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(I.depthTexture);q.__renderTarget=I,(!q.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),K(I.depthTexture,0);let J=q.__webglTexture,Q=It(I);if(I.depthTexture.format===Ps)Me(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(I.depthTexture.format===js)Me(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Xe(w){let I=i.get(w),H=w.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==w.depthTexture){let q=w.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),q){let J=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,q.removeEventListener("dispose",J)};q.addEventListener("dispose",J),I.__depthDisposeCallback=J}I.__boundDepthTexture=q}if(w.depthTexture&&!I.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let q=w.texture.mipmaps;q&&q.length>0?Se(I.__webglFramebuffer[0],w):Se(I.__webglFramebuffer,w)}else if(H){I.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[q]),I.__webglDepthbuffer[q]===void 0)I.__webglDepthbuffer[q]=n.createRenderbuffer(),De(I.__webglDepthbuffer[q],w,!1);else{let J=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=I.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,Q)}}else{let q=w.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),De(I.__webglDepthbuffer,w,!1);else{let J=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,Q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(w,I,H){let q=i.get(w);I!==void 0&&pe(q.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Xe(w)}function D(w){let I=w.texture,H=i.get(w),q=i.get(I);w.addEventListener("dispose",S);let J=w.textures,Q=w.isWebGLCubeRenderTarget===!0,we=J.length>1;if(we||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=I.version,A.memory.textures++),Q){H.__webglFramebuffer=[];for(let se=0;se<6;se++)if(I.mipmaps&&I.mipmaps.length>0){H.__webglFramebuffer[se]=[];for(let _e=0;_e<I.mipmaps.length;_e++)H.__webglFramebuffer[se][_e]=n.createFramebuffer()}else H.__webglFramebuffer[se]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){H.__webglFramebuffer=[];for(let se=0;se<I.mipmaps.length;se++)H.__webglFramebuffer[se]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(we)for(let se=0,_e=J.length;se<_e;se++){let xe=i.get(J[se]);xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture(),A.memory.textures++)}if(w.samples>0&&Me(w)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let se=0;se<J.length;se++){let _e=J[se];H.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[se]);let xe=r.convert(_e.format,_e.colorSpace),te=r.convert(_e.type),ge=v(_e.internalFormat,xe,te,_e.colorSpace,w.isXRRenderTarget===!0),Re=It(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,ge,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,H.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),De(H.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Ve(n.TEXTURE_CUBE_MAP,I);for(let se=0;se<6;se++)if(I.mipmaps&&I.mipmaps.length>0)for(let _e=0;_e<I.mipmaps.length;_e++)pe(H.__webglFramebuffer[se][_e],w,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e);else pe(H.__webglFramebuffer[se],w,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);f(I)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let se=0,_e=J.length;se<_e;se++){let xe=J[se],te=i.get(xe),ge=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ge=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,te.__webglTexture),Ve(ge,xe),pe(H.__webglFramebuffer,w,xe,n.COLOR_ATTACHMENT0+se,ge,0),f(xe)&&d(ge)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(se=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,q.__webglTexture),Ve(se,I),I.mipmaps&&I.mipmaps.length>0)for(let _e=0;_e<I.mipmaps.length;_e++)pe(H.__webglFramebuffer[_e],w,I,n.COLOR_ATTACHMENT0,se,_e);else pe(H.__webglFramebuffer,w,I,n.COLOR_ATTACHMENT0,se,0);f(I)&&d(se),t.unbindTexture()}w.depthBuffer&&Xe(w)}function Ct(w){let I=w.textures;for(let H=0,q=I.length;H<q;H++){let J=I[H];if(f(J)){let Q=x(w),we=i.get(J).__webglTexture;t.bindTexture(Q,we),d(Q),t.unbindTexture()}}}let ke=[],Le=[];function ve(w){if(w.samples>0){if(Me(w)===!1){let I=w.textures,H=w.width,q=w.height,J=n.COLOR_BUFFER_BIT,Q=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(w),se=I.length>1;if(se)for(let xe=0;xe<I.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let _e=w.texture.mipmaps;_e&&_e.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let xe=0;xe<I.length;xe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[xe]);let te=i.get(I[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,H,q,0,0,H,q,J,n.NEAREST),a===!0&&(ke.length=0,Le.length=0,ke.push(n.COLOR_ATTACHMENT0+xe),w.depthBuffer&&w.resolveDepthBuffer===!1&&(ke.push(Q),Le.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Le)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let xe=0;xe<I.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,we.__webglColorRenderbuffer[xe]);let te=i.get(I[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&a){let I=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function It(w){return Math.min(s.maxSamples,w.samples)}function Me(w){let I=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Qe(w){let I=A.render.frame;c.get(w)!==I&&(c.set(w,I),w.update())}function kt(w,I){let H=w.colorSpace,q=w.format,J=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||H!==ji&&H!==Ii&&(Ze.getTransfer(H)===nt?(q!==Wt||J!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),I}function Tt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=P,this.setTexture2D=K,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=V,this.rebindTextures=Yt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Me}function v0(n,e){function t(i,s=Ii){let r,A=Ze.getTransfer(s);if(i===On)return n.UNSIGNED_BYTE;if(i===Ko)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===oc)return n.BYTE;if(i===ac)return n.SHORT;if(i===Ys)return n.UNSIGNED_SHORT;if(i===Wo)return n.INT;if(i===Li)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===Zs)return n.HALF_FLOAT;if(i===hc)return n.ALPHA;if(i===gc)return n.RGB;if(i===Wt)return n.RGBA;if(i===Ps)return n.DEPTH_COMPONENT;if(i===js)return n.DEPTH_STENCIL;if(i===Xo)return n.RED;if(i===Yo)return n.RED_INTEGER;if(i===uc)return n.RG;if(i===Zo)return n.RG_INTEGER;if(i===Jo)return n.RGBA_INTEGER;if(i===cA||i===hA||i===gA||i===uA)if(A===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===cA)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hA)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===gA)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===uA)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===cA)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hA)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===gA)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===uA)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jo||i===$o||i===ea||i===ta)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ea)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===na||i===ia||i===sa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===na||i===ia)return A===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sa)return A===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ra||i===Aa||i===oa||i===aa||i===la||i===ca||i===ha||i===ga||i===ua||i===da||i===fa||i===pa||i===ma||i===Ca)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ra)return A===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Aa)return A===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oa)return A===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===aa)return A===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===la)return A===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ca)return A===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ha)return A===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ga)return A===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ua)return A===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===da)return A===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fa)return A===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pa)return A===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ma)return A===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ca)return A===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ia||i===ya||i===va)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ia)return A===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ya)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ma||i===_a||i===xa||i===Ba)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ma)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var M0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_0=`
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

}`,Uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Gn({vertexShader:M0,fragmentShader:_0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new ns(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nc=class extends Zn{constructor(e,t){super();let i=this,s=null,r=1,A=null,o="local-floor",a=1,l=null,c=null,h=null,g=null,u=null,p=null,m=typeof XRWebGLBinding<"u",f=new Uc,d={},x=t.getContextAttributes(),v=null,C=null,E=[],b=[],S=new oe,F=null,y=new jt;y.viewport=new gt;let M=new jt;M.viewport=new gt;let T=[y,M],P=new Lo,k=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=E[X];return Z===void 0&&(Z=new Os,E[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=E[X];return Z===void 0&&(Z=new Os,E[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=E[X];return Z===void 0&&(Z=new Os,E[X]=Z),Z.getHandSpace()};function K(X){let Z=b.indexOf(X.inputSource);if(Z===-1)return;let pe=E[Z];pe!==void 0&&(pe.update(X.inputSource,X.frame,l||A),pe.dispatchEvent({type:X.type,data:X.inputSource}))}function W(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",j);for(let X=0;X<E.length;X++){let Z=b[X];Z!==null&&(b[X]=null,E[X].disconnect(Z))}k=null,z=null,f.reset();for(let X in d)delete d[X];e.setRenderTarget(v),u=null,g=null,h=null,s=null,C=null,Ye.stop(),i.isPresenting=!1,e.setPixelRatio(F),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||A},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return g!==null?g:u},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",W),s.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(S),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,De=null,Se=null;x.depth&&(Se=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=x.stencil?js:Ps,De=x.stencil?Js:Li);let Xe={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};h=this.getBinding(),g=h.createProjectionLayer(Xe),s.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),C=new Jn(g.textureWidth,g.textureHeight,{format:Wt,type:On,depthTexture:new Gr(g.textureWidth,g.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{let pe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),C=new Jn(u.framebufferWidth,u.framebufferHeight,{format:Wt,type:On,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(a),l=null,A=await s.requestReferenceSpace(o),Ye.setContext(s),Ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function j(X){for(let Z=0;Z<X.removed.length;Z++){let pe=X.removed[Z],De=b.indexOf(pe);De>=0&&(b[De]=null,E[De].disconnect(pe))}for(let Z=0;Z<X.added.length;Z++){let pe=X.added[Z],De=b.indexOf(pe);if(De===-1){for(let Xe=0;Xe<E.length;Xe++)if(Xe>=b.length){b.push(pe),De=Xe;break}else if(b[Xe]===null){b[Xe]=pe,De=Xe;break}if(De===-1)break}let Se=E[De];Se&&Se.connect(pe)}}let V=new R,Ae=new R;function de(X,Z,pe){V.setFromMatrixPosition(Z.matrixWorld),Ae.setFromMatrixPosition(pe.matrixWorld);let De=V.distanceTo(Ae),Se=Z.projectionMatrix.elements,Xe=pe.projectionMatrix.elements,Yt=Se[14]/(Se[10]-1),D=Se[14]/(Se[10]+1),Ct=(Se[9]+1)/Se[5],ke=(Se[9]-1)/Se[5],Le=(Se[8]-1)/Se[0],ve=(Xe[8]+1)/Xe[0],It=Yt*Le,Me=Yt*ve,Qe=De/(-Le+ve),kt=Qe*-Le;if(Z.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(kt),X.translateZ(Qe),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Se[10]===-1)X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Tt=Yt+Qe,w=D+Qe,I=It-kt,H=Me+(De-kt),q=Ct*D/w*Tt,J=ke*D/w*Tt;X.projectionMatrix.makePerspective(I,H,q,J,Tt,w),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ye(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Z=X.near,pe=X.far;f.texture!==null&&(f.depthNear>0&&(Z=f.depthNear),f.depthFar>0&&(pe=f.depthFar)),P.near=M.near=y.near=Z,P.far=M.far=y.far=pe,(k!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),k=P.near,z=P.far),P.layers.mask=X.layers.mask|6,y.layers.mask=P.layers.mask&3,M.layers.mask=P.layers.mask&5;let De=X.parent,Se=P.cameras;ye(P,De);for(let Xe=0;Xe<Se.length;Xe++)ye(Se[Xe],De);Se.length===2?de(P,y,M):P.projectionMatrix.copy(y.projectionMatrix),Ve(X,P,De)};function Ve(X,Z,pe){pe===null?X.matrix.copy(Z.matrixWorld):(X.matrix.copy(pe.matrixWorld),X.matrix.invert(),X.matrix.multiply(Z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Us*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(g===null&&u===null))return a},this.setFoveation=function(X){a=X,g!==null&&(g.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(P)},this.getCameraTexture=function(X){return d[X]};let tt=null;function lt(X,Z){if(c=Z.getViewerPose(l||A),p=Z,c!==null){let pe=c.views;u!==null&&(e.setRenderTargetFramebuffer(C,u.framebuffer),e.setRenderTarget(C));let De=!1;pe.length!==P.cameras.length&&(P.cameras.length=0,De=!0);for(let D=0;D<pe.length;D++){let Ct=pe[D],ke=null;if(u!==null)ke=u.getViewport(Ct);else{let ve=h.getViewSubImage(g,Ct);ke=ve.viewport,D===0&&(e.setRenderTargetTextures(C,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(C))}let Le=T[D];Le===void 0&&(Le=new jt,Le.layers.enable(D),Le.viewport=new gt,T[D]=Le),Le.matrix.fromArray(Ct.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Ct.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(ke.x,ke.y,ke.width,ke.height),D===0&&(P.matrix.copy(Le.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),De===!0&&P.cameras.push(Le)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){h=i.getBinding();let D=h.getDepthInformation(pe[0]);D&&D.isValid&&D.texture&&f.init(D,s.renderState)}if(Se&&Se.includes("camera-access")&&m){e.state.unbindTexture(),h=i.getBinding();for(let D=0;D<pe.length;D++){let Ct=pe[D].camera;if(Ct){let ke=d[Ct];ke||(ke=new kr,d[Ct]=ke);let Le=h.getCameraImage(Ct);ke.sourceTexture=Le}}}}for(let pe=0;pe<E.length;pe++){let De=b[pe],Se=E[pe];De!==null&&Se!==void 0&&Se.update(De,Z,l||A)}tt&&tt(X,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),p=null}let Ye=new Du;Ye.setAnimationLoop(lt),this.setAnimationLoop=function(X){tt=X},this.dispose=function(){}}},ls=new Hn,x0=new $e;function B0(n,e){function t(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function i(f,d){d.color.getRGB(f.fogColor.value,Ic(n)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function s(f,d,x,v,C){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(f,d):d.isMeshToonMaterial?(r(f,d),h(f,d)):d.isMeshPhongMaterial?(r(f,d),c(f,d)):d.isMeshStandardMaterial?(r(f,d),g(f,d),d.isMeshPhysicalMaterial&&u(f,d,C)):d.isMeshMatcapMaterial?(r(f,d),p(f,d)):d.isMeshDepthMaterial?r(f,d):d.isMeshDistanceMaterial?(r(f,d),m(f,d)):d.isMeshNormalMaterial?r(f,d):d.isLineBasicMaterial?(A(f,d),d.isLineDashedMaterial&&o(f,d)):d.isPointsMaterial?a(f,d,x,v):d.isSpriteMaterial?l(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,t(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===on&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,t(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===on&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,t(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,t(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let x=e.get(d),v=x.envMap,C=x.envMapRotation;v&&(f.envMap.value=v,ls.copy(C),ls.x*=-1,ls.y*=-1,ls.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),f.envMapRotation.value.setFromMatrix4(x0.makeRotationFromEuler(ls)),f.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,f.aoMapTransform))}function A(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform))}function o(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function a(f,d,x,v){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*x,f.scale.value=v*.5,d.map&&(f.map.value=d.map,t(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function l(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function h(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function g(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function u(f,d,x){f.ior.value=d.ior,d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===on&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,f.specularIntensityMapTransform))}function p(f,d){d.matcap&&(f.matcap.value=d.matcap)}function m(f,d){let x=e.get(d).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function w0(n,e,t,i){let s={},r={},A=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(x,v){let C=v.program;i.uniformBlockBinding(x,C)}function l(x,v){let C=s[x.id];C===void 0&&(p(x),C=c(x),s[x.id]=C,x.addEventListener("dispose",f));let E=v.program;i.updateUBOMapping(x,E);let b=e.render.frame;r[x.id]!==b&&(g(x),r[x.id]=b)}function c(x){let v=h();x.__bindingPointIndex=v;let C=n.createBuffer(),E=x.__size,b=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,E,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,C),C}function h(){for(let x=0;x<o;x++)if(A.indexOf(x)===-1)return A.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(x){let v=s[x.id],C=x.uniforms,E=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let b=0,S=C.length;b<S;b++){let F=Array.isArray(C[b])?C[b]:[C[b]];for(let y=0,M=F.length;y<M;y++){let T=F[y];if(u(T,b,y,E)===!0){let P=T.__offset,k=Array.isArray(T.value)?T.value:[T.value],z=0;for(let K=0;K<k.length;K++){let W=k[K],j=m(W);typeof W=="number"||typeof W=="boolean"?(T.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,P+z,T.__data)):W.isMatrix3?(T.__data[0]=W.elements[0],T.__data[1]=W.elements[1],T.__data[2]=W.elements[2],T.__data[3]=0,T.__data[4]=W.elements[3],T.__data[5]=W.elements[4],T.__data[6]=W.elements[5],T.__data[7]=0,T.__data[8]=W.elements[6],T.__data[9]=W.elements[7],T.__data[10]=W.elements[8],T.__data[11]=0):(W.toArray(T.__data,z),z+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,v,C,E){let b=x.value,S=v+"_"+C;if(E[S]===void 0)return typeof b=="number"||typeof b=="boolean"?E[S]=b:E[S]=b.clone(),!0;{let F=E[S];if(typeof b=="number"||typeof b=="boolean"){if(F!==b)return E[S]=b,!0}else if(F.equals(b)===!1)return F.copy(b),!0}return!1}function p(x){let v=x.uniforms,C=0,E=16;for(let S=0,F=v.length;S<F;S++){let y=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,T=y.length;M<T;M++){let P=y[M],k=Array.isArray(P.value)?P.value:[P.value];for(let z=0,K=k.length;z<K;z++){let W=k[z],j=m(W),V=C%E,Ae=V%j.boundary,de=V+Ae;C+=Ae,de!==0&&E-de<j.storage&&(C+=E-de),P.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=C,C+=j.storage}}}let b=C%E;return b>0&&(C+=E-b),x.__size=C,x.__cache={},this}function m(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function f(x){let v=x.target;v.removeEventListener("dispose",f);let C=A.indexOf(v.__bindingPointIndex);A.splice(C,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let x in s)n.deleteBuffer(s[x]);A=[],s={},r={}}return{bind:a,update:l,dispose:d}}var Da=class{constructor(e={}){let{canvas:t=jg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:A=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:g=!1}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=A;let p=new Uint32Array(4),m=new Int32Array(4),f=null,d=null,x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,E=!1;this._outputColorSpace=Vt;let b=0,S=0,F=null,y=-1,M=null,T=new gt,P=new gt,k=null,z=new Ue(0),K=0,W=t.width,j=t.height,V=1,Ae=null,de=null,ye=new gt(0,0,W,j),Ve=new gt(0,0,W,j),tt=!1,lt=new zs,Ye=!1,X=!1,Z=new $e,pe=new R,De=new gt,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function Yt(){return F===null?V:1}let D=i;function Ct(_,U){return t.getContext(_,U)}try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",$,!1),D===null){let U="webgl2";if(D=Ct(U,_),D===null)throw Ct(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let ke,Le,ve,It,Me,Qe,kt,Tt,w,I,H,q,J,Q,we,se,_e,xe,te,ge,Re,Be,ce,ze;function L(){ke=new QC(D),ke.init(),Be=new v0(D,ke),Le=new NC(D,ke,e,Be),ve=new I0(D,ke),Le.reversedDepthBuffer&&g&&ve.buffers.depth.setReversed(!0),It=new qC(D),Me=new A0,Qe=new y0(D,ke,ve,Me,Le,Be,It),kt=new GC(C),Tt=new VC(C),w=new $f(D),ce=new PC(D,w),I=new WC(D,w,It,ce),H=new YC(D,I,w,It),te=new XC(D,Le,Qe),se=new HC(Me),q=new r0(C,kt,Tt,ke,Le,ce,se),J=new B0(C,Me),Q=new a0,we=new d0(ke),xe=new LC(C,kt,Tt,ve,H,u,a),_e=new m0(C,H,Le),ze=new w0(D,It,Le,ve),ge=new UC(D,ke,It),Re=new KC(D,ke,It),It.programs=q.programs,C.capabilities=Le,C.extensions=ke,C.properties=Me,C.renderLists=Q,C.shadowMap=_e,C.state=ve,C.info=It}L();let ne=new Nc(C,D);this.xr=ne,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let _=ke.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=ke.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(_){_!==void 0&&(V=_,this.setSize(W,j,!1))},this.getSize=function(_){return _.set(W,j)},this.setSize=function(_,U,G=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=_,j=U,t.width=Math.floor(_*V),t.height=Math.floor(U*V),G===!0&&(t.style.width=_+"px",t.style.height=U+"px"),this.setViewport(0,0,_,U)},this.getDrawingBufferSize=function(_){return _.set(W*V,j*V).floor()},this.setDrawingBufferSize=function(_,U,G){W=_,j=U,V=G,t.width=Math.floor(_*G),t.height=Math.floor(U*G),this.setViewport(0,0,_,U)},this.getCurrentViewport=function(_){return _.copy(T)},this.getViewport=function(_){return _.copy(ye)},this.setViewport=function(_,U,G,O){_.isVector4?ye.set(_.x,_.y,_.z,_.w):ye.set(_,U,G,O),ve.viewport(T.copy(ye).multiplyScalar(V).round())},this.getScissor=function(_){return _.copy(Ve)},this.setScissor=function(_,U,G,O){_.isVector4?Ve.set(_.x,_.y,_.z,_.w):Ve.set(_,U,G,O),ve.scissor(P.copy(Ve).multiplyScalar(V).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(_){ve.setScissorTest(tt=_)},this.setOpaqueSort=function(_){Ae=_},this.setTransparentSort=function(_){de=_},this.getClearColor=function(_){return _.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(_=!0,U=!0,G=!0){let O=0;if(_){let N=!1;if(F!==null){let ee=F.texture.format;N=ee===Jo||ee===Zo||ee===Yo}if(N){let ee=F.texture.type,he=ee===On||ee===Li||ee===Ys||ee===Js||ee===Ko||ee===qo,Ce=xe.getClearColor(),fe=xe.getClearAlpha(),Fe=Ce.r,Pe=Ce.g,be=Ce.b;he?(p[0]=Fe,p[1]=Pe,p[2]=be,p[3]=fe,D.clearBufferuiv(D.COLOR,0,p)):(m[0]=Fe,m[1]=Pe,m[2]=be,m[3]=fe,D.clearBufferiv(D.COLOR,0,m))}else O|=D.COLOR_BUFFER_BIT}U&&(O|=D.DEPTH_BUFFER_BIT),G&&(O|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",$,!1),xe.dispose(),Q.dispose(),we.dispose(),Me.dispose(),kt.dispose(),Tt.dispose(),H.dispose(),ce.dispose(),ze.dispose(),q.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Yn),ne.removeEventListener("sessionend",wh),Vi.stop()};function re(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let _=It.autoReset,U=_e.enabled,G=_e.autoUpdate,O=_e.needsUpdate,N=_e.type;L(),It.autoReset=_,_e.enabled=U,_e.autoUpdate=G,_e.needsUpdate=O,_e.type=N}function $(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Y(_){let U=_.target;U.removeEventListener("dispose",Y),Ie(U)}function Ie(_){Ge(_),Me.remove(_)}function Ge(_){let U=Me.get(_).programs;U!==void 0&&(U.forEach(function(G){q.releaseProgram(G)}),_.isShaderMaterial&&q.releaseShaderCache(_))}this.renderBufferDirect=function(_,U,G,O,N,ee){U===null&&(U=Se);let he=N.isMesh&&N.matrixWorld.determinant()<0,Ce=wd(_,U,G,O,N);ve.setMaterial(O,he);let fe=G.index,Fe=1;if(O.wireframe===!0){if(fe=I.getWireframeAttribute(G),fe===void 0)return;Fe=2}let Pe=G.drawRange,be=G.attributes.position,qe=Pe.start*Fe,st=(Pe.start+Pe.count)*Fe;ee!==null&&(qe=Math.max(qe,ee.start*Fe),st=Math.min(st,(ee.start+ee.count)*Fe)),fe!==null?(qe=Math.max(qe,0),st=Math.min(st,fe.count)):be!=null&&(qe=Math.max(qe,0),st=Math.min(st,be.count));let Et=st-qe;if(Et<0||Et===1/0)return;ce.setup(N,O,Ce,G,fe);let ft,ct=ge;if(fe!==null&&(ft=w.get(fe),ct=Re,ct.setIndex(ft)),N.isMesh)O.wireframe===!0?(ve.setLineWidth(O.wireframeLinewidth*Yt()),ct.setMode(D.LINES)):ct.setMode(D.TRIANGLES);else if(N.isLine){let Ee=O.linewidth;Ee===void 0&&(Ee=1),ve.setLineWidth(Ee*Yt()),N.isLineSegments?ct.setMode(D.LINES):N.isLineLoop?ct.setMode(D.LINE_LOOP):ct.setMode(D.LINE_STRIP)}else N.isPoints?ct.setMode(D.POINTS):N.isSprite&&ct.setMode(D.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Hs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))ct.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Ee=N._multiDrawStarts,Mt=N._multiDrawCounts,je=N._multiDrawCount,fn=fe?w.get(fe).bytesPerElement:1,ps=Me.get(O).currentProgram.getUniforms();for(let pn=0;pn<je;pn++)ps.setValue(D,"_gl_DrawID",pn),ct.render(Ee[pn]/fn,Mt[pn])}else if(N.isInstancedMesh)ct.renderInstances(qe,Et,N.count);else if(G.isInstancedBufferGeometry){let Ee=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Mt=Math.min(G.instanceCount,Ee);ct.renderInstances(qe,Et,Mt)}else ct.render(qe,Et)};function ht(_,U,G){_.transparent===!0&&_.side===Qt&&_.forceSinglePass===!1?(_.side=on,_.needsUpdate=!0,SA(_,U,G),_.side=ui,_.needsUpdate=!0,SA(_,U,G),_.side=Qt):SA(_,U,G)}this.compile=function(_,U,G=null){G===null&&(G=_),d=we.get(G),d.init(U),v.push(d),G.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),_!==G&&_.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();let O=new Set;return _.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ee=N.material;if(ee)if(Array.isArray(ee))for(let he=0;he<ee.length;he++){let Ce=ee[he];ht(Ce,G,N),O.add(Ce)}else ht(ee,G,N),O.add(ee)}),d=v.pop(),O},this.compileAsync=function(_,U,G=null){let O=this.compile(_,U,G);return new Promise(N=>{function ee(){if(O.forEach(function(he){Me.get(he).currentProgram.isReady()&&O.delete(he)}),O.size===0){N(_);return}setTimeout(ee,10)}ke.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let et=null;function ri(_){et&&et(_)}function Yn(){Vi.stop()}function wh(){Vi.start()}let Vi=new Du;Vi.setAnimationLoop(ri),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(_){et=_,ne.setAnimationLoop(_),_===null?Vi.stop():Vi.start()},ne.addEventListener("sessionstart",Yn),ne.addEventListener("sessionend",wh),this.render=function(_,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(U),U=ne.getCamera()),_.isScene===!0&&_.onBeforeRender(C,_,U,F),d=we.get(_,v.length),d.init(U),v.push(d),Z.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),lt.setFromProjectionMatrix(Z,Nn,U.reversedDepth),X=this.localClippingEnabled,Ye=se.init(this.clippingPlanes,X),f=Q.get(_,x.length),f.init(),x.push(f),ne.enabled===!0&&ne.isPresenting===!0){let ee=C.xr.getDepthSensingMesh();ee!==null&&ul(ee,U,-1/0,C.sortObjects)}ul(_,U,0,C.sortObjects),f.finish(),C.sortObjects===!0&&f.sort(Ae,de),Xe=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Xe&&xe.addToRenderList(f,_),this.info.render.frame++,Ye===!0&&se.beginShadows();let G=d.state.shadowsArray;_e.render(G,_,U),Ye===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let O=f.opaque,N=f.transmissive;if(d.setupLights(),U.isArrayCamera){let ee=U.cameras;if(N.length>0)for(let he=0,Ce=ee.length;he<Ce;he++){let fe=ee[he];bh(O,N,_,fe)}Xe&&xe.render(_);for(let he=0,Ce=ee.length;he<Ce;he++){let fe=ee[he];Sh(f,_,fe,fe.viewport)}}else N.length>0&&bh(O,N,_,U),Xe&&xe.render(_),Sh(f,_,U);F!==null&&S===0&&(Qe.updateMultisampleRenderTarget(F),Qe.updateRenderTargetMipmap(F)),_.isScene===!0&&_.onAfterRender(C,_,U),ce.resetDefaultState(),y=-1,M=null,v.pop(),v.length>0?(d=v[v.length-1],Ye===!0&&se.setGlobalState(C.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?f=x[x.length-1]:f=null};function ul(_,U,G,O){if(_.visible===!1)return;if(_.layers.test(U.layers)){if(_.isGroup)G=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(U);else if(_.isLight)d.pushLight(_),_.castShadow&&d.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||lt.intersectsSprite(_)){O&&De.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Z);let he=H.update(_),Ce=_.material;Ce.visible&&f.push(_,he,Ce,G,De.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||lt.intersectsObject(_))){let he=H.update(_),Ce=_.material;if(O&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),De.copy(_.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),De.copy(he.boundingSphere.center)),De.applyMatrix4(_.matrixWorld).applyMatrix4(Z)),Array.isArray(Ce)){let fe=he.groups;for(let Fe=0,Pe=fe.length;Fe<Pe;Fe++){let be=fe[Fe],qe=Ce[be.materialIndex];qe&&qe.visible&&f.push(_,he,qe,G,De.z,be)}}else Ce.visible&&f.push(_,he,Ce,G,De.z,null)}}let ee=_.children;for(let he=0,Ce=ee.length;he<Ce;he++)ul(ee[he],U,G,O)}function Sh(_,U,G,O){let N=_.opaque,ee=_.transmissive,he=_.transparent;d.setupLightsView(G),Ye===!0&&se.setGlobalState(C.clippingPlanes,G),O&&ve.viewport(T.copy(O)),N.length>0&&wA(N,U,G),ee.length>0&&wA(ee,U,G),he.length>0&&wA(he,U,G),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function bh(_,U,G,O){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[O.id]===void 0&&(d.state.transmissionRenderTarget[O.id]=new Jn(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?Zs:On,minFilter:bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));let ee=d.state.transmissionRenderTarget[O.id],he=O.viewport||T;ee.setSize(he.z*C.transmissionResolutionScale,he.w*C.transmissionResolutionScale);let Ce=C.getRenderTarget(),fe=C.getActiveCubeFace(),Fe=C.getActiveMipmapLevel();C.setRenderTarget(ee),C.getClearColor(z),K=C.getClearAlpha(),K<1&&C.setClearColor(16777215,.5),C.clear(),Xe&&xe.render(G);let Pe=C.toneMapping;C.toneMapping=Ci;let be=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),d.setupLightsView(O),Ye===!0&&se.setGlobalState(C.clippingPlanes,O),wA(_,G,O),Qe.updateMultisampleRenderTarget(ee),Qe.updateRenderTargetMipmap(ee),ke.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let st=0,Et=U.length;st<Et;st++){let ft=U[st],ct=ft.object,Ee=ft.geometry,Mt=ft.material,je=ft.group;if(Mt.side===Qt&&ct.layers.test(O.layers)){let fn=Mt.side;Mt.side=on,Mt.needsUpdate=!0,Eh(ct,G,O,Ee,Mt,je),Mt.side=fn,Mt.needsUpdate=!0,qe=!0}}qe===!0&&(Qe.updateMultisampleRenderTarget(ee),Qe.updateRenderTargetMipmap(ee))}C.setRenderTarget(Ce,fe,Fe),C.setClearColor(z,K),be!==void 0&&(O.viewport=be),C.toneMapping=Pe}function wA(_,U,G){let O=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ee=_.length;N<ee;N++){let he=_[N],Ce=he.object,fe=he.geometry,Fe=he.group,Pe=he.material;Pe.allowOverride===!0&&O!==null&&(Pe=O),Ce.layers.test(G.layers)&&Eh(Ce,U,G,fe,Pe,Fe)}}function Eh(_,U,G,O,N,ee){_.onBeforeRender(C,U,G,O,N,ee),_.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),N.onBeforeRender(C,U,G,O,_,ee),N.transparent===!0&&N.side===Qt&&N.forceSinglePass===!1?(N.side=on,N.needsUpdate=!0,C.renderBufferDirect(G,U,O,N,_,ee),N.side=ui,N.needsUpdate=!0,C.renderBufferDirect(G,U,O,N,_,ee),N.side=Qt):C.renderBufferDirect(G,U,O,N,_,ee),_.onAfterRender(C,U,G,O,N,ee)}function SA(_,U,G){U.isScene!==!0&&(U=Se);let O=Me.get(_),N=d.state.lights,ee=d.state.shadowsArray,he=N.state.version,Ce=q.getParameters(_,N.state,ee,U,G),fe=q.getProgramCacheKey(Ce),Fe=O.programs;O.environment=_.isMeshStandardMaterial?U.environment:null,O.fog=U.fog,O.envMap=(_.isMeshStandardMaterial?Tt:kt).get(_.envMap||O.environment),O.envMapRotation=O.environment!==null&&_.envMap===null?U.environmentRotation:_.envMapRotation,Fe===void 0&&(_.addEventListener("dispose",Y),Fe=new Map,O.programs=Fe);let Pe=Fe.get(fe);if(Pe!==void 0){if(O.currentProgram===Pe&&O.lightsStateVersion===he)return Th(_,Ce),Pe}else Ce.uniforms=q.getUniforms(_),_.onBeforeCompile(Ce,C),Pe=q.acquireProgram(Ce,fe),Fe.set(fe,Pe),O.uniforms=Ce.uniforms;let be=O.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(be.clippingPlanes=se.uniform),Th(_,Ce),O.needsLights=bd(_),O.lightsStateVersion=he,O.needsLights&&(be.ambientLightColor.value=N.state.ambient,be.lightProbe.value=N.state.probe,be.directionalLights.value=N.state.directional,be.directionalLightShadows.value=N.state.directionalShadow,be.spotLights.value=N.state.spot,be.spotLightShadows.value=N.state.spotShadow,be.rectAreaLights.value=N.state.rectArea,be.ltc_1.value=N.state.rectAreaLTC1,be.ltc_2.value=N.state.rectAreaLTC2,be.pointLights.value=N.state.point,be.pointLightShadows.value=N.state.pointShadow,be.hemisphereLights.value=N.state.hemi,be.directionalShadowMap.value=N.state.directionalShadowMap,be.directionalShadowMatrix.value=N.state.directionalShadowMatrix,be.spotShadowMap.value=N.state.spotShadowMap,be.spotLightMatrix.value=N.state.spotLightMatrix,be.spotLightMap.value=N.state.spotLightMap,be.pointShadowMap.value=N.state.pointShadowMap,be.pointShadowMatrix.value=N.state.pointShadowMatrix),O.currentProgram=Pe,O.uniformsList=null,Pe}function Dh(_){if(_.uniformsList===null){let U=_.currentProgram.getUniforms();_.uniformsList=tr.seqWithValue(U.seq,_.uniforms)}return _.uniformsList}function Th(_,U){let G=Me.get(_);G.outputColorSpace=U.outputColorSpace,G.batching=U.batching,G.batchingColor=U.batchingColor,G.instancing=U.instancing,G.instancingColor=U.instancingColor,G.instancingMorph=U.instancingMorph,G.skinning=U.skinning,G.morphTargets=U.morphTargets,G.morphNormals=U.morphNormals,G.morphColors=U.morphColors,G.morphTargetsCount=U.morphTargetsCount,G.numClippingPlanes=U.numClippingPlanes,G.numIntersection=U.numClipIntersection,G.vertexAlphas=U.vertexAlphas,G.vertexTangents=U.vertexTangents,G.toneMapping=U.toneMapping}function wd(_,U,G,O,N){U.isScene!==!0&&(U=Se),Qe.resetTextureUnits();let ee=U.fog,he=O.isMeshStandardMaterial?U.environment:null,Ce=F===null?C.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ji,fe=(O.isMeshStandardMaterial?Tt:kt).get(O.envMap||he),Fe=O.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Pe=!!G.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),be=!!G.morphAttributes.position,qe=!!G.morphAttributes.normal,st=!!G.morphAttributes.color,Et=Ci;O.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Et=C.toneMapping);let ft=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ct=ft!==void 0?ft.length:0,Ee=Me.get(O),Mt=d.state.lights;if(Ye===!0&&(X===!0||_!==M)){let nn=_===M&&O.id===y;se.setState(O,_,nn)}let je=!1;O.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==Mt.state.version||Ee.outputColorSpace!==Ce||N.isBatchedMesh&&Ee.batching===!1||!N.isBatchedMesh&&Ee.batching===!0||N.isBatchedMesh&&Ee.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ee.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ee.instancing===!1||!N.isInstancedMesh&&Ee.instancing===!0||N.isSkinnedMesh&&Ee.skinning===!1||!N.isSkinnedMesh&&Ee.skinning===!0||N.isInstancedMesh&&Ee.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ee.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ee.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ee.instancingMorph===!1&&N.morphTexture!==null||Ee.envMap!==fe||O.fog===!0&&Ee.fog!==ee||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==se.numPlanes||Ee.numIntersection!==se.numIntersection)||Ee.vertexAlphas!==Fe||Ee.vertexTangents!==Pe||Ee.morphTargets!==be||Ee.morphNormals!==qe||Ee.morphColors!==st||Ee.toneMapping!==Et||Ee.morphTargetsCount!==ct)&&(je=!0):(je=!0,Ee.__version=O.version);let fn=Ee.currentProgram;je===!0&&(fn=SA(O,U,N));let ps=!1,pn=!1,pr=!1,_t=fn.getUniforms(),_n=Ee.uniforms;if(ve.useProgram(fn.program)&&(ps=!0,pn=!0,pr=!0),O.id!==y&&(y=O.id,pn=!0),ps||M!==_){ve.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),_t.setValue(D,"projectionMatrix",_.projectionMatrix),_t.setValue(D,"viewMatrix",_.matrixWorldInverse);let cn=_t.map.cameraPosition;cn!==void 0&&cn.setValue(D,pe.setFromMatrixPosition(_.matrixWorld)),Le.logarithmicDepthBuffer&&_t.setValue(D,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&_t.setValue(D,"isOrthographic",_.isOrthographicCamera===!0),M!==_&&(M=_,pn=!0,pr=!0)}if(N.isSkinnedMesh){_t.setOptional(D,N,"bindMatrix"),_t.setOptional(D,N,"bindMatrixInverse");let nn=N.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),_t.setValue(D,"boneTexture",nn.boneTexture,Qe))}N.isBatchedMesh&&(_t.setOptional(D,N,"batchingTexture"),_t.setValue(D,"batchingTexture",N._matricesTexture,Qe),_t.setOptional(D,N,"batchingIdTexture"),_t.setValue(D,"batchingIdTexture",N._indirectTexture,Qe),_t.setOptional(D,N,"batchingColorTexture"),N._colorsTexture!==null&&_t.setValue(D,"batchingColorTexture",N._colorsTexture,Qe));let xn=G.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&te.update(N,G,fn),(pn||Ee.receiveShadow!==N.receiveShadow)&&(Ee.receiveShadow=N.receiveShadow,_t.setValue(D,"receiveShadow",N.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(_n.envMap.value=fe,_n.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&U.environment!==null&&(_n.envMapIntensity.value=U.environmentIntensity),pn&&(_t.setValue(D,"toneMappingExposure",C.toneMappingExposure),Ee.needsLights&&Sd(_n,pr),ee&&O.fog===!0&&J.refreshFogUniforms(_n,ee),J.refreshMaterialUniforms(_n,O,V,j,d.state.transmissionRenderTarget[_.id]),tr.upload(D,Dh(Ee),_n,Qe)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(tr.upload(D,Dh(Ee),_n,Qe),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&_t.setValue(D,"center",N.center),_t.setValue(D,"modelViewMatrix",N.modelViewMatrix),_t.setValue(D,"normalMatrix",N.normalMatrix),_t.setValue(D,"modelMatrix",N.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let nn=O.uniformsGroups;for(let cn=0,dl=nn.length;cn<dl;cn++){let Qi=nn[cn];ze.update(Qi,fn),ze.bind(Qi,fn)}}return fn}function Sd(_,U){_.ambientLightColor.needsUpdate=U,_.lightProbe.needsUpdate=U,_.directionalLights.needsUpdate=U,_.directionalLightShadows.needsUpdate=U,_.pointLights.needsUpdate=U,_.pointLightShadows.needsUpdate=U,_.spotLights.needsUpdate=U,_.spotLightShadows.needsUpdate=U,_.rectAreaLights.needsUpdate=U,_.hemisphereLights.needsUpdate=U}function bd(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(_,U,G){let O=Me.get(_);O.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Me.get(_.texture).__webglTexture=U,Me.get(_.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:G,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,U){let G=Me.get(_);G.__webglFramebuffer=U,G.__useDefaultFramebuffer=U===void 0};let Ed=D.createFramebuffer();this.setRenderTarget=function(_,U=0,G=0){F=_,b=U,S=G;let O=!0,N=null,ee=!1,he=!1;if(_){let fe=Me.get(_);if(fe.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(D.FRAMEBUFFER,null),O=!1;else if(fe.__webglFramebuffer===void 0)Qe.setupRenderTarget(_);else if(fe.__hasExternalTextures)Qe.rebindTextures(_,Me.get(_.texture).__webglTexture,Me.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let be=_.depthTexture;if(fe.__boundDepthTexture!==be){if(be!==null&&Me.has(be)&&(_.width!==be.image.width||_.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(_)}}let Fe=_.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(he=!0);let Pe=Me.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Pe[U])?N=Pe[U][G]:N=Pe[U],ee=!0):_.samples>0&&Qe.useMultisampledRTT(_)===!1?N=Me.get(_).__webglMultisampledFramebuffer:Array.isArray(Pe)?N=Pe[G]:N=Pe,T.copy(_.viewport),P.copy(_.scissor),k=_.scissorTest}else T.copy(ye).multiplyScalar(V).floor(),P.copy(Ve).multiplyScalar(V).floor(),k=tt;if(G!==0&&(N=Ed),ve.bindFramebuffer(D.FRAMEBUFFER,N)&&O&&ve.drawBuffers(_,N),ve.viewport(T),ve.scissor(P),ve.setScissorTest(k),ee){let fe=Me.get(_.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,fe.__webglTexture,G)}else if(he){let fe=U;for(let Fe=0;Fe<_.textures.length;Fe++){let Pe=Me.get(_.textures[Fe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Fe,Pe.__webglTexture,G,fe)}}else if(_!==null&&G!==0){let fe=Me.get(_.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,fe.__webglTexture,G)}y=-1},this.readRenderTargetPixels=function(_,U,G,O,N,ee,he,Ce=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=Me.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&he!==void 0&&(fe=fe[he]),fe){ve.bindFramebuffer(D.FRAMEBUFFER,fe);try{let Fe=_.textures[Ce],Pe=Fe.format,be=Fe.type;if(!Le.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=_.width-O&&G>=0&&G<=_.height-N&&(_.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ce),D.readPixels(U,G,O,N,Be.convert(Pe),Be.convert(be),ee))}finally{let Fe=F!==null?Me.get(F).__webglFramebuffer:null;ve.bindFramebuffer(D.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(_,U,G,O,N,ee,he,Ce=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=Me.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&he!==void 0&&(fe=fe[he]),fe)if(U>=0&&U<=_.width-O&&G>=0&&G<=_.height-N){ve.bindFramebuffer(D.FRAMEBUFFER,fe);let Fe=_.textures[Ce],Pe=Fe.format,be=Fe.type;if(!Le.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,qe),D.bufferData(D.PIXEL_PACK_BUFFER,ee.byteLength,D.STREAM_READ),_.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ce),D.readPixels(U,G,O,N,Be.convert(Pe),Be.convert(be),0);let st=F!==null?Me.get(F).__webglFramebuffer:null;ve.bindFramebuffer(D.FRAMEBUFFER,st);let Et=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await $g(D,Et,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,qe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ee),D.deleteBuffer(qe),D.deleteSync(Et),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,U=null,G=0){let O=Math.pow(2,-G),N=Math.floor(_.image.width*O),ee=Math.floor(_.image.height*O),he=U!==null?U.x:0,Ce=U!==null?U.y:0;Qe.setTexture2D(_,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,he,Ce,N,ee),ve.unbindTexture()};let Dd=D.createFramebuffer(),Td=D.createFramebuffer();this.copyTextureToTexture=function(_,U,G=null,O=null,N=0,ee=null){ee===null&&(N!==0?(Hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=N,N=0):ee=0);let he,Ce,fe,Fe,Pe,be,qe,st,Et,ft=_.isCompressedTexture?_.mipmaps[ee]:_.image;if(G!==null)he=G.max.x-G.min.x,Ce=G.max.y-G.min.y,fe=G.isBox3?G.max.z-G.min.z:1,Fe=G.min.x,Pe=G.min.y,be=G.isBox3?G.min.z:0;else{let xn=Math.pow(2,-N);he=Math.floor(ft.width*xn),Ce=Math.floor(ft.height*xn),_.isDataArrayTexture?fe=ft.depth:_.isData3DTexture?fe=Math.floor(ft.depth*xn):fe=1,Fe=0,Pe=0,be=0}O!==null?(qe=O.x,st=O.y,Et=O.z):(qe=0,st=0,Et=0);let ct=Be.convert(U.format),Ee=Be.convert(U.type),Mt;U.isData3DTexture?(Qe.setTexture3D(U,0),Mt=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Qe.setTexture2DArray(U,0),Mt=D.TEXTURE_2D_ARRAY):(Qe.setTexture2D(U,0),Mt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);let je=D.getParameter(D.UNPACK_ROW_LENGTH),fn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ps=D.getParameter(D.UNPACK_SKIP_PIXELS),pn=D.getParameter(D.UNPACK_SKIP_ROWS),pr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ft.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ft.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Fe),D.pixelStorei(D.UNPACK_SKIP_ROWS,Pe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,be);let _t=_.isDataArrayTexture||_.isData3DTexture,_n=U.isDataArrayTexture||U.isData3DTexture;if(_.isDepthTexture){let xn=Me.get(_),nn=Me.get(U),cn=Me.get(xn.__renderTarget),dl=Me.get(nn.__renderTarget);ve.bindFramebuffer(D.READ_FRAMEBUFFER,cn.__webglFramebuffer),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,dl.__webglFramebuffer);for(let Qi=0;Qi<fe;Qi++)_t&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Me.get(_).__webglTexture,N,be+Qi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Me.get(U).__webglTexture,ee,Et+Qi)),D.blitFramebuffer(Fe,Pe,he,Ce,qe,st,he,Ce,D.DEPTH_BUFFER_BIT,D.NEAREST);ve.bindFramebuffer(D.READ_FRAMEBUFFER,null),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(N!==0||_.isRenderTargetTexture||Me.has(_)){let xn=Me.get(_),nn=Me.get(U);ve.bindFramebuffer(D.READ_FRAMEBUFFER,Dd),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,Td);for(let cn=0;cn<fe;cn++)_t?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xn.__webglTexture,N,be+cn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,xn.__webglTexture,N),_n?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,nn.__webglTexture,ee,Et+cn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,nn.__webglTexture,ee),N!==0?D.blitFramebuffer(Fe,Pe,he,Ce,qe,st,he,Ce,D.COLOR_BUFFER_BIT,D.NEAREST):_n?D.copyTexSubImage3D(Mt,ee,qe,st,Et+cn,Fe,Pe,he,Ce):D.copyTexSubImage2D(Mt,ee,qe,st,Fe,Pe,he,Ce);ve.bindFramebuffer(D.READ_FRAMEBUFFER,null),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else _n?_.isDataTexture||_.isData3DTexture?D.texSubImage3D(Mt,ee,qe,st,Et,he,Ce,fe,ct,Ee,ft.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(Mt,ee,qe,st,Et,he,Ce,fe,ct,ft.data):D.texSubImage3D(Mt,ee,qe,st,Et,he,Ce,fe,ct,Ee,ft):_.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ee,qe,st,he,Ce,ct,Ee,ft.data):_.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ee,qe,st,ft.width,ft.height,ct,ft.data):D.texSubImage2D(D.TEXTURE_2D,ee,qe,st,he,Ce,ct,Ee,ft);D.pixelStorei(D.UNPACK_ROW_LENGTH,je),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,fn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ps),D.pixelStorei(D.UNPACK_SKIP_ROWS,pn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,pr),ee===0&&U.generateMipmaps&&D.generateMipmap(Mt),ve.unbindTexture()},this.initRenderTarget=function(_){Me.get(_).__webglFramebuffer===void 0&&Qe.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Qe.setTextureCube(_,0):_.isData3DTexture?Qe.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Qe.setTexture2DArray(_,0):Qe.setTexture2D(_,0),ve.unbindTexture()},this.resetState=function(){b=0,S=0,F=null,ve.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var Pu={type:"change"},kc={type:"start"},Nu={type:"end"},Fa=new bi,Uu=new wn,b0=Math.cos(70*dA.DEG2RAD),Nt=new R,hn=2*Math.PI,At={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Gc=1e-6,Ra=class extends AA{constructor(e,t=null){super(e,t),this.state=At.NONE,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fi.ROTATE,MIDDLE:Fi.DOLLY,RIGHT:Fi.PAN},this.touches={ONE:Ri.ROTATE,TWO:Ri.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new Sn,this._lastTargetPosition=new R,this._quat=new Sn().setFromUnitVectors(e.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xs,this._sphericalDelta=new Xs,this._scale=1,this._panOffset=new R,this._rotateStart=new oe,this._rotateEnd=new oe,this._rotateDelta=new oe,this._panStart=new oe,this._panEnd=new oe,this._panDelta=new oe,this._dollyStart=new oe,this._dollyEnd=new oe,this._dollyDelta=new oe,this._dollyDirection=new R,this._mouse=new oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=D0.bind(this),this._onPointerDown=E0.bind(this),this._onPointerUp=T0.bind(this),this._onContextMenu=H0.bind(this),this._onMouseWheel=L0.bind(this),this._onKeyDown=P0.bind(this),this._onTouchStart=U0.bind(this),this._onTouchMove=N0.bind(this),this._onMouseDown=F0.bind(this),this._onMouseMove=R0.bind(this),this._interceptControlDown=G0.bind(this),this._interceptControlUp=k0.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Pu),this.update(),this.state=At.NONE}update(e=null){let t=this.object.position;Nt.copy(t).sub(this.target),Nt.applyQuaternion(this._quat),this._spherical.setFromVector3(Nt),this.autoRotate&&this.state===At.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=hn:i>Math.PI&&(i-=hn),s<-Math.PI?s+=hn:s>Math.PI&&(s-=hn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let A=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=A!=this._spherical.radius}if(Nt.setFromSpherical(this._spherical),Nt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Nt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let A=null;if(this.object.isPerspectiveCamera){let o=Nt.length();A=this._clampDistance(o*this._scale);let a=o-A;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),r=!!a}else if(this.object.isOrthographicCamera){let o=new R(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=a!==this.object.zoom;let l=new R(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),A=Nt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;A!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(A).add(this.object.position):(Fa.origin.copy(this.object.position),Fa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Fa.direction))<b0?this.object.lookAt(this.target):(Uu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Fa.intersectPlane(Uu,this.target))))}else if(this.object.isOrthographicCamera){let A=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),A!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Gc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Gc||this._lastTargetPosition.distanceToSquared(this.target)>Gc?(this.dispatchEvent(Pu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?hn/60*this.autoRotateSpeed*e:hn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Nt.setFromMatrixColumn(t,0),Nt.multiplyScalar(-e),this._panOffset.add(Nt)}_panUp(e,t){this.screenSpacePanning===!0?Nt.setFromMatrixColumn(t,1):(Nt.setFromMatrixColumn(t,0),Nt.crossVectors(this.object.up,Nt)),Nt.multiplyScalar(e),this._panOffset.add(Nt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Nt.copy(s).sub(this.target);let r=Nt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,A=i.width,o=i.height;this._mouse.x=s/A*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/t.clientHeight),this._rotateUp(hn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/t.clientHeight),this._rotateUp(hn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let A=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(A,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new oe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function E0(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function D0(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function T0(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Nu),this.state=At.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function F0(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Fi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=At.DOLLY;break;case Fi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=At.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=At.ROTATE}break;case Fi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=At.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=At.PAN}break;default:this.state=At.NONE}this.state!==At.NONE&&this.dispatchEvent(kc)}function R0(n){switch(this.state){case At.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case At.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case At.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function L0(n){this.enabled===!1||this.enableZoom===!1||this.state!==At.NONE||(n.preventDefault(),this.dispatchEvent(kc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Nu))}function P0(n){this.enabled!==!1&&this._handleKeyDown(n)}function U0(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ri.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=At.TOUCH_ROTATE;break;case Ri.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=At.TOUCH_PAN;break;default:this.state=At.NONE}break;case 2:switch(this.touches.TWO){case Ri.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=At.TOUCH_DOLLY_PAN;break;case Ri.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=At.TOUCH_DOLLY_ROTATE;break;default:this.state=At.NONE}break;default:this.state=At.NONE}this.state!==At.NONE&&this.dispatchEvent(kc)}function N0(n){switch(this._trackPointer(n),this.state){case At.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case At.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case At.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case At.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=At.NONE}}function H0(n){this.enabled!==!1&&n.preventDefault()}function G0(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function k0(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var B=n=>document.getElementById(n),St=n=>n.toLocaleString("en-US"),Dt=R;Bt.DEFAULT_UP.set(0,0,1);var mt;try{mt=new Da({antialias:!0,alpha:!0,logarithmicDepthBuffer:!0})}catch(n){throw B("loading").innerHTML='浏览器未开启 WebGL 2。<br><a href="模型/LH.png">临海镇渲染图</a>　<a href="模型/NX.png">南小吾村渲染图</a>',n}var bt=B("stage"),dn=new Nr,He=new jt(42,1,.6,135e3),hr=mt.domElement;bt.append(hr);mt.setPixelRatio(Math.min(Math.max(window.devicePixelRatio,innerWidth<1800?1.35:1),1.75));mt.shadowMap.enabled=!0;mt.shadowMap.type=oA;mt.shadowMap.autoUpdate=!1;mt.shadowMap.needsUpdate=!0;var ae=new Ra(He,hr);ae.minDistance=38;ae.maxDistance=95e3;ae.maxPolarAngle=1.35;ae.screenSpacePanning=!1;ae.zoomSpeed=1.3;ae.zoomToCursor=!0;var O0=new nA(16776954,12831958,1.33),un=new sA(16774369,2.84);un.castShadow=!0;un.shadow.mapSize.set(2048,2048);un.shadow.normalBias=.13;un.shadow.bias=-16e-5;un.shadow.radius=2.2;dn.add(O0,un,un.target);dn.background=new Ue(14477291);dn.fog=new Ur(14477291,400,1600);var tl=["#188873","#dfb04b","#ce6045"],Qu=["估值接近","证据有限","高度待查"],Hu={LH:{name:"临海镇",reg:"江苏 · 盐城市射阳县",dates:["2026-10-14","2026-11-30"],sample:"20250106",cx:120.232594,cy:33.991267,views:[["检索窗"],["镇中心",0,0,444],["河道",65,-53,262],["桥头近景",141,-64,91],["同胜社区"],["双洋港社区"]]},NX:{name:"南小吾村",reg:"河北 · 晋州市东里庄镇",dates:["2026-09-23","2026-11-22"],sample:"20250716",cx:115.079899,cy:37.944841,views:[["检索窗"],["村中心",0,0,415],["主街",10,0,239],["街角近景",16,6,89],["村北",0,410,800],["村南",0,-400,780]]}},ie,Rt,Ne,Lt;var Kt=!1,Fn=0,ue={},Xt={},Oc=!1,at=null,Wu=1,Ah,Gt=!1;var Rn=new $t;var Dn=!1,Ku=null,Je=0,nl=!1,oh={value:1};function z0(n,e){function t(i,s,r,A){let o=r*A,a=s*A,l=s/r,c=new Uint8Array(n,i,a),h=new Uint8Array(a);for(let u=0;u<o;u++){let p=u*l;for(let m=u;m<a;m+=o)h[m]=c[p++]}let g=A===4?new Uint32Array(h.buffer):h;for(let u=r;u<s;u++)g[u]+=g[u-r];c.set(h)}for(let i of e)t(i.start,i.n*3,3,4),t(i.start+i.n*12,i.f*3,1,4),i.faces!=null&&t(i.faces,i.f,1,4),i.colors!=null&&t(i.colors,i.n*3,3,1);return n}var V0={LH:"AACA4QAAgOEAAIDhAACA1wAAgNwAAIClWCiAqtgAgH24AIBa0ACAZKgAgF8IAIBzMACAeNAAgFrgAIBQYACAeLAAgLT4AICRsACAfTAAgFUAAIB4AACAeAAAgGkAAIBQAACAVQAAgFoAAIBVAACAVQAAgFAAAIBLAACASwAAgFBgAIBzkACAX1AAgGTYAICC6ACAWugAgEG4AIBV8ACAVfgAgEH4AIBL+ACAWtgAgF/4AIBQ+ACAZKgAgFr4AIBpgACAWgAAgG4AAIDNAACAzQAAgMgAAICbAACAUAAAgDcAAIBBAACAWgAAgEsAAIBzAACAX1gAgFq4AIBQqACARvgAgEv4AIBL+ACAS/gAgFX4AIBf+CiAX8CWgKAYAICRAACAXwAAgHMAAIBQAACAQQAAgEsAAIBpAACAZAAAgGkAAIBLAACASwAAgFUAAIBkAACAZAAAgIcAAICqAG6AfQAAJHNgAAQ8+AB8LcAKgCjYAIAy+ACAS/gAgEHwAIA8AACA5gAAgOYAAIDhAACA0gAAgNcAAICMSACAtOAAgHPoAIBzaACAblgAgG4AAICCCACAeLAAgGngAIBuWACAeGgAgLSIAICH2ACAh0AAgIwARoB4CGSAaSgAgFUAAIBuAACAbgAAgGQAAIBVAACASwAAgEsAAIBGAACAVQAAgFqQAIBk+ACAS4AAgHPgAICC+ACAWvgAgEHAAIBV6ACAVfAAgDzgAIA84ACAWqgAgF+wAIBGsACAX5AAgFW4AIBLUACAXwAAgHMAAIDNAACA0gAAgM0AAICWAACAUAAAgDcAAIBGAACAggAAgFAAAIB4AACAS2gAgFD4AIBQ+ACARvgAgEv4AIBf+ACAX/gAgHP4AIBf+ACAX7h4gKUQAICCAACAWgAAgGQAAIBQAACARgAAgFAAAIBVAACAVQAAgFoAAIBVAACASwAAgGQAAIBfAACAXwAAgH0AAIDNAGSAhwAAJFVgAARL+AB8PMAAgCjgAIBG+ACAS/gAgFX4AIA8AACA4QAAgOEAAIDcWACAr4gAgLlwAIC0MACApdgAgFXgAIBk+ACAbrgAgIIQAICWKACAbqAAgFrQAIBQkACAbqAAgH34AIA8sACAc4AAgIdwAIDIgACA18gAgK+AAICgYACAoFAAgG4AAIBaMACAcxgAgG4AAIBVAACAVQAAgFowAIBuoACAWoAAgH2gAIB4qACAc6gAgFWgAIBBsACAULAAgEu4AIBBuACAUOAAgGnwAIBB8ACAWqAAgFq4AIBuUACAXwAAgGkAAIDNAACAzQAegMgAAICMAACARgAAgEEAAIBBAACAXwAAgEsAAIB9AACARnBQgEv4AIBG+ACARvgAgEv4AIBf+ACAX/gAgGn4AIBa+ACAX5h4gK8AAICHAHiAjABkgIcARoBzADKAaXBGgHiAZIBpQAqAfSgAgHgoAIBfKACAWiAAgFoYAIBkGACAXygAgJE4AIDIIKqAqgAAJGRgAARB+AB8RsgAgFWAAIB4mACAjLAAgHO4AIB4AACA4QAAgOFIAIDcyACAfegAgH2oKICCOACAh9AAgGnQAIBz4ACAh6gAgHgICoCMUACAZPAAgFq4AIBVgACAaZgAgH3QAIAy8ACAacAAgG7QAICW4ACAlvAAgHP4AIB48ACAgtAAgF9AAIBa0ACAgogAgGkAAIBVAACAVQAAgFB4AICH0ACAeKAAgILoAIBz+ACAVfgAgFDAAIA8+ACARvgAgFD4AIBQ+ACAQfAAgHj4AIBu+ACAVZgAgEsYAIC5AACAoGAAgJZQAIDNAACAyABQgMMAAICCAACAUAAAgEYAAIA8AACAPAAegEYAAIBzAACAQXgAgEv4AIBG+ACARvgAgEv4AIBa+ACAX/gAgGmwAIBV4DyAWqCMgKAAAICMAACAbgAAgGkAAIBfOACAX8AAgGn4AIBVoACApcAAgKXQAIBayACAeMgAgKrAAIBkuACAbrAAgILYHoCCmAqAWgAAJEZQAARG8AB8RsAKgEsYAICWAACAhxAAgFoQAIBfAACA4QAAgOFQAIDc8CiAfcAogGTYRoBkSB6Ac6gAgKCoAIB4sACAaZAAgH0IAICWAACAaaAAgFrgAIBVeACAjBAAgIxAAIBpUACAX0gAgGloAIBzeACAZIgAgFqQAIBQmACAUJgAgFowAIBfqACAX3AAgFUAAIBVAACAUAAAgFWYAICq+ACAZIgAgH3gAICH4ACAVeAAgEuAAIBaqACAeNAAgEvIAIBayACAS7gAgGngAIBz4ACAVaAAgFUAAICbQACAyNAAgLTQAIC5YACA4QA8gJsAAIB4AACAWgAAgFoAAIBBAACAVQAAgDwAAICCAACARigAgFBYAIBLYACARmAAgFBoAIBacACAWngAgGQoAIBQWB6AVUCCgK8AAIB4AACAUAAAgFAAAIBQUACAUPAAgF/4AIBf4ACAZJgAgGmoAIBVqACAPLAAgFWwAIBQuACAS9gAgFXAAIBViAqASwAAJEtYAARL+AB8QbhGgEuwAIBpUACAcwAAgFAAAIBVAACA4QAAgOEQAIDcWAqAglAAgF9AAIB9SACAr+hGgMPwFICW8ACAfegKgHNgCoB4KACAfdAAgF/wAIBkUACAkTgAgKXYAICC6ACAjGgUgJv4AICC+ACAc+gAgG7IAIBf0ACAX5gAgHi4AIBzyACAZHAAgGmYAIBaeCiAUGgAgGSAAIB4kACAUFAAgGTQAIBu0ACAVdAAgEF4AIBuqACAc9AAgEHQAIBB6ACAPKgAgH3QAICH0ACAZJgAgF8AAICbWACApdAAgJb4AIBp4ACAfUAUgH0AAICCAACAbgAAgIIAAIBQAACAggAAgEsAAICHAACAUAAAgFAAAIBVAACAUAAAgFoAAIBfAACAXwAAgGkAAIBaAAqAVQCMgK8AAIBuAACAUAAAgFAAAIBLGACAULgAgFrgAIB4qACAXwgAgG5gAIBfoACAabgAgFXIAIBaeACAWlAAgF+oAIBQiAqAUAAAJEFQAARG+AB8RrhGgFX4AIBaeACAggAAgFAAAIBVAACA5gAAgOYAAIDcAACAmwAAgG4AAICREACAr3AAgM1YAICqaACAc6gAgGRAAIBzUACApfAAgHPwAIBkUACAoKgAgLTAAIBauACAc4gAgKWoAIBaqACAUKgAgG6wAIBQqACAWoAAgILQAIB94ACAWtgAgJH4AIBz+ACAS8gAgFDIAIBa+ACAUGgKgFDwAIBQ8ACARvgAgFD4AIBGwACAWvgAgEvAAIBQuACAX/AAgHj4AIBa+ACAaZgAgFUYAIB9EACAfUgAgHh4AIA8aACAPBAAgGkAAICRAACAbgAAgFAAAIBaAACAggAAgEsAAICHAACAUAAAgGQAAIBaAACAVQAAgFoAAIBVAACAVQAAgG4AAIBkAACAXwCCgKUAAIB9AACAUAAAgFoAAIBLAACAS2AAgF/4AICCkACAWgAAgGSAAICq0ACAoMAAgIeoAICWaACAh2gAgGT4AIBQqACASwgAJEZQAARG+AB8QcAogEaAAICHQACAjAAAgG4AAIBQAACAaQAAgG4AAIBpAACASwAAgBQAAIBpAACAaQAAgHOQAICC8ACAaWgAgG44AIBp0ACAabAAgJHgAICRSACAh6AKgKDQAIBB6ACAWqgAgFX4AIBfsACAc+gAgIz4AIBQ8ACAWvAAgGToAIBfmACAc+gAgFWoAIBVcACAh6gAgJagAIBLmACAUEgAgG54AIBViACARvgAgFCgAIBViACAQZgAgEvgAIBV4ACAQYgAgFCIAIBV+ACAPLAAgEG4AICluACAoLAAgKCoAIA8oACALSgAgIcAAICgAACAjAAAgJYAAICRAACAmwAAgEsAAICWAACAVQAAgFAAAIBLAACASwAAgFAAAIBVAACAVQAAgGkAAIBaAAqAWgCCgKoAAIBfAACAUAAAgFAAAIBQAACAUJAAgHPwAICCiACAXwAAgF+YAID68ACAr1AAgH0IAIDNGACAeHAAgGn4CoBaqAqAUAAAJEFQAARG8AB8S8AUgFXQAIBGgACAoAAAgIIAAIBQAACAWgAAgEEAAIBfAACALQAAgBQAAIBfAACAZAAAgF+IAIBz+ACAZOAAgHN4AICM2ACAabgAgJbgAICHQACAjEAAgJbgAIA82ACAUGAAgEuIAIBuaACAgrAAgKW4AIBQwACAS8gAgEvIAIBLkACARugAgEbgAIBQUACAffgAgJH4AIBB+ACAS2AAgF9AAIBVyACAVdAAgEtwAIBGAACAUAAAgJY4AICRqACAUPgAgEb4AIA3+ACAUNAAgDL4AIBa+ACAQfgAgEv4AIBV4ACAUDhGgJEAAIDIAACAyAAAgNIAAIDcAACArwAAgFAAAICWAACAWgAAgGkAAIBuAACAcwB4gHMAgoBzAHiAbgB4gH0AeIBpAFCAZAAygJYAAIBfAACAUAAAgFAAAIBQMACAVYgAgG6oAIBpeACAcwAAgG5AAIBQUACAUCgAgII4AIBkmACAPNAAgGTgAIBGoACARggAJDxIAARB8AB8S8hagEbgAIBBqACAlggAgIwAAIBQAABsWgAAbFoAAHB4AAB0lgAAfIIAAHx9AACAWgAAgEuAAIBV+ACAaZAAgJtQPIDDQACAczAAgJFAAIB4AACAoAAAgLlIAIBLQACAVQAAgFAAAIBkAACAZBAAgGQYAIBLGACAQSAAgEYoAIBBWACAVYAAgEGAAIA8MACAm7AAgIeYAIBGiACAPDgAgFUAAIBGKACAUCgAgEYIAIBBAACAQQAAgMgAAIDDeACAyJgAgFqYAIBLoACAQXgAgDxoAIBfcACAS3gAgDd4AIBQeACARhAygJYAAIC5AACA3AAAgNcAAIDcAACA3AAAgFUACoC5AACAuQAAgNIAAIDXAACA5gAAgOYAAIDrAACA6wAAgOYAAIDNAACArwBGgHMAAIBLAACARgAAgEYAAIBGYACAWvgAgIf4AICboACAmwgAgIygAIA84ACAQbgAgDzgAIA8qACAQfgegEv4FIBLqACAaQgAJFBQAARB8AB8ULCCgHPYAIBVuACAmyAAgJsAAIBaAHgEeAAABH0AAAR4aAoEeKAABIJAAARaAAAERgAABFBAAARacAAEVTAABJEAAASWAAAEZAAABHMAAARfAAAEkQAABJsAAARGAAAIeAAAEF8AABBzAAAUZAAAGFoAABxGAAAcPAAAJDwAACg8AAAoQQAALDwAADQ8AAA4myAAOIIYADw8AAA8PAAAQGkAAEhVAABIUAAATDcAAEw8AABQPAAAVL4AAFjXAABczQAAXF8AAGBLAABgPAAAaDcAAGxfAABsSwAAcDwAAHBQAAB0SwAeeJYAWny0AJaA5gCWgPAAloDrAHiA0gCCgFAAKIClAACAfQBQgM0AWoDhAG6A3ACMgOEAjIDmAHiA4QBugOEAboDNAFqAzQB4gJYAZIBfAGSAZACCgIwAgoCCUACAS6gAgJHAAIDNiACAoBh4gIeojIA86IKAPNAAgDfYMoA3eBSAPFgAgFVgAIBGSACAVQAAJEZYAAQ8+AB8S8BkgF/QAIBf4ACAqoAAgJYAAIBuiACAzaAAgLkgAIDDkAB8jPgAdHOoAHRpoABwUIgAbFVIAGigGABoeDAAYF8AAFxQAABYWgAAWIcAAFBzAABMjDAASGkwAEhBMABAUAAAPKCAADxfkAA4S3gANFA4ACxaMAAsbiAAKEZQACRGGAAcXwgKHHgAABiMAAAEUAAAFGlgABBkYAAIPCgACEYoAAQ8IAAEMkAABEYQAARBAAAEQQAABEsAAARGAAAEUAAABFAAAARGEAAEUCgABFoAAARaAAAEQQAABDwAAARGAAAEQQAABIcAAARfAAAEbgAABGQAAARaAIIEcwAABEsAAARVAAAEVQAABG4AAARuAAAEeAAABIwAAAR9AAAEhwAABIcAAARzAAAEbgAABGkAAAhpAAAIXwAAEGkAABBuCAAUVXAAFG5wABiWSAAYfQAAHFUYABx4QAAkabAAJF+gAChLGAAoQQAALEsAACw8AAA0NwAAJDdgAAQ3+AB8S8AAgDzQAIBfyACAZMAAgG4wAICbqACAyOAAgJFIAIBzqACAgvgKgHPwAIBf0ACAUPgAgF94AICHiACAadgAgFpYAIBVIACARkgAgHgQAIBzIBSAyLgAgHPYAIBk0ACAXzgAgILAAICg+ACAeNAAgH3YAIBa2ACAS4gAgGTwAIBVoACAfbAAgG6gAIB4MAAESzAAYEHQAIBa+ACAVcgAgEbIAIBayACAX+AAgEZoAIBkmACARqAAgEaYAIBfiACARoAAgFqAAIBQgACARsAAgEFgAIBaWACAPFAAgDw4AIBVAAB8WogedKWgAHRfeABwbnAAcFB4AGxQkABoZEAABEYYAGBVIABgUEAAXG4wAFxpMABYVWAAWIeYAFBaOABQbgAATFpYAExLcABIQTAASFAoAEBaKABAQRgAPF8gADxQMAA4WtgAOFX4ADRGiAA0VQgALFoIACxBGAAoNxAAKEYIACQ8CAAkRgAAHEYAABw3AAAYNwAAFDJgAAQyyAB0RrgAgFXIAIBQ0ACAPMAAgEtAAICH8ACAqtgAgH2YAICC+ACAlvgAgIKYAIBzuACAX9gAgHhgAICMgACAX9AAgEFgAIBVgACAUOgAgF9gAIBVSACAuegAgH3gAIBLwACAczAAgIeYAIB9yACAadgUgJHwAIBa8ACAWogAgGn4AIBf+ACAc8gAgFrgAIBLUAAEN8AAaEGgAIBGsACARvgAgEb4AIBL+ACAWtgAgEtgAIBVyACAUOgAgFDoAIBLwACAUNgAgDzwAIBLuACAVfgAgFr4CoBa+ACAbvAAgG6gAIBQSACAS7gKgKroAIBu+ACAlvgAgGTQAIBQ+AB8S2gABDeYAIBkwACAUNgAgHjIAIBp0ACAX9AAgHj4AIBVgACAVYAAgDyoAIBL+ACAMtAAgFXQAIBQ0ACAS7AAgGTIAIBkyACAWsAAgGS4CoBQsACARrAAgFWwAIBLuACALagAgEGwAIBGqACAPJAAgEZoAIBQSACAQQAAEDc4AAQy4AB8RuAAgEHwAIBQ8ACAX9gAgF9wAICvoACAWpgAgGSoAICW8ACAc/AAgG6QAICCwACAZMgAgFVoAIClcACAZPAAgFp4AIBacACAUNAAgEu4AIBLSACAkcAAgH3IAIBugACAVQAAgF8oAIBkQACAWkAogIJIMoB9UACAfTgAgHNoCoCM6ACAtMAAgGTwAIA8qAAEVfgAbEu4AIBk+ACAVZgAgDzwAIBB+ACAS7gAgFrgAIBV0ACAUFAAgIyQAICRcACAN4AAgFrgAIBQSACAWpAAgG6YAIB9oACAjKgAgG7YAIBfYACAWmBagKB4AICqcACAyNgAgGnYCoBf+AB0UMAABEvIAIBL8ACAaaAAgIyoAICCuACARqAAgFCoAIBzgACAZPgAgFDAAIBL2ACAWvAAgEb4CoBL+ACAS6gAgGngAIBfyACAacgAgFrQAIBk0ACAZNgAgGTYKIBV4B6AS+AAgEvwAIBQ8ACAWvgAgFr4AIBasACAQQgACDJQAARG+ACAN+AAgDz4AIA8+ACAVfgAgFpoAIC+AACAaQAAgJGgAICv+ACAWvgAgGSIAIB9iACAbqAAgHMwAICMsACAWsgAgFowAIBfgACAS8gAgEa4AIA8WAqAqvgAgHO4AICCMACAX1gAgF+IAIBagACAVVBGgJsAAICCAACAfQAAgF8QAIB4sACAyNAAgFD4AIBBoAAERvgAcEHQAIB4wACAeNAAgHj4AIBQ6ACAUFgAgFXwAIBf6ACAVVAAgGnwAIBzuACAQSgAgF9QAIBaAACAeAAAgIwAAIB4kACAgvgAgIL4AIBfuACAWhAygKAAAIDNAACAyGgAgH34AICM+ABsVbgABEb4AIBVoACAglAAgKAIAICCEACAXwgAgF8QAIBuaACAZKgAgEboAIBQgACAc1AAgFqIAIBfmACAZEAAgF+IAIBpQACAaSAAgIIoAIBpMACAfbAAgGTgAIBVQACAVUAAgFWYAIBfiACAc4gAgH3IAIB9yACAQSAABEFQAARG8ACAQeAAgEv4AIA8+ACAN/gAgEGAAIDIQACAWggAgGmIAICH4ACAX/gAgF94AICMqACAm9AAgHNAAICbMACAjEAAgFoYAIBziACAX9AAgEugAIBQIACAkXgegGS4MoBkuACAgpAAgIL4AIBV+ACAWogAgKogAIBzMACAbgAAgHMAAICgMACAjFBQgHNgAIBVuAAERuAAdF/4AIB4+ACAgtgKgJH4AIBa4ACAUGAAgFX4AIBL6ACAS0AAgEa4AIBB6ACAWlgAgEsAAIBLAACAVQAAgIwAAICvaACAqqAAgIKgAIBfiACAWlA8gM1wAIDcOACArzgAgKrYAICM+ABoWsgACEb4AIBf+ACAbtAAgJF4AIB4AACApSgAgIcYAIBaAACAWngAgEvQAIBfcACAggAAgHgAAIBfAACAaQAAgGQAAIBaAACAqggAgK8AAICRAACAc1AAgHhoAIBpCACAWgAAgG4AAIBaOACAWsgAgGToAIBa0ACAQSgABEZYAAQ30ACAQcgygDL4AIBL8ACAPNgKgEuoAICg4ACAaWAAgG4QAICHOACAaWgAgGQoCoCbqACAgvgAgGlYKIB9AACAVQAAgFVAAIBz4ACAafAAgEu4AIBfEACAqgAAgG5wFIBz+ACAZKgAgIKYAIBQqACAWmgAgKXAAIB4wACAgiAAgLkAAIDcAACApQAygGQAAIBVcAAEUHgAfEF4AIBp0ACApeAAgKD4AIBV2ACAVVAAgFDAAIBauACARigAgHhAAIBzSACApQgAgGQAAIBGAACAUAAAgHMAAIBVGACAX8AAgGn4AIBVuACAX6gKgMP4AICWcACAtIgAgLngAICC8ABgVcAAFEbIAIBL8ACAaeAAgHiAAIBpeACAh8AAgHi4AIBLcACAQYgAgDLgAICMkACAjAAAgIcAAIBVAACAVQAAgEsAAIBaMACAoLBagKWYFICHaEaAm3AKgMNwAIC5YACAqhgKgG4AAICWKACAm8AAgKD4AIBuwACANyAABDx4AARV+ACAQdAKgEb4AIBk+ACAS/gAgGmQAICR4ACAaYAAgH2QAICRyACAh5gAgH2wAICluACAoHgAgJEoCoCgAACAjAAKgH0YPICleACAjPgAgFXIAIBkMAqArwAAgGQwAICCcACAeNAAgIf4AIBL+ACAX4AAgJbYAIBu0ACAgjgAgKAAAICRAACApQAAgGQAAIBaGAAES8AAgEboAIBkuACAtLgAgKDIAIBauACAVWAAgFX4AIBa0ACASygAgG4AAIBpAACAh0AAgG6YAIBakACAZIAAgHiQAIBfcBSAboAAgGnAAIBaiACAX1gKgM1oFICqQACAtIgAgKXoAICC8ABcS3gAGEF4AIBpgACAfVAAgIIgAIBamACAZOgAgF/4AIBQeACAQRAAgDJoAIB9SACAhwAAgJEAAIBaAACAXwAAgEsAAIBaUACAoPAAgJH4AIA8mACAWvgAgILwAICR+ACAglgAgEsAAICCMACAkcgAgH3gAIBVuACAQRAABEZoAARGuACAUNgAgDz4AIBa+ACARvgAgFWIAICW+ACAbvgAgGm4AICH+ACAWvgAgEa4AICC0ACAZPgAgHNgFIDSAACA5gAAgGQAAIC0qACAbugAgIKoAIBuCACAuYAAgKWgAIBzMACAgtAAgGTwAIBu+ACAWoAygKVIAICCOACAZAAAgGRgAIBGiACAlmAAgEZoAHxQqAAERsgAgFWAAICMaACAZBgAgIIgAIBaIACAWiAAgIxgAIBzYACAbgAAgGkAAIBpAACAWlgAgGT4AIBa+ACAX8gAgGnwAIBf+ACAZKgKgIf4AIBf0ACAWjh4gNwAgoCMgACAqvgAgH34AIBa6ABYWsgAHGSoAIBQUACAggAAgIIAAIBfIACAbngAgGS4AICMUACAcwAAgDwAAIAyAACAUAAAgIcAAIBkAACAXwAAgJYAAICvcACAufhkgKD4AIA3eACARnAAgGmAAIBpkACAWjAAgDcAAIBfKACAabgAgHjYAIBpsACAQQgABDxwAAQ3+ACALfgAgEFwAIBB4ACAN/gAgDyYAICb8ACAePAAgIegAICMwACAS/gAgFXYAICHsACAaYAAgG44AIDcAACA6wAAgG4AAICvmACAX+AAgFCoAIBaCACAr6gAgIzYAIBpQACAbsAAgF/YAIBGsACARtAUgKrwAIBaUACAUDgAgGS4AIBQ+ACAbpgKgFDIAHRGuAAEWvAAgEbYAIBpOACAmwAAgKoAAIB4AACAggAAgJEAAICWAACAggAAgGkAAIBkOACAVVAAgGlgAIBkYACAbmAAgHOQAIBVqDKAabAAgIL4AIB44ACAeDh4gNcAeIB4eDyAoPgAgF/gAIBLuABQVcAAJFXwAIA3kACAgiAAgH0AAICHAACAkQAAgHgYAICWCACAc3gAgEF4AIA3KACASwAAgIcAAIBuAACAXwAAgM0AAIDDKACAjHAKgKXQAIA8sACAZBAAgJYYAICbEACAfQAAgFUAAIBGIACAVcAAgJv4AIBpsACAQQgABEZYAARL+ACAMrgAgDyoAIBGsACAN7gAgEZYAIClwACAkdAAgGSAAIB4kACAWrgAgGTIAICR+ACAfYAAgHhAAIDIaACA0ngAgH04AICqYACAX5gAgEuAAIBfOACAuWAAgG5YAIB4UACAZNAAgH3wAIBV4DKAX7gegIzIAIBzSACAX9AAgHjIAIBVeACAh8AAgFWgAHBQsAAEPPgAgFDIAIBpKACApQAAgIcAAIBaAACAXwAAgJsAAICHAACAbgAAgFAAAIBGoACAUPAAgEHIAIBQWACAUPA8gG7oUIB98ACAkdAAgIfAAIBuwACAbiBugNIAboBuSHiAeIAAgKB4AIB4QABMVcgAKEG4AIBL4ACAaUAAgHMAAIBpAACAggAAgIcAAIBaMACARtAAgDz4AIBVUACAPAAAgKAAAICvAACAZAAAgJEAAICCYACAffgAgJbIAIAysACAS7gAgF+4AIBLsACAUCgAgFoAAIBzSACAZIAAgIz4AIBuuACARhAABEZ4AAQ8+ACAUPgAgDf4AIA8+ACAUPgAgEFwAIDIwACAjJgAgJbgAICq+ACAX/gAgGnQAICl8ACAjPgAgGRwAICbuACAZPgAgGlwAICCiACAX/gAgFp4AIBakACAvvgAgH34AIBL8ACAZLgAgJHYAIBk2CiAX4BQgHMgAIBQOACAWrgAgGnAAIBVeACAffgKgFXIAGxLoAAEX+g8gFWIAIB9EACAbgAAgIcAAICgAACAggAAgIwAAIB4AACAeAAAgH0AAIB9eACAUKAAgF+gAIBVUACAacAAgHPIAICCyACAoGAAgILIAIBayACAWihkgLkAMoB9IDKAjJgAgJaYAIB9eABIS/AALFWoAIBVuACAoFgAgIwAAIBkAACAWgAAgF8AAIBVMACAQdgAgDzwAIBLUACASwAAgG4AAIBaAACAWgAAgF8AAIBfSACAc/AAgJv4AIA36ACAPOgAgDzgAIBB0ACAQTAAgFUAAIBziACAafgAgFr4AIBQuACAQRgABDyIAAQy+ACAN/gKgDf4AIA3+ACAUPgAgEZoAIDD8ACAbvgAgGngAICl+ACAVfAAgFqICoCvyACApfgAgEtYAICCmACAadAAgGlYAICHkACAUPgAgFqoCoBkeACApbgAgF+4AIBQwACAX8AAgKDoAIBQ+ACAULAKgHMwAIBaKACAVXgAgHNQAIBaUACAh8AAgFrIAGhVyAAERvgAgFCQAICHAACAbgAAgJYAAIB9AACAfQgAgIcAAIBfAACAZAAAgG4AAIBuAACAVQAAgFUAAIBVaACAVfgAgG7oAIC0uB6AuSgAgH1AAIBVQACAZAA8gMMAAIBzUACAgsAAgH3gAIBpuABAS+AANEvQAIBk+ACAh4AAgIIAAICMAACARgAAgFAAAIBLCACAPGgAgDdwAIA3GACAQQAAgH0AAIBaAACAXwAAgF8AAIBkWACAeKgAgJa4AIA8yACAMrgAgDdYAIA8OACANwAAgFoAAIBaYACAX5gAgEv4AIBGwACANxgABDyYAAg8+ACAKPgAgEa4AIBG+ACAPPgAgEFwAIC+qACAeLgAgG7QAICC8ACAQfgAgEt4AICWiACAgogAgGQ4AIB4iACAUMAAgGlQAICguACAkfgAgG6QCoB9kACAm/gAgGn4AIBakACAeNAAgJbgAIBG+ACAVdgAgKDQAIBQyACAVfgAgFrgAIBaQACAjNgAgFDIAGBQyAAES/gKgF9gAICHAACAkQAAgM0AAIC0aACAr6gAgL6gAIBkGACAZEAAgGSgAIBaoACAVSgAgG4AAICWUACAkagAgGnAAIClqEaApcgAgIfgAIBksACAhxAAgNwAAICCaACAgvgAgIL4CoB4yAA4UOAAOFD4AIBVyACAeDgAgHgAAICRAACAQQAAgF8AAIBkAACAUAAAgDcAAIA3AACAXwAAgG4AAIBfAACAWgAAgGQAAIBkcACAffg8gG7oAIAyqACALfAAgC2wAIAtCACALQAAgF8AAIBQgACAZJgAgGT4AIBuwAB8RiAABEaQABBB+ACAPNgogEbQAIBGyACAS8gAgGlYAIC+4ACAgvgAgHNgAICH+ACAX8gAgF/YAIB9+ACAc/gAgFp4AIBuyACAUPgAgF94AICbgACAoPAUgFqgMoB4mACAr/AAgHjYAIBk2ACAbrgAgHjIAIBV8ACAVdgAgIzgAIBQ2ACAWrgAgF+wAIBkQACAgugAgEu4AFxVuAAES+gAgFpYAIB4AACAkQAAgMMAAIDNeACAw/AAgLTIAIBfIACAWlAAgGn4AIBp4ACAVVAAgGlAAIB4aACAfcgAgH3IAIDNsGSApcAAgIKwAIBkkACAfQgAgNwAAICgKACAfWgAgJvwFICCqAA0S/gAQFX4AIBQiACAeAgAgFAAAIBkAACAWgAAgGkAAIB4MACAeIAAgEGAAIBQUACAcwAAgF8AAIBaCACAXwgAgG4AAIBuIACAglgAgIxIAIBQKACAPHAAgDdgAIA3WACAQZgAgH2AAIBzuACAbvgAgHPwAIBpqAB0UAgABDeYABQ8+ACAPPgAgFD4AIA80ACAUDAAgHgAAIDNiACAlpAAgHMwAIB4cACAc1gAgG6wAICR+ACAVcgAgHhgAIBpqACAVdAAgGRYAICRkACAbvgAgFqgKIBkMACApZgAgGnQAIBVUACAZNgAgIzYAIBa4ACAVfgKgHP4AIBQ6ACAUPAAgGSQAIB4UACAffAAgGSoAFhL0AAIUNAAgFBAAICWAACAmxAAgHNgAIBaUACAWlAAgJtIAIB9AACAbkAAgGSoAIBaeACAX/AAgFWoAIBVaACAVdAAgJvQAICHuB6AgvgAgGngAIB4UACAmwAAgMgAAIC+KACAlnAAgJvYAIBuwAAsRvgASEvwAIBzSACArwAAgJEAAIBVAACAhwAAgIcAAIBVWACAWvgAgFD4AIB9iACAggAAgF8IAIBVmACAZKAAgHiIAIBpeACAgogAgLl4AICgUB6AqnAAgH1gAIB4eACAePgAgFD4AIBpuACAN9AAgJHYAIBakABwPAAABDyoABha8ACAKPgKgEvQAICMwEaAX7gUgFBYAIDI2ACAkfAAgFBQAIB4eACAWnAAgFXgAIB46ACAWvAAgFBYAIB9aACAVSgAgG4AAICRcACAX/gAgF+QCoBVKACAh6AAgG6oAIBkWACAgpgAgIyYAIBfqACAc8gAgG7gAIBByACAUOAAgFXAAIBfSACAkegAgHigAFBQ0AAQQfgAgFC4AICqoACAm2gAgHj4AICC6ACAeEAAgMgAAIB9OACAX4AAgGloAIBfcACAafgAgEugAIBaUACAZCgAgJYwAICMaB6AoPgAgHOYAIBpAACAXwAAgM0AAIC5aACAr/gAgIfIFIBauAAoRvgATGngAIBfQACAhwAAgIwAAIBkAACAkQAAgJEAAIBVKACAX3gAgGmAAIBfUACAWgAAgFAgAIBQwACAfcAAgFrAAIBVqACAX/gAgGT4AIBVmACAoPgAgKr4AIBVsACAVdgAgEbQAIBfmCiAbqgAgEv4AIBBkABoSwgABDyoABxu4ACAPPgAgFqgHoCH+ACAVfgAgEZgAIClYACAaWgAgFqgAIB9+ACAZMAAgFqwAICH+ACAZLgAgFqwFICb8ACAeGgAgIc4AICMYACAeHAAgFVIAIBLQCiAvuAAgHjQAICCgACAqvgAgHPoAIBV0ACAWvgAgFr4AIBLyACAUPgAgFDIAIBauACAm9gAgF+QAExV0AAUWvAAgEv4AICR+ACAc/gAgHiYAIBzoACAeDAAgNIAAICbcACAgvgAgH3YAIBkyACAeOAAgFD4AIBpiACAbigAgH1AAICbWACAh6gAgGl4AIBaAACAZAAAgKoAAICMWFCAkcgAgFroAIBBuAAkQfgAUF/IAIBVcACAXwgAgH0AAIB9AACAoCAAgJEAAIBVAACAZAAAgFoAAIBVAFCAWgAAgFoAAIBfOACAaUgAgFA4AIBQOACAS2gAgFV4AIBfYDyAlqBGgKqwUIBzkACAc/gAgHPIAIBuyACAkegAgEbwAIBBiABgQTAABDzIACh4yACAX5gAgGSIAICH+ACAS/gegFBgAICvkACAXxAAgG5wAIB4wACAWogAgFpgAICMwACAc6AAgIJQAICRmACAllAAgIKAAIC0+ACAc5AAgEFIAIBkSACAvlgAgH1QAICRUACAm8gAgJHQAIBpuACAZLgAgEHAAIBLsACAQZgKgDeIAIBViACAqvAAgGSIAEha0AAYRuAAgF+gAIBzoACAfaAAgHiQAIBukACAkZAAgIKAAICMeACAfYAAgGToAIBusBSAaXhagH1gKIBzgBSAh9AAgJu4AIBpuAqAh7hugIKQAIBfWACAaWBugMOAboC+WGSAw1AAgH3wAIBpsAAcRvgAWFX4AIBV8ACAaYAAgGlwAIBpeDyAfcAAgIeAAIC0aACApYgAgF9YCoBQEEaAS0gAgFpoAIBuUACAc3gAgIKgAIB9kEaAbogAgFpwAIBQSFqAX5gAgG6YAIBaaACAX1gAgJZIAICbUACAlqgAgHP4AIBLeABYRjgABEbgACxp+B6AS6gAgIJYAICRqACAX6AAgF8wAIC+yACASygAgGQAAICHIACAaQAAgGQ4AICW2ACAgogAgH1wAICH8ACAgnAAgKCQAIDD+ACAh/gAgEaAAIBzsACAm/gAgGn4AIBz8ACAfeAAgHjYAIBVyACAVfAAgFX4AIBL+ACAQfgAgFr4AIBa2ACApcgogFpAAEBL4AAcVfgAgFrYAIBp2ACAePAAgIL4AIBp2ACAZPAAgGnQAIBuyACAafgAgGToAIB9uACAZOgAgG7wAIBzuACAqvgAgJG4AIBVmACAZPgAgG7YAIBkiAqAWqgUgJb4AICH8DyAjPAAgIzwAIBzqAAYS/gAXGSoAIBVqACAZPgAgG6oAIBa2ACAc/gAgFX4AIB9uACAh/gAgGmQAIBLiG6AUPAAgF/4CoBkoACAafgKgH34AICMyACAbvgAgFD4AIBfmACAafgAgIL4AIBfkACAX+gAgKDYAICMmACApbgAgGnwAIBQcABMS0AABEbgADha6ACAS4AAgH1wAIBk+ACAVeAKgFA4AIDDgACAeBAAgJYgAICMeACAkXAAgIwQAICbQACAjCgAgIdIAICWkACAr1AAgJaQAICloACApcAAgH14AICHoACAjIgAgGmIAIBpiACAVUAAgFBAAIBLOACAVVAAgGloAIBfoACAWqgAgFqwAIBG4ACAUJAAgEtIADxB0AAkVdAAgFV4AIBpYACAffAAgIKoAICgcACAm1AAgG6YAIBfYACAZGgAgG5gAIB4UACAX2AAgG5oAIBfgACAeLgAgFXAAIBk0ACAVfAAgFVgAIBaSACAVegAgG7AAIBQyACAUNgAgFrgAIBpoAAURtAAYFXYAIB4oACAS3gAgFCoAIBa2ACAc2gAgHhwAIBkWACAaXAAgL5IAIBasGSAUPAAgFWAAIBfoACAaagAgFqQAIBVeACAWpAAgFqIAIBVYACAaYAAgGSAAIBfqACAacgAgF+wAIBagACASzgAgH1QAIBQIABIWkAABDfgADxa+ACARpgAgFpwAIBGuACAQXgAgF8IAIC+AACAWgAAgGloAIB48ACAX9gAgFAwAICCAACAVQAAgHOIAIBk+ACAbpAAgG7wAIB42ACAkfgAgHOAAIBz+ACAeNgAgHP4AIBu8ACAeNgAgIzYAIBp4ACAadgAgGTQAIB4uACAgvgKgIf4AIBLqACAUPgAgFCIADhG+AAoRvgAgFVwAIDXWACAqnAAgF+AAICCcACAcwAAgHgAAIBucACAfdgAgJbIAICggACAjMAAgIzIFICWMACAr7AKgJagCoCRmACAkdAAgJFwAICCeACAc/AAgJbIAIBfyACAaZAegFpQAIBfmAAMRvgAaGSQAIBukAqAjBA8gJsgAICbMACAoAAAgJYAAICRAACAkQAAgKoAAICCQACAh2AAgLkQKIC0MB6Ar7AAgJuwAIBQuACAUKgAgF+4AIBfiAqAh5gAgJaQAIClUAqAjGgAgGQ4AIBkIBSAZIAegH2IUIBuOAo8UEgABEvYAEhQwACAUMgAgH14AIBQ8ACAS7gAgFowAIDDAACAVQAAgF+AAICR8ACAZNAAgEYoAIBfAACASwAAgHNQAIBpoACAZHAAgHOoAIBu0ACAc8gAgHN4FIBzoACAafgAgGTwAIBfsACAX6gAgF/IAIBk0ACAaeAAgFrgAIBfwACAc5AAgIf4AIBL4ACAWvgAgFWAADBL+AAsVeAAgF/gAIDIuACAm/gAgGn4AIBzuACAaXgAgG54AIBpeACAbsgAgF/YAIBa8ACAbsAAgH3IAICMqACAjNgAgGTIAIBk8ACAWvAAgFXIAIBzcACAeMAAgH2oAIBawACAaZAAgEvwAIBfqAAES/gAbGTAAIBuwACAeCAAgHMAAIB4AACAaQAAgGQAAIBpAACAZAAAgJEAAICCMACAjIgAgOtYAIDrOB6A69gAgK/4AIBa2ACAPPgKgFD4FIBkwBSAh/gAgH34AICCgACAh/gAgG7gAIBViACAacAAgIf4AIB9WAA4X1gABEv4AExQ4ACAVaAAgHiACoB94ACAWvAAgFVIAIC+AACAmwAAgKB4AICMyACAaagAgG4oAIB4AACAUAAAgGQAAIClAACAkQAAgIJgAICb+ACAgvAAgFCYAIBz6ACAc6gKgG6gAIBkmACAX4gAgH14AIBVOACAWjgAgFBAAIBpkACAkfgAgIK4AIBpcACAjJgAgEFoAChLyAo0RtgAgFDYAIBfoACAadgAgG7IAIB9WB6AeNA8gIz4AIBQ4ACAafgAgJH4AICRyACAZHgAgF/YAIBpmACAgtgAgH3AAICC4ACAafgAgFXIAIBzmACAgvgAgG74AIBf2ACAePAAgF+oHoBkqAAEQfgAdFpwAIBfMB6AkQBagG4AKIBfAACAaQAAgGkAAIBuAACAbgAAgFUAAIBzWAqAafgAgG6IAIB4AACAuUAAgIxwAIB9cACAgtAAgG6AAIBfeACAjIgAgH2YAICWWACAc5gAgGmoAICC+B6AjNh4gFrgAIBfOAAsX2AABEb4AFRa6ACAS8AAgF8oMoCbQACAh1AygJEAAIC+AACAaQAAgG44AICCiACAWngAgGQIAIBuAACAUAAAgGkAAIBzAACAcwAAgII4AICv0ACAgvgKgFqoFIBp+ACAc+AAgJHgAIBV6ACAWsAAgGT4AIBkgACAVQAAgGQAAIBkWACAfYgAgG7wAIBpiACAfcAAgFBwACRQ6AA4QdAAgFXQAIBfuACAbvgAgGTIAIBucACAZGgKgIeAAIBQgCiAaagAgIfAAICHeACAZMgAgG6wAIBpkACAc8gAgGnoAICCyACAWsgAgFWwAIBkmACAbvAAgHPwAIBLuACAUJAAgHOIAIBpqAAES/gAfFVwAIBaKDyAjAAogHgAAIBfAACAggAAgIIAAIB4AACAaQAAgFUAAIBVEACAZFgAgF8wAIBaAACAggAAgHMAAIB9AACAhzgAgGQYAIBfAACAuXgAgMioAIDDeACAlgAAgHiIAICb+ACAh/AAgEvAAIAtIAAkQWAABGT4AFxp2ACAS9gAgHOgCoC5AACAwwAAgKoAAICgSACAXwAAgGlgAICg+ACAeMgAgHMgAIBkQACAWigAgG4AAIBzAACAggAAgKA4AICH4ACAZPgAgFqoAICC+ACAbvgAgF/wAIBk6ACAVagAgGSAAIBuMACAVQAAgH0AAIBpYACAgvgAgGT4AIBL2ACAbvgAgFB4ABxG+ABAS8gAgEvgAIBpuACAbugAgHPwAIBfeACAfdAAgHP4AIBk0ACAX/gAgGn4AIBQmACAbvgAgF/YAIBk0ACAc+gAgGlgAIBzUACAbuAAgILIAIB9iACAoMAAgFrAAIBQoACAVXgAgHP4AIBLsAAEQcgAgG7YHoBfoB6AmwAAgH0AAIBfAACAmwAAgLkAAIDNAACAyAAAgF8AAIBQAACAXwAAgFAAAIBQAACAaQAAgJEAAICCAACAbgAAgFoAAIBVAACAeJgAgFrwAIA8kACASwAAgFB4AIBLsACARuAAgEbwAIA8UAAcN2AABFD4AGRV8ACAUNAAgF+YAICqAACA0gAAgKUAAICvqACAbggAgGlgAIBuwACAaagAgF9IAIBu4ACAWsAAgHggAIBLAACASwAAgGlQAICW8ACAafAAgF+oAIB48ACAbvAAgIz4AIBf+ACAS6gogF8AAIBpAACAXwAAgG4AAIBuWACAh7gAgFqoAIBL8ACAafgAgFp4ABhL+ABIS8gKgEbgAIBfwACAc7gAgH1gAIClcBSA1/gAgKqgAICMiACAjJAAgHP4AIBkmACAkYAAgK9gHoCvuACAc8gAgFBYAIClUACAfdAAgG7QAIBuqACAqsAAgHOoAIBk8ACAWqgAgFr4CoBVyAAES/gAgH3gAIBVqACAbggAgIIAAIBzAACA1wAAgOYAAIDNAACAqgAAgF8AAIBfAACAbgAAgFAAAIBQAACAggAAgL4AAICqGACAeJAAgFqAAIBVUACAbpAAgFWgAIBVeACAbmAAgG5gAIBkUACAh9AAgGTgAIBkOAAUX2gABDzwAGxV0ACAQXAAgG4YAIC5AACAzQAAgKoAAICvaACAXwgAgHNgAIBu8ACAWsAAgFBoAIBf+ACAVaAAgIIYAIBLeACARnAAgG5AAICMyACAX5gAgFWoCoBu8ACAZPgKgG74FIBp8AqAS2AygGR4AIBumACAVVgAgFWIAIBfsACAjLgAgGTIAIBB2ACAS/AAgEtwABRQ+BRMUMgAgDfwAIB4uACAc/gAgHioAIC5mFCA0sgAgKroAICbuACAgoAAgK/QAICWeAqAoPgAgJaYMoCq2ACApZgAgIdAAIC+KACAkTAAgHNIAIB4uACAoKgAgGnAAIBQ8ACAUKgAgF/4AIBQmAAERsAAgGSIAIBpeDyAlohugIKIgoBkOACA1wAAgOYAAIDcAACArwAAgGQAAIBkAACAeAAAgFUAAIBQAACAfQAAgMgAAIC5KACAc9AAgFq4AIBpmACAbvgAgF/4AIBaqACAZPgAgG74AIBkuACAePgAgHPIAIBaIAAIaWgABFX4AHRQ+B6ARtAAgG5QAIC0AACAzQAAgJYAAICquACAWqAAgG5YAIBp4ACAZMAAgHNoAIBkuACAVZAAgHhAAIBQ4ACAWtAAgH1wAICR+ACAZOAAgGTACoCl4ACAaYgAgHOQAIBBmACARkgAgFqIAICRyACAjHAAgIKYAICH6ACAX/gAgEv4KIBB8ACAS/gAgEGAABBB+ABQUPgAgFDQAIBpoACAfcgAgG7YAICgyACAc5gegHhQAIB9QACAkYAAgKDgAIBzeACAqmAAgNd4AIDD+ACAr9gAgHPgAICCyAqAfYgAgIzwAIB9wACAm/gAgHP4AIBV+ACAULgAgGT4AIBfuAAEQeAAgGmYAICqqACAr/gAgIL4AICWYAqA1wAAgOYAAIDhAACAuQAAgGQAAIBpAACAeAAAgFAAAIBVAACAhwAAgJYAAICMAACAaWAAgFVQAIBfSACAaXAAgFW4AIBayACAZIAAgG6IAIBpiACAc6gAgEGwAIA3GAAEQXgABEv4AHxQoACAX9gAgH04AICvAACA9QAAgOYAAICqwACAUKgAgF9QAIBfwACAc6gAgHhwAIB4+ACAZKgAgHNQAIBk0ACAVbgAgIIoAICRYACAeIAAgFrAAICRyACAX/gAgG74AIBLiACAUAAAgFAgAIBpyACAX9gAgGToAIBp6ACAQXAAgFBwAIBVcACAVdAAgEF4AAg86ABYN/AAgEvAAIBfwACAabgAgGSIAICMgDKAltgAgGRgAIBfoACAeNgAgGRoAIBaOACAqlAAgOE4AIDheACAm+AAgGnoAIB48B6Ac5gAgIfQAIB4yAqAoPgAgFr4AIBfmACAZPgAgGT4AIBByAAEN9AUgF/4AIBuoACAlsgAgIy4AIDXKACA0gAAgNIAAICqAACAmwAAgGQAAIBpAACAfQAAgFUAAIBVAACAggAAgF8AAIBfAACAZAAAgFUAAIBagACAeMAAgF+4AIB4yACAkdAAgLSQAICC+DyAqvgAgGSoAIBGCAAEZJAABEv4AIBfyBSAX5AAgIwAAICbAACA+gAAgOYAAICqoACAaYAAgGngAIClyACAm4AAgJGoAIBk+ACAbrgAgIxIAIBfyACAVagAgH2gAIBz0ACAX+AAgFrACoCH0ACAWugAgF+YAIBQsACAS5AAgFCIAIC5eACAtLgAgKrwAIB9+ACAZMgAgJv4AICM2ACAgpgAgFBwAAQ82ABcS7AUgEvoAIBpyACAWtgAgF/4AIBuoBSAePgAgGT4AIB9sACAc/AAgGl4AICC4ACAZPAAgIeQAICWIACAjEAegIJAAICCSACAeKgAgIL4AIBzoAqAkbAAgEGwAIBaiACAc7AAgKrgAHxk4AAERtAKgGnQAICguACAr/AAgH3IAICgMACAuTAAgLQwAIBfAACAbgAAgGkAAIBpAACAhwAAgF8AAIBkAACAhwAAgFUAAIBVAACAaQAAgF8AAIB4oACAffAAgFXgAIBkyACAgtgAgG74AICCmBSAqvgAgEuQAIBBAAAEUKgABHP4AIBV+ACAVZgAgFUAAICCAACA6wAAgOEAAICl2ACAUKgAgFrwAIBz2ACAkZgAgKr4AIBu+ACAWqgAgIJgAIBp+ACAc8gAgIegAICH4ACARtAAgGnQFIC5wACAVeAAgF+AAIB4qACAjOAAgILoAIBViACAgqAAgJawAICRuACAm7gAgLTgAICl8ACAloAAgEZ4AARByABgVbgegEbAAIAygACAX4AAgHN4AICCuACAh/gAgFDoAIBa2ACAjPgAgHPgAIBk0ACAoLAAgJtwAIC0yB6AkYAAgJEAAIDcAACAjDgAgH1YMoBpyACAm+AAgF/gAIBVkACAX7gAgFr4AHRLuAAEN8AAgFrQAIBVyACAc/gAgGSQAICv0ACAZNgAgF+4AIBVQACAX0AAgFVAAIB9QACAh4AAgG6AAIBpSACAh1gAgFVAAIBVGACAmwAAgJsAAICqMACAfVAAgGRYAIBpMACAgkgAgFWIAIBV+CiAacBQgEtoAIBBAAAEUIgABF/4AIBQyDKAZIAAgF8AAIB9AACA1wAAgNcAAICl2ACAS8gAgF/oAIBu4ACAjIAAgIeoAIBkkACAaXgAgH1AAIB9kACAfYgAgKBQAIDI2ACAc6gAgGSYAICb+ACAUFgAgG5oAICbuACAqvgAgG74AIBkoACAkegAgFXwAIBu0ACAeNAAgFW4AIBp0ACAgpgAgEaIAARB+ABoVdAAgEH4AIBBiACAeOgAgJv4KICCwDyAoJgAgFXIAIBfcACAfeAAgG7wAIBaUACA3PAAgIegAIB9+ACAjJAAgFA4AIBLOACAaTAAgFA4RoBV4AqAafgAgFX4AIBG+ACAVagAgFrwAHBLcAAEQYA8gEuQAIBkkACAaagogHh4AIC54ACAZNgAgFW4AIBQ4ACAZKgAgG7gAICgoACApfgAgHP4AIBpqACAffgAgFrgAIBVgDKAlnAAgLRgCoDNEACAkQAAgIIAAICHCACAhzAAgEtwAIBQqACAUPgAgFCYAIBBAAAEWpAABGn4AIBa0ACAZIgAgGkAAICgAACAzQAAgNcAAICb6ACAc5AAgHOIAIB4kACAUHAAgJb4AIBf+ACAVZAAgFrgFIBa8ACAbqAAgIx4AICH+ACAeMgAgFrgAIB9sACAUKgAgGT4AIBkqACAoPgAgKD4AICC6ACAc/gAgGn4AIB98ACAgvAAgFrgAIBa+ACAaXgAgEaIAARG+ABsVfAAgFrwAIBLuACAbqgAgIfwAIBpyACAX7gAgGQwAIBQuACAX/AAgFqgAIBV8ACAkegAgIdwMoCb8EaAWvAAgDe4AIBG2ACAS9AAgDxYPIBG6ACAUOgAgGTgAIBf+ACAS6gogFWAAGxL+B4IQcgUgFUoAICCcACAc7AAgJFgCoCluACAbqgAgH3APIBp6ACAVcgAgG64AIBkoACAZPgAgFroCoBfcACAh8AAgGT4AIBkeACAlvAAgIfoCoCHmACAm4gAgHggAIBkoACAZNgAgF/YAICHqEaAm+gAgEaIAHxGAAAERpgABF/4AIBBuACAh3gAgIIAAICbEACAvgAAgM0AAICvuACApXAUgIf4AIBz+ACAUJAAgKWIAIBz8ACAX5gAgF/QAIBawACAX8AAgJHQAICWyACAacAAgFrgAICRsACAS2AAgFCIAIBzgACAr/gAgJb4AIBk6ACAX8gAgIf4AIB98ACAePgAgFD4AIBG+ACAafAAgEGIAARVyABwVbAAgGmQMoA3+ACAS/gAgF/gAIBueACAkRAAgIIAAIBacACAbpAAgF/4AIBa+ACAbqAAgGlYAIB4sB6AVbAAgDKoAIA8yACARsgAgEFQAIBG8ACAafAAgF/wAIBfuACARqgAgGnoAGha+AAQN8AygEvAAIBpyACAeLgAgFpwAIB4sACAadgAgG54AIBf+ACAUKAKgHNQAIB96ACAX/gAgFq4AIBfEACAh0gAgFpYAIBuMACAaYAAgGSIAIBk2ACAoNgAgHM4AIBauACAWvAAgFroAIB98B6Am/gAgDygAHRGAAAERpgABFr4AIBa+ACApZgAgJtAAICWuACAkYAAgKp4AICq0BSAboAAgH34AIB9+ACAfZgAgJaIAIBfkACAbnAAgFowAIBkQACAWsgAgLn4AICRsDKAc6AAgIKIAICM4ACAc3gAgKCAAIC5iIyAw5gAgKqIAICbiACAltAAgH34AICb4ACAc/AAgF/4AIBa8ACAh+AAgEGgAARV+AB0UPgAgEv4AIB4yACAltAAgKqwAICRYACAjEAAgIxwAICHYACAoGgAgIyoAIB4oACAfWgAgH0oCoCCcACAjOAAgHhoAIBQIACAfSAAgIcYAIBuaACAeJAAgFCIAIBGgACAVegAgFDoAGBV+AAURsA8gFC4AIBayACAkfgAgG74AIBfqBSAVbAAgFCAAIBukACAeGgAgKAAAIBzSACAeLgAgHigAIB4MACAaSgAgF8AAIBaCACAhzgAgIdQAICRoACAeKAAgGQYAIBfKACAZFgAgFVIAIBaoACAZPgAgDeYAGw8AAAES6AAEGn4AIBkqACAX3AAgGlAAICWwACAkYAAgMPQAICg6ACAgogAgF/oAIBp0ACAc+AUgF+4AIB4yACAlsAAgG6YAIBu6ACAWrgAgGn4AIB4uAqAc5AAgFX4AIBuqACAeHgAgKD4AICCsACAbtAKgGn4CoBu+ACAeKgAgHj4AIBf+ACAZPAAgEbwAIBa+ACAWmgAgFCoAARB+AB8UPgogEbgAIBLsACAc7gygJvwAIBQ+ACARngAgF/4AIBQ+ACAZPgAgF/4AIBzaACApQAAgKpoAICg+ACAffgAgG5oAIBLiB6AULiCgFCoFICCQACAlnAAgGmgAIBk+ACAQfgAgFXwAFxVeAAYRmgUgGTYAIBfyACAbvgAgFX4AIBB4ACAWtgAgFqYAIB9iBSAkZAKgJuYAIClIACAlkAAgK9wAICR0ACAr5gUgLQIAICvgACAqtAAgLTwAICbcACAlgBQgJYACoClYACAjPgUgHPAAIBVqACAWrAAgJtQCmBuCAAEPKgAFF/4CoBGuFCAc2AAgIIAAIB9GACApRAAgMiIAICqyAA0jNAAOEb4lkBVyG5IWvgATFDoClBV4ApYafgKXFr4CmBa+ABoUOgAbF/QAHBuyAB0gvAAfHhwAICWaACAabgAgIf4AIB4+ACAZMgAgGT4AIBp4ACAX/gAgGTgAIBa+ACAX8AAgDzQAIBksB6AXzAAgEuwAARB+ACAS+AAgDfwAIBVqACAbtgKgHOoAIBL8ACAUNAAgFCoAIBfsACAbrAAgEvwAIBGwACAhzAAgJF4AIB44BSAX6gogDyAAIA82ACALdAAgC34FIB42ACAqtAAgGT4AIBV+ACAQfgAgFroAFRVQAAcQTAegFWYAIBkoACAeKgAgEugCoBawB6AeLgAgG64AIBp+ACAc8gAgHPgAIBuqACAgrAAgKr4AICR2ACAc+AAgJZgAIC0cACAltAAgIfwAICReACAc4AAgIyYAICHuACAffAAgF+4AIBLoACAS8AAgIc4AFxzEAAEPKAAGEHwAIA80ACAeGgAgIxIAIBuOACAeCgUgKrIAICqQAA8VagAOFDQADRk6AAsS6gKKEvwACRfsAAcVdgAGFXIABRVuAAQVcAACFWgAARQuAoEVZgABGm4AARzkAAEVcAABEuoAARQuAAES8gABFCoAARVsAAEULgABEu4AARLqAAERrAABDKwAARGkAAEQZAABEGgAARGwAAERrgABDegAARBuAAEPKAABEHAAARGwAAERqAABEGwAARQuAAEULgABEGYAARLwAAEVXAABDJwAAhL0AAIS6AACEZ4AAg3yAAQPMgAEDewABBLyAAUUKgAFEvIABRLwAAURsgAGFCwABhBIAAYPFgeHDdwACRLiAAkX+AAKFqwACxa4AAsWuAANFr4ADhQ+AA4ZPgAPF/4ADxV0ABAVdgUSGT4AEhL8ABMUKgAUFBgAFBL+ChYafAAWEv4AFxL8ABgX/gKYFX4Cmhf0ABsVbgAbF+YAHBQmAB0oLgKdL4wAFCbKAAERsgAJHP4AIBG8AqAZPAAgG7oAIB92ACAjHgAgMPgAICCAADkeEAA3H2wWtyR8ADYc+AA2FrgANSM6ADUfdgAzFX4AMxaqADIc/gKyEvwAMRQwADEWsgAwG7QAMBumAq4btgAtGnwALRQyACwVfgAsFrAFKh4+ACoUOAApG7wAKRf+ACgWvgAoFD4AJha+ACYUPgAlEvQAARB+ACQS9AAkEvwAIw8+ACIRtgAfEbAAHxL6AB8QcAAdDfwAHQ3yAB0RugAdEGQFHBawChwPPAAcEvIAGwyMABsNyAAbEYAAGxLkABoPPAAaEb4AGhL4ABgWugAYFDQAGBB8ABcPMAAXFWQAEhGaAAsUPgAWGn4AFA88ABQUPAATFXwAEhLwABIS5gAQEv4ADw3+AA8N/gAOGnIFDRayAA0VeAALFXICixBmAAoN6gAJEu4ACRLyAAcQeAAGEbQABg8+AAURtAAFEbQABBL8AAIRmAACFAIAARQmAAEgtAABKVAAASbIAAEQcgABIfQAARQ2AAES5gABFqgAARasAAEUGgABIfIAARGSAD8gngA/G5wAPxpUAD8vmAA/KBIAPybSAD8jDgA/GRYAPxaSAD8h2AA/FBQAPweMAD8S0AA/AAoAPwZGAD8fVAA/Hh4APxBYAD8ZGAA/G4wAPwtYAD8S1gA/EtwAPw8cAD8fXAA/GSAAPxLiAD8QYgA/FWIAAQ8iAD8WngA/EaQAPwtiAD8X3gA/F+AAPxGcAD8ZIgA/G6YAPxfoAD8eJAA/F8wAPxzOAD8S0gA/FBAAPxGAAD8XwAA/FUAAPxaMAD8X1gA/F+IAPxzkAD8m6AA+JGoAPhzcADwh4gA8Id4AOx4OADsbngA7KV4AOhueADoUJAA5G6QAORBgADcX2AA3GSIANhVkADYX5gA1HOQANRpsADMWrAAzFrAAMhL2ADIVegAxG7YHsSlqArAabgAuHOYALhpsAC0abgAtHN4CrBfmCiwX0AAqIIAAKhkmAqkc9AApJFIADy0CAAIPJAANGmQCphaiACUllAAlIcAAJBQEAqQm1AAjKrIAIhu8ACAeNAAgIe4AICM4ACAkfgAgLTwHoSgwAqEuag8jOuwAIyW6ACQqpgAkHgAAJRuAACYaQAAmDcQAKDIcACgadgApIewAKRzcACojIgAqJawALCWUACwhwAAtIIgALR9aAq4faAAuIeYAMBuWADAeCAAxFVYAARQ+ADIS8gAzFDIAMxV2FrUUNgA1F/QANhLyFrYVZAA3EFwPNxQoADkVSgA5FAAMuhQAADoUIgK7FDACuwyWB7wVQA88DIgCvhaqAD4eOAA/G7gAPxakAD8ZMAU/F/AHvwtyBT8UHgA/C0QAPxBoAD8S5gA/GR4APxGyAD8VaAA/Ea4APxVuAD8WqAA/F+QAPwyiAD8I3gA/F9AAPwPECj8NwgA/C0YAPwKQBT8S1AA/EtoAPxViAD8QWgo/HMQAPxBgAD8GYAA/IJwAPw3qAD8fZAA/EGIAPxGkAD8gpAA/BRQAPwtAAD8QQAA/ABAAPwAQAD8DxgA/IwAAPwKAAD8ACgA/ABAAPwA4ACAWvAAgFrwAIBp0ACAVYgAgKCQAIC0iHiAtMh4gNz4AIBu+ACAeNAAgGRoAIBkAACAVTgAgH2wAIC5oACAS8gAgFqwAIB4wACAePAAgG74AIBkqACAc5gAgHhgAIBu+ACAbvAAgGnoAIBQ+BSAaXAAYEGQAAQ8yAAEQcgABFDIAAha2AAIQdgAEEbgABRQ4AAURqAAGDygABxB0AAcRqgAJEGoAChQUAAoRpAALEbgADRGYAA0MlgAOC1gADxLuABARuAAQEb4AEhL4ABMS/AATFDwAFBV8ABYS4AAWEFoADhBwAA8ULAAYFroAGhL+ABsS8gAbEb4AHBB+AB0LfgAdC3gFHxL0ACAPPgAhEuAAIRLQACMN1AAjEtAPJBGiACUUNAAlFCYKJhf+ACYaZgAoEE4AKBf4AqkVfgUpFX4CqhL+ACoPMAAsFXwALBp+AC0ZPgAtEFwAChBAAAIQVgAQF/gCsBQ4ADEPJAAyH1IAMi0AArMRpAAzEHgANRVuACAgvgAgF/4AIA84ACAS/gAgFX4MoBQgFqAaTAogK9gAIBkqACAWtAAgGlwAIBpAACAX0AAgKXAAICqyACAQYgAgGmAAICH2ACAjNAAgH2IAICH0ACAgtgAgFr4AIBa8ACAafgAgGTgAICH+ACAZGgAXDeoAAQ3+AqAWqgKfFrgAHQ88BR0UPgKcFXwAGxGyABsUPgAaEbwAGBV+ABgX/gAXEv4AFhGaABUUGAAUEaIAExa8ABIPMAASEH4AEBQ+AA8POAAPDz4ADhL8AA0PLAANFrYACxBeAAoRvgAKEuwACRL8AAcS6AAHGT4ABhk+AAUUNgAFFDgABBB8AAIQegACFXoAARQ4B4EQeAABEHgHgRB6B4ERuAUBEvgCgRL2AAEQdgABEHQAARGwAAEPOAABEvIAARVwAAEQbgABDywAAhLqAAQQZAAEDyYABRfmAAYWpAAGF9QABxLUAAEQYAASEvwMoBL4ACAS+gAgEG4AIBfWACAUIgAgFXQAIBLiACApWgAgFp4AIAyoACAULgAgEvwAIBamBSAblgygKD4AIBf4ACAVeAAgGRQAIBaAACAWlgAgIeAAICquACAUJgAgG6AAIBu+ACAbtAAgHOYAIBz4ACAgqgAgHjIAIBVqACAX+AAgGngAIBz+ACAX2gAUDyoAAg3+ACAWvAAgFDgAIBu4ACAWugAgHOYAIBfmACAX/AAgFqgAIBfaACAeOAAgFDIAIBQuACAX9AAgF/4AIBp+ACAS7AAgFDgAIBLsACAS+AAgEvIAIBLoACAS9gAgFXAAIAyeACAQfAAgEHIACxQmABIS/gAgFWgAIBBsACAh7AAgILgAIBLsACAVeAUgFrwAIBa4AqAWvgAgEvgAIBQ4ACAVfAAgFrAAIBfyACAX/gAgFXwAIBf4ACAX7gAgFrQAIBL4AB8ZOgAeGTwAHRG8ABwVbgAcEsYAGyRAABofQAAaIwAACRzgAAEPPgAUFXYAIBQ+ACAVcAAgFD4AIBVYACAS3gAgEHQAIBGyACARigAgEsQAIBVuACAh/gAgFXwAIBVqACAc0AAgK+gAIBzsACAaagAgFVgAIBVIACAaZAAgJvoCoCW8ACAX+gAgFWwAICb+ACAacgAgILAAIBz8ACAabgAgIL4AIBa6ACAZLgAgFq4AIBp+ACAS4AATDd4ABQ8+ACAVfgAgFXAAIBkkACAWkgAgHMoAIBzSACAbuAAgEbYAIBpYACAuWAAgH2QAIBp+ACAbrgAgJG4AIB4qACAfegAgGS4AIBQuACAgugAgHPQAIBL+ACAS9gAgFX4AIBQ4ACAUPgAgFq4AChamABMQbgogEaYCoBaWACAm/gAgKDQAIB9YACAw1AAgK9oAIC5wACAjJgAgF+oAIBk+ACAX6AAgHM4AIB4OACAkYAAgId4RoB9iACAkfgAgFrQAIBQUEaAr0BQgIxIAICRUACAlkgAgLQAAIC0AACAbgAAgKAAAByviAAES/gAWF/QAIBa8ACALcgAgDf4AIBuYACALVAAgDJwAIBGmACAglgAgG4AAIBpWACApXgAgH2IAICRcACAqmAAgMP4AIBpyACAZIAAgFX4AIBLaFqAeDgAgIJYAIC0WACAWogAgIeAAIC0oACAZNgAgH1IAIBpqACAfZgAgGnwAIBawACAacgAgFrgAICC+BSAUFgASEGAABg88ACAUPAAgFqQAIB9MACAh7AAgIeoAICbOACAoMAAgIzYAIBa+ACAZPgAgG74AIBuWACAZPAAgHPIAIBk4ACAc8AAgJvQAICMcACAgvAAgIy4AIBQWACAX4AAgH14AICHmACAgvgAgGmwACBQkABQS/AAgGnYAIB9uACAWvgAgFDgAIBf8ACAUNAAgFWIAIB9+ACAafgAgEvAAIBL+ACAWtAAgFCwAIBaYACAWqgAgF+gAIBLSACAZHgAgFCoAIBz8ACAkegAgILgAICHeACAjFAAgKAgAIB4UACAblgAgF8AABhLgAAERsgAYF+ICoBLgACAeHAAgHOwAICgWACAbpgAgHP4AIB9+ACAVXgAgGkoAIBuuACAlvgAgG7YAIBusACAkRgAgKpgAIBkYACAX+gAgFqIAIBaMHiAfQAAgIIAAIC+EACAXwAAgHNgAICb+ACAacgAgHggAIBpAACAc4gAgG64AIBa+ACAafgAgGn4AIB4+ACAVWAAQEaoABxB+ACAZOgAgGSgAICMQACAh+AAgGTQAIBuqACAh+AAgHjIAIBawACAUPAAgFXgAIBa4ACAc/gAgHP4AIBu+ACAc5AAgJEoAIBpUACAafAAgHjYAIBQiACAbvAAgGnwAIB9eACAkfgAgIeoABhQKABYVagAgJagAICRkACARrAAgEGwAIBQuACAS/gAgFCAAIBfmACAaXgAgFV4AIBLmACAVZgAgFWIAIBpcACAVfgAgEHQAIBBKACAVRAAgFW4AIBf+ACAh/gAgILgAIB9+ACAbvAAgH2gAICM0ACAkcAAgEYgABRQiAAERvgAbEvoAIBL+ACAgvgAgG74AIBz+ACAjPAAgJF4AIBz+ACAPNgAgHPQAIB4sACApYgAgM2IAICqsACAoGAegKrwAIBzwACAadgAgGTQAIBzUACAcwAAgK94AICvqACAUDAAgFpQAIC5qACAX5gAgGQQAIBkAACAX0gAgHNwAIBfuACAjIgAgIfgAICC+ACAWlAAOEGoACQ3+ACAtOAKgJtwAIBLaACARugAgGnAAICqoACAqsAAgGmoAIBp8ACAbvgAgHO4AIBkgACAfbAAgFrICoBksACAfaAAgJGoAIBkuACAWqAAgHiIAIBf+ACAgtgAgFqoAICMsACAlvgAgEaoABRBqABgS6gAgFr4AIBG+ACAZPgAgEvIAIBG+ACAWvgAgFqAAIBVoACAc+gUgFW4AIBVuACAbnAAgHMIAIBzMACAaXAAgGRgAIBuAACAZCAAgGSoAIBz2ACAguAAgILYAIBuoACAacgAgG6QAIC+eACAyGgAgFoAAAhfoAAEaeAAcFrgAICCoACAUJgAgFCgAIBVsACAVbgAgF+IAIBGiACAS/AAgEb4AIA3wACAjEgAgMiIAIDSqACAoFgAgL6wAIBpoACAZMgAgGnoAIBQYACAbmAAgKWQAIC+0ACAWlAAgG4AAIDDIACAaQgAgHMAAIBVIACAacgAgHPwAIBV+ACAgvAAgILQCoBu4ACAVVAANDyIACxB8ACAeNgAgHPwAIBVaACAULAAgGTYAIB98ACAoPgAgH3IAIBu+ACAeIAAgHhgAIBa4ACAbqgAgG6QCoBusACAeNgAgH3wAIBV4ACAX/AAgIzIAIBVsACAafgAgFqwAIB90ACAjPgAgFCYABBG8ABoULgAgFWoAIBVyACAaeAAgEuwAIA8yACAbugAgHO4AIBV+ACAVeAAgFDYAIBQ+ACAS+gAgHhwAICMYACAm0gAgHhIAIBuSACAeLAUgGmgWoB9mDKAeKgAgH2YAIBu2ACAaeAAgF+QAICqgACAtJgAgF8oAARfoAAEVfgAfHh4AIC08ACAc/gAgG7QAIBf6ACAVegAgG74AIBQaACAyNgAgLnYAIC+uACAvvAAgLTgAICgwACAkXAAgJHwAIBkuACAVcAAgFrYAIBaUACAeJAKgJboAIC06ACAZEgAgJZ4AIDIyACAyIAAgLQAAIBpKACAbtAAgIzwAIB4+ACAgvgAgEHQAIA30ACAS1AALDeYADQ82ACAWvAAgFXQCoBGaACAVVgAgFpwAICgeACAfXAAgG5YAIBpWACAfTAAgHgQAIBzcACAglAAgIJYAICMgACAX6gAgH2YAIB9QACAWmAAgH1gAIBuaACAc4gogH1IAIBzuACAaeAKgFqQAAg8yAAYQdAAJEbgADRGyAA8RugATEvIAFhL8ABkZMAAcFrYAHxV+ACAafgAgG7gAIBf8ACAWvgAgF/4AIBa4ACAX/AAgGnwAIB42ACAWvAAgFrwAIBQ+ACAafgAgG7QAIBa8ACAX8gAgFW4CoB9uACAX+AAgDw4AAQ3mAAEUPgAgDKgAIBB+ACAUPgAgEvwAIBa+ACAgvgAgIf4AIBVeACAufgAgIfQAIBfqACAvrAAgMjIAIDNwACAm6gAgKqoAIBuUACAX9AAgFrgAIBVWACAWqAAgJvoAICb8ACAVZgAgGSAAICH+ACAaYgAgIIAAIBuWACAjOAAgHPIAIBf4ACAc/gAgG64AIB9wCiAVUAAKEaYADhG8ACAZOAKgFrgWoBB8CiAZPgAgGTQAICC+ACAfeAAgFWQAIBuwACAbpAAgGRAAIBaoACAgoAAgGSYAIB4+ACAc/AAgIfgAIBfeACAX/gAgHjIAIBfoACAkfgAgHNwAICCyACAjPgogGm4AARB+ABoRugAWFroAExp4EY8aeAyNG5YACRLUAAYpVgAEJFoAARzeAAEc4AABIyIAARfmAAMS6gAGEuoACRQoAAsS8gAOEvIAEBQuABMUOAAVFrgAFxG4ABoUPgAcFDgAHw8+ACARvgAgEv4AIBLqBSAS8AAgDwwAARBiAAES7gAgF/YAIBV8ACAS/gUgGT4AIA30BSAfbAAgJa4AIC5mB6AlsAAgF/QAIBL0ACAvsgAgObIAIDmuACAvsgAgJvoAIBkaACAWugAgF/QAIBpaACAX0AAgJFYAICbuACAX2AAgGloCoCHoACAZHAAgJGAAIBuoACAh5AAgFCIAIBVgACAlvgAgHjoAICC8ACAUFAAJDzIADxL+ACAS/gAgEv4AIBu2ACAeMgAgHjIAIB9wACAbsAAgFqYAIBp4ACAVaAAgGRgAIBa8ACAbrAAgHiYAICMyACAX5gAgH2AAIBuSACAboAKgIdoAIBpeACApegAgJa4AIBu+ACAePgAgFrIAARB+AB0RuAAgEbYAIBa0ACAePAAgH1QAIBkqBSAlrh4gJugloCWeJaAlnCWgLm4Cnyg+ABwWugAaGToAARz+ABMVfgASFW4Cjxk8AA0RvAUKEboABxa2AoYPNAAEEGgAARBiAAES2gABDyYAARBqAAEQZgABDcAAAQ3cAAEUIgAgGngAIBkkACAUGAAgFCIAIBGiACAWqAAgJH4AICboACANyAAgEFIAIBG2ACAPPgAgDzwAIA80ACAUKAAgKWIAIBkeACAafAAgFrwAIBVYACAjAAAgJGIAICH8ACAVXAAgIwgAIB4iACAZGgAgIKoAIBf+ACAc/gAgF/QAIBu+ACAZPgAgHjgAIBu6ACARkgAGDzIAEQ8+ACAUPgAgFX4AICH+ACAr/gAgK/4AICq+ACAqvgAgK+gAIBz+ACAfZAAgGloAIBV+ACAaagAgIKoAIB44ACAZLAAgKoIAICbSACAbpAAgG54AIBziACAjOgAgKWYAIBayACAVfgAgFCwAARB+AB8VbgygEbQAIBB+JaAkfiMgKBYAIBpmDyAoJAAgGTQAIBfiACAX7AAgIzwAICC+ACAgvgAgEuoAARVqACAbrAAgF+YAIB4+ACAX7gAgFrgAIBk+ACAX+AAgF+wAIBa8ACAUHgAgEvYAIBpyACAX5AAeEsYAARauAAEX/gAgF+gAIBz2ACAjDgAgIzgAIBVyACAUJAAgIL4AICHGACAcwAAgHMAAIBfWACAZKgAgFqAAIBVaACAWqgAgK+gAICCYACAlvgAgF/gAIBfQAqAoCAAgLTAAICb+ACAX6AAgIxIAICR8ACAWpgAgHMwAIBaWACAbsgKgGS4AIBpYACAeNAAgK/YCoCC4ACARjgAFEHQAEwy+ACAUPgAgFD4AIBV+ACAqvgAgKr4AICq+ACAqvgAgK+YAIBp0ACAaZAAgGlwAIBpuACAeOAAgIewAICH0ACAfXAAgL4QAICWaACAePgAgH2oAIBuuACAZMgAgKXQAIBuoACAabgAgEbgAAQ82ACAUOgAgGTIAIBa0ACAfaAKgH1AAICCCBSAzQAAgHMwAIBVGACAVZgAgG7IAICCwACAfXAAgEZoAARQUACAmwgAgJFYAIClcACAWsAAgF+gAIBzmACAfWAAgIxQAIBzsACAc+gAgGT4AIBpoACAS2gAgEsgAARVyAAEX/AAgEtQAIBzaACAc6AAgGTAAIBV0ACAX2AUgIz4AIB9AACAzQAAgMgAAIDXAACAzTAAgNLYAIDNsACAgqgAgMPwAIC+iACAkbgAgG64AICHKACAlhAAgIygAIB4uACAblgAgHNAHoBzYACAaUgKgJYAMoCRQACAc8gAgIfAAICMYACApfgAgLT4AIBu0ACASzAAEEbIAFBG+ACARvgKgEb4AIBpmACAfXgAgGnIAIBf+ACAaYgAgGmIAIBuyACAjIgAgF+IAIBV6ACAZNAAgEuoAIBQ0ACAfYAAgJGwAIBfsACAkfAAgKCgAICR+ACAjMgAgIywAIBa+ACAbnAAgFrIAARGsACAN7gAgFqwCoBasACALbAKgDJAAICRAACArwAKgJsAFICCeACAjJAegJaQAIB9aACAh2AAgIf4AAR4qACAXxgAgFqoAICW+ACAc+AAgGl4AIClmACAufgAgKBwAICWqACAadAAgH34AIBa+ACARpgAgEsoAARG0AAEWvAKgF9wAICCgACAh9AAgIfwAIBawACAX5AKgK+wAIB4AACA0gAAgMgAAIDcAACA0iAAgOaoAIB9kACAh2gAgHiIAIBLmACAUPgAgFq4AIBfKACAkRgAgLSoAICH8AqAWvgAgG7IFIBVQACAgqgUgIdgAICHAACAmygAgHioAICRyACAvsAAgJH4AIBzwACAVVgACEHgAFgy4ACAZPAAgFDQAICb+ACAbvgAgFrIAIBkoACAUGAAgEt4AIC5yACA3HAAgIc4AIB4qACAafgAgFXIAIBz+ACAgoAAgJHYAIBk4ACAm/BGgJaoAIBz+ACAgrgAgJHwAIB9+AqAX8AAgFDQAARG6ACAUNgAgEvwKIBL8AqAZPAAgFBQAIB4AACArwAAgK8IAICHsACAh/gAgG7wAICWSACAkSAAeGRgAARfQACAbigAgIzIAICguACAafgAgGR4AIC5qACAeLgAgG5QAICboACAjMgAgFD4AIBusACAUHgAfFAoAARLyAAEVfgKgFDwAIBf+ACAWoAAgFrgAIBG4ACAUOAAgFDYAExGAACAzQAAgMgAAIDmAACAzQAAgOYIAIClAACAqggAgHOwAIBk+ACAafgAgFrYAIBpOACAlhAAgKqYAICgwCiAWsgAgFWwAIBGcACAm9AAgJZwAIBVgACAWoAAgH2oAICg+ACAm/gAgFD4AIBk0ACAVWAABEb4AFw8+ACAUPAAgEH4AICg+ACAjOgAgF/IAIBQ+ACAUOAAgEagAICbyACAm+AAgHOoAICC+ACAbsgAgEvAAIBa4ACAaVgAgJHYAIBz8ACAgvgAgHigAIBzyACAaagAgH34AICCqACAgpAAgEvQAARB0ACAUPAAgEvwCoBGaACAllAAgH0AAICCAACAmwAAgIcAAIBkQACAblAAgGRQAICCAACAfQAAcG4AABBkQACAVVgAgFrAAIBaqACAVdgAgFWAAICb4ACAWuAAgFVYAICWEACAZHAAgFXAAIBaiACARgAAdEEgAAQ8wAAERvgogFDwAIBk+ACAboAAgFD4AIBQ6ABsPKgAGFBQAAw8AACAfQAAgJEAAIClAACAlgAAgLQAAIDSQACAvpgAgGnYAIBf+ACAbpgAgF+QAIBkEACArwAAgL4YAICquACAN+AAgDzYAIBa+ACAWthQgC3QAIA34ACAQfgAgDz4FIA80ACARrgAgEGwAIBQ2ACAMjgABDfgAGhGsACAS5gAgEvYAIBf6ACAUKAAgFDICoA8+ACAPPgAgEuoAIBakACAZMAAgFCgAIBG0ACAN/AAgEaQAIBf2ACAVZgAgFC4CoBQ6ACAZMgAgFp4AIBfqACAUKgAgK/4AIBp8ACAfcgAgEbYAARByACAN/gAgEv4AIBV6ACAS7AAgFVgAIB9aACAh3AAgJZQAICCiACA15AAgFpQAIBQYACAZGgAbIKQABR4oACAm/gAgHhwAICWyACAPMgAgEbIAIBf6ACAWlgAgFpwAICHaACAc2gAgKBwAICCGACAXwAAcEY4AARG2AAIUPAAgF/oAICC+ACAX4AAgFBgADRGSAAEN1AARDx4AIBfCACAeAAAgG4AAIBQAACARgAKgHgAAIC+WACAtPgAgHP4FIBVwB6AZOgAgFCwAIBpEACApQAAgMMQAICMkACAN6gUgDyoAIBB8ACARrAAgC24AIA3yACAPNAAgDLQAIAy0ACAPMgAgEvQAIBLyACAN0AABDzYAGw88ACARvAAgEb4AIAy8ACAVZgAgDfAAIA84ACAPNAAgFCgAIBGUACAPPAAgDeoAIA8+ACAKKgAgDIYAIA8gACAUGgAgFD4AIAo+ACAPPgAgEvwAIA8qACAQfgAgJH4KIBGmACARmgAfEGwAAQ80ACAPPgAgDz4AIBLiACAQeAAgEv4AIBf+ACAZPgKgHjwAICC8ACAvtgAgGTwFIA8+ACAVfgAYFDYABhV8ACAVdAAgFqYAIBp2ACALeAAgFX4CoBL6ACAQfgAgEb4KIB4+ACAePgUgG7wAIB9UAqAVQAAaDxAAARByAAQPNgAgEvoAIBQyABUS4AABEGQACQ3gAB4RtgAgEbwAIBVoAAEPIgABDyAAAQ3kAAEMoAABDJwAAQ8eAAEPIgABDyoAARBmAAERoAABEFwAARGAAAEbgAABFpgAAhVcAAQPHgAEDeAABRBoAAUQXgAGFUQABxLIAAcRigAJFAwAChQMAAsVTAANFA4ADhQKAA8VQAABDdAADg3UAA8X0gAPFVYADxQUABAWjAAQFU4AEBBQABIUEgASEtQAEhBYABIS3AATEtIAExGWABMRkAAUEsgAFBGMABQSzAAWEtgAFg8cABYUHAAWEuIAFxGSApcS4AAXEuIAGA8WABgQRgAYEYQAAQ3MABoRogAaEuIAGhGQABsQXgAbEGgAGxGmABwS5gAcEaQAHA8mAB0RpgAdEaYAHRLqAB8RqgAXDyoACQyqACAQaAAgDx4AIA8qACAN7gAgDy4AIBGyACAS7gAgDywAIA8sACARrAAgEaQAIAyEACALQAAYDcAAAQ3MAAQMlgAUEGAAAwyqAAQMvgAXEvwAIBQ0ACAabgAgHj4AIB42ACAUPgAgFWwAIBV2B6AVfgAgFX4AIBkyACAePgAgEb4AIBB+AB8S/gAdEGoAHRLCABwwxgAcK+4AGyM+ABoPPgAaDz4HmBL+ABgQbgAXDeQABgykAAkS4gAUEG4AExLsABIVbAAQEGoADxBqAA4X2AABDeQACRLsAAkX7gAJFqoHiRLiAAcVYAAHEuIABxB2AAYS+gAGFD4ABg8+AAYN/gAFFC4ABQ3aAAUX8AAEFDAABBQwAAQZNAACEagAAhkwAAIZLgACFq4AARLsAAEaZgABFqwAARawAAEbrgABDxoAAQ3iAAEVYAyBF+AAARfaAAEVVAABGQ4CgRaiAAEbngABFpQAARzcBQEZEAABEs4CgRuCAAElgAABDwQAAQ3OAAEaSgABF8YAARaMAAES3gABFBoAARVcAAEWoAABFV4AARQeAAEVXAABFpAAARLKAAEPAAABDcIAARBqAAEN9gAHEH4AFRL+ACAPLAAgEH4AIBayACAuXAAgLRYAICWYACAeGAAgHPoCoB4kACAZIAAgEuIAIBkcACAfYAAgC3QAIAtqACAMugAgDegAIBBAACAyCgAgL6gAICHiACAS4AAgEa4AIBGcACAQYgAFDzYACw3+ACAN/gAgFD4AIA84ACALfAAgEH4AIBL+ACAN5gABDfgAIBB+ACAUOgAgFDwAIBQ+ACAMvgAgDzYAIA8+ACAN/gAgC34AIAt+ACAN8gAgC3QAIAtiACARvAAgEb4AIAy8ACAS/gAgFDYAIBB8ACARvAAgFD4AIA8+ACAQcAAgEv4AIA8+ACAMtgKaEaoABA8+ACAQfgAgFr4AIBasACAPPAAgEZwAIBa+ACAS8AAgFWgAIA8+ACAQeAAgF/AAIBakACAUIAUTDdwCjRB2ACAS8gAgFq4AIBk0ACAQegAgEbYAIBV+ACAadAAfEvQAHw3+AB8UPAAdFDoAHRQyAB0QWAAUDcQAAQ3mAAcPLgKgEb4AIBQwACAQeAAgEb4AIBV8ACAqlAAgMMAAIDIAACAjEgAgIKgAICMwACAtPgAgIz4KIBkcACAglgAgDe4AIA3iACAN/AAgDKYAIA8AACAuUgAgJbgAIB9+ACAX8AAgFXAAHhGiAAIQfgANDf4AIBV+ACAS7AAgF/IAIBpuACAWkgAgHOQAIBk+ACAS6AABFDYAIBBwACAX9CWgHjoAIBpyACAbsgAgFXYAIBL0ACAaagAgG7QAIBLkACAQZgAgEF4AIA8gACAc7AAgFrYAIBV6ACARnAAgEHwAIBL+ACAePgAgGnIAIBayACAX8AegEvYAIBa8ACAQdAAYEFwABRBiACAaYgAgGTgAIBLkACAQYAAgFBYAIB4+AqAVaAAgFV4AIBBiACAVbgAgFrQAIBG+ACARrgASEbgADhV+AqAS/gAgEv4AIA80ACARuAAgEHQAIBL+ACAQZgAgEa4AIBB0ACARtAAgEbQAIBa+FqAWmAATFAoAAQ30AAoPOgAgFD4AIB9sACAWmgAgHP4AIB9uACAwzgAgNwAAICbAACAtAAAgH0IAICHiACAuegAgJbYAIBQoACAfQAAgDIYAIAtgACAMvgAgDKIAIBBAACAuRAAgKqoAIBz4ACAWpgAcFqoAARBcABAX6gAgFqwAIBQ8ACAVcgAgFpQAICCEACAeFAAgH3wAIBp+ACAVaAABEb4AIBL4ACAaeAAgH34AIBa+ACAafgAgG74AIBf+ACAeKgAgH34AIBG4ACAS+gAgEaoAIA3UACAX0AAgGm4AIBuwACAUPgAgEa4AIBpYACAlngAgHj4AIBf+ACAVfgAgEv4AIBL+ACAZMAAXEbwABg80ACAc+AAgJH4AIBp4ACARlgAgF/IFICgwACAUMAogEuYAIBQyACAabAAgGTAAIBp6ACAaYgAQEvoADxL4ACAc/AAgGT4AIBV4ACARvgAgFD4AIBV4ACAQfgygEb4AIAy+ACAMvgAgFD4AIBV+ACAZGAAQIcoAAhLyAAsN+gAgFWgAIBpOACAS0gAgHOoAICRkACAzQgAgLQAAIBVAACAmwAAgF8AAIBaWACAgqAAgHiwAIB4kACAeAAAgF8AAIA3cACAMvgAgC2AAIBQMACApbAAgJuIAIBpQABoS7gABEv4AERpqACAX/gAgGSwAICM4ACAfeAAgHhoAICHIACAcyAAgJaYCoCH+ACAS7gABEH4AIBB8ACAgugAgL6oAIBfsACAS7AAgEa4AIBGuACAPMAAgEboAIBG6ACARvAAgDf4AIA3+ACAQbgUgFXYCoB98ACAUOgAgFq4AIBVsACAVfAAgFq4AIBLoACAS/gAgGm4AIB9+ACARrgAWEb4ABw8uACAN9gAgEH4AIBQ+ACAX+AAgHPgAIBf0AAsWtAAgF/YAIBQ0ACAX7gAgH2YAIBumACAUHgAOFWwAEhVsACAjNgAgGnwAIBB+ACAS/AAgEH4AIBLkACAS4gAgFqQAIBBuACAN6gAgFX4AIBV8B6AX1gAPFA4ABA82AA4X9gUgFW4AICHWACAaQAAgHgAAIBpAACA0gAAgKUAAIBVAACAzQAAgLkAAIDIAACAbqAAgH34AIBGmACAXwAAgEsAAIBQoACAVeAAgFVQAIBQSACAqvAAgJbgAGhkmAAEULAATEuoAIBpYACAX3gAgGmoAICH4ACAffAAgGRgAIBksACAUMgAgHjIAIB9+ACAS6gABEHwCoBB2ACAltAAgKXIAIBzyACAZNAAgF/IAIBVyACAS/AAgEv4AIBL6ACARtAAgDx4AIA3kACAVYAAgGmoFICRuACApcgAgFr4AICl+ACAafgAgFCwAIBf2ACAUHgAgEZwAIA8+ACAUKgAUFD4ACRawACAUNgAgFWwAIBGqACAWsAAgF/AAHRGyAAIVcgAgFrYAIBL4ACAUNgAgHOoAIBkqACAZEgANFroAEw8+ACAS4AAgFVQAIBVYACARoAAgDywAIBG8ACAVfgAgFqoAIBG+ACAQfgAgFXACoBa8ACAZFAANFVIAAhB6ABAUMgAgGT4AIBVmACAaQgAgHgAAICMAACA1wAAgKUAAIBVAACAvgAAgIwAAICWKACAbsAKgH3gAIBLiACAXwAAgEsAAIBVkACAULgAgFBQAIBfIACAr5AAgIL4Hgw8+ABMZIAygFBwAICM+ACAX/gAgHNwAICHOACAc0gAgF8YAIBuqACAX8gAgFqwFIBu8ACAWrgABEGwAIBQeACAgqAAgILQAIBu2ACAWtAAgFDwAIBV8ACAUPAAgEu4AIBBuACAN7AAgDz4AIBB+ACALfgAgH3IAICW0ACAkfAAgGnwCoC04AqAaeAAgEbQAIBVcACAMnAAgEF4AIA3+ACAUKAATFD4AChQqACAVcgAgFBgAIBQ+ACAUPgAgFD4AHBaiAAQS+gAgEH4AIBa+ACAUMgAgG7wAIBp+ACAX8gALFBYAFBVgACAWtgAgF+oAIBakACAS/gAgEH4AIA8yACALfgAgDyYAIBB+ACAS/gAgG7oAIBk6ACAS0AALH0oAARGiABIRqAAgG7AAIBVuACAfTAAgJsAAICqAACA1wAAgJsAAIBVAACAmwAAgGQAAIBVEACAfYgAgFC4AIBLeACAXwAAgEtYAIBamACAWpgAgJsQAICCAACArzgeeIK4AARG+ACAadAAgF/YAIBzoACAWvgAgH1YAICbAACAcwAAgHgAAIBzEACAZCAAgJGQMoB9wAB8MrAABFDQAIA38DKAbuAAgIf4AIBQ+ACAUPgAgFD4AIBa+ACAS/gAgEb4AIA8+ACAPPAAgEu4AIBGuACAULgAgFrQAIB9yACAX8gAgG6oAIBuwACAUNAAgEG4AIBG+ACAUPgAgEaoAIBL+AqAQZgASEv4ACxLqACAVcgAgEvAAIBk+ACAUPAAgFDwAGxkwAAURsgAgEbQAIBQ0ACAVbgAgHjwAIB44ACAX5gAJFpgAFxQeACAPNgAgGT4AIBfwACARvgAgEH4AIA30ACAPOgAgDy4AIBG8ACAPJgAgEvwMoBQ2ACAPDAAJFVIAAQ3wABQRrgAgG6YAIB48ACAblAAgG4AAIBuAACA0gAAgJEAAIBGAACAhwAAgFAAAIBQAACAcwAAgFAgAIBLAACAaVAAgFrgAIB9+ACAVcgAgHMoAIBfAACAoFgAaHP4ABBG+ACAZOAAgGm4AICHwACAVegAgHigAICgoACAWlAAgKoAAIB4AACAXwgAgL6oAIB9+AB0RsAABEb4AIBByACAX8gAgF/AAIBGuACAS7AAgEvQAIBGwACAQbgAgEHoAIBQ4ACAS+AAgEHwAIA3+ACAUPgAgFXIAIBk2ACAafgAgGmQAIBuiACAWoAegDxgAIBLcACAVXAAgEuIAIBL+ACAUIgAQEb4ADRLmACAX7gAgFXIAIBGqACAS9gAgFXYAGRQqAAYUKgAgEuwAIBByACAS6gAgHiAAICCuACAfagUHG74AGBf+ACARtAAgGT4AIBVuACAVfgAgEb4AIAy4ACARuAAgDygAIBB+ACAQfgAgEv4AIA30ACAQSgAHGlQAARB+ABcUNAKgFVAAIBuYACAX2gAgF9YAIBzAACA1wAAgIwAAIBGAACAyAAAgL4AAICMAACAeAAAgEsAAIBLAACAgoAAgFrQAIBVsACAS6AAgEYYAIBQAACAqmgAYHj4ABRL8ACAVZgAgIfYMoC54ACAZMgAgHO4AIB96ACAS2gAgIcAAICCUACAWlgAgGngAIBf8ABwUMgABEboAIBL+ACAZOAAgEHIAIBG0ACAS9AAgFDgAIBG4ACAQdgAgEaoAIBLsACAQbgAgEawAIBBqACAPKgAgDfAAIBk6ACAVdAAgF/4AIB4+ACAWvgAgFCwAIBL8ACAS0gAgEuoAIBL+ACAWoAAOHj4ADhkuACAUNAAgEHAAIBGuACAWtgAgFrgAFxQ+AAgS/gAgFr4AIBL+ACAUMgAgHOIAIBf4ACAX8AAGEvIAGha0ACARsAAgF+YAICRqACAS9gAgEGoAIBBiACAS4AAgEGIAIA8sACAQbgAgFDAAIBBsACAQRgAFFBYAARL+ABoX9AAgFAoAICCYACAePgAgH3QAIBVKACAzQAAgHMAAIBBAACAjAAAgF8AAIBaAACAbgAAgFUAAIBVAACAaZgAgFXwAIBaqACARggAgFUAAIBaAACAlmgAXGn4ABha6ACAc5AAgJHwCoCq+ACAVfgAgFXYAIBf6ACAUEAAgIJAAIBz4ACAX9AAgJHwAIBp4ABsS9AACF/YAIBQ+ACAWtAAgFX4AIBa+ACAWvgAgGT4AIBa+ACAS/gAgFrgAIBV+ACAS/gAgFrIAIBQ4ACAZNgAgFXgAICH4ACAWsgAgFpYAIB4YACAWmgAgH1YAIBzYACAQRAAgEuwAIBp+ACAZIgANEv4AEBQ0ACAULgAgEbYAIBQ8ACAX+gAgGRQAFiviAAoyPAAgLngAIBG8ACAWvgAgG74AIBa+ACAVcAAEFDwAHBa+ACAWmAAgGn4UIBzoACAUOgAgEH4AIBV+ACAZNAAgFX4AIA3+ACAPOA8gEboPIA8wACAQRgAEGlwAAQ84ABsUMAAgFCAAIBVWACAaagAgGSgAIBuEACAqgAAgGkAAIBGAACAkQAAgFUAAIBVAACAbgAAgFUAAIBQEACAabAAgFD4AIBB4ACAS2AAgEEAAIBQAACAm3AoWHP4ABxL6ACAX5gAgIKgAICRqACAeJAAgH2IAIBzuACAVagAgKA4AIBuwACAZLAAgJbQAIBpuABsS7AACEvAAIBQyACAX6AAgFWoAIBfsACAWrgAgGSoAIBVsACAX7gAgDy4AIBVyACAVcgAgEHYAIBB0ACAUNgAgFpIAICb8ACAafAAgFB4AIBuAACAIwAAgCgAAIA3AACALRAAgDK4AIBk+ACAbpAALEH4AEhQyACAULAAgFCAAIBQ2ACAacgAgFpQAFCgmAAstNAAgJaoAIBf0ACAX8gAgEvwAIBGyACAS7gACEG4AHRVsACAS6AAgG54AIBpsACARtgAgEGYCoBQoACAX5gAgF/4AIBB+ACAQdAegFrwAIA3uACAPBgACGl4AARL+AB0ULgAgFqwAIBV8ACAVXAKgFAIHoCHABSAtAAAgF8AAIBLAACAggAAgFUAAIBQACiAfQBQgFAAFIBaAACAeIgAgF/4AIDI8ACAzWAAgFUAAIBkAACAoGgAUHP4ACRQ+ACAZPgAgG74AICb0ACAWtgAgFr4AIB46ACAX9AAgGRQAIB98ACAadgAgF/AAIBzaABoZNAAEGTgAIBa+ACAgsgAgFr4AIBk+ACAS/gAgEH4AIBa+ACAZPAAgEv4AIBL+ACAUPgAgEH4AIBB8ACAUPgAgF9QAIB4qACAVZgAgEtYAICCAACAkQAAgHMAAIBGAACAQSgAgDzIAICR+ACAfZgAKEv4AEw80ACAS6AAgDyAAIBQyACAQdAAgDxoAEylmAA0m/AAgF/wAIBa6ACAS6AAgEu4AIBaOACAX7gABEvIAHxf0ACAS8gAgHMoAIB9uACAS8AAgEEgMoBLAAqAX5AAgFr4AIBB+ACAS9AAgHP4AIBVsACARggABGR4AARQ+ACAX6gAgG7wAICRkACAaTgAgHMAKIBzAACAtAAAgGQAAIBLAACAfQAAgFoAAIBQAACAfQA8gF8AFIBuAB6AhyAegFWoAIB9+ACAabAAgEYIAIB9AACAljgeSG6IAChLyACAX3gAgF/4AICl4ACAX/gAgFWAAICHiACAZFAAgGkIAICRUACAgngAgG7YAICMsABgbqgAFFqgAIBV4ACAgsgAgFD4AIBf+ACAVfgAgGn4AIBG+ACAS/gAgFXwAIBG8ACAQegAgFXwAIBB8ACAQeAAgGRAAIB4CACAXwAAgG4AAICvAACAqgAAgIIAAIBaAACAczAAgJbQAIDI+ACAeKgAJFX4AFBQ2ACAS5AAgDw4AIBB0ACAVfgAgDyoAEhasAA4ffgAgHP4AIA8+ACAUMgAgHi4AIBkaACAX7gABFCwAIBQMACAZCgAgHMYAIBusACAUKgAgEEIUIBVKACAZNAAgF/4AIA8+ACAUPgAgGn4AIBQqACARggABFqAAARG+ACAVagAgHj4AICR2ACAfZAAgHMYKIBuADKAoAAAgGkAAIBLAACAeAAAgFAAAIBVAACAoAAAgIIAAIB4AACAbgAAgEtIAIBQmACARkgAgEYAAICbAACAc3gAQGTgADBQqACAZHAAgGnAAIClyACAZMgAgFD4AIBp2ACAWjAAgH0AAIB9AACAeGgAgIz4AIB9yABcVdgAGEvYAIBVqACAWqAAgFrAAIBpuACAS7gAgGTIAIA8qACAQbgAgDLAAIBGsACAN7gAgEbIAIA8yACAPMgAgF9AAIBVAACARgAAgEsAAICRCACAaVAAgGlQAIB4AACAhygAgMjQAIDS+ACAbrgAHEv4AFhaeACARigAgEaQAIAy4ACAVfAAgEvIADxBwAA8acgAgFrYAIBL4ACAWsAAgH34AIBkiACAfdgABGTwAIBLuACAWnAAgFAoAIBayACARsAAgEYYAIBaCACAaagAgF/4AIBG8ACAS+AAgGnIAIBpkACAPAAABDeIAARG+ACAN5AAgG74AIBz0ACAffAAgG5wAIBuABSAuQAAgF8AAIBLAACAXwAAgEsAAIBQAACAhwAAgF8AAIBaAACARgAAgB4IAIAeCACAHgAAgDIAAIBfAACAS4AAPFr4ADhpuACAbngAgJH4AIB94ACAVfgAgFr4AIBasACAUAgAgF8AAIBpAACAboAAgHPwAIBuyABYRvgAHEbQAIBL8ACAX8gAgFXgAIBf4ACAS+AAgFX4AIB4+ACAZNgAgFDwAIBG+ACARvgAgEH4AIBB+ACAPNAAgFqYAIB9cACASxgAgFAAAICqUACAgvAAgJHgAIBpQACAkTgAgMjYAIDX+ACAabgAGHj4AFxpeACAS8AAgDfAAIBGuACAVbgAgFWwADhLoABEX8AAgFrIAIBQwACAWsAAgHjoAIBueACApagABHjIAIBL0ACAVfAAgFVQAIBBmACARpAAgDwAAIBVEACAX7gAgFr4AIBG+ACAUPgAgGn4AIBGoACARgAABEaIAARQ+ACAS4AAgHigAICRoACAm9AAgIdQAIBaADyAhwAAgF8AAIBQAACAZAAAgFAAAIBVAACAkQAAgG4AAIBVAG6AQUBkgBmwZIAZqACAGYAAgDcAAIBLAACALXAAOFW4ADxuqACAZHAAgGTwAIBz+ACAVegAgFXYAIBzsACASzAAgF8AAICRKACAeHAAgGT4AIBziABUS7gAHFD4AIBQ0ACAgsgAgHPgAIA34ACAS9AAgEugAIBkuACAWrgAgEv4AIBa8ACAUPAAgDzgAIAy2ACAS7AAgFX4AIBpuACAVbgAgFpAAIC0SACApcgAgL7AAIBzMACAm0gAgMPoAIDc8ACAabgAFEv4AGBfcACARugAgFXgAIBV4ACAQcgAgFWoADRaqABMQegAgFD4AIBQ+ACAS7gAgFrIAIBacACAmxAABIIgAIBaQACAUHAAgGQQAIBGAACAQQAAgDwAAIBQEACAX6gAgFrQAIBB+ACAWvgAgF/4AIBBmACARgAABEGQAARG+ACARogAgH34AIBp8ACAUPgAgFBoAIBLAACAZAAAgFoAAIBVAACAbgAAgFUAAIBzAACA3AAAgMgAAICbMB6AS2BagDL4WoBV+DKAUJgAgDcAAIBLAACARnAANFDQAEBGuACAZGgAgIL4AICW8ACAX9gAgG7wAIBV0ACAUNgAgIJQAIBzyACARsgAgGTgAIBpoABQQdAAJDzwAIBVwACAbsgAgF/gAIBL6ACAUNgAgEG4AIBk4ACAWtAAgFrQAIBG0ACAQdgAgEHoAIBB8ACAPPgAgEGoAIBk+ACAQfAAgFVQAICgQACAVcgAgG6oAIBzwACAkcAAgNfYAIC+4ACAX8AAEGT4AGhfqACARvgAgFrYAIBQ0ACAUPAAgFC4ACxQ+ABQVeAAgFr4AIBV+ACAQegAgFD4AIBQcACAVQAABIIAAIBzAACAQQAAgF8AAIBLAACAQQAAgEsQCoBQQACAeJAAgFrgAIBL+ACAVfgAgF/4AIA8mAB8SwAABEagAAhf8ACAQegAgFD4AIBQqBSARmAUgFooHoBaAACAoAAAgFoAAIBQAACAaQAAgFoAAIBpAACA4QAAgNwgAIDNwBSAZNBQgDf4MoBB+DyAVZAAgDwAAIBaAACAABgALEuwAEhG0ACAN2gAgG6QAICCqACAbpgAgHh4AIBk4ACAX8AAgHhQAIBfyACAUNAAgGTwAIBuqABMQfAAKFDIAIBakACAjHAAgGlAAIBumACARpAAgDKYAIBQiACAQUAAgDzgAIBL2ACAS9AAgDf4AIBB+ACARugAgC3gAIA36ACAQdgAgEvQAICg0ACAc8AAgIdwAIBuyACAc8gAgK/gAICl0ACAX8AACGT4AGxfkACAS4gAgEuAAIBVkACAWpAAgFWIAChQmABYUJAAgFCYAIBVoACAWqgAgEGoAIBBOAB8RgAABHMAAIB4AACAUAAAgF8AAIBLAACARgAAgEZoCoBL6ACAX7gAgFrgAIBB+ACAUPgAgGn4AIA3kAB0SwgABEaoABBk+ACAQbAAgFD4AIBVsACASxAAgFAAAIBzADKAjAAAgFoAAIBQAACAvgAAgMMAAICqAACAoAAAgM0wAIC50ACAZPAAgH34AIBL+B6AX4AAgHMAAICvAACASygAKFCIAARfkAAIQYAAEFWQABBQwAAURqgAGEaAABxG0AAgQbgAJF+YACib+AAsfZgANFX4ADRpmAA4VfgALEb4AEA88ABAZJgASHNQAExByABMRpgAUEHQAFhLoABYQVgAXEGYAGBGsABgS8AAaEbQAGw80ABsPMgAcEbQAHRL0AB0UNAAfEv4AIBL+ACAS9AAgFAwAIBuKACAm0AAgLnAAICHsACAUMgABGn4AHBzmACARhAAgEu4AIBG8ACARvgAgEvIACRL+ABcVfgAgEb4AIBV+G6AUPgAgF/gAIBVQAB0PAAACH0AAIBzAACAVQAAgG4AAIBGAACAPFgAgDzgRoBViACAX6gAgF/wAIBB+ACAS/gAgJH4AIBBiABsZAgABEawABhG+ACARnAAgIKwAICH2ACAgngAgGQAAICMAACAfQAAgFoAAIBQAACAyAAAgM0AAIDNAACA1wAAgNcAAIDDOACAvlAAgMNYAIC0aBSApTgogIwAAIC+AACAWkgAHHjwAFRa+ABsZMAAaJYYAGiqKABgRsAAXEb4AFhG+ABQQfAAUFX4AExL+ABIS/gUQFr4ADxLmAA8PPgAOEH4ADRQ+AA0PPgALEb4AChQ+AAoS8gAJFr4ABxa+AAcQeAUGEb4ABRV8AAUQcgAEEHQAAhG0AAIRtAABFDQAARLwAAERrgABFWwAAQ8qAAEPNAABDzQAARpyAAEkagABKWYAAQ8IAAEVUgABF+gAARpuAAEQbgABFCwAARLqAAEQaAACEaYABBGmAAQS6AAFEaAABhfgAAcZIgAHGRoACRBUAAoMjAAEG4IACxuGAA0jHgAOG5wADxQcABAQWgASEGAAEhQSABMQYAAUDyoAFg8oABcQbAAYEHIAGhGeApoXxAABEa4ACRz8ACAZIAAgH3wAIBkkACAUFAAgFAAAIB9AACAeAAAgFAAAIBLAACA0gAAgNcAAIDXAACA3AAAgOEAAIDSAACAyAAAgNcAAIDIAACAqgAogJYAAIC+AACAh0AAGGnIAFxVqACAaXAAgJaAAIDDYACARqAAgEvYAIBVmACAUJAAgEagAIBLmACAS5AAgEv4AIBLkACAQfgAgEvIAIBBuACARqgAgEGoAIBQqACARpgAgEvAAIBQyACAUMAAgEbQAIBL2ACAUMAAgEbgAIBV4ACAVeAAgFDgAIBayACAUNAAgFDYAIBQ4ACAN8gAgEvQAIBa2ACAZPgAgFrIACRQIABMlhAAfGS4AESR+AAsaeAAdEv4AHBB+ABwS/gAbFD4AGhG4ABoVfgAYFr4glyg0HhYgvgAWKD4AFBQ+ABMX7gASG6YAESRQChAjOgAPIf4ADhu+AA0ZPgALFXQACg8sAAoZPgAJEH4ABxG+AoYVfgKFEvoABBBcAAIWigABEbIAChV2ACAm8AAgIJQAIBVoACAUKgAgEZwAIBuAACAVQAAgFAAAIBQABSAzQAUgNcAAIDcAACA5gAAgOYAAIDXAACAzQAAgOEAAIDXAACA3AAKgLkAAIDDAACAoFAAFGT4AGBV+ACAaYgAgILoAICCmACAZGgAgF+IAICvUACApcgAgJHwAIBksACAWigAgGlwAIBfSACAUHAAgGnQAIBuWACAZAAAgF8AAIBGAACAhwgAgJYYAIBuIACAXyAAgFooAICCMACAjDAAgHM4AIBumACAfdAAgHNIAIB9yACAWtgAgHM4AIBLWACAQfAAgFDwAIBV8ACAWvgAgFXgAFhfiAAYfWgAfGTQAAiHuABkVYgAgEawAIBQgACAS7AAgEGgAIBpaACAc7gAgF/AAIBfuACAULgAgH3AAIBLyACAS/AAgFqoAICHYACAyPgAgGT4AIBk+ACAabgAgFrQAIA30ACAS7gAgDzIHoBu2ACAX5gAgFD4AIBVcABYSygABDzQADQ8+ACAULgAgGS4AIBk+ACAafgAgG6QAIDIAACAWgAAgFAAAIBQACiAzQAegNcAFIDcAACA5gAAgOYAAIDXAACA0gAAgOEAAIDcAACA4QAAgNcAAIDXAACAm3gACFrYAGhVqACAc4AAgIKYCoCCKB6AULAAgEvAAIC5GACAw1gAgJFQAIBVUACAVQAAgG4AAIBVAACAUAAAgGkwAIBkAACAXwAAgGQAAIBuAACAbgAAgHgAAIBaAACAVQAAgGQAAIBpAACAlgAAgJYAAIBpIACAbjAAgHgAAIBzWACAaVAAgJsAAIBLSACARrgAgFq4AIBfuACAVdAAgFXQAIBkyAAsX9gABG74AERk4ACAS/gAgDf4AIBQ+ACAbsgAgFqoAICvCACAzRgAgHggAIBkOACAX9gAgJHgAIBQ2ACAVfAAgF+wFICMWACAyPgAgHP4AIB9+ACAePgAgGnoAIAy+ACAN4gAgDyQAIBk6ACAUPA8gIf4AIBVYABMUCgABDfQADhG6ACAS+AAgFXAAIBV+ACAePgAgHN4AICgAACAXwAAgEsAAIBQ",NX:"AACAyAAAgMgAAIDNAACAyAAAgMgAAIDSAACA1wAAgNIAAIDSAACA0gAAgNIAAIDSAACA0gAegMgAFIDDAACAyAAUgM0AAIDNAACAzQAegLkAHoC5ABSAzQAUgMgA0ljNAB4svmAUgMO4AICRUACAyAAegM0AFIDIABSAzQAegLkAAIC+ABSAwwAegLkAHoC+AB6AuQAegMgAFIDSAACAyAAAgM0AFIDNAACAzQAAgM0AAIDIAACAyAAAgM0AAIDNAACA0gAegM0ACoDNABSA0gAUgNIAHoDSABSAyAAAgM0AACjDAB5cwwAAgMgACoDNACiAyAAogMMAKIDIACiA0gAygNIAMoDNAB6A0gAegNIAAIDNACiA0gAegM0AKIDDAB6AyAAogNIAKIDIAB6AyAAegMMAKIC+AB6AwwAogMgAMoDIACiAuQAegLkACoC0AACArwAegK8AHoC0AOZ8pQAeCKoAMoC0ADKArwAogLQAMoC5ACiAuQAygK8AKICbAACAzQAAgM0AAIDSAACA0gAAgNcAAIDSAACA0gAAgNIAAIDSAACAzQAAgNIAAIDSAACA0gAUgMgACoDIAACAyAAegM0AAIDNAACAzQAUgLQAHoC0ABSA0gAUgMgAUGjNAAAYtHAegM3gAICbYB6AyAAegNIAHoDIABSAyAAUgMMAAIDDABSAzQAegLkAHoDDAB6AuQAegMgAAIDXABSAzQAAgNIAHoDSAB6A0gAegNIAHoDSABSA0gAegNIAHoDNAACA0gAegNIAFIDXAAqA0gAegNIAFIDNABSAzQAAgMgAAASlAB54rwAAgLkAFIDDACiAvgAogL4AKIDIACiAwwA8gMgAMoDIACiAzQAegM0AAIDIACiA0gAogM0AKIDDACiAyAAegNIAMoDNAB6AyAAegMMAKIC+AB6AzQAogM0AMoDNACiAuQAegLkACoC0ABSArwAogLQAFIC0ALSAqgAoBH0AKICbACiApQAogKoAKIClADKAtAAygLkAMoC5AACAzQAAgNIAAIDSAACA0gAAgNcAAIDXAACA0gAAgNIAAIDSAACAzQAAgNIAAIDSAACAzQAUgM0AFIDIAACAwwAUgM0AAIDNAACAzQAUgLQAHoC0ABSA0gAUgMgAMnjNAAAIwxAegMhAAICqCB6AvgAegM0AHoDIAB6AyAAegMgAAIDIABSAzQAegLkAHoDDAB6AuQAogMMACoDXABSAzQAAgNIAHoDNAB6AzQAegM0AHoDSABSAzQAUgNIAHoDIAACA1wAKgNIAFIDXAAqA0gAUgNIAHoDSABSAyAAAYM0AFCSvADKAyAAUgMgAHoDIAB6AyAAygMgAHoDSACiAwwAogL4AMoC+AB6AwwAAgL4AKIDDACiA1wAogNIAMoDIACiAyAAogNIAMoDNAB6AyAAogMMAKIC5AB6AyAAogMgAMoDIACiAvgAogL4AHoC0ABSAtAAogLQACoC5AJaArwAoBG4AMoCRACiAqgAogK8AKIC5ADKAyAAygMMAMoC5AACAyAAAgNIAAIDSAACA0gAAgNcAAIDXAACA1wAAgNcAAIDSAACA1wAAgNIAAIDXAACA0gAUgNIAFIDIAACAyAAUgNIAAIDSAACAzQAUgLQAFIC5ABSAzQAUgM0AFIDIAAAEqgAegL4AHoCvAB6AyAAegNcAHoDSAB6AyAAegMgAFIDDABSAwwAegLQAHoC+AB6AvgAegMMAFIDXABSA0gAAgNcAFIDNAB6AzQAUgM0AFIDNAB6AzQAUgNIAFIDIAACA0gAUgNIAFIDNABSAyAAAgMgAFIDSABSAzQAebMgAABSvACiAzQAAgNIAHoDXAAqA0gAygNcAMoDcACiA0gAogNIAKIDNACiAzQAAgM0AKIDSACiA0gAAgNcAKIDIACiAwwAogNIAKIDXAB6A0gAogMgAHoDDAB6AzQAegNIAKIDSAAqAwwAogMMAFIC5ABSArwAogK8AHoDDAOaAvgAoBIIAHoCvACiAuQAygLQAMoC5ADKAwwAygLQAMoCRAACAzQAAgNIAAIDNAACA1wAAgNcAAIDXAACA1wAAgNIAAIDXAACA1wAAgNcAAIDSAACA0gAUgNIACoDDAACAwwAUgNIAFIDSAACA0gAUgLkACoC+ABSAzQAUgNIAWoDIAAAEwwAKgL4AHoDNAB6A1wAegNIAHoDSAB6AyAAegM0AHoDIAACAyAAegLkAHoC5AB6AvgAUgL4AHoDXAB6A0gAAgNIAFIDSABSA0gAUgM0AHoDIABSAyAAegNIAHoDNAACAzQAAgNIACoDNABSA1wAUgNwAFIDSAB6AzQAUfMgAAASlACiAzQAKgNIAFIDXAACA0gAygM0AKIDXACiA1wAogM0AKIDDACiAzQAUgNIAKIDSAB6A0gAAgNcAHoDNACiAwwAogNcAKIDXACiA0gAogMgAHoDNAB6AzQAogNIAMoDcAACAzQAogMMAKIC0ABSAyAAAgMgAMoDDAAqAvgAABKUAKIDDAB6AyAAogMMAKIDDADKAvgAygL4AMoC+AACAyAAAgNIAAIDNAACA1wAAgNcAAIDXAACA1wAAgNcAAIDXAACA1wAAgNcAAIDSAACA0gAKgNIACoDDAACAyAAKgNIACoDSAACA0gAUgLkAAIC5ABSAzUAUgNKoAIC5mAAQvggodMMAKIDNAB6A0gAegNIAHoDNABSAyAAegM0AKIDIAACAzQAegLQAKIC+ACiAwwAUgMMAKIDXABSA0gAAgNIAHoDSABSA0gAUgM0AFIDIABSAyAAegM0AHoDNAAqA0gAAgNIAHoDNABSA0gAegM0AFIDSACiAyAAUgM0AAASvAB6AwwAogNIAFIDSAACA0gAygM0AMoDXACiA1wAogM0AKICqACiAyAAegM0AMoDSAB6A0gAAgNcAKIDNACiAwwAogNIAHoDXADKA1wAogMgAHoDNAB6AzQAegNIAKIDXAACA0gAegL4AHoCvAB6AwwAAgM0AHoDDAACAqgAABJsAHoDDACiAwwAegM0AHoDIACiAwwAogMgAKIDDAACA0gAAgNIAAIDSAACA1wAAgNcAAIDXAACA1wAAgNcAAIDXAACA1wAAgNIAAIDSAACAzQAAgNIAAIDIAACAyAAUgNIACoDSAACA0gAUgLkACoCvABSAzVAUgM3wAICbyNwcrygAYL4AHoDNAB6A0gAogNIAHoDIACiAzQAegMgAKIDIAACAzQAUgLQAHoC5ACiAvgAegMMAKIDXADKAzQAAgM0AAIDSAAqAzQAUgM0AFIDIAB6AyAAegNcAHoDNAACA0gAAgNIAFIDXABSAyAAUgLQAHoDSACiA0gAUgM0AAASqAB6AvgAegM0AKIDSAACA0gAogMMAKIDXACiA0gAogNIAKICvACiAyAAogM0AMoDXAB6AzQAAgNIAHoDSAB6AwwAegNcAKIDXACiA1wAogMMAKIDSACiA0gAegNIAMoDcAACA0gAegMgAFIC+AB6AwwAAgMgAFIC+AB6AvgAABK8AHoDIAB6AwwAegM0AHoDIACiAyAAegMgAFIDDAACAzQAAgNIAAIDNAACA1wAAgNcAAIDXAACA1wAAgNcAAIDXAACA1wAAgNIAAIDSAACA0gAAgNIAAIDIAAqAzQAUgM0AAIDSAACA0gAUgLkAFIC0ABSAyDAUgNKoAIClmJYwpRgAUL4AKIDIAB6A0gAogNIAMoDNAB6AzQAegM0AKIDIAACAyAAUgK8AHoDDACiAwwAegL4AKIDSACiAzQAKgNIAAIDSABSAzQAAgNIAFIDNAB6AyAAegNIAHoDNABSA0gAAgNIAHoDSAB6AzQAAgKoAHoDNACiA0gAegMgAABCvABR0uQAogNIAKIDSAACA0gAogM0AMoDSACiA0gAogM0AKIC0ACiAwwAogM0AKIDSAB6A0gAAgNIAKIDSACiAyAAogNIAHoDXACiA1wAogMMAKIDSADKA0gAegNIAKIDXABSA0gAegMgAHoDIAB6AwwAAgM0AFIC+AB6AvgAABKoAHoDDAB6AwwAegM0AHoDIACiAyAAegMgAFIDIAACAzQAAgNIAAIDSAACA0gAAgNIAAIDSAACA1wAAgNcAAIDXAACA1wAAgNcAAIDNAACA1wAAgNIAAIDIAAqAyAAUgNIAAIDSAACA0gAUgLQAFIC0AB6Aw4gUgNLQCoC+UABAkQAAPIwAKIDDAB6AzQAogNIAKIDIACiAyEgegMiAHoDDSACAwwAegLQAHoC5ABSAwwAUgMMAMoDNAACA0gAegNIAAIDSABSAzQAUgM0AHoDNABSAzQAUgNIAHoDNAB6AzQAUgNIAHoDSABSAyAAAgKUAHoDIAB6AyAAegMgAAByvAB5otAAUgNIAKIDXAACA0gAogL4AKIDSAB6A0gAogNIAKIDIACiAyAAegM0AHoDSAB6AzQAAgNIAHoDSACiAyAAogNIAHoDXACiA1wAegMgAKIDNADKA0gAegM0AKIDSAB6A1wAUgM0AKIDIAACAwwAAgMgAAIDIAACAwwA8BLkAFIDDAB6AwwAegMMAHoDNACiAyAAegMgAHoDDAACA0gAAgNIAAIDNAACA1wAAgNIAAIDXAACA1wAAgNcAAIDXAACA1wAAgNcAAIDSAACA0gAAgNIAAIDIAAqAwwAUgNIACoDXAACA0gAUgL4AFICvAB6Aw3gegNK4AIC+UABUvgAALKUAHoDIABSAzQAegM0AKIDIADKAw4AegMP4AIClgAqAvgAegLkAHoC0AB6AvgAUgL4AKIDNUACAzYgAgMhQAIDNAB6AzQAegMgAHoDNABSAyAAUgNIAKIDNABSAzQAAgNIAFIDSABSAzQAAgMgAFIDDAB6AyAAegMMAACy5AB5UpQAegNIAHoDSAACA0gAogM0AMoDSACiA0gAogNIAKIDNACiAwwAogMgAAIDSAB6AzQAAgNIAFIDIACiAyAAogM0AKIDXADKA3AAegL4AKIDDADKAzQAogMgAKIDSACiA1wAAgM0AHoDIAACAwwAAgM0AAIDDABSAvgDcCKoAFHi5ACiAwwAegM0AKIDNACiAyAAUgMMAHoDDAACAzQAAgMgAAIDDAACA0gAAgNIAAIDSAACA1wAAgNcAAIDXAACA1wAAgNcAAIDSAACA0gAAgNIACoDIAAqAyAAAgM0ACoDSAACA0gAegMgAFIC0ABSAuZgKgMj4HoDIUABowwAAGJYAHoDIAB6AyAAAgM0AKIDIQB6AyOAegMP4AIClwACAr1gegLQAHoC5AB6AtAAegL4AMoDIgAqAyPgAgJaAAIDNABSAzQAegMgAFIDIABSAyAAegM0AHoDIAB6AzQAAgM0AHoDSAACAyAAAgMgAFIC5ABSAyAAegMMAADy0ABREqgAogM0AHoDSABSA0gAogM0AgoDSADKA0gAegNIAKIDNAB6AwwA8gMMAAIDSACiAzQAKgNIAAIDSACiAzQAogM0AKIDXACiA1wAKgL4AMoDDACiAzQAegMgAMoDNACiA0gAAgM0AKIDIAACAvgAAgMgAAIC+AB6AvgAAGL4AHmy+AB6AwwAegM0AHoDNACiAyAAegMMAHoDIAACAzQAAgL4AAICqAACA0gAAgM0AAIDSAACA1wgAgNdAAIDXGACA1wAAgNcAAIDSAACA0gAAgNIAFIDIAAqAyAAAgMgAFIDSAACA0gAKgMgAFIC5AB6AuVgAgMOAAIDIKAB4yAAACLQAAIDIACiAyEAAgMMoKIDNWACAw9gegMPYAIC5+ACAkXAAgL44KIC0cB6ArzAegLQAHoC0aB6A0vgAgIKQAIC0IBSAvgAegMgAFIDIAB6AyAAegM0AFIDNAB6AzQAAgM0AHoDNAACAzQAUgM0AFIC+ABSAwwAegLkAHky+AB40mwAegM0AHoDNACiAzQAogNIAKIDSADyA0gAegNIAMoDIACiAtAAygMgAAIDIAB6A0gAegNIAAIDSADKA0gAogM0AKIDXACiA1wAUgMMAMoDNAB6AzQAegM0AKIDNACiA1wAAgNIAKIDIABSAvgAUgMMAAIC5ACiAvgAAJLkAKFy5AB6AvgAogMgAKIDNACiAyAAogL4AKIDDAACAyAAAgMMAAICqAACA0gAAgMgAAIDNAACA12AAgNLgAIDSeACA0gAAgNIAAIDSAACA0gAAgMgAFIDIAAqAwwAAgMMAFIDSAACA0gAAgM0AHoC5AB6AuQAAgLQAAIDDADKAvgAABKoAAIDIUCiAw+AAgK+QHoC0qACAr/gAgKXgCoCl+ACApYAAgL6IHoCv+ACAlngogLkACoC0SB6A0ugAgKDIAICloBSArwAUgMgAFIDIAB6AyAAUgM0ACoDNACiAyAAKgMgAHoDNAAqAyAAKgMgAFIC+AB6AwwAegLkAHly+ABQkpQAegM0AHoDNACiA0gAygNIAMoDNAEaAzQAogNIAHoDIAB6AvgAogNIAAIDIAB6A0gAegNIAAIDSACiA0gAogMgAKIDXACiA1wAegMMAKIDNAB6AzQAogMgAHoDNACiA1wAAgNIAHoDIABSAwwAUgMgAAIC+ACiAvgAANL4AKEy5AB6AvgAegMgAKIDNACiAyAAogL4AKIDDAACAvgAAgMMAAIDDAACA1wAAgM0AAIDNAACA0kAAgNKIAICCUACAzQAAgNIAAIDSAACA0gAAgNIACoDNABSAwwAAgMgAFIDSAACAzTAAgMh4FIC0aB6AuWgAgKUoAIC+GAqAyAAABL4AAIC+SCiAvvAAgIegAICb0DKAtPgAgILYeICM8ACAjJgAgL5wCoC0+ACAh4gogKUAHoC0OCiA0sAAgLnwAIB9uACAghgAgMgACoDIAAqAyAAegM0AAIDNABSAyAAAgM0AAIDNAB6AzQAKgMgAAIC+AB6AwwAogLkAHnDDAAAUmwAegMgAHoDNAB6A0gAygM0AKIDNACiAzQAogNIAKIDIACiAuQAogM0AHoDIACiAyAAegMgAAIDNACiAzQAogM0AKIDSACiA1wAegMMAKIDIAB6AzQAogMgAKIDNACiA1wAAgM0AKIDSABSAvgAKgMMAAIDIACiAvgAAQLQAHkC5AB6AvgAegMgAKIDIACiAwwAogL4AHoDDAACAvgAAgL4AAIC0AACAzQAAgNIAAIDNAACA0gAAgM0AAICgAACAyAAAgM0AAIDSAACA0gAAgNIAFIDIABSAvgAAgMMAFIDNABSAzVgAgMj4AICWsB6AoPgAgLlwMoC5uHiAvoAADL4AAHS5MCiAvpgAgK94AICWqFCAquAAgKW4AIB98ACAc7gAgL5gAIC5+ACAkaAogJsAHoC+IACAzcgAgMPQAICHwACAeCgAgMgACoDDABSAyAAegMgAAIDNABSAvgAUgM0AFIDNABSAyAgegL4AAIC5ABSAvgAegLkAHoDIAAAErwAogMgAHoDDAB6AzQAogNIAKIC+ADKAzQAogNIAKIDNAB6AtAAygMgAKIDNACiAyAAUgM0AAIDSACiA0gAogMgAKIDNACiAzQAegL4AKIDIAB6AzQAogMMAKIDNAB6A1wAAgM0AKIDIABSAyAAUgMMAAIDNACiAwwAAUKoAHjS5AB6AwwAegMgAKIDIACiAwwAogL4AHoC+AACAvgAAgLkAAIC0AACAvgAAgM0AAIDNAACA0gAAgNIAAIClAACAuQAAgM0AAIDSAACA0gAAgM0AAIDNABSAvgAAgMMAFIDNAB6A0lAAgM3wAICbwB6AqvAAgLSAFIC5+B6AvpgAHL6AAGSqSCiAvgAUgLRQZIB9oACAlvAAgKX4AICC+ACAbsgAgK9IFIC56B6AkbgegJEQHoC0CBSAzagAgMP4AICH8ACAeFgAgMMAFIDIAB50yAAebM0AAGTNAB5YvlAUUL54FEi+aAo8vqgUNKpgACilABQcqgAoFK8AHgivAAAEoAAegMMAHoC+AB6AzQAogM0AKIC5ADKAyAAogM0AKIDSAB6AtAAogMgAFIDNACiAzQAegM0AAIDSAB6A0gAegMMAFIC+AB6AwwAegL4AHoC+AB6AvgAogMMAKIDDAB6AwwAAgL4AHoDIAB6AwwAKgMMAAIDIAB6AvgAKXLQAHiS0AB6AwwAegMgAHoDIAB6AwwAogL4AHoC+AACAyAAAgMMAAIDDAACAwwAAgM0AAIDDAACA0gAAgNIAAIC+AACAvgAAgM0AAIDNAACAzQAAgM0AAIDIAAqAvgAUgLkAFIDDABSAzUAAgMjoCoCl0B6Am+gUgLmIHoCv+ACAw6AAMLn4AFRfeCiAmwAefLloAHCM+B5om6BQXKrgAFSg0ABMlrgAQKooKDiqYAAsgkgUJJsAKBigAAAQr5AABL7AAASlgEYEqjAABK8AAASqAAAIrwAAFLkAFBy5AAAotJAeNJb4CjxzeABIm8gAUH1wRlxkAABoqgAAcKoAFHjDAB4ErwAogMgAHoC+ACiAzQAegM0AKIC0ACiAzQAygM0AKIDNAB6AtAAogL4AKIDNACiAzQAogM0AAIDSAB6AzQAegMgAAIC+AB6AyAAegMgAAIDIAACA0gAAgNIAAIDSAACAzQAAgNIAAIDXAACArwAUgLkAAIC+AACAuQAAbLkAHhi0AB6AyAAKgMgAHoDIAB6AzQAogMMAHoC5AACAyAAAgMMAAIC+AACAyAAAgMgAAIDDAACAzQAAgM0AAIC5AACAtAAAgM0AAIDNAACAzQAAgM0AAIDIABSAwwAUgL4QFIC+ABSAw2AAgLlgAIClUAqAoJgogKq4KICl+ACApagUSKDQAARkcAAElgAACJsoABCHcAAYh1BQJJs4WiyvKHg4qhgyQKoAMkygAG5YoAAeYKAAFGy+ABR0uRAefMOAFICg6AqAgpgAgLkAAIDDAACAwwAAgMgAKIDNCACAyKgogIzgAIBfiHiAlihGgIcAPIBzAB6ArwAegL4AHoDDAB4UtAAebMMAHoDDACiAzQAegM0AKIC+ACiAyAAogM0AKIDNAB6AtAAegMMAMoDNAB6AzQAegMMAAIDNAB6AzQAogMMAAIC+AB6AzQAegM0AAIDNAACA0gAAgNIAAIDSAACAzQAAgNIAAIDXAACAwwAUgMgAAIDNAACAzQAKeM0AAAi0ABSAwwAegMgAFIDDAB6AyAAogMMAKIC+IACAwwAAgLkAAIC5AACAvgAAgLQAAIC0AACArwAAgK8AAIClgACAoKAAgKCAAICqAACAqgAAgKAACoCvAACAtEAKgK+4AICMcACAqtgAgHOYAIBpAACAtAgAgMioAICb4AqAvkgUgL4wKIC0CB6AqgAegLkAKIC5AB6AvgAegMgAKIDIABSAuQAegMMAFIDDAKCAvgAegKoAHoDIAB6AwxAUgMOwAICM8ACAgrAAgKoQAIDIAACAyAAAgMMAHoDIAACAyKgUgKr4AIBzqGSApQgAgJYAAIBuAACAuQAegMMAFIDIACgoyAAeWK8AHoC5ACiAwwAygM0AKIDIACiAzQAogMgAKIDNAB6AtAAegLkAMoDSAB6AyAAegM0AHoCqAB6AjAAegL4AAIC0AB6AwwAegM0AFIDIAACAzQAAgM0AAIDNAACAyAAAgNIAAIDcAACAyAAUgMgAAIDNAACAyAAKgNIAAAS5AB6AzQAUgMMAHoDDACiAyAAogMgAFIC5uAqAmzCWgMMACoDDABSAwwAegL4AMoDDABSAyAAUgM0IFIDIsACAtPgAgIKwFIC0CBSAwwAUgNIAFIDIAACAw1AUgMjwFICq8B6AuYgUgJFoAIB9AACArwgAgMOgMoCRyACAyEAUgMgAHoC5AB6AtAAegL4AHoC0AB6AuQAogMgAMoDIAB6AvgAogL4AHoDDAB6AwwAegLkAHoDIAB6AwwAegMM4AICC2ACAc8gAgKUoAIDIAACAyAAAgMgAAIDIAACAyJAegLn4AIC0sOaAoAiMgL4AAICRAACAtAAogLkAAIDDACg8wwAeRJYAHoCCACiAlgAogL4AHoC0OCiAvmAogMMQHoDDAB6ArwAogLQAMoC+ACiAwwAegL4AHoCvABSAmwAAgLkAAICqABSAvgAegMgAHoDIAACA0gAAgM0AAIDNAACAyAAAgMgAAIDXAACA0gAAgMgAAIDNAACAzQAAgM0AAAS0ABSAyAAUgMMAHoDIACiAyAAegMgAHoDD6AqAh0AegNIAFIDSABSAzQAUgM0AFIDIAB6AyAAUgMgAFIDImACAvvgAgIfAHoCvIBSAyAAUgM0AFIDIAAqAw0gKgMjwKICq4BSAqrgUgJYYAIB4ADyAuQAAgMMYAICCKCiAwwAUgMgAHoC5AB6ArwAogLkAKICvAB6AuQAogMgAKIDIABSAwwAogLkAHoC+AB6AwwAegLkAHoC+ACiAwwAegMMYAICHsEaAgrAAgJsoAIDDAACAyAAAgMgAAIDDAACAyIgegLnwAICqSKqApQAAgMgAMoDDAGSAvgAogMMAHoDIAChQyAAoNKUAKICCACiAkQAogL4AHoC+iDKAyPAAgKpIKIC+ADKAwwAygMMAKIDDABSAyAAAgL4AAIC+AACAqgAAgIcAAICWAACAuQAegMgAHoDDAACAyAAAgM0AAIDNAACAwwAAgMgAAIC+AACA0gAAgMgAAIDNAACAyAAAgM0AAAS0ABSAwwAUgMMAHoDIAB6AzQAegMgAFIDD+ACAfVAegNIAKIDNAB6A0gAUgMgAFIDIAB6AyAAUgM0AHoDNiACAvvgAgIzAHoC0GBSAwwAUgM0AFIDIABSAw0AAgMPgKIC50CiAoMgUgIyYAIBuMCiAuQAUgLkAAICHACiAwwAKgMMAFIC+ABSAtAAegLkAHoCqAB6AtAAogMgAKIDNACiAwwAegK8AKIC+AB6AwwAegL4AHoCvAB6AwyAegL54AICCaB6AkRgAgIwAKIDDAACAyAAAgMMAAIDIAAqAyGgUgLnQAIClWIKAhwAAgMMAAIDDAACAvgAogL4AKIDDAB5kwwAeHKAAHoCMACiAggAogLkAHoC+eCiAzbgAgJFAHoC0ACiAzQAygMgAKIDNABSAyAAAgL4AAIC+AACAyAAAgLQAAICvAB6AuQAegM0AHoDIAACAzQAAgMgAAIDNAACAwwAAgMgAAICMAACAzQAAgMgAAIDIAACAzQAAgM0AABCvAB50uQAegL4AFIDIAB6AyAAegMMAHoC++ACAc2AUgNIAHoDNAB6AzQAUgM0AFIDIAB6AyAAUgM0AFIDNeACAw/gAgJvQFIC0KBSAvgAUgNIAFIDIABSAwyAAgMPAMoC5yDKAltAUgJvwAIBaUIyAuQBagMMAAICWACiAvgAUgMMAHoDDAB6AtAAegLkAKICqAB6AtAAogMMAKIDIACiAwwAogKoAHoC+AB6AwwAegL4AHoClAB6Aw1AegL7wCoCRqCiAgggAgJYAHoDDAACAyAAAgMMAAIDDAB6AyAAAgLkwKIC0AACAeAAAgKoAAIC+AACAvgAAgL4AKIDDACh4vgAACKAAKICbAB6AfQAogLQAAIC+ADKAyBgUgKAAKIDDACiAyAAogMMAKIDIAB6AyAAKgL4AAIC5ABSAvgAAgL4A0oC+ACiAwwAegMgAHoDDAACAyAAAgM0AAIDNAACAyAAAgMgAAICvAACA0gAAgMMAFIDIAACAyAAAgM0AChylAB5ouQAegL4AFIDDAB6AyAAegLkACoCv4ACAh2gUgM0AHoDSAB6AzQAegM0ACoC+AB6AyAAUgM0AHoDNMBSAw2gUgLlQCoCqAB6AuQAUgM0AFIDDABSAvgAAgLlwMoC+0DKAguAegIz4AIBpYGSAtAAAgKoAAICbAB6AwwAegMgAHoDDAB6AuQAegLQIMoCqCB6ArzAogMMAKIDIACiAwwAegKoAKIDDEB6AvjgogL5AHoDNACiAwzgegL7QMoCqsCiAqigAgLlQHoDDUACAwwAAgL4AAIDDAB6AwwAAgK8AFICgACiAtAAegLkAKIDDAACAvgAAgK8AHoC+ABSAuQAABJsAFICqACiAfQAygK8ACoC5ACiAyABGgMgAKIDDACiAyAAogMgAKIDIAB6AwwAegMMAAICqAACAlgAygIwACoCHACiAtAAegMMAHoDDAACAyAAAgMgAAIDNAACAyAAAgMMAAIC+AACAzQAAgM0ACoDIAACAyAAAgM0AFCyqABRcrwAegK8AAIClAB6AqgAAgK8AAIDDmACAoFgUgM0AFIDNAB6AzQAegM0AFIDDAB6AwwAUgMgAHoDIAB6AwwAUgL4AHoCvABSAuQAUgM0AAIDIABSAuQAAgLkgMoC5yCiAbvAKgJH4AIBkcHiAqgAogL4ACoC+AB6AwwAegMMAHoC5OBSAvqAegK+wKICqkB6AqtAogMOgHoDDSCiAvgAAgKAAKIC0cB6AueAogJbYHoB4cFqAuZi0gKXwZIClqFCAjJCggK/wAIBuwACAhyAegLkAHoCRAACAmwAKgJEAHoCRACiAvgAegL4AFIDIAB6AvgAAgNIAHoDIAB6AvgAABKoAFIC+AB6AhwAogK8AFIC+AB6AuQBagMgAMoC+ACiAzQAogMgAKIDIABSAyAAegMMAAIC0AACAkQAUgGkAAIBzAB6AoAAegL4AHoDDAACAmwAAgMMAAIDIAACAwwAAgL4AAIC+AACArwAAgMMAFFjDAAAotAAABKoAKBSlAB5grwAegMMAHoC5ACiAuQAUgLkAAIDDAAqAyAAUgM0AFIDNAB6AzQAegM0ACoDDABSAwwAUgMgAHoDIAB6AwwAKgMMACoCvABSAuQAKgL4AAIDIABSAvgAAgLkQHoC+sBSAbvgAgIL4AIBzgACApQAAgL4AMoDDAB6AwwAUgMMACoC5UB6AvvAKgKD4AICH+ACAkegAgKr4AIC5cCiAuQAKgKAAFIC0YB6AtMAAgJGwAICRoACApfAKgJHwCoCbsACAc4AegKX4AIBu0ACAeDAKgLkAHoCbABSAhwAUgKUAAICMACiAwwAegL4AFIDDAB6AwwAKgNIAHoDIAB6AwwAeFKoAHnC+ACiAjAAogLkAHoC5AB6AuQBGgMgAAIC5AB6AyAAygMgAKIDIABSAwwAegL4AAICvGACAqhgAgJEQAICWAAqApQAegL5QKIDDcACAh1gAgL4AAIDIAACAyAAAdL4AAESbAAAYmwAABL4AACSvAFBQtAAAgL4AFIC0AB6AtAAegL4AHoC5ACiAuQAUgLkAAIDDAACAzQAUgM0AHoDNAB6AzQAegM0AFIDIAB6AvgAegMgAHoDIAB6AyAAAgMMAFICvAAqArwAUgMMACoC5AAqArwAAgLQAHoC5oACAgvgAgIxwAICMwACAjEgAgK8AFIC0AB6AuQAUgLkACoC+OB6AueAegKD4AIBz+ACAlvgAgIL4AICvgB6AuQAKgKUYFICvIBSApSAAgKoQFICgiACApfgAgIewFICgmB6Ah2gKgKr4AIBu6ACAbkgAgLQAFIClAB6AcwAegKoAAICHACiApQAegLQAFIC+CBSAvhgKgMgYHoDIIB6AuSgeJK84Hly0QB6AjEgegKVoKICvWDKAvgBGgMMACoC+AB6AwwAogMMAHoDDABSAvmgegL6oFICluBSApbgAgH2oFICCGACAkQgUgL6oFIDD+ACAS6gAgLkwAFC5AAAIoAAeCKoAljSvAB5kwwAygM0AHoC+AACAzQAAgMMAHoCqAACAtAAAgM0AHoC+ACiAuQAUgLQAAIDDABSAzQAUgM0AHoDNACiAzQAegM0AFIDIAB6AvgAegMgAFIDIAB6AyAAAgMMAFICvABSArwAKgLkACoCvAAqAtAAAgLQAHoC0SFqAeGAAgH1YAICboCiAfTgAgLQAKICvMCiAtDgegLQACoC0KB6AtMgygKXwAIB44ACAltgAgJv4AICveB6AtIAUgKXAFICgyBSAlsAKgKBAAICWYACAh+gAgHPwCoB4+BSAblgAgH3wAIBp+ACAaWAAgKpgFIClcBSAaXgegKqAAICHSCiAh4gegKWAboC5qB6AubgogL6wKIC5yBSAr9AUQJHgHjyb6B6Ac6gegJv4FIB4qBSArzgogL5AAICqGBSAw1gogMNoHoDDaB6AvoAUgLn4AICg8ACAh/AAgFWoCoBkGACAeAAegMOIFIC+yACAX9AAgJa4ABCHIAB0vgAAgMgAAIDDACiAyAAegM0AFIC+AACAzQAAgMMAHoCvAACArwAAgMMAKIC+ACiAtAAUgLQAAIC+ABSAwwAUgM0AFIDNAB6AzQAegM0AFIDIAB6AwwAUgMMAHoDIAB6AyAgAgMMACoC0AAqArwAAgKoAAICvAACArwAAgLQgHoCvgKCAeLgUgHOoAICMsGSAVVgAgJE4RoCguCiAfcg8gG4wCoCgMBSApVgogK9YAICb4ACAoPAAgJvgAICgkCiAqogUgKX4AIBk8ACAZNgKgGSYAICH+ACAWvgAgFD4AIBf+ACAWtAAgFXIAIBpsCiAZPAAgG74AIBk2DyAbvgAgGn4AIBugAqAWvAAgGnIvoBQ+ACAUPAAgEvIKICR+ACAc/gKaFr4FBRa8BSAX5AogJvwFIBkuCiAh8gygJbgAIBugCiAvvAegLTwCoBa4ACAfXAUgL74AIBz4ACAZFAAgF8QeICgAFqAmzgAgKWQvoCv4ACAZOAAgFrAABhpKABszQAAgNIAFIDDAB6AwwAegM0AFIC5AACAyAAAgMMAHoC+AACAtAAAgMgAKIC+ACiAuQAKgLkAAIDIABSAwwAUgM0AHoDNABSAyAAegMgAFIDIABSAvgAegMMAFIDNYB6Aw7AAgKpwFICvABSAqgAAgKoAAIC0CACAqlgAgKBoFICg6AB0bvgAdFrgCoBu8ACAVaBkgIyoAIBz6ACAZPgAgFp4ZICH0ACAguAAgF/YAIBf8ACAZPgAgEbYAIBG+ACAWvgAgFCgAIBG2ACAbphugFr4AIBp8ACAZMgKgFrAAIBpyACAX/AAgHPoAIBk4ACAVdgAgFrgAIBVwDyAVcgAgFX4AIBk+ACAX/gAgFrYAIBVwACAS7AAgEugCoCb+ACAjPgAfFD4AAhQ4ACAX3gegKXAHoCCoB6Ar9AygJv4AIBViBSAr6AKgKWQFIB9aBSAX+gAgF/wAIBk8EaAVVB4gK8AqoC0CLSAm6gKgLn4goCggACAafgAgFXgACBagABguXgAgMMAFIDDAB6AyAAegM0ACoC0AACAvgAAgL4AFIDDAACAtAAAgM0AKIDDAB6ArwAUgLQAAIDDABSAwwAUgM0AFIDNAB6AyAAUgM0AFIDIABSAuQAUgL4AFIDNaB6AzfgAgJaQHoCvAAqApQAAgKqIRoCgqKCAeOAeBGn4AIBa+ABIX/gAPFX4yIBa+IyAUPgAgGT4AIBf4ACAaeAAgG74AIBVuB6AWvAAgGTgAIBa4ACAS+AAgFXYAIBL+ACAVegAgEvoAIBQ8ACAX7iMgF/wAIBa+AqAX+gAgFX4AIBV+ACAVfgAgFX4AIBp+ACAX7gAgHiwCoBpeCiAc8gAgGS4AICHmACAc+AAgGmgWoBuyACAWpgKgF+4AIC08ACAafgAgGSwAARQ+ACAWrgegKAwHoClSB6Ar7gKgKD4AIBViB6AqrgegJuoAIBVcG6AePAAgF/wAIBu8CiAVVC0gLkA3IC5AHiAr4AAgL6gMoCl+ACAZPgAgGnoAChf+ABYfcgAgKAgCoC+AB6AwwAegMgAFIC0AACAuQAAgL4AFIDDAB6AvgAogM0AKIDDACiArwAUgLQAAIDIABSAyAAegMgAHoDNAB6A0gAegM0ACoDIAB6AuQAegMMAFIDDYBSAzfgAgKCgHoCvABSAmwgAgKqoHoCg8ACAbtAUBFX4AIBQ8ABQRvgANEboAIBQ6ACARvgAgEv4AIBpyB6AWvAUgFr4AIBQ8ACAS/AAgEvwAIBQ+ACAS/gAgEbgAIBL+DyAUPAUgFrwAIBG+ACAS7gAgG6oAIBawDyAc9gAgF/4AICH2ACAeHgKgGR4AICCwACAaagUgFW4PIBVuB6AZMBagFWwPIBayACAVfAAgFXYAIBfODKAeBAegIKggoBf8ACAVXAegIe4AARV4ACAVXAAgJuYCoBzyKCAc4gUgKCYUIBpyCiAfdgogF/gAIBp4AqAffAAgF/4AIBp+ACAWliggLQAyIDDAIKAvgDIgLlgWoC5+ACAbuAAgGngHjRf8ABMX9AAgH0oFIDDABSAwwAUgM0AFICvAACAuQAAgL4AFIC+AACAtAAUgMMAKIDDACiAtAAegLkAAIDDABSAyAAegMgAHoDIACiA0gAegM0AHoDNAB6AtAAegL4AHoDIUB6AzfAAgKqoHoCgCBSAoAAAgK+YAICl8ACAeMA8BF/4AIBk+ABcS/gAKFDoAIBG0ACAVegAgFDwAIBfoHiAVdAAgFXIHoBVsG6AS9gKgFDwFIBL+ACAUPBGgEv4PIBB+FqAS+gUgEb4AIBLwGSAaZCWgKD4MoBu+DKAWvgAgFroAIBa+ACAS9AKgFrgboCl+ACAjPgAgEb4AIBQ6CiAVfgAgFXoAIBL+ACAZPgAgFDwHoCHoIKAoJhugKWggoBuYDyAghAygJaQRgRpoFCAeMAAgHi4AIBk0KqAeNAogJHQgoBz8KCAZMgogFrIAIBk8ACAc/gAgFDgCoBp+FCAX3iCgKBQloDDALSAvmg8gL6IoIC+yAqAjPAAgGn4ADxp+ABEUOAAgHM4FIC+ABSAwwAUgM0AFICvAACAtAAAgLkAHoC+AAqAtAAAgK8AHoC5ACiAvgAegMMAMoDIAB6AzQAegMgAFIDNAB6AzQAegM0AHoDNABSAuQAegMMAHoDDQB6AzeAAgLS4HoCgGB6AlgAKgK+YAICq+ACAbsAABFrgAIBG0ABoafAAHEv4AIBQ+ACAS8AAgF/IAIBaoAqAkdgAgIKYKIBpkBSAZNgAgFX4AIBk+ACAZPgAgEvwAIBV+ACAS9AUgEvYAIBQ4BSAVegAgF/4AIBa8ACAUJAAgFCAAIBQeACAUNgygEvQKIBu8ACAh/gAgEb4AIBG8DyAZPhQgHj4AIBQ8ACAUOgAgFDQPICM+ACAh/gAgILgFIBaQACAkRiggGm4HgSCuACAc/gAgEboAIBL+ACAc/gAgGS4AIBp6ACAUKgKgFDwWoBL+AqAX/gAgEHQAIBz+ACAX/gAgFXAAICHMLSAoKBugF/4AIBp+ACAWvgAgHj4AEhz+AA4WvAAgGlICoC+AB6AvgAegM0AHoC0AACArwAAgL4AHoC+ABSAtAAAgHgAAIB4ACiAzQAogMMAMoDIABSAwwAegLkAHoDDAB6AyAAegMMAHoDDABSAvgAegLkAHoDDWCiAzfgAgK+YFICbCBSApQAUgLSIAICq+ACAeMgyCGT4AHxL+ABwVegAFEv4AIBL+ACAVXhugGT4AIBu+ACAafgAgHP4AIBL+ACAS9gAgFX4AIBp4ACAbvgAgEv4FIBz+ACAVYgogF/wAIBG0ACAZPAKgFqYAIBVgACAVUgAgFpQAIBVUACAVdAygEbwAIBk2ACAUOgAgEHgAIBB0ACAWtgogEvoAIBG6ACAVfgAgEvgHoBusACAc/gAgHjwAIBaSACAhxAAgIK4AAR9+AB8VfgAgFrwAIBQ8ACAUOgAgFD4AIBQ6ACAZNA8gGTwZIBV+ACAafgAgEbwAIBa6G6AVegAgEbIeIBVuFqAX+gAgFD4AIBG+ACAUPgAgFr4AFBf+AA0ZPAAgFpQAIClAB6AtAAegJEQHoCWKFqAviAAgMMAHoDDAB6AuQAAgKAAAICgACiAzQAogMgAMoDIAACAuQAAgL4AMoC5AB6AvgAKgLkAFIC+ABSAuQAegK8AHoC+MCiAw9AUgLTACoCbGAqAoAAegLSACoC0+ACAgtAyEGngAHBQyAB8X+AABFr4AIBQ+ACAVfgAgEboAIBa4ACAUPAAgEb4AIBQ+ACAUNgAgEawUIB48AqAjPgAgEuYFIBp+ACAWvgAgFXgAIBLmAqAbpgAgGTgAIBG6ACAVfAAgFX4CoBk+ACAVcBkgEv4AIBV+ACAUPAUgEv4AIBV6AqAUPgAgEHgAIBG0CiAX7AAgFr4AIBfcB6AbvBGgH3wWoBf0PCAjIjwgH2oUBBp6AB0VfAAgFW4AIBQ6ACAUPgAgEv4AIBL+ACAS/gAgFX4AIBQ6ACAZNgAgFXwAIBf8ACAc/gAgEb4AIBfyDJ0ZPgAaGTgAFxQ8ABMVfgAQFXgHjRa4AAoX+gAHGlAFICgAAqArwAAgHigFIB4yFCAtLAAgMMYHoC5AB6ArwAogLQAMoC0ACiAyAAogMMAMoDIABSAwwAAgL4AHoDIABSAyAAUgMgAFIDNAB6AyAAogL4AZIDDCCiAuXgAgL5wWoC5ABSAtAAKgKBoAIC50GSAkcgAGF/4AGxQwAqAadgABFXAAIBa+ACAX+AKgG74AIBL8ACAZPgAgFX4AIBQsACAWvAAgEZQUIB9UFCAh5BugJHYAICq8ACAZPgAgFD4AIBG8ACAUNg8gF/4AIBQ+ACAS/gAgEH4AIBQ8ACAS7gAgFD4AIBB6ACAS9gAgFrIAIBVyACAVeAKgFDoAIBQuACAPMgAgEHoCoBVcHiAffgAgF/ItHhfqDJweHAebG6YABha+B5cbqgAVGRwCkxV6ABIVdgoPFDoADhL8AAsUKgyKGTwUBxayFAYX7AKEFXIAARkuAAEZIAABFWoCgRVaDwQWrCCGFDQKChQ0AA0S+gAQFrwAExu4DIcZPgKaG5YHoC5ABSAuQgKgH2oCoBp+ACAqsgAgMMgHoCvAMiAtAAAgLkAAIC+ACiAzQAogMgAMoDIABSAwwAAgMMAHoDIABSAwwAegMMAHoDNAB6AyAAogL4AHoC+AB6AuQAAgL4AFIC5ABSAuQAAgK9oAIC58ACAjOAAJF/4AGBV+ACAZNAKBEv4AIBpgDyAgoBagJv4AIBL8ACAS/gAgFD4AIBa+AqAX7AAgFBgAIBaaACAacBkgIL4AIB96BSAWvgAgEbQAIBL2ACAS+gygFDwAIBV8ACAS+gAgEboAIBG4ACAVbBagFC4AIBV+CiAX+gegFqwFIBawACAePgAgHPwAIBkcACAWuAAgFCwHjRVoAoEaYAKBF9wMghVuAAUabAAGFqYABxpyAAoX6AKLHPIADhp4AA8VegeRFD4AExL6ApUPNgAXEb4AGBVwGRsX9gecFCoAIBV8ACAWrhugHjIFIBz8ACAafgAgFD4AIBL0AqAS8AKgGT4AHBp4AAUX/AAgFVoHoC0ABSAtAAUgIJQAIBkYB6AlkgAgL4AHoC0ACiAtAAegLkAHoC0ACiAyAAegMgAKIDIABSAvgAAgMgAFIDIAB6AyAAUgMMAFIDNAB6AwwAegL4AHoC+AB6AuQAAgL4AFIC5ABSAuQAAgLR4AICv+ACAaeAAKFD4AFhV+ACAUPAABEv4AIBQ4KCAS/iCgEvgAIBL4ACAS+AAgF/wAIBQ+ACAULAegH2oAICCwFCAWqgUgHPIAIBVyB6AgvgAgGTgAIBa4ACAfXgAgIewRoBzqCiAUJAAgEGYPIBLoACAVZgAgFDwAIBa0ACAZNAUgH3wAIBz4ACAgvAAgFDgAIBu+ACAVfgANFqoFCRk4ACAWqgygF9oboBf+ACAVdgAgG7wACx42ABYS6gKgIzQAIB48ACAUOgAgFX4AIBGwACAS7AygEZ4AICHuFCAh5gAgG7gAIBG8ACAX4iCgJGoAIBp8ACAX4iqgJH4AICC4CiAUPgAgGT4AHxz2AAIX/gAgFp4FICqAACAvgAegIcACoBLABSAhwAAgL4ACoC0ABSArwAKgLQAFIDDABSAyAAUgMgAHoDIABSAwwAKgM0AAIDNACiAwwAUgMMAHoDIAB6AyAAegL4AHoC5AB6AtAAKgL4ACoC5ABSAuQAAgLRoAICq4ACAjOgANF94glCHwFCAr+AABFrQHoBG0ACAWtgAgFXAAIBa+ACAUNAygFr4AIBL+ACAQZgogHigUIBuyACAVbgygF/ARoBa4ACAZPAAgEuoFIBz+ACAZPgAgFXgAIBL+ACAUOAogGT4AIBf+ACAZMgAgF/gAIBa4ACAULAygIegRoCg8ACAh/gAgFqYHoCW6AAkWtA8JFXwAIBL+ACAUPAAgFX4AIBQ8ACARvgAgG74ADhL+ABMS/gAgF/QAIBk+ACAVfgAgFX4AIBQ6ACAaeA8gGlYWoCl+ACAZOgAgFqwAIBVoACAfcBGgJHAAIBQyB6AWriCgIL4AICR4ACAS/gAgEv4AIBa0DIEWvgAgFWAHoClAAqAvgAUgJEAAIBpABSAfQAAgLkACoDDABSAwwAUgKoAHoC+ABSAyAAUgMgAHoDDABSAvgAUgM0AAIDNACiAvgAegL4AHoDIAB6AwwAUgL4AHoC0ABSAtAAUgL4ACoDDABSAuQAKgLRIAIC+0BSApeAAPFroUEhz8ACAlvgAEFr4AHRV4B6AjNgegIyIAIBz+ACARvgAgEHoAIBL6ACAQfgAgG74AIBu8ACAX8gegG74AIBu8ACAS/AAgFWQHoB98AqAaegAgF/YZIBB0BSAWqBGgHP4AIBfsACAX+AAgFX4AIBV6ACARtA8gIzgFICgwAqAbvgAcEvAUAyHkFA4brgKgHj4AIBV+ACAVegAgF/oAIBB0AqARuAAgEvwAEBQqG5AX/gAgG7QAIB9+ACAZPgAgFWoPIBzyIyAoLAAgIx4CoCWmACAZIAAgEuQAIBQ8ACAX/gAgFrIAIBB+ACAUMiMgG74AICW6ACARuAAgEvwAIBLyBQEX/gAgFCICoCgAAqAvgAAgJEAAIBfAAqAfQAKgLkAAIDDAB6AwwAUgKoAFIDIABSAyAAUgMgAHoDIABSAvgAegMgAAIDNAB6AuQAegL4AKIDDACiAyAAegL4AKICqUAqAtGgKgLl4FICleACApRAegLRAAICq4FqApfAAREb4ADxL+ACAS/gAGEb4AGhL8ACAVdAAgF/4AIBa0DyAffgAgFrwHoBf6ACARtAegH3oAIBf+ACAS9gegIL4AIBk2ACAc8gKgH2gRoB4yDKAeOAAgHjYAIA84ACAS9gAgG7gAIBLsACAVegAgHPoFIBL8ACAS6gKgILwAIB4+DJYZOgABFDgPFBQSACAaXhagJHQAICM0ACAWugAgF+4AIBu2BSAVfAAgEb4CkxQgBQ0eOAKgJHQAIBk0ACAX6gAgGnQPIBu+ACAafgAgFWoAIBpCG6Ah5gAgHioAIBa2BSAVfgogGTAHoBz2B6Am8hQgH34MoCR8ACAUPgAgEb4AIBGuAoEUPgAgFCICoCMABSArwAAgJYAAIBVAACAZAAAgK8AAIDDAAqAyAAKgK8AAIC+AACAwwAUgMMAFIC+ABSAvgAUgMgAAIDNAB6AuQAegLQAHoDDAB6AwwAegL5YHoCq8BSAtPgAgJv4AIBz2ACAeDgUgL6AqoC00BSAjOAATEb4ADhL8ACAUPAAJEH4AFxL+ACAS/gAgEbwAIBG8FqAafh4gFXQHoBz6ACAQagKgIL4AIBQ+ACAX/gAgGSwPIBV+ACAX/gAgFrICoBfyACAfdgAgHjgAIBL0AqAVdgygG7AAIBp4ACAaYgygH2gAIBa6ACAZHgKYJaQCjh42AAERtgycEvQAIBGeAqAfeAAgG7oAICRyACAUMA8gHN4eICg0GSAZPhagDz4AFhLuHgokcBugKr4AIBz2EaAbtgAgH2wMoBa8ACAX+BQgF+YHoCCoFqAlpBkgIzYRoBu+CiARvgAgFXIAIBz0CiAlsgogFX4eIBp+ACAUPgUgF/4AIBkoAAEVcAAHFqAtBiWIMgYuUCqGKoAABRuAJYUggB4FLkAABC5AAAQrwAAFKUQABSvSBQYuSAKGLkAKBy+AAqAvgAUgMgAAIDNACiAvgAegL4AKIC+AB6AwwAegLkgHoCvsAqAkfgAgHPwAIBk2ACAjFgUgLT4qoCg+ACAc/gAWEvwACxQ+ACAUPgAMEb4AFBQ+ACAS+gAgFX4AIBG0ACAPPgegFDwAHxV4AB0S+AAcFX4AHBp8Apwh/gAdDy4AHRG6BR0ZLgUfG7wAIBG4ACARuAAgFDIAIBz+ACAS/gAgF/YCoBfsABgc3goOHiAABSMmAAEkWgAGG7wAERk+ACARvgAgEH4AIBLkG6AqvAAgJH4AIBu6ACAadAAgGm4KIBQyG6ARrhugFD4AGRG+AAcVehagJGICoCgwAqAm/AegFXgPIBk+ACAZPAAgFXYAIBkwEaAoFhkgKCoZICgoACAZOAAgFqgAIBf2BSAaZAegHjoAIBQ+ACARvgAgFD4AIBVuAAIc1jIaKAYgmygiGRsueAobJuAAHBuiChwbggAcL4AAHS5AAB0uShQcLSYtHC+8G5sjHiqbMgACmjIAACAwwAUgMMAAIDDAB6AtAAegLQAKIC+ACiAuQAeeLQAKHC5eBRoc/gAXG6wClC0SABIuTAAPJuARjSWgAooc4gAHEbAHhRQsAAIQdAABEFoAARBqAAEUKAABEa4AARLyAAERuAoBFDYAAh40AAQUJA8FFCYFBRk2DwUacAAEEuYABBGyAAQZOAACFDQAARByAAERsAUBEHAAARVwFAERrAKBFpQFARzOAAceGgARJHgAGxVwACAUEgAgHNwFICH+ACAacgAgHOwAIBzyGSAadgAgF/YAIBayACAeLgKgG6gAIBz4AqAS9AogEbgAHBfuAoUVcBQgHOAKICgwB6AjOgAgHiYCoCC+ACAafgAgEawCoCRyAqAc8gAgF9IAICHWACAbvAAgIfYAIBV4ACAWtAAgIfYRoB4+ACAVfgAgEbwAIBB0AAUVfgAcGRgCoB4gAqAr/gAgJaoAIBVsACAZBgAgMMAAIC+AACAw0AAgLngCoCq+ACAoIAUgL4AAIDDAAAcrwAAFLQAbgi+AFAEuQAABKUYRgSbMIIEqiBuCK8wvhTDwKocm7AAKJvoUDS+uII8qiiWSKrQAFCgyABcX/hGaEbgFBhQ+AB8RvgAgEbYAIBBuACAVYgAgFDwAIBV+ACAWuAAgG6oAIB4wB6AZPgAgEv4AIBfqDyAkfAAgFXAAIBQyBSAZPgAgF/wAIBL+ACAUPgAgFXoAIBG+ACARvAAgFXQPIB94BSAjLgAgIJAAIB4OAqAWpgAgHjgAIBV4ACAc6gAgJGoPICM2ACAbugAgFX4AIBVyEaAfdgogIKgCoCH4ACAS/AAgEvgAHxG0AAIS/AAgFDgAIBz4ACAZPgAgGTwAIBz4ACAc/gAgFWgWoCl6ACAbvgAgFBoKICCUACAfbgAgKCoAIBa6ACARvgAgG7QAHRu8ABsZPgAZF/wAFxGqAAYUPAAYGSQAICMWBSAtLAAgILQAIBQ6AqAVVAAgMMAAIDDAACAyDCqgLnQAIC08B6AkYAegL4AAIC+KABojDgAcJEw0ny5OL6AyKiMgLS4AICC0ACAkZAKgLRgKIDD8BSApdAAgKDYCoClgAqAmwAAgLSIAIC54ACAh/gAcFDQMhRQ+ACAVfgAgFX4AIBG+ACAbvgAgFqYAIB98ACAbqhagHjoWoB94EaAgqgygG74AIBQ2B6AbvgAgFX4AIBL2ACAabBGgJHgCoBp8ACAPPgAgEuwKIBp+ACAUPgAgFDQAIBaoACAVagAgEsoCoBzyFqAX+AAgFXoAIBB6ACAeKgAgHPQCoBk+ACAWuAAgFXICoBz+ACAS/AAgFqoMoB9yDyAh/gAgEH4AIBL0DwERugAcFq4KGhkuABcafAAUF+YCkh4+AA8S+AKNFXYCihu0AAgVbgAGFpQABBfaBQEZGgABHiIAARLoAAEUJAABEuwAAxLuAAUS8gUHFDQAChG2BQkVYAoTIxoAICleBSAr/gAgHPwAIBB+ACARlgUgL4AAIC+AACAwyi0gL7IAIC+4ACAkZAogLQAAIC+0ACAguAAgH2wHoCvSAqAyOgAgL74AIC58AqAr6AUgK8wHoDDyB6AuehQgL6wFIC0oCiAuQAAgL4AFIC5qAqAqvgAfFDAHgha+ACAQfAAgFD4AIBL4AqAX/AAgGn4AIBV6FqAbqhugHPAAIB9+ACAoMhGgF/gAIBLyACAS/gAgEH4AIBQ4B6AaZgAcGngCmxB+ACAQfgAgEvAAIBk8ACAS+gAgEbYMoBkSACAXwhagFAgPIBfqACAVagAdFDwAGhG+ABcX8goUHP4AEhQ4AA4VfgALEuoCiRauAAURsgACEvQAARQoAAEX7gABEGgAAQ8mAAIS7AAFFrAABxQYAAoVdAANFDYADxa4ApERuAUTFXoAFhL+ABgc2AUbJHgAHRV4ACAX7AAgEb4AIBL+ACAUOAAgFD4CoBf+ACAX/gAgEb4AIBf+BQsVdgAVIyoRoCbaB6AtPgAgG74AIA8+ACAUGgUgLkAAIC+AACAwxCggLmgKIC+sEaAoIAegLQAAIC+8ACAluAUgIywHoCgGB6Aw3gKgMNoHoC+UB6AjDAegHMgHoC+wB6AtNAAgLmgHoCvIBSAvgAAgL4AFIC0mBSAoPAAgGSwAARQ+ACAN/gAgEv4AIBL+ACAUPgAgFD4AIBL0FCAULiCgG64AIBkqACAS/gAgFD4AHxG4ChwRugAXFW4ABRQiBQEWrgoFFXIABhGqFoEUMgAHFCwABhG4AAUN8gACDzAAARBgAAEQVAABFCgCgRLsAAERrgAEDfAABhGyAAkQdAANF/YADxQ4ABIS/AAVEvwAGBV+DJsS/gAeEb4AIBQ4AAERvgAgFDYUICR0ACAePAAgG7QUICgWBSAm9gAgFrgAIBa+ACAVfgAgEvQAIBGsACAabgegJb4AIBV2AqAX+gUgEv4AIBL+ACAUOAAgFrwAIB4+ACAQfgAgEv4AIBV8AA4UOgATGTQAIB9YBSAqvgAgKD4AICH+ACAVXAUgLkAAIC+AACAvgCMgL4AAIDICBSAqgAegLQAAIC+aBSAm4gegK+IKICvEB6AyAAegMMAHoDDAB6AmwAegHMAHoDDMB6AvigUgMgQHoCvAAqAuQAAgMMAFIC0cACAh/gegJG4PARk+ABMRuAAQEbgFDhGyAAsS7gUJEFwABhQmG4QQcBkBFWIAARLyAAES5AABEaoAARGwAAQQcAAJEG4AFhVsFCAS4A8gFWIPIBVqACARvgAaEH4AGhL+ABwQfgAeFDYAIBG+ACAVYgAgGnYAIBB+ACAS/gAgEbgAIBG0ACARtAAgF/wAIBQ4ACAWtgAgFXYFICH+ACAPOAAgEHgAIBLyAAQRvgAdFDgAIBkyBSAaagAgH2wRoCqyAqAbqAAgHPwAICC8ACAS/gAgFDQZIBL+ACAUPgAgFDQAIBz2EaAgvgAgFXwAIBa+ACAWuAAgIfoZIB48B6AffgAgEb4AIBG+ABAUPgAQFrwAIB9SACAtGAUgLSYKIBzqB6AWkAUgLkAAIC+AACAwwDIgL4AFIC0AAqAqgAegK8AHoC+oACApfgAgJvQHoClKB6AwwAegMMAHoC+MCiApUgAgHMAHoDDAB6AvgAogMMAHoCvAACAtAAAgMMACoC0SACAh+AAgJGoAARkiII0QeAAPFroZEhV8ChUUPgAYEv4AGxL+AB0RuAAgEH4AIBa+ACAbvAAgEvgAIA38EaAQfgAgEHwAIBGyJaAS/gUgDzgAIBL+ACAS/gAgEa4AIBB2ACARuAAgEbYAIBLuACAZPgAgF/IAIBL+ACAX9gUgG6YCoBpuACAc7hGgGloPIB4mFqAkdg8gJbAZICW6ACAVfgAgEbQKIBpwDwYS/gAaFr4AICH2ACAgvAAgF/wCoCg8ACAVcAAgFXgWoCH0ACAUPgAgFrIAIBu+ACAX/gAgF/oAIBz2AqAeOgAgF/4AIBVmAqAboBkgJGoeIB48ACAbugAgF/YAIBp0ABMVeAAOF/oCoCCUB6AuXgUgKr4HoBk+B6AVVgUgLQAAIC+AACAwwAAgMMAAICbABSApQAegLQAHoC50BSAr/gUgGT4KIBaUCiAwwAegMMYHoC+uB6AtOgAgG5IKIDDAB6AuQAegL4AHoC0AAqAqgAUgMMAFIC5UACAkfAAgGSobgRf+ACAQfgAgEvgAIA8+ACAWvAAgFr4AIBQ8ACAVegUgEaYPICR+ACAaegAgFD4AIBV+ACAUIBkgH2wUIBVoB6AafAAgFXYAIBV+ACAWvgKgFX4AIBGyACAS+AKgEugHoBVwDyAbsgUgF+wboCHYAqAqjDSgK9AZIC0iACApYhQgKUIZICqYEaAoPgAgJv4AIBa8ACAUNBkgGmIAIB4gBQkVcgKXGT4AIBu4AqAkbgUgJu4MoCv+ACAUOgAgG74AIBu6ACAX/AAgHPoAIBa+ACAX/gAgFCoAIBa+AqARsgAgIKoCoBpYB6AlnCWgLSQZIC00ACAeIiqgGm4UICM+ABUULAKLF+4CoCHSB6AuXAegKX4HoBf+B6AUGAUgK8AAIDDAACAwwAAgMgAAIDDABSAqgAegK8AHoC5oBSAm6AegIKYHoCWQB6AvgAUgMMIFIC5sB6AtPgAgFpgCoC5ABSAvgAUgL4AFIC0AAqArwAegMMwHoC5SACAlvAAgGSwWghV+AB8S/AAgEHQCoBG4ACAS/gAgFX4AIBL0B6AX9AAgEbQFIB4+ACAX9AAgEvACoBf+ACAUNgUgG7gFIBQ6CiAafgAgDzoAIBQ+ACAUPgAgFD4AIBL+ACAQfgAgEuwAIBB0ACAVfgAgEuoWoCgIACAqpiCgKrgZICqyACAcyBQgKpAPICvaDKApfAKgKD4AIBQ8ACAUOgAgF/wAICbwAA0ZMgAUFqgAIBpyFqAoOAUgKWYUIC0mB6Ah+AUgIfIAIB94ACAWvgKgH3wAIBQ6AqAgvAAgFWYCoBa+ACAUOiggJa43ICHyG6ApfgAgH34AIB4+ACAS+AAgFD4AIBQ+ABcVeAUJFr4AIBkWB6AuWAUgKD4FIBp+B6AUHAUgLQAAIC+AACAvgAAgMMgRoDDUB6AuSgegLQAHoC0aB6AkSAegKAAHoC5ACiAwwAUgMMAFIC+mBSAr/gAgGl4FIDIAAqAyAAKgMMAAIC0WACAr2gAgIfQCoB4cG6Ac/AUgGmoeBRV+ABwRvgAgFrYAIBQ+ACAUPgAgF/wAIBG4ACAeKgAgHOYAIBf4ACAZOAAgFrwFIBk+ACAWvBGgH3IAIBkqACAc9gAgFC4AIB90ACAbtgUgIyQAIBG+ACAUPAAgFDQCoBLoDyAWsgAgEZoPICCkGSAm/BagH34AIB42ACAVYBGgKqwZIC5+ACAkeAAgIz4AIBQ+ACAUPgAgFDoAIBpmDw8ePgASFWgMoCM+CiApfAogIyoWoCv4ACAfeAKgFX4AIBQ0ACAgvAAgH3YAIBG+ACARvgAgEaYPIBp+ACAX5BugJtAoICquCiAh9gAgFrgAIBV8ACAVdAAgFD4AIBL+ABoX6g8GFWoAIBkSAqAtEAKgKWgFICRmAqAllAUgK8AAIDDAACAvgAUgMh4CoDI8ACAfYAUgK8AFIC0+B6AfVgegKAAKICvAGSAvgAUgL4AHoC0cBSAr6gAgIxoAICvWBSAtEAegKoAAICRqFCApfAAgJHoAIBfmACAfaAygH2IoBxV4ABkUOAAgFXwAIBV+ACAUPgAgFXwAIBV6CiAc8hGgJF4UIC5uACAqugAgJvQAICRkACAkfgAgIzwAIBu+ACAbuAUgF/YAIBk+ACAbqhagIJwWoCW4ACAVfAAgFDwAIBV8ACAVfAAgEuIRoCgwACAgsAAgGTwAIBf8DyAbohGgKXICoCWuAqAc6B4gJv4AIBk+ACAWrgKgIf4AIBf6ABIX+AAOEbwAIBu0DKAePgAgEvYUIBaqACAZNgAgFDwAIBLwACAVeAAgFX4AIBG+ACAQdAUgEawAIBQ+AqAX9iMgKXYWoCMwDKAgqAAgFCYAIBfuBSAabgAgFrQAIBV2Ap0ZMg8EGSQAIBfAACAtAAKgKoAFIClAACAtAAUgLQAAIDDAACAwwAKgMhwPIDN+ACAgogegLQAHoCvkBSAtDgegLkAKIC5ADKAuQAUgL4AFIC5AB6AuQgegK9oCoC++ACAqqAegKUAAICMSBSAlpAAgKDQFIB4qACAgvgegHjQHihf+ABYbvgAgFroAIBL+ACAVfgAgFrIAIBVwBSAVfAAgGnwAICH0IyAjOAogLT4AIClyACAh7gAgIyYUICHqAqAeNgKgG7YAIBf6ACAZNA8gGmIWoCb+ACAWtAAgFrAAIBpqACAVagogFCAWoCb0ACAjLgAgGTgKIBu4CiAeFgAgHiAKIBa6ACAWrg8gHP4AIBf8ACAabAAgHjgAIBVsABUX/AALEH4AIBL4CiAX+AKgG7gAIBp+ACAZPgAgEbgAIBV0AqAUOAAgFDwAIBG+ACAVfCqgEagtIBf+ACAVZgogKC4AICguEaAltAAgGl4AIBuuACAfeAAgF/IAIBzwAB8aXgABF8oMoBpGACAuQAAgKoAAICqAACAtAAKgK8AFIDDAACAwwAAgMhgHoDI+ACAh5gUgK8AHoCvABSAvgAegL4AKIDDABSAwwAUgMMAHoDDABSAyAAegL5gFIDD+ACAaagegH0IFICbAB6AoBAygMNoAIDDUACAr8B4gJH4ADRf+ABMVfgKgFX4AIBQ6ACAZPgAgHiwWoBfqB6AX7gogGTIAIBpyDKAeNAAgJvoAIB46ACAVchGgH0oAICMcACAc/gAgEbIAIBf+ACAUPgAgEH4AIBa8ACAQfgAgFX4AIBp+AqAVfAAgGn4AIBL8ACAVYgegKBQeICvQACAoJhGgILoAIBayEaAWvgAgF/4AIBQmG6Am5AAgJH4AIB9eEZgc9gKJFDgAIBL+ACAVYBQgHOoAIBpuACAUMAAgFX4AIBQqDyAWvgAgEv4AIBQ4AqAWvgAgGmYqoBVaHiAX0hagHhoyICCaNyAkXDwgIyYtICbuKqAr5hugH2ojIBQuHiAX6AABFXIZIB4kACAuQAAgK8AAIClAACAtAAAgLQAAIDDAACAwwAUgMg4PIDNgACAqlgUgKUAFICqAB6AtAAegL4AKIDDAB6AwwAUgMgAHoDIAB6AyAAegL5YHoDD+ACAabAogH0QHoCbAB6AoGBGgL64CoC+iJaAuch4gJvoAEBf+ABAWvgAgF/4AIBV6ACAX5AAgGTwAIB9yBSAZPgAgEboAIBk8ACAabhkgJaYAIBz6ACAVbiCgJGQKICRiEaAlqgAgGTgAIBa+ACAVfgAgEH4AIBQ0CiARugAgFWQHoCH+ACAZPBGgJb4AIBa+ACAUPgKgJFwboClAGSAoGhkgKCIHoBzyDyAffgAgFrwAIBLkDKAc1AUgH2gKICgsApsm7AAGFrICoBamAqAX3gAgFC4AIBacACAS+AAgFrwAIBfoFCAULgAgEbIAIBBcHiAWmC+gFWYgoBa8FqAVbjIgFXgAIBa+ACAX/gegFDIUICM8ACAoPAAgGTwAIBV6ACAVbgABFXQAIBamACAtAAAgK8AAICqAACAuQAAgLQAAIDIAACAwwAUgMgAWoDNAACArwAUgKAAHoCqAB6AqgAegL4AHoDDAB6AyAAUgMgAHoDIACiAwwAogMNQFIDD8ACAubgogKoYHoCgQB6Am2CCgLTAHoC5kDKAw7hQgKDgCkxf8AA4ZOgAgFDoAIBG4ACAX+gAgFD4AIBp0FCAS8AAgEuoFIBfyACAUGBkgH3wAIBLmCiAguAAgFroAIBL4ACAZKgAgKD4AIBu8ACAS+gAgGngAIBzyACAUNBQgFqYRoBk+ACAUJgegKWAKIBa6ACAWngAgG5oeICbWG6Am6BQgJt4boC0qFCAoOgAgHjIRoBV0ACAUOAAgGT4CoCW+AB4jJBaCFAwKIBuQGSAqtgAgHi4CoBpcB6AbqgAgGn4AIBQ4ACAUOAAgFXQAIBVkACAVZgAgFWQWoBV+ACAVfgogGTgKIB9+ACAjPAAgFDwCoBf+ACAWvgAgFDwAIBL+ACAS7gABFX4AIBVoAqAtAAAgK8AAICqAAqArwAAgK8AAIDDAACAwwAUgMgAAIDNAACArwAegJYAFICqAB6ArwAUgLkAFIDDAB6AvgAUgMgAFIDIACiAwwAegMMAFIDISACAuTgygLkAFIClkBSAoPgAgHiIHoCvCACAr5i0gKrwWlh48AAsZPgAgFDoFIBV2ACAVeAAgFX4AIBuyACAZNAAgIzAAIBu+ACAUFhkgGmQboBVmEaAVdAUgILIAIBuwCiAWtAUgFD4AIBf4ACAX8AAgJbAAIBzwACAbsAAgFqoHoBLiACAQXBagGTgFICbmACAm9AKgKD4AIBzmB6AfdgAgF+gAIBk0DyAX7AKgGS4AIBayAqAafgKgG74AICW+ACAgqgABGTYAIBa4ACAZMg8gFD4AIBQoFCAkfgAgFr4AIBfyACAbsAKgKr4AIBu6ACAVeAAgFWQPIBk+ACAX6iCgIxggoCviEaAlqAAgFrIAIBVyFCAWpAAgIfgAICH4AqAadA8BF/4AIBkqACAuQAAgLQACoCqABSArwAKgLQACoDIAAqAwwAUgMgAAIDIAACApQAegJYAFICvABSArwAUgLkAHoC5ABSAvgAKgMgAFIDIACiAvgAegMMAFIDDAACAwwAegL4AHoCqiB6ApfgAgHOYHoC0OACAtFiWgK9wAGCHgAAkS7AKgFDAAIBG+BSAfdgAgHPwAIBz0ACAVfgAgGTAAIBp+ACAWlgAgIK4AIBu+ACAVbgygIe4FIB9+ACAWqgUgFroAIBL6ACAVfgAgGTQAIBpuACAkfgAgFroAIBkwDKAUPAAgFqYAICM0ACAh/AAgIKYAIBu4ACAaYhkgF+gAIBk0DKAUGAAgFrgAIBQyACAaeAAgId4AICgmAqAkagABGT4AIBQsACAWogogF/wAIBVeBSAc4gAgF94AIBpcACAh3AAgKpggoCRUACAePAAgF+4RoBa+ACAWrAAgG6wWoB4+ACAbvgogGTYAIBQ2ACAc1AAgKpwRoC5+ACAfdAAEFr4AHRfqACAtAgUgK8ACoCqAB6AqgAUgLQACoDDAAqAwwAUgMgAAIDDABSArwAUgIwAHoCvABSAwwAAgKoAKICvAB6AvgAKgMgAHoDIAB6AvgAegMMAHoDDAACAwwAogL4AHoCgeB6Am/gAgG6oHoCvyDKAubBQgKD4HmxfcAAUX8AAgHj4AIBQ+ACAUPgAgFDAAIBfqFqAabgAgFrYKIBaqG6AWogygF/4AIBL2ACAVfgAgFC4KIBG8ACAjJBugFDIAIBa6ACAadAAgFrgAIBL4CiAaeAAgFDwAIBLyACAUHg8gJtQAIBp0ACAX6gegFrQAIBG2ACAZMhkgGTQPIBp8AqAWvgAgFX4AIBQ+ACAWqAAgGnwAIBu+ACAWsgKBFr4AIBG+ACAVbhGgJH4AICCmFCApaBQgFD4boBV0ACAX+gAgHNYMoCvSJaAr+gogIzwFIBVuG6AaehagJGIeICloFqAr5iCgK9wWoCgQACAqgBkgLlwWoCv8ACAc9gUFFDwAGxaqACAmxAKgJsAHoC0AAqAqgAegK8AAICvAACAvgAKgMMAAIC+AAqAqgAAgIcAAICbCBSAwxAKgK8gHoCvKB6AuQgAgMgAHoDIAB6AvgAogMgAHoDDABSAyAAUgLkAHoCgcB6Am/gAgGSwHoCq8ACAvqBQgKr4AHhk0B4IVfgAgFr4AIBV+ACAS9gKgHPYAICWwACAX/AAgFXwAIBQ+ACAUIAAgFXQAIBL+ACAVdAAgFCYPIBBsACAh8gAgEvwAIBLuAqAaeAAgFrIKIBL6ACAc8gAgGnoAIBL4ACAWtgAgH3gAIBakDyAbpg8gH2YAIBu+ACAUMgAgEu4RoBV8DKAVdAAgFXYFIBL4DyAUPAogG74AIBf+ACAZMgeBFr4AIBL+ACAS8BkgJH4AICMkACApfgAgFDwAIBQ8ACAWvgAgFVwboCqQDKAtOAygJb4AIBfgKCAeMgAgILAZICMgG6AoFg8gK8YWoCgAACAwwAAgL5gAIC0+ACAffAAIGT4AGBpyACAqiAAgLQAAIC5AB6AvgAAgL4AAIDDAACAvgAAgMgAAIDNAACAqgAUgKUAAICqmACAtKAegLTIHoCq0B6AqngAgMgAHoDIAB6AvgAegMMAFIC+ABSAw3gygMOIHoClYBSAm/AAgJa4HoCv+ACAuaB4gKrwAIBpwAoEZPAAgGT4AIBk+ACAUOgAgGn4AICHyACAffgAgGngAIBa8ACAUFhkgKBggoCM+EaAh/AAgEv4AIBGyAqAVbgAgEaoFIBL4ACAS+gAgEvQAIBVkG6Agrg8gKDgAIBk6ACAWvgAgF/4AIBQ4BSAWvAAgF/wAIBV4ACAWuAAgFD4CoBa0BSAWvgAgFXwAIBG0B6AafgAgFr4AIBL4ACAWuAKBFDgAIBL4ACARtAKgF/4AIBf+ACAkfgAgF/YoIB4sFCAoKAAgKpQgoCvQACAvuBagLT4AICRcLSAoKi0gG7oAIBQ+ACAS/AUgGR4AIBpAACAvgAAgLRgAICv8ACAh/gAKF/4AFhf0BSApTAAgMgAAIDIABSAwwAAgL4AAIDDAACAuQAAgMMAAIDNAACA0gAUgMgACoDD2AqAltgAgJv4AICW+ACApYgAgMgAHoDDAB6AwwAogMMAFIC5QB6Aw8g8gL7wAIC0UACAw1CWgMOIoIDDyACAw5hagL74AICHuBQEafAAgGT4AIBk4BSAS9gAgFD4AICH0ACAaegAgGnQAIBL8B6AS+AKgFqIqoCW8B6Am/AAgEv4AIBG+B6AX8gAgF+wAIBaqACAjMAogKDIMoB9aIKAgpiMgGS4WoBzwDyAkfgAgFr4AIBawHiAVfgAgFVwMoCgqG6AoNBGgHP4AIBQ+ACAS/AAgGTYCoBL4BSAUPgAgFD4AIBa0ACAVcgyCGmYHnxV8ACAabAAgF/YAIBV0ACAZOgAgF/YCoBuMGSArwAAgLQAgoC0MACAtNBagKr4AIBQqKqAaeBugGTgAIBa+ACAVeAAgKBYAICvAACAvgAAgL5QAIC+0ACAoNAANIL4AExk4ACAqkAAgM0AAIDIAAqAwwAAgLkAAIC+AACAtAAAgMMAAIDNAACA0gAUgMgAFIDD2BSAoOgUgJHIKICv0CiAtJgKgMgAFIDDAB6AvgAogMMAFIC+cBSAvugAgMPwloC+UACAwwAegM0QMoDIIBSAw4i0gMP4AICCuB4EafgAgFr4AIBzwBSAS8AAgFX4AICM0ACAVfgAgFXgAIBL6AqAS9gAgEugUIBu8EaAePgAgEv4AIBG+ACAUPAAgGlQAIBaYACAfbhGgJvAMoCqmIyAlvgAgGngFIBk0FCAZPgAgFXwAIBV4AqAWsgegF/IPICM4BSAoOAAgG74AIBV+ACARvgAgFDgAIBV+ACAWvgAgG74AIBQ4CiAVbAAEILQAHRauACAkYh4gH2wRoBa+ACAWqgAgGmAHoBzAGSAtAAAgL4AgoC5aACAueAAgLTwAIBkoKCAffAAgH34AIBVwACAfaAAgLQQAIC5AACAwwAAgMMAAIC+cACAvngAPKr4AERp8ACAoFAAgMgAAIDNAACAwwAAgLQAAIDDAACAuQAAgMMAAIDNAACA0gAUgMgAFIDD+ACAm/gAgGn4AICC+ACAh6gKgMM4FIDDAB6AwwAegMMAHoDDkACAyPAAgMPwWoDDSIKAzQAogMgAKIDDAAqAyIjcgM34AICluAoEffgAgIf4AIBp6BSAUPgAgF/4AIBfyCiAWtgAgF/QAIBk0AqAX+AAgFCwFIBLuAqAUMgAgFDYAIBL4ACAVfAAgEvwMoBQ+ACAadAAgG74AIBVqLSAVXAAgEvAAIBpoBSAWvgAgFD4HoBa8ACAVfAAgGnoAIBz+ACAX+AAgHPwAIBf+ACARtAygFDQAIBf6ACAbvAKgGTwAICC8ACAc/AAGF+IAGxucACAc3i+gHP4AIBuiG6AqkiCgLQAoIC0AHiArwBugK8AZIC+WACAuagAgLmgAIC+8ACAr/AAgHj4PIB4mACArxAAgMgAAIDIAACAzQAAgM0AAIDNAACAzVAAbMi4AHC0qACAw0AAgM0AAIDNAACAzQAKgK8AAIC0AACAtAAAgMMAAIDNAACA1wAegM0AHoDI8ACApeAAgJv4AICH+BSAjKgUgMPAAIC0IB6AwwAegL4AFIDDaAqAyKAAgM2IAIDSKBSA1wAUgM0AKIDIAACAyHgAgMjwCoCvwB4MkfgAdG74AIBk4BSAUPgAgFD4AIBayACAVfgAgFXwAIBQ+ACAUPgAgFDYAIBV8ACAX/gUgG74AIBL2AqAaegAgFX4CoBV8ACAc8gAgF/YAIBa4ACAS4AAgFAoAIBfmACAVfgAgFX4AIBQ4AqAUOAAgFrwAIBfoACAm8gAdGTYMmxQ+ABgZPgKWF+4AExfuDJAZJhaOFqQKCyR4DIkeKgAGGQwbmB9ADyAm0AogIx4goCbUHiArwBagKUAloCvAACAuQAAgLlYPIC+yACAr/gAgLT4AICqqB6AtHAegJZoAIC5SACAwwAAgMgAAIDIAACAzQAAgM0AAIDNAACAzQAAgM0YAIDICACAzQAAgNIAAIDNAACAyAAUgK8AAICvAACAtAAAgL4AAIDSAACA1wAegNIAHoDIUB6AuWAegMP4AICg+ACAbsAUgK/QAICROAqAuQAegMMAFIDDAACAyAAAgNIACoDNAACAzQAAgMgAAIDIAACAzSAAgMNQAIC5mAAYufgAbF/4AIBf0ACAWugAgFDoAIBVuG6AWtAAgFrQCoBQ+ACAX/gAgF/YCoBV+ACAVfAAgFrwAIBf4AB8RtgAcFVYAGhQ+ABcX9AKUFrwAEhQ+AA8WqgKNFoAAChkkAAcZMgAFG7ICghz4AAEfcgABIfQPASCoDIEoKBkCIeoZBSWiEYglnhkLKBwgjigENxArwDITLQAtFi5SIJgryigLKoAblS0AHiAuRiCgLSAjIC+kG6AuSAogKUAZICgADKAvgAAgLlAFIDDmACAh2AAgIdgAIC0SB6ArwAegKoAHoC0ABSAtAAKgK8AFIC0AAqAuQAKgLkAAIC+AACAvgAAgL4AAIDDAACAzQAAgNIAAIDNAACAzQAUgLkAAIC5AACAvgAAgL4AAIDSAACA0gAegM0AKIC+iBSAqpgUgKDwAICM8ACAbtgKgJbwAICgcACAuQAegLQAFICvAB6AvgAAgL4AAIC5AACAvgAAgLkAAICqAACAqgAAgKUAeICviIwkm/AoYG7wAHB44ABkgtgAWIL4AExzwIxAlsgANIz4ACiMcAAckfgAFILAWghpwAAEkZgABJtIAASqQFAItFjSFLQg3ByvYMgotGi0NLmA0jy+cJZIuUjIULQo3FybkOZojIBGcL74AHyC6ACAfaB4gJZQ0oCgyACAoOAegJbAAIBzIACAkQCggJsAgoCvAGSAuQAegLkAFIC+AACArwCqPLQAlki+AHiAvjiCgK/YloC56ACAlkBkgLkAZIC5ADKAuQB4gLkAAIC+AACAoAAAgKAAAICqABSAqgAegKoAHoC0ADKAtAAogLkAHoC5ACiAvgAogL4AKIC5ACiAvgAegL4AAIDIAACAzQAAgNIAAIDSAACAyAAUgLkAAIC+AACAwwAAgLkAAIDSAACA0gAegM0AKIDD+ACAlvgAgGngAIBu+ACAWtBGgKXwAICqeBSAuQAegLkAboC+ANKAwwAAgL4AAICvAACAuQAAgK8AAIC0AAqAuQAAgK8AZIC0UAA0kXgUCKBgtBS0YKoctKhQKKWYgjileL5AuWDITLlweFi5MABouXgocKDIWnxkqBSAhxAUgLkAFIC+iACAw/i0gJGYtICqAKCAvgB4gMMAtIDNAG6AyABugMOQZICM+AqAaZAAgLmYCoCgqACAlqCCgIwwWoCv2ACAqqBugKVIAICHAACAmwCCgK8AeIC5ABSAuQAegLkAFIDDAACArwBuTLkAUDi5AFqAwyCqgLm4goC++ACAoFh4gL4AgoC+AGSAuQBugMMAAIDDADyAtAAAgLkAAICvAAqArwAegKoAKIC0ACiArwAogLQAHoCvAB6AoAAegK8AHoClAB6AqgAUgK8AAIDDAACAzQAAgNIAAIDSAACAzQAegLkAAIC5AACAwwAAgLQAAIDNAACA0gAUgNIAKIDDkLSAvojSgKpwoICvcLSAvmDcgKpQ3IC5KNKAvjjwgL4g8IClAOaAyFi0gMNoAIDIqIKAyJh4gLkIvoDIAOaAyACqgMgAZIDIACiAyAAAgK8AHoC+cFqAoPgAgJa4AICRYB6AtPgegIeoAIClCACApXgogLTAHoBzoAqAZBAegKAAHoC0iBSAvvgAgGnIoIB9IIKAuQAKgL4AHoC+AB6AuQAegLloHoC0qEaAuTAAgLkQAIC+oB6Ar5gUgKoQCoC5SDKAuTBugLkAMoC0AIyAtABkgL4AtIC5ABSAvgAegLQAHoC+AACAtAC0WLkAACi+AAqAtACCgL5AAIDIYG6AyBiWgMgAAIDIAACAuQAAgL4AAIDIAACAwwDSgM0AAIDDAACAvgAAgL4AHoC5AB6AtAAUgKUAHoCWAAqAqgAegKoAFICqABSApQAKgKUAAIC0AACAyAAAgM0AAIDSAACAzQAegMgAAIDIAACAyAAAgKoAAIDIAACA1wAAgM0AKIDDcOaAw6BugLTgUICbeL6Aqri0gILAqoCMyEaApdiWgK+QHoCvGG6Aw8AUgLTYAICq4ACAvsAKgKAgHoDDABSAyAAUgMgAHoDIACiAzQAegLkAHoC5gB6ApcgAgJvAHoCgWBSAr/gAgH2wAIClCACAr3gegLm4KICCgBSAcwAegKUAHoCviB6AvvgAgHjIFIB9KCiAtAAAgLkACoC0ABSArwAKgK8AAIC0AACAtAAAgLkAAIDDCBSAuQAegLQAAIC5AACAvgCggL4AZIC+AAqAvgAygLQAjICvAAqAvgAogLQAHoC+AACAtABkaMMAABi+AACAoAAAgLQAAIDDAFCAyAAAgMgAAIDIAACAwwAAgMMAAIDDAACAyAAAgM0AAIDNAACAyAAAgMgAFIDIAB6AwwAUgLkAHoCvAB6AvgAegMgAFIDIAKCAwwDIgL4AFIC5AB6AyAAegMgAKIDNABSAyAAegMgAKIDNAACAzQAAgMMAHoDNAACA0gAogLkAKIC0qB6AkaAKgLn4AIBzsACAh/AKgHPwAIB9wFCAuegAgLSoAIC5oB6AqrAUgKXoAICR0AqAudAAgIwwHoDDABSAwwAUgMMAFIDIACiAwwAegLkAHoC+gB6Ar9gAgLTIHoCgUCiApfgAgIy4AIClGACAtAAegL4QKIC0ACiAqgAegK8AKIC0YB6AvvgAgHOAHoCCCB6AvgAygLkAHoDDACiAuQAegLkAFIC5ABSAvgAAgKUAAIC5AACAvgAAgLkAAIDDAACAwwAAgMMAAIC+AACAuQA8gLkAZIC0AACAvgAegLkAHoDDAB6AvgAAeL4AAAi+AACApQAAgKUAAIDDAGSAyAAUgM0AAIDNAACAwwAAgMMAAIC5AACAzQAAgM0AAIDNAACAyAAAgMMAFIDNAB6AyAAegMMAKIC5AB6AwwAegMgAHoDNAIKAyAC0gMMACoC+ABSAyAAegMgAHoDIAB6AyAAegMgAHoDNAACAzQAAgMgAAIDNAACAyAAogKoAMoCbMBSAjEgUgL6QAICCgACAh3AUgHOQAIB4uPCAw+BQgL6gCoC+mACAqpgUgLl4AICMeBSAtHgAgIIQHoC5AB6AwwAegMMAHoDNACiAyAAegL4AHoC+WCiAr6gKgJuIFICqSB6AoNAegJawAIClEACAuQAUgLkAHoCvAACArwAegKoAKIC0GB6AvlAUgK8gHoCqACiApQAegK8AHoCqAB6ArwAUgLQAFIC+ABSAuQAAgL4AAIDIAACAyAAAgMgAAIDIAACAyAAAgMMAeIDDAACArwA8gK8AgoC5AACAvgAUgLkAHoDDABSAwwBagM0AAAS+ABSAuQAAgJYAAIC+AFqAzQA8gM0AAIDNAACAwwAAgL4AAICqAACAyAAAgMgAAIDNAACAyAAAgMMAHoDNAB6AzQAUgMMAKIC+ACiAyAAogM0AHoDNAEaAzQB4gMMAAIC+AB6AyAAogMMAKIDIAB6AzQAegMgAHoDNAACAzQAAgMgAAIDIAACAyAAygLQAPICWABSAggAegL4AAICRAACAfQAogHiIHoCMwHiAvtBQgMPwAICg8ACAudAAgLkwAICRACiAtAAAgHgAHoDDAB6AvgAegMMAHoDIAB6AwwAegLkAFIDDUCiAr9gAgJaAHoClACiAoDAogJsoAICqAACAuQAUgLkAKIC5AB6ApQAogLQAKIC5AB6AvgAegKoAKIC0ACiAtAAegKoAHoCgAB6ApQAegKoAHoClABSAqgAAgLQAAIDIAACAyAAAgMgAAIDIAACAyAAAgMgAAIDDAACAtAAAgK8AgoC5AACAwwAKgL4AHoDIAACAyAAegM0AAAS0ABSAuQAAgJsAAIDDAFCAzQBGgM0AAIDNAACAwwAAgLQAAIClAACAyAAAgMgAAIDNAACAyAAAgMgAHoDNABSAzQAegMMAKIC5AB6AyAAogM0AHoDNAB6AzQB4gMgAZIDDAB6AzQAKgMgAHoDIAB6AyAAUgMMAHoDNABSAzQAAgMgAAIDIABSAyAAogLkAKICbAACAkQAegMMAAIDDAACAggAegIw4AICCsCiAr8gogK+4HoC5aB6AuVgKgK8AAICRACiArwAAgIwAKIC+AB6AvgAUgMMAHoDNACiAyAAogLkAHoC+WDKAr9AAgJFwHoClADKAoAAKgKoAAIC+AACAtAAogLQAKIC5AAqArwAogLQAMoC5ACiAvgAogLkAKIC5AB6AwwAegMMAKIC5ACiAuQAegLQAHoCvAPCAtABagLQAKICvAB6AqgAegK8AHoCvABSArwAKgLQAAIC5AACAwwAAgMMAloC5AACAwwAAgL4AFIDDAACAwwC+gMgAggTDAFCAwwAAgLkAAIDIAACAyABagM0AAIDNAACAwwAAgLkAAICqAACAyAAAgMgAAIDIAACAzQAAgMgAHoDNABSA0gAogMgAKIDDAB6AzQAogM0AKIDNAB6AzQCCgM0AgoDDAB6AyAAUgL4AHoDDAB6AwwAUgL4AHoDNAB6AzQAAgM0AAIDNAB6AzQAogMgAKICvAB6ArwAegMgAAIDIAACArwAegK8AHoCgEB6AtCAogL4QFIC0AB6AwwAAgLQAKIC0ACiAtAAKgKAAHoC+AB6AvgAegMgAKIDNACiAwwAegLQAHoDDACiArzAAgJsIKIClACiAmwAegKoAAIDDAACAuQAogLkAKIC5ABSAvgAogLQAPIC+ACiAvgAogMMAKIC+AB6AwwAegMMAHoC+ACiAuQAegLkAHoC0ABSAvgAegLQAHoCvAB6ArwAegKoAHoCqABSAtAAKgLQAWoC5AAqAwwAAgL4AAIDDAACAwwAUgL4AFIDIAAqAyAC0gMgARhC+AApwwwAAgL4AAIDDAKCAzQBugM0AAIDNAACAyAAAgLQAAICqAACAyAAAgMgAAIDNAACAyAAAgMgAFIDNABSAzQAegMgAHoDDAB6AyAAogM0AHoDNAB6A0gCqgM0AoIDDAB6AyAAKgL4AHoDDAB6AwwAKgMMAFIDIABSA0gAAgNIAAIDNABSAzQAAgMgAKIC0AB6AwwAogMgAAIDIAB6AyAAogLkAKICgAB6AqgAogLQAHoC0AB6AuQAAgJsAKIC+ACiAtAAygL4AKIDDACiAwwAegMgAKIDNACiAwwAegLkAKIC+ADKArwAUgK8AHoC0ACiAmwAogK8AAIDDAACAvgAogL4AKIC5ACiAwwAogL4AMoC+ACiAvgAogL4AKIC5ACiAwwAegMMAHoC5AB6AvgAegL4AFIC5AACAwwAAgLQAHoDDAB6AwwAegMMAFIC+ABSAwwAUgMMAAIDDAACAvgAUgL4AAICqAACAuQAUgLkAFIDIABSAyAAAgMgAeByvAGRktAAAgLkAAIDIALSAzQBugMgAAIDNAACAwwAAgLkAAIC5AACAzQAAgMgAAIDIAACAzQAAgMgACoDNABSAzQAUgMMAKIDDAB6AyAAogM0AHoDSAB6A0gCMgM0AoIDIAB6AwwAogMMAHoC+AB6AvgAegMMAFIDDAAqAzQAAgMgAAIDNAACAzQAAgMgAKIC+AB6AwwAogMgAAIDIAB6AyAAUgL4AKICHACiApQAegKoAHoCvAB6AvgAAgKoAMoDDACiAtAAygL4APIC5ACiAvgAogM0AHoDIADKAvgAegLkAHoDDADKAtAAKgK8AHoC5ACiAoAAogKoAAIDDAACAwwAygL4APIC5ADyAyAAygLkAPIDDACiAwwAygL4AMoC+ACiAyAAegMMAKIC5ACiAvgAegMMAHoC+ABSAvgAAgKAAHoC+AB6AuQAegLkAFIC+ABSAuQAegL4AAIDDAACAvgAKgL4AAICvAACAtAAegL4AFIDIAB6AyAAAgL4AeCylAChUqgAAgLQAAIC5ANyAuQBagLkAAIC5AACAqgAAgKoAAICqUACAqoAAgIyIAICbKACArwAAgLQAMoCvADyAtAAUgNIACoDSAAqA0gAUgNIAHoDNAB6A0gDSgNIAeIDDAAqAyAAogM0AHoDDAB6AtAAUgK8AHoC5AB6ArwAAgMgAAIDIAACAzQAAgMgAKIC+ACiAzQAogMgAKIDIACiAyAAAgL4AHoCMACiAmwAogKoAFICvAB6AyAAAgLQAKIDDACiAtAAogL4APIC+ADKAvgAegM0AHoDIADKAwwAegL4AHoC+ADKArwAegLQAKIC5ADKAoAAogKoAAIDDAACAyAAogL4AMoC5ADKAzQAogLkAMoC5ACiAwwAogL4AMoC5ACiAwwAegMgAKIC5AB6AvgAegMMAHoC+AB6AwwAAgKUAAIC5AACAtAAAgLkAAIC5AACAuQAAgLkAAIDDAACAwwAKgL4AAIC0AACAuQAegMMAHoDIAAqAzQAAgMMAoDyqAABIrwAAgL4AAIDDAACAwwAUgMgAAIDIAACAtAAAgLkAAIC5gACAvvgAgILwAICgSACAuQAAgMMAAICqAACAuQAegM0APIDNAACAzQAAgNIAAIDNAACAzQAAgM0AAIDNAACA0gCqgM0AAIDIAACArwAAgKAAAICqAACApQAAgMMAAIDIAACAyAAegMgAMoC+AB6AzQAegM0AKIDIAAqAzQAAgLkAHoCgACiAmwAogK8AHoC0ABSAwwAUgMMAKIC5ACiAtAAogLkAPIC+ADKAvgAogM0AHoDNADyAvgAogL4AFIC+ADKAtAAygKoAMoCvAB6ApQAogK8AAIDIAACAwwAogL4AKIDDADKAzQAogLkAMoDDAB6AwwAogL4AKIC+ACiAwwAegMgAKIC+ACiAwwAegMMAFIC+ABSAvgAKgK8AKIC0AB6ArwAogK8AKICvAB6AtAAegLkAAIC+AACAuQAUgLkAAIC0AACAvgAAgL4APIDIABSAyAAAgMMAgky+AAA4rwAAgL4AAIC+AACAwwAUgMgAAIDDAACAqgAAgKAAAICveACAw/gAgIz4AICWWACAyAAAgL4AAICWAACAlgAAgL4ARoDNAACA0gAAgM0AAIDIAACAyAAAgMMAAIDIAACAyACqgL4AAIC5AACArwAAgJYAAIClAACArwAAgLQAAIDDAACAyAAegMMACoDIAB6AzQAegM0AKIDIAACAyAAAgMMAKIClACiAkQAogLQAHoCvAB6AwwAegL4AMoC5AB6AuQAygLkAPIDDADyAwwAegNIAHoDNADKAwwAygMMAHoC+ADKAtAAogKoAMoCvADKApQAygK8AAIDIAACAwwAogL4AKIDDADKAzQAygLkAMoDDAB6AwwAogL4AKIC+AB6AwwAUgMgAKIC+ACiAwwAegL4AHoC+AB6AvgAKgKoAKICqAB6AqgAogKoAHoCvAB6AqgAegLQACoC5AACAtAAegLQAAIC5AACAvgAAgL4AMoDIABSAzQAAgMMAjFy5AAAooAAAgLkAAIDDAACAyAAUgMgAAIC+AACAtAAAgKoAAIC0cACAyPgAgIf4AICWYACAwwAAgLkAAICMAACAeAAAgK8AMoDDAACA0gAAgM0AAIDNAACAyAAAgMgAAIDIAACAwwAAgLkAAIC5AACArwAAgKAAAICqAACApQAAgK8AAIDDAACAyAAAgMgAAIDIAB6AzQAogMgAKIDNAACAzQAegM0AKIC0ACiAmwAogK8AHoC0AB6AtAAogK8AMoC0ACiAvgAygLkAPIC+ADKAvgAogMgAKIDIADKAwwAygMMAHoC0ADKAuQAogK8AMoC5ADKAqgAygK8AAIDIAACAwwAegMMAKIC+ADyAzQAygLkAMoC5ACiAvgAegMMAMoDDACiAvgAegMMAHoC+AB6AwwAegMMAHoC+AB6AuQAegJsAHoC+AB6AuQAUgL4AFIC5AB6AuQAUgL4AAIDIAACAwwAUgMMAAIC+AACAvgAAgL4AKIDDABSAzQAAgMMAAGivAAAYmwAAgLkAAIC+AACAwwAUgM0AAIDDAACAvgAAgL4AAIC0YACAw/gAgKD4AICHcACAwwAAgLkAgoC5AACAjAAAgK8AAIDIAACA0gAAgM0AAIDNAACAzQAAgM0AAIDIAACApQAAgKoAAIClAACAoAAAgIwAAIC0AACApQAAgKUAAIC5AACAyAAAgMgAAIDDACiAyAAogM0AKIDNAACAzQAogMgAKIDDACiAqgAegJYAHoC5AB6AtAAegK8AKIC5ADKAwwAygL4AMoC+ADyAvgAogM0AKIDNADKAyAAogMgAKIC0ADKAvgAogK8AKIC5ADKAqgAygK8AAIDIAACAyAAegL4ACoDIADyA0gAygLkAMoDDACiAyAAogMgAMoDDADKAwwAegMgAKIC+ACiAwwAegMMAHoC+ACiAvgAUgLQAHoC0AB6AtAAUgLkAHoC0ABSAtAAUgLkAAIC+AACAvgAAgL4AAIC5AACAtAAAgL4AMoDIABSAzQAAgMgAlni+ABQIoAAAgLkAAIDIAACAvgAUgM0AAIC+AACAvgAAgLkAAICqSACAvrAAgMioAIDNWACA0gAAgL4AUIC5AACApQAAgMMAMoDNAACAzQAAgM0AAIDNAACAzQAAgM0AAIDDAACAtAAAgKAAAICqAACAlgBGgKoAAIC+AACAuQAAgJsAAICvAACAwwAAgMgAFIDNAB6AzQAegNIAKIDNAACAzQAegMgAHoDIACiArwAogJYAFIC0AB6AtAAogLQAMoC5ADKAwwAygL4APIDDADKAwwAogM0AHoDIADKAwwAogM0AKIC5ADKAvgA8gLQAKIC5ADyAqgA8gK8AAIDDAACAyAAogL4AAIDIADyA0gAygL4APIC+ACiAyAAygMgAKIDIACiAyAAegMgAKIC+AB6AyAAegMMAHoC+AB6AvgAUgLkAHoC5AB6AtAAUgLkAAIC0AACAtAAKgLkAFIC+AACAwwAAgL4AAIC5AACAtAAAgL4AHoDDABSAyAAAgMgAMoDIAAAErwAAgL4AAIDDAACAvgAUgMgAAIC+AACAvgAAgL4AAIC0AACAwwgAgM0AAIDSAACA0gAAgL4AMoC+AACApQAAgL4AHoDNAACA0gAAgM0AAIDNAACAzQAAgM0AAIDDAACAuQAAgK8AAIC0AACAqgAAgKoAAIDNAACAwwAAgJsAAIClAACAyAAAgM0AKIDNACiAyAAegM0AKIDNAACAzQAegM0AAIDIACiAuQAegK8AFIClAACAvgAogLQAMoC+ADKAwwAygL4AMoDDADKAwwAogM0AKIDNACiAzQAogM0AHoC5ACiAwwAygLQAKIC5ADyAtAAygK8AAIDIAACAyAAegMMAFIC+ADyA0gAygL4AMoDIACiAyAAygMgAMoDIACiAyAAegMMAKIC+AB6AwwAegMgAHoC+ABSAwwAAgLQAAIC+AACAwwAAgMMAAIDDAACAwwAAgMgAAIDIAACAwwAAgL4AAIC5AACAuQAAgL4AFIDDABSAyAAAgMgAoIC+AAAErwAAgMMAAIDIAACAvgAUgM0AAIDDAACAyAAAgL4AAIDIAACAyAAAgM0AAIDXAACA0gAAgM0A8IDNAACAyAAUgM0AHoDXAACA0gAAgM0AAIDNAACAzQAAgM0AAIC5AACAtAAAgMgAAIC+AACAuQAAgKAAAICqAACAtAAAgJsAAICRAACAuQAAgL4AAIC0ABSAyAAegMMAKIDIAACAzQAegM0AAIDIACiAvgAegK8AHoCqAACAtAAegLkAHoC0ABSAwwAUgLkAFIC5AB6AvgAUgMgAHoDNABSAyAAUgM0AFIC5ABSAwwAogLQAHoC0ACiAtAAegLQAAIDIAACAyAAegMMACoC5ADKA0gAygL4AMoDIAB6AwwAygMgAKIDIADKAyAAegMgAKIC+AB6AvgAegMgAFIDDAAqAuQC+gKoAAICvAACAuQAAgL4AAIC5AACAvgAAgMMAAIDIAACAyAAAgMMACoC5AACAwwAAgLkAAIDDABSAyAAAgMMAAIDIAAAcyAAAVMMAAIDIAACAvgAegM0AAIDDABSAyAAAgLkAFIDDAACAzQAAgM0AAIDSABSAzQAUgM0A0oDSADyA0gAUgNIAFIDXAACA0gAAgMgAAIDNAACAzQAAgM0AAIC5AACAwwAAgMgAAIC0AACAqgAAgKUAAICHAACAjAAUgHgAHoBzAACAvgAAgMgAAIC5AB6AyAAegMMAKIDDAACAzQAogMgAAIDIACiAvgAegLkAAIClAACAtAAUgLkAKIC5AB6AyAAUgL4AFIC+ABSAvgAUgMgACoDIABSAzQAUgM0ACoDDABSAwwAogLQAHoC5ACiAtAAegK8ACoDDAACAyAAUgL4AAIDDADKAzQAogL4AKIDDAB6AyAAogMgAHoDIADKAwwAegMgAKIC5AB6AwwAegMMAFIC+ABSAvgDmgKoAAIC0AACAuQAAgL4AAIC+AACAwwAAgMgAAIDDAACAyAAKgMgAAIC+AIKAtAAKgKUAAICvACiAqgAAgLQAAIDIAABQwwAALL4AAIDIAACAqgAAgMMAFIDDAAqAzQAAgL4AFIDIAACAzQAAgM0AAIDNABSAzQAUgM0AAIDSAACA0gAUgNIACoDNAACA0gAAgM0AAIDSAACAwwAAgMMAAIClACiAtAAAgLkAAIB9AACAhwAAgL4AFIBpABSAaQAegGQAFIBfAACAtAAAgM0AAIDDAAqAwwAegMgAKIDIAACAyAAogMgAAIDIACiAyAAegL4AAICgAACApQAAgMMAHoC5ABSAyAAUgLkAFIC+AB6AvgAUgMgAFIDNABSAzQAUgM0ACoDDAAqAwwAegLkAHoC0ACiArwAegK8AFIDDAACAyAAegL4ACoC5ACiAzQAogL4AKIDIAB6AyAAogMMAKIDIACiAyAAUgMgAHoC+AB6AvgAegMMAFIC5ABSAvgDcgKoAAICqAACAqgAAgK8AAIC5AACAvgAAgL4AAIC+AACAvgAAgL4AAIC0AFqApQCqgKUAgoDDAKqAqgAogLkAAIDDAABguQAAHK8AAIDIAACAtAAAgL4AFIDDABSAyAAAgL4AHoDIAAqA0gAAgNIAAIDNABSAyAAUgM0AAIDNAACAzQAUgNIAAIDSAACAzQAAgM0AAIDNAACAwwAAgMgAAIClAACApQAAgLkAAIB9AACAcwAAgLkACoB4AAqAaQAUgGQAHoBfAACAmwAAgM0AAIDNAACAuQAAgL4AAIDIAACAyAAAgMgAAIDIAACAyAAAgMgAAIC0AACAtAAAgMMAFIDDAACAyAAAgLkAAIC+AACAvgAAgMgAAIDNAACAzQAAgM0AAIDIAACAyAAKgLkACoC0ABSAtAAUgKoAFIDDAACAyAAUgLQAAIC+AB6AzQAegL4AHoDDAB6AyAAogMMAHoDDACiAwwAUgMMAHoC0AB6AuQAogL4AFIC0AAqAuQDcgKUAAICqAACArwAAgK8AAIC0AACAvgAAgL4AAIC5AACAvgAAgLkAAICqAB6AmwBagJYAHoC5AEaArwAygL4AAIDDAABsuQAAGK8AAIDIAACAuQAAgLQACoDDAAqAyAAAgL4AHoDIAAqAzQAAgNIAAIDNABSAzQAUgMgAAIDNAACAzQAUgNIAAIDSAACA0gAAgM0AAIDNAACAzQAAgMgAAICWAACAoAAAgKoAAICHAACAbgAAgL4AAICHAACAXwAUgGQAFIBfAAqAggAAgM0AAIDNAACAqgAAgKoAAIC+AACAuQAAgMMAAIDDAACAwwAAgM0AAIDIAACAyAAAgMgAAIDIAACAyAAAgMgAAIDDAACAvgAAgMgAAIDNAACAzQAAgMgAAIDIAACAwwAUgL4ACoCvABSArwAUgK8AFIC+AACAwwAUgL4AAICqAB6AzQAUgL4AHoDDABSAwwAogMMAHoCvAB6AjAAKgJEAFICCABSAfQAogIIAHoBpABSAbgCggHgAAICqAACAtAAAgK8AAICvAAqAvgAAgL4AAIC5ABSAwwAAgL4AAICvAACApQBkgKoAZICqAIKAuQAegLkAAIDIAABwrwAAEKoAAIC+AACAvgAAgJsACoC5AACAyAAAgL4AFIDIAAqAzQAAgM0AAIDIABSAzQAUgM0AAIDNAACA0gAegM0AAIDNAACAyAAAgMgAAIDIAACAzQAAgMgAAIDDAACAvgAAgLQAAICbAACAcwAAgKoAAICbAACAaQAKgF8AFIBkAAqAbgAAgM0AAIDNAACAqgAAgKoAAIC+AACAvgAAgMMAAIC+AACAyAAAgMgAAIDIAACAwwAAgMMAAIC+AACAwwAAgMgAAIC0AACAvgAAgMgAAIDNAACAzQAAgMgAAIDNAACAwwAUgL4AFICvABSArwAUgKoAAIC5AACAvgAegL4AAIC0ACiAzQAegLkAKIDDABSAvgAegL4AAICqAACAVQAAgFUAAIBLAACASwAAgEsAAIBGAACAQQAAgFoAAICqAACAqgAAgK8AAIC0AAqAvgAAgLkAAIC5ABSAwwAAgL4AAICvAACAqgAAgK8AAICvACiAuQAogLQAAIC+AAB4tAAACKAAAIC+AACAvgAAgJYAAIC5AACAyAAAgMMACoDDABSAzQAAgM0AAIDIABSAyAAUgM0AAIDIAACAzQAegNIAAIDNAACAzQAAgMgAAIDIAACAzQAAgMgAAIDDAACAuQAAgLQAAICvAACAfQAAgJsAAICgAACAbgAKgGQAFIBfABSAaQAAgMgAAIDNAACArwAAgKoAAIC0AACAwwAAgL4AAIC5AACAyAAAgMMAAIDDAACAwwAAgL4AAIC5AACAvgAAgL4AAICgAACAuQAAgMMAAIDIAACAzQAAgMgAAIDIAACAwwAUgL4ACoCqABSArwAKgKUACoC0AB6AwwAegMgACoC5AFqAuQAAgMMARoDIAFCAwwBkgMMACoC0AACASwAAgEEAAIA8AACAQQAAgDwAAIA8AACAPAAAgFoAAICgAACArwAAgLQAAIC0ABSAvgAAgL4AAIC+ABSAwwAAgL4AAIC0AACAqgAKgKoAPIC0AACApQAAgK8AAIDIAAB8rwAABKAAHoCbAACAyAAAgMMAAIDDAACAwwAAgL4AAIDNAACAyAAAgMgAAIDIAACAzQAegMgAAIDNQACAzTgUgMMAAIC+aACAvoAAgL5wAIDDaACAw1gAgL4AAIC+AACAvgAAgL4AAIDDAACAlgAAgJEAAIC5ABSAhwAKgGQAFIBpABSAZAAAgL4AAIDNAACAvgAAgLkAAIC0AACAwwAAgL4AAIC0AACAwwAAgMMAAIDDAACAvgAAgLkAAIC0AACAtAgAgH0AAIB9AACAhwAAgKAAAICvAACAwwAAgMMAAIDIAACAwwAKgL4AFICqABSAwwAUgK8AHoCvAB6AuQAegLQAAIC5OACArzAAgKowPIC0MACAtBgogK8AAIClAACAPAAAgDwAAIA8AACAPAAAgDwAAIA8AACAPAAAgEsAAICbAACArwAAgLQAAIC0AB6AvgAAgL4AAIC+ABSAvgAAgL4AHoC0AACAtAAAgKAAAIB9AGSAjABkgKUAAIC+AACAtAAABK8AHoCWAACAyAAAgMgAAIDDAACAvgAAgL4AAIDIAACAyAAAgMMAAIDDABSAyAAegMNYAIC+4ACAubAogL4QMoDNoACAvvgAgGngAIB9+ACAeNAUgGkwAIC0AACApQAAgK8AAIC0AACAmwAAgIIAAIC5ABSAoAAKgGQAFIBfABSAZAAAgK8AAIDNAACAwwAAgLkAAIC5AACAwwAAgLkAAIC0AACAwwAAgMMAAIDDAACAvgAAgLQAAICvcACAqqgAgGQwAIBkAACAaQAAgGkAAIB4AACAoAAAgKoAFIC+AAqAyAAUgMMAAIC5AACAyAAegL4AKICvAB6AuQAegKo4AICq0ACApdAAgH3QAICH0ACAeJAKgJsAAICRAACAQQAAgDwAAIBGAACAQQAAgEYAAIBGAB6APAAAgFAAAICWAACArwAAgK8AAICqAACAuQAAgLQAAIC0AB6AvgAAgL4AFIC5AACAtAAAgKUAAICCAL6AkQCqgK8AAIC+AACAuQAUBLQACoCgAACAyAAAgMgAAIDDAACAvgAAgMMAAIDNAACAzQAAgMgAAIDIABSAwwAUgLRYAIDD2ACAuagAgLkQMoDIuB6Aw/gogEvgAIBk8ACAZMgAgF8oAICvAKCAlgAAgK8AAICbAACAkQAAgH0AAIDDAACArwAUgHgAFIB4AACAhwAUgLkAAIDI"},qu=0,zc=0,IA=!1,ah=!1,Qc="";function Q0(){let n=Uint8Array.from(atob(V0[ie]),t=>t.charCodeAt(0)),e=new pi(n,96,96,Wt);e.flipY=!0,e.generateMipmaps=!0,e.minFilter=bn,e.magFilter=rn,e.needsUpdate=!0,gr.value=e,rl.value.set(0,0,1536,1)}async function Xu(n,e,t){let i=n+"_"+e+".bin.gz";try{let s=await vt("web/stream/"+i);return z0(s,t[e+"_chunks"])}catch{return vt("web/data/"+i)}}async function vt(n,e=!1){let t=await BA(n,!0),i=new Uint8Array(t,0,2),s=i[0]===31&&i[1]===139?new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))):new Response(t);return e?s.json():s.arrayBuffer()}dn.add(Rn);var Wc=(n,e=!0)=>new kn({color:n,roughness:1,metalness:0,flatShading:e,side:Qt}),W0=new eA,yA=document.createElement("div");yA.id="maplabels";bt.append(yA);function K0(n){if(yA.replaceChildren(),!Ne||n<540)return;He.updateMatrixWorld();let e=bt.clientWidth,t=bt.clientHeight,i=[],s=B("insideLine").checked&&window.areas?.[ie]?window.areas[ie].divs.map(r=>[r.name,...r.center]):[...Ne.labels];for(let[r,A,o]of s.sort((a,l)=>+(l[0]===Rt.name)-+(a[0]===Rt.name))){if(Wn&&ie==="NX"&&r!==Rt.name||n<2400&&r!==Rt.name&&Math.hypot(A-ae.target.x,o-ae.target.y)>n*.83)continue;let a=new Dt(A,o,11).project(He);if(a.z>1||a.z<0)continue;let l=(a.x+1)*e/2,c=(1-a.y)*t/2;if(l<55||l>e-75||c<55||c>t-88||l<Math.min(270,e*.48)&&c<(e<650?215:520)||i.some(([g,u])=>Math.abs(l-g)<85&&Math.abs(c-u)<44))continue;i.push([l,c]);let h=document.createElement("div");h.className="marker"+(r===Rt.name?" primary":""),h.style.cssText="left:"+l+"px;top:"+c+"px",h.textContent=r,yA.append(h)}}function Te(){Oc||(Oc=!0,requestAnimationFrame(()=>{Oc=!1;let n=ae.getAzimuthalAngle(),e=He.position.distanceTo(ae.target),t=[];dn.fog.near=Math.max(96,e*1.55),dn.fog.far=Math.max(395,e*3.8),B("needle").style.transform="rotate("+n*180/Math.PI+"deg)";let i=2*Math.tan(He.fov*Math.PI/360)*e/bt.clientHeight,s=Math.pow(10,Math.floor(Math.log10(i*90)));s*5<=i*96?s*=5:s*2<=i*96&&(s*=2),B("scale").textContent=s>=1e3?s/1e3+" km":s+" m",B("scale").style.width=20+s/i+"px";let r=Math.min(1500,e*.68),A=un.shadow.camera;un.target.position.copy(ae.target),un.position.copy(ae.target).add(new Dt(r*.96,-r*.65,r*1.14)),Object.assign(A,{left:-r,right:r,top:r,bottom:-r,near:1,far:r*4+200}),A.updateProjectionMatrix();let o=e<1400;if(o){let a=[Math.round(ae.target.x/10),Math.round(ae.target.y/10),Math.round(e/10)].join(",");a!==un.userData.shadowTag&&(un.userData.shadowTag=a,mt.shadowMap.needsUpdate=!0)}if(un.castShadow!==o&&(un.castShadow=o,mt.shadowMap.needsUpdate=!0),Ne){let a=ae.target.x,l=ae.target.y,c={newyard:1700,detail:1500,suppdetail:1500,yard:1700,crown:2600,trim:3200,tree:9e3},h=g=>{let u=B("layers").querySelector("[data-layer="+g+"]");return!u||u.getAttribute("aria-pressed")==="true"};for(let[g,u]of Object.entries(ue)){if(g==="backdrop"&&!h("ground")||!h(g)||g==="trim"&&!h("segment")||g==="crown"&&!h("tree")||g==="suppdetail"&&!h("detail")){u.visible=!1;continue}let p=c[g];u.visible=!p||e<=p,p&&u.visible&&t.push(g),g==="detail"&&ue.build&&!ue.build.visible&&(u.visible=!1),g==="suppdetail"&&ue.supp&&!ue.supp.visible&&(u.visible=!1);let m=Ne.core_r||2220;for(let f of u.children){let d=f.userData.core,x=(!Dn||f.userData.inCounty==null||!!(f.userData.inCounty&1))&&(!Wn||!["build","supp","hold"].includes(g)||f.userData.inCounty>=2);f.visible=x&&(f.userData.key!=="place10"||fs&&!Kt&&e<4800)&&(f.userData.key!=="piece10"||(f.userData.rev14?ki:f.userData.rev13?Gi:f.userData.rev12?cl:cr)&&e<460&&!Kt&&h(f.userData.base)&&h("detail")&&!!ue[f.userData.base]?.visible)&&(f.userData.key!=="roof9"||Tn&&e<1500&&!Kt)&&(f.userData.key!=="joinery8"||e<380)&&(d==null||d===!0||e>1300||Math.max(Math.abs(a),Math.abs(l))+e*1.6>m)}}for(let g of["detail","suppdetail","yard","hold"])if(ue[g])for(let u of ue[g].children)u.castShadow=!1}if(Ne&&Gy(e),Ne&&Ty(e),Cy(e),hd(),$a&&ie==="LH"&&($a.material.opacity=vn?.3:1),Vn&&(Vn.visible=!B("landLegend").hidden),ty(e),document.body.classList.contains("noModels")){for(let[a,l]of Object.entries(ue))["ground","backdrop"].includes(a)||(l.visible=!1);if(gn&&(gn.visible=!1),Vn&&(Vn.visible=!1),zi)for(let a of[zi,uh,dh])a.visible=!1;dr.getContext("2d").clearRect(0,0,bt.clientWidth,bt.clientHeight),yA.replaceChildren()}else K0(e);mt.render(dn,He),window.__perf={triangles:mt.info.render.triangles,calls:mt.info.render.calls,dist:Math.round(e),lod:t}}))}ae.addEventListener("change",Te);function Yu(){let n=bt.clientWidth,e=bt.clientHeight;mt.setSize(n,e),He.aspect=n/e,He.updateProjectionMatrix(),Te()}Yu();window.addEventListener("resize",Yu);function Kc(n,e=!1){Gt||(ut=""),ln(),Wu=n;let[t,i,s,r]=Rt.views[n];if(n)i==null&&([,i,s]=Ne.labels.find(A=>A[0]==t),r=1480);else{let[A,o,a,l]=Ne.ext;i=(A+a)*.5,s=(o+l)*.5,r=Math.max(l-o,(a-A)/He.aspect)*1.45,e=!0}n===3&&Ht&&!e?(ae.target.set(i,s,2),He.position.copy(ae.target).add(ie==="LH"?new Dt(-42,-51,54):new Dt(-36,-46,49))):n===3&&!Ht?(ae.target.set(i,s,2),He.position.copy(ae.target).add(ie==="LH"?new Dt(-58,-45,28):new Dt(-57,-39,26))):(ae.target.set(i,s,0),He.position.set(i+(e?0:r*.1),s-(e?1e-5:r*(Ht?.57:.72)),r*(e?1:Ht?.8:.65))),ae.update(),Gt||Kn(),document.querySelectorAll("#views button").forEach((A,o)=>A.classList.toggle("on",n===o)),Te()}function lh(){Qc="",++qc;let n=Xt.ground;if(!n)return;let e=++zc;n.map||(n.color.set(10328435),n.needsUpdate=!0),IA=!!n.map;let t=s=>{if(e!==zc||Xt.ground!==n){s.dispose();return}s.colorSpace=Vt,s.anisotropy=4,n.map?.dispose(),n.map=s,n.color.set(16777215),n.needsUpdate=!0,IA=!0,Te(),B("compare").open&&Xn()};W0.load(Ah.img[Fn],t,void 0,()=>{e===zc&&(IA=!1,Te())}),B("caption").textContent="Sentinel-2 · "+Rt.dates[Fn]+" · 10 m / 外围 40 m";let i="非商业研究 · 高度与外观为估算";B("source").textContent=i+"　·　检索范围含邻区　·　"+Ne.epsg}function q0(){ph(),ln(),Rn.traverse(n=>{n.isInstancedMesh&&n.dispose(),n.geometry?.dispose(),n.userData?.key==="context"&&n.material?.map?.dispose(),(n.userData?.key==="ortho"||n.userData?.key==="areaRef"||n.userData?.key==="context"||n.userData?.key==="admin"||n.userData?.key==="hull")&&(n.material?.map?.dispose(),n.material?.dispose())});for(let n of Object.values(Xt))n.map?.dispose(),n.dispose();Rn.clear(),ue={},Xt={},Lt=null,Ne=null,Ku=null,zi=null,Wn=!1,Dn=!1,nl=!1,B("bgstatus")&&(B("bgstatus").hidden=!0)}var ch=Float32Array.from({length:256},(n,e)=>e<11?e/3294.6:Math.pow((e/255+.055)/1.055,2.4));function X0(n,e,t){if(Xt[e])return Xt[e];let i=Xt[e]=Wc({ground:16777215,segment:10198420,gap:15769927,bridge:13879216,water:3766910,tree:5797952}[e]||14537924,n!=="tree");if(t&&(i.vertexColors=!0,i.color.set(16777215),n==="crown"&&(i.flatShading=!1)),n==="newyard"&&i.color.setRGB(.87,.86,.84),n==="water"&&(i.roughness=.31,i.color.set(3432280)),i.customProgramCacheKey=()=>n,["ground","build","tree","crown","segment","water","yard","supp"].includes(n)){let s={ground:.28,build:.145,yard:.32,supp:.15,tree:.29,crown:.53,segment:.15,water:.15}[n],r=n==="ground"?1.4:n==="water"?2.5:5.2,A=n==="build"||n==="supp";i.customProgramCacheKey=()=>A?n+"_fac2":n,i.onBeforeCompile=o=>{o.uniforms.uFacade=oh,A?o.vertexShader=`attribute vec4 aFac;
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
 // 墙面：由精确逐面顶点属性 aFac = (uBay, vFloor, hAboveBase, signedEaveH) 驱动，彻底无 dFdx/dFdy 抖动与拐角裁切
 if(fac.z>-500.){
  float rule=floor(max(0.,fac.x)/64.);float uBay=fac.x-rule*64.,vFl=fac.y,h=fac.z,ehRaw=fac.w;
  float ind=step(ehRaw,-.01);
  float eh=abs(ehRaw);
  float au=max(.004,fwidth(uBay)*.65);
  float av=max(.004,fwidth(vFl)*.65);
  float ah=max(.01,fwidth(h)*.65);
  vec3 res=col*(1.+.14*(nz(vec3(p.xy*.44,p.z*.14))-.5));
  // 1) 墙脚勒脚 (0..0.36m)
  float plinth=1.-smoothstep(.34-ah,.38+ah,h);
  res=mix(res,col*.58,plinth*om);
  // 2) 檐口压条与顶线 (eh-0.16..eh)
  if(eh>.5){
   float eave=smoothstep(eh-.18-ah,eh-.14+ah,h)*(1.-smoothstep(eh-.01,eh+.06+ah,h));
   float corn=smoothstep(eh-.30-ah,eh-.26+ah,h)*(1.-smoothstep(eh-.17-ah,eh-.13+ah,h));
   res=mix(res,col*.86,corn*.85*om);
   res=mix(res,vec3(.16,.12,.09),eave*.92*om);
  }
  // 3) 窗洞与层间线（仅在满足最小面宽/檐高且位于檐口下方时绘制，绝不侵入山墙三角或拐角）
  if(uBay>=0.&&eh>2.2&&h>.36&&h<eh-.20){
   float u=fract(uBay),v=fract(vFl);
   float flIdx=floor(vFl),bayIdx=floor(uBay);
   float wf=om*(1.-smoothstep(.10,.42,max(fwidth(uBay),fwidth(vFl))));
   if(wf>.005){
    // 水平层间腰线（二层及以上交界处）
    if(vFl>.85){
     float band=1.-smoothstep(.02,.055+av,min(v,1.-v));
     res=mix(res,col*.82,band*.75*wf);
    }
    if(ind>.5){
     // 工业厂房/大跨度仓库：高侧采光长窗 + 简洁柱距竖线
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
     // 常规民宅/城镇楼房：对齐 geometry.py 比例与色板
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
 // 屋顶：使用顶点精确法线 vN（无 dFdx/dFdy 抖动）绘制瓦缝或平顶伸缩缝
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
vec3 pp=vec3(vP.x+vP.z*.03,vP.y+vP.z*.57,vP.z*.1)*`+r.toFixed(2)+";float fade=1.-smoothstep(0.55,4.,length(fwidth(pp)));float nA=nz(pp*.23)*.42+nz(pp)*.32+nz(pp*4.)*.26;diffuseColor.rgb*=1.+(nA-.5)*"+(s*2.5).toFixed(3)+"*fade;"+l),uy(o,n)}}if(Kt&&["b0","b1","b2","supp"].includes(e)){let s=e==="supp"?1:Number(e[1]);i.vertexColors=!1,i.color.set(tl[s])}return i}function Y0(n,e,t,i,s){let r=new Float32Array(t*4);for(let o=0;o<t;o++)r[o*4+2]=-999;let A=e.length/3;for(let o=0;o+1<A;){let a=e[o*3],l=e[o*3+1],c=e[o*3+2],h=e[(o+1)*3],g=e[(o+1)*3+1],u=e[(o+1)*3+2];if(a===h&&c===g){let p=n[3*a],m=n[3*a+1],f=n[3*a+2],d=n[3*l],x=n[3*l+1],v=n[3*l+2],C=n[3*c],E=n[3*c+1],b=n[3*c+2],S=n[3*u],F=n[3*u+1],y=n[3*u+2];if(Math.abs(f-v)<.05&&Math.hypot(C-d,E-x)<.05&&Math.hypot(S-p,F-m)<.05&&b>v+.3&&y>f+.3){let M=Math.hypot(d-p,x-m),T=Math.min(f,v)+.2,P=Math.min(b,y)-T,k=f-T,z=v-T,K=b-T,W=y-T,j=-1,V=3.35,Ae=P;if(M>=24&&M<=180&&P<=7.5&&P>=3)j=Math.max(4,Math.min(40,Math.round(M/5))),V=P,Ae=-P;else if(M>=4.2&&P>=2.38&&P<=30&&M<=85){let X=Math.max(1,Math.round(P/3.35));V=P/X,j=Math.max(1,Math.min(20,Math.round(M/3.35))),Ae=P}let ye=(X,Z,pe)=>{let De=X*4;r[De]=Z,r[De+1]=pe/V,r[De+2]=pe,r[De+3]=Ae},Ve=i?.[s[o]]||0;Ve===1&&(j=-1);let tt=Ve*64,lt=j<0?-1:tt,Ye=j<0?-1:j+tt;ye(a,lt,k),ye(l,Ye,z),ye(c,Ye,K),ye(u,lt,W),o+=2;continue}}o++}return new it(r,4)}function hh(n,e){let t=n.layer,i=n.key;if(!ue[t]){let h=new $t;Rn.add(h),ue[t]=h}let s=new Float32Array(e,n.start,n.n*3),r=new Uint32Array(e,n.start+n.n*12,n.f*3),A=new yt;A.setAttribute("position",new it(s,3)),A.setIndex(new it(r,1)),A.computeVertexNormals(),(t==="build"||t==="supp")&&A.setAttribute("aFac",Y0(s,r,n.n,ud[t],new Uint32Array(e,n.faces,n.f)));let o=n.colors!=null;if(o){let h=new Uint8Array(e,n.colors,n.n*3),g=new Float32Array(h.length);for(let u=0;u<g.length;u++)g[u]=ch[h[u]];A.setAttribute("color",new it(g,3))}if(t==="ground"){let[h,g,u,p]=Ne.ext,m=new Float32Array(n.n*2);for(let f=0;f<n.n;f++)m[2*f]=(s[3*f]-h)/(u-h),m[2*f+1]=(s[3*f+1]-g)/(p-g);A.setAttribute("uv",new it(m,2))}let a=X0(t,i,o),l=new wt(A,a);l.castShadow=["inferred","newyard","build","tree","bridge","crown","detail","supp","suppdetail","yard","hold"].includes(t),l.receiveShadow=!0;let c=n.faces!=null?new Uint32Array(e,n.faces,n.f):[];Wy(t,c,r,A),l.userData={key:i,core:n.core,inCounty:n.inCounty,faces:c},ue[t].add(l),t==="crown"&&Md()}async function Z0(n,e){try{let t=await BA("数据/"+n+"_admin.json");if(n!==ie||e!==Je)return;Ku=t;let i=new $t,s=0;for(let r of t.boundaries||[]){let A=new ti({color:r.color||"#d94f30",transparent:!0,opacity:r.target?.95:.7});for(let o of r.lines||[]){let a=new yt().setFromPoints(o.map(c=>new Dt(c[0],c[1],c[2]))),l=new $i(a,A);l.renderOrder=5,l.userData={key:"admin"},i.add(l),s++}}if(s&&(Rn.add(i),ue.admin=i,!B("layers").querySelector("[data-layer=admin]"))){let r=document.createElement("button");r.className="row",r.dataset.layer="admin",r.setAttribute("aria-pressed","false"),r.innerHTML='<u class="dot" style="background:#d94f30"></u>县界参考<span>DataV</span><i></i>',r.onclick=()=>{let A=ue.admin;A.visible=A.visible===!1,r.setAttribute("aria-pressed",A.visible),Te()},B("layers").append(r)}Te()}catch{}}function Zu(){let n=B("layers")?.querySelector("[data-layer=detail]"),e=!n||n.getAttribute("aria-pressed")==="true";oh.value=e?Kt?.22:1:0}function Ju(){let n=B("layers").querySelector("[data-layer=detail]");ue.detail&&ue.build&&(ue.detail.visible=ue.build.visible&&(!n||n.getAttribute("aria-pressed")==="true")),ue.suppdetail&&ue.supp&&(ue.suppdetail.visible=ue.supp.visible&&(!n||n.getAttribute("aria-pressed")==="true")),ue.crown&&ue.tree&&(ue.crown.visible=ue.tree.visible),ue.trim&&ue.segment&&(ue.trim.visible=ue.segment.visible),Zu()}function il(){if(!Lt)return;iy(),$u();let n=Wn?Lt.filter(e=>!e[29]&&e[35]):Dn?Lt.filter(e=>!e[29]&&e[30]===1):Lt.filter(e=>!e[29]);B("legend").innerHTML=Qu.map((e,t)=>'<div class="row"><u class="dot" style="background:'+tl[t]+'"></u>'+e+"<b>"+St(n.filter(i=>i[8]===t).length)+"</b></div>").join("")}function J0(n){zi=null,Wn=!1,Z0(ie,n);let e=Ne.stats,t=Ne.admin_stats;xy(),yy(n),Kt=!1,oh.value=1,Dn=!1,Fn=0,B("verify").classList.remove("on"),B("verify").textContent="查看高度差异",B("legend").hidden=!0;let i=B("countyFilter");t&&t.neighbor_bfp>0?(i.hidden=!1,i.classList.remove("on"),i.textContent="仅显"+t.target_county+"内（隐藏邻县）"):i.hidden=!0,B("place").textContent=Rt.name,B("region").textContent=Rt.reg,t&&t.neighbor_bfp>0?B("summary").innerHTML=t.target_county+"内 "+St(t.target_bfp)+" 栋（"+t.target_pct+"%）<br>邻县过渡带 "+St(t.neighbor_bfp)+" 栋 · 镇界待核":B("summary").innerHTML="中心 1 km²　"+St(e.core)+" 个基准体块<br>100% 位于"+(t?.target_county||"目标县")+" · 村界待核",B("views").replaceChildren(),Rt.views.forEach(([A],o)=>{let a=document.createElement("button");a.textContent=A,a.onclick=()=>{o===0&&Ni(!1),Kc(o)},B("views").append(a)}),B("layers").replaceChildren();for(let[A,o,a,l]of[["build","基准体块","#bd9573",e.source-e.hold],["supp","补充体块","#938778",e.supp],["segment","道路分段","#959d94",e.segment],["bridge","桥梁","#b6a989",e.bridge],["water","水系","#377e83",e.water],["detail","门窗与屋檐","#a39281","推演"],["yard","院地与矮墙","#b19681","推演"],["hold","疑似冲突","#a56147",e.hold],["gap","待核轮廓","#d69647",e.gap],["tree","树冠高度","#719050","CHM"],["ground","底图与地形","#aab382","DSM"]]){if(!ue[A])continue;let c=document.createElement("button");c.className="row",c.dataset.layer=A,c.setAttribute("aria-pressed","true"),c.innerHTML='<u class="dot" style="background:'+a+'"></u>'+o+"<span>"+St(l)+"</span><i></i>",c.onclick=()=>{let h=ue[A];h.visible=c.getAttribute("aria-pressed")!=="true",c.setAttribute("aria-pressed",h.visible),(A==="build"||A==="supp"||A==="hold")&&ln(),mt.shadowMap.needsUpdate=!0,Ju(),Te()},B("layers").append(c)}il(),B("tip").textContent="点选房屋查看新旧估高与屋面判断。视角与投影可能导致局部错位。";let s=B("layers").querySelector("[data-layer=gap]");s&&s.click();let r=B("layers").querySelector("[data-layer=hold]");r&&r.click(),ey(),ly(n),Ay(n),Fy(n),Ey(n),Ny(n),Ky(),nv(n),lh(),Kc(new URLSearchParams(location.search).get("view")==="near"?3:1),gh(innerWidth<650)}function gh(n){B("layers").hidden=B("checks").hidden=n,B("arrow").textContent=n?"⌄":"⌃"}B("collapse").onclick=()=>gh(!B("layers").hidden);function j0(n){console.error(n),B("loading").hidden=!1,B("loading").innerHTML='载入失败，请使用新版 Chrome 或 Edge 打开。<br><a href="模型/'+ie+'.png">查看渲染图</a>',Gt=!1}async function $0(n,e){let t=await BA("web/data/"+n+"_meta.json");if(e!==Je)return!0;let[i,s,r,A,o]=await Promise.all([vt("web/update/"+n+"_review10.json.gz",!0).catch(a=>(console.warn("未取得疑点记录",a),null)),vt("web/update/"+n+"_epoch.json.gz",!0).catch(a=>(console.warn("本次未取得屋面时序",a),null)),Py(n),Xu(n,"core",t),vt("web/data/"+n+"_rows_core.json.gz",!0)]);if(e!==Je)return!0;q0(),tv(i),Qy(s),Ne=t,Lt=o,ud=r;for(let a of[...Ne.fine_chunks||[],...Ne.core_chunks||[],...Ne.outer_chunks||[]])if(!ue[a.layer]){let l=new $t;Rn.add(l),ue[a.layer]=l}for(let a of Ne.core_chunks||[])hh(a,A);return J0(e),B("loading").hidden=!0,Gt=!1,oy(n,e),!0}async function ju(n){if(!Hu[n]||Gt||n===ie&&Ne&&B("loading").hidden)return;ie&&ie!==n&&(ut="",document.body.classList.contains("noModels")&&B("onlyPhoto").click()),Gt=!0;let e=++Je;ie=n,Rt=Hu[ie],B("loading").hidden=!1,B("bgstatus").hidden=!0,B("loading").textContent="正在读取"+Rt.name+"的地形与建筑…",document.querySelectorAll("[data-k]").forEach(t=>t.classList.toggle("on",t.dataset.k===ie)),Ah={img:[0,1].map(t=>"web/data/"+ie+"_s2_"+t+".jpg")},Ht&&sd().catch(()=>{}),qu=performance.now();try{if(!await $0(n,e))throw Error("读取场景索引失败");Iy(),yh()}catch(t){j0(t)}}document.querySelectorAll("[data-k]").forEach(n=>n.onclick=()=>ju(n.dataset.k));B("verify").onclick=()=>{if(!(!Ne||Gt)){Kt=!Kt,Zu(),B("legend").hidden=!Kt,B("verify").classList.toggle("on",Kt),B("verify").textContent=Kt?"返回自然配色":"查看高度差异";for(let n=0;n<4;n++){let e=Xt[n===3?"supp":"b"+n];e&&(e.vertexColors=!Kt,e.color.set(Kt?tl[n===3?1:n]:16777215),e.needsUpdate=!0)}$u(),B("tip").textContent=Kt?"统计默认体块，疑似冲突另列。红色表示估高冲突或需要复核。":"点选房屋查看新旧估高与屋面判断。视角与投影可能导致局部错位。",Te()}};B("countyFilter").onclick=()=>{let n=Ne?.admin_stats;n&&(Wn&&Ni(!1),Dn=!Dn,ln(),B("countyFilter").classList.toggle("on",Dn),B("countyFilter").textContent=Dn?"已隐藏邻县过渡带（点击恢复）":"仅显"+n.target_county+"内（隐藏邻县）",il(),Te())};B("season").onclick=()=>{!Ne||Gt||(B("landLegend").hidden||B("land").click(),Ht&&ol(!1),Fn=1-Fn,lh(),Te())};function sl(n,e,t=1){let i=He.position.clone().sub(ae.target),s=dA.clamp(i.length()*t,40,95e3);He.position.copy(ae.target).add(new Dt(Math.sin(n)*Math.sin(e)*s,-Math.cos(n)*Math.sin(e)*s,Math.cos(e)*s)),ae.update(),Te()}B("plus").onclick=()=>sl(ae.getAzimuthalAngle(),ae.getPolarAngle(),.62);B("minus").onclick=()=>sl(ae.getAzimuthalAngle(),ae.getPolarAngle(),1.6);B("north").onclick=()=>sl(0,ae.getPolarAngle());B("plan").onclick=()=>sl(ae.getAzimuthalAngle(),ae.getPolarAngle()<.1?.85:1e-5);B("home").onclick=()=>{!Ne||Gt||(ln(),Kc(1))};var Ua;hr.addEventListener("pointerdown",n=>{Ua=[n.clientX,n.clientY]});function ln(){hl(),at&&(at.removeFromParent(),at.geometry.dispose(),at.material.dispose(),at=null),B("detail").hidden=!0,Te()}hr.addEventListener("pointerup",n=>{if(Gt||!Ua||n.button!==0||Math.hypot(n.clientX-Ua[0],n.clientY-Ua[1])>4||!Ne||!ue.build)return;let e=hr.getBoundingClientRect(),t=new rA;t.setFromCamera(new oe((n.clientX-e.left)/e.width*2-1,1-(n.clientY-e.top)/e.height*2),He);let i=t.intersectObjects([ue.inferred,ue.build,ue.supp,ue.hold].filter(S=>S?.visible).flatMap(S=>S.children.filter(F=>F.visible)),!1)[0];if(ln(),!i){ut="",Kn();return}if(i.object.userData.key==="inferred")return ll(Mn.find(S=>S.start<=i.faceIndex&&S.end>i.faceIndex),!1);let s=i.object,r=s.userData.faces[i.faceIndex],A=Lt.find(S=>!!S[29]==(s.userData.key==="hold")&&!!S[28]==(s.userData.key==="supp")&&S[10]<=r&&S[11]>r);if(!A)return;let[o,a,l,c,h,g,u,p,m,f,d,x]=A,v=s.geometry.index.array,C=s.geometry.attributes.position.array,E=[];for(let S=Math.max(0,i.faceIndex-(r-d));S<Math.min(s.userData.faces.length,i.faceIndex+x-r);S++)if(s.userData.faces[S]>=d&&s.userData.faces[S]<x)for(let F=0;F<3;F++){let y=v[S*3+F]*3;E.push(C[y],C[y+1],C[y+2])}let b=new yt;b.setAttribute("position",new rt(E,3)),at=new wt(b,new fi({color:16761703,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,side:Qt})),dn.add(at),od(A),Te()});async function BA(n,e=!1){let t=/(_core\.|_meta\.json|terrain\/(LH|NX)\.json)/.test(n)?"high":/(_fine\.|_TCI|_outer\.)/.test(n)?"low":"auto",i=n+(n.includes("update/")?"?v=16":n.includes("terrain/")?"?v=9":"?v=7"),s=Je;for(let r=0;r<2;r++){let A=new AbortController,o=()=>A.abort(),a=setTimeout(o,12e3);try{let l=await fetch(i,{priority:t,signal:A.signal,cache:r?"reload":"default"});if(clearTimeout(a),!l.ok)throw A.abort(),Object.assign(Error("HTTP "+l.status+" "+n),{status:l.status});return a=setTimeout(o,/_(core|fine|outer)\./.test(n)?9e4:3e4),await(e?l.arrayBuffer():l.json())}catch(l){let c=A.signal.aborted&&!l.status||l instanceof TypeError||[408,502,503,504].includes(l.status);if(r||s!==Je||!c)throw l;console.warn("资源暂不可用，正在重试",n,l.message)}finally{clearTimeout(a)}if(await new Promise(l=>setTimeout(l,450)),s!==Je)throw new DOMException("已切换区域","AbortError")}}var Wn=!1,zi,uh,dh;function Vc(n,e,t,i){let s=[];for(let o of n)for(let a=1;a<o.length;a++)s.push(...o[a-1],6,...o[a],6);let r=new yt;r.setAttribute("position",new rt(s,3));let A=new es(r,new ti({color:e,transparent:!0,opacity:t,depthTest:!1,depthWrite:!1}));return A.renderOrder=i,A.userData.key="areaRef",Rn.add(A),A}function pA(n){ut="",Kn(),ln();let[e,t,i,s]=n,r=bt.clientWidth,A=bt.clientHeight,o=r>820?260:0,a=Math.min(94e3,1.48*Math.max((s-t)*A/Math.max(180,A-135),(i-e)/He.aspect*r/(r-o))),l=(e+i)/2-o*.37*a/A,c=(t+s)/2-.03*a;ae.target.set(l,c,0),He.position.set(l,c-a*1e-5,a),ae.update(),document.querySelectorAll("#views button").forEach(h=>h.classList.remove("on")),Te()}function Ni(n){Wn=n,mt.shadowMap.needsUpdate=!0,ln();let e=window.areas[ie];B("onlyArea").setAttribute("aria-pressed",String(n)),B("onlyArea").textContent=n?"恢复周边建筑":"只看范围内建筑",B("download").href="模型/"+ie+"_范围内建筑.glb?v=16",B("download").download=Rt.name+"-建筑与院落.glb",B("download").title="下载"+Rt.name+"参考范围内可见建筑，不含环境和立面装饰",n&&Dn&&B("countyFilter").click(),il(),Te()}function ey(){let n=window.areas[ie];B("scopebox").open=!1,B("info").scrollTop=0,zi=Vc(n.target,10420185,.98,101),uh=Vc(n.divs.flatMap(t=>t.rings),16316122,.69,99),dh=Vc(n.extra,16757591,.98,100),B("summary").innerHTML="<strong>"+St(n.visible)+"</strong> 个可见体块　"+n.area+" km²<br>研究参考范围 · 含补充体块",B("areaview").textContent=ie==="LH"?"全镇":"全村",B("areaview").onclick=()=>{Ni(!0),B("district").value="",B("refline").checked=!0,pA(n.bbox)},B("onlyArea").onclick=()=>Ni(!Wn),B("othername").textContent=n.extraTitle;let e=B("district");e.replaceChildren(new Option("定位村居 · "+n.divs.length+" 处","")),n.divs.forEach((t,i)=>e.add(new Option(t.name,String(i)))),e.onchange=()=>{if(e.value==="")return;Ni(!1),B("insideLine").checked=!0;let t=n.divs[Number(e.value)];pA(t.bbox)},B("refline").checked=!0,B("insideLine").checked=!1,B("otherline").checked=!1;for(let t of["refline","insideLine","otherline"])B(t).onchange=Te;B("contextView").textContent=ie==="LH"?"对照两种镇域范围":"东里庄镇全貌",B("contextView").onclick=()=>{if(Ni(!1),B("otherline").checked=!0,B("refline").checked=!0,ie==="NX")B("insideLine").checked=!0,pA(n.townbox);else{let t=[...n.target,...n.extra].flat(),i=t.map(r=>r[0]),s=t.map(r=>r[1]);pA([Math.min(...i),Math.min(...s),Math.max(...i),Math.max(...s)])}},Ni(!1)}function ty(n){!zi||!Ne||(sy(n),zi.visible=B("refline").checked,uh.visible=B("insideLine").checked,dh.visible=B("otherline").checked)}var qc=0;async function ny(){let n=(ie==="LH"?["LH_TCI_oct","LH_TCI"]:["NX_TCI","NX_TCI_nov"])[Fn],e=++qc,t=Je,i=window.backdrops[n];if(i)try{let s=await vt("web/data/"+n+".bin.gz");if(t!==Je||e!==qc||!Ne)return;let r=new pi(new Uint8Array(s),i.w,i.h,Wt);r.flipY=!0,r.colorSpace=Vt,r.generateMipmaps=!0,r.minFilter=Ac,r.magFilter=rn,r.needsUpdate=!0;let[A,o,a,l]=i.ext;if(ue.backdrop){for(let g of ue.backdrop.children)g.material.map?.dispose(),g.material.dispose(),g.geometry.dispose();ue.backdrop.removeFromParent()}let c=new $t;ue.backdrop=c,Rn.add(c);let h=new wt(new ns(a-A,l-o),new kn({map:r,roughness:1,alphaTest:.5}));h.position.set((a+A)/2,(o+l)/2,-75),h.userData.key="context",c.add(h),Te()}catch(s){console.warn("外围影像加载失败",s)}}function iy(){if(!Ne)return;let n=window.areas[ie],e=Ne.stats,t=Wn?[n.base-n.hold,n.supp,n.hold]:[e.source-e.hold,e.supp,e.hold];if(Dn){let s=Ne.admin_stats.by_county[Ne.admin_stats.target_county];t=[s.visible,s.supp,s.hold]}for(let[s,r]of["build","supp","hold"].entries()){let A=B("layers").querySelector("[data-layer="+r+"] span");A&&(A.textContent=St(t[s]))}let i=B("summary");i.innerHTML=Wn?"<strong>"+St(n.visible)+"</strong> 个范围内体块　"+n.area+" km²<br>参考界筛选中 · 含补充体块":Dn?"<strong>"+St(t[0]+t[1])+"</strong> 个县内体块<br>按县界筛选 · 含补充体块":"<strong>"+St(n.visible)+"</strong> 个范围内体块　"+n.area+" km²<br>研究参考范围 · 当前显示周边"}function $u(){for(let n of["build","supp"]){if(!ue[n])continue;let e=n==="supp";for(let s of ue[n].children)s.material&&!s.isInstancedMesh&&(s.material.vertexColors||(s.material.vertexColors=!0,s.material.needsUpdate=!0),s.material.color.set(16777215));let t;if(Kt){let s=0;for(let r of Lt)!r[29]&&!!r[28]===e&&(s=Math.max(s,r[11]));t=new Uint8Array(s),t.fill(1);for(let r of Lt)!r[29]&&!!r[28]===e&&t.fill(r[8],r[10],r[11])}let i=tl.map(s=>new Ue(s));for(let s of ue[n].children){if(s.isInstancedMesh)continue;let r=s.geometry,A=s.userData;if(A.orig||(A.orig=r.getAttribute("color")),Kt&&!A.audit){let o=new it(new Float32Array(A.orig.array.length),3),a=r.index.array;for(let l=0;l<A.faces.length;l++){let c=i[t[A.faces[l]]??1];for(let h=0;h<3;h++)o.setXYZ(a[l*3+h],c.r,c.g,c.b)}A.audit=o}r.setAttribute("color",Kt?A.audit:A.orig)}}}var dr=document.createElement("canvas");dr.id="studyOutline";dr.style.cssText="position:absolute;inset:0;pointer-events:none;z-index:1;width:100%;height:100%";bt.append(dr);dr.style.zIndex="1";function sy(n){let e=dr,t=e.getContext("2d"),i=bt.clientWidth,s=bt.clientHeight,r=Math.min(1.5,window.devicePixelRatio||1);if((e.width!==Math.round(i*r)||e.height!==Math.round(s*r))&&(e.width=Math.round(i*r),e.height=Math.round(s*r)),t.setTransform(r,0,0,r,0,0),t.clearRect(0,0,i,s),Ne&&Ly(t,i,s,n),!Ne||n<1450||ae.getPolarAngle()>.32||!zi)return;He.updateMatrixWorld();let A=window.areas[ie];function o(a,l){t.beginPath();for(let c of a)c.forEach(([h,g],u)=>{let p=new R(h,g,6).project(He);t[u?"lineTo":"moveTo"]((p.x+1)*i/2,(1-p.y)*s/2)});t.lineJoin="round",t.strokeStyle="rgba(20,41,30,.62)",t.lineWidth=4,t.stroke(),t.strokeStyle=l,t.lineWidth=2.1,t.stroke()}B("otherline").checked&&o(A.extra,"#ffc569"),B("refline").checked&&o(A.target,"#9bffcf")}var rr=null,Vn=null,Ar=-1;function Gu(n){let e=window.geoFlags[ie]?.[n];return e?e[0]+(e[1]?" · "+e[1]:""):""}function ry(n){if(!rr)return"未载入";let e=window.landcover[ie],[t,i,s,r]=e.ext,A=Math.floor((n[21]-t)/10),o=Math.floor((r-n[22])/10);if(A<0||A>=e.w||o<0||o>=e.h)return"范围外";let a=rr[o*e.w+A];return e.rows.find(l=>l.code===a)?.name||"范围外或边界"}function Xc(){let n=Object.keys(window.geoFlags[ie]).length,e=B("nextIssue"),t=Object.keys(window.geoFlags[ie]).every(i=>dt.has(Number(i))||dt.has(i));e.textContent=t?"几何复核 · "+(Ar<0?n+" 处":Ar+1+" / "+n):"外围载入后复核几何",e.disabled=!t}function Ay(n){rr=null,Vn=null,Ar=-1,Xc();let e=window.landcover[ie],t=B("land"),i=B("landLegend");i.hidden=!0,t.disabled=!0,t.setAttribute("aria-pressed","false"),t.innerHTML='<u class="dot" style="background:#dbae50"></u>地表分类<span>2021</span><i></i>',i.innerHTML=e.rows.map(s=>'<div class="row"><u class="dot" style="background:'+s.color+'"></u>'+s.name+"<b>"+(100*s.km2/e.km2).toFixed(1)+"%</b></div>").join("")+'<div class="credit">目标范围内的 10 米像元占比<br>© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium</div>',vt("web/data/"+ie+"_cover.bin.gz").then(s=>{if(n===Je){if(s.byteLength!==e.w*e.h)throw Error("数据维度有误");rr=new Uint8Array(s),t.disabled=!1}}).catch(s=>{n===Je&&(t.textContent="地表分类暂不可用"),console.warn(s)}),t.onclick=()=>{if(rr){if(!Vn){let{w:s,h:r,rows:A,ext:[o,a,l,c]}=e,h=new Uint8Array((s+2)*(r+2)*4),g=new Uint8Array(256*4);for(let x of A){let v=parseInt(x.color.slice(1),16);g.set([v>>16,v>>8&255,v&255,255],4*x.code)}for(let x=0,v=0;v<r;v++)for(let C=0;C<s;C++,x++){let E=rr[x];if(!E)continue;let b=((v+1)*(s+2)+C+1)*4;for(let S=0;S<4;S++)h[b+S]=g[E*4+S]}let u=new pi(h,s+2,r+2,Wt);u.colorSpace=Vt,u.flipY=!0,u.generateMipmaps=!0,u.minFilter=bn,u.magFilter=en,u.needsUpdate=!0;let p=ue.ground.children[0].geometry.clone(),m=p.getAttribute("position"),f=p.getAttribute("uv");for(let x=0;x<m.count;x++)f.setXY(x,(m.getX(x)-o+10)/(l-o+20),(m.getY(x)-a+10)/(c-a+20));let d=new fi({map:u,side:Qt,alphaTest:.24,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,depthWrite:!1});Vn=new wt(p,d),Vn.userData.key="context",Vn.position.z=.08,Vn.renderOrder=1,Rn.add(Vn)}i.hidden=!i.hidden,t.setAttribute("aria-pressed",String(!i.hidden)),i.hidden||(B("refline").checked=!0,pA(window.areas[ie].bbox),B("info").scrollTop=Math.max(0,t.offsetTop-34)),Te()}},B("nextIssue").onclick=()=>{let s=Object.keys(window.geoFlags[ie]);Ar=(Ar+1)%s.length;let r=s[Ar];an(dt.get(Number(r))||dt.get(r)),Xc()},B("lookupForm").onsubmit=s=>{s.preventDefault();let r=B("recordId"),A=r.value.trim().toUpperCase(),o=Mn.find(l=>l.id===A);if(o){r.setCustomValidity(""),ll(o);return}let a=dt.get(Number(A))||dt.get(A);a?(r.setCustomValidity(""),an(a)):(r.setCustomValidity(nl?"未找到该地区的编号":"外围记录尚在载入，请稍后重试"),r.reportValidity())},B("recordId").value="",B("recordId").setCustomValidity(""),B("recordId").oninput=s=>s.target.setCustomValidity("")}async function oy(n,e){let t=B("bgstatus");t.hidden=!1,t.textContent="正在载入近景树冠和外围建筑…";let i=async a=>{let[l,c]=await Promise.all([Xu(n,a,Ne),a==="outer"?vt("web/data/"+n+"_rows_outer.json.gz",!0):Promise.resolve([])]);if(!(e!==Je||!Ne)){for(let h of Ne[a+"_chunks"])hh(h,l);for(let h of c)Lt.push(h),dt.set(h[0],h);a==="outer"&&(nl=!0,nh(),ld(),gd(),yh(),il(),Xc()),mt.shadowMap.needsUpdate=!0,Ju(),Te()}},r=ut&&!ut.startsWith("R-")&&!dt.has(Number(ut))&&!dt.has(ut)?["outer","fine"]:["fine","outer"],A=await Promise.allSettled(r.map(async(a,l)=>{l===1&&await new Promise(c=>setTimeout(c,1500)),e===Je&&await i(a)}));if(e!==Je)return;let o=r.filter((a,l)=>A[l].status==="rejected");t.hidden=!o.length,o.length&&(t.textContent=(o.includes("outer")?"外围区域":"近景细节")+"载入失败，请刷新重试",console.warn(A))}var gr={value:null},rl={value:new gt(0,0,1,0)},ed={value:1},ur=null,Yc=0,Zc="",Na=0,mA=!0;function ay(){++Na,clearTimeout(Yc),Zc="",ur=null,gr.value?.dispose(),gr.value=null,rl.value.w=0}async function ly(n){ay(),Q0();try{let e=await BA("web/terrain/"+ie+".json");if(n!==Je)return;ur=e,Te()}catch(e){console.warn("地表细节未加载",e)}}function cy(n){if(!ur||!mA||n>2450||!Ne)return;let e=ae.target.x,t=ae.target.y,i=Math.max(Math.abs(e),Math.abs(t))<510&&n<1170,s=Math.round(e/2048),r=Math.round(t/2048),A=i?"near":s+"_"+r;if(!ur.keys.includes(A)||Zc===A)return;Zc=A,clearTimeout(Yc);let o=++Na,a=ie;Yc=setTimeout(async()=>{try{let l=await vt("web/terrain/"+a+"_"+A+".bin.gz");if(o!==Na||ie!==a)return;let c=new Uint8Array(l),h=i?3072:1536,g=h*h;if(c.length!==g*4)throw Error("地表分块尺寸不符");let u=new Uint8Array(c.length);for(let m=0;m<g;m++){let f=m*4;u[f]=c[m],u[f+1]=c[g+m],u[f+2]=c[2*g+m],u[f+3]=c[3*g+m]}let p=new pi(u,h,h,Wt);p.flipY=!0,p.generateMipmaps=!0,p.minFilter=bn,p.magFilter=rn,p.anisotropy=2,p.needsUpdate=!0,gr.value?.dispose(),gr.value=p,rl.value.set(i?0:s*2048,i?0:r*2048,i?1536:3072,1),Te()}catch(l){o===Na&&console.warn("细节不可用，保留原始地表",l)}},i?0:200)}var hy=`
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
`,gy=`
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
 if(focus8.w>.5&&distance(focus8.xy,p.xy)<focus8.z&&((focus8.w<1.5&&max(abs(p.x),abs(p.y))<925.)||(focus8.w>1.5&&abs(p.x-9385.)<184.&&min(abs(p.y-1985.),abs(p.y-2985.))<184.)))discard;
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
`;function uy(n,e){if(e==="ground")Object.assign(n.uniforms,{fieldMap:gr,fieldBox:rl,fieldFade:ed}),n.fragmentShader=n.fragmentShader.replace("#include <common>",hy+`
#include <common>`).replace("#include <alphamap_fragment>",`diffuseColor.rgb=landscape(diffuseColor.rgb,vP.xy);
#include <alphamap_fragment>`);else if(["water","segment","tree","crown","yard"].includes(e)){e==="tree"&&(n.uniforms.focus8=ja);let t=e==="water"?"WATER":e==="segment"||e==="yard"?"ROAD":"TREE";n.fragmentShader=n.fragmentShader.replace("#include <common>","#define VIS_"+t+`
`+(e==="tree"?`#define SURFACE8
uniform vec4 focus8;
`:"")+gy+`
#include <common>`).replace("#include <alphamap_fragment>",`diffuseColor.rgb=surfaces(diffuseColor.rgb,vP);
#include <alphamap_fragment>`)}}function td(n,e){let t=ur?.grid;if(!t)return[Rt.cx,Rt.cy];let i=Math.min(44.99999,Math.max(0,n/1e3+20)),s=Math.min(32.99999,Math.max(0,e/1e3+12)),r=Math.floor(i),A=Math.floor(s),o=i-r,a=s-A;return[0,1].map(l=>(1-a)*((1-o)*t[A][r][l]+o*t[A][r+1][l])+a*((1-o)*t[A+1][r][l]+o*t[A+1][r+1][l]))}var nd=new Ue(14477291),lr=B("geoBase"),Ht=new URLSearchParams(location.search).get("base")!=="sentinel",vn=!1,Ha=null,CA=null,Ga=0,Qa=0,fh=null,Wa=!1,Ka=!1,or="",gn=null,Al=([n,e])=>[n*111319.49079327357,6378137*Math.asinh(Math.tan(e*Math.PI/180))],ku=(n,e)=>Al(td(n,e)),vA=innerWidth>760?2400:1536,MA=innerWidth>760?1920:1664,id=B("esriAttribution");function sd(){return CA||(CA=new Promise((n,e)=>{let t=document.createElement("script");t.type="module",t.src="https://js.arcgis.com/5.2/embeddable-components/",t.onerror=()=>{t.remove(),e(Error("地图组件不可用"))},customElements.whenDefined("arcgis-embedded-map").then(n),document.head.append(t)}),CA)}function Ui(n){B("basestate").textContent=n,B("split").textContent=Ht?"切回 Sentinel-2":"高清影像底图",B("split").setAttribute("aria-pressed",String(Ht))}function ph(){++Qa,clearTimeout(Ga),Ka=!1,or="",fh=null,Wa=!1,vn=!1,lr.style.visibility="hidden",id.hidden=!0,gn&&(gn.removeFromParent(),gn.material.dispose()),gn=null,dn.background=nd,ae.maxPolarAngle=1.35}function ol(n){if(!(!Ne||Gt)){if(ph(),Ht=n,ah=!1,!n)Ui("Sentinel-2 · 可切换时相");else{B("land").getAttribute("aria-pressed")==="true"&&B("land").click();let e=B("layers").querySelector("[data-layer=ground]");e?.getAttribute("aria-pressed")==="false"&&e.click(),Ui("正在打开在线影像…")}Kn(),Te()}}function dy(){He.updateMatrixWorld();let n=1/0,e=-1/0,t=1/0,i=-1/0;for(let s of[-1,1])for(let r of[-1,1]){let A=new Dt(s,r,.4).unproject(He).sub(He.position),o=A.z-A.x*En.a-A.y*En.b;if(o>=-1e-9)return null;let a=A.multiplyScalar((vh(He.position.x,He.position.y)-He.position.z)/o).add(He.position);n=Math.min(n,a.x),e=Math.max(e,a.x),t=Math.min(t,a.y),i=Math.max(i,a.y)}return{x0:n,x1:e,y0:t,y1:i}}function fy(){let n=dy();if(!n)return null;let{x0:e,x1:t,y0:i,y1:s}=n,r=(e+t)/2,A=(i+s)/2;if(r<-19500||r>24500||A<-11500||A>32500)return null;let o=td(r,A),[a,l]=Al(o),c=ku(r+20,A),h=ku(r,A+20),g=(c[0]-a)/20,u=(c[1]-l)/20,p=(h[0]-a)/20,m=(h[1]-l)/20,f=g*m-u*p;if(!Number.isFinite(f)||f<.5)return null;let d=Math.abs(g)*(t-e)+Math.abs(p)*(s-i),x=Math.abs(u)*(t-e)+Math.abs(m)*(s-i),v=Math.max(d/(vA-116),x/(MA-136)),C=Math.max(9,Math.min(19,Math.floor(Math.log2(156543.033928/v))));return{x:r,y:A,mx:a,my:l,ll:o,a:g,b:u,c:p,d:m,det:f,lod:C,box:n,cd:156543.033928/2**C}}function py(n){if(!n)return;let e=Ha,t=e?.center,i=n.x,s=n.y,r=n.cd;if(t&&typeof t.longitude=="number"&&Number.isFinite(t.longitude)&&Number.isFinite(t.latitude)){let[g,u]=Al([t.longitude,t.latitude]);if(Math.abs(g-n.mx)+Math.abs(u-n.my)<n.cd*12){i+=((g-n.mx)*n.d-(u-n.my)*n.c)/n.det,s+=((u-n.my)*n.a-(g-n.mx)*n.b)/n.det;let p=(Number(e.scale)||0)*.0254/96;p>r*.8&&p<r*1.25&&(r=p)}}let A=r/n.det,o=new $e().set(n.d*A,n.c*A,0,i,-n.b*A,-n.a*A,0,s,(n.d*En.a-n.b*En.b)*A,(n.c*En.a-n.a*En.b)*A,1,vh(i,s),0,0,0,1);o.multiply(new $e().makeTranslation(-vA/2,-MA/2,0));let a=bt.clientWidth/2,l=bt.clientHeight/2,c=new $e().set(a,0,0,a,0,-l,0,l,0,0,1,0,0,0,0,1);c.multiply(He.projectionMatrix).multiply(He.matrixWorldInverse).multiply(o);let h=c.elements;h[2]=h[6]=h[14]=0,h[10]=1,lr.style.transform="matrix3d("+h.map(g=>Number(g.toFixed(10))).join(",")+")"}function Ou(n,e){let t;return Promise.race([n,new Promise((i,s)=>{t=setTimeout(()=>s(Error("地图服务超时")),e)})]).finally(()=>clearTimeout(t))}async function my(n,e,t){let i=()=>t!==Qa||!Ht;try{if(await Ou(sd(),65e3),i())return;let s=!Ha,r=Ha||document.createElement("arcgis-embedded-map"),A=n.cd*96/.0254;if(s){if(Ha=r,r.style.cssText="width:"+vA+"px;height:"+MA+"px;display:block;",r.setAttribute("item-id","86265e5a4bbb4187a59719cf134e0018"),r.setAttribute("fullscreen-disabled",""),r.setAttribute("center",n.ll.join(",")),r.setAttribute("scale",String(A)),lr.style.width=vA+"px",lr.style.height=MA+"px",lr.replaceChildren(r),await Ou(r.componentOnReady(),75e3),i())return}else r.setAttribute("scale",String(A)),r.setAttribute("center",n.ll.join(","));let o=!1;for(let a=0;a<420;a++){if(await new Promise(c=>setTimeout(c,190)),i())return;let l=r.center;if(r.webMap?.loaded&&l&&Number.isFinite(l.longitude)&&Number.isFinite(l.latitude)){let[c,h]=Al([l.longitude,l.latitude]);if(Math.abs(c-n.mx)+Math.abs(h-n.my)<n.cd*9&&Math.abs(Number(r.scale)/A-1)<.12){o=!0;break}}}if(!o)throw Error("地图定位未完成");if(await new Promise(a=>setTimeout(a,s?1450:420)),i())return;fh=n,Ka=!0,Wa=!1,or="",Te()}catch{if(i())return;customElements.get("arcgis-embedded-map")||(CA=null),ph(),ah=!0,Ht=!1,Kn(),Te()}}function Cy(n){vn=!1;let e=!1,t=B("layers").querySelector("[data-layer=ground]")?.getAttribute("aria-pressed")!=="false";ae.maxPolarAngle=Ht?.98:1.35;let i=Ht&&ur&&Ne&&!Gt&&t&&B("landLegend").hidden;if(Ne&&!Gt&&n>1100&&Qc!==ie+Fn&&(Qc=ie+Fn,ny()),i){let s=fy();if(e=!!s,s){let r=fh,A=!1;if(r){let l=s.mx-r.mx,c=s.my-r.my,h=s.box.x1-s.box.x0,g=s.box.y1-s.box.y0;A=Math.abs(l)+.5*(Math.abs(r.a)*h+Math.abs(r.c)*g)<(vA*.5-15)*r.cd&&Math.abs(c)+.5*(Math.abs(r.b)*h+Math.abs(r.d)*g)<(MA*.5-49)*r.cd}let o=!r||!A||r.lod+1<=s.lod||r.lod>s.lod+1,a=[ie,s.lod,Math.round(s.x/Math.max(10,s.cd*40)),Math.round(s.y/Math.max(10,s.cd*40))].join(".");if(!o&&or&&!Wa&&(clearTimeout(Ga),or="",++Qa),o&&or!==a){clearTimeout(Ga);let l=++Qa;or=a,Ga=setTimeout(()=>{Wa=!0,Ka=!1,Te(),my(s,a,l)},r?290:90)}Ka&&r&&A&&(vn=!0,py(r)),Ui(vn?"在线高清影像 · 地面示意配准":IA?"高清影像加载中 · 暂用 Sentinel-2":"高清影像加载中 · 暂用地表示意")}else Ui("当前视角使用 Sentinel-2 · 俯视恢复高清")}else Ht?t?B("landLegend").hidden?Ui("准备在线底图…"):Ui("地表分类 · ESA WorldCover"):Ui("地面已隐藏"):Ui((ah?"高清影像暂不可用 · ":"")+(IA?"Sentinel-2 · 近景地表推演":"地表示意 · 卫星底图加载中"));lr.style.visibility=vn?"visible":"hidden",id.hidden=!vn,vn?(dn.background=null,mt.setClearColor(0,0),ue.ground&&(ue.ground.visible=!1),ue.backdrop&&(ue.backdrop.visible=!1),B("caption").hidden=!0,!gn&&ue.ground?.children.length&&(gn=new wt(ue.ground.children[0].geometry,new jr({color:2433066,opacity:.22,depthWrite:!1})),gn.receiveShadow=!0,gn.userData.key="areaRef",gn.renderOrder=-1,Rn.add(gn))):(dn.background=nd,B("caption").hidden=!1),gn&&(gn.visible=vn),!vn&&(!Ht||!e||performance.now()-qu>24e3)&&cy(n),B("surfaceToggle").disabled=vn}B("split").onclick=()=>ol(!Ht);B("onlyPhoto").onclick=()=>{let n=document.body.classList.toggle("noModels");B("onlyPhoto").textContent=n?"恢复模型":"只看底图",B("onlyPhoto").setAttribute("aria-pressed",String(n)),ln(),Te()};function Kn(){let n=new URLSearchParams({site:ie});ut&&n.set("building",ut),Ht||n.set("base","sentinel"),Wu===3&&n.set("view","near"),history.replaceState(null,"",location.pathname+"?"+n)}function Iy(){Kn(),Te()}B("surfaceToggle").onclick=()=>{mA=!mA,ed.value=mA?1:0,B("surfaceToggle").setAttribute("aria-pressed",String(mA)),Te()};var qa=null,sr=!1;async function yy(n){let e=B("roofCheck");e.disabled=!0,e.textContent="屋面参考",e.setAttribute("aria-pressed","false"),qa=null,sr=!1;let t=ie;try{let i=new Uint8Array(await vt("web/terrain/"+ie+"_roofs.bin.gz"));if(n!==Je||t!==ie)return;if(i.length!==432*432)throw Error("Unexpected roof data");let s=document.createElement("canvas");s.width=s.height=432;let r=s.getContext("2d"),A=r.createImageData(432,432);for(let o=0;o<i.length;o++)if(i[o]){let a=o*4;A.data[a]=255,A.data[a+1]=148,A.data[a+2]=72,A.data[a+3]=182}r.putImageData(A,0,0),qa=s,e.disabled=!1}catch(i){console.warn("屋面参考未加载",i)}e.onclick=()=>{sr=!sr,e.setAttribute("aria-pressed",String(sr)),e.textContent=sr?"隐藏屋面":"屋面参考",Xn()}}function vy(n){!sr||!qa||(n.save(),n.globalAlpha=1,n.imageSmoothingEnabled=!1,n.drawImage(qa,0,0,800,800),n.restore())}var dt,zt,Xa,qn,ka=!1,Oa=!1,ir=n=>n==null?"—":n.toFixed(2)+" m",zu=n=>n==null?"—":Math.round(n*100)+"%",My={consensus2:"两源接近取均值",gba_add:"补充 · GBA 单源",gba_cnbh_pair:"补充 · GBA+CNBH 均值",cnbh_add:"补充 · CNBH 单源",neighbor_infill:"补充 · 邻域中位高推演",bfp:"BFP 原估高",median3:"三源中位数",pair:"BFP 与 GBA 均值",gba_local:"邻区核查后采用 GBA",gba_outlier_fix:"乡村离群高值 GBA 纠偏",neighbor_proxy:"邻近建筑中位数占位",sliver_clamped:"狭小附房高宽比修正"},qt=null,_A={},Pi=null;function _y(n){let e=n.o,t=n.e500,i=n.n500;return{a:(t[0]-e[0])/500,b:(i[0]-e[0])/500,c:e[0],d:(t[1]-e[1])/500,e:(i[1]-e[1])/500,f:e[1]}}function xy(){if(B("reviewHeight").textContent="高度复核 · "+Object.keys(window.auditIds[ie]).length,dt=new Map(Lt.map(t=>[t[0],t])),qt=window.align?.[ie]||null,Pi=qt?_y(qt.anchors):null,_A={},qt)for(let t of qt.polys)_A[t[0]]={cx:t[1],cy:t[2],ring:t[3],zone:t[4]??0,lx:t[5],ly:t[6]};zt=[...qt?.polys?.length?qt.polys.filter(t=>dt.has(t[0])).map(t=>[t[0],t[5]??0,t[6]??0,t[3],t[4]??0]):window.review].sort((t,i)=>+(typeof t[0]=="string")-+(typeof i[0]=="string")||(t[4]??(dt.get(t[0])[20]==="edge"?1:0))-(i[4]??(dt.get(i[0])[20]==="edge"?1:0))||Math.floor(i[2]/25)-Math.floor(t[2]/25)||t[1]-i[1]),Xa=new Map(zt.map((t,i)=>[t[0],i])),qn=zt.reduce((t,i,s)=>Math.hypot(i[1],i[2])<Math.hypot(...zt[t].slice(1,3))?s:t,0),B("original").hidden=!0,B("adjust").hidden=!0;let e=qt.stats;B("metadata").textContent=Rt.name+" · 中心 1.08 × 1.08 km · "+zt.length+" 个体块 · 两期 Sentinel-2 可切换",B("aligninfo").textContent=Ne.epsg+"，局部原点 "+Ne.origin.map(t=>t.toFixed(1)).join(" / ")+" m。完整 "+e.inside+" 个，边缘 "+e.edge+" 个。边缘含距视窗边界 8 米以内的轮廓。"}var za=(n,e)=>'<div class="row">'+n+"<b>"+e+"</b></div>",rd=n=>'<span class="patch" style="background:#'+n+'" title="#'+n+'"></span>',Jc={space:n=>ky(n,za),audit:n=>by(n,za,rd),height:n=>Ry(n,za)};function mh(n){let e=B("detail").querySelector('template[data-pending="'+n+'"]'),t=dt.get(Number(ut))||dt.get(ut);e&&t&&!B("detail").hidden&&(e.outerHTML=Jc[n](t))}function Ad(n){let e=za,t=rd,i=_A[n[0]],s=window.auditIds[ie][n[0]],r=i?i.zone===0?"中心对照区内":"中心对照区边缘":"中心对照区外",A=n[31]?n[30]===0?n[31]+" · 邻县过渡带":n[31]:"—",o=n[33]?n[34]?n[33]+"（"+n[34]+"分）":n[33]:"",a=n[28]?"Overture 补充 · S2 色调":{multi:"多像元近似",mixed:"混合地物",weak:"弱信号"}[n[18]];return"<small>"+(n[28]?"Overture 补充建模":"3D-GloBFP")+"　/　"+n[0]+"</small><h3>"+ir(n[4])+' <span style="color:'+["#147c69","#95691a","#b34a30"][n[8]]+'">'+Qu[n[8]]+"</span></h3>"+(ie==="NX"?'<div data-site10="'+n[0]+'">'+$y(n[0])+"</div>":"")+iv(n[0])+jy(n)+yd(n[0])+Object.keys(Jc).map(l=>Jc[l](n)||'<template data-pending="'+l+'"></template>').join("")+(Gu(n[0])?'<p class="note">几何待查 · '+Gu(n[0])+"</p>":"")+e("2021 地表像元",ry(n))+e("县域参考",A)+e("村居参考",n[36]||"范围外")+(n[37]!=null?e("来源极差",ir(n[37])):"")+(n[38]?e("采用来源",n[38]):"")+(o?e("高度置信",o):"")+(s?'<p class="note">原标注 '+s[0]+" · "+s[1]+" 级 · "+s[2]+" m。现保留高度分歧。</p>":"")+e("高度取值",My[n[24]]||n[24])+e("BFP 估高",ir(n[12]))+e("CNBH 估高",ir(n[5]))+e("GBA 栅格",ir(n[13])+(n[13]!=null&&(n[14]<3||n[13]<1.8)?" · 弱":""))+e("占地面积",n[9].toFixed(1)+" m²")+e("Overture 重叠度",zu(n[7]))+e("CBRA 屋面覆盖",zu(n[15]))+e("屋顶假设",["平顶占位","双坡推断","缓坡推断"][n[16]])+(n[25]?e("屋脊抬升",ir(n[25])):"")+(n[28]?e("占位色",t(n[17])):e("两期地表 → 基准色",t(n[26])+t(n[27])+" → "+t(n[17])))+e("色调依据",a)+"<p>"+n[1].toFixed(6)+"° E　"+n[2].toFixed(6)+"° N<br>"+(n[29]?"疑似冲突 · "+(n[29]==="water"?"水系范围内":"轮廓狭小、估高偏高")+"，默认隐藏。<br>":"")+(n[28]?n[28]+"<br>":"")+(n[23]?"轮廓与道路或水系轴线交叉，需核实。<br>":"")+r+"</p>"}function od(n){ut=String(n[0]),Kn();let e=B("detail");e.hidden=!1,e.scrollTop=0,e.innerHTML='<button id="unselect" aria-label="取消选择">×</button>'+Ad(n)+(Xa.has(n[0])?'<button id="inspect">对照周边轮廓 ↗</button>':""),Bh();let t=document.createElement("button");t.id="realLink",t.textContent="在高清底图上定位",t.onclick=()=>{an(n),Ht||ol(!0),ln()},e.append(t),B("unselect").onclick=()=>{ut="",Kn(),ln()};let i=document.createElement("button");i.className="clearTrees",i.textContent=ue.tree.visible?"隐藏树冠查看建筑":"显示树冠",i.onclick=()=>{B("layers").querySelector("[data-layer=tree]").click(),i.textContent=ue.tree.visible?"隐藏树冠查看建筑":"显示树冠"},e.appendChild(i),B("inspect")&&(B("inspect").onclick=()=>ad(n[0]))}function al(n,e){let t=qt?.W||2039,i=qt?.H||2048;return[n/t*800,e/i*800]}function By(n,e){return Pi?[Pi.a*n+Pi.b*e+Pi.c,Pi.d*n+Pi.e*e+Pi.f]:[(n+2039/2/1.99)*1.99,2048/2-e*1.99]}function Ch(n,e){return al(...By(n,e))}function wy(n){let e=new Path2D;return n.forEach(([t,i],s)=>e[s?"lineTo":"moveTo"](...Ch(t,i))),e}function Sy(n){let e=new Path2D;return n.forEach(([t,i],s)=>e[s?"lineTo":"moveTo"](...al(t,i))),e}function jc(n){let e=_A[n[0]],t=new Path2D;return(e?e.ring.map(([s,r])=>al(s,r)):n[3].map(([s,r])=>Ch(s,r))).forEach(([s,r],A)=>t[A?"lineTo":"moveTo"](s,r)),t}function $c(n){let e=_A[n[0]];return e?al(e.cx,e.cy):Ch(n[1],n[2])}function Xn(){let n=B("overlay").getContext("2d");n.clearRect(0,0,800,800),n.globalAlpha=1,n.fillStyle="#192824",n.fillRect(0,0,800,800);let e=Xt.ground?.map?.image;if(e?.width&&e?.height){let[o,a,l,c]=Ne.ext,h=e.width/(l-o),g=e.height/(c-a);n.globalAlpha=.85,n.drawImage(e,(-540-o)*h,(c-540)*g,1080*h,1080*g,0,0,800,800)}if(vy(n),n.globalAlpha=Number(B("opacity").value)/100,qt?.gaps||qt?.roads||qt?.waters)for(let[o,a,l]of[[qt.gaps,"#ff8726",1.8],[qt.roads,"#ffdf50",1.8],[qt.waters,"#41b2ff",2.1]]){n.strokeStyle=a,n.lineWidth=l;for(let c of o||[])n.stroke(Sy(c))}else for(let[o,a]of[["gap","#ff8726"],["segment","#ffdf50"],["water","#41b2ff"]]){n.strokeStyle=a,n.lineWidth=2.3;for(let l of Ah[o]||[])n.stroke(wy(l))}n.lineWidth=1.2;for(let o of zt)n.strokeStyle=typeof o[0]=="string"?"#fa93ff":"#2cfff4",n.stroke(jc(o));n.globalAlpha=1;let t=zt[qn],i=jc(t);n.strokeStyle="#172621",n.lineWidth=6,n.stroke(i),n.strokeStyle="#fff031",n.lineWidth=3.7,n.stroke(i),Oa&&(n.font="bold 9px Arial",n.fillStyle="white",n.textAlign="center",n.strokeStyle="#122c24",n.lineWidth=2.2,zt.forEach((o,a)=>{let[l,c]=$c(o);n.strokeText(a+1,l,c+3),n.fillText(a+1,l,c+3)}));let[s,r]=$c(t),A=document.querySelector(".comparebox");A.style.transformOrigin=Math.max(0,Math.min(100,s/8))+"% "+Math.max(0,Math.min(100,r/8))+"%",A.style.transform=ka?"scale(2.4)":"none",B("jump").max=zt.length,B("jump").value=qn+1,B("total").textContent=" / "+zt.length,B("item").innerHTML=Ad(dt.get(t[0]))}function ad(n){!dt||Gt||(Xa.has(n)&&(qn=Xa.get(n)),B("examples").textContent="底图 "+Rt.dates[Fn],Xn(),B("compare").showModal())}B("aerial").onclick=()=>ad();B("imageframe").onclick=n=>{let e=B("overlay"),t=e.getContext("2d"),i=e.getBoundingClientRect(),s=(n.clientX-i.left)*800/i.width,r=(n.clientY-i.top)*800/i.height,A=30,o=-1;zt.forEach((a,l)=>{let[c,h]=$c(a),g=t.isPointInPath(jc(a),s,r)?0:Math.hypot(s-c,r-h);g<A&&(A=g,o=l)}),o>=0&&(qn=o,Xn())};function Ih(n){qn=(zt.length+qn+n)%zt.length,Xn()}B("jump").onchange=()=>{qn=Math.min(zt.length,Math.max(1,Math.round(Number(B("jump").value))))-1,Xn()};B("jump").onkeydown=n=>{n.key==="Enter"&&B("jump").blur()};B("examples").onclick=()=>{Fn=1-Fn,lh(),B("examples").textContent="底图 "+Rt.dates[Fn],Xn()};B("reviewHeight").onclick=()=>{for(let n=1;n<=zt.length;n++){let e=(qn+n)%zt.length;if(window.auditIds[ie][zt[e][0]]){qn=e,Xn();break}}};B("prior").onclick=()=>Ih(-1);B("next").onclick=()=>Ih(1);B("compare").onkeydown=n=>{n.target.tagName!=="INPUT"&&["ArrowLeft","ArrowRight"].includes(n.key)&&(n.preventDefault(),Ih(n.key==="ArrowRight"?1:-1))};B("magnify").onclick=()=>{ka=!ka,B("magnify").textContent=ka?"还原视幅":"局部放大",Xn()};B("numbers").onclick=()=>{Oa=!Oa,B("numbers").textContent=Oa?"隐藏序号":"显示序号",Xn()};B("toModel").onclick=()=>{let n=dt.get(zt[qn][0]);B("compare").close(),an(n)};function an(n){if(!n)return;fr(),ln(),B("landLegend").hidden||B("land").click(),!n[35]&&Wn&&Ni(!1),!n[30]&&Dn&&B("countyFilter").click();let e=n[29]?"hold":n[28]?"supp":"build";B("layers").querySelector("[data-layer="+e+"]")?.getAttribute("aria-pressed")==="false"&&B("layers").querySelector("[data-layer="+e+"]").click(),ae.target.set(n[21],n[22],n[3]+n[4]*.4),He.position.copy(ae.target).add(new Dt(.23,-.48,1).multiplyScalar(Math.max(42,Math.sqrt(n[9])*4.2))),ae.update(),gl();let t=[];for(let s of ue[e].children){let r=s.userData.faces;if(!r||!r.length)continue;let A=r.indexOf(n[10]);if(A<0)continue;let o=s.geometry.attributes.position.array,a=s.geometry.index.array;for(let l=A;l<r.length&&r[l]<n[11];l++)for(let c=0;c<3;c++){let h=a[l*3+c]*3;t.push(o[h],o[h+1],o[h+2])}}let i=new yt;i.setAttribute("position",new rt(t,3)),at=new es(new Vs(i,16),new ti({color:16766003,depthTest:!1})),at.renderOrder=30,i.dispose(),dn.add(at),document.querySelectorAll("#views button").forEach(s=>s.classList.remove("on")),od(n),Te()}B("opacity").oninput=Xn;B("correction").onclick=()=>{B("adjust").hidden=!B("adjust").hidden};for(let n of document.querySelectorAll(".close"))n.onclick=()=>n.closest("dialog").close();B("more").onclick=()=>{if(!Ne||Gt)return;let n=Ne.stats,e=qt?.stats,t=window.areas[ie];B("sources").innerHTML="<h3>"+Rt.name+" · "+St(t.visible)+" 个可见体块</h3><p>以轮廓中心归属参考范围。基准 "+St(t.base)+" 个，默认隐藏 "+St(t.hold)+" 个疑似冲突项，另有 "+St(t.supp)+" 个 Overture 补充体块。全检索窗含周边，共 "+St(n.source)+" 个基准记录。GLB 包含上述范围内的主体、屋顶以及独立的补建候选和新增院地门墙。新增候选不计入原可见数。</p><h3>真实影像与模型</h3><p>在线底图由 ArcGIS 官方地图展示，三维模型按地理坐标投影在同一视窗中。按当前视野内 25 个三角地形采样点拟合局部地面，仍可能存在时相、斜视、几何与地形偏差。选择「核对轮廓」进入俯视，滑动「模型显示」查看叠合。影像不写入模型。可切回 Sentinel-2，或用「只看底图」检查几何偏差。临海镇 358 个体块依据补采后的多源估高修订，原值在高程表中保留。南小吾村新增两个由独立矢量支持的候选体块。近景地面根据建筑与道路距离、树冠高度和第一期红光及近红外植被指数推演。地表细节开关可切回卫星底图。材质网格间距不代表影像分辨率。</p><h3>逐栋核查</h3><p>中心 1.08 × 1.08 公里对照区共 "+St(e.total)+" 个轮廓。高度复核保留旧版标记分歧。几何复核可逐一定位 "+Object.keys(window.geoFlags[ie]).length+" 个与道路、水系轴线交叉或轮廓明显重叠的可见体块，需另行核实。可按逐栋表编号检索。</p><h3>高度、屋顶和立面</h3><p>3D-GloBFP、CNBH 与 GBA 的估高存在时相和方法差异。一般优先采用基准值或三源中值，个别离群值采用接近的两源均值。来源差异超过 4 米标为待查。CBRA 与 Overture 用于屋面和轮廓对照。坡顶、色调、窗户、门廊均为推断，缺少街景与实测立面。10 米影像不能辨认单栋屋瓦。</p><h3>研究范围</h3><p>"+(ie==="LH"?"临海镇采用村级参考库中同一编码的 20 个村居，另六个社区以橙线对照。":"仅南小吾村为目标，东里庄镇另作对照，部分地区只有背景影像。")+'村级资料未经官方核准，无法用于确权和工程测量。地表分类为 ESA WorldCover 2021 版，按像元中心覆盖计算占比，不能用来确定建筑是否存在。</p><h3>非商业研究 · 数据下载</h3><p><a href="https://raw.githubusercontent.com/huangyuke914235/jianmo/4039635011351efa75b28eb700edcd9560d2dcba/'+ie+'.blend" target="_blank" rel="noopener">Blender 课堂工程</a>　<a href="模型/'+ie+'_范围内建筑.glb?v=16" download>建筑与院落 GLB</a>　<a href="数据/'+ie+'_公开核查.csv" download>上版核查 CSV</a>　<a href="模型/'+ie+'.png?v=7" target="_blank">Blender 渲染图</a>　<a href="../sources.html" target="_blank">数据出处与使用条件 ↗</a></p>',B("doc").showModal()};B("gotoCheck").onclick=()=>{gh(!1),B("info").scrollTop=B("checks").offsetTop,B("recordId").focus({preventScroll:!0})};var Ya={},Mn=[],us=[],La=-1,Za=-1;function by(n,e,t){let i=Ya[n[0]];return i?'<div class="assessment">'+e("多源筛查",i.flag)+e("外轮廓",i.outline)+e("屋面",i.roof)+e("估高",i.height)+e("色彩",i.color)+(i.s2tone?e("两期调色参考",t(i.s2tone)+" "+i.cleanCount+" 个像元"):"")+(i.ridgeSupported?"<p>中带高出侧带约 "+Number(i.ridgeRise).toFixed(2)+" 米。"+(i.strong?"两端剖面均有信号，保留缓坡假设。":"可能受邻近地物影响，待核实。")+"</p>":"")+"</div>":""}function fr(){document.body.classList.contains("noModels")&&B("onlyPhoto").click(),B("landLegend").hidden||B("land").click()}function ll(n,e=!0){if(!n||Gt)return;fr(),ln();let t=B("layers").querySelector("[data-layer=inferred]");t?.getAttribute("aria-pressed")==="false"&&t.click(),Za=Mn.indexOf(n),ut=n.id,Kn();let[i,s]=n.center;e&&(ae.target.set(i,s,n.z-n.height*.5),He.position.copy(ae.target).add(new Dt(.12,-.58,1).multiplyScalar(Math.max(64,Math.sqrt(n.area)*5.2))),ae.update(),document.querySelectorAll("#views button").forEach(a=>a.classList.remove("on")));let r=ue.inferred.children[0].geometry,A=new yt;A.setAttribute("position",r.attributes.position.clone()),A.setIndex(new it(r.index.array.slice(n.start*3,n.end*3),1)),at=new es(new Vs(A,15),new ti({color:16767573,depthTest:!1})),at.renderOrder=30,dn.add(at),A.dispose();let o=B("detail");o.hidden=!1,o.scrollTop=0,o.innerHTML='<button id="unselect" aria-label="取消选择">×</button><small>补建候选 · '+n.id+"　"+(Za+1)+" / "+Mn.length+"</small><h3>推估 "+n.height.toFixed(2)+" m</h3><p>"+n.why+"</p>"+yd(n.id)+Oy(n)+"<p>估算占地 "+n.area.toFixed(1)+' m²，暂用平屋顶。未计入原建筑统计。</p><button id="another">下一处候选 →</button>',B("unselect").onclick=()=>{ut="",Kn(),ln()},B("another").onclick=()=>B("nextCandidate").click(),Te()}function ld(){Lt&&(us=Lt.filter(n=>Ya[n[0]]?.flag==="优先复核"),B("nextUrgent").disabled=!us.length,B("nextUrgent").textContent="优先复核 · "+St(us.length))}async function Ey(n){Ya={},us=[],Mn=[],La=-1,Za=-1,B("nextCandidate").disabled=B("nextUrgent").disabled=!0,B("auditNote").textContent="正在校验建筑编号…",B("nextCandidate").textContent="补建候选",B("nextUrgent").textContent="优先复核",B("auditCSV").href="数据/"+ie+"_逐栋复核.csv?v=7";try{let e="web/update/"+ie+"_",[t,i,s,r]=await Promise.all([vt(e+"audit.json.gz",!0),vt(e+"extra.bin.gz"),vt(e+"yards.bin.gz"),BA(e+"details.json")]);if(n!==Je||!Ne)return;Ya=t,Mn=r.candidates;for(let[A,o,a,l,c,h,g]of[["inferred","补建候选","#a77e56",Mn.length,i,r.extra,"supp"],["newyard","院地与门墙","#bcad92",r.yard.stats.paved_areas,s,r.yard,"yard"]]){hh({layer:A,key:A,n:h.n,f:h.f,colors:12*(h.n+h.f),start:0,inCounty:3,core:!0},c);let u=document.createElement("button");u.className="row",u.dataset.layer=A,u.setAttribute("aria-pressed","true"),u.innerHTML='<u class="dot" style="background:'+a+'"></u>'+o+"<span>推测 "+St(l)+"</span><i></i>",u.onclick=()=>{u.setAttribute("aria-pressed",String(u.getAttribute("aria-pressed")!=="true")),mt.shadowMap.needsUpdate=!0,ln(),Te()};let p=B("layers").querySelector("[data-layer="+g+"]");p?p.after(u):B("layers").append(u)}B("auditNote").textContent=St(r.verified)+" 个体块已比对，"+St(r.tinted)+" 个屋顶按两期影像调色。院地和 "+St(r.yard.stats.gate_openings)+" 处门洞为推演。",B("nextCandidate").textContent="补建候选 · "+Mn.length,B("nextCandidate").disabled=!Mn.length,B("nextCandidate").onclick=()=>ll(Mn[(Za+1)%Mn.length]),B("nextUrgent").onclick=()=>{!us.length||Gt||(La=(La+1)%us.length,an(us[La]))},ld(),mh("audit"),yh(!0),mt.shadowMap.needsUpdate=!0,Te()}catch(e){n===Je&&(B("auditNote").textContent="复核资料暂不可用，可下载表格。",console.warn(e))}}var ut=(new URLSearchParams(location.search).get("building")||"").toUpperCase();/^(?:O-|R-)?[0-9]{1,10}$/.test(ut)||(ut="");var Vu=!!ut;function yh(n=!1){if(!Vu||!ut||Gt)return;let e=Mn.find(i=>i.id===ut),t=dt.get(Number(ut))||dt.get(ut);!e&&!t&&(ut.startsWith("R-")?!n:!nl)||(Vu=!1,e?ll(e):t?(an(t),Pa==="court"?_d(t):(Pa==="place"||Pa==="wall")&&el(t,Pa==="place")):(ut="",Kn()))}var cd=null,En={x:0,y:0,z:0,a:0,b:0},si={},eh=null,Hi=null,gs=!1;function Dy(){let n=ue.ground.children[0].geometry.attributes.position.array,e=1;for(;e*3<n.length&&n[e*3+1]===n[1];)e++;cd={pos:n,cols:e,rows:n.length/3/e,x0:n[0],y0:n[1],ix:(e-1)/(n[n.length-3]-n[0]),iy:(n.length/3/e-1)/(n[n.length-2]-n[1])}}function xA(n,e){let t=cd;if(!t)return 0;let i=Math.min(t.cols-1.000001,Math.max(0,(n-t.x0)*t.ix)),s=Math.min(t.rows-1.000001,Math.max(0,(e-t.y0)*t.iy)),r=Math.floor(i),A=Math.floor(s),o=i-r,a=s-A,l=(A*t.cols+r)*3+2,c=t.cols*3,h=t.pos;return o+a<=1?(1-o-a)*h[l]+o*h[l+3]+a*h[l+c]:(1-a)*h[l+3]+(1-o)*h[l+c]+(o+a-1)*h[l+c+3]}function Ty(n){let e=ae.target.x,t=ae.target.y,i=Math.max(20,Math.min(3500,n*.65)),s=0,r=0,A=0;for(let o=-2;o<=2;o++)for(let a=-2;a<=2;a++){let l=xA(e+a*i*.5,t+o*i*.5);s+=l,r+=a*l,A+=o*l}En={x:e,y:t,z:s/25,a:r/(25*i),b:A/(25*i)}}function vh(n,e){return En.z+En.a*(n-En.x)+En.b*(e-En.y)}function hd(){let n=document.body.classList.contains("noModels"),e=vn&&!n;B("modelAlpha").disabled=!e,B("alphaValue").textContent=e?B("modelAlpha").value+"%":"—",hr.style.opacity=e?String(Number(B("modelAlpha").value)/100):"1"}function gd(){if(!Ne)return;let n=Object.keys(si).length>0,e=Lt.filter(s=>si[s[0]]?.used!=null).sort((s,r)=>Math.abs(si[r[0]].old-r[4])-Math.abs(si[s[0]].old-s[4])),t=ie==="NX";t&&(e=Lt.filter(s=>si[s[0]]?.spread>4).sort((s,r)=>si[r[0]].spread-si[s[0]].spread)),B("heightWalk").disabled=!e.length,B("heightWalk").textContent=e.length?(t?"查看估高分歧 · ":"查看修订估高 · ")+St(e.length):n?"正在读取外围记录":"正在载入高程";let i=-1;B("heightWalk").onclick=()=>{e.length&&(i=(i+1)%e.length,an(e[i]))}}async function Fy(n){Vy(n),Dy(),si={},eh=null,Hi=null,gs=!1,B("shapeToggle").setAttribute("aria-pressed","false"),B("overlayNote").hidden=!0,B("shapeToggle").disabled=!0,B("modelAlpha").value="100",B("heightWalk").disabled=!0,B("heightCSV").href="数据/"+ie+"_高程复核.csv";let e=ie;vt("web/update/"+e+"_heights.json.gz",!0).then(t=>{n===Je&&(si=t,gd(),mh("height"))}).catch(()=>{n===Je&&(B("heightWalk").textContent="高程资料暂不可用")});try{let t=await vt("web/update/"+e+"_foot.json.gz",!0);if(n!==Je)return;eh=t,Hi=new Map;for(let[i,s]of Object.entries(t)){let r=s[0],A=r[0],o=r[1],a=Math.floor(A/256)*1e4+Math.floor(o/256);Hi.has(a)||Hi.set(a,[]),Hi.get(a).push(i)}B("shapeToggle").disabled=!1}catch{n===Je&&(B("shapeToggle").textContent="轮廓暂不可用")}}function Ry(n,e){let t=si[n[0]];if(!t)return"";let i=e("有效估高来源",t.count+" 项");return t.count>1&&(i+=e("估值跨度",t.lo.toFixed(2)+" – "+t.hi.toFixed(2)+" m")),t.newGba&&t.gba!=null&&(i+=e("补采 GBA",t.gba.toFixed(2)+" m · "+t.gbaN+" 像元"+(t.gbaValid?"":" · 弱"))),t.used!=null&&(i+=e("外形高度修订",t.old.toFixed(2)+" → "+t.used.toFixed(2)+" m")),t.reason&&(i+="<p>"+t.reason+"</p>"),'<div class="surveyHeight">'+i+"</div>"}function Ly(n,e,t,i){if(!gs||!Hi||document.body.classList.contains("noModels"))return;let s=B("overlayNote");if(i>2400){s.textContent="拉近至街区后查看建筑轮廓";return}s.textContent="青色为原轮廓，金色为补建候选。可调低模型显示比例。";let r=i*3*Math.max(1,He.aspect)+300,A=ae.target.x,o=ae.target.y,a=new Dt,l=(g,u)=>(a.set(g,u,vn?vh(g,u):xA(g,u)).project(He),a);function c(g){for(let u=0;u<g.length;u+=2){let p=l(g[u],g[u+1]);n[u===0?"moveTo":"lineTo"]((1+p.x)*e*.5,(1-p.y)*t*.5)}n.closePath()}function h(g){n.lineJoin="round",n.strokeStyle="rgba(17,34,37,.7)",n.lineWidth=i>800?1.9:3,n.stroke(),n.strokeStyle=g,n.lineWidth=i>800?.9:1.45,n.stroke()}n.save(),n.beginPath();for(let g=Math.floor((A-r)/256);g<=Math.floor((A+r)/256);g++)for(let u=Math.floor((o-r)/256);u<=Math.floor((o+r)/256);u++){let p=Hi.get(g*1e4+u);if(p)for(let m of p){let f=dt.get(m)||dt.get(Number(m));if(!f||!ue[f[28]?"supp":"build"]?.visible)continue;let d=l(f[21],f[22]);if(!(d.z>1||d.z<-1||Math.abs(d.x)>1.55||Math.abs(d.y)>1.55))for(let x of eh[m])c(x)}}if(h("#76f3e1"),ue.inferred?.visible){n.beginPath();for(let g of Mn){let u=l(...g.center);u.z<1&&u.z>-1&&Math.max(Math.abs(u.x),Math.abs(u.y))<1.55&&c(g.ring.flat())}h("#ffce64")}n.restore()}B("modelAlpha").oninput=()=>{fr(),hd(),Te()};B("shapeToggle").onclick=()=>{if(!(Gt||!Hi)){if(fr(),gs=!gs,B("shapeToggle").setAttribute("aria-pressed",String(gs)),B("overlayNote").hidden=!gs,gs){B("modelAlpha").value=28;let n=He.position.distanceTo(ae.target);He.position.copy(ae.target).add(new Dt(0,-n*1e-5,n)),ae.update()}else B("modelAlpha").value=100;Te()}};var ds={},ud={},dd=0;async function Py(n){try{let e=new Uint32Array(await vt("web/update/"+n+"_walls.bin.gz"));if(!(e[0]<e.length))throw new Error("墙段索引无效");let t={};for(let i of["build","supp"]){let s=i==="build"?e.subarray(1,e[0]+1):e.subarray(e[0]+1),r=new Uint8Array((s[s.length-1]>>>8)+1);for(let A of s)r[A>>>8]=A&255;t[i]=r}return t}catch(e){return console.warn("墙段依据暂不可用，保留原材质",e),{}}}function Uy(n,e=null){let t=n[11]*24,i=e||n[12],s=(g,u)=>'<path d="M'+g.map((p,m)=>(96+p*(m%2?-1:1)*192/t).toFixed(2)).join(" ")+'Z" '+u+"/>",r=e?48:24,A=192/r,o=e?["#f5f3ee","#eab774","#7ca281","#a5b578","#c1d69d","#e1de9d","#c6b9ad","#ead4bc","#fff","#88b7c5","#a7c6bc","#ededeb","#b7bd8f"]:["#f5f3ee","#e2ded3","#90b28a","#d6dc9f","#f1d197","#c6b9ad","#8fc4ce"],a=e?["未知","交通","乔木","灌木","草地","耕地","建成","裸地","冰雪","水体","湿地","其他","苔藓"]:["未知","其他","绿地","耕地","道路","建成","水域"],l=o.map(()=>"");for(let g=0;g<r;g++)for(let u=0,p;u<r;u=p){let m=i[r*g+u];for(p=u+1;p<r&&i[r*g+p]===m;)p++;let f=m.charCodeAt(0)-(e?65:48);l[f]+="M"+u*A+" "+g*A+"h"+(p-u)*A+"v"+A+"H"+u*A+"Z"}let c=l.map((g,u)=>g?'<path fill="'+o[u]+'" d="'+g+'"/>':"").join(""),h=t>=200?50:t>=100?20:10;return'<svg role="img" aria-label="模型轮廓与周围地类，北朝上" viewBox="0 0 192 192"><g shape-rendering="crispEdges">'+c+"</g>"+(n[14].length?s(n[14],'fill="#fff7" stroke="#80472a" stroke-width="1.75" stroke-dasharray="4 2"'):"")+(n[26].length?s(n[26],'fill="none" stroke="#b24f0c" stroke-width="1.65"'):"")+n[13].map(g=>s(g,'fill="#ffffff42" stroke="white" stroke-width="4"')+s(g,'fill="none" stroke="#074538" stroke-width="2"')).join("")+'<g fill="#123e35" font-family="system-ui" font-size="10"><rect fill="#fffe" x="5" y="5" rx="3" width="18" height="29"/><path d="M14 8 9 21 14 18 19 21Z"/><text x="10" y="31">N</text><rect fill="#fffe" rx="3" x="5" y="169" width="'+(40+192*h/t)+'" height="18"/><path stroke="#123e35" stroke-width="1.5" fill="none" d="M10 176v5h'+192*h/t+'v-5"/><text x="'+(14+192*h/t)+'" y="181">'+h+' m</text></g></svg><div class="soilKeys">'+a.map((g,u)=>l[u]?'<span><i style="background:'+o[u]+'"></i>'+g+"</span>":"").join("")+"</div>"}async function Ny(n){Hy(n);let e=ie;try{let t=await vt("web/update/"+e+"_detail.json.gz",!0);if(ie!==e||n!==Je)return;let i=new ei(1,1,1),s=i.attributes.position,r=Xt.joinery8=new kn({vertexColors:!0,roughness:.64,metalness:.08,flatShading:!0});r.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.23,step(.016,diffuseColor.b-diffuseColor.r));`)};let A={};for(let[a,l]of Object.entries(t.templates)){let c=[],h=[],g=[];for(let[p,m,f,d,x,v,C]of l){let E=new Ue("#"+C),b=c.length/3;for(let S=0;S<s.count;S++)c.push(s.getX(S)<0?p:m,s.getY(S)<0?f:d,s.getZ(S)<0?x:v),h.push(E.r,E.g,E.b);for(let S of i.index.array)g.push(b+S)}let u=A[a]=new yt;u.setAttribute("position",new rt(c,3)),u.setAttribute("color",new rt(h,3)),u.setIndex(g),u.computeVertexNormals()}i.dispose();let o=new Bt;for(let a of t.sets){let l=ue[a.layer];if(!l)continue;let c=new Map;for(let h of a.items){let g=Math.floor(h[0]/100)*100+Math.floor(h[1]/100);c.has(g)||c.set(g,[]),c.get(g).push(h)}for(let h of c.values()){let g=new Ei(A[a.style],r,h.length);h.forEach(([u,p,m,f,d,x],v)=>{o.position.set(u,p,m),o.rotation.set(0,0,f),o.scale.set(d,1,x),o.updateMatrix(),g.setMatrixAt(v,o.matrix)}),g.instanceMatrix.needsUpdate=!0,g.computeBoundingSphere(),g.userData={key:"joinery8",core:!0,inCounty:3},g.receiveShadow=!0,g.raycast=()=>{},l.add(g)}}Te()}catch(t){n===Je&&console.warn("保留基础门窗，近景构件暂缺",t)}}var Ja=null,ja={value:new gt(0,0,0,0)};async function Hy(n){let e=ie;Ja=null,ja.value.set(0,0,0,0);try{let t=await vt("web/update/"+e+"_grove8.json.gz",!0);if(n!==Je||!ue.tree)return;let i=new Map;for(let c of t){let h=Math.floor(c[0]/100)*100+Math.floor(c[1]/100);i.has(h)||i.set(h,[]),i.get(h).push(c)}let s=new Or(.68,1,1,6);s.rotateX(Math.PI/2);let r=new Zr(1,1),A=r.getAttribute("position");for(let c=0;c<A.count;c++){let h=new Dt().fromBufferAttribute(A,c);h.multiplyScalar(1+.115*Math.sin(7*h.x+1.48)*Math.cos(h.y*5+h.z*5.3)),A.setXYZ(c,h.x,h.y,h.z)}r.computeVertexNormals();let o=Xt.bark8=Wc(6443584),a=Xt.foliage8=Wc(16777215,!1);a.onBeforeCompile=c=>{c.vertexShader=`varying vec3 leafWorld;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
leafWorld=(instanceMatrix*vec4(position,1.)).xyz;`),c.fragmentShader=`varying vec3 leafWorld;
`+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 vp=leafWorld;float fine=fract(sin(dot(floor(vp*15.),vec3(32.234,18.02,3.66)))*1475.2);float grain=sin(vp.x*5.9+vp.y*3.2)*cos(vp.z*6.3+vp.y*2.8);diffuseColor.rgb*=.92+grain*.18+fine*.23;`)};let l=(c,h,g)=>{let u=new Ei(c,h,g);return u.userData={key:"grove8",core:!0,inCounty:3},u.raycast=()=>{},u.frustumCulled=!1,u.count=0,u.receiveShadow=!0,ue.tree.add(u),u};Ja={tiles:i,trunk:l(s,o,15e3),leaves:l(r,a,45e3),tile:"",active:!1},Te()}catch(t){n===Je&&console.warn("近景树冠未加载，使用原始高度表面",t)}}function Gy(n){if(!Ja)return;let e=Ja,t=ae.target,i=Math.round(t.x/20)*20,s=Math.round(t.y/20)*20,r=ie==="LH"&&Math.abs(i-9385)<255&&Math.min(Math.abs(s-1985),Math.abs(s-2985))<255,A=r?n<650:n<230&&Math.max(Math.abs(i),Math.abs(s))<1120&&Math.max(Math.abs(i),Math.abs(s))>210;if(e.trunk.visible=e.leaves.visible=A,!A){ja.value.w=0;return}let o=r?450:190;ja.value.set(i,s,o,r?2:1);let a=i+"-"+s;if(e.tile===a)return;e.tile=a;let l=new Bt,c=new Ue,h=0,g=0;for(let u=Math.floor((i-o)/100);u<=Math.floor((i+o)/100);u++)for(let p=Math.floor((s-o)/100);p<=Math.floor((s+o)/100);p++){let m=e.tiles.get(u*100+p);if(m)for(let[f,d,x,v,C,E]of m){if((f-i)**2+(d-s)**2>o*o||h>=15e3)continue;let b=(f*9.57+d*3.76)%6.283,S=v*.44,F=Math.min(.24,.051+v*.011);l.rotation.set(0,0,b),l.position.set(f,d,x+S*.5-.07),l.scale.set(F,S+.19,F),l.scale.y=F,l.scale.z=S+.19,l.updateMatrix(),e.trunk.setMatrixAt(h++,l.matrix);let y=.91+.14*Math.sin(3.27*f+d),M=E===2?.9:1.05;for(let T=0;T<3;T++){let P=b+T*2.09,k=T===0?.79:.62;l.position.set(f+(T?.35:0)*C*Math.cos(P),d+(T?.35:0)*C*Math.sin(P),x+v*(T===0?.676:T===1?.56:.493)),l.scale.set(C*k,C*k*.92,v*(T===0?.324:.24)),l.rotation.set(.05,-.1,P),l.updateMatrix(),e.leaves.setMatrixAt(g,l.matrix),c.setRGB(.09,.141,.045).multiplyScalar(y*M*(T===0?1.07:T===1?.87:.72)),e.leaves.setColorAt(g++,c)}}}e.trunk.count=h,e.leaves.count=g;for(let u of[e.trunk,e.leaves])u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0);mt.shadowMap.needsUpdate=!0}var th=[],Va=new Map,fd=0;function Mh(n,e){let t=n.dataset.record,i=ds[t],s=ie;if(!i||!n.isConnected)return;let r=n.querySelector(".map8");n.dataset.mode=e;for(let a of n.querySelectorAll("[data-mode8]"))a.setAttribute("aria-pressed",String(a.dataset.mode8===e));let A=a=>{if(!n.isConnected||s!==ie||n.dataset.mode!==e)return;let l=a?i[11]/2:i[11];r.innerHTML=Uy(i,a)+"<p>深绿为建筑"+(i[14].length?"，棕虚线为原推演院地":"")+(i[26].length?"，橙线为调整后院地":"")+"。按 "+Number(l.toFixed(2))+" 米间距取样，北朝上。</p>"};if(e==="old"){A(null);return}Va.has(i[30])||Va.set(i[30],vt("web/update/"+s+"_sino_"+i[30]+".json.gz",!0));let o=Va;r.setAttribute("aria-busy","true"),o.get(i[30]).then(a=>{if(!a[t])throw Error("missing");A(a[t])}).catch(()=>{o.delete(i[30]),n.isConnected&&n.dataset.mode==="new"&&(Mh(n,"old"),r.insertAdjacentHTML("beforeend","<p>一米分类暂缺，点击上方按钮可重试。</p>"))}).finally(()=>r.removeAttribute("aria-busy"))}document.addEventListener("click",n=>{let e=n.target.closest?.("[data-mode8]");e&&Mh(e.closest(".spaceReview"),e.dataset.mode8)});document.addEventListener("toggle",n=>{let e=n.target;e.classList?.contains("spaceReview")&&e.open&&!e.dataset.mode&&Mh(e,"new")},!0);function ky(n,e){let t=ds[n[0]];if(!t)return"";let i=n[0],s=th[t[22]],r=s?.[2],A=r?"https://cmr.earthdata.nasa.gov/search/concepts/"+r+".umm_json":"",o=(h,g)=>g?Math.round(100*h/g)+"% · "+St(g)+" 像元":"无样本",a=t[9]==="院地需核查"||t[23]==="院前退让"||t[23]==="铺装调色"||t[23]==="重合待查",l=t[23]==="原范围"||t[23]==="无推演院地"?t[9]:t[23],c={Residential:"居住",Educational:"教育","Public service":"公共服务",Commercial:"商业","Sport and art":"文体"}[t[35]];return'<details class="spaceReview" data-record="'+i+'"'+(a?" open":"")+"><summary>院地与立面核对 <em>"+l+'</em></summary><div class="choose8"><button type="button" data-mode8="new" aria-pressed="true">SinoLC · 1 米</button><button type="button" data-mode8="old" aria-pressed="false">PDLC · 2 米</button></div><div class="map8"><p>正在读取地表分类…</p></div>'+(t[24]?'<p class="flag8">地坪前缘内收 '+t[24]+" 米。25 组偏移测试中，两套分类的路水重叠比例均未增加。</p>":"")+(t[23]==="铺装调色"?'<p class="flag8">两套地类均有植被信号，降低地坪硬化色，边界保留。</p>':"")+e("东亚轮廓交并比",t[0]?(t[0]/10).toFixed(1)+"%":"未匹配")+e("SinoLC 建成类",o(t[17],t[16]))+e("PDLC 建成类",o(t[2],t[1]))+e("内缩 1 米 · 建成",o(t[34],t[33]))+(t[18]?e("内建成、外非建成",t[19]+" / "+t[18]+" 对"):"")+"<p>结合 CBRA 屋面分类，"+t[20]+"。硬化地面也可能被识别为建成类。</p>"+(c?e("SinoBF 用途推断",c+" · 待核实"):"")+e("墙段 / 受阻",t[3]+" / "+t[4])+(t[25].length?e("原院地路水 · 1 米",t[25].join(" / "))+e("原院地路水 · 2 米",t[6]+" / "+t[5]):"")+(t[24]?e("调整后 · 1 米",t[31].join(" / "))+e("调整后 · 2 米",t[32].join(" / ")):"")+(t[7]?e(t[15]?"推演入口":"开口备查",t[7]+"侧 · "+t[8]):"")+(t[27]+t[28]+t[29]?e("推演细部","窗 "+t[27]+" · 门 "+t[28]+" · 檐沟 "+t[29]):"")+'<div class="orbit8">历史影像档案 · 未取得原片</div>'+e("全色 / 多光谱配对",t[21]+" 条 / "+t[10]+" 组")+(s?e("最细全色采样",s[1]+" 米")+e("拍摄日期",s[0])+'<a target="_blank" rel="noopener" href="'+A+'">NASA · '+s[3]+" ↗</a>":"")+'<p>档案覆盖无法确认房屋当时是否存在。立面无对应实拍。<a href="../sources.html#eighth" target="_blank" rel="noopener">数据与方法 ↗</a></p></details>'}function Oy(n){let e=n.ground8;return e?"<p>建成类像元占比 · SinoLC "+(e[3]?Math.round(100*e[2]/e[3])+"%":"无样本")+"，PDLC "+(e[1]?Math.round(100*e[0]/e[1])+"%":"无样本")+"。硬化地表也可能计入，仍属补建候选。</p>":""}function zy(){let n=B("changes8"),e=Lt.filter(t=>["院前退让","铺装调色"].includes(ds[t[0]]?.[23]));n.disabled=!e.length,n.textContent=e.length?"查看院地调整 · "+e.length:"正在读取调整记录",n.onclick=()=>{e.length&&an(e[fd++%e.length])}}function nh(){zy(),Id();let n=B("spaceWalk"),e=Lt.filter(t=>ds[t[0]]?.[9]==="院地需核查");n.disabled=!e.length,n.textContent=e.length?"复查院地 · "+e.length:"正在载入院地",n.onclick=()=>{if(!e.length)return;let t=e[dd++%e.length];an(t);let i=B("detail").querySelector(".spaceReview");i&&(i.open=!0)}}async function Vy(n){ds={},th=[],Va=new Map,dd=0,fd=0,nh(),B("multi8").href="数据/"+ie+"_多源复核.csv",B("spaceCSV").href="数据/"+ie+"_空间核对.csv",B("orbitCSV").href="数据/"+ie+"_档案候选.csv";try{let e=await vt("web/update/"+ie+"_space.json.gz",!0);if(n!==Je)return;ds=e.items;for(let t of Object.values(ds))t[23]==="降低硬化色"&&(t[23]="铺装调色");th=e.archives,nh(),mh("space")}catch{n===Je&&(B("spaceWalk").textContent="院地资料暂不可用")}}function pd(n){B("stage").classList.toggle("compactInfo",n),B("foldInfo").textContent=n?"图层与核对 ↓":"收起面板 ↑",B("foldInfo").setAttribute("aria-expanded",String(!n))}B("foldInfo").onclick=()=>pd(!B("stage").classList.contains("compactInfo"));matchMedia("(max-width:650px)").matches&&pd(!0);var Oi=null,ih={},_h=[],md=0,Cd=0,Tn=!0;function Qy(n){Oi=n,_h=[],md=Cd=0,ih={},Tn=!0;for(let[e,t]of Object.entries(n?.patch||{})){let i=ih[e]=new Map;for(let[s,r,A]of t){let o=new Ue("#"+A);for(let a of r)i.set(a,o)}}}function Wy(n,e,t,i){let s=ih[n];if(!s||!e.length)return;let r=i.getAttribute("color"),A=new Set,o=[],a=[];for(let c=0;c<e.length;c++){let h=s.get(e[c]);if(h)for(let g=0;g<3;g++){let u=t[c*3+g];A.has(u)||(A.add(u),o.push(r.getX(u),r.getY(u),r.getZ(u)),a.push(h.r,h.g,h.b))}}if(!A.size)return;let l=()=>{let c=Tn?a:o,h=0;for(let g of A)r.setXYZ(g,c[h],c[h+1],c[h+2]),h+=3;r.needsUpdate=!0};_h.push(l),l()}function Ky(){if(!Oi)return;let n=new Map;for(let s of Oi.parts){let r=[s[0],s[2]==="panel"?"pv":"trim",Math.floor(s[3]/300),Math.floor(s[4]/300)].join("|");n.has(r)||n.set(r,[]),n.get(r).push(s)}let e=new Bt,t=new ei,i=new Map;for(let s of n.values()){let r=ue[s[0][0]];if(!r)continue;let A=s[0][2]==="panel",o=A?"panel9":"edge9",a=Xt[o]||(Xt[o]=new kn({metalness:A?.3:.13,roughness:A?.32:.68})),l=new Ei(t,a,s.length);for(let c=0;c<s.length;c++){let[,,,h,g,u,p,m,f,d,x]=s[c];e.position.set(h,g,u),e.rotation.set(0,0,p),e.scale.set(m,f,d),e.updateMatrix(),i.has(x)||i.set(x,new Ue("#"+x)),l.setMatrixAt(c,e.matrix),l.setColorAt(c,i.get(x))}l.userData={key:"roof9",core:!0,inCounty:3},l.raycast=()=>{},l.receiveShadow=!0,l.computeBoundingSphere(),r.add(l)}}function sh(){Tn=!Tn;for(let t of _h)t();Id();let n=B("swap9");n&&(n.textContent=Tn?"查看改动前":"查看改动后");let e=B("mode9");e&&(e.textContent=Tn?"调色后":"改动前"),Te()}function Id(){let n=B("walk9"),e=B("flags9"),t=B("reset9"),i=Lt.filter(A=>Oi?.items[A[0]]?.[6]).sort((A,o)=>{let a=Oi.items[A[0]],l=Oi.items[o[0]];return(l[8][2]>0)-(a[8][2]>0)||l[3]-a[3]||l[2]-a[2]}),s=Lt.filter(A=>ot?.records[A[0]]).sort((A,o)=>ot.records[o[0]].grade-ot.records[A[0]].grade||String(A[0]).localeCompare(String(o[0]))),r=s.filter(A=>ot.records[A[0]].grade===3);B("priority10").hidden=ie!=="NX",B("priority10").disabled=!r.length,B("priority10").textContent="院地多源重叠 · "+r.length,B("priority10").onclick=()=>{ot?.courts?.length?xd(ut,1):r.length&&an(r[ev++%r.length])},B("placeButton").disabled=!s.some(A=>String(A[0])===ot?.place?.focus),n.disabled=t.disabled=!i.length,e.disabled=!s.length,B("csv9").href="数据/"+ie+"_屋面时序.csv",n.textContent=i.length?"巡看屋面调色 · "+i.length:"暂无调色记录",e.textContent=s.length?"核查轮廓和院地 · "+s.length:"暂无疑点",t.textContent=Tn?"显示改动前的屋面":"恢复跨期调色和构件",t.setAttribute("aria-pressed",String(!Tn)),t.onclick=sh,n.onclick=()=>{Tn||sh(),an(i[md++%i.length])},e.onclick=()=>an(s[Cd++%s.length])}function yd(n){let e=Oi?.items[n];if(!e)return"";let[t,i,s,r,A,o,a,l,c,h,g,u,p,m,f]=e,d=i.map((S,F)=>{let y=t?Math.round(100*S/t):0;return'<div title="'+(2016+F)+" 年，命中 "+S+" / "+t+'"><span>'+(t?y+"%":"—")+'</span><i style="--load:'+y+'%"></i><span>'+(2016+F)+"</span></div>"}).join(""),x=S=>'<i style="background:#'+S+'" title="#'+S+'"></i>',v=a?'<div class="paint9">'+x(o)+" → "+x(a)+' <span id="mode9">'+(Tn?"调色后":"改动前")+'</span><button id="swap9">'+(Tn?"查看改动前":"查看改动后")+"</button></div>":"",C=u||p?'<p class="warn9">'+(u?"轮廓外侧多次出现屋面信号。":"")+(p?"推演院地与历史屋面反复重叠。":"")+"建议复查。</p>":"",E=c[2]?"疑似光伏阵列，排布未经实测。":c[1]?"屋脊盖板按模型坡面推演。":c[0]?"平顶压边按模型边缘推演。":"",b=Oi.dates.map((S,F)=>"<div><span>"+S.slice(0,2)+"/"+S.slice(2)+"</span><i "+(f[F]?'style="background:#'+f[F]+'" title="#'+f[F]+'"':'class="na9"')+"></i><span>"+(m[F]||"—")+"</span></div>").join("");return'<section class="series9"><div class="title9"><b>屋面时序</b><small>'+A+"</small></div>"+v+"<details "+(a||u||p?"open":"")+'><summary>2016–2021 年屋面命中率</summary><div class="bars9">'+d+"</div><p>CBRA 分类 · 每年 "+t+" 个样本。仅作比对，不能据此认定建造年份。</p><p>2026 年真彩色 · "+r+" / 6 期可用。轮廓覆盖至少 85% 的 10 米像元有 "+s+' 个。</p><p>各期中值色与有效像元数</p><div class="bars9 colors9">'+b+"</div>"+(h.length?"<p>轮廓内外有效点对 "+h[0]+" 组，至少四年内有外无 "+h[1]+" 组，内无外有 "+h[2]+" 组。</p>":"")+(g.length?"<p>院地内每年 "+g[0]+" 个样本，屋面分类命中数依次为 "+g.slice(1).join("、")+"。</p>":"")+(l?"<p>ChinaPV 斑块重叠 "+l+"%，可能包含周边设施。</p>":"")+(E?"<p>"+E+"</p>":"")+'<a href="../sources.html#ninth" target="_blank" rel="noopener">采样方法与精度说明 ↗</a></details>'+C+"</section>"}B("detail").addEventListener("click",n=>{n.target.id==="swap9"&&sh()});var cl=!0,Gi=!0,ki=!0;function vd(n){return'<button class="toggle13" aria-pressed="'+Gi+'" data-qty="'+n+'">'+(Gi?"隐藏":"显示")+"十三版推演 · "+n+" 件</button>"}function qy(n){let e=n.cases.map((s,r)=>"<div><small>"+[90,150,230][r]+' m</small><i><em style="width:'+(s.ok?s.pct:0)+'%"></em></i><b>'+(s.ok?s.pct+"%":"待查")+"</b></div>").join(""),t=n.area==null?"至少一档未通过检验，暂不合并。":"共同内区 "+n.area+" m²"+(n.gate!=null?"，与入口测试区重叠 "+n.gate+" m²":"")+"。",i=n.active?"距边 ≥ 1 m 后，屋面 / 估高整格为 "+n.wide.join(" / ")+"。":"";return'<div class="test13">'+e+"</div><p>"+t+i+"</p>"+(n.area>0?'<button id="core13" aria-pressed="false">标出共同内区</button>':"")+vd(n.added)}function Xy(n){let e=n.trial,t=e.level?e.base+"% → "+e.result+"%":e.base+"% · 未采纳平移",i=n.hold?.photo?'<a href="模型/'+n.id+'.png?v=16" target="_blank" rel="noopener"><img class="view12" src="模型/'+n.id+'.png?v=16" alt="院落近景推演">Blender 近景推演 ↗</a>':"";return'<div class="pair10"><span>原位 / 平移后</span><strong>'+t+'</strong></div><div class="actions10"><button id="evidence11" aria-pressed="false">原位交叠</button>'+(e.level?'<button id="shift12" aria-pressed="false">邻域试算</button>':"")+'</div><span id="key12"></span>'+(n.hold?qy(n.hold):"")+(n.ndvi?'<button id="hide12">切换十二版构件</button>':"")+i}function Yy(n){cl=n,mt.shadowMap.needsUpdate=!0,Te()}function Zy(n){let e=ot?.catalog?.records?.[n[0]];if(!e||e.length<7)return"";let t=ot?.more?.[n[0]],i=ot?.joints13?.[n[0]],s=i?Object.values(i).reduce((g,u)=>g+u,0):0,r=ie==="LH"&&n[36]==="金海村委会"?'<p>金海村 · <a href="../sources.html#jinhai" target="_blank" rel="noopener">社区照片与说明 ↗</a><br>照片未定位到本栋。</p>':"",A=s&&!ot.courts?.some(g=>g.id===String(n[0]))?vd(s):"",o=ot?.caps14?.[n[0]],a=ot?.gh14?.[n[0]],l=ot?.roads14?.[n[0]],c=ie==="NX"?{"O-732":"O-732",1751483:"O-732",1751488:"O-732","O-715":"1753103",1753103:"1753103","O-638":"O-638","O-649":"O-649"}[n[0]]:n[36]==="金海村委会"?String(n[0])==="142665"?"142665":"142423":null,h=a?"<details><summary>2018 建成面 · "+a[1]+" 格</summary><p>格值加权均值 "+a[0]+" m² / 100 m²，主体内完整格 "+a[2]+" 个。不能当作本栋实测占地。</p>"+(l?"<p>距已收录的最近道路中心线 "+l[0]+" 米，连线穿过 "+l[1]+" 个主体或候选。</p>":"")+"</details>":"";return(c?'<p><a target="_blank" rel="noopener" href="../field.html?view=3d#'+c+'">查看三维片区与卫星时序 ↗</a></p>':"")+h+(o?'<button class="toggle14" aria-pressed="'+ki+'">'+(ki?"隐藏":"显示")+"院墙细节 · "+o[2]+" 块</button>":"")+r+A+"<p>检索图幅 · "+ot.sheets[e[3]]+"（1∶1万试算）</p>"+(t?"<p>十二版 "+t+' 个推演构件 · <button class="switch12">切换显示</button></p>':"")+"<details><summary>多期植被信号 · "+e[4]+" 期</summary><p>"+(e[4]?"NDVI 范围 "+e[5].toFixed(2)+" 至 "+e[6].toFixed(2)+"。":"无合格像元。")+"Sentinel-2 红光与近红外像元宽 10 m，不能分辨棚顶或门窗。"+(ie==="NX"&&["O-638","O-649"].includes(String(n[0]))?"按外部疑点轮廓中心取样。":"按模型中心取样。")+"</p></details>"}B("detail").addEventListener("click",n=>{if(n.target.closest(".toggle14")){ki=!ki;let e=n.target.closest(".toggle14");e.setAttribute("aria-pressed",String(ki)),e.textContent=(ki?"隐藏":"显示")+e.textContent.slice(2),mt.shadowMap.needsUpdate=!0,Te()}n.target.closest(".toggle13")&&(Gi=!Gi,document.querySelectorAll(".toggle13").forEach(e=>{e.setAttribute("aria-pressed",String(Gi)),e.textContent=(Gi?"隐藏":"显示")+"十三版推演 · "+e.dataset.qty+" 件"}),mt.shadowMap.needsUpdate=!0,Te()),n.target.id==="core13"&&rh(n.target.closest("[data-site10]").dataset.site10,"core"),(n.target.id==="hide12"||n.target.closest(".switch12"))&&Yy(!cl),n.target.id==="shift12"&&rh(n.target.closest("[data-site10]").dataset.site10,!0)});function Md(){let n=ot?.leaves?.old,e=ue.crown;if(!(!e||!n||!e.userData.leafDone))for(let t of e.children){if(t.userData.key!=="crown"||t.userData.cut12)continue;let i=t.geometry.index.array,s=new Uint32Array(i.length),r=0;for(let A=0;A<i.length;A+=3){let o=!1;for(let[a,l]of n)if(i[A]>=a&&i[A]<l){o=!0;break}o||(s[r++]=i[A],s[r++]=i[A+1],s[r++]=i[A+2])}r!==i.length&&(t.geometry.setIndex(new it(s.slice(0,r),1)),t.userData.cut12=!0)}}function Jy(n){let e=ot?.leaves;e&&vt("web/update/NX_leaves12.bin.gz").then(t=>{if(n!==Je)return;let i=ue.crown||(ue.crown=new $t);i.parent||Rn.add(i);let{n:s,f:r}=e,A=new yt,o=new Uint8Array(t,12*(s+r),3*s);A.setAttribute("position",new it(new Float32Array(t,0,3*s),3)),A.setAttribute("color",new it(Float32Array.from(o,c=>ch[c]),3)),A.setIndex(new it(new Uint32Array(t,12*s,3*r),1)),A.computeVertexNormals();let a=Xt.leaves12=new kn({vertexColors:!0,side:Qt,roughness:.81}),l=new wt(A,a);l.userData={key:"twigs12",core:!0,inCounty:3},l.castShadow=l.receiveShadow=!0,i.add(l),i.userData.leafDone=!0,Md(),mt.shadowMap.needsUpdate=!0,Te()}).catch(t=>console.warn("未更新局部树冠，沿用基础模型",t))}function jy(n){let e=ot?.catalog,t=e?.records[n[0]];if(!t)return"";let i=(s,r)=>{let A=e.layers[r][s];if(!A)return"<p>未匹配到单一覆盖来源</p>";let o=String(A[0]),a=o.slice(0,4)+"-"+o.slice(4,6)+"-"+o.slice(6)+"　"+Number(A[1]).toFixed(2)+" m · "+A[2];return r?'<a target="_blank" rel="noopener" href="https://livingatlas.arcgis.com/wayback/#active='+[0,13192,16453][r]+"&amp;mapCenter="+n[1]+"%2C"+n[2]+'%2C19">'+a+" ↗</a>":"<b>"+a+"</b>"};return'<div class="info11"><div>在线底图 · 来源影像</div>'+i(t[0],0)+Zy(n)+"<details><summary>历史影像与来源说明</summary>"+i(t[1],1)+i(t[2],2)+"<p>采集日与分辨率来自 ArcGIS 影像目录。链接在 Wayback 中打开。本项目未取得原片。显示精度随缩放变化。</p></details></div>"}function $y(n){let e=ot?.courts;if(!e)return"";let t=e.findIndex(s=>s.id===String(n)),i=e[t];return i?'<section class="case10 court11"><header><b>院落 '+(t+1)+" / 61</b><span>"+(i.hold?.label||i.trial.label)+"</span></header><p>"+i.explain+'</p><div class="pair10"><span>原位主轮廓交叠 / 院地</span><strong>'+i.over+" / "+i.total+' m²</strong></div><div class="actions10"><button data-move="-1">上一院</button><button id="see11">看院落</button><button data-move="1">下一院</button></div>'+Xy(i)+'<a href="../courts.html#'+i.id+'" target="_blank" rel="noopener">查看本院平面与核查依据 ↗</a></section>':""}var Qn;function hl(){Qn&&(Qn.removeFromParent(),Qn.traverse(n=>{n.geometry?.dispose(),n.material?.dispose()}),Qn=null);for(let n of["evidence11","shift12","core13"])B(n)&&B(n).setAttribute("aria-pressed","false");B("key12")&&(B("key12").textContent="")}function rh(n,e=!1){if(Qn){let c=Qn.userData.shift===e;if(hl(),c){Te();return}}let t=ot?.courts?.find(c=>c.id===n);if(!t)return;let[i,s,,,r,A]=t.view;at&&(at.removeFromParent(),at.geometry.dispose(),at.material.dispose(),at=null),ae.minDistance=9;let o=Math.max(r,A,10)*(bt.clientWidth<650?3.7:2.4);ae.target.set(i,s,xA(i,s)),He.position.copy(ae.target).add(new Dt(.01,-.6,o)),ae.update(),gl(),Qn=new $t,dn.add(Qn),Qn.userData.shift=e;let a=e==="core",l=a?t.hold.rings:e?t.trial.after:t.rings;for(let c of l){let h=c.map(([m,f])=>new oe(m-i,f-s));if(h.length<3)continue;let g=new Jr(new Ws(h)),u=new wt(g,new fi({color:a?5466076:e?1026451:16746018,opacity:.55,transparent:!0,depthWrite:!1,depthTest:!1,side:Qt}));u.position.set(i,s,xA(i,s)+.16),u.renderOrder=38,Qn.add(u);let p=new $i(new yt().setFromPoints(h),new ti({color:a?2171750:e?1393464:11222288,depthTest:!1,depthWrite:!1,transparent:!0}));p.position.copy(u.position),p.renderOrder=39,Qn.add(p)}B(a?"core13":e?"shift12":"evidence11").setAttribute("aria-pressed","true"),B("key12").textContent=a?"蓝紫色 · 三档交集内收 0.5 米后落在院地内的范围":l.length?e?"绿色 · 平移外部轮廓后的交集":"橙色 · 原位交集":"试算后院内没有交集",Te()}function _d(n){hl();let e=ot?.courts?.find(c=>c.id===String(n[0]));if(!e)return;fr(),at&&(at.removeFromParent(),at.geometry.dispose(),at.material.dispose(),at=null);let[t,i,s,r,A,o]=e.view,a=Math.max(20,Math.min(52,A*1.32+o*.61))*(bt.clientWidth<650?1.55:1);if(ae.minDistance=9,ae.target.set(t,i,n[3]+2.1),He.position.copy(ae.target).add(new Dt(s+.23*r,r-.23*s,1.34).multiplyScalar(a*.72)),e.hold?.top){let c={"O-732":26.7,1753103:26.3,"O-715":21.5}[e.id]*(bt.clientWidth<650?1.72:1.4);ae.target.set(t-s,i-r,n[3]+(e.id==="O-732"?2.2:3.1)),He.position.copy(ae.target).add(new Dt(.67*s-.26*r,.67*r+.26*s,.72).multiplyScalar(c))}if(e.ndvi){let c=e.id==="O-638",h=c?8.2:3.9,g=c?5.4:12.1,u=c?7.7:7.1,p=bt.clientWidth<650?1.67:1.25;ae.target.set(t-s*(c?2:1.1),i-r*(c?2:1.1),c?2.25:2),He.position.copy(ae.target).add(new Dt(t+s*g-r*h,i+r*g+s*h,u).sub(ae.target).multiplyScalar(p))}ae.update(),gl(),Te();let l=new URLSearchParams(location.search);l.set("focus","court"),l.set("building",e.id),history.replaceState(null,"",location.pathname+"?"+l)}function xd(n,e){let t=ot?.courts;if(!t?.length)return;let i=t.findIndex(A=>A.id===String(n));i=(i+e+t.length)%t.length;let s=t[i].id,r=dt.get(+s)||dt.get(s);r&&(an(r),_d(r),B("detail").scrollTop=0)}B("detail").addEventListener("click",n=>{let e=n.target.closest("[data-site10]");e&&(n.target.id==="evidence11"&&rh(e.dataset.site10),(n.target.dataset.move!=null||n.target.id==="see11")&&xd(e.dataset.site10,Number(n.target.dataset.move||0)))});var ev=0,ot=null,xh={},cr=!0,fs=!0,ar=0,$a=null,Pa=new URLSearchParams(location.search).get("focus");function tv(n){ae.minDistance=38,cl=!0,Gi=!0,ki=!0,ot=n,xh={},cr=fs=!0,ar=0,$a=null,B("reviewCSV10").href="数据/"+ie+"_疑点复核.csv",B("placeButton").textContent=ie==="LH"?"查看运动场示意":"查看补建候选",B("placeButton").disabled=!n,B("placeButton").onclick=()=>{let e=String(n.place.focus),t=Lt.find(i=>String(i[0])===e);t&&(an(t),el(t,!0))},B("detailSwitch10").textContent="隐藏上版细化",B("detailSwitch10").disabled=!n,B("detailSwitch10").onclick=()=>Bd()}function Bd(){cr=!cr;for(let n of["detailSwitch10","flip10"])B(n)&&(B(n).textContent=cr?"隐藏上版细化":"显示上版细化");mt.shadowMap.needsUpdate=!0,Te()}function nv(n){if(!ot)return;let e=ie,t=ot;Jy(n);let i="web/update/"+ie+"_",s=ue.inspect10=new $t;Rn.add(s),vt(i+"grid10.json.gz",!0).then(r=>{n===Je&&(xh=r,Bh())}).catch(()=>{n===Je&&B("key10")&&(B("key10").textContent="网格暂不可用，可下载核对表。")}),vt(i+"place10.bin.gz").then(r=>{if(n!==Je)return;let{n:A,f:o}=t.place,a=new yt,l=new Uint8Array(r,12*(A+o),3*A);a.setAttribute("position",new it(new Float32Array(r,0,3*A),3)),a.setAttribute("color",new it(Float32Array.from(l,g=>ch[g]),3)),a.setIndex(new it(new Uint32Array(r,12*A,3*o),1)),a.computeVertexNormals();let c=Xt.place10=new kn({vertexColors:!0,side:Qt,roughness:.93,flatShading:!0});e==="LH"&&(c.transparent=!0,c.depthWrite=!1,c.opacity=.42);let h=$a=new wt(a,c);h.userData={key:"place10",core:!0,inCounty:3},h.receiveShadow=!0,h.castShadow=e==="NX",s.add(h),Te()}).catch(r=>console.warn("场地示意未加载",r)),vt(i+"facade10.json.gz",!0).then(r=>{if(n!==Je)return;let A=new Map,o=new Map,a=new ei,l=new Bt,c=Xt.inspect10=new kn({metalness:.08,roughness:.73});for(let h of r){let g=[h[0],h[12],Math.floor(h[3]/115),Math.floor(h[4]/115)].join("/");A.has(g)||A.set(g,[]),A.get(g).push(h)}for(let h of A.values()){let g=new Ei(a,c,h.length);for(let u=0;u<h.length;u++){let[,,,p,m,f,d,x,v,C,E]=h[u];l.position.set(p,m,f),l.rotation.set(0,-(h[u][11]||0),d,"ZYX"),l.scale.set(x,v,C),l.updateMatrix(),o.has(E)||o.set(E,new Ue("#"+E)),g.setMatrixAt(u,l.matrix),g.setColorAt(u,o.get(E))}g.userData={key:"piece10",rev12:h[0][12]==="v12",rev13:h[0][12]==="v13",rev14:h[0][12]==="v14",base:h[0][0],core:!0,inCounty:3},g.raycast=()=>{},g.receiveShadow=!0,g.computeBoundingSphere(),s.add(g)}Te()}).catch(r=>console.warn("未取得新增构件",r))}function iv(n){let e=ot?.records[n];if(!e)return"";let[t,i,s,r,A,o]=e.orn,[a,l,c,h]=e.height,g=String(n)===ot.place.focus,u=ie==="LH",p=e.dir?e.dir[0]+"侧 "+e.dir[1]+" 组":"无集中方向",m=z=>z==null?"无样本":z.toFixed(2)+" m",f=(z,K)=>'<div class="pair10"><span>'+z+"</span><strong>"+K+"</strong></div>",d=(z,K)=>K?Math.round(z/K*100)+"%":"—",x=g?"<p>"+(u?"规划草案与八期影像支持附近运动场的大致位置。跑道与本栋保持间隔。在线影像上以半透明示意，配准有偏差。":"附近有 29.2 m² 补建候选。3.52 m 为估高，院墙和门窗未确认。")+"</p>":"",[v,C,E,b,S,F,y,M,T,P]=e.front,k=[i?i+" 处窗楣":"",s?s+" 处雨棚":"",r?"院门":"",A?A+" 段檐边":"",o?o+" 段墙基":""].filter(Boolean).join("、");return'<section class="case10" data-site10="'+n+'"><header><b>疑点复查</b><span>'+e.label+"</span></header><p>"+e.note+"。"+(t?"细部为推演。":"保留原模型。")+'</p><div class="actions10"><button id="look10">观察立面</button><button id="over10">回到俯视</button>'+(g?'<button id="place10">'+(u?"看运动场":"看候选")+"</button>":"")+"</div>"+(g?'<button id="hidePlace10">'+(fs?"隐藏":"显示")+"场地示意</button>":"")+x+'<details id="more10"><summary>查看四层对照与判断依据</summary><div class="mode10">'+["屋面","高度","树冠","地类"].map((z,K)=>'<button data-lens="'+K+'">'+z+"</button>").join("")+'</div><canvas id="grid10" width="512" height="512" aria-label="以北向上显示所选建筑、院地及周边栅格"></canvas><p id="key10">加载地表证据中…</p>'+f("外侧反向点对",e.old+" → "+e.after+" / "+e.tests)+f("复查后集中方位",e.dir?p:"—")+f("比对偏移 · 东 / 北",e.offset.join(" / ")+" m")+f("邻近对照体块",e.peers+" 个")+f("GBA 轮廓相交比",Math.round(e.iou*100)+"%"+(e.src==="3dglobfp"?" · 同源":""))+(e.yardIoU!=null?f("GBA 覆盖院地",Math.round(e.yardIoU*100)+"%")+f("院地半数命中",e.yh+" / 6 年"):"")+f("GBHM 中位估高",m(l)+" · "+a+" 个")+f("GBA 高度 · 屋内",m(c))+(e.yardIoU!=null?f("GBA 高度 · 院地",m(h)):"")+f("树冠重叠 · 屋 / 院",d(e.shade[0],e.shade[1])+" / "+d(e.shade[2],e.shade[3]))+f("观察面方向",y+"°"+(P?" · 面向院地":""))+f("前方净空 · 限 16 m",F.toFixed(1)+" m")+f("道路 / 地类射线",M+" / "+T+" · 各 3 条")+"<p>"+(k?"推演细部包括"+k+"。":"")+"尚无能定位到本栋的立面实拍。高度含周边地物，未据此调整楼高。</p>"+(t?'<button id="flip10">'+(cr?"隐藏":"显示")+"上版细化</button>":"")+'<a href="../sources.html#tenth" target="_blank" rel="noopener">方法与数据来源 ↗</a></details></section>'}function Bh(){let n=B("grid10");if(!n)return;let e=xh[n.closest("[data-site10]").dataset.site10];if(!e)return;let t=n.getContext("2d"),i=512,s=[["#f6f1e4","#ebdfc4","#e4c7a0","#d1a374","#bf8252","#a36438","#80492e"],["#e6e9e6","#f6f3e9","#cbe2e1","#9fcacb","#69afb6","#498d9b","#336f86","#204a61"],["#ecebdc","#f5f0df","#a4c582","#316442"],["#ede9df","#b3adb0","#7aaacb","#cf986f","#91ba7e"]][ar],r=e[["annual","height","tree","surface"][ar]];t.clearRect(0,0,i,i);for(let o=0;o<4096;o++)t.fillStyle=s[r.charCodeAt(o)-65],t.fillRect(o%64*8,Math.floor(o/64)*8,8,8);function A(o,a,l,c=[]){if(o.length){t.setLineDash(c),t.strokeStyle=a,t.lineWidth=l,t.beginPath();for(let[h,g]of o)t.lineTo(h*8,g*8);t.closePath(),t.stroke()}}for(let o of e.more)A(o,"#77629a",3,[7,5]);for(let o of e.yard)A(o,"#ffe060",6);for(let o of e.roof)A(o,"#fff",8),A(o,"#083c38",4);t.setLineDash([]);for(let[o,a]of e.bad)t.fillStyle="#ca3634",t.beginPath(),t.arc(o*8,a*8,5.4,0,7),t.fill(),t.strokeStyle="#fff",t.lineWidth=1.4,t.stroke();t.fillStyle="#163e36",t.fillRect(10,10,105,36),t.fillStyle="#fff",t.font="21px sans-serif",t.fillText("北 ↑",17,36),t.fillStyle="#163e36",t.fillRect(10,466,146,36),t.fillStyle="#fff",t.fillText("宽 "+e.w+" m",20,491),B("key10").textContent=["棕色越深，六年内屋面命中越多。","蓝色越深，GBA 估高越大。","深绿为两版均有树冠，浅绿为单版。空白不代表无树。","两套分类共同支持的建成区为棕色，植被为绿色，路灰水蓝。"][ar]+"深绿线为主体，黄线为院地，红点为反向点对。"+(ie==="NX"?"紫虚线为 GBA。":"");for(let o of B("more10").querySelectorAll("[data-lens]"))o.setAttribute("aria-pressed",String(+o.dataset.lens===ar))}function el(n,e=!1){hl();let t=ot?.records[n[0]];if(!t)return;if(at&&(at.removeFromParent(),at.geometry.dispose(),at.material.dispose(),at=null),fr(),e){fs=!0,B("hidePlace10")&&(B("hidePlace10").textContent="隐藏场地示意");let[s,r]=ot.place.center;ae.target.set(s,r,xA(s,r)+(ie==="NX"?1.4:.2)),He.position.copy(ae.target).add(ie==="LH"?new Dt(45,-141,214):new Dt(10,-17,23))}else{Ht&&ol(!1);let[s,r,A,o,a,l,c,h,g,u,p]=t.front;ae.minDistance=9;let m=bt.clientWidth<650?36:Math.max(18,Math.min(30,p*1.62+4));ae.target.set(s,r,A+Math.min(4,n[4]*.36)),He.position.copy(ae.target).add(new Dt((o-.19*a)*m,(a+.19*o)*m,m*(l<9?.79:.36)))}ae.update(),gl(),Te();let i=new URLSearchParams(location.search);i.set("focus",e?"place":"wall"),history.replaceState(null,"",location.pathname+"?"+i)}B("detail").addEventListener("click",n=>{let e=n.target.closest("[data-site10]");if(!e)return;let t=e.dataset.site10,i=dt.get(+t)||dt.get(t);i&&(n.target.id==="look10"&&el(i),n.target.id==="over10"&&(ae.minDistance=38,an(i)),n.target.id==="place10"&&el(i,!0),n.target.id==="flip10"&&Bd(),n.target.id==="hidePlace10"&&(fs=!fs,n.target.textContent=(fs?"隐藏":"显示")+"场地示意",Te()),n.target.dataset.lens!=null&&(ar=+n.target.dataset.lens,Bh()))});function gl(){if(bt.clientWidth>650||bt.clientHeight<410)return;let n=He.position.clone().sub(ae.target);if(n.z<=0)return;let e=new Dt(0,1,0).applyQuaternion(He.quaternion);e.addScaledVector(n,-e.z/n.z);let t=e.multiplyScalar(-.75*n.length()*Math.tan(Math.PI*He.getEffectiveFOV()/360));ae.target.add(t),He.position.add(t),ae.update()}ju(new URLSearchParams(location.search).get("site")==="NX"?"NX":"LH");})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
