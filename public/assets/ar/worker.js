(()=>{var XE=Object.create;var If=Object.defineProperty;var YE=Object.getOwnPropertyDescriptor;var QE=Object.getOwnPropertyNames;var ZE=Object.getPrototypeOf,JE=Object.prototype.hasOwnProperty;var Ht=(r,e)=>()=>{try{return e||r((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Kt=(r,e)=>{for(var t in e)If(r,t,{get:e[t],enumerable:!0})},e2=(r,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of QE(e))!JE.call(r,o)&&o!==t&&If(r,o,{get:()=>e[o],enumerable:!(n=YE(e,o))||n.enumerable});return r};var Zi=(r,e,t)=>(t=r!=null?XE(ZE(r)):{},e2(e||!r||!r.__esModule?If(t,"default",{value:r,enumerable:!0}):t,r));var Vx=Ht((EU,Wx)=>{Wx.exports=Te;var Ot=null;try{Ot=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function Te(r,e,t){this.low=r|0,this.high=e|0,this.unsigned=!!t}Te.prototype.__isLong__;Object.defineProperty(Te.prototype,"__isLong__",{value:!0});function wt(r){return(r&&r.__isLong__)===!0}Te.isLong=wt;var $x={},Fx={};function On(r,e){var t,n,o;return e?(r>>>=0,(o=0<=r&&r<256)&&(n=Fx[r],n)?n:(t=Ee(r,(r|0)<0?-1:0,!0),o&&(Fx[r]=t),t)):(r|=0,(o=-128<=r&&r<128)&&(n=$x[r],n)?n:(t=Ee(r,r<0?-1:0,!1),o&&($x[r]=t),t))}Te.fromInt=On;function Bt(r,e){if(isNaN(r))return e?Pn:Lt;if(e){if(r<0)return Pn;if(r>=Ox)return Ux}else{if(r<=-Mx)return Ct;if(r+1>=Mx)return Lx}return r<0?Bt(-r,e).neg():Ee(r%Qo|0,r/Qo|0,e)}Te.fromNumber=Bt;function Ee(r,e,t){return new Te(r,e,t)}Te.fromBits=Ee;var ol=Math.pow;function Of(r,e,t){if(r.length===0)throw Error("empty string");if(r==="NaN"||r==="Infinity"||r==="+Infinity"||r==="-Infinity")return Lt;if(typeof e=="number"?(t=e,e=!1):e=!!e,t=t||10,t<2||36<t)throw RangeError("radix");var n;if((n=r.indexOf("-"))>0)throw Error("interior hyphen");if(n===0)return Of(r.substring(1),e,t).neg();for(var o=Bt(ol(t,8)),s=Lt,i=0;i<r.length;i+=8){var u=Math.min(8,r.length-i),l=parseInt(r.substring(i,i+u),t);if(u<8){var a=Bt(ol(t,u));s=s.mul(a).add(Bt(l))}else s=s.mul(o),s=s.add(Bt(l))}return s.unsigned=e,s}Te.fromString=Of;function jt(r,e){return typeof r=="number"?Bt(r,e):typeof r=="string"?Of(r,e):Ee(r.low,r.high,typeof e=="boolean"?e:r.unsigned)}Te.fromValue=jt;var Dx=65536,T2=1<<24,Qo=Dx*Dx,Ox=Qo*Qo,Mx=Ox/2,Px=On(T2),Lt=On(0);Te.ZERO=Lt;var Pn=On(0,!0);Te.UZERO=Pn;var Yo=On(1);Te.ONE=Yo;var Bx=On(1,!0);Te.UONE=Bx;var Pf=On(-1);Te.NEG_ONE=Pf;var Lx=Ee(-1,2147483647,!1);Te.MAX_VALUE=Lx;var Ux=Ee(-1,-1,!0);Te.MAX_UNSIGNED_VALUE=Ux;var Ct=Ee(0,-2147483648,!1);Te.MIN_VALUE=Ct;var W=Te.prototype;W.toInt=function(){return this.unsigned?this.low>>>0:this.low};W.toNumber=function(){return this.unsigned?(this.high>>>0)*Qo+(this.low>>>0):this.high*Qo+(this.low>>>0)};W.toString=function(e){if(e=e||10,e<2||36<e)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(Ct)){var t=Bt(e),n=this.div(t),o=n.mul(t).sub(this);return n.toString(e)+o.toInt().toString(e)}else return"-"+this.neg().toString(e);for(var s=Bt(ol(e,6),this.unsigned),i=this,u="";;){var l=i.div(s),a=i.sub(l.mul(s)).toInt()>>>0,c=a.toString(e);if(i=l,i.isZero())return c+u;for(;c.length<6;)c="0"+c;u=""+c+u}};W.getHighBits=function(){return this.high};W.getHighBitsUnsigned=function(){return this.high>>>0};W.getLowBits=function(){return this.low};W.getLowBitsUnsigned=function(){return this.low>>>0};W.getNumBitsAbs=function(){if(this.isNegative())return this.eq(Ct)?64:this.neg().getNumBitsAbs();for(var e=this.high!=0?this.high:this.low,t=31;t>0&&(e&1<<t)==0;t--);return this.high!=0?t+33:t+1};W.isZero=function(){return this.high===0&&this.low===0};W.eqz=W.isZero;W.isNegative=function(){return!this.unsigned&&this.high<0};W.isPositive=function(){return this.unsigned||this.high>=0};W.isOdd=function(){return(this.low&1)===1};W.isEven=function(){return(this.low&1)===0};W.equals=function(e){return wt(e)||(e=jt(e)),this.unsigned!==e.unsigned&&this.high>>>31===1&&e.high>>>31===1?!1:this.high===e.high&&this.low===e.low};W.eq=W.equals;W.notEquals=function(e){return!this.eq(e)};W.neq=W.notEquals;W.ne=W.notEquals;W.lessThan=function(e){return this.comp(e)<0};W.lt=W.lessThan;W.lessThanOrEqual=function(e){return this.comp(e)<=0};W.lte=W.lessThanOrEqual;W.le=W.lessThanOrEqual;W.greaterThan=function(e){return this.comp(e)>0};W.gt=W.greaterThan;W.greaterThanOrEqual=function(e){return this.comp(e)>=0};W.gte=W.greaterThanOrEqual;W.ge=W.greaterThanOrEqual;W.compare=function(e){if(wt(e)||(e=jt(e)),this.eq(e))return 0;var t=this.isNegative(),n=e.isNegative();return t&&!n?-1:!t&&n?1:this.unsigned?e.high>>>0>this.high>>>0||e.high===this.high&&e.low>>>0>this.low>>>0?-1:1:this.sub(e).isNegative()?-1:1};W.comp=W.compare;W.negate=function(){return!this.unsigned&&this.eq(Ct)?Ct:this.not().add(Yo)};W.neg=W.negate;W.add=function(e){wt(e)||(e=jt(e));var t=this.high>>>16,n=this.high&65535,o=this.low>>>16,s=this.low&65535,i=e.high>>>16,u=e.high&65535,l=e.low>>>16,a=e.low&65535,c=0,p=0,m=0,d=0;return d+=s+a,m+=d>>>16,d&=65535,m+=o+l,p+=m>>>16,m&=65535,p+=n+u,c+=p>>>16,p&=65535,c+=t+i,c&=65535,Ee(m<<16|d,c<<16|p,this.unsigned)};W.subtract=function(e){return wt(e)||(e=jt(e)),this.add(e.neg())};W.sub=W.subtract;W.multiply=function(e){if(this.isZero())return Lt;if(wt(e)||(e=jt(e)),Ot){var t=Ot.mul(this.low,this.high,e.low,e.high);return Ee(t,Ot.get_high(),this.unsigned)}if(e.isZero())return Lt;if(this.eq(Ct))return e.isOdd()?Ct:Lt;if(e.eq(Ct))return this.isOdd()?Ct:Lt;if(this.isNegative())return e.isNegative()?this.neg().mul(e.neg()):this.neg().mul(e).neg();if(e.isNegative())return this.mul(e.neg()).neg();if(this.lt(Px)&&e.lt(Px))return Bt(this.toNumber()*e.toNumber(),this.unsigned);var n=this.high>>>16,o=this.high&65535,s=this.low>>>16,i=this.low&65535,u=e.high>>>16,l=e.high&65535,a=e.low>>>16,c=e.low&65535,p=0,m=0,d=0,f=0;return f+=i*c,d+=f>>>16,f&=65535,d+=s*c,m+=d>>>16,d&=65535,d+=i*a,m+=d>>>16,d&=65535,m+=o*c,p+=m>>>16,m&=65535,m+=s*a,p+=m>>>16,m&=65535,m+=i*l,p+=m>>>16,m&=65535,p+=n*c+o*a+s*l+i*u,p&=65535,Ee(d<<16|f,p<<16|m,this.unsigned)};W.mul=W.multiply;W.divide=function(e){if(wt(e)||(e=jt(e)),e.isZero())throw Error("division by zero");if(Ot){if(!this.unsigned&&this.high===-2147483648&&e.low===-1&&e.high===-1)return this;var t=(this.unsigned?Ot.div_u:Ot.div_s)(this.low,this.high,e.low,e.high);return Ee(t,Ot.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?Pn:Lt;var n,o,s;if(this.unsigned){if(e.unsigned||(e=e.toUnsigned()),e.gt(this))return Pn;if(e.gt(this.shru(1)))return Bx;s=Pn}else{if(this.eq(Ct)){if(e.eq(Yo)||e.eq(Pf))return Ct;if(e.eq(Ct))return Yo;var i=this.shr(1);return n=i.div(e).shl(1),n.eq(Lt)?e.isNegative()?Yo:Pf:(o=this.sub(e.mul(n)),s=n.add(o.div(e)),s)}else if(e.eq(Ct))return this.unsigned?Pn:Lt;if(this.isNegative())return e.isNegative()?this.neg().div(e.neg()):this.neg().div(e).neg();if(e.isNegative())return this.div(e.neg()).neg();s=Lt}for(o=this;o.gte(e);){n=Math.max(1,Math.floor(o.toNumber()/e.toNumber()));for(var u=Math.ceil(Math.log(n)/Math.LN2),l=u<=48?1:ol(2,u-48),a=Bt(n),c=a.mul(e);c.isNegative()||c.gt(o);)n-=l,a=Bt(n,this.unsigned),c=a.mul(e);a.isZero()&&(a=Yo),s=s.add(a),o=o.sub(c)}return s};W.div=W.divide;W.modulo=function(e){if(wt(e)||(e=jt(e)),Ot){var t=(this.unsigned?Ot.rem_u:Ot.rem_s)(this.low,this.high,e.low,e.high);return Ee(t,Ot.get_high(),this.unsigned)}return this.sub(this.div(e).mul(e))};W.mod=W.modulo;W.rem=W.modulo;W.not=function(){return Ee(~this.low,~this.high,this.unsigned)};W.and=function(e){return wt(e)||(e=jt(e)),Ee(this.low&e.low,this.high&e.high,this.unsigned)};W.or=function(e){return wt(e)||(e=jt(e)),Ee(this.low|e.low,this.high|e.high,this.unsigned)};W.xor=function(e){return wt(e)||(e=jt(e)),Ee(this.low^e.low,this.high^e.high,this.unsigned)};W.shiftLeft=function(e){return wt(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?Ee(this.low<<e,this.high<<e|this.low>>>32-e,this.unsigned):Ee(0,this.low<<e-32,this.unsigned)};W.shl=W.shiftLeft;W.shiftRight=function(e){return wt(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?Ee(this.low>>>e|this.high<<32-e,this.high>>e,this.unsigned):Ee(this.high>>e-32,this.high>=0?0:-1,this.unsigned)};W.shr=W.shiftRight;W.shiftRightUnsigned=function(e){if(wt(e)&&(e=e.toInt()),e&=63,e===0)return this;var t=this.high;if(e<32){var n=this.low;return Ee(n>>>e|t<<32-e,t>>>e,this.unsigned)}else return e===32?Ee(t,0,this.unsigned):Ee(t>>>e-32,0,this.unsigned)};W.shru=W.shiftRightUnsigned;W.shr_u=W.shiftRightUnsigned;W.toSigned=function(){return this.unsigned?Ee(this.low,this.high,!1):this};W.toUnsigned=function(){return this.unsigned?this:Ee(this.low,this.high,!0)};W.toBytes=function(e){return e?this.toBytesLE():this.toBytesBE()};W.toBytesLE=function(){var e=this.high,t=this.low;return[t&255,t>>>8&255,t>>>16&255,t>>>24,e&255,e>>>8&255,e>>>16&255,e>>>24]};W.toBytesBE=function(){var e=this.high,t=this.low;return[e>>>24,e>>>16&255,e>>>8&255,e&255,t>>>24,t>>>16&255,t>>>8&255,t&255]};Te.fromBytes=function(e,t,n){return n?Te.fromBytesLE(e,t):Te.fromBytesBE(e,t)};Te.fromBytesLE=function(e,t){return new Te(e[0]|e[1]<<8|e[2]<<16|e[3]<<24,e[4]|e[5]<<8|e[6]<<16|e[7]<<24,t)};Te.fromBytesBE=function(e,t){return new Te(e[4]<<24|e[5]<<16|e[6]<<8|e[7],e[0]<<24|e[1]<<16|e[2]<<8|e[3],t)}});var bb=Ht(()=>{});var yb=Ht(()=>{});var Kg=Ht(()=>{});var qg=Ht(()=>{});var nE=Ht(()=>{});var oE=Ht(()=>{});var sE=Ht(()=>{});var aE=Ht((Pp,Xg)=>{var jg=(()=>{var r=typeof document<"u"&&document.currentScript?document.currentScript.src:void 0;return typeof __filename<"u"&&(r=r||__filename),(function(e){e=e||{};function t(){return ye.buffer!=Qe&&Ze(ye.buffer),hi}function n(){return ye.buffer!=Qe&&Ze(ye.buffer),gi}function o(){return ye.buffer!=Qe&&Ze(ye.buffer),xi}function s(){return ye.buffer!=Qe&&Ze(ye.buffer),bi}function i(){return ye.buffer!=Qe&&Ze(ye.buffer),yi}function u(){return ye.buffer!=Qe&&Ze(ye.buffer),Ci}function l(){return ye.buffer!=Qe&&Ze(ye.buffer),wi}var a=typeof e<"u"?e:{},c,p;a.ready=new Promise(function(v,T){c=v,p=T});var m;typeof process<"u"&&process.listeners&&(m={uncaughtException:process.listeners("uncaughtException"),unhandledRejection:process.listeners("unhandledRejection")});var d=Object.assign({},a),f=[],h="./this.program",g=(v,T)=>{throw T},x=typeof window=="object",y=typeof importScripts=="function",w=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",I=a.ENVIRONMENT_IS_PTHREAD||!1,S="";function k(v){return a.locateFile?a.locateFile(v,S):S+v}var R,A,D,P;function L(v){if(v instanceof ln)return;ne("exiting due to exception: "+v)}if(w){var V=Kg(),Z=qg();y?S=Z.dirname(S)+"/":S=__dirname+"/",R=(T,U)=>(T=mo(T)?new URL(T):Z.normalize(T),V.readFileSync(T,U?void 0:"utf8")),D=T=>{var U=R(T,!0);return U.buffer||(U=new Uint8Array(U)),U},A=(T,U,J)=>{T=mo(T)?new URL(T):Z.normalize(T),V.readFile(T,function(ie,ae){ie?J(ie):U(ae.buffer)})},process.argv.length>1&&(h=process.argv[1].replace(/\\/g,"/")),f=process.argv.slice(2),process.on("uncaughtException",function(T){if(!(T instanceof ln))throw T}),process.on("unhandledRejection",function(T){throw T}),g=(T,U)=>{if(an())throw process.exitCode=T,U;L(U),process.exit(T)},a.inspect=function(){return"[Emscripten Module object]"};let v;try{v=nE()}catch(T){throw console.error('The "worker_threads" module is not supported in this node.js build - perhaps a newer version is needed?'),T}global.Worker=v.Worker}else(x||y)&&(y?S=self.location.href:typeof document<"u"&&document.currentScript&&(S=document.currentScript.src),typeof r<"u"&&r&&(S=r),S.indexOf("blob:")!==0?S=S.substr(0,S.replace(/[?#].*/,"").lastIndexOf("/")+1):S="",w||(R=v=>{var T=new XMLHttpRequest;return T.open("GET",v,!1),T.send(null),T.responseText},y&&(D=v=>{var T=new XMLHttpRequest;return T.open("GET",v,!1),T.responseType="arraybuffer",T.send(null),new Uint8Array(T.response)}),A=(v,T,U)=>{var J=new XMLHttpRequest;J.open("GET",v,!0),J.responseType="arraybuffer",J.onload=()=>{if(J.status==200||J.status==0&&J.response){T(J.response);return}U()},J.onerror=U,J.send(null)}),P=v=>document.title=v);w&&typeof performance>"u"&&(global.performance=oE().performance);var oe=console.log.bind(console),ue=console.warn.bind(console);w&&(oe=v=>V.writeSync(1,v+`
`),ue=v=>V.writeSync(2,v+`
`));var he=a.print||oe,ne=a.printErr||ue;Object.assign(a,d),d=null,a.arguments&&(f=a.arguments),a.thisProgram&&(h=a.thisProgram),a.quit&&(g=a.quit);var ge=4,Fe=Atomics.load,Ve=Atomics.store,st=Atomics.compareExchange,Me;a.wasmBinary&&(Me=a.wasmBinary);var Be=a.noExitRuntime||!0;typeof WebAssembly!="object"&&un("no native wasm support detected");var ye,Pt,Et=!1,mr;function Ds(v,T){v||un(T)}var Ms=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0;function Lp(v,T,U){T>>>=0;for(var J=T+U,ie=T;v[ie]&&!(ie>=J);)++ie;if(ie-T>16&&v.buffer&&Ms)return Ms.decode(v.buffer instanceof SharedArrayBuffer?v.slice(T,ie):v.subarray(T,ie));for(var ae="";T<ie;){var H=v[T++];if(!(H&128)){ae+=String.fromCharCode(H);continue}var X=v[T++]&63;if((H&224)==192){ae+=String.fromCharCode((H&31)<<6|X);continue}var De=v[T++]&63;if((H&240)==224?H=(H&15)<<12|X<<6|De:H=(H&7)<<18|X<<12|De<<6|v[T++]&63,H<65536)ae+=String.fromCharCode(H);else{var Rt=H-65536;ae+=String.fromCharCode(55296|Rt>>10,56320|Rt&1023)}}return ae}function mi(v,T){return v>>>=0,v?Lp(n(),v,T):""}function di(v,T,U,J){if(U>>>=0,!(J>0))return 0;for(var ie=U,ae=U+J-1,H=0;H<v.length;++H){var X=v.charCodeAt(H);if(X>=55296&&X<=57343){var De=v.charCodeAt(++H);X=65536+((X&1023)<<10)|De&1023}if(X<=127){if(U>=ae)break;T[U++>>>0]=X}else if(X<=2047){if(U+1>=ae)break;T[U++>>>0]=192|X>>6,T[U++>>>0]=128|X&63}else if(X<=65535){if(U+2>=ae)break;T[U++>>>0]=224|X>>12,T[U++>>>0]=128|X>>6&63,T[U++>>>0]=128|X&63}else{if(U+3>=ae)break;T[U++>>>0]=240|X>>18,T[U++>>>0]=128|X>>12&63,T[U++>>>0]=128|X>>6&63,T[U++>>>0]=128|X&63}}return T[U>>>0]=0,U-ie}function fi(v,T,U){return di(v,n(),T,U)}var Qe,hi,gi,xi,Up,bi,yi,Ci,wi;I&&(Qe=a.buffer);function Ze(v){Qe=v,a.HEAP8=hi=new Int8Array(v),a.HEAP16=xi=new Int16Array(v),a.HEAP32=bi=new Int32Array(v),a.HEAPU8=gi=new Uint8Array(v),a.HEAPU16=Up=new Uint16Array(v),a.HEAPU32=yi=new Uint32Array(v),a.HEAPF32=Ci=new Float32Array(v),a.HEAPF64=wi=new Float64Array(v)}var lo=a.INITIAL_MEMORY||16777216;if(I)ye=a.wasmMemory,Qe=a.buffer;else if(a.wasmMemory)ye=a.wasmMemory;else if(ye=new WebAssembly.Memory({initial:lo/65536,maximum:65536,shared:!0}),!(ye.buffer instanceof SharedArrayBuffer))throw ne("requested a shared WebAssembly.Memory but the returned buffer is not a SharedArrayBuffer, indicating that while the browser has SharedArrayBuffer it does not have WebAssembly threads support - you may need to set a flag"),w&&ne("(on node you may need: --experimental-wasm-threads --experimental-wasm-bulk-memory and/or recent version)"),Error("bad memory");ye&&(Qe=ye.buffer),lo=Qe.byteLength,Ze(Qe);var $r,Ii=[],vi=[],Fr=[],Wp=!1;function an(){return Be}function co(){if(a.preRun)for(typeof a.preRun=="function"&&(a.preRun=[a.preRun]);a.preRun.length;)Vp(a.preRun.shift());Os(Ii)}function Je(){Wp=!0,!I&&Os(vi)}function Si(){if(!I){if(a.postRun)for(typeof a.postRun=="function"&&(a.postRun=[a.postRun]);a.postRun.length;)nx(a.postRun.shift());Os(Fr)}}function Vp(v){Ii.unshift(v)}function Gp(v){vi.unshift(v)}function nx(v){Fr.unshift(v)}var Dr=0,po=null,dr=null;function zp(v){Dr++,a.monitorRunDependencies&&a.monitorRunDependencies(Dr)}function _i(v){if(Dr--,a.monitorRunDependencies&&a.monitorRunDependencies(Dr),Dr==0&&(po!==null&&(clearInterval(po),po=null),dr)){var T=dr;dr=null,T()}}function un(v){a.onAbort&&a.onAbort(v),v="Aborted("+v+")",ne(v),Et=!0,mr=1,v+=". Build with -sASSERTIONS for more info.";var T=new WebAssembly.RuntimeError(v);throw p(T),T}var Hp="data:application/octet-stream;base64,";function ki(v){return v.startsWith(Hp)}function mo(v){return v.startsWith("file://")}var et;et="tfjs-backend-wasm-threaded-simd.wasm",ki(et)||(et=k(et));function Ti(v){try{if(v==et&&Me)return new Uint8Array(Me);if(D)return D(v);throw"both async and sync fetching of the wasm failed"}catch(T){un(T)}}function Kp(){if(!Me&&(x||y)){if(typeof fetch=="function"&&!mo(et))return fetch(et,{credentials:"same-origin"}).then(function(v){if(!v.ok)throw"failed to load wasm binary file at '"+et+"'";return v.arrayBuffer()}).catch(function(){return Ti(et)});if(A)return new Promise(function(v,T){A(et,function(U){v(new Uint8Array(U))},T)})}return Promise.resolve().then(function(){return Ti(et)})}function qp(){var v={env:Ui,wasi_snapshot_preview1:Ui};function T(H,X){var De=H.exports;if(a.asm=De,rm(a.asm._emscripten_tls_init),$r=a.asm.__indirect_function_table,Gp(a.asm.__wasm_call_ctors),Pt=X,!I){var Rt=se.unusedWorkers.length;se.unusedWorkers.forEach(function(hr){se.loadWasmModuleToWorker(hr,function(){--Rt||_i("wasm-instantiate")})})}}I||zp("wasm-instantiate");function U(H){T(H.instance,H.module)}function J(H){return Kp().then(function(X){return WebAssembly.instantiate(X,v)}).then(function(X){return X}).then(H,function(X){ne("failed to asynchronously prepare wasm: "+X),un(X)})}function ie(){return!Me&&typeof WebAssembly.instantiateStreaming=="function"&&!ki(et)&&!mo(et)&&!w&&typeof fetch=="function"?fetch(et,{credentials:"same-origin"}).then(function(H){var X=WebAssembly.instantiateStreaming(H,v);return X.then(U,function(De){return ne("wasm streaming compile failed: "+De),ne("falling back to ArrayBuffer instantiation"),J(U)})}):J(U)}if(a.instantiateWasm)try{var ae=a.instantiateWasm(v,T);return ae}catch(H){ne("Module.instantiateWasm callback failed with error: "+H),p(H)}return ie().catch(p),{}}var ox,sx,Ei={};function ln(v){this.name="ExitStatus",this.message="Program terminated with exit("+v+")",this.status=v}function jp(v){var T=se.pthreads[v];delete se.pthreads[v],T.terminate(),yf(v),se.runningWorkers.splice(se.runningWorkers.indexOf(T),1),T.pthread_ptr=0}function Xp(v){var T=se.pthreads[v];T.postMessage({cmd:"cancel"})}function Ps(v){var T=se.pthreads[v];Ds(T),se.returnWorkerToPool(T)}function Yp(v){var T=se.getNewWorker();if(!T)return 6;se.runningWorkers.push(T),se.pthreads[v.pthread_ptr]=T,T.pthread_ptr=v.pthread_ptr;var U={cmd:"run",start_routine:v.startRoutine,arg:v.arg,pthread_ptr:v.pthread_ptr};return T.runPthread=()=>{w&&T.ref(),T.postMessage(U,v.transferList),delete T.runPthread},T.loaded&&T.runPthread(),0}var Ni={varargs:void 0,get:function(){Ni.varargs+=4;var v=s()[Ni.varargs-4>>>2];return v},getStr:function(v){var T=mi(v);return T}};function Ri(v){if(I)return Mr(1,1,v);mr=v,an()||(se.terminateAllThreads(),a.onExit&&a.onExit(v),Et=!0),g(v,new ln(v))}function Qp(v,T){if(mr=v,!T&&I)throw $i(v),"unwind";Ri(v)}var Ai=Qp;function Zp(v){if(v instanceof ln||v=="unwind")return mr;g(1,v)}var se={unusedWorkers:[],runningWorkers:[],tlsInitFunctions:[],pthreads:{},init:function(){I?se.initWorker():se.initMainThread()},initMainThread:function(){for(var v=8;v--;)se.allocateUnusedWorker()},initWorker:function(){Be=!1},setExitStatus:function(v){mr=v},terminateAllThreads:function(){for(var v of Object.values(se.pthreads))se.returnWorkerToPool(v);for(var v of se.unusedWorkers)v.terminate();se.unusedWorkers=[]},returnWorkerToPool:function(v){var T=v.pthread_ptr;delete se.pthreads[T],se.unusedWorkers.push(v),se.runningWorkers.splice(se.runningWorkers.indexOf(v),1),v.pthread_ptr=0,w&&v.unref(),yf(T)},receiveObjectTransfer:function(v){},threadInitTLS:function(){se.tlsInitFunctions.forEach(v=>v())},loadWasmModuleToWorker:function(v,T){v.onmessage=ae=>{var H=ae.data,X=H.cmd;if(v.pthread_ptr&&(se.currentProxiedOperationCallerThread=v.pthread_ptr),H.targetThread&&H.targetThread!=Ki()){var De=se.pthreads[H.targetThread];De?De.postMessage(H,H.transferList):ne('Internal error! Worker sent a message "'+X+'" to target pthread '+H.targetThread+", but that thread no longer exists!"),se.currentProxiedOperationCallerThread=void 0;return}X==="processProxyingQueue"?Bs(H.queue):X==="spawnThread"?Yp(H):X==="cleanupThread"?Ps(H.thread):X==="killThread"?jp(H.thread):X==="cancelThread"?Xp(H.thread):X==="loaded"?(v.loaded=!0,w&&v.unref(),T&&T(v),v.runPthread&&v.runPthread()):X==="print"?he("Thread "+H.threadId+": "+H.text):X==="printErr"?ne("Thread "+H.threadId+": "+H.text):X==="alert"?alert("Thread "+H.threadId+": "+H.text):H.target==="setimmediate"?v.postMessage(H):X==="callHandler"?a[H.handler](...H.args):X&&ne("worker sent an unknown command "+X),se.currentProxiedOperationCallerThread=void 0},v.onerror=ae=>{var H="worker sent an error!";throw ne(H+" "+ae.filename+":"+ae.lineno+": "+ae.message),ae},w&&(v.on("message",function(ae){v.onmessage({data:ae})}),v.on("error",function(ae){v.onerror(ae)}),v.on("detachedExit",function(){}));var U=[],J=["onExit","onAbort","print","printErr"];for(var ie of J)a.hasOwnProperty(ie)&&U.push(ie);v.postMessage({cmd:"load",handlers:U,urlOrBlob:a.mainScriptUrlOrBlob||r,wasmMemory:ye,wasmModule:Pt})},allocateUnusedWorker:function(){var v,T=k("tfjs-backend-wasm-threaded-simd.worker.js");v=new Worker(T),se.unusedWorkers.push(v)},getNewWorker:function(){return se.unusedWorkers.length==0&&(se.allocateUnusedWorker(),se.loadWasmModuleToWorker(se.unusedWorkers[0])),se.unusedWorkers.pop()}};a.PThread=se;function Os(v){for(;v.length>0;)v.shift()(a)}function Jp(){var v=Ki(),T=s()[v+52>>>2],U=s()[v+56>>>2],J=T-U;px(T,J),qi(T)}a.establishStackSpace=Jp;function $i(v){if(I)return Mr(2,0,v);try{Ai(v)}catch(T){Zp(T)}}var fo=[];function em(v){var T=fo[v];return T||(v>=fo.length&&(fo.length=v+1),fo[v]=T=$r.get(v)),T}function tm(v,T){var U=em(v)(T);an()?se.setExitStatus(U):cx(U)}a.invokeEntryPoint=tm;function rm(v){se.tlsInitFunctions.push(v)}function nm(v){ix(v,!y,1,!x),se.threadInitTLS()}function om(v){I?postMessage({cmd:"cleanupThread",thread:v}):Ps(v)}function Fi(v,T,U,J){return I?Mr(3,1,v,T,U,J):Di(v,T,U,J)}function Di(v,T,U,J){if(typeof SharedArrayBuffer>"u")return ne("Current environment does not support SharedArrayBuffer, pthreads are not available!"),6;var ie=[],ae=0;if(I&&(ie.length===0||ae))return Fi(v,T,U,J);if(ae)return ae;var H={startRoutine:U,pthread_ptr:v,arg:J,transferList:ie};return I?(H.cmd="spawnThread",postMessage(H,ie),0):Yp(H)}function sm(){return 65536}var am=!0;function im(){return am}function Bs(v){Atomics.store(s(),v>>2,1),Ki()&&lx(v),Atomics.compareExchange(s(),v>>2,1,0)}a.executeNotifiedProxyingQueue=Bs;function um(v,T,U,J){if(v==T)setTimeout(()=>Bs(J));else if(I)postMessage({targetThread:v,cmd:"processProxyingQueue",queue:J});else{var ie=se.pthreads[v];if(!ie)return;ie.postMessage({cmd:"processProxyingQueue",queue:J})}return 1}function lm(v,T,U){return-1}function cm(){un("")}function cn(v){cn.shown||(cn.shown={}),cn.shown[v]||(cn.shown[v]=1,w&&(v="warning: "+v),ne(v))}function pm(){w||y||cn("Blocking on the main thread is very dangerous, see https://emscripten.org/docs/porting/pthreads.html#blocking-on-the-main-browser-thread")}function mm(){return Date.now()}function Mi(){return 4294901760}function dm(){return Mi()}var Ls;w?Ls=()=>{var v=process.hrtime();return v[0]*1e3+v[1]/1e6}:Ls=()=>performance.timeOrigin+performance.now();function fm(v,T,U){n().copyWithin(v>>>0,T>>>0,T+U>>>0)}function hm(){return w?sE().cpus().length:navigator.hardwareConcurrency}function gm(v){var T=Cf(),U=v();return qi(T),U}function Mr(v,T){var U=arguments.length-2,J=arguments;return gm(()=>{for(var ie=U,ae=ji(ie*8),H=ae>>3,X=0;X<U;X++){var De=J[2+X];l()[H+X>>>0]=De}return ux(v,ie,ae,T)})}var Us=[];function xm(v,T,U){Us.length=T;for(var J=U>>3,ie=0;ie<T;ie++)Us[ie]=l()[J+ie>>>0];var ae=v<0,H=ae?Ei[-v-1]:km[v];return H.apply(null,Us)}function bm(v){try{return ye.grow(v-Qe.byteLength+65535>>>16),Ze(ye.buffer),1}catch{}}function ym(v){var T=n().length;if(v=v>>>0,v<=T)return!1;var U=Mi();if(v>U)return!1;let J=(De,Rt)=>De+(Rt-De%Rt)%Rt;for(var ie=1;ie<=4;ie*=2){var ae=T*(1+.2/ie);ae=Math.min(ae,v+100663296);var H=Math.min(U,J(Math.max(v,ae),65536)),X=bm(H);if(X)return!0}return!1}function Cm(){throw"unwind"}function Pi(v){return I?Mr(4,1,v):52}function Oi(v,T,U,J,ie){return I?Mr(5,1,v,T,U,J,ie):70}var wm=[null,[],[]];function Im(v,T){var U=wm[v];T===0||T===10?((v===1?he:ne)(Lp(U,0)),U.length=0):U.push(T)}function Bi(v,T,U,J){if(I)return Mr(6,1,v,T,U,J);for(var ie=0,ae=0;ae<U;ae++){var H=i()[T>>>2],X=i()[T+4>>>2];T+=8;for(var De=0;De<X;De++)Im(v,n()[H+De>>>0]);ie+=X}return i()[J>>>2]=ie,0}function Li(v){var T=a["_"+v];return T}function vm(v,T){t().set(v,T>>>0)}function Sm(v,T,U,J,ie){var ae={string:bt=>{var bo=0;if(bt!=null&&bt!==0){var fx=(bt.length<<2)+1;bo=ji(fx),fi(bt,bo,fx)}return bo},array:bt=>{var bo=ji(bt.length);return vm(bt,bo),bo}};function H(bt){return T==="string"?mi(bt):T==="boolean"?!!bt:bt}var X=Li(v),De=[],Rt=0;if(J)for(var hr=0;hr<J.length;hr++){var dx=ae[U[hr]];dx?(Rt===0&&(Rt=Cf()),De[hr]=dx(J[hr])):De[hr]=J[hr]}var wf=X.apply(null,De);function jE(bt){return Rt!==0&&qi(Rt),H(bt)}return wf=jE(wf),wf}function _m(v,T,U,J){U=U||[];var ie=U.every(H=>H==="number"||H==="boolean"),ae=T!=="string";return ae&&ie&&!J?Li(v):function(){return Sm(v,T,U,arguments,J)}}se.init();var km=[null,Ri,$i,Fi,Pi,Oi,Bi],Ui={__emscripten_init_main_thread_js:nm,__emscripten_thread_cleanup:om,__pthread_create_js:Di,_emscripten_default_pthread_stack_size:sm,_emscripten_get_now_is_monotonic:im,_emscripten_notify_task_queue:um,_emscripten_set_offscreencanvas_size:lm,abort:cm,emscripten_check_blocking_allowed:pm,emscripten_date_now:mm,emscripten_get_heap_max:dm,emscripten_get_now:Ls,emscripten_memcpy_big:fm,emscripten_num_logical_cores:hm,emscripten_receive_on_main_thread_js:xm,emscripten_resize_heap:ym,emscripten_unwind_to_js_event_loop:Cm,exit:Ai,fd_close:Pi,fd_seek:Oi,fd_write:Bi,memory:ye||a.wasmMemory},ax=qp(),Tm=a.___wasm_call_ctors=function(){return(Tm=a.___wasm_call_ctors=a.asm.__wasm_call_ctors).apply(null,arguments)},Em=a._init=function(){return(Em=a._init=a.asm.init).apply(null,arguments)},Nm=a._init_with_threads_count=function(){return(Nm=a._init_with_threads_count=a.asm.init_with_threads_count).apply(null,arguments)},Rm=a._get_threads_count=function(){return(Rm=a._get_threads_count=a.asm.get_threads_count).apply(null,arguments)},Am=a._register_tensor=function(){return(Am=a._register_tensor=a.asm.register_tensor).apply(null,arguments)},$m=a._dispose_data=function(){return($m=a._dispose_data=a.asm.dispose_data).apply(null,arguments)},Fm=a._dispose=function(){return(Fm=a._dispose=a.asm.dispose).apply(null,arguments)},Dm=a._Abs=function(){return(Dm=a._Abs=a.asm.Abs).apply(null,arguments)},Mm=a._Acos=function(){return(Mm=a._Acos=a.asm.Acos).apply(null,arguments)},Pm=a._Acosh=function(){return(Pm=a._Acosh=a.asm.Acosh).apply(null,arguments)},Om=a._Add=function(){return(Om=a._Add=a.asm.Add).apply(null,arguments)},Bm=a._AddN=function(){return(Bm=a._AddN=a.asm.AddN).apply(null,arguments)},Lm=a._All=function(){return(Lm=a._All=a.asm.All).apply(null,arguments)},Um=a._Any=function(){return(Um=a._Any=a.asm.Any).apply(null,arguments)},Wm=a._ArgMax=function(){return(Wm=a._ArgMax=a.asm.ArgMax).apply(null,arguments)},Vm=a._ArgMin=function(){return(Vm=a._ArgMin=a.asm.ArgMin).apply(null,arguments)},Gm=a._Asin=function(){return(Gm=a._Asin=a.asm.Asin).apply(null,arguments)},zm=a._Asinh=function(){return(zm=a._Asinh=a.asm.Asinh).apply(null,arguments)},Hm=a._Atan=function(){return(Hm=a._Atan=a.asm.Atan).apply(null,arguments)},Km=a._Atan2=function(){return(Km=a._Atan2=a.asm.Atan2).apply(null,arguments)},qm=a._Atanh=function(){return(qm=a._Atanh=a.asm.Atanh).apply(null,arguments)},jm=a._AvgPool=function(){return(jm=a._AvgPool=a.asm.AvgPool).apply(null,arguments)},Xm=a._AvgPool3D=function(){return(Xm=a._AvgPool3D=a.asm.AvgPool3D).apply(null,arguments)},Ym=a._AvgPool3DGrad=function(){return(Ym=a._AvgPool3DGrad=a.asm.AvgPool3DGrad).apply(null,arguments)},Qm=a._AvgPoolGrad=function(){return(Qm=a._AvgPoolGrad=a.asm.AvgPoolGrad).apply(null,arguments)},Zm=a._BatchMatMul=function(){return(Zm=a._BatchMatMul=a.asm.BatchMatMul).apply(null,arguments)},Jm=a._Bincount=function(){return(Jm=a._Bincount=a.asm.Bincount).apply(null,arguments)},ed=a._BitwiseAnd=function(){return(ed=a._BitwiseAnd=a.asm.BitwiseAnd).apply(null,arguments)},td=a._Ceil=function(){return(td=a._Ceil=a.asm.Ceil).apply(null,arguments)},rd=a._ClipByValue=function(){return(rd=a._ClipByValue=a.asm.ClipByValue).apply(null,arguments)},nd=a._Conv2D=function(){return(nd=a._Conv2D=a.asm.Conv2D).apply(null,arguments)},od=a._Conv2DBackpropInput=function(){return(od=a._Conv2DBackpropInput=a.asm.Conv2DBackpropInput).apply(null,arguments)},sd=a._Conv3D=function(){return(sd=a._Conv3D=a.asm.Conv3D).apply(null,arguments)},ad=a._Conv3DBackpropFilterV2=function(){return(ad=a._Conv3DBackpropFilterV2=a.asm.Conv3DBackpropFilterV2).apply(null,arguments)},id=a._Conv3DBackpropInputV2=function(){return(id=a._Conv3DBackpropInputV2=a.asm.Conv3DBackpropInputV2).apply(null,arguments)},ud=a._Cos=function(){return(ud=a._Cos=a.asm.Cos).apply(null,arguments)},ld=a._Cosh=function(){return(ld=a._Cosh=a.asm.Cosh).apply(null,arguments)},cd=a._CropAndResize=function(){return(cd=a._CropAndResize=a.asm.CropAndResize).apply(null,arguments)},pd=a._Cumprod=function(){return(pd=a._Cumprod=a.asm.Cumprod).apply(null,arguments)},md=a._Cumsum=function(){return(md=a._Cumsum=a.asm.Cumsum).apply(null,arguments)},dd=a._DenseBincount=function(){return(dd=a._DenseBincount=a.asm.DenseBincount).apply(null,arguments)},fd=a._DepthToSpace=function(){return(fd=a._DepthToSpace=a.asm.DepthToSpace).apply(null,arguments)},hd=a._DepthwiseConv2dNative=function(){return(hd=a._DepthwiseConv2dNative=a.asm.DepthwiseConv2dNative).apply(null,arguments)},gd=a._Diag=function(){return(gd=a._Diag=a.asm.Diag).apply(null,arguments)},xd=a._Dilation2D=function(){return(xd=a._Dilation2D=a.asm.Dilation2D).apply(null,arguments)},bd=a._Dilation2DBackpropFilter=function(){return(bd=a._Dilation2DBackpropFilter=a.asm.Dilation2DBackpropFilter).apply(null,arguments)},yd=a._Dilation2DBackpropInput=function(){return(yd=a._Dilation2DBackpropInput=a.asm.Dilation2DBackpropInput).apply(null,arguments)},Cd=a._Elu=function(){return(Cd=a._Elu=a.asm.Elu).apply(null,arguments)},wd=a._EluGrad=function(){return(wd=a._EluGrad=a.asm.EluGrad).apply(null,arguments)},Id=a._Equal=function(){return(Id=a._Equal=a.asm.Equal).apply(null,arguments)},vd=a._Erf=function(){return(vd=a._Erf=a.asm.Erf).apply(null,arguments)},Sd=a._Exp=function(){return(Sd=a._Exp=a.asm.Exp).apply(null,arguments)},_d=a._Expm1=function(){return(_d=a._Expm1=a.asm.Expm1).apply(null,arguments)},kd=a._FlipLeftRight=function(){return(kd=a._FlipLeftRight=a.asm.FlipLeftRight).apply(null,arguments)},Td=a._Floor=function(){return(Td=a._Floor=a.asm.Floor).apply(null,arguments)},Ed=a._FloorDiv=function(){return(Ed=a._FloorDiv=a.asm.FloorDiv).apply(null,arguments)},Nd=a._FusedBatchNorm=function(){return(Nd=a._FusedBatchNorm=a.asm.FusedBatchNorm).apply(null,arguments)},Rd=a._FusedConv2D=function(){return(Rd=a._FusedConv2D=a.asm.FusedConv2D).apply(null,arguments)},Ad=a._FusedDepthwiseConv2D=function(){return(Ad=a._FusedDepthwiseConv2D=a.asm.FusedDepthwiseConv2D).apply(null,arguments)},$d=a._Gather=function(){return($d=a._Gather=a.asm.Gather).apply(null,arguments)},Fd=a._GatherNd=function(){return(Fd=a._GatherNd=a.asm.GatherNd).apply(null,arguments)},Dd=a._Greater=function(){return(Dd=a._Greater=a.asm.Greater).apply(null,arguments)},Md=a._GreaterEqual=function(){return(Md=a._GreaterEqual=a.asm.GreaterEqual).apply(null,arguments)},Pd=a._IsFinite=function(){return(Pd=a._IsFinite=a.asm.IsFinite).apply(null,arguments)},Od=a._IsInf=function(){return(Od=a._IsInf=a.asm.IsInf).apply(null,arguments)},Bd=a._IsNan=function(){return(Bd=a._IsNan=a.asm.IsNan).apply(null,arguments)},Ld=a._LRN=function(){return(Ld=a._LRN=a.asm.LRN).apply(null,arguments)},Ud=a._LRNGrad=function(){return(Ud=a._LRNGrad=a.asm.LRNGrad).apply(null,arguments)},Wd=a._LeakyRelu=function(){return(Wd=a._LeakyRelu=a.asm.LeakyRelu).apply(null,arguments)},Vd=a._Less=function(){return(Vd=a._Less=a.asm.Less).apply(null,arguments)},Gd=a._LessEqual=function(){return(Gd=a._LessEqual=a.asm.LessEqual).apply(null,arguments)},zd=a._LinSpace=function(){return(zd=a._LinSpace=a.asm.LinSpace).apply(null,arguments)},Hd=a._Log=function(){return(Hd=a._Log=a.asm.Log).apply(null,arguments)},Kd=a._Log1p=function(){return(Kd=a._Log1p=a.asm.Log1p).apply(null,arguments)},qd=a._LogicalAnd=function(){return(qd=a._LogicalAnd=a.asm.LogicalAnd).apply(null,arguments)},jd=a._LogicalNot=function(){return(jd=a._LogicalNot=a.asm.LogicalNot).apply(null,arguments)},Xd=a._LogicalOr=function(){return(Xd=a._LogicalOr=a.asm.LogicalOr).apply(null,arguments)},Yd=a._LogicalXor=function(){return(Yd=a._LogicalXor=a.asm.LogicalXor).apply(null,arguments)},Qd=a._Max=function(){return(Qd=a._Max=a.asm.Max).apply(null,arguments)},Zd=a._MaxPool=function(){return(Zd=a._MaxPool=a.asm.MaxPool).apply(null,arguments)},Jd=a._MaxPool3D=function(){return(Jd=a._MaxPool3D=a.asm.MaxPool3D).apply(null,arguments)},ef=a._MaxPool3DGrad=function(){return(ef=a._MaxPool3DGrad=a.asm.MaxPool3DGrad).apply(null,arguments)},tf=a._MaxPoolGrad=function(){return(tf=a._MaxPoolGrad=a.asm.MaxPoolGrad).apply(null,arguments)},rf=a._MaxPoolWithArgmax=function(){return(rf=a._MaxPoolWithArgmax=a.asm.MaxPoolWithArgmax).apply(null,arguments)},nf=a._Maximum=function(){return(nf=a._Maximum=a.asm.Maximum).apply(null,arguments)},of=a._Mean=function(){return(of=a._Mean=a.asm.Mean).apply(null,arguments)},sf=a._Min=function(){return(sf=a._Min=a.asm.Min).apply(null,arguments)},af=a._Minimum=function(){return(af=a._Minimum=a.asm.Minimum).apply(null,arguments)},uf=a._MirrorPad=function(){return(uf=a._MirrorPad=a.asm.MirrorPad).apply(null,arguments)},lf=a._Mod=function(){return(lf=a._Mod=a.asm.Mod).apply(null,arguments)},cf=a._Multinomial=function(){return(cf=a._Multinomial=a.asm.Multinomial).apply(null,arguments)},pf=a._Multiply=function(){return(pf=a._Multiply=a.asm.Multiply).apply(null,arguments)},mf=a._Neg=function(){return(mf=a._Neg=a.asm.Neg).apply(null,arguments)},df=a._NonMaxSuppressionV3=function(){return(df=a._NonMaxSuppressionV3=a.asm.NonMaxSuppressionV3).apply(null,arguments)},ff=a._NonMaxSuppressionV4=function(){return(ff=a._NonMaxSuppressionV4=a.asm.NonMaxSuppressionV4).apply(null,arguments)},Wi=a._NonMaxSuppressionV5=function(){return(Wi=a._NonMaxSuppressionV5=a.asm.NonMaxSuppressionV5).apply(null,arguments)},Vi=a._NotEqual=function(){return(Vi=a._NotEqual=a.asm.NotEqual).apply(null,arguments)},Ws=a._OneHot=function(){return(Ws=a._OneHot=a.asm.OneHot).apply(null,arguments)},hf=a._PadV2=function(){return(hf=a._PadV2=a.asm.PadV2).apply(null,arguments)},gf=a._Pow=function(){return(gf=a._Pow=a.asm.Pow).apply(null,arguments)},ho=a._Prelu=function(){return(ho=a._Prelu=a.asm.Prelu).apply(null,arguments)},Gi=a._Prod=function(){return(Gi=a._Prod=a.asm.Prod).apply(null,arguments)},go=a._RealDiv=function(){return(go=a._RealDiv=a.asm.RealDiv).apply(null,arguments)},xo=a._Reciprocal=function(){return(xo=a._Reciprocal=a.asm.Reciprocal).apply(null,arguments)},xf=a._Relu=function(){return(xf=a._Relu=a.asm.Relu).apply(null,arguments)},$=a._Relu6=function(){return($=a._Relu6=a.asm.Relu6).apply(null,arguments)},B=a._ResizeBilinear=function(){return(B=a._ResizeBilinear=a.asm.ResizeBilinear).apply(null,arguments)},Y=a._ResizeBilinearGrad=function(){return(Y=a._ResizeBilinearGrad=a.asm.ResizeBilinearGrad).apply(null,arguments)},de=a._ResizeNearestNeighbor=function(){return(de=a._ResizeNearestNeighbor=a.asm.ResizeNearestNeighbor).apply(null,arguments)},Ne=a._ResizeNearestNeighborGrad=function(){return(Ne=a._ResizeNearestNeighborGrad=a.asm.ResizeNearestNeighborGrad).apply(null,arguments)},Re=a._Reverse=function(){return(Re=a._Reverse=a.asm.Reverse).apply(null,arguments)},pe=a._RotateWithOffset=function(){return(pe=a._RotateWithOffset=a.asm.RotateWithOffset).apply(null,arguments)},ce=a._Round=function(){return(ce=a._Round=a.asm.Round).apply(null,arguments)},We=a._Rsqrt=function(){return(We=a._Rsqrt=a.asm.Rsqrt).apply(null,arguments)},Nt=a._ScatterNd=function(){return(Nt=a._ScatterNd=a.asm.ScatterNd).apply(null,arguments)},fr=a._SearchSorted=function(){return(fr=a._SearchSorted=a.asm.SearchSorted).apply(null,arguments)},zi=a._SelectV2=function(){return(zi=a._SelectV2=a.asm.SelectV2).apply(null,arguments)},Vs=a._Selu=function(){return(Vs=a._Selu=a.asm.Selu).apply(null,arguments)},bf=a._Sigmoid=function(){return(bf=a._Sigmoid=a.asm.Sigmoid).apply(null,arguments)},at=a._Sign=function(){return(at=a._Sign=a.asm.Sign).apply(null,arguments)},Pr=a._Sin=function(){return(Pr=a._Sin=a.asm.Sin).apply(null,arguments)},Hi=a._Sinh=function(){return(Hi=a._Sinh=a.asm.Sinh).apply(null,arguments)},gE=a._Softmax=function(){return(gE=a._Softmax=a.asm.Softmax).apply(null,arguments)},xE=a._Softplus=function(){return(xE=a._Softplus=a.asm.Softplus).apply(null,arguments)},bE=a._SparseFillEmptyRows=function(){return(bE=a._SparseFillEmptyRows=a.asm.SparseFillEmptyRows).apply(null,arguments)},yE=a._SparseReshape=function(){return(yE=a._SparseReshape=a.asm.SparseReshape).apply(null,arguments)},CE=a._SparseSegmentReduction=function(){return(CE=a._SparseSegmentReduction=a.asm.SparseSegmentReduction).apply(null,arguments)},wE=a._SparseToDense=function(){return(wE=a._SparseToDense=a.asm.SparseToDense).apply(null,arguments)},IE=a._Sqrt=function(){return(IE=a._Sqrt=a.asm.Sqrt).apply(null,arguments)},vE=a._Square=function(){return(vE=a._Square=a.asm.Square).apply(null,arguments)},SE=a._SquaredDifference=function(){return(SE=a._SquaredDifference=a.asm.SquaredDifference).apply(null,arguments)},_E=a._Step=function(){return(_E=a._Step=a.asm.Step).apply(null,arguments)},kE=a._StridedSlice=function(){return(kE=a._StridedSlice=a.asm.StridedSlice).apply(null,arguments)},TE=a._Sub=function(){return(TE=a._Sub=a.asm.Sub).apply(null,arguments)},EE=a._Sum=function(){return(EE=a._Sum=a.asm.Sum).apply(null,arguments)},NE=a._Tan=function(){return(NE=a._Tan=a.asm.Tan).apply(null,arguments)},RE=a._Tanh=function(){return(RE=a._Tanh=a.asm.Tanh).apply(null,arguments)},AE=a._TensorScatterUpdate=function(){return(AE=a._TensorScatterUpdate=a.asm.TensorScatterUpdate).apply(null,arguments)},$E=a._Tile=function(){return($E=a._Tile=a.asm.Tile).apply(null,arguments)},FE=a._TopK=function(){return(FE=a._TopK=a.asm.TopK).apply(null,arguments)},DE=a._Transform=function(){return(DE=a._Transform=a.asm.Transform).apply(null,arguments)},ME=a._Transpose=function(){return(ME=a._Transpose=a.asm.Transpose).apply(null,arguments)},PE=a.__FusedMatMul=function(){return(PE=a.__FusedMatMul=a.asm._FusedMatMul).apply(null,arguments)},OE=a._malloc=function(){return(OE=a._malloc=a.asm.malloc).apply(null,arguments)},BE=a._free=function(){return(BE=a._free=a.asm.free).apply(null,arguments)},LE=a.__emscripten_tls_init=function(){return(LE=a.__emscripten_tls_init=a.asm._emscripten_tls_init).apply(null,arguments)},Ki=a._pthread_self=function(){return(Ki=a._pthread_self=a.asm.pthread_self).apply(null,arguments)},UE=a.___errno_location=function(){return(UE=a.___errno_location=a.asm.__errno_location).apply(null,arguments)},ix=a.__emscripten_thread_init=function(){return(ix=a.__emscripten_thread_init=a.asm._emscripten_thread_init).apply(null,arguments)},WE=a.__emscripten_thread_crashed=function(){return(WE=a.__emscripten_thread_crashed=a.asm._emscripten_thread_crashed).apply(null,arguments)},VE=a._emscripten_main_thread_process_queued_calls=function(){return(VE=a._emscripten_main_thread_process_queued_calls=a.asm.emscripten_main_thread_process_queued_calls).apply(null,arguments)},GE=a._emscripten_main_browser_thread_id=function(){return(GE=a._emscripten_main_browser_thread_id=a.asm.emscripten_main_browser_thread_id).apply(null,arguments)},ux=a._emscripten_run_in_main_runtime_thread_js=function(){return(ux=a._emscripten_run_in_main_runtime_thread_js=a.asm.emscripten_run_in_main_runtime_thread_js).apply(null,arguments)},zE=a._emscripten_dispatch_to_thread_=function(){return(zE=a._emscripten_dispatch_to_thread_=a.asm.emscripten_dispatch_to_thread_).apply(null,arguments)},lx=a.__emscripten_proxy_execute_task_queue=function(){return(lx=a.__emscripten_proxy_execute_task_queue=a.asm._emscripten_proxy_execute_task_queue).apply(null,arguments)},yf=a.__emscripten_thread_free_data=function(){return(yf=a.__emscripten_thread_free_data=a.asm._emscripten_thread_free_data).apply(null,arguments)},cx=a.__emscripten_thread_exit=function(){return(cx=a.__emscripten_thread_exit=a.asm._emscripten_thread_exit).apply(null,arguments)},px=a._emscripten_stack_set_limits=function(){return(px=a._emscripten_stack_set_limits=a.asm.emscripten_stack_set_limits).apply(null,arguments)},Cf=a.stackSave=function(){return(Cf=a.stackSave=a.asm.stackSave).apply(null,arguments)},qi=a.stackRestore=function(){return(qi=a.stackRestore=a.asm.stackRestore).apply(null,arguments)},ji=a.stackAlloc=function(){return(ji=a.stackAlloc=a.asm.stackAlloc).apply(null,arguments)},HE=a.dynCall_iijjiiii=function(){return(HE=a.dynCall_iijjiiii=a.asm.dynCall_iijjiiii).apply(null,arguments)},KE=a.dynCall_jiji=function(){return(KE=a.dynCall_jiji=a.asm.dynCall_jiji).apply(null,arguments)};a.keepRuntimeAlive=an,a.wasmMemory=ye,a.cwrap=_m,a.ExitStatus=ln,a.PThread=se;var Xi;dr=function v(){Xi||mx(),Xi||(dr=v)};function mx(v){if(v=v||f,Dr>0)return;if(I){c(a),Je(),startWorker(a);return}if(co(),Dr>0)return;function T(){Xi||(Xi=!0,a.calledRun=!0,!Et&&(Je(),c(a),a.onRuntimeInitialized&&a.onRuntimeInitialized(),Si()))}a.setStatus?(a.setStatus("Running..."),setTimeout(function(){setTimeout(function(){a.setStatus("")},1),T()},1)):T()}if(a.preInit)for(typeof a.preInit=="function"&&(a.preInit=[a.preInit]);a.preInit.length>0;)a.preInit.pop()();mx();var Yi;m&&(Yi={uncaughtException:process.listeners("uncaughtException").filter(function(v){return!m.uncaughtException.indexOf(v)>-1}),unhandledRejection:process.listeners("unhandledRejection").filter(function(v){return!m.unhandledRejection.indexOf(v)>-1})});var Qi;if(typeof WasmBackendModule<"u")Qi=WasmBackendModule;else if(typeof e<"u")Qi=e;else throw new Error("Could not find wasm module in post.js");if(Yi){var qE=Qi._dispose;Qi._dispose=function(){qE(),Yi.uncaughtException.forEach(function(v){process.removeListener("uncaughtException",v)}),Yi.unhandledRejection.forEach(function(v){process.removeListener("unhandledRejection",v)})}}return e.ready})})();typeof Pp=="object"&&typeof Xg=="object"?Xg.exports=jg:typeof define=="function"&&define.amd?define([],function(){return jg}):typeof Pp=="object"&&(Pp.WasmBackendModuleThreadedSimd=jg)});var uE=Ht((yNe,iE)=>{iE.exports.wasmWorkerContents=`"use strict";var Module={};var ENVIRONMENT_IS_NODE=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string";if(ENVIRONMENT_IS_NODE){var nodeWorkerThreads=require("worker_threads");var parentPort=nodeWorkerThreads.parentPort;parentPort.on("message",data=>onmessage({data:data}));var fs=require("fs");Object.assign(global,{self:global,require:require,Module:Module,location:{href:__filename},Worker:nodeWorkerThreads.Worker,importScripts:function(f){(0,eval)(fs.readFileSync(f,"utf8")+"//# sourceURL="+f)},postMessage:function(msg){parentPort.postMessage(msg)},performance:global.performance||{now:function(){return Date.now()}}})}var initializedJS=false;var pendingNotifiedProxyingQueues=[];function threadPrintErr(){var text=Array.prototype.slice.call(arguments).join(" ");if(ENVIRONMENT_IS_NODE){fs.writeSync(2,text+"
");return}console.error(text)}function threadAlert(){var text=Array.prototype.slice.call(arguments).join(" ");postMessage({cmd:"alert",text:text,threadId:Module["_pthread_self"]()})}var err=threadPrintErr;self.alert=threadAlert;Module["instantiateWasm"]=(info,receiveInstance)=>{var instance=new WebAssembly.Instance(Module["wasmModule"],info);receiveInstance(instance);Module["wasmModule"]=null;return instance.exports};self.onunhandledrejection=e=>{throw e.reason??e};self.startWorker=instance=>{Module=instance;postMessage({"cmd":"loaded"})};self.onmessage=e=>{try{if(e.data.cmd==="load"){Module["wasmModule"]=e.data.wasmModule;for(const handler of e.data.handlers){Module[handler]=function(){postMessage({cmd:"callHandler",handler:handler,args:[...arguments]})}}Module["wasmMemory"]=e.data.wasmMemory;Module["buffer"]=Module["wasmMemory"].buffer;Module["ENVIRONMENT_IS_PTHREAD"]=true;if(typeof e.data.urlOrBlob=="string"){importScripts(e.data.urlOrBlob)}else{var objectUrl=URL.createObjectURL(e.data.urlOrBlob);importScripts(objectUrl);URL.revokeObjectURL(objectUrl)}WasmBackendModuleThreadedSimd(Module)}else if(e.data.cmd==="run"){Module["__emscripten_thread_init"](e.data.pthread_ptr,0,0,1);Module["establishStackSpace"]();Module["PThread"].receiveObjectTransfer(e.data);Module["PThread"].threadInitTLS();if(!initializedJS){pendingNotifiedProxyingQueues.forEach(queue=>{Module["executeNotifiedProxyingQueue"](queue)});pendingNotifiedProxyingQueues=[];initializedJS=true}try{Module["invokeEntryPoint"](e.data.start_routine,e.data.arg)}catch(ex){if(ex!="unwind"){if(ex instanceof Module["ExitStatus"]){if(Module["keepRuntimeAlive"]()){}else{Module["__emscripten_thread_exit"](ex.status)}}else{throw ex}}}}else if(e.data.cmd==="cancel"){if(Module["_pthread_self"]()){Module["__emscripten_thread_exit"](-1)}}else if(e.data.target==="setimmediate"){}else if(e.data.cmd==="processProxyingQueue"){if(initializedJS){Module["executeNotifiedProxyingQueue"](e.data.queue)}else{pendingNotifiedProxyingQueues.push(e.data.queue)}}else if(e.data.cmd){err("worker.js received unknown command "+e.data.cmd);err(e.data)}}catch(ex){if(Module["__emscripten_thread_crashed"]){Module["__emscripten_thread_crashed"]()}throw ex}};`});var lE=Ht((Op,Qg)=>{var Yg=(()=>{var r=typeof document<"u"&&document.currentScript?document.currentScript.src:void 0;return typeof __filename<"u"&&(r=r||__filename),(function(e){e=e||{};var t=typeof e<"u"?e:{},n,o;t.ready=new Promise(function($,B){n=$,o=B});var s;typeof process<"u"&&process.listeners&&(s={uncaughtException:process.listeners("uncaughtException"),unhandledRejection:process.listeners("unhandledRejection")});var i=Object.assign({},t),u=[],l="./this.program",a=($,B)=>{throw B},c=typeof window=="object",p=typeof importScripts=="function",m=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",d="";function f($){return t.locateFile?t.locateFile($,d):d+$}var h,g,x,y;function w($){if($ instanceof po)return;R("exiting due to exception: "+$)}if(m){var I=Kg(),S=qg();p?d=S.dirname(d)+"/":d=__dirname+"/",h=($,B)=>($=co($)?new URL($):S.normalize($),I.readFileSync($,B?void 0:"utf8")),x=$=>{var B=h($,!0);return B.buffer||(B=new Uint8Array(B)),B},g=($,B,Y)=>{$=co($)?new URL($):S.normalize($),I.readFile($,function(de,Ne){de?Y(de):B(Ne.buffer)})},process.argv.length>1&&(l=process.argv[1].replace(/\\/g,"/")),u=process.argv.slice(2),process.on("uncaughtException",function($){if(!($ instanceof po))throw $}),process.on("unhandledRejection",function($){throw $}),a=($,B)=>{if(gi())throw process.exitCode=$,B;w(B),process.exit($)},t.inspect=function(){return"[Emscripten Module object]"}}else(c||p)&&(p?d=self.location.href:typeof document<"u"&&document.currentScript&&(d=document.currentScript.src),r&&(d=r),d.indexOf("blob:")!==0?d=d.substr(0,d.replace(/[?#].*/,"").lastIndexOf("/")+1):d="",h=$=>{var B=new XMLHttpRequest;return B.open("GET",$,!1),B.send(null),B.responseText},p&&(x=$=>{var B=new XMLHttpRequest;return B.open("GET",$,!1),B.responseType="arraybuffer",B.send(null),new Uint8Array(B.response)}),g=($,B,Y)=>{var de=new XMLHttpRequest;de.open("GET",$,!0),de.responseType="arraybuffer",de.onload=()=>{if(de.status==200||de.status==0&&de.response){B(de.response);return}Y()},de.onerror=Y,de.send(null)},y=$=>document.title=$);var k=t.print||console.log.bind(console),R=t.printErr||console.warn.bind(console);Object.assign(t,i),i=null,t.arguments&&(u=t.arguments),t.thisProgram&&(l=t.thisProgram),t.quit&&(a=t.quit);var A=4,D;t.wasmBinary&&(D=t.wasmBinary);var P=t.noExitRuntime||!0;typeof WebAssembly!="object"&&Fr("no native wasm support detected");var L,V=!1,Z;function oe($,B){$||Fr(B)}var ue=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0;function he($,B,Y){B>>>=0;for(var de=B+Y,Ne=B;$[Ne]&&!(Ne>=de);)++Ne;if(Ne-B>16&&$.buffer&&ue)return ue.decode($.subarray(B,Ne));for(var Re="";B<Ne;){var pe=$[B++];if(!(pe&128)){Re+=String.fromCharCode(pe);continue}var ce=$[B++]&63;if((pe&224)==192){Re+=String.fromCharCode((pe&31)<<6|ce);continue}var We=$[B++]&63;if((pe&240)==224?pe=(pe&15)<<12|ce<<6|We:pe=(pe&7)<<18|ce<<12|We<<6|$[B++]&63,pe<65536)Re+=String.fromCharCode(pe);else{var Nt=pe-65536;Re+=String.fromCharCode(55296|Nt>>10,56320|Nt&1023)}}return Re}function ne($,B){return $>>>=0,$?he(Me,$,B):""}function ge($,B,Y,de){if(Y>>>=0,!(de>0))return 0;for(var Ne=Y,Re=Y+de-1,pe=0;pe<$.length;++pe){var ce=$.charCodeAt(pe);if(ce>=55296&&ce<=57343){var We=$.charCodeAt(++pe);ce=65536+((ce&1023)<<10)|We&1023}if(ce<=127){if(Y>=Re)break;B[Y++>>>0]=ce}else if(ce<=2047){if(Y+1>=Re)break;B[Y++>>>0]=192|ce>>6,B[Y++>>>0]=128|ce&63}else if(ce<=65535){if(Y+2>=Re)break;B[Y++>>>0]=224|ce>>12,B[Y++>>>0]=128|ce>>6&63,B[Y++>>>0]=128|ce&63}else{if(Y+3>=Re)break;B[Y++>>>0]=240|ce>>18,B[Y++>>>0]=128|ce>>12&63,B[Y++>>>0]=128|ce>>6&63,B[Y++>>>0]=128|ce&63}}return B[Y>>>0]=0,Y-Ne}function Fe($,B,Y){return ge($,Me,B,Y)}var Ve,st,Me,Be,ye,Pt,Et,mr,Ds;function Ms($){Ve=$,t.HEAP8=st=new Int8Array($),t.HEAP16=Be=new Int16Array($),t.HEAP32=Pt=new Int32Array($),t.HEAPU8=Me=new Uint8Array($),t.HEAPU16=ye=new Uint16Array($),t.HEAPU32=Et=new Uint32Array($),t.HEAPF32=mr=new Float32Array($),t.HEAPF64=Ds=new Float64Array($)}var Lp=t.INITIAL_MEMORY||16777216,mi,di=[],fi=[],Qe=[],hi=!1;function gi(){return P}function xi(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)yi(t.preRun.shift());dr(di)}function Up(){hi=!0,dr(fi)}function bi(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)wi(t.postRun.shift());dr(Qe)}function yi($){di.unshift($)}function Ci($){fi.unshift($)}function wi($){Qe.unshift($)}var Ze=0,lo=null,$r=null;function Ii($){Ze++,t.monitorRunDependencies&&t.monitorRunDependencies(Ze)}function vi($){if(Ze--,t.monitorRunDependencies&&t.monitorRunDependencies(Ze),Ze==0&&(lo!==null&&(clearInterval(lo),lo=null),$r)){var B=$r;$r=null,B()}}function Fr($){t.onAbort&&t.onAbort($),$="Aborted("+$+")",R($),V=!0,Z=1,$+=". Build with -sASSERTIONS for more info.";var B=new WebAssembly.RuntimeError($);throw o(B),B}var Wp="data:application/octet-stream;base64,";function an($){return $.startsWith(Wp)}function co($){return $.startsWith("file://")}var Je;Je="tfjs-backend-wasm.wasm",an(Je)||(Je=f(Je));function Si($){try{if($==Je&&D)return new Uint8Array(D);if(x)return x($);throw"both async and sync fetching of the wasm failed"}catch(B){Fr(B)}}function Vp(){if(!D&&(c||p)){if(typeof fetch=="function"&&!co(Je))return fetch(Je,{credentials:"same-origin"}).then(function($){if(!$.ok)throw"failed to load wasm binary file at '"+Je+"'";return $.arrayBuffer()}).catch(function(){return Si(Je)});if(g)return new Promise(function($,B){g(Je,function(Y){$(new Uint8Array(Y))},B)})}return Promise.resolve().then(function(){return Si(Je)})}function Gp(){var $={env:Ps,wasi_snapshot_preview1:Ps};function B(pe,ce){var We=pe.exports;t.asm=We,L=t.asm.memory,Ms(L.buffer),mi=t.asm.__indirect_function_table,Ci(t.asm.__wasm_call_ctors),vi("wasm-instantiate")}Ii("wasm-instantiate");function Y(pe){B(pe.instance)}function de(pe){return Vp().then(function(ce){return WebAssembly.instantiate(ce,$)}).then(function(ce){return ce}).then(pe,function(ce){R("failed to asynchronously prepare wasm: "+ce),Fr(ce)})}function Ne(){return!D&&typeof WebAssembly.instantiateStreaming=="function"&&!an(Je)&&!co(Je)&&!m&&typeof fetch=="function"?fetch(Je,{credentials:"same-origin"}).then(function(pe){var ce=WebAssembly.instantiateStreaming(pe,$);return ce.then(Y,function(We){return R("wasm streaming compile failed: "+We),R("falling back to ArrayBuffer instantiation"),de(Y)})}):de(Y)}if(t.instantiateWasm)try{var Re=t.instantiateWasm($,B);return Re}catch(pe){R("Module.instantiateWasm callback failed with error: "+pe),o(pe)}return Ne().catch(o),{}}var nx,Dr;function po($){this.name="ExitStatus",this.message="Program terminated with exit("+$+")",this.status=$}function dr($){for(;$.length>0;)$.shift()(t)}function zp(){Fr("")}function _i(){return 4294901760}function un(){return _i()}function Hp($,B,Y){Me.copyWithin($>>>0,B>>>0,B+Y>>>0)}function ki($){try{return L.grow($-Ve.byteLength+65535>>>16),Ms(L.buffer),1}catch{}}function mo($){var B=Me.length;$=$>>>0;var Y=_i();if($>Y)return!1;let de=(We,Nt)=>We+(Nt-We%Nt)%Nt;for(var Ne=1;Ne<=4;Ne*=2){var Re=B*(1+.2/Ne);Re=Math.min(Re,$+100663296);var pe=Math.min(Y,de(Math.max($,Re),65536)),ce=ki(pe);if(ce)return!0}return!1}var et={varargs:void 0,get:function(){et.varargs+=4;var $=Pt[et.varargs-4>>>2];return $},getStr:function($){var B=ne($);return B}};function Ti($){return 52}function Kp($,B,Y,de,Ne){return 70}var qp=[null,[],[]];function ox($,B){var Y=qp[$];B===0||B===10?(($===1?k:R)(he(Y,0)),Y.length=0):Y.push(B)}function sx($,B,Y,de){for(var Ne=0,Re=0;Re<Y;Re++){var pe=Et[B>>>2],ce=Et[B+4>>>2];B+=8;for(var We=0;We<ce;We++)ox($,Me[pe+We>>>0]);Ne+=ce}return Et[de>>>2]=Ne,0}function Ei($){var B=t["_"+$];return B}function ln($,B){st.set($,B>>>0)}function jp($,B,Y,de,Ne){var Re={string:at=>{var Pr=0;if(at!=null&&at!==0){var Hi=(at.length<<2)+1;Pr=Ws(Hi),Fe(at,Pr,Hi)}return Pr},array:at=>{var Pr=Ws(at.length);return ln(at,Pr),Pr}};function pe(at){return B==="string"?ne(at):B==="boolean"?!!at:at}var ce=Ei($),We=[],Nt=0;if(de)for(var fr=0;fr<de.length;fr++){var zi=Re[Y[fr]];zi?(Nt===0&&(Nt=Wi()),We[fr]=zi(de[fr])):We[fr]=de[fr]}var Vs=ce.apply(null,We);function bf(at){return Nt!==0&&Vi(Nt),pe(at)}return Vs=bf(Vs),Vs}function Xp($,B,Y,de){Y=Y||[];var Ne=Y.every(pe=>pe==="number"||pe==="boolean"),Re=B!=="string";return Re&&Ne&&!de?Ei($):function(){return jp($,B,Y,arguments,de)}}var Ps={abort:zp,emscripten_get_heap_max:un,emscripten_memcpy_big:Hp,emscripten_resize_heap:mo,fd_close:Ti,fd_seek:Kp,fd_write:sx},Yp=Gp(),Ni=t.___wasm_call_ctors=function(){return(Ni=t.___wasm_call_ctors=t.asm.__wasm_call_ctors).apply(null,arguments)},Ri=t._init=function(){return(Ri=t._init=t.asm.init).apply(null,arguments)},Qp=t._init_with_threads_count=function(){return(Qp=t._init_with_threads_count=t.asm.init_with_threads_count).apply(null,arguments)},Ai=t._get_threads_count=function(){return(Ai=t._get_threads_count=t.asm.get_threads_count).apply(null,arguments)},Zp=t._register_tensor=function(){return(Zp=t._register_tensor=t.asm.register_tensor).apply(null,arguments)},se=t._dispose_data=function(){return(se=t._dispose_data=t.asm.dispose_data).apply(null,arguments)},Os=t._dispose=function(){return(Os=t._dispose=t.asm.dispose).apply(null,arguments)},Jp=t._Abs=function(){return(Jp=t._Abs=t.asm.Abs).apply(null,arguments)},$i=t._Acos=function(){return($i=t._Acos=t.asm.Acos).apply(null,arguments)},fo=t._Acosh=function(){return(fo=t._Acosh=t.asm.Acosh).apply(null,arguments)},em=t._Add=function(){return(em=t._Add=t.asm.Add).apply(null,arguments)},tm=t._AddN=function(){return(tm=t._AddN=t.asm.AddN).apply(null,arguments)},rm=t._All=function(){return(rm=t._All=t.asm.All).apply(null,arguments)},nm=t._Any=function(){return(nm=t._Any=t.asm.Any).apply(null,arguments)},om=t._ArgMax=function(){return(om=t._ArgMax=t.asm.ArgMax).apply(null,arguments)},Fi=t._ArgMin=function(){return(Fi=t._ArgMin=t.asm.ArgMin).apply(null,arguments)},Di=t._Asin=function(){return(Di=t._Asin=t.asm.Asin).apply(null,arguments)},sm=t._Asinh=function(){return(sm=t._Asinh=t.asm.Asinh).apply(null,arguments)},am=t._Atan=function(){return(am=t._Atan=t.asm.Atan).apply(null,arguments)},im=t._Atan2=function(){return(im=t._Atan2=t.asm.Atan2).apply(null,arguments)},Bs=t._Atanh=function(){return(Bs=t._Atanh=t.asm.Atanh).apply(null,arguments)},um=t._AvgPool=function(){return(um=t._AvgPool=t.asm.AvgPool).apply(null,arguments)},lm=t._AvgPool3D=function(){return(lm=t._AvgPool3D=t.asm.AvgPool3D).apply(null,arguments)},cm=t._AvgPool3DGrad=function(){return(cm=t._AvgPool3DGrad=t.asm.AvgPool3DGrad).apply(null,arguments)},cn=t._AvgPoolGrad=function(){return(cn=t._AvgPoolGrad=t.asm.AvgPoolGrad).apply(null,arguments)},pm=t._BatchMatMul=function(){return(pm=t._BatchMatMul=t.asm.BatchMatMul).apply(null,arguments)},mm=t._Bincount=function(){return(mm=t._Bincount=t.asm.Bincount).apply(null,arguments)},Mi=t._BitwiseAnd=function(){return(Mi=t._BitwiseAnd=t.asm.BitwiseAnd).apply(null,arguments)},dm=t._Ceil=function(){return(dm=t._Ceil=t.asm.Ceil).apply(null,arguments)},Ls=t._ClipByValue=function(){return(Ls=t._ClipByValue=t.asm.ClipByValue).apply(null,arguments)},fm=t._Conv2D=function(){return(fm=t._Conv2D=t.asm.Conv2D).apply(null,arguments)},hm=t._Conv2DBackpropInput=function(){return(hm=t._Conv2DBackpropInput=t.asm.Conv2DBackpropInput).apply(null,arguments)},gm=t._Conv3D=function(){return(gm=t._Conv3D=t.asm.Conv3D).apply(null,arguments)},Mr=t._Conv3DBackpropFilterV2=function(){return(Mr=t._Conv3DBackpropFilterV2=t.asm.Conv3DBackpropFilterV2).apply(null,arguments)},Us=t._Conv3DBackpropInputV2=function(){return(Us=t._Conv3DBackpropInputV2=t.asm.Conv3DBackpropInputV2).apply(null,arguments)},xm=t._Cos=function(){return(xm=t._Cos=t.asm.Cos).apply(null,arguments)},bm=t._Cosh=function(){return(bm=t._Cosh=t.asm.Cosh).apply(null,arguments)},ym=t._CropAndResize=function(){return(ym=t._CropAndResize=t.asm.CropAndResize).apply(null,arguments)},Cm=t._Cumprod=function(){return(Cm=t._Cumprod=t.asm.Cumprod).apply(null,arguments)},Pi=t._Cumsum=function(){return(Pi=t._Cumsum=t.asm.Cumsum).apply(null,arguments)},Oi=t._DenseBincount=function(){return(Oi=t._DenseBincount=t.asm.DenseBincount).apply(null,arguments)},wm=t._DepthToSpace=function(){return(wm=t._DepthToSpace=t.asm.DepthToSpace).apply(null,arguments)},Im=t._DepthwiseConv2dNative=function(){return(Im=t._DepthwiseConv2dNative=t.asm.DepthwiseConv2dNative).apply(null,arguments)},Bi=t._Diag=function(){return(Bi=t._Diag=t.asm.Diag).apply(null,arguments)},Li=t._Dilation2D=function(){return(Li=t._Dilation2D=t.asm.Dilation2D).apply(null,arguments)},vm=t._Dilation2DBackpropFilter=function(){return(vm=t._Dilation2DBackpropFilter=t.asm.Dilation2DBackpropFilter).apply(null,arguments)},Sm=t._Dilation2DBackpropInput=function(){return(Sm=t._Dilation2DBackpropInput=t.asm.Dilation2DBackpropInput).apply(null,arguments)},_m=t._Elu=function(){return(_m=t._Elu=t.asm.Elu).apply(null,arguments)},km=t._EluGrad=function(){return(km=t._EluGrad=t.asm.EluGrad).apply(null,arguments)},Ui=t._Equal=function(){return(Ui=t._Equal=t.asm.Equal).apply(null,arguments)},ax=t._Erf=function(){return(ax=t._Erf=t.asm.Erf).apply(null,arguments)},Tm=t._Exp=function(){return(Tm=t._Exp=t.asm.Exp).apply(null,arguments)},Em=t._Expm1=function(){return(Em=t._Expm1=t.asm.Expm1).apply(null,arguments)},Nm=t._FlipLeftRight=function(){return(Nm=t._FlipLeftRight=t.asm.FlipLeftRight).apply(null,arguments)},Rm=t._Floor=function(){return(Rm=t._Floor=t.asm.Floor).apply(null,arguments)},Am=t._FloorDiv=function(){return(Am=t._FloorDiv=t.asm.FloorDiv).apply(null,arguments)},$m=t._FusedBatchNorm=function(){return($m=t._FusedBatchNorm=t.asm.FusedBatchNorm).apply(null,arguments)},Fm=t._FusedConv2D=function(){return(Fm=t._FusedConv2D=t.asm.FusedConv2D).apply(null,arguments)},Dm=t._FusedDepthwiseConv2D=function(){return(Dm=t._FusedDepthwiseConv2D=t.asm.FusedDepthwiseConv2D).apply(null,arguments)},Mm=t._Gather=function(){return(Mm=t._Gather=t.asm.Gather).apply(null,arguments)},Pm=t._GatherNd=function(){return(Pm=t._GatherNd=t.asm.GatherNd).apply(null,arguments)},Om=t._Greater=function(){return(Om=t._Greater=t.asm.Greater).apply(null,arguments)},Bm=t._GreaterEqual=function(){return(Bm=t._GreaterEqual=t.asm.GreaterEqual).apply(null,arguments)},Lm=t._IsFinite=function(){return(Lm=t._IsFinite=t.asm.IsFinite).apply(null,arguments)},Um=t._IsInf=function(){return(Um=t._IsInf=t.asm.IsInf).apply(null,arguments)},Wm=t._IsNan=function(){return(Wm=t._IsNan=t.asm.IsNan).apply(null,arguments)},Vm=t._LRN=function(){return(Vm=t._LRN=t.asm.LRN).apply(null,arguments)},Gm=t._LRNGrad=function(){return(Gm=t._LRNGrad=t.asm.LRNGrad).apply(null,arguments)},zm=t._LeakyRelu=function(){return(zm=t._LeakyRelu=t.asm.LeakyRelu).apply(null,arguments)},Hm=t._Less=function(){return(Hm=t._Less=t.asm.Less).apply(null,arguments)},Km=t._LessEqual=function(){return(Km=t._LessEqual=t.asm.LessEqual).apply(null,arguments)},qm=t._LinSpace=function(){return(qm=t._LinSpace=t.asm.LinSpace).apply(null,arguments)},jm=t._Log=function(){return(jm=t._Log=t.asm.Log).apply(null,arguments)},Xm=t._Log1p=function(){return(Xm=t._Log1p=t.asm.Log1p).apply(null,arguments)},Ym=t._LogicalAnd=function(){return(Ym=t._LogicalAnd=t.asm.LogicalAnd).apply(null,arguments)},Qm=t._LogicalNot=function(){return(Qm=t._LogicalNot=t.asm.LogicalNot).apply(null,arguments)},Zm=t._LogicalOr=function(){return(Zm=t._LogicalOr=t.asm.LogicalOr).apply(null,arguments)},Jm=t._LogicalXor=function(){return(Jm=t._LogicalXor=t.asm.LogicalXor).apply(null,arguments)},ed=t._Max=function(){return(ed=t._Max=t.asm.Max).apply(null,arguments)},td=t._MaxPool=function(){return(td=t._MaxPool=t.asm.MaxPool).apply(null,arguments)},rd=t._MaxPool3D=function(){return(rd=t._MaxPool3D=t.asm.MaxPool3D).apply(null,arguments)},nd=t._MaxPool3DGrad=function(){return(nd=t._MaxPool3DGrad=t.asm.MaxPool3DGrad).apply(null,arguments)},od=t._MaxPoolGrad=function(){return(od=t._MaxPoolGrad=t.asm.MaxPoolGrad).apply(null,arguments)},sd=t._MaxPoolWithArgmax=function(){return(sd=t._MaxPoolWithArgmax=t.asm.MaxPoolWithArgmax).apply(null,arguments)},ad=t._Maximum=function(){return(ad=t._Maximum=t.asm.Maximum).apply(null,arguments)},id=t._Mean=function(){return(id=t._Mean=t.asm.Mean).apply(null,arguments)},ud=t._Min=function(){return(ud=t._Min=t.asm.Min).apply(null,arguments)},ld=t._Minimum=function(){return(ld=t._Minimum=t.asm.Minimum).apply(null,arguments)},cd=t._MirrorPad=function(){return(cd=t._MirrorPad=t.asm.MirrorPad).apply(null,arguments)},pd=t._Mod=function(){return(pd=t._Mod=t.asm.Mod).apply(null,arguments)},md=t._Multinomial=function(){return(md=t._Multinomial=t.asm.Multinomial).apply(null,arguments)},dd=t._Multiply=function(){return(dd=t._Multiply=t.asm.Multiply).apply(null,arguments)},fd=t._Neg=function(){return(fd=t._Neg=t.asm.Neg).apply(null,arguments)},hd=t._NonMaxSuppressionV3=function(){return(hd=t._NonMaxSuppressionV3=t.asm.NonMaxSuppressionV3).apply(null,arguments)},gd=t._NonMaxSuppressionV4=function(){return(gd=t._NonMaxSuppressionV4=t.asm.NonMaxSuppressionV4).apply(null,arguments)},xd=t._NonMaxSuppressionV5=function(){return(xd=t._NonMaxSuppressionV5=t.asm.NonMaxSuppressionV5).apply(null,arguments)},bd=t._NotEqual=function(){return(bd=t._NotEqual=t.asm.NotEqual).apply(null,arguments)},yd=t._OneHot=function(){return(yd=t._OneHot=t.asm.OneHot).apply(null,arguments)},Cd=t._PadV2=function(){return(Cd=t._PadV2=t.asm.PadV2).apply(null,arguments)},wd=t._Pow=function(){return(wd=t._Pow=t.asm.Pow).apply(null,arguments)},Id=t._Prelu=function(){return(Id=t._Prelu=t.asm.Prelu).apply(null,arguments)},vd=t._Prod=function(){return(vd=t._Prod=t.asm.Prod).apply(null,arguments)},Sd=t._RealDiv=function(){return(Sd=t._RealDiv=t.asm.RealDiv).apply(null,arguments)},_d=t._Reciprocal=function(){return(_d=t._Reciprocal=t.asm.Reciprocal).apply(null,arguments)},kd=t._Relu=function(){return(kd=t._Relu=t.asm.Relu).apply(null,arguments)},Td=t._Relu6=function(){return(Td=t._Relu6=t.asm.Relu6).apply(null,arguments)},Ed=t._ResizeBilinear=function(){return(Ed=t._ResizeBilinear=t.asm.ResizeBilinear).apply(null,arguments)},Nd=t._ResizeBilinearGrad=function(){return(Nd=t._ResizeBilinearGrad=t.asm.ResizeBilinearGrad).apply(null,arguments)},Rd=t._ResizeNearestNeighbor=function(){return(Rd=t._ResizeNearestNeighbor=t.asm.ResizeNearestNeighbor).apply(null,arguments)},Ad=t._ResizeNearestNeighborGrad=function(){return(Ad=t._ResizeNearestNeighborGrad=t.asm.ResizeNearestNeighborGrad).apply(null,arguments)},$d=t._Reverse=function(){return($d=t._Reverse=t.asm.Reverse).apply(null,arguments)},Fd=t._RotateWithOffset=function(){return(Fd=t._RotateWithOffset=t.asm.RotateWithOffset).apply(null,arguments)},Dd=t._Round=function(){return(Dd=t._Round=t.asm.Round).apply(null,arguments)},Md=t._Rsqrt=function(){return(Md=t._Rsqrt=t.asm.Rsqrt).apply(null,arguments)},Pd=t._ScatterNd=function(){return(Pd=t._ScatterNd=t.asm.ScatterNd).apply(null,arguments)},Od=t._SearchSorted=function(){return(Od=t._SearchSorted=t.asm.SearchSorted).apply(null,arguments)},Bd=t._SelectV2=function(){return(Bd=t._SelectV2=t.asm.SelectV2).apply(null,arguments)},Ld=t._Selu=function(){return(Ld=t._Selu=t.asm.Selu).apply(null,arguments)},Ud=t._Sigmoid=function(){return(Ud=t._Sigmoid=t.asm.Sigmoid).apply(null,arguments)},Wd=t._Sign=function(){return(Wd=t._Sign=t.asm.Sign).apply(null,arguments)},Vd=t._Sin=function(){return(Vd=t._Sin=t.asm.Sin).apply(null,arguments)},Gd=t._Sinh=function(){return(Gd=t._Sinh=t.asm.Sinh).apply(null,arguments)},zd=t._Softmax=function(){return(zd=t._Softmax=t.asm.Softmax).apply(null,arguments)},Hd=t._Softplus=function(){return(Hd=t._Softplus=t.asm.Softplus).apply(null,arguments)},Kd=t._SparseFillEmptyRows=function(){return(Kd=t._SparseFillEmptyRows=t.asm.SparseFillEmptyRows).apply(null,arguments)},qd=t._SparseReshape=function(){return(qd=t._SparseReshape=t.asm.SparseReshape).apply(null,arguments)},jd=t._SparseSegmentReduction=function(){return(jd=t._SparseSegmentReduction=t.asm.SparseSegmentReduction).apply(null,arguments)},Xd=t._SparseToDense=function(){return(Xd=t._SparseToDense=t.asm.SparseToDense).apply(null,arguments)},Yd=t._Sqrt=function(){return(Yd=t._Sqrt=t.asm.Sqrt).apply(null,arguments)},Qd=t._Square=function(){return(Qd=t._Square=t.asm.Square).apply(null,arguments)},Zd=t._SquaredDifference=function(){return(Zd=t._SquaredDifference=t.asm.SquaredDifference).apply(null,arguments)},Jd=t._Step=function(){return(Jd=t._Step=t.asm.Step).apply(null,arguments)},ef=t._StridedSlice=function(){return(ef=t._StridedSlice=t.asm.StridedSlice).apply(null,arguments)},tf=t._Sub=function(){return(tf=t._Sub=t.asm.Sub).apply(null,arguments)},rf=t._Sum=function(){return(rf=t._Sum=t.asm.Sum).apply(null,arguments)},nf=t._Tan=function(){return(nf=t._Tan=t.asm.Tan).apply(null,arguments)},of=t._Tanh=function(){return(of=t._Tanh=t.asm.Tanh).apply(null,arguments)},sf=t._TensorScatterUpdate=function(){return(sf=t._TensorScatterUpdate=t.asm.TensorScatterUpdate).apply(null,arguments)},af=t._Tile=function(){return(af=t._Tile=t.asm.Tile).apply(null,arguments)},uf=t._TopK=function(){return(uf=t._TopK=t.asm.TopK).apply(null,arguments)},lf=t._Transform=function(){return(lf=t._Transform=t.asm.Transform).apply(null,arguments)},cf=t._Transpose=function(){return(cf=t._Transpose=t.asm.Transpose).apply(null,arguments)},pf=t.__FusedMatMul=function(){return(pf=t.__FusedMatMul=t.asm._FusedMatMul).apply(null,arguments)},mf=t._malloc=function(){return(mf=t._malloc=t.asm.malloc).apply(null,arguments)},df=t._free=function(){return(df=t._free=t.asm.free).apply(null,arguments)},ff=t.___errno_location=function(){return(ff=t.___errno_location=t.asm.__errno_location).apply(null,arguments)},Wi=t.stackSave=function(){return(Wi=t.stackSave=t.asm.stackSave).apply(null,arguments)},Vi=t.stackRestore=function(){return(Vi=t.stackRestore=t.asm.stackRestore).apply(null,arguments)},Ws=t.stackAlloc=function(){return(Ws=t.stackAlloc=t.asm.stackAlloc).apply(null,arguments)},hf=t.dynCall_iijjiiii=function(){return(hf=t.dynCall_iijjiiii=t.asm.dynCall_iijjiiii).apply(null,arguments)},gf=t.dynCall_jiji=function(){return(gf=t.dynCall_jiji=t.asm.dynCall_jiji).apply(null,arguments)};t.cwrap=Xp;var ho;$r=function $(){ho||Gi(),ho||($r=$)};function Gi($){if($=$||u,Ze>0||(xi(),Ze>0))return;function B(){ho||(ho=!0,t.calledRun=!0,!V&&(Up(),n(t),t.onRuntimeInitialized&&t.onRuntimeInitialized(),bi()))}t.setStatus?(t.setStatus("Running..."),setTimeout(function(){setTimeout(function(){t.setStatus("")},1),B()},1)):B()}if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.pop()();Gi();var go;s&&(go={uncaughtException:process.listeners("uncaughtException").filter(function($){return!s.uncaughtException.indexOf($)>-1}),unhandledRejection:process.listeners("unhandledRejection").filter(function($){return!s.unhandledRejection.indexOf($)>-1})});var xo;if(typeof e<"u")xo=e;else if(typeof WasmBackendModuleThreadedSimd<"u")xo=WasmBackendModuleThreadedSimd;else throw new Error("Could not find wasm module in post.js");if(go){var xf=xo._dispose;xo._dispose=function(){xf(),go.uncaughtException.forEach(function($){process.removeListener("uncaughtException",$)}),go.unhandledRejection.forEach(function($){process.removeListener("unhandledRejection",$)})}}return e.ready})})();typeof Op=="object"&&typeof Qg=="object"?Qg.exports=Yg:typeof define=="function"&&define.amd?define([],function(){return Yg}):typeof Op=="object"&&(Op.WasmBackendModule=Yg)});var pn=class{constructor(e,t){this.backend=e,this.dataMover=t,this.data=new WeakMap,this.dataIdsCount=0}get(e){return this.data.has(e)||this.dataMover.moveData(this.backend,e),this.data.get(e)}set(e,t){this.dataIdsCount++,this.data.set(e,t)}has(e){return this.data.has(e)}delete(e){return this.dataIdsCount--,this.data.delete(e)}numDataIds(){return this.dataIdsCount}},gr=class{refCount(e){return yt("refCount")}incRef(e){return yt("incRef")}timerAvailable(){return!0}time(e){return yt("time")}read(e){return yt("read")}readSync(e){return yt("readSync")}readToGPU(e,t){return yt("readToGPU")}numDataIds(){return yt("numDataIds")}disposeData(e,t){return yt("disposeData")}write(e,t,n){return yt("write")}move(e,t,n,o,s){return yt("move")}createTensorFromGPUData(e,t,n){return yt("createTensorFromGPUData")}memory(){return yt("memory")}floatPrecision(){return yt("floatPrecision")}epsilon(){return this.floatPrecision()===32?1e-7:1e-4}dispose(){return yt("dispose")}};function yt(r){throw new Error(`'${r}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}function hx(r){let e=r.length,t=0;for(;e>0;)t=Math.random()*e|0,e--,Ji(r,e,t)}function t2(r,e){if(r.length!==e.length)throw new Error(`Array sizes must match to be shuffled together First array length was ${r.length}Second array length was ${e.length}`);let t=r.length,n=0;for(;t>0;)n=Math.random()*t|0,t--,Ji(r,t,n),Ji(e,t,n)}function yo(r,e,t){return Math.max(r,Math.min(e,t))}function r2(r){return r%2===0?r:r+1}function Ji(r,e,t){let n=r[e];r[e]=r[t],r[t]=n}function n2(r){let e=0;for(let t=0;t<r.length;t++)e+=r[t];return e}function o2(r,e){let t=Math.random();return e*t+(1-t)*r}function s2(r,e){let t=0;for(let n=0;n<r.length;n++){let o=Number(r[n])-Number(e[n]);t+=o*o}return t}function E(r,e){if(!r)throw new Error(typeof e=="string"?e:e())}function eu(r,e,t=""){E(Co(r,e),()=>t+` Shapes ${r} and ${e} must match`)}function dn(r){E(r!=null,()=>"The input to the tensor constructor must be a non-null value.")}function ve(r){if(r.length===0)return 1;let e=r[0];for(let t=1;t<r.length;t++)e*=r[t];return e}function a2(r){return r.length===0}function i2(r,e){if(r===e)return!0;if(r==null||e==null||r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==null&&e[t]!==null&&r[t]!==e[t])return!1;return!0}function Co(r,e){if(r===e)return!0;if(r==null||e==null||r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0}function Gs(r){return r%1===0}function u2(r){if(Math.tanh!=null)return Math.tanh(r);if(r===1/0)return 1;if(r===-1/0)return-1;{let e=Math.exp(2*r);return(e-1)/(e+1)}}function l2(r){let e=Math.ceil(Math.sqrt(r));return[e,Math.ceil(r/e)]}function c2(r){let e=new Uint32Array(r);for(let t=0;t<r;++t)e[t]=t;return hx(e),e}function fn(r,e){return e<=r.length?r:r+" ".repeat(e-r.length)}function p2(r,e=o=>0,t,n){return new Promise((o,s)=>{let i=0,u=()=>{if(r()){o();return}i++;let l=e(i);if(t!=null&&i>=t){s();return}n!=null?n(u,l):setTimeout(u,l)};u()})}function m2(r,e){let t=1,n=-1;for(let s=0;s<r.length;++s)if(r[s]>=0)t*=r[s];else if(r[s]===-1){if(n!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${n} and dim ${s}`);n=s}else if(r[s]<0)throw Error(`Shapes can not be < 0. Found ${r[s]} at dim ${s}`);if(n===-1){if(e>0&&e!==t)throw Error(`Size(${e}) must match the product of shape ${r}`);return r}if(t===0)throw Error(`Cannot infer the missing size in [${r}] when there are 0 elements`);if(e%t!==0)throw Error(`The implicit shape can't be a fractional number. Got ${e} / ${t}`);let o=r.slice();return o[n]=e/t,o}function gx(r,e){let t=e.length;return r=r==null?e.map((n,o)=>o):[].concat(r),E(r.every(n=>n>=-t&&n<t),()=>`All values in axis param must be in range [-${t}, ${t}) but got axis ${r}`),E(r.every(n=>Gs(n)),()=>`All values in axis param must be integers but got axis ${r}`),r.map(n=>n<0?t+n:n)}function d2(r,e){let t=[],n=[],o=e!=null&&Array.isArray(e)&&e.length===0,s=e==null||o?null:gx(e,r).sort(),i=0;for(let u=0;u<r.length;++u){if(s!=null){if(s[i]===u&&r[u]!==1)throw new Error(`Can't squeeze axis ${u} since its dim '${r[u]}' is not 1`);(s[i]==null||s[i]>u)&&r[u]===1&&(t.push(r[u]),n.push(u)),s[i]<=u&&i++}r[u]!==1&&(t.push(r[u]),n.push(u))}return{newShape:t,keptDims:n}}function f2(r,e){return tu(r,e)}function tu(r,e){let t=null;if(r==null||r==="float32")t=new Float32Array(e);else if(r==="int32")t=new Int32Array(e);else if(r==="bool")t=new Uint8Array(e);else if(r==="string")t=new Array(e);else throw new Error(`Unknown data type ${r}`);return t}function vf(r,e){for(let t=0;t<r.length;t++){let n=r[t];if(isNaN(n)||!isFinite(n))throw Error(`A tensor of type ${e} being uploaded contains ${n}.`)}}function Sf(r){return r==="bool"||r==="complex64"||r==="float32"||r==="int32"||r==="string"}function h2(r,e){return!(e==="complex64"||e==="float32"&&r!=="complex64"||e==="int32"&&r!=="float32"&&r!=="complex64"||e==="bool"&&r==="bool")}function wo(r){if(r==="float32"||r==="int32")return 4;if(r==="complex64")return 8;if(r==="bool")return 1;throw new Error(`Unknown dtype ${r}`)}function _f(r){if(r==null)return 0;let e=0;return r.forEach(t=>e+=t.length),e}function Io(r){return typeof r=="string"||r instanceof String}function xx(r){return typeof r=="boolean"}function bx(r){return typeof r=="number"}function Or(r){return Array.isArray(r)?Or(r[0]):r instanceof Float32Array?"float32":r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray?"int32":bx(r)?"float32":Io(r)?"string":xx(r)?"bool":"float32"}function vo(r){return!!(r&&r.constructor&&r.call&&r.apply)}function So(r,e){for(let t=e;t<r;++t)if(r%t===0)return t;return r}function rr(r){let e=r.length;if(e<2)return[];let t=new Array(e-1);t[e-2]=r[e-1];for(let n=e-3;n>=0;--n)t[n]=t[n+1]*r[n+1];return t}function yx(r,e,t,n=!1){let o=new Array;if(e.length===1){let s=e[0]*(n?2:1);for(let i=0;i<s;i++)o[i]=t[r+i]}else{let s=e[0],i=e.slice(1),u=i.reduce((l,a)=>l*a)*(n?2:1);for(let l=0;l<s;l++)o[l]=yx(r+l*u,i,t,n)}return o}function mn(r,e,t=!1){if(r.length===0)return e[0];let n=r.reduce((o,s)=>o*s)*(t?2:1);if(n===0)return[];if(n!==e.length)throw new Error(`[${r}] does not match the input size ${e.length}${t?" for a complex tensor":""}.`);return yx(0,r,e,t)}function g2(r,e){if(Array.isArray(r))return r;if(e==="float32")return r instanceof Float32Array?r:new Float32Array(r);if(e==="int32")return r instanceof Int32Array?r:new Int32Array(r);if(e==="bool"||e==="string")return Uint8Array.from(new Int32Array(r));throw new Error(`Unknown dtype ${e}`)}function kf(r,e){let t=_o(r,e);for(let n=0;n<t.length;n++)t[n]=1;return t}function _o(r,e){if(e==null||e==="float32"||e==="complex64")return new Float32Array(r);if(e==="int32")return new Int32Array(r);if(e==="bool")return new Uint8Array(r);throw new Error(`Unknown data type ${e}`)}function x2(r,e){let t=r.reduce((n,o)=>n*o,1);if(e==null||e==="float32")return mn(r,new Float32Array(t));if(e==="int32")return mn(r,new Int32Array(t));if(e==="bool")return mn(r,new Uint8Array(t));throw new Error(`Unknown data type ${e}`)}function qt(r){r.forEach(e=>{E(Number.isInteger(e)&&e>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${r}].`)})}function b2(r,e,t){if(e===0)return 0;if(e===1)return r[0];let n=r[r.length-1];for(let o=0;o<r.length-1;++o)n+=t[o]*r[o];return n}function y2(r,e,t){if(e===0)return[];if(e===1)return[r];let n=new Array(e);for(let o=0;o<n.length-1;++o)n[o]=Math.floor(r/t[o]),r-=n[o]*t[o];return n[n.length-1]=r,n}function hn(r){return r&&r.then&&typeof r.then=="function"}var Cx="tfjsflags",zs=class{constructor(e){this.global=e,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=w2,this.populateURLFlags()}setPlatform(e,t){this.platform!=null&&(_().getBool("IS_TEST")||_().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${e}.`)),this.platformName=e,this.platform=t}registerFlag(e,t,n){if(this.flagRegistry[e]={evaluationFn:t,setHook:n},this.urlFlags[e]!=null){let o=this.urlFlags[e];_().getBool("IS_TEST")||_().getBool("PROD")||console.warn(`Setting feature override from URL ${e}: ${o}.`),this.set(e,o)}}async getAsync(e){return e in this.flags?this.flags[e]:(this.flags[e]=await this.evaluateFlag(e),this.flags[e])}get(e){if(e in this.flags)return this.flags[e];let t=this.evaluateFlag(e);if(hn(t))throw new Error(`Flag ${e} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[e]=t,this.flags[e]}getNumber(e){return this.get(e)}getBool(e){return this.get(e)}getString(e){return this.get(e)}getFlags(){return this.flags}get features(){return this.flags}set(e,t){if(this.flagRegistry[e]==null)throw new Error(`Cannot set flag ${e} as it has not been registered.`);this.flags[e]=t,this.flagRegistry[e].setHook!=null&&this.flagRegistry[e].setHook(t)}evaluateFlag(e){if(this.flagRegistry[e]==null)throw new Error(`Cannot evaluate flag '${e}': no evaluation function found.`);return this.flagRegistry[e].evaluationFn()}setFlags(e){this.flags=Object.assign({},e)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global>"u"||typeof this.global.location>"u"||typeof this.global.location.search>"u")return;let e=this.getQueryParams(this.global.location.search);Cx in e&&e[Cx].split(",").forEach(n=>{let[o,s]=n.split(":");this.urlFlags[o]=v2(o,s)})}};function w2(r){let e={};return r.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(t,...n)=>(I2(e,n[0],n[1]),n.join("="))),e}function I2(r,e,t){r[decodeURIComponent(e)]=decodeURIComponent(t||"")}function v2(r,e){let t=e.toLowerCase();return t==="true"||t==="false"?t==="true":`${+t}`===t?+t:e}function _(){return Tf}var Tf=null;function wx(r){Tf=r}var Ef;function Nf(){if(Ef==null){let r;if(typeof window<"u")r=window;else if(typeof global<"u")r=global;else if(typeof process<"u")r=process;else if(typeof self<"u")r=self;else throw new Error("Could not find a global object");Ef=r}return Ef}function S2(){let r=Nf();return r._tfGlobals==null&&(r._tfGlobals=new Map),r._tfGlobals}function Hs(r,e){let t=S2();if(t.has(r))return t.get(r);{let n=e();return t.set(r,n),t.get(r)}}var ru="Acos",nu="Acosh";var Ks="AddN";var ou="ArgMax",su="ArgMin",au="Asin",iu="Asinh",uu="Atan",lu="Atanh",cu="Atan2",qs="AvgPool",pu="AvgPoolGrad",mu="AvgPool3D",du="AvgPool3DGrad",gn="BatchMatMul",fu="BatchToSpaceND",xn="Bincount",ko="BitwiseAnd";var hu="BroadcastArgs",xr="Cast",To="Ceil",js="ClipByValue",Xs="Complex",gu="ComplexAbs",Eo="Concat",bn="Conv2D",xu="Conv2DBackpropFilter",yn="Conv2DBackpropInput",Ys="Conv3D",Qs="Conv3DBackpropFilterV2",Zs="Conv3DBackpropInputV2";var bu="Cosh",Js="Cumprod",ea="Cumsum",Cn="CropAndResize",yu="DenseBincount",ta="DepthToSpace",wn="DepthwiseConv2dNative",Cu="DepthwiseConv2dNativeBackpropFilter",wu="DepthwiseConv2dNativeBackpropInput",Iu="Diag",ra="Dilation2D",Rf="Dilation2DBackpropInput",Af="Dilation2DBackpropFilter";var No="RealDiv",vu="Einsum";var na="EluGrad";var Ro="Equal";var Ao="ExpandDims",$o="Expm1";var Fo="Fill",In="FlipLeftRight",Do="Floor",Br="FloorDiv",oa="FusedBatchNorm",Su="GatherV2",sa="GatherNd",Lr="Greater",Mo="GreaterEqual",br="Identity",Ix="IFFT",vx="Imag",_u="IsFinite",ku="IsInf",Tu="IsNan",vn="LeakyRelu",Po="Less",Ur="LessEqual",aa="LinSpace";var Eu="Log1p",Nu="LogicalAnd",Ru="LogicalNot",Au="LogicalOr",Sx="LogicalXor";var ia="LRNGrad";var Wr="Maximum",ua="MaxPool",$u="MaxPoolGrad",Fu="MaxPool3D",Du="MaxPool3DGrad",Mu="MaxPoolWithArgmax",Sn="Mean";var Oo="Minimum",la="MirrorPad";var ca="Multinomial",Vr="Multiply";var Bo="NotEqual",_n="NonMaxSuppressionV3",kn="NonMaxSuppressionV4",Tn="NonMaxSuppressionV5",Pu="OnesLike",pa="OneHot",Ou="Pack",ma="PadV2";var En="Prelu",Lo="Prod",_x="RaggedGather",kx="RaggedRange",Tx="RaggedTensorToTensor",Uo="Range",$f="Real",Bu="Reciprocal",Wo="Relu",Vo="Reshape",Nn="ResizeNearestNeighbor",da="ResizeNearestNeighborGrad",Rn="ResizeBilinear",fa="ResizeBilinearGrad",Go="Relu6",ha="Reverse",zo="Round",Ho="Rsqrt",ga="ScatterNd",xa="TensorScatterUpdate",ba="SearchSorted",Ko="Select",Lu="Selu",An="Slice";var Uu="Sinh",Wu="Sign",Gr="Sigmoid",Vu="Softplus",zr="Sqrt";var Gu="SpaceToBatchND",qo="SplitV",$n="Softmax",zu="SparseFillEmptyRows",ya="SparseReshape",Hu="SparseSegmentMean",Ku="SparseSegmentSum",Ca="SparseToDense",jo="SquaredDifference",qu="Square",ju="StaticRegexReplace",wa="StridedSlice",Xu="StringNGrams",Yu="StringSplit",Qu="StringToHashBucketFast";var Zu="Tanh",yr="Tile",Ia="TopK",Fn="Transform",va="Transpose",Ju="Unique",el="Unpack",Ex="UnsortedSegmentSum";var Xo="ZerosLike",Dn="Step",Nx="FromPixels",Mn="RotateWithOffset",Hr="_FusedMatMul",Kr="FusedConv2D",qr="FusedDepthwiseConv2D";function Cr(...r){_().getBool("IS_TEST")||_().getBool("PROD")||console.warn(...r)}function _2(...r){_().getBool("IS_TEST")||_().getBool("PROD")||console.log(...r)}var tl=Hs("kernelRegistry",()=>new Map),k2=Hs("gradRegistry",()=>new Map);function Ff(r,e){let t=Ax(r,e);return tl.get(t)}function Df(r){return k2.get(r)}function Mf(r){let e=tl.entries(),t=[];for(;;){let{done:n,value:o}=e.next();if(n)break;let[s,i]=o,[u]=s.split("_");u===r&&t.push(i)}return t}function rl(r){let{kernelName:e,backendName:t}=r,n=Ax(e,t);tl.has(n)&&Cr(`The kernel '${e}' for backend '${t}' is already registered`),tl.set(n,r)}function Ax(r,e){return`${e}_${r}`}var b={};Kt(b,{arraysEqual:()=>Co,arraysEqualWithNull:()=>i2,assert:()=>E,assertNonNegativeIntegerDimensions:()=>qt,assertNonNull:()=>dn,assertShapesMatch:()=>eu,bytesFromStringArray:()=>_f,bytesPerElement:()=>wo,checkConversionForErrors:()=>vf,clamp:()=>yo,computeStrides:()=>rr,convertBackendValuesAndArrayBuffer:()=>g2,createScalarValue:()=>F2,createShuffledIndices:()=>c2,decodeString:()=>es,distSquared:()=>s2,encodeString:()=>Jo,fetch:()=>M2,fingerPrint64:()=>$2,flatten:()=>Xr,getArrayFromDType:()=>tu,getTypedArrayFromDType:()=>f2,hasEncodingLoss:()=>h2,hexToLong:()=>Sa,indexToLoc:()=>y2,inferDtype:()=>Or,inferFromImplicitShape:()=>m2,isBoolean:()=>xx,isFunction:()=>vo,isInt:()=>Gs,isNumber:()=>bx,isPromise:()=>hn,isScalarShape:()=>a2,isString:()=>Io,isTypedArray:()=>tt,isValidDtype:()=>Sf,locToIndex:()=>b2,makeOnesTypedArray:()=>kf,makeZerosNestedTypedArray:()=>x2,makeZerosTypedArray:()=>_o,nearestDivisor:()=>So,nearestLargerEven:()=>r2,now:()=>Un,parseAxisParam:()=>gx,randUniform:()=>o2,repeatedTry:()=>p2,rightPad:()=>fn,shuffle:()=>hx,shuffleCombo:()=>t2,sizeFromShape:()=>ve,sizeToSquarishShape:()=>l2,squeezeShape:()=>d2,sum:()=>n2,swap:()=>Ji,tanh:()=>u2,toNestedArray:()=>mn,toTypedArray:()=>Zo});function nl(r){return r instanceof Float32Array||r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray}var Lf=Zi(Vx());var Ln=Lf.default||Lf;function Sa(r){return Ln.fromString(r,!0,16)}var zx=Sa("c3a5c85c97cb3127"),Bn=Sa("b492b66fbe98f273"),it=Sa("9ae16a3b2f90404f");function Bf(r){return r.xor(r.shru(47))}function Hx(r,e,t){let n=r.slice(e,e+t);return Ln.fromBytes(Array.from(n),!0,!0)}function Se(r,e){return Hx(r,e,8)}function Gx(r,e){return Hx(r,e,4)}function He(r,e){return e===0?r:r.shru(e).or(r.shl(64-e))}function jr(r,e,t=Sa("9ddfea08eb382d69")){let n=r.xor(e).mul(t);n=n.xor(n.shru(47));let o=e.xor(n).mul(t);return o=o.xor(o.shru(47)),o=o.mul(t),o}function E2(r,e,t,n,o,s){o=o.add(r),s=He(s.add(o).add(n),21);let i=o;return o=o.add(e),o=o.add(t),s=s.add(He(o,44)),[o.add(n),s.add(i)]}function sl(r,e,t,n){return E2(Se(r,e),Se(r,e+8),Se(r,e+16),Se(r,e+24),t,n)}function N2(r,e=r.length){if(e>=8){let t=it.add(e*2),n=Se(r,0).add(it),o=Se(r,e-8),s=He(o,37).mul(t).add(n),i=He(n,25).add(o).mul(t);return jr(s,i,t)}if(e>=4){let t=it.add(e*2),n=Gx(r,0);return jr(n.shl(3).add(e),Gx(r,e-4),t)}if(e>0){let t=r[0],n=r[e>>1],o=r[e-1],s=t+(n<<8),i=e+(o<<2);return Bf(it.mul(s).xor(zx.mul(i))).mul(it)}return it}function R2(r,e=r.length){let t=it.add(e*2),n=Se(r,0).mul(Bn),o=Se(r,8),s=Se(r,e-8).mul(t),i=Se(r,e-16).mul(it);return jr(He(n.add(o),43).add(He(s,30)).add(i),n.add(He(o.add(it),18)).add(s),t)}function A2(r,e=r.length){let t=it.add(e*2),n=Se(r,0).mul(it),o=Se(r,8),s=Se(r,e-8).mul(t),i=Se(r,e-16).mul(it),u=He(n.add(o),43).add(He(s,30)).add(i),l=jr(u,n.add(He(o.add(it),18)).add(s),t),a=Se(r,16).mul(t),c=Se(r,24),p=u.add(Se(r,e-32)).mul(t),m=l.add(Se(r,e-24)).mul(t);return jr(He(a.add(c),43).add(He(p,30)).add(m),a.add(He(c.add(n),18)).add(p),t)}function $2(r,e=r.length){let t=Ln.fromNumber(81,!0);if(e<=32)return e<=16?N2(r,e):R2(r,e);if(e<=64)return A2(r,e);let n=t,o=t.mul(Bn).add(113),s=Bf(o.mul(it).add(113)).mul(it),i=[Ln.UZERO,Ln.UZERO],u=[Ln.UZERO,Ln.UZERO];n=n.mul(it).add(Se(r,0));let l=0,a=(e-1>>6)*64,c=a+(e-1&63)-63;do n=He(n.add(o).add(i[0]).add(Se(r,l+8)),37).mul(Bn),o=He(o.add(i[1]).add(Se(r,l+48)),42).mul(Bn),n=n.xor(u[1]),o=o.add(i[0]).add(Se(r,l+40)),s=He(s.add(u[0]),33).mul(Bn),i=sl(r,l,i[1].mul(Bn),n.add(u[0])),u=sl(r,l+32,s.add(u[1]),o.add(Se(r,l+16))),[s,n]=[n,s],l+=64;while(l!==a);let p=Bn.add(s.and(255).shl(1));return l=c,u[0]=u[0].add(e-1&63),i[0]=i[0].add(u[0]),u[0]=u[0].add(i[0]),n=He(n.add(o).add(i[0]).add(Se(r,l+8)),37).mul(p),o=He(o.add(i[1]).add(Se(r,l+48)),42).mul(p),n=n.xor(u[1].mul(9)),o=o.add(i[0].mul(9).add(Se(r,l+40))),s=He(s.add(u[0]),33).mul(p),i=sl(r,l,i[1].mul(p),n.add(u[0])),u=sl(r,l+32,s.add(u[1]),o.add(Se(r,l+16))),[s,n]=[n,s],jr(jr(i[0],u[0],p).add(Bf(o).mul(zx)).add(s),jr(i[1],u[1],p).add(n),p)}function F2(r,e){return e==="string"?Jo(r):Zo([r],e)}function D2(r,e){return r instanceof Float32Array&&e==="float32"||r instanceof Int32Array&&e==="int32"||r instanceof Uint8Array&&e==="bool"}function Zo(r,e){if(e==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(r)&&(r=Xr(r)),_().getBool("DEBUG")&&vf(r,e),D2(r,e))return r;if(e==null||e==="float32"||e==="complex64")return new Float32Array(r);if(e==="int32")return new Int32Array(r);if(e==="bool"){let t=new Uint8Array(r.length);for(let n=0;n<t.length;++n)Math.round(r[n])!==0&&(t[n]=1);return t}else throw new Error(`Unknown data type ${e}`)}function Un(){return _().platform.now()}function M2(r,e){return _().platform.fetch(r,e)}function Jo(r,e="utf-8"){return e=e||"utf-8",_().platform.encode(r,e)}function es(r,e="utf-8"){return e=e||"utf-8",_().platform.decode(r,e)}function tt(r){return _().platform.isTypedArray!=null?_().platform.isTypedArray(r):nl(r)}function Xr(r,e=[],t=!1){if(e==null&&(e=[]),typeof r=="boolean"||typeof r=="number"||typeof r=="string"||hn(r)||r==null||tt(r)&&t)e.push(r);else if(Array.isArray(r)||tt(r))for(let n=0;n<r.length;++n)Xr(r[n],e,t);else{let n=-1;for(let o of Object.keys(r))/^([1-9]+[0-9]*|0)$/.test(o)&&(n=Math.max(n,Number(o)));for(let o=0;o<=n;o++)Xr(r[o],e,t)}return e}var al=class{constructor(e,t){this.backendTimer=e,this.logger=t,t==null&&(this.logger=new Uf)}profileKernel(e,t,n){let o,s=()=>{o=n()},i,u=Un();if(this.backendTimer.timerAvailable())i=this.backendTimer.time(s);else{s();for(let a of o)a.dataSync();i=Promise.resolve({kernelMs:Un()-u})}if(_().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let a=0;a<o.length;a++){let c=o[a];c.data().then(p=>{P2(p,c.dtype,e)})}return{kernelName:e,outputs:o,inputs:t,timeMs:i.then(a=>a.kernelMs),extraInfo:i.then(a=>a.getExtraProfileInfo!=null?a.getExtraProfileInfo():"")}}logKernelProfile(e){let{kernelName:t,outputs:n,timeMs:o,inputs:s,extraInfo:i}=e;n.forEach(u=>{Promise.all([u.data(),o,i]).then(l=>{this.logger.logKernelProfile(t,u,l[0],l[1],s,l[2])})})}};function P2(r,e,t){if(e!=="float32")return!1;for(let n=0;n<r.length;n++){let o=r[n];if(isNaN(o)||!isFinite(o))return console.warn(`Found ${o} in the result of '${t}'`),!0}return!1}var Uf=class{logKernelProfile(e,t,n,o,s,i){let u=typeof o=="number"?fn(`${o}ms`,9):o.error,l=fn(e,25),a=t.rank,c=t.size,p=fn(t.shape.toString(),14),m="";for(let d in s){let f=s[d];if(f!=null){let h=f.shape||t.shape,g=h.length;m+=`${d}: ${g}D ${g>0?h:""} `}}console.log(`%c${l}	%c${u}	%c${a}D ${p}	%c${c}	%c${m}	%c${i}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}};function Kx(r,e,t){let n={},o={};for(let l=0;l<e.length;l++)n[e[l].id]=!0;for(let l=0;l<r.length;l++){let a=r[l],c=a.inputs;for(let p in c){let m=c[p],d=!1;for(let f=0;f<e.length;f++)if(n[m.id]){a.outputs.forEach(h=>n[h.id]=!0),d=!0,o[a.id]=!0;break}if(d)break}}let s={};s[t.id]=!0;let i={};for(let l=r.length-1;l>=0;l--){let a=r[l],c=a.inputs;for(let p=0;p<a.outputs.length;p++)if(s[a.outputs[p].id]){for(let m in c)s[c[m].id]=!0,i[a.id]=!0;break}}let u=[];for(let l=0;l<r.length;l++){let a=r[l];if(o[a.id]&&i[a.id]){let c={};for(let m in a.inputs){let d=a.inputs[m];n[d.id]&&(c[m]=d)}let p=Object.assign({},a);p.inputs=c,p.outputs=a.outputs,u.push(p)}}return u}function qx(r,e,t,n){for(let o=e.length-1;o>=0;o--){let s=e[o],i=[];if(s.outputs.forEach(l=>{let a=r[l.id];a!=null?i.push(a):i.push(null)}),s.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);let u=s.gradient(i);for(let l in s.inputs){if(!(l in u))throw new Error(`Cannot backprop through input ${l}. Available gradients found: ${Object.keys(u)}.`);let a=t(()=>u[l]());if(a.dtype!=="float32")throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${l} must have 'float32' dtype, but has '${a.dtype}'`);let c=s.inputs[l];if(!Co(a.shape,c.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${l}' has shape '${a.shape}', which does not match the shape of the input '${c.shape}'`);if(r[c.id]==null)r[c.id]=a;else{let p=r[c.id];r[c.id]=n(p,a),p.dispose()}}}}var jx=20,_a=3,Wf=7;function Xx(r,e,t,n){let o=rr(e),s=O2(r,e,t,o),i=e.length,u=il(r,e,t,o,s),l=["Tensor"];return n&&(l.push(`  dtype: ${t}`),l.push(`  rank: ${i}`),l.push(`  shape: [${e}]`),l.push("  values:")),l.push(u.map(a=>"    "+a).join(`
`)),l.join(`
`)}function O2(r,e,t,n){let o=ve(e),s=n[n.length-1],i=new Array(s).fill(0),u=e.length,l=t==="complex64"?Ta(r):r;if(u>1)for(let a=0;a<o/s;a++){let c=a*s;for(let p=0;p<s;p++)i[p]=Math.max(i[p],ka(l[c+p],0,t).length)}return i}function ka(r,e,t){let n;return Array.isArray(r)?n=`${parseFloat(r[0].toFixed(Wf))} + ${parseFloat(r[1].toFixed(Wf))}j`:Io(r)?n=`'${r}'`:t==="bool"?n=Yx(r):n=parseFloat(r.toFixed(Wf)).toString(),fn(n,e)}function Yx(r){return r===0?"false":"true"}function il(r,e,t,n,o,s=!0){let i=t==="complex64"?2:1,u=e[0],l=e.length;if(l===0){if(t==="complex64"){let h=Ta(r);return[ka(h[0],0,t)]}return t==="bool"?[Yx(r[0])]:[r[0].toString()]}if(l===1){if(u>jx){let g=_a*i,x=Array.from(r.slice(0,g)),y=Array.from(r.slice((u-_a)*i,u*i));return t==="complex64"&&(x=Ta(x),y=Ta(y)),["["+x.map((w,I)=>ka(w,o[I],t)).join(", ")+", ..., "+y.map((w,I)=>ka(w,o[u-_a+I],t)).join(", ")+"]"]}return["["+(t==="complex64"?Ta(r):Array.from(r)).map((g,x)=>ka(g,o[x],t)).join(", ")+"]"]}let a=e.slice(1),c=n.slice(1),p=n[0]*i,m=[];if(u>jx){for(let h=0;h<_a;h++){let g=h*p,x=g+p;m.push(...il(r.slice(g,x),a,t,c,o,!1))}m.push("...");for(let h=u-_a;h<u;h++){let g=h*p,x=g+p;m.push(...il(r.slice(g,x),a,t,c,o,h===u-1))}}else for(let h=0;h<u;h++){let g=h*p,x=g+p;m.push(...il(r.slice(g,x),a,t,c,o,h===u-1))}let d=l===2?",":"";m[0]="["+(u>0?m[0]+d:"");for(let h=1;h<m.length-1;h++)m[h]=" "+m[h]+d;let f=`,
`;for(let h=2;h<l;h++)f+=`
`;return m[m.length-1]=" "+m[m.length-1]+"]"+(s?"":f),m}function Ta(r){let e=[];for(let t=0;t<r.length;t+=2)e.push([r[t],r[t+1]]);return e}var nr=class{constructor(e,t,n){if(this.dtype=t,this.shape=e.slice(),this.size=ve(e),n!=null){let o=n.length;E(o===this.size,()=>`Length of values '${o}' does not match the size inferred by the shape '${this.size}'.`)}if(t==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=n||tu(t,this.size),this.strides=rr(e)}set(e,...t){t.length===0&&(t=[0]),E(t.length===this.rank,()=>`The number of provided coordinates (${t.length}) must match the rank (${this.rank})`);let n=this.locToIndex(t);this.values[n]=e}get(...e){e.length===0&&(e=[0]);let t=0;for(let o of e){if(o<0||o>=this.shape[t]){let s=`Requested out of range element at ${e}.   Buffer shape=${this.shape}`;throw new Error(s)}t++}let n=e[e.length-1];for(let o=0;o<e.length-1;++o)n+=this.strides[o]*e[o];return this.values[n]}locToIndex(e){if(this.rank===0)return 0;if(this.rank===1)return e[0];let t=e[e.length-1];for(let n=0;n<e.length-1;++n)t+=this.strides[n]*e[n];return t}indexToLoc(e){if(this.rank===0)return[];if(this.rank===1)return[e];let t=new Array(this.shape.length);for(let n=0;n<t.length-1;++n)t[n]=Math.floor(e/this.strides[n]),e-=t[n]*this.strides[n];return t[t.length-1]=e,t}get rank(){return this.shape.length}toTensor(){return Xt().makeTensor(this.values,this.shape,this.dtype)}},Xt=null,ts=null,B2=null;function Qx(r){Xt=r}function Zx(r){ts=r}function Jx(r){B2=r}var rt=class{constructor(e,t,n,o){this.kept=!1,this.isDisposedInternal=!1,this.shape=e.slice(),this.dtype=t||"float32",this.size=ve(e),this.strides=rr(e),this.dataId=n,this.id=o,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){let e=await this.data();return ts.buffer(this.shape,this.dtype,e)}bufferSync(){return ts.buffer(this.shape,this.dtype,this.dataSync())}async array(){let e=await this.data();return mn(this.shape,e,this.dtype==="complex64")}arraySync(){return mn(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();let e=Xt().read(this.dataId);if(this.dtype==="string"){let t=await e;try{return t.map(n=>es(n))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return e}dataToGPU(e){return this.throwIfDisposed(),Xt().readToGPU(this.dataId,e)}dataSync(){this.throwIfDisposed();let e=Xt().readSync(this.dataId);if(this.dtype==="string")try{return e.map(t=>es(t))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return e}async bytes(){this.throwIfDisposed();let e=await Xt().read(this.dataId);return this.dtype==="string"?e:new Uint8Array(e.buffer)}dispose(){this.isDisposed||(this.kerasMask&&this.kerasMask.dispose(),Xt().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(e=!1){return ts.print(this,e)}clone(){return this.throwIfDisposed(),ts.clone(this)}toString(e=!1){let t=this.dataSync();return Xx(t,this.shape,this.dtype,e)}cast(e){return this.throwIfDisposed(),ts.cast(this,e)}variable(e=!0,t,n){return this.throwIfDisposed(),Xt().makeVariable(this,e,t,n)}};Object.defineProperty(rt,Symbol.hasInstance,{value:r=>!!r&&r.data!=null&&r.dataSync!=null&&r.throwIfDisposed!=null});function Vf(){return Hs("Tensor",()=>rt)}Vf();var wr=class extends rt{constructor(e,t,n,o){super(e.shape,e.dtype,e.dataId,o),this.trainable=t,this.name=n}assign(e){if(e.dtype!==this.dtype)throw new Error(`dtype of the new value (${e.dtype}) and previous value (${this.dtype}) must match`);if(!Co(e.shape,this.shape))throw new Error(`shape of the new value (${e.shape}) and previous value (${this.shape}) must match`);Xt().disposeTensor(this),this.dataId=e.dataId,Xt().incRef(this,null)}dispose(){Xt().disposeVariable(this),this.isDisposedInternal=!0}};Object.defineProperty(wr,Symbol.hasInstance,{value:r=>r instanceof rt&&r.assign!=null&&r.assign instanceof Function});var Gf;(function(r){r.R0="R0",r.R1="R1",r.R2="R2",r.R3="R3",r.R4="R4",r.R5="R5",r.R6="R6"})(Gf||(Gf={}));var zf;(function(r){r.float32="float32",r.int32="int32",r.bool="int32",r.complex64="complex64"})(zf||(zf={}));var Hf;(function(r){r.float32="float32",r.int32="int32",r.bool="bool",r.complex64="complex64"})(Hf||(Hf={}));var Kf;(function(r){r.float32="float32",r.int32="float32",r.bool="float32",r.complex64="complex64"})(Kf||(Kf={}));var qf;(function(r){r.float32="complex64",r.int32="complex64",r.bool="complex64",r.complex64="complex64"})(qf||(qf={}));var L2={float32:Kf,int32:zf,bool:Hf,complex64:qf};function nt(r,e){if(r==="string"||e==="string"){if(r==="string"&&e==="string")return"string";throw new Error(`Can not upcast ${r} with ${e}`)}return L2[r][e]}function Wn(r){return nt(r,"int32")}function ul(r){return r!=null&&typeof r=="object"&&"texture"in r&&r.texture instanceof WebGLTexture}function ll(r){return typeof GPUBuffer<"u"&&r!=null&&typeof r=="object"&&"buffer"in r&&r.buffer instanceof GPUBuffer}function _e(r,e){if(r.dtype===e.dtype)return[r,e];let t=nt(r.dtype,e.dtype);return[r.cast(t),e.cast(t)]}function cl(r){let e=[];return eb(r,e,new Set),e}function eb(r,e,t){if(r==null)return;if(r instanceof rt){e.push(r);return}if(!U2(r))return;let n=r;for(let o in n){let s=n[o];t.has(s)||(t.add(s),eb(s,e,t))}}function U2(r){return Array.isArray(r)||typeof r=="object"}function jf(r){return r.kernelName!=null}var pl=class{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(e=>e.name)))}}}dispose(){for(let e in this.registeredVariables)this.registeredVariables[e].dispose()}},Ea=class r{constructor(e){this.ENV=e,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new pl}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;let e=this.getSortedBackends();for(let t=0;t<e.length;t++){let n=e[t];if(await this.initializeBackend(n).success){await this.setBackend(n);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){let{name:e,asyncInit:t}=this.initializeBackendsAndReturnBest();if(t)throw new Error(`The highest priority backend '${e}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(e)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(e){if(!(e in this.registry))if(e in this.registryFactory){let{asyncInit:t}=this.initializeBackend(e);if(t)return null}else return null;return this.registry[e]}findBackendFactory(e){return e in this.registryFactory?this.registryFactory[e].factory:null}registerBackend(e,t,n=1){return e in this.registryFactory?(Cr(`${e} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[e]={factory:t,priority:n},!0)}async setBackend(e){if(this.registryFactory[e]==null)throw new Error(`Backend name '${e}' not found in registry`);if(this.backendName=e,this.registry[e]==null){this.backendInstance=null;let{success:t,asyncInit:n}=this.initializeBackend(e);if(!(n?await t:t))return!1}return this.backendInstance=this.registry[e],this.setupRegisteredKernels(),this.profiler=new al(this.backendInstance),!0}setupRegisteredKernels(){Mf(this.backendName).forEach(t=>{t.setupFunc!=null&&t.setupFunc(this.backendInstance)})}disposeRegisteredKernels(e){Mf(e).forEach(n=>{n.disposeFunc!=null&&n.disposeFunc(this.registry[e])})}initializeBackend(e){let t=this.registryFactory[e];if(t==null)throw new Error(`Cannot initialize backend ${e}, no registration found.`);try{let n=t.factory();if(n&&!(n instanceof gr)&&typeof n.then=="function"){let o=++this.pendingBackendInitId,s=n.then(i=>o<this.pendingBackendInitId?!1:(this.registry[e]=i,this.pendingBackendInit=null,!0)).catch(i=>(o<this.pendingBackendInitId||(this.pendingBackendInit=null,Cr(`Initialization of backend ${e} failed`),Cr(i.stack||i.message)),!1));return this.pendingBackendInit=s,{success:s,asyncInit:!0}}else return this.registry[e]=n,{success:!0,asyncInit:!1}}catch(n){return Cr(`Initialization of backend ${e} failed`),Cr(n.stack||n.message),{success:!1,asyncInit:!1}}}removeBackend(e){if(!(e in this.registryFactory))throw new Error(`${e} backend not found in registry`);this.backendName===e&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,e in this.registry&&(this.disposeRegisteredKernels(e),this.registry[e].dispose(),delete this.registry[e]),delete this.registryFactory[e],this.backendName===e&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((e,t)=>this.registryFactory[t].priority-this.registryFactory[e].priority)}initializeBackendsAndReturnBest(){let e=this.getSortedBackends();for(let t=0;t<e.length;t++){let n=e[t],{success:o,asyncInit:s}=this.initializeBackend(n);if(s||o)return{name:n,asyncInit:s}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(e,t){let n=this.state.tensorInfo.get(t),o=n.backend,s=this.readSync(t),i=o.refCount(t);o.disposeData(t,!0),n.backend=e,e.move(t,s,n.shape,n.dtype,i),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(e,t){let n=null;if(t==null){if(typeof e!="function")throw new Error("Please provide a function to tidy()");t=e}else{if(typeof e!="string"&&!(e instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof t!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");n=e}let o;return this.scopedRun(()=>this.startScope(n),()=>this.endScope(o),()=>(o=t(),o instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),o))}scopedRun(e,t,n){e();try{let o=n();return t(),o}catch(o){throw t(),o}}nextTensorId(){return r.nextTensorId++}nextVariableId(){return r.nextVariableId++}clone(e){let t=N.runKernel(br,{x:e}),n={x:e},o=i=>({x:()=>{let u="float32",l={x:i},a={dtype:u};return N.runKernel(xr,l,a)}}),s=[];return this.addTapeNode(this.state.activeScope.name,n,[t],o,s,{}),t}runKernel(e,t,n){if(this.backendName==null&&this.backend,!(Ff(e,this.backendName)!=null))throw new Error(`Kernel '${e}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:e,inputs:t,attrs:n})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(e,t,n){let o=this.backend.numDataIds(),s=0;n.forEach(l=>{s+=l.dtype==="complex64"?3:1});let i=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],u=o-t-s-i;if(u>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${u} data ids) after running '${e}'`)}runKernelFunc(e){let t,n=[],o=this.isTapeOn(),s=this.state.numBytes,i=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let u;this.backendName==null&&this.backend;let l,a=jf(e)?e.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if(jf(e)){let{kernelName:f,inputs:h,attrs:g}=e;this.backendName==null&&this.backend;let x=Ff(f,this.backendName);E(x!=null,()=>`Cannot find registered kernel '${f}' for backend '${this.backendName}'`),u=()=>{let y=this.backend.numDataIds();l=x.kernelFunc({inputs:h,attrs:g,backend:this.backend});let w=Array.isArray(l)?l:[l];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(f,y,w);let I=w.map(S=>S.rank!=null?S:this.makeTensorFromTensorInfo(S));if(o){let S=this.getTensorsForGradient(f,h,I);n=this.saveTensorsForBackwardMode(S)}return I}}else{let{forwardFunc:f}=e,h=g=>{o&&(n=g.map(x=>this.keep(this.clone(x))))};u=()=>{let g=this.backend.numDataIds();l=this.tidy(()=>f(this.backend,h));let x=Array.isArray(l)?l:[l];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(a,g,x),x}}let{inputs:c,attrs:p}=e,m=jf(e)?null:e.backwardsFunc,d;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?t=u():(d=this.profiler.profileKernel(a,c,()=>u()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(d),t=d.outputs)}),o&&this.addTapeNode(a,c,t,m,n,p),this.state.profiling&&this.state.activeProfile.kernels.push({name:a,bytesAdded:this.state.numBytes-s,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-i,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(c).map(f=>c[f]!=null?c[f].shape:null),outputShapes:t.map(f=>f.shape),kernelTimeMs:d.timeMs,extraInfo:d.extraInfo}),Array.isArray(l)?t:t[0]}saveTensorsForBackwardMode(e){return e.map(n=>this.keep(this.clone(n)))}getTensorsForGradient(e,t,n){let o=Df(e);if(o!=null){let s=o.inputsToSave||[],i=o.outputsToSave||[],u;o.saveAllInputs?(E(Array.isArray(t),()=>"saveAllInputs is true, expected inputs to be an array."),u=Object.keys(t).map(a=>t[a])):u=s.map(a=>t[a]);let l=n.filter((a,c)=>i[c]);return u.concat(l)}return[]}makeTensor(e,t,n,o){if(e==null)throw new Error("Values passed to engine.makeTensor() are null");n=n||"float32",o=o||this.backend;let s=e;n==="string"&&Io(e[0])&&(s=e.map(l=>Jo(l)));let i=o.write(s,t,n),u=new rt(t,n,i,this.nextTensorId());if(this.trackTensor(u,o),n==="string"){let l=this.state.tensorInfo.get(i),a=_f(s);this.state.numBytes+=a-l.bytes,l.bytes=a}return u}makeTensorFromDataId(e,t,n,o){n=n||"float32";let s={dataId:e,shape:t,dtype:n};return this.makeTensorFromTensorInfo(s,o)}makeTensorFromTensorInfo(e,t){let{dataId:n,shape:o,dtype:s}=e,i=new rt(o,s,n,this.nextTensorId());return this.trackTensor(i,t),i}makeVariable(e,t=!0,n,o){n=n||this.nextVariableId().toString(),o!=null&&o!==e.dtype&&(e=e.cast(o));let s=new wr(e,t,n,this.nextTensorId());if(this.state.registeredVariables[s.name]!=null)throw new Error(`Variable with name ${s.name} was already registered`);return this.state.registeredVariables[s.name]=s,this.incRef(s,this.backend),s}trackTensor(e,t){this.state.numTensors++,e.dtype==="string"&&this.state.numStringTensors++;let n=0;e.dtype!=="complex64"&&e.dtype!=="string"&&(n=e.size*wo(e.dtype)),this.state.numBytes+=n,this.state.tensorInfo.has(e.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(e.dataId,{backend:t||this.backend,dtype:e.dtype,shape:e.shape,bytes:n})),e instanceof wr||this.track(e)}incRef(e,t){this.trackTensor(e,t),this.backend.incRef(e.dataId)}removeDataId(e,t){this.state.tensorInfo.has(e)&&this.state.tensorInfo.get(e).backend===t&&(this.state.tensorInfo.delete(e),this.state.numDataBuffers--)}disposeTensor(e){if(!this.state.tensorInfo.has(e.dataId))return;let t=this.state.tensorInfo.get(e.dataId);if(this.state.numTensors--,e.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=t.bytes),e.dtype!=="complex64"&&e.dtype!=="string"){let n=e.size*wo(e.dtype);this.state.numBytes-=n}t.backend.disposeData(e.dataId)&&this.removeDataId(e.dataId,t.backend)}disposeVariables(){for(let e in this.state.registeredVariables){let t=this.state.registeredVariables[e];this.disposeVariable(t)}}disposeVariable(e){this.disposeTensor(e),this.state.registeredVariables[e.name]!=null&&delete this.state.registeredVariables[e.name]}memory(){let e=this.backend.memory();return e.numTensors=this.state.numTensors,e.numDataBuffers=this.state.numDataBuffers,e.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(e.unreliable=!0,e.reasons==null&&(e.reasons=[]),e.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),e}async profile(e){this.state.profiling=!0;let t=this.state.numBytes,n=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await e(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(o=>o.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-t,this.state.activeProfile.newTensors=this.state.numTensors-n;for(let o of this.state.activeProfile.kernels)o.kernelTimeMs=await o.kernelTimeMs,o.extraInfo=await o.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(e,t,n,o,s,i){let u={id:this.state.nextTapeNodeId++,kernelName:e,inputs:t,outputs:n,saved:s},l=Df(e);l!=null&&(o=l.gradFunc),o!=null&&(u.gradient=a=>(a=a.map((c,p)=>{if(c==null){let m=n[p],d=_o(m.size,m.dtype);return this.makeTensor(d,m.shape,m.dtype)}return c}),o(a.length>1?a:a[0],s,i))),this.state.activeTape.push(u)}keep(e){return e.kept=!0,e}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(e){let t={track:[],name:"unnamed scope",id:this.state.nextScopeId++};e&&(t.name=e),this.state.scopeStack.push(t),this.state.activeScope=t}endScope(e){let t=cl(e),n=new Set(t.map(s=>s.id));for(let s=0;s<this.state.activeScope.track.length;s++){let i=this.state.activeScope.track[s];!i.kept&&!n.has(i.id)&&i.dispose()}let o=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],t.forEach(s=>{!s.kept&&s.scopeId===o.id&&this.track(s)})}gradients(e,t,n,o=!1){if(E(t.length>0,()=>"gradients() received an empty list of xs."),n!=null&&n.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${n.dtype}'`);let s=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",e));E(s instanceof rt,()=>"The result y returned by f() must be a tensor.");let i=Kx(this.state.activeTape,t,s);if(!o&&i.length===0&&t.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{let u={};u[s.id]=n??W2(s.shape),qx(u,i,a=>this.tidy(a),V2);let l=t.map(a=>u[a.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(a=>{for(let c of a.saved)c.dispose()}),this.state.activeTape=null),{value:s,grads:l}})}customGrad(e){return E(vo(e),()=>"The f passed in customGrad(f) must be a function."),(...t)=>{E(t.every(u=>u instanceof rt),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let n,o={};t.forEach((u,l)=>{o[l]=u});let s=(u,l)=>(n=e(...t,l),E(n.value instanceof rt,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),E(vo(n.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),n.value),i=(u,l)=>{let a=n.gradFunc(u,l),c=Array.isArray(a)?a:[a];E(c.length===t.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),E(c.every(m=>m instanceof rt),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");let p={};return c.forEach((m,d)=>{p[d]=()=>m}),p};return this.runKernelFunc({forwardFunc:s,backwardsFunc:i,inputs:o})}}readSync(e){return this.state.tensorInfo.get(e).backend.readSync(e)}read(e){return this.state.tensorInfo.get(e).backend.read(e)}readToGPU(e,t){return this.state.tensorInfo.get(e).backend.readToGPU(e,t)}async time(e){let t=Un(),n=await this.backend.time(e);return n.wallMs=Un()-t,n}track(e){return this.state.activeScope!=null&&(e.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(e)),e}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new pl;for(let e in this.registry)this.disposeRegisteredKernels(e),this.registry[e].dispose(),delete this.registry[e];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}};Ea.nextTensorId=0;Ea.nextVariableId=0;function W2(r){let e=kf(ve(r),"float32");return N.makeTensor(e,r,"float32")}function Xf(){let r=Nf();if(r._tfengine==null){let e=new zs(r);r._tfengine=new Ea(e)}return wx(r._tfengine.ENV),Qx(()=>r._tfengine),r._tfengine}var N=Xf();function V2(r,e){let t={a:r,b:e};return N.runKernel("Add",t)}var Qr={};Kt(Qr,{isBrowser:()=>Qf,isMobile:()=>H2,mockIsMobile:()=>z2});function G2(){return typeof navigator<"u"&&navigator!=null}var Yf;function z2(r){Yf=r}function H2(r){if(Yf!==void 0)return Yf;if(r||G2()){if(r||(r=navigator),r.product==="ReactNative")return!0;let e=r.userAgent||r.vendor||(typeof window<"u"?window.opera:"");if(!e){let t=r;return t.userAgentData&&t.userAgentData.mobile}return/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(e)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(e.substr(0,4))}return!1}function Qf(){return typeof window<"u"&&window.document!=null||typeof WorkerGlobalScope<"u"}var lt=_();lt.registerFlag("DEBUG",()=>!1,r=>{r&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")});lt.registerFlag("IS_BROWSER",()=>Qf());lt.registerFlag("IS_NODE",()=>typeof process<"u"&&typeof process.versions<"u"&&typeof process.versions.node<"u");lt.registerFlag("IS_CHROME",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor));lt.registerFlag("IS_SAFARI",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Safari/.test(navigator.userAgent)&&/Apple/.test(navigator.vendor));lt.registerFlag("PROD",()=>!1);lt.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>lt.getBool("DEBUG"));lt.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0);lt.registerFlag("IS_TEST",()=>!1);lt.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>lt.getBool("DEBUG"));lt.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1);lt.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1);lt.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1);function Ir(r,e){let t=r;if(tt(r))return e==="string"?[]:[r.length];if(ul(r)){let o=r.channels||"RGBA";return[r.height,r.width*o.length]}else if(ll(r))return[r.buffer.size/(e==null?4:wo(e))];if(!Array.isArray(r))return[];let n=[];for(;Array.isArray(t)||tt(t)&&e!=="string";)n.push(t.length),t=t[0];return Array.isArray(r)&&_().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&rb(r,n,[]),n}function rb(r,e,t){if(t=t||[],!Array.isArray(r)&&!tt(r)){E(e.length===0,()=>`Element arr[${t.join("][")}] is a primitive, but should be an array/TypedArray of ${e[0]} elements`);return}E(e.length>0,()=>`Element arr[${t.join("][")}] should be a primitive, but is an array of ${r.length} elements`),E(r.length===e[0],()=>`Element arr[${t.join("][")}] should have ${e[0]} elements, but has ${r.length} elements`);let n=e.slice(1);for(let o=0;o<r.length;++o)rb(r[o],n,t.concat(o))}function tb(r,e,t,n){if(r!=="string_or_numeric"){if(r==null)throw new Error("Expected dtype cannot be null.");if(r!=="numeric"&&r!==e||r==="numeric"&&e==="string")throw new Error(`Argument '${t}' passed to '${n}' must be ${r} tensor, but got ${e} tensor`)}}function F(r,e,t,n="numeric"){if(r instanceof Vf())return tb(n,r.dtype,e,t),r;let o=Or(r);if(o!=="string"&&["bool","int32","float32"].indexOf(n)>=0&&(o=n),tb(n,o,e,t),r==null||!tt(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string"){let l=r==null?"null":r.constructor.name;throw new Error(`Argument '${e}' passed to '${t}' must be a Tensor or TensorLike, but got '${l}'`)}let s=Ir(r,o);!tt(r)&&!Array.isArray(r)&&(r=[r]);let u=o!=="string"?Zo(r,o):Xr(r,[],!0);return N.makeTensor(u,s,o)}function nb(r,e,t,n="numeric"){if(!Array.isArray(r))throw new Error(`Argument ${e} passed to ${t} must be a \`Tensor[]\` or \`TensorLike[]\``);return r.map((s,i)=>F(s,`${e}[${i}]`,t,n))}var K2="__op";function M(r){let e=Object.keys(r);if(e.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${e.length} keys.`);let t=e[0],n=r[t];t.endsWith("_")&&(t=t.substring(0,t.length-1)),t=t+K2;let o=(...s)=>{N.startScope(t);try{let i=n(...s);return hn(i)&&console.error("Cannot return a Promise inside of tidy."),N.endScope(i),i}catch(i){throw N.endScope(null),i}};return Object.defineProperty(o,"name",{value:t,configurable:!0}),o}function q2(r,e){let t=F(r,"real","complex"),n=F(e,"imag","complex");eu(t.shape,n.shape,`real and imag shapes, ${t.shape} and ${n.shape}, must match in call to tf.complex().`);let o={real:t,imag:n};return N.runKernel(Xs,o)}var ob=M({complex_:q2});function or(r,e,t,n){if(n==null)n=Or(r);else if(n==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(ll(r)||ul(r)){if(n!=="float32"&&n!=="int32")throw new Error(`Creating tensor from GPU data only supports 'float32'|'int32' dtype, while the dtype is ${n}.`);return N.backend.createTensorFromGPUData(r,e||t,n)}if(!tt(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(e!=null){qt(e);let o=ve(e),s=ve(t);E(o===s,()=>`Based on the provided shape, [${e}], the tensor should have ${o} values but has ${s}`);for(let i=0;i<t.length;++i){let u=t[i],l=i===t.length-1?u!==ve(e.slice(i)):!0;E(t[i]===e[i]||!l,()=>`Error creating a new Tensor. Inferred shape (${t}) does not match the provided shape (${e}). `)}}return!tt(r)&&!Array.isArray(r)&&(r=[r]),e=e||t,r=n!=="string"?Zo(r,n):Xr(r,[],!0),N.makeTensor(r,e,n)}function Na(r,e,t){let n=Ir(r,t);return or(r,e,n,t)}var It=class r{static join(e){return new r(e).slice()}constructor(e){if(this.shards=[],this.previousShardIndex=0,e==null||(e instanceof Array||(e=[e]),e=e.map(n=>tt(n)?n.buffer:n),e.length===0))return;this.bufferUniformSize=e[0].byteLength;let t=0;for(let n=0;n<e.length;n++){let o=e[n];n!==e.length-1&&o.byteLength!==this.bufferUniformSize&&(this.bufferUniformSize=void 0);let s=t+o.byteLength;this.shards.push({buffer:o,start:t,end:s}),t=s}this.shards.length===0&&(this.byteLength=0),this.byteLength=this.shards[this.shards.length-1].end}slice(e=0,t=this.byteLength){if(this.shards.length===0)return new ArrayBuffer(0);if(e=isNaN(Number(e))?0:e,t=isNaN(Number(t))?0:t,e=Math.max(0,e),t=Math.min(this.byteLength,t),t<=e)return new ArrayBuffer(0);let n=this.findShardForByte(e);if(n===-1)throw new Error(`Could not find start shard for byte ${e}`);let o=t-e,s=new ArrayBuffer(o),i=new Uint8Array(s),u=0;for(let l=n;l<this.shards.length;l++){let a=this.shards[l],p=e+u-a.start,m=u,f=Math.min(t,a.end)-a.start,h=new Uint8Array(a.buffer,p,f-p);if(i.set(h,m),u+=h.length,t<a.end)break}return s}findShardForByte(e){if(this.shards.length===0||e<0||e>=this.byteLength)return-1;if(this.bufferUniformSize!=null)return this.previousShardIndex=Math.floor(e/this.bufferUniformSize),this.previousShardIndex;function t(o){return e<o.start?-1:e>=o.end?1:0}if(t(this.shards[this.previousShardIndex])===0)return this.previousShardIndex;let n=j2(this.shards,t);return n===-1?-1:(this.previousShardIndex=n,this.previousShardIndex)}};function j2(r,e){let t=0,n=r.length;for(;t<=n;){let o=Math.floor((n-t)/2)+t,s=e(r[o]);if(s===0)return o;s<0?n=o:t=o+1}return-1}function sb(r){_().getBool("DEPRECATION_WARNINGS_ENABLED")&&console.warn(r+" You can disable deprecation warnings with tf.disableDeprecationWarnings().")}Jx(sb);function Yt(){return N}function xe(r,e){return N.tidy(r,e)}function Ge(r){cl(r).forEach(t=>t.dispose())}function ab(r){return N.keep(r)}function Zf(r){return N.setBackend(r)}function Jf(){return N.ready()}function ml(r,e,t=1){return N.registerBackend(r,e,t)}var eh=typeof Buffer<"u"&&(typeof Blob>"u"||typeof atob>"u"||typeof btoa>"u");function ib(r){return eh?Buffer.byteLength(r,"utf8"):new Blob([r]).size}function ub(r){if(eh)return Buffer.from(r).toString("base64");let e=new Uint8Array(r),t="";for(let n=0,o=e.length;n<o;n++)t+=String.fromCharCode(e[n]);return btoa(t)}function lb(r){if(eh){let n=Buffer.from(r,"base64");return n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength)}let e=atob(r),t=new Uint8Array(e.length);for(let n=0;n<e.length;++n)t.set([e.charCodeAt(n)],n);return t.buffer}function dl(r,e){let t={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy,weightsManifest:e};return r.signature!=null&&(t.signature=r.signature),r.userDefinedMetadata!=null&&(t.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(t.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(t.initializerSignature=r.initializerSignature),r.trainingConfig!=null&&(t.trainingConfig=r.trainingConfig),t}function cb(r,e,t){let n={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy};if(r.trainingConfig!=null&&(n.trainingConfig=r.trainingConfig),r.weightsManifest!=null){if(!e)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!t)throw new Error("modelJSON has weightsManifest but weightData is null");n.weightSpecs=e,n.weightData=t}return r.signature!=null&&(n.signature=r.signature),r.userDefinedMetadata!=null&&(n.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(n.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(n.initializerSignature=r.initializerSignature),n}async function fl(r,e){let t,n;return r.weightsManifest!=null&&([t,n]=await e(r.weightsManifest)),cb(r,t,n)}function vr(r){if(r.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:r.modelTopology==null?0:ib(JSON.stringify(r.modelTopology)),weightSpecsBytes:r.weightSpecs==null?0:ib(JSON.stringify(r.weightSpecs)),weightDataBytes:r.weightData==null?0:new It(r.weightData).byteLength}}function hl(r){let e=[];for(let t of r)e.push(...t.weights);return e}var vt=class r{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerSaveRouter(e){r.getInstance().saveRouters.push(e)}static registerLoadRouter(e){r.getInstance().loadRouters.push(e)}static getSaveHandlers(e){return r.getHandlers(e,"save")}static getLoadHandlers(e,t){return r.getHandlers(e,"load",t)}static getHandlers(e,t,n){let o=[];return(t==="load"?r.getInstance().loadRouters:r.getInstance().saveRouters).forEach(i=>{let u=i(e,n);u!==null&&o.push(u)}),o}};var th="tensorflowjs",rh=1,Vn="models_store",Zr="model_info_store";function pb(){if(!_().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");let r=typeof window>"u"?self:window,e=r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB||r.shimIndexedDB;if(e==null)throw new Error("The current browser does not appear to support IndexedDB.");return e}function nh(r){let e=r.result;e.createObjectStore(Vn,{keyPath:"modelPath"}),e.createObjectStore(Zr,{keyPath:"modelPath"})}var sr=class{constructor(e){if(this.indexedDB=pb(),e==null||!e)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=e}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,e)}async load(){return this.databaseAction(this.modelPath)}databaseAction(e,t){return new Promise((n,o)=>{let s=this.indexedDB.open(th,rh);s.onupgradeneeded=()=>nh(s),s.onsuccess=()=>{let i=s.result;if(t==null){let u=i.transaction(Vn,"readonly"),a=u.objectStore(Vn).get(this.modelPath);a.onsuccess=()=>{if(a.result==null)return i.close(),o(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));n(a.result.modelArtifacts)},a.onerror=c=>(i.close(),o(a.error)),u.oncomplete=()=>i.close()}else{t.weightData=It.join(t.weightData);let u=vr(t),l=i.transaction(Zr,"readwrite"),a=l.objectStore(Zr),c;try{c=a.put({modelPath:this.modelPath,modelArtifactsInfo:u})}catch(m){return o(m)}let p;c.onsuccess=()=>{p=i.transaction(Vn,"readwrite");let m=p.objectStore(Vn),d;try{d=m.put({modelPath:this.modelPath,modelArtifacts:t,modelArtifactsInfo:u})}catch(f){return o(f)}d.onsuccess=()=>n({modelArtifactsInfo:u}),d.onerror=f=>{a=l.objectStore(Zr);let h=a.delete(this.modelPath);h.onsuccess=()=>(i.close(),o(d.error)),h.onerror=g=>(i.close(),o(d.error))}},c.onerror=m=>(i.close(),o(c.error)),l.oncomplete=()=>{p==null?i.close():p.oncomplete=()=>i.close()}}},s.onerror=i=>o(s.error)})}};sr.URL_SCHEME="indexeddb://";var mb=r=>_().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(sr.URL_SCHEME)?Y2(r.slice(sr.URL_SCHEME.length)):null;vt.registerSaveRouter(mb);vt.registerLoadRouter(mb);function Y2(r){return new sr(r)}function Q2(r){return r.startsWith(sr.URL_SCHEME)?r.slice(sr.URL_SCHEME.length):r}var gl=class{constructor(){this.indexedDB=pb()}async listModels(){return new Promise((e,t)=>{let n=this.indexedDB.open(th,rh);n.onupgradeneeded=()=>nh(n),n.onsuccess=()=>{let o=n.result,s=o.transaction(Zr,"readonly"),u=s.objectStore(Zr).getAll();u.onsuccess=()=>{let l={};for(let a of u.result)l[a.modelPath]=a.modelArtifactsInfo;e(l)},u.onerror=l=>(o.close(),t(u.error)),s.oncomplete=()=>o.close()},n.onerror=o=>t(n.error)})}async removeModel(e){return e=Q2(e),new Promise((t,n)=>{let o=this.indexedDB.open(th,rh);o.onupgradeneeded=()=>nh(o),o.onsuccess=()=>{let s=o.result,i=s.transaction(Zr,"readwrite"),u=i.objectStore(Zr),l=u.get(e),a;l.onsuccess=()=>{if(l.result==null)return s.close(),n(new Error(`Cannot find model with path '${e}' in IndexedDB.`));{let c=u.delete(e),p=()=>{a=s.transaction(Vn,"readwrite");let d=a.objectStore(Vn).delete(e);d.onsuccess=()=>t(l.result.modelArtifactsInfo),d.onerror=f=>n(l.error)};c.onsuccess=p,c.onerror=m=>(p(),s.close(),n(l.error))}},l.onerror=c=>(s.close(),n(l.error)),i.oncomplete=()=>{a==null?s.close():a.oncomplete=()=>s.close()}},o.onerror=s=>n(o.error)})}};var Sr="/",rs="tensorflowjs_models",db="info",Z2="model_topology",J2="weight_specs",eN="weight_data",tN="model_metadata";function fb(r){return{info:[rs,r,db].join(Sr),topology:[rs,r,Z2].join(Sr),weightSpecs:[rs,r,J2].join(Sr),weightData:[rs,r,eN].join(Sr),modelMetadata:[rs,r,tN].join(Sr)}}function hb(r){for(let e of Object.values(r))window.localStorage.removeItem(e)}function rN(r){let e=r.split(Sr);if(e.length<3)throw new Error(`Invalid key format: ${r}`);return e.slice(1,e.length-1).join(Sr)}function nN(r){return r.startsWith(ar.URL_SCHEME)?r.slice(ar.URL_SCHEME.length):r}var ar=class{constructor(e){if(!_().getBool("IS_BROWSER")||typeof window>"u"||typeof window.localStorage>"u")throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,e==null||!e)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=e,this.keys=fb(this.modelPath)}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{let t=JSON.stringify(e.modelTopology),n=JSON.stringify(e.weightSpecs),o=vr(e),s=It.join(e.weightData);try{this.LS.setItem(this.keys.info,JSON.stringify(o)),this.LS.setItem(this.keys.topology,t),this.LS.setItem(this.keys.weightSpecs,n),this.LS.setItem(this.keys.weightData,ub(s));let i={format:e.format,generatedBy:e.generatedBy,convertedBy:e.convertedBy,signature:e.signature!=null?e.signature:void 0,userDefinedMetadata:e.userDefinedMetadata!=null?e.userDefinedMetadata:void 0,modelInitializer:e.modelInitializer!=null?e.modelInitializer:void 0,initializerSignature:e.initializerSignature!=null?e.initializerSignature:void 0,trainingConfig:e.trainingConfig!=null?e.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(i)),{modelArtifactsInfo:o}}catch{throw hb(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${o.modelTopologyBytes}, weightSpecsBytes=${o.weightSpecsBytes}, weightDataBytes=${o.weightDataBytes}.`)}}}async load(){let e=JSON.parse(this.LS.getItem(this.keys.info));if(e==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(e.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");let t={},n=JSON.parse(this.LS.getItem(this.keys.topology));if(n==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);t.modelTopology=n;let o=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(o==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);t.weightSpecs=o;let s=this.LS.getItem(this.keys.modelMetadata);if(s!=null){let u=JSON.parse(s);t.format=u.format,t.generatedBy=u.generatedBy,t.convertedBy=u.convertedBy,u.signature!=null&&(t.signature=u.signature),u.userDefinedMetadata!=null&&(t.userDefinedMetadata=u.userDefinedMetadata),u.modelInitializer!=null&&(t.modelInitializer=u.modelInitializer),u.initializerSignature!=null&&(t.initializerSignature=u.initializerSignature),u.trainingConfig!=null&&(t.trainingConfig=u.trainingConfig)}let i=this.LS.getItem(this.keys.weightData);if(i==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return t.weightData=lb(i),t}};ar.URL_SCHEME="localstorage://";var gb=r=>_().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(ar.URL_SCHEME)?oN(r.slice(ar.URL_SCHEME.length)):null;vt.registerSaveRouter(gb);vt.registerLoadRouter(gb);function oN(r){return new ar(r)}var xl=class{constructor(){E(_().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),E(typeof window>"u"||typeof window.localStorage<"u",()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){let e={},t=rs+Sr,n=Sr+db;for(let o=0;o<this.LS.length;++o){let s=this.LS.key(o);if(s.startsWith(t)&&s.endsWith(n)){let i=rN(s);e[i]=JSON.parse(this.LS.getItem(s))}}return e}async removeModel(e){e=nN(e);let t=fb(e);if(this.LS.getItem(t.info)==null)throw new Error(`Cannot find model at path '${e}'`);let n=JSON.parse(this.LS.getItem(t.info));return hb(t),n}};var xb="://",Ra=class r{constructor(){this.managers={}}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerManager(e,t){E(e!=null,()=>"scheme must not be undefined or null."),e.endsWith(xb)&&(e=e.slice(0,e.indexOf(xb))),E(e.length>0,()=>"scheme must not be an empty string.");let n=r.getInstance();E(n.managers[e]==null,()=>`A model store manager is already registered for scheme '${e}'.`),n.managers[e]=t}static getManager(e){let t=r.getInstance().managers[e];if(t==null)throw new Error(`Cannot find model manager for scheme '${e}'`);return t}static getSchemes(){return Object.keys(r.getInstance().managers)}};var oh=class{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(e,t){return fetch(e,t)}now(){return performance.now()}encode(e,t){if(t!=="utf-8"&&t!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${t}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(e)}decode(e,t){return new TextDecoder(t).decode(e)}setTimeoutCustom(e,t){if(typeof window>"u"||!_().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(e,t);return}this.functionRefs.push(e),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},t),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",n=>{if(n.source===window&&n.data.name===this.messageName){n.stopPropagation();let o=this.functionRefs[n.data.index];o(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}isTypedArray(e){return nl(e)}};if(_().get("IS_BROWSER")){_().setPlatform("browser",new oh);try{Ra.registerManager(ar.URL_SCHEME,new xl)}catch{}try{Ra.registerManager(sr.URL_SCHEME,new gl)}catch{}}var sN={importFetch:()=>bb()},sh;var ah=class{constructor(){this.util=yb(),this.textEncoder=new this.util.TextEncoder}fetch(e,t){return _().global.fetch!=null?_().global.fetch(e,t):(sh==null&&(sh=sN.importFetch()),sh(e,t))}now(){let e=process.hrtime();return e[0]*1e3+e[1]/1e6}encode(e,t){if(t!=="utf-8"&&t!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${t}`);return this.textEncoder.encode(e)}decode(e,t){return e.length===0?"":new this.util.TextDecoder(t).decode(e)}isTypedArray(e){return this.util.types.isFloat32Array(e)||this.util.types.isInt32Array(e)||this.util.types.isUint8Array(e)||this.util.types.isUint8ClampedArray(e)}};_().get("IS_NODE")&&!_().get("IS_BROWSER")&&_().setPlatform("node",new ah);function be(r,e="float32",t){return e=e||"float32",qt(r),new nr(r,e,t)}function aN(r,e){let t=F(r,"x","cast");if(!Sf(e))throw new Error(`Failed to cast to unknown dtype ${e}`);if(e==="string"&&t.dtype!=="string"||e!=="string"&&t.dtype==="string")throw new Error("Only strings can be casted to strings");let n={x:t},o={dtype:e};return N.runKernel(xr,n,o)}var At=M({cast_:aN});function iN(r){let t={x:F(r,"x","clone","string_or_numeric")};return N.runKernel(br,t)}var ns=M({clone_:iN});function Cb(r,e=!1){console.log(r.toString(e))}Xf();var uN={buffer:be,cast:At,clone:ns,print:Cb};Zx(uN);function lN(r,e){let t=F(r,"a","add"),n=F(e,"b","add");[t,n]=_e(t,n);let o={a:t,b:n};return N.runKernel("Add",o)}var re=M({add_:lN});function cN(r,e){let t=F(r,"a","floorDiv"),n=F(e,"b","floorDiv");[t,n]=_e(t,n);let o={a:t,b:n};return N.runKernel(Br,o)}var wb=M({floorDiv_:cN});function pN(r,e){let t=F(r,"a","div"),n=F(e,"b","div");if([t,n]=_e(t,n),t.dtype==="int32"&&n.dtype==="int32")return wb(t,n);let o={a:t,b:n},s={};return N.runKernel(No,o,s)}var Pe=M({div_:pN});function mN(r,e){let t=F(r,"a","mul"),n=F(e,"b","mul");[t,n]=_e(t,n);let o={a:t,b:n};return N.runKernel(Vr,o)}var Q=M({mul_:mN});function dN(r){let e=F(r,"x","abs");if(e.dtype==="complex64"){let t={x:e};return N.runKernel(gu,t)}else{let t={x:e};return N.runKernel("Abs",t)}}var Ib=M({abs_:dN});function fN(r,e,t,n,o="NHWC",s){let i=r[3],u=[...e,i],l=Sb(o);return zn(r,u,t,s,n,null,null,l)}function hN(r,e,t,n,o,s,i="channelsLast"){let[u,l]=Aa(e),a;if(i==="channelsLast")a=[u,l,r[3],r[3]];else if(i==="channelsFirst")a=[u,l,r[1],r[1]];else throw new Error(`Unknown dataFormat ${i}`);return zn(r,a,t,n,o,s,!1,i)}function gN(r,e,t,n,o,s,i="NDHWC"){let[u,l,a]=ih(e),c,p;if(i==="NDHWC")p="channelsLast",c=[u,l,a,r[4],r[4]];else if(i==="NCDHW")p="channelsFirst",c=[u,l,a,r[1],r[1]];else throw new Error(`Unknown dataFormat ${i}`);return vb(r,c,t,n,o,!1,p,s)}function zn(r,e,t,n,o,s,i=!1,u="channelsLast"){let[l,a,c,p]=[-1,-1,-1,-1];if(u==="channelsLast")[l,a,c,p]=r;else if(u==="channelsFirst")[l,p,a,c]=r;else throw new Error(`Unknown dataFormat ${u}`);let[m,d,,f]=e,[h,g]=Aa(t),[x,y]=Aa(n),w=ss(m,x),I=ss(d,y),{padInfo:S,outHeight:k,outWidth:R}=yN(o,a,c,h,g,w,I,s,u),A=i?f*p:f,D;return u==="channelsFirst"?D=[l,A,k,R]:u==="channelsLast"&&(D=[l,k,R,A]),{batchSize:l,dataFormat:u,inHeight:a,inWidth:c,inChannels:p,outHeight:k,outWidth:R,outChannels:A,padInfo:S,strideHeight:h,strideWidth:g,filterHeight:m,filterWidth:d,effectiveFilterHeight:w,effectiveFilterWidth:I,dilationHeight:x,dilationWidth:y,inShape:r,outShape:D,filterShape:e}}function vb(r,e,t,n,o,s=!1,i="channelsLast",u){let[l,a,c,p,m]=[-1,-1,-1,-1,-1];if(i==="channelsLast")[l,a,c,p,m]=r;else if(i==="channelsFirst")[l,m,a,c,p]=r;else throw new Error(`Unknown dataFormat ${i}`);let[d,f,h,,g]=e,[x,y,w]=ih(t),[I,S,k]=ih(n),R=ss(d,I),A=ss(f,S),D=ss(h,k),{padInfo:P,outDepth:L,outHeight:V,outWidth:Z}=CN(o,a,c,p,x,y,w,R,A,D,u),oe=s?g*m:g,ue;return i==="channelsFirst"?ue=[l,oe,L,V,Z]:i==="channelsLast"&&(ue=[l,L,V,Z,oe]),{batchSize:l,dataFormat:i,inDepth:a,inHeight:c,inWidth:p,inChannels:m,outDepth:L,outHeight:V,outWidth:Z,outChannels:oe,padInfo:P,strideDepth:x,strideHeight:y,strideWidth:w,filterDepth:d,filterHeight:f,filterWidth:h,effectiveFilterDepth:R,effectiveFilterHeight:A,effectiveFilterWidth:D,dilationDepth:I,dilationHeight:S,dilationWidth:k,inShape:r,outShape:ue,filterShape:e}}function xN(r,e,t,n,o){n==null&&(n=uh(r,e,t));let s=r[0],i=r[1],u=$a((s-e+2*n)/t+1,o),l=$a((i-e+2*n)/t+1,o);return[u,l]}function bN(r,e,t,n,o,s){o==null&&(o=uh(r,e[0],n[0]));let i=[0,0,0,t];for(let u=0;u<3;u++)r[u]+2*o>=e[u]&&(i[u]=$a((r[u]-e[u]+2*o)/n[u]+1,s));return i}function uh(r,e,t,n=1){let o=ss(e,n);return Math.floor((r[0]*(t-1)-t+o)/2)}function Aa(r){return typeof r=="number"?[r,r,r]:r.length===2?[r[0],r[1],1]:r}function ih(r){return typeof r=="number"?[r,r,r]:r}function ss(r,e){return e<=1?r:r+(r-1)*(e-1)}function yN(r,e,t,n,o,s,i,u,l){let a,c,p;if(typeof r=="number"){a={top:r,bottom:r,left:r,right:r,type:r===0?"VALID":"NUMBER"};let d=xN([e,t],s,n,r,u);c=d[0],p=d[1]}else if(r==="same"){c=Math.ceil(e/n),p=Math.ceil(t/o);let m=Math.max(0,(c-1)*n+s-e),d=Math.max(0,(p-1)*o+i-t),f=Math.floor(m/2),h=m-f,g=Math.floor(d/2),x=d-g;a={top:f,bottom:h,left:g,right:x,type:"SAME"}}else if(r==="valid")a={top:0,bottom:0,left:0,right:0,type:"VALID"},c=Math.ceil((e-s+1)/n),p=Math.ceil((t-i+1)/o);else if(typeof r=="object"){let m=l==="channelsLast"?r[1][0]:r[2][0],d=l==="channelsLast"?r[1][1]:r[2][1],f=l==="channelsLast"?r[2][0]:r[3][0],h=l==="channelsLast"?r[2][1]:r[3][1];a={top:m,bottom:d,left:f,right:h,type:m===0&&d===0&&f===0&&h===0?"VALID":"EXPLICIT"},c=$a((e-s+m+d)/n+1,u),p=$a((t-i+f+h)/o+1,u)}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:a,outHeight:c,outWidth:p}}function CN(r,e,t,n,o,s,i,u,l,a,c){let p,m,d,f;if(r==="valid"&&(r=0),typeof r=="number"){p={top:r,bottom:r,left:r,right:r,front:r,back:r,type:r===0?"VALID":"NUMBER"};let g=bN([e,t,n,1],[u,l,a],1,[o,s,i],r,c);m=g[0],d=g[1],f=g[2]}else if(r==="same"){m=Math.ceil(e/o),d=Math.ceil(t/s),f=Math.ceil(n/i);let h=(m-1)*o+u-e,g=(d-1)*s+l-t,x=(f-1)*i+a-n,y=Math.floor(h/2),w=h-y,I=Math.floor(g/2),S=g-I,k=Math.floor(x/2),R=x-k;p={top:I,bottom:S,left:k,right:R,front:y,back:w,type:"SAME"}}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:p,outDepth:m,outHeight:d,outWidth:f}}function $a(r,e){if(!e)return Math.trunc(r);switch(e){case"round":return Math.round(r);case"ceil":return Math.ceil(r);case"floor":return Math.floor(r);default:throw new Error(`Unknown roundingMode ${e}`)}}function Gn(r){let[e,t,n]=Aa(r);return e===1&&t===1&&n===1}function Hn(r,e){return Gn(r)||Gn(e)}function bl(r){return Aa(r).every(e=>e>0)}function Sb(r){if(r==="NHWC")return"channelsLast";if(r==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${r}`)}function $t(r,e,t){if(t!=null){if(typeof e=="string")throw Error(`Error in ${r}: pad must be an integer when using dimRoundingMode ${t} but got pad ${e}.`);if(typeof e=="number")E(Gs(e),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${t} but got pad ${e}.`);else if(typeof e=="object")e.forEach(n=>{n.forEach(o=>{E(Gs(o),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${t} but got pad ${o}.`)})});else throw Error(`Error in ${r}: Unknown padding parameter: ${e}`)}}function wN(r,e){let n={x:F(r,"x","reshape","string_or_numeric")},o={shape:e};return N.runKernel(Vo,n,o)}var te=M({reshape_:wN});function IN(r,e=0){E(r.length>=1,()=>"Pass at least one tensor to concat");let t=nb(r,"tensors","concat","string_or_numeric");if(t[0].dtype==="complex64"&&t.forEach(s=>{if(s.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${s.dtype}. `)}),t.length===1)return ns(t[0]);let n=t,o={axis:e};return N.runKernel(Eo,n,o)}var yl=M({concat_:IN});function vN(r,e,t=!1,n=!1){let o=F(r,"a","matMul"),s=F(e,"b","matMul");[o,s]=_e(o,s);let i={a:o,b:s},u={transposeA:t,transposeB:n};return N.runKernel(gn,i,u)}var Ft=M({matMul_:vN});function SN(r){let t={x:F(r,"x","sigmoid","float32")};return N.runKernel(Gr,t)}var _b=M({sigmoid_:SN});function _N(r,e,t){let n=F(r,"x","slice","string_or_numeric");if(n.rank===0)throw new Error("Slicing scalar is not possible");let o={x:n},s={begin:e,size:t};return N.runKernel(An,o,s)}var is=M({slice_:_N});function kN(r,e,t){let n=F(r,"x","bincount"),o=F(e,"weights","bincount");E(n.dtype==="int32",()=>`Error in bincount: input dtype must be int32, but got ${n.dtype}`),E(t>=0,()=>`size must be non-negative, but got ${t}.`),E(o.size===n.size||o.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${n.shape}, weights shape: ${o.shape}.`);let s={x:n,weights:o},i={size:t};return N.runKernel(xn,s,i)}var kb=M({bincount_:kN});function TN(r,e){let t=F(r,"broadcastTo","x"),n=t.shape;if(qt(e),e.length<t.rank)throw new Error(`broadcastTo(): shape.length=${e.length} < input.rank=${t.rank}.`);if(e.length>t.rank){let a=t.shape.slice();for(;a.length<e.length;)a.unshift(1);t=te(t,a)}let o=t.shape,s=Array.from(e);for(let a=e.length-1;a>=0;a--)if(o[a]===e[a])s[a]=1;else if(t.shape[a]!==1)throw new Error(`broadcastTo(): [${n}] cannot be broadcast to [${e}].`);if(s.map((a,c)=>a>1?c:-1).filter(a=>a>=0).length===0)return ns(t);let u={x:t},l={reps:s};return N.runKernel(yr,u,l)}var Kn=M({broadcastTo_:TN});function Cl(r,e,t){qt(r),t=t||Or(e);let n={shape:r,value:e,dtype:t};return N.runKernel(Fo,{},n)}function EN(r,e,t,n,o="NHWC",s=[1,1],i){let u=F(r,"x","conv2d","float32"),l=F(e,"filter","conv2d","float32"),a=u,c=!1;u.rank===3&&(c=!0,a=te(u,[1,u.shape[0],u.shape[1],u.shape[2]])),E(a.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${a.rank}.`),E(l.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${l.rank}.`),$t("conv2d",n,i);let p=o==="NHWC"?a.shape[3]:a.shape[1];E(p===l.shape[2],()=>`Error in conv2d: depth of input (${p}) must match input depth for filter ${l.shape[2]}.`),E(Hn(t,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${t} and dilations '${s}'`),E(bl(s),()=>"Error in conv2D: Dilated rates should be larger than 0."),E(bl(t),()=>"Error in conv2D: Strides should be larger than 0.");let m={x:a,filter:l},d={strides:t,pad:n,dataFormat:o,dilations:s,dimRoundingMode:i},f=N.runKernel(bn,m,d);return c?te(f,[f.shape[1],f.shape[2],f.shape[3]]):f}var Tb=M({conv2d_:EN});function NN(r,e,t,n,o,s="NHWC",i){E(r.length===e.rank,()=>`Length of inShape (${r.length}) and rank of dy (${e.rank}) must match`);let u=r,l=e,a=!1;e.rank===3&&(a=!0,l=te(e,[1,e.shape[0],e.shape[1],e.shape[2]]),u=[1,r[0],r[1],r[2]]),E(u.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${u.length}.`),E(l.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${l.rank}`),E(t.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${t.rank}`);let c=s==="NHWC"?u[3]:u[1],p=s==="NHWC"?l.shape[3]:l.shape[1];E(c===t.shape[2],()=>`Error in conv2dDerInput: depth of input (${c}) must match input depth for filter ${t.shape[2]}.`),E(p===t.shape[3],()=>`Error in conv2dDerInput: depth of output (${p}) must match output depth for filter ${t.shape[3]}.`),$t("conv2dDerInput",o,i);let m={dy:l,filter:t},d={strides:n,pad:o,dataFormat:s,dimRoundingMode:i,inputShape:u},f=N.runKernel(yn,m,d);return a?te(f,[f.shape[1],f.shape[2],f.shape[3]]):f}var Eb=M({conv2DBackpropInput_:NN});function RN(r,e,t,n,o="NHWC",s=[1,1],i){let u=F(r,"x","depthwiseConv2d","float32"),l=F(e,"filter","depthwiseConv2d","float32"),a=u,c=!1;u.rank===3&&(c=!0,a=te(u,[1,u.shape[0],u.shape[1],u.shape[2]])),E(a.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${a.rank}.`),E(l.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${l.rank}.`);let p=o==="NHWC"?a.shape[3]:a.shape[1];E(p===l.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${p}) must match the inChannels dimension in filter ${l.shape[2]}.`),$t("depthwiseConv2d",n,i);let m={x:a,filter:l},d={strides:t,pad:n,dataFormat:o,dilations:s,dimRoundingMode:i},f=N.runKernel(wn,m,d);return c?te(f,[f.shape[1],f.shape[2],f.shape[3]]):f}var Nb=M({depthwiseConv2d_:RN});var Ut={};Kt(Ut,{assertAndGetBroadcastShape:()=>Ke,getBroadcastDims:()=>Rb,getReductionAxes:()=>wl});function Rb(r,e){let t=r.length,n=[];for(let o=0;o<t;o++){let s=t-1-o,i=r[s]||1;(e[e.length-1-o]||1)>1&&i===1&&n.unshift(s)}return n}function wl(r,e){let t=[];for(let n=0;n<e.length;n++){let o=r[r.length-n-1],s=e.length-n-1,i=e[s];(o==null||o===1&&i>1)&&t.unshift(s)}return t}function Ke(r,e){let t=Math.max(r.length,e.length),n=new Array(t);for(let o=0;o<t;o++){let s=r[r.length-o-1];s==null&&(s=1);let i=e[e.length-o-1];if(i==null&&(i=1),s===1)n[t-o-1]=i;else if(i===1)n[t-o-1]=s;else if(s!==i){let u=`Operands could not be broadcast together with shapes ${r} and ${e}.`;throw Error(u)}else n[t-o-1]=s}return n}function AN(r,e,t){let n=F(e,"a","where"),o=F(t,"b","where"),s=F(r,"condition","where","bool"),i=Ke(Ke(s.shape,n.shape),o.shape),u=Kn(s,i),l=Kn(n,i),a=Kn(o,i),c={condition:u,t:l,e:a};return N.runKernel(Ko,c)}var lh=M({where_:AN});function $N(r){let t={x:F(r,"x","zerosLike")};return N.runKernel(Xo,t)}var ct=M({zerosLike_:$N});function FN(r,...e){let t=e.map((o,s)=>F(o,`tensors${s}`,"einsum")),n={equation:r};return N.runKernel(vu,t,n)}var us=M({einsum_:FN});function DN(r){let t={x:F(r,"x","elu","float32")};return N.runKernel("Elu",t)}var Ab=M({elu_:DN});function ch(r,e){for(let t=0;t<r.length;++t)if(r[r.length-t-1]!==e-1-t)return!1;return!0}function $b(r,e,t){let n=r.length+e.length,o=[],s=0,i=0;for(let u=0;u<n;u++)t.indexOf(u)===-1?o.push(r[s++]):o.push(e[i++]);return o}function MN(r,e){let t=[],n=r.length;for(let s=0;s<n;s++)e.indexOf(s)===-1&&t.push(r[s]);let o=e.map(s=>r[s]);return[t,o]}function PN(r,e){let t=e.map(n=>1);return $b(r,t,e)}function ON(r,e,t){E(ch(e,t),()=>`${r} supports only inner-most axes for now. Got axes ${e} and rank-${t} input.`)}function BN(r,e){if(ch(r,e))return null;let t=[];for(let n=0;n<e;++n)r.indexOf(n)===-1&&t.push(n);return r.forEach(n=>t.push(n)),t}function LN(r){return r.map((e,t)=>[t,e]).sort((e,t)=>e[1]-t[1]).map(e=>e[0])}function UN(r,e){let t=[];for(let n=e-r;n<e;++n)t.push(n);return t}function WN(r,e){let t=F(r,"base","pow"),n=F(e,"exp","pow");[t,n]=_e(t,n);let o={a:t,b:n};return N.runKernel("Pow",o)}var ph=M({pow_:WN});function ot(r,e){if((tt(r)&&e!=="string"||Array.isArray(r))&&e!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(e==="string"&&tt(r)&&!(r instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return or(r,[],[],e)}function VN(r){let t={x:F(r,"x","sqrt","float32")};return N.runKernel(zr,t)}var Qt=M({sqrt_:VN});function GN(r){let e=F(r,"x","square"),t={};return N.runKernel("Square",{x:e},t)}var Zt=M({square_:GN});function zN(r,e=null,t=!1){let n=F(r,"x","sum");n.dtype==="bool"&&(n=At(n,"int32"));let o={x:n},s={axis:e,keepDims:t};return N.runKernel("Sum",o,s)}var _r=M({sum_:zN});function HN(r,e=0){let t=F(r,"x","expandDims","string_or_numeric");E(e<=t.rank,()=>"Axis must be <= rank of the tensor");let n={input:t},o={dim:e};return N.runKernel(Ao,n,o)}var Fb=M({expandDims_:HN});function KN(r,e){let t=F(r,"x","tile","string_or_numeric");E(t.rank===e.length,()=>`Error in transpose: rank of input ${t.rank} must match length of reps ${e}.`);let n={x:t},o={reps:e};return N.runKernel(yr,n,o)}var Da=M({tile_:KN});function qN(r,e){let t=F(r,"a","greater","string_or_numeric"),n=F(e,"b","greater","string_or_numeric");[t,n]=_e(t,n),Ke(t.shape,n.shape);let o={a:t,b:n};return N.runKernel(Lr,o)}var mh=M({greater_:qN});function jN(r,e=.2){let n={x:F(r,"x","leakyRelu")},o={alpha:e};return N.runKernel(vn,n,o)}var Db=M({leakyRelu_:jN});function XN(r,e){let t=F(r,"a","lessEqual","string_or_numeric"),n=F(e,"b","lessEqual","string_or_numeric");[t,n]=_e(t,n),Ke(t.shape,n.shape);let o={a:t,b:n};return N.runKernel(Ur,o)}var Mb=M({lessEqual_:XN});function Pb(r,e){E(vo(r),()=>"The f passed in variableGrads(f) must be a function"),E(e==null||Array.isArray(e)&&e.every(a=>a instanceof wr),()=>"The varList passed in variableGrads(f, varList) must be an array of variables");let t=e!=null;if(!t){e=[];for(let a in N.registeredVariables)e.push(N.registeredVariables[a])}let n=t?e.filter(a=>!a.trainable):null,o=e.length;e=e.filter(a=>a.trainable),E(e.length>0,()=>`variableGrads() expects at least one of the input variables to be trainable, but none of the ${o} variables is trainable.`);let s=!0,{value:i,grads:u}=N.gradients(r,e,null,s);E(u.some(a=>a!=null),()=>"Cannot find a connection between any variable and the result of the loss function y=f(x). Please make sure the operations that use variables are inside the function f passed to minimize()."),E(i.rank===0,()=>`The f passed in variableGrads(f) must return a scalar, but it returned a rank-${i.rank} tensor`);let l={};return e.forEach((a,c)=>{u[c]!=null&&(l[a.name]=u[c])}),n?.forEach(a=>l[a.name]=null),{value:i,grads:l}}function kr(r){return N.customGrad(r)}function YN(r,e){let t=F(r,"a","sub"),n=F(e,"b","sub");[t,n]=_e(t,n);let o={a:t,b:n};return N.runKernel("Sub",o)}var pt=M({sub_:YN});function QN(r,e){let t=F(r,"a","maximum"),n=F(e,"b","maximum");[t,n]=_e(t,n),t.dtype==="bool"&&(t=At(t,"int32"),n=At(n,"int32")),Ke(t.shape,n.shape);let o={a:t,b:n};return N.runKernel(Wr,o)}var Ob=M({maximum_:QN});function ZN(r,e=null,t=!1){let o={x:F(r,"x","mean")},s={axis:e,keepDims:t};return N.runKernel(Sn,o,s)}var dh=M({mean_:ZN});function Ma(r,e="float32"){if(qt(r),e==="complex64"){let n=Ma(r,"float32"),o=Ma(r,"float32");return ob(n,o)}let t=_o(ve(r),e);return N.makeTensor(t,r,e)}function JN(r,e){let t=F(r,"x","prelu"),n=F(e,"alpha","prelu"),o={x:t,alpha:n};return N.runKernel(En,o)}var Bb=M({prelu_:JN});function fh(r,e,t=1,n="float32"){if(t===0)throw new Error("Cannot have a step of zero");let o={start:r,stop:e,step:t,dtype:n};return N.runKernel(Uo,{},o)}function eR(r){let t={x:F(r,"x","relu")};return N.runKernel(Wo,t)}var Lb=M({relu_:eR});function tR(r){let t={x:F(r,"x","relu6")};return N.runKernel(Go,t)}var Ub=M({relu6_:tR});function rR(r){let t={x:F(r,"x","round")};return N.runKernel(zo,t)}var Wb=M({round_:rR});function nR(r,e=-1){let t=F(r,"logits","softmax","float32");if(e===-1&&(e=t.rank-1),e!==t.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${t.rank} and dim was ${e}`);let n={logits:t},o={dim:e};return N.runKernel($n,n,o)}var hh=M({softmax_:nR});function oR(r,e,t=0){let o={x:F(r,"x","split")},s={numOrSizeSplits:e,axis:t};return N.runKernel(qo,o,s)}var Vb=M({split_:oR});function sR(r,e=0){let n={x:F(r,"x","step")},o={alpha:e};return N.runKernel(Dn,n,o)}var Gb=M({step_:sR});function qe(r,e){dn(r);let t=Ir(r,e);if(t.length!==1)throw new Error("tensor1d() requires values to be a flat/TypedArray");return or(r,null,t,e)}function gh(r,e,t){if(dn(r),e!=null&&e.length!==2)throw new Error("tensor2d() requires shape to have two numbers");let n=Ir(r,t);if(n.length!==2&&n.length!==1)throw new Error("tensor2d() requires values to be number[][] or flat/TypedArray");if(n.length===1&&e==null)throw new Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return or(r,e,n,t)}function xh(r,e,t){if(dn(r),e!=null&&e.length!==4)throw new Error("tensor4d() requires shape to have four numbers");let n=Ir(r,t);if(n.length!==4&&n.length!==1)throw new Error("tensor4d() requires values to be number[][][][] or flat/TypedArray");if(n.length===1&&e==null)throw new Error("tensor4d() requires shape to be provided when `values` are a flat array");return or(r,e,n,t)}var cs={};Kt(cs,{calculateShapes:()=>Hb,validateInput:()=>zb,validateUpdateShape:()=>bh});function bh(r,e,t){let n=e.rank>1?e.shape[e.rank-1]:1,o=e.rank>1?e.rank-1:1,s=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${t.shape}, indices.shape: ${e.shape}, shape: ${r}, sliceDim: ${n}, and batchDim: ${o}.`;if(t.rank<o)throw new Error(s+` update.rank < ${o}. `);if(r.length<n+(t.rank-o))throw new Error(s+` Output shape length < ${n+(t.rank-o)}`);if(t.rank!==o+r.length-n)throw new Error(s+` update.rank != ${o+r.length-n}`);for(let i=0;i<o;++i)if(t.shape[i]!==e.shape[i])throw new Error(s+` updates.shape[${i}] (${t.shape[i]}) != indices.shape[${i}] (${e.shape[i]}).`);for(let i=0;i<t.rank-o;++i)if(t.shape[i+o]!==r[i+n])throw new Error(s+` updates.shape[${i+o}] (${t.shape[i+o]}) != shape[${i+o}] (${r[i+o]})`)}function zb(r,e,t){if(e.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${e.rank}.`);if(r.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${r.rank}.`);if(e.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${e.dtype}`);if(t.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${t}`);if(t.length===0){if(e.size===0)throw new Error(`Indices specified for empty output. indices shape: ${e.shape}`);if(r.size===0)throw new Error(`Updates specified for empty output. updates shape: ${r.shape}`)}bh(t,e,r)}function Hb(r,e,t){let n=e.shape.length,o=n>1?e.shape[n-1]:1,s=t.length,i=1;for(let p=o;p<s;++p)i*=t[p];let u=o<1?1:o,l=ve(e.shape)/u,a=[...rr(t.slice(0,o)),1],c=ve(t);return{sliceRank:o,numUpdates:l,sliceSize:i,strides:a,outputSize:c}}function Kb(r,e){let t=[];for(let s=0;s<e.length;s++)e[s]&&t.push(s);let n=be(r,"int32"),o=be([t.length,r.length],"int32");for(let s=0;s<t.length;s++){let i=n.indexToLoc(t[s]),u=s*r.length;o.values.set(i,u)}return o.toTensor()}var Pa={};Kt(Pa,{conv2d:()=>jb,depthwiseConv2d:()=>Qb,matMul:()=>Zb});function aR(r,e,t,n,o,s="NHWC",i){let u=r;r.rank===3&&(u=te(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let l=e;l.rank===3&&(l=te(e,[1,e.shape[0],e.shape[1],e.shape[2]])),E(u.rank===4,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${u.shape}.`),E(l.rank===4,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${l.shape}.`),E(t.length===4,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${t}.`);let a=s==="NHWC"?u.shape[3]:u.shape[1],c=s==="NHWC"?l.shape[3]:l.shape[1];E(a===t[2],()=>`Error in conv2dDerFilter: depth of input ${a}) must match input depth in filter (${t[2]}.`),E(c===t[3],()=>`Error in conv2dDerFilter: depth of dy (${c}) must match output depth for filter (${t[3]}).`),$t("conv2dDerFilter",o,i);let p={x:u,dy:l},m={strides:n,pad:o,dataFormat:s,dimRoundingMode:i,filterShape:t};return N.runKernel(xu,p,m)}var qb=M({conv2DBackpropFilter_:aR});function qn(r,e,t){if(t==null||t==="linear")return r;if(t==="relu")return Q(r,Gb(e));throw new Error(`Cannot compute gradient for fused activation ${t}.`)}function jn(r,e){let t=e,n=wl(r.shape,e.shape);return n.length>0&&(t=_r(t,n)),te(t,r.shape)}function Xn(r,e,t,n){if(e==="linear")return r;if(e==="relu")return Lb(r);if(e==="elu")return Ab(r);if(e==="relu6")return Ub(r);if(e==="prelu")return Bb(r,t);if(e==="leakyrelu")return Db(r,n);if(e==="sigmoid")return _b(r);throw new Error(`Unknown fused activation ${e}.`)}var Yn=(r,e)=>!(r>0)||e==="linear";function iR({x:r,filter:e,strides:t,pad:n,dataFormat:o="NHWC",dilations:s=[1,1],dimRoundingMode:i,bias:u,activation:l="linear",preluActivationWeights:a,leakyreluAlpha:c}){if(l=l||"linear",Yn(N.state.gradientDepth,l)===!1){E(o==="NHWC",()=>`Error in fused conv2d: got dataFormat of ${o} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let k=Tb(r,e,t,n,o,s,i);return u!=null&&(k=re(k,u)),Xn(k,l,a,c)}let p=F(r,"x","conv2d","float32"),m=F(e,"filter","conv2d","float32"),d=p,f=!1;p.rank===3&&(f=!0,d=te(p,[1,p.shape[0],p.shape[1],p.shape[2]])),E(d.rank===4,()=>`Error in fused conv2d: input must be rank 4, but got rank ${d.rank}.`),E(m.rank===4,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${m.rank}.`),$t("fused conv2d",n,i);let h=o==="NHWC"?d.shape[3]:d.shape[1];E(m.shape[2]===h,()=>`Error in conv2d: depth of input (${h}) must match input depth for filter ${m.shape[2]}.`),E(Hn(t,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${t} and dilations '${s}'`);let g=zn(d.shape,m.shape,t,s,n,i),x;u!=null&&(x=F(u,"bias","fused conv2d"),[x]=_e(x,p),o==="NHWC"?Ke(g.outShape,x.shape):(E(x.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${x.shape.length}.`),E(x.shape.length===0||x.shape[0]===g.outChannels||x.shape[0]===1,()=>`Error in fused conv2d: bias shape (${x.shape}) is not compatible with the number of output channels (${g.outChannels})`)));let y;if(a!=null){let k=a.shape;if(E(k.length<=1||k.length===3,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${k.length}.`),k.length===1)E(k[0]===1||k[0]===g.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${k}) is not compatible with the number of output channels (${g.outChannels}).`);else if(k.length===3)try{Ke(k,g.outShape)}catch{let A=`Error in fused conv2d: PReLU activation weights (${k}) is not compatible with the output shape of the conv2d (${g.outShape}).`;throw Error(A)}y=F(a,"prelu weights","fused conv2d")}let w=(k,R)=>{E(o==="NHWC",()=>`Error in gradient of fused conv2D: got dataFormat of ${o} but only NHWC is currently supported.`);let[A,D,P,L]=R,V=qn(k,P,l);E(Gn(s),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);let Z=Eb(D.shape,V,A,t,n),oe=qb(D,V,A.shape,t,n),ue=[Z,oe];if(L!=null){let he=jn(L,V);ue.push(he)}return ue},I={x:d,filter:m,bias:x,preluActivationWeights:y},S={strides:t,pad:n,dataFormat:o,dilations:s,dimRoundingMode:i,activation:l,leakyreluAlpha:c};return u==null?kr((R,A,D)=>{let P=N.runKernel(Kr,I,S);return D([A,R,P]),f&&(P=te(P,[P.shape[1],P.shape[2],P.shape[3]])),{value:P,gradFunc:w}})(d,m):kr((R,A,D,P)=>{let L=N.runKernel(Kr,I,S);return P([A,R,L,D]),f&&(L=te(L,[L.shape[1],L.shape[2],L.shape[3]])),{value:L,gradFunc:w}})(d,m,x)}var jb=M({fusedConv2d_:iR});function uR(r,e,t,n,o,s=[1,1],i){let u=r;r.rank===3&&(u=te(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let l=e;l.rank===3&&(l=te(e,[1,e.shape[0],e.shape[1],e.shape[2]]));let a={x:u,dy:l},c={strides:n,pad:o,dimRoundingMode:i,dilations:s,filterShape:t};return N.runKernel(Cu,a,c)}var Xb=M({depthwiseConv2dNativeBackpropFilter_:uR});function lR(r,e,t,n,o,s=[1,1],i){let u=e,l=!1;e.rank===3&&(l=!0,u=te(e,[1,e.shape[0],e.shape[1],e.shape[2]]));let a={dy:u,filter:t},c={strides:n,pad:o,dimRoundingMode:i,dilations:s,inputShape:r},p=N.runKernel(wu,a,c);return l?te(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var Yb=M({depthwiseConv2dNativeBackpropInput_:lR});function cR({x:r,filter:e,strides:t,pad:n,dataFormat:o="NHWC",dilations:s=[1,1],dimRoundingMode:i,bias:u,activation:l="linear",preluActivationWeights:a,leakyreluAlpha:c}){if(Yn(N.state.gradientDepth,l)===!1){let S=Nb(r,e,t,n,o,s,i);return u!=null&&(S=re(S,u)),Xn(S,l,a,c)}let p=F(r,"x","depthwiseConv2d","float32"),m=F(e,"filter","depthwiseConv2d","float32"),d=p,f=!1;p.rank===3&&(f=!0,d=te(p,[1,p.shape[0],p.shape[1],p.shape[2]])),E(d.rank===4,()=>`Error in fused depthwiseConv2d: input must be rank 4, but got rank ${d.rank}.`),E(m.rank===4,()=>`Error in fused depthwiseConv2d: filter must be rank 4, but got rank ${m.rank}.`),E(d.shape[3]===m.shape[2],()=>`Error in fused depthwiseConv2d: number of input channels (${d.shape[3]}) must match the inChannels dimension in filter ${m.shape[2]}.`),s==null&&(s=[1,1]),E(Hn(t,s),()=>`Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides ${t} and dilations '${s}'`),$t("fused depthwiseConv2d",n,i);let h=zn(d.shape,m.shape,t,s,n,i,!0),g;u!=null&&(g=F(u,"bias","fused conv2d"),[g]=_e(g,p),Ke(h.outShape,g.shape));let x;a!=null&&(x=F(a,"prelu weights","fused depthwiseConv2d"));let y=(S,k)=>{E(Gn(s),()=>`Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '${s}'`);let[R,A,D,P]=k,L=qn(S,D,l),V=Yb(A.shape,L,R,t,n,s,i),Z=Xb(A,L,R.shape,t,n,s,i);if(P!=null){let oe=jn(g,L);return[V,Z,oe]}return[V,Z]},w={x:d,filter:m,bias:g,preluActivationWeights:x},I={strides:t,pad:n,dataFormat:o,dilations:s,dimRoundingMode:i,activation:l,leakyreluAlpha:c};return u==null?kr((k,R,A)=>{let D=N.runKernel(qr,w,I);return A([R,k,D]),f&&(D=te(D,[D.shape[1],D.shape[2],D.shape[3]])),{value:D,gradFunc:y}})(d,m):kr((k,R,A,D)=>{let P=N.runKernel(qr,w,I);return D([R,k,P,A]),f&&(P=te(P,[P.shape[1],P.shape[2],P.shape[3]])),{value:P,gradFunc:y}})(d,m,g)}var Qb=M({fusedDepthwiseConv2d_:cR});function pR({a:r,b:e,transposeA:t=!1,transposeB:n=!1,bias:o,activation:s="linear",preluActivationWeights:i,leakyreluAlpha:u=.2}){if(Yn(N.state.gradientDepth,s)===!1){let L=Ft(r,e,t,n);return o!=null&&(L=re(L,o)),Xn(L,s,i,u)}let l=F(r,"a","fused matMul"),a=F(e,"b","fused matMul");[l,a]=_e(l,a);let c=t?l.shape[l.rank-2]:l.shape[l.rank-1],p=n?a.shape[a.rank-1]:a.shape[a.rank-2],m=t?l.shape[l.rank-1]:l.shape[l.rank-2],d=n?a.shape[a.rank-2]:a.shape[a.rank-1],f=l.shape.slice(0,-2),h=a.shape.slice(0,-2),g=ve(f),x=ve(h);E(c===p,()=>`Error in fused matMul: inner shapes (${c}) and (${p}) of Tensors with shapes ${l.shape} and ${a.shape} and transposeA=${t} and transposeB=${n} must match.`);let w=Ke(l.shape.slice(0,-2),a.shape.slice(0,-2)).concat([m,d]),I=t?te(l,[g,c,m]):te(l,[g,m,c]),S=n?te(a,[x,d,p]):te(a,[x,p,d]),k;o!=null&&(k=F(o,"bias","fused matMul"),[k]=_e(k,l),Ke(w,k.shape));let R;i!=null&&(R=F(i,"prelu weights","fused matMul"));let A=(L,V)=>{let[Z,oe,ue,he]=V,ne=qn(te(L,ue.shape),ue,s),ge,Fe;if(!t&&!n?(ge=Ft(ne,oe,!1,!0),Fe=Ft(Z,ne,!0,!1)):!t&&n?(ge=Ft(ne,oe,!1,!1),Fe=Ft(ne,Z,!0,!1)):t&&!n?(ge=Ft(oe,ne,!1,!0),Fe=Ft(Z,ne,!1,!1)):(ge=Ft(oe,ne,!0,!0),Fe=Ft(ne,Z,!0,!0)),o!=null){let Ve=jn(he,ne);return[ge,Fe,Ve]}else return[ge,Fe]},D={a:I,b:S,bias:k,preluActivationWeights:R},P={transposeA:t,transposeB:n,activation:s,leakyreluAlpha:u};return o==null?kr((V,Z,oe)=>{let ue=N.runKernel(Hr,D,P);return oe([V,Z,ue]),{value:te(ue,w),gradFunc:A}})(I,S):kr((V,Z,oe,ue)=>{let he=N.runKernel(Hr,D,P);return ue([V,Z,he,oe]),{value:te(he,w),gradFunc:A}})(I,S,k)}var Zb=M({fusedMatMul_:pR});function mR(r,e,t,n,o="bilinear",s=0){let i=F(r,"image","cropAndResize"),u=F(e,"boxes","cropAndResize","float32"),l=F(t,"boxInd","cropAndResize","int32"),a=u.shape[0];E(i.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${i.rank}.`),E(u.rank===2&&u.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${a},4] but had shape ${u.shape}.`),E(l.rank===1&&l.shape[0]===a,()=>`Error in cropAndResize: boxInd must be have size [${a}] but had shape ${u.shape}.`),E(n.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${n.length}.`),E(n[0]>=1&&n[1]>=1,()=>`cropSize must be atleast [1,1], but was ${n}`),E(o==="bilinear"||o==="nearest",()=>`method must be bilinear or nearest, but was ${o}`);let c={image:i,boxes:u,boxInd:l},p={method:o,extrapolationValue:s,cropSize:n};return N.runKernel(Cn,c,p)}var Jb=M({cropAndResize_:mR});function dR(r){let e=F(r,"image","flipLeftRight","float32");E(e.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${e.rank}.`);let t={image:e};return N.runKernel(In,t,{})}var ey=M({flipLeftRight_:dR});function fR(r){let e=F(r,"image","grayscaleToRGB"),t=e.rank-1,n=e.shape[t];E(e.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${e.rank}.`),E(n===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${n}.`);let o=new Array(e.rank);return o.fill(1,0,t),o[t]=3,Da(e,o)}var ty=M({grayscaleToRGB_:fR});function hR(r){let e=F(r,"image","RGBToGrayscale"),t=e.rank-1,n=e.shape[t];E(e.rank>=2,()=>`Error in RGBToGrayscale: images must be at least rank 2, but got rank ${e.rank}.`),E(n===3,()=>`Error in RGBToGrayscale: last dimension of an RGB image should be size 3, but got size ${n}.`);let o=e.dtype,s=At(e,"float32"),i=qe([.2989,.587,.114]),u;switch(e.rank){case 2:u=us("ij,j->i",s,i);break;case 3:u=us("ijk,k->ij",s,i);break;case 4:u=us("ijkl,l->ijk",s,i);break;case 5:u=us("ijklm,m->ijkl",s,i);break;case 6:u=us("ijklmn,n->ijklm",s,i);break;default:throw new Error("Not a valid tensor rank.")}return u=Fb(u,-1),At(u,o)}var ry=M({rgbToGrayscale_:hR});function gR(r,e,t=0,n=.5){let o=F(r,"image","rotateWithOffset","float32");E(o.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${o.rank}.`);let s={image:o},i={radians:e,fillValue:t,center:n};return N.runKernel(Mn,s,i)}var ny=M({rotateWithOffset_:gR});function Wt(r,e,t,n,o,s){n==null&&(n=.5),o==null&&(o=Number.NEGATIVE_INFINITY),s==null&&(s=0);let i=r.shape[0];return t=Math.min(t,i),E(0<=n&&n<=1,()=>`iouThreshold must be in [0, 1], but was '${n}'`),E(r.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${r.rank}'`),E(r.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${r.shape[1]}`),E(e.rank===1,()=>"scores must be a 1D tensor"),E(e.shape[0]===i,()=>`scores has incompatible shape with boxes. Expected ${i}, but was ${e.shape[0]}`),E(0<=s&&s<=1,()=>`softNmsSigma must be in [0, 1], but was '${s}'`),{maxOutputSize:t,iouThreshold:n,scoreThreshold:o,softNmsSigma:s}}function xR(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY){let s=F(r,"boxes","nonMaxSuppression","float32"),i=F(e,"scores","nonMaxSuppression","float32"),u=Wt(s,i,t,n,o);t=u.maxOutputSize,n=u.iouThreshold,o=u.scoreThreshold;let l={maxOutputSize:t,iouThreshold:n,scoreThreshold:o};return N.runKernel(_n,{boxes:s,scores:i},l)}var oy=M({nonMaxSuppression_:xR});function sy(r,e,t){let n=bR(r,e,t),o=n<0?-(n+1):n;r.splice(o,0,e)}function bR(r,e,t){return CR(r,e,t||yR)}function yR(r,e){return r>e?1:r<e?-1:0}function CR(r,e,t){let n=0,o=r.length,s=0,i=!1;for(;n<o;){s=n+(o-n>>>1);let u=t(e,r[s]);u>0?n=s+1:(o=s,i=!u)}return i?n:-n-1}function Sl(r,e,t,n,o){return yh(r,e,t,n,o,0)}function _l(r,e,t,n,o,s){return yh(r,e,t,n,o,0,!1,s,!0)}function kl(r,e,t,n,o,s){return yh(r,e,t,n,o,s,!0)}function yh(r,e,t,n,o,s,i=!1,u=!1,l=!1){let a=[];for(let g=0;g<e.length;g++)e[g]>o&&a.push({score:e[g],boxIndex:g,suppressBeginIndex:0});a.sort(ay);let c=s>0?-.5/s:0,p=[],m=[];for(;p.length<t&&a.length>0;){let g=a.pop(),{score:x,boxIndex:y,suppressBeginIndex:w}=g;if(x<o)break;let I=!1;for(let S=p.length-1;S>=w;--S){let k=wR(r,y,p[S]);if(k>=n){I=!0;break}if(g.score=g.score*IR(n,c,k),g.score<=o)break}g.suppressBeginIndex=p.length,I||(g.score===x?(p.push(y),m.push(g.score)):g.score>o&&sy(a,g,ay))}let d=p.length,f=t-d;u&&f>0&&(p.push(...new Array(f).fill(0)),m.push(...new Array(f).fill(0)));let h={selectedIndices:p};return i&&(h.selectedScores=m),l&&(h.validOutputs=d),h}function wR(r,e,t){let n=r.subarray(e*4,e*4+4),o=r.subarray(t*4,t*4+4),s=Math.min(n[0],n[2]),i=Math.min(n[1],n[3]),u=Math.max(n[0],n[2]),l=Math.max(n[1],n[3]),a=Math.min(o[0],o[2]),c=Math.min(o[1],o[3]),p=Math.max(o[0],o[2]),m=Math.max(o[1],o[3]),d=(u-s)*(l-i),f=(p-a)*(m-c);if(d<=0||f<=0)return 0;let h=Math.max(s,a),g=Math.max(i,c),x=Math.min(u,p),y=Math.min(l,m),w=Math.max(x-h,0)*Math.max(y-g,0);return w/(d+f-w)}function IR(r,e,t){let n=Math.exp(e*t*t);return t<=r?n:0}function ay(r,e){return r.score-e.score||r.score===e.score&&e.boxIndex-r.boxIndex}async function vR(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY){let s=F(r,"boxes","nonMaxSuppressionAsync"),i=F(e,"scores","nonMaxSuppressionAsync"),u=Wt(s,i,t,n,o);t=u.maxOutputSize,n=u.iouThreshold,o=u.scoreThreshold;let l=await Promise.all([s.data(),i.data()]),a=l[0],c=l[1],{selectedIndices:p}=Sl(a,c,t,n,o);return s!==r&&s.dispose(),i!==e&&i.dispose(),qe(p,"int32")}var iy=vR;function SR(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY,s=0){let i=F(r,"boxes","nonMaxSuppression"),u=F(e,"scores","nonMaxSuppression"),l=Wt(i,u,t,n,o,s);t=l.maxOutputSize,n=l.iouThreshold,o=l.scoreThreshold,s=l.softNmsSigma;let a={boxes:i,scores:u},c={maxOutputSize:t,iouThreshold:n,scoreThreshold:o,softNmsSigma:s},p=N.runKernel(Tn,a,c);return{selectedIndices:p[0],selectedScores:p[1]}}var uy=M({nonMaxSuppressionWithScore_:SR});async function _R(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY,s=0){let i=F(r,"boxes","nonMaxSuppressionAsync"),u=F(e,"scores","nonMaxSuppressionAsync"),l=Wt(i,u,t,n,o,s);t=l.maxOutputSize,n=l.iouThreshold,o=l.scoreThreshold,s=l.softNmsSigma;let a=await Promise.all([i.data(),u.data()]),c=a[0],p=a[1],{selectedIndices:m,selectedScores:d}=kl(c,p,t,n,o,s);return i!==r&&i.dispose(),u!==e&&u.dispose(),{selectedIndices:qe(m,"int32"),selectedScores:qe(d)}}var ly=_R;function kR(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY,s=!1){let i=F(r,"boxes","nonMaxSuppression"),u=F(e,"scores","nonMaxSuppression"),l=Wt(i,u,t,n,o,null),a=l.maxOutputSize,c=l.iouThreshold,p=l.scoreThreshold,m={boxes:i,scores:u},d={maxOutputSize:a,iouThreshold:c,scoreThreshold:p,padToMaxOutputSize:s},f=N.runKernel(kn,m,d);return{selectedIndices:f[0],validOutputs:f[1]}}var cy=M({nonMaxSuppressionPadded_:kR});async function TR(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY,s=!1){let i=F(r,"boxes","nonMaxSuppressionAsync"),u=F(e,"scores","nonMaxSuppressionAsync"),l=Wt(i,u,t,n,o,null),a=l.maxOutputSize,c=l.iouThreshold,p=l.scoreThreshold,[m,d]=await Promise.all([i.data(),u.data()]),{selectedIndices:f,validOutputs:h}=_l(m,d,a,c,p,s);return i!==r&&i.dispose(),u!==e&&u.dispose(),{selectedIndices:qe(f,"int32"),validOutputs:ot(h,"int32")}}var py=TR;function ER(r,e,t=!1,n=!1){let o=F(r,"images","resizeBilinear");E(o.rank===3||o.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${o.rank}.`),E(e.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${e}.`),E(n===!1||t===!1,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let s=o,i=!1;o.rank===3&&(i=!0,s=te(o,[1,o.shape[0],o.shape[1],o.shape[2]]));let[]=e,u={images:s},l={alignCorners:t,halfPixelCenters:n,size:e},a=N.runKernel(Rn,u,l);return i?te(a,[a.shape[1],a.shape[2],a.shape[3]]):a}var my=M({resizeBilinear_:ER});function NR(r,e,t=!1,n=!1){let o=F(r,"images","resizeNearestNeighbor");E(o.rank===3||o.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${o.rank}.`),E(e.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${e}.`),E(o.dtype==="float32"||o.dtype==="int32",()=>"`images` must have `int32` or `float32` as dtype"),E(n===!1||t===!1,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let s=o,i=!1;o.rank===3&&(i=!0,s=te(o,[1,o.shape[0],o.shape[1],o.shape[2]]));let[]=e,u={images:s},l={alignCorners:t,halfPixelCenters:n,size:e},a=N.runKernel(Nn,u,l);return i?te(a,[a.shape[1],a.shape[2],a.shape[3]]):a}var dy=M({resizeNearestNeighbor_:NR});function RR(r,e="binary",t=!1,n=.5){let o=F(r,"image","threshold"),s=.2989,i=.587,u=.114,l=o.shape[0]*o.shape[1],a=Q(qe([n]),255),c,p,m,d;if(E(o.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${o.rank}.`),E(o.shape[2]===3||o.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${o.shape[2]}.`),E(o.dtype==="int32"||o.dtype==="float32",()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${o.dtype}.`),E(e==="otsu"||e==="binary",()=>`Method must be binary or otsu, but was ${e}`),o.shape[2]===3){[c,p,m]=Vb(o,[1,1,1],-1);let g=Q(c,s),x=Q(p,i),y=Q(m,u);d=re(re(g,x),y)}else d=r;if(e==="otsu"){let g=kb(At(Wb(d),"int32"),Na([]),256);a=AR(g,l)}let f=t?Mb(d,a):mh(d,a);return At(Q(f,255),"int32")}function AR(r,e){let t=qe([-1]),n=qe([0]),o=qe([0]),s,i,u,l,a,c;for(let p=0;p<r.size-1;p++){s=is(r,0,p+1),i=is(r,p+1),a=Pe(_r(s),e),c=Pe(_r(i),e);let m=_r(Q(s,fh(0,s.size)));u=Pe(m,_r(s));let d=Cl(i.shape,s.size),f=re(fh(0,i.size),d),h=Q(i,f);l=Pe(_r(h),_r(i));let g=pt(u,l),x=pt(u,l),y=Q(a,c);o=Q(Q(y,g),x);let w=mh(o,n);n=lh(w,o,n),t=lh(w,qe([p]),t)}return t}var fy=M({threshold_:RR});function $R(r,e,t="nearest",n="constant",o=0,s){let i=F(r,"image","transform","float32"),u=F(e,"transforms","transform","float32");E(i.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${i.rank}.`),E(u.rank===2&&(u.shape[0]===i.shape[0]||u.shape[0]===1)&&u.shape[1]===8,()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),E(s==null||s.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${s}.`);let l={image:i,transforms:u},a={interpolation:t,fillMode:n,fillValue:o,outputShape:s};return N.runKernel(Fn,l,a)}var hy=M({transform_:$R});var gy={flipLeftRight:ey,grayscaleToRGB:ty,resizeNearestNeighbor:dy,resizeBilinear:my,rgbToGrayscale:ry,rotateWithOffset:ny,cropAndResize:Jb,nonMaxSuppression:oy,nonMaxSuppressionAsync:iy,nonMaxSuppressionWithScore:uy,nonMaxSuppressionWithScoreAsync:ly,nonMaxSuppressionPadded:cy,nonMaxSuppressionPaddedAsync:py,threshold:fy,transform:hy};var FR=new Map,DR=new Map,Tl=class{getClassName(){return this.constructor.className}static fromConfig(e,t){return new e(t)}},Ch=class r{constructor(){this.classNameMap={}}static getMap(){return r.instance==null&&(r.instance=new r),r.instance}static register(e){r.getMap().classNameMap[e.className]=[e,e.fromConfig]}};function xy(r,e,t){E(r.className!=null,()=>"Class being registered does not have the static className property defined."),E(typeof r.className=="string",()=>"className is required to be a string, but got type "+typeof r.className),E(r.className.length>0,()=>"Class being registered has an empty-string as its className, which is disallowed."),typeof e>"u"&&(e="Custom"),typeof t>"u"&&(t=r.className);let n=t,o=e+">"+n;return Ch.register(r),FR.set(o,r),DR.set(r,o),r}var mt=class extends Tl{minimize(e,t=!1,n){let{value:o,grads:s}=this.computeGradients(e,n);if(n!=null){let i=n.map(u=>({name:u.name,tensor:s[u.name]}));this.applyGradients(i)}else this.applyGradients(s);return Ge(s),t?o:(o.dispose(),null)}get iterations(){return this.iterations_==null&&(this.iterations_=0),this.iterations_}incrementIterations(){this.iterations_=this.iterations+1}computeGradients(e,t){return Pb(e,t)}dispose(){this.iterations_!=null&&Ge(this.iterations_)}async saveIterations(){return this.iterations_==null&&(this.iterations_=0),{name:"iter",tensor:ot(this.iterations_,"int32")}}async getWeights(){throw new Error("getWeights() is not implemented for this optimizer yet.")}async setWeights(e){throw new Error(`setWeights() is not implemented for this optimizer class ${this.getClassName()}`)}async extractIterations(e){return this.iterations_=(await e[0].tensor.data())[0],e.slice(1)}};Object.defineProperty(mt,Symbol.hasInstance,{value:r=>r.minimize!=null&&r.computeGradients!=null&&r.applyGradients!=null});var El=class extends mt{static get className(){return"Adadelta"}constructor(e,t,n=null){super(),this.learningRate=e,this.rho=t,this.epsilon=n,this.accumulatedGrads=[],this.accumulatedUpdates=[],n==null&&(this.epsilon=N.backend.epsilon())}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=N.registeredVariables[n],i=!1;this.accumulatedGrads[o]==null&&(this.accumulatedGrads[o]={originalName:`${n}/accum_grad`,variable:xe(()=>ct(s).variable(i))}),this.accumulatedUpdates[o]==null&&(this.accumulatedUpdates[o]={originalName:`${n}/accum_var`,variable:xe(()=>ct(s).variable(i))});let u=Array.isArray(e)?e[o].tensor:e[n];if(u==null)return;let l=this.accumulatedGrads[o].variable,a=this.accumulatedUpdates[o].variable;xe(()=>{let c=re(Q(l,this.rho),Q(Zt(u),1-this.rho)),p=Q(Pe(Qt(re(a,this.epsilon)),Qt(re(l,this.epsilon))),u),m=re(Q(a,this.rho),Q(Zt(p),1-this.rho));l.assign(c),a.assign(m);let d=re(Q(p,-this.learningRate),s);s.assign(d)})}),this.incrementIterations()}dispose(){this.accumulatedUpdates!=null&&(Ge(this.accumulatedGrads.map(e=>e.variable)),Ge(this.accumulatedUpdates.map(e=>e.variable)))}async getWeights(){let e=[...this.accumulatedGrads,...this.accumulatedUpdates];return[await this.saveIterations()].concat(e.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=e.length/2,n=!1;this.accumulatedGrads=e.slice(0,t).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.accumulatedUpdates=e.slice(t,t*2).map(o=>({originalName:o.name,variable:o.tensor.variable(n)}))}getConfig(){return{learningRate:this.learningRate,rho:this.rho,epsilon:this.epsilon}}static fromConfig(e,t){return new e(t.learningRate,t.rho,t.epsilon)}};var Nl=class extends mt{static get className(){return"Adagrad"}constructor(e,t=.1){super(),this.learningRate=e,this.initialAccumulatorValue=t,this.accumulatedGrads=[]}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=N.registeredVariables[n];this.accumulatedGrads[o]==null&&(this.accumulatedGrads[o]={originalName:`${n}/accumulator`,variable:xe(()=>Cl(s.shape,this.initialAccumulatorValue).variable(!1))});let i=Array.isArray(e)?e[o].tensor:e[n];if(i==null)return;let u=this.accumulatedGrads[o].variable;xe(()=>{let l=re(u,Zt(i));u.assign(l);let a=re(Q(Pe(i,Qt(re(l,N.backend.epsilon()))),-this.learningRate),s);s.assign(a)})}),this.incrementIterations()}dispose(){this.accumulatedGrads!=null&&Ge(this.accumulatedGrads.map(e=>e.variable))}async getWeights(){return[await this.saveIterations()].concat(this.accumulatedGrads.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=!1;this.accumulatedGrads=e.map(n=>({originalName:n.name,variable:n.tensor.variable(t)}))}getConfig(){return{learningRate:this.learningRate,initialAccumulatorValue:this.initialAccumulatorValue}}static fromConfig(e,t){return new e(t.learningRate,t.initialAccumulatorValue)}};var Rl=class extends mt{static get className(){return"Adam"}constructor(e,t,n,o=null){super(),this.learningRate=e,this.beta1=t,this.beta2=n,this.epsilon=o,this.accumulatedFirstMoment=[],this.accumulatedSecondMoment=[],xe(()=>{this.accBeta1=ot(t).variable(),this.accBeta2=ot(n).variable()}),o==null&&(this.epsilon=N.backend.epsilon())}applyGradients(e){let t=Array.isArray(e)?e.map(n=>n.name):Object.keys(e);xe(()=>{let n=pt(1,this.accBeta1),o=pt(1,this.accBeta2);t.forEach((s,i)=>{let u=N.registeredVariables[s],l=!1;this.accumulatedFirstMoment[i]==null&&(this.accumulatedFirstMoment[i]={originalName:`${s}/m`,variable:xe(()=>ct(u).variable(l))}),this.accumulatedSecondMoment[i]==null&&(this.accumulatedSecondMoment[i]={originalName:`${s}/v`,variable:xe(()=>ct(u).variable(l))});let a=Array.isArray(e)?e[i].tensor:e[s];if(a==null)return;let c=this.accumulatedFirstMoment[i].variable,p=this.accumulatedSecondMoment[i].variable,m=re(Q(c,this.beta1),Q(a,1-this.beta1)),d=re(Q(p,this.beta2),Q(Zt(a),1-this.beta2)),f=Pe(m,n),h=Pe(d,o);c.assign(m),p.assign(d);let g=re(Q(Pe(f,re(Qt(h),this.epsilon)),-this.learningRate),u);u.assign(g)}),this.accBeta1.assign(Q(this.accBeta1,this.beta1)),this.accBeta2.assign(Q(this.accBeta2,this.beta2))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.accBeta2.dispose(),this.accumulatedFirstMoment!=null&&Ge(this.accumulatedFirstMoment.map(e=>e.variable)),this.accumulatedSecondMoment!=null&&Ge(this.accumulatedSecondMoment.map(e=>e.variable))}async getWeights(){let e=[...this.accumulatedFirstMoment,...this.accumulatedSecondMoment];return[await this.saveIterations()].concat(e.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(e){e=await this.extractIterations(e),xe(()=>{this.accBeta1.assign(ph(this.beta1,this.iterations_+1)),this.accBeta2.assign(ph(this.beta2,this.iterations_+1))});let t=e.length/2,n=!1;this.accumulatedFirstMoment=e.slice(0,t).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.accumulatedSecondMoment=e.slice(t,t*2).map(o=>({originalName:o.name,variable:o.tensor.variable(n)}))}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon}}static fromConfig(e,t){return new e(t.learningRate,t.beta1,t.beta2,t.epsilon)}};var Al=class extends mt{static get className(){return"Adamax"}constructor(e,t,n,o=null,s=0){super(),this.learningRate=e,this.beta1=t,this.beta2=n,this.epsilon=o,this.decay=s,this.accumulatedFirstMoment=[],this.accumulatedWeightedInfNorm=[],xe(()=>{this.iteration=ot(0).variable(),this.accBeta1=ot(t).variable()}),o==null&&(this.epsilon=N.backend.epsilon())}applyGradients(e){let t=Array.isArray(e)?e.map(n=>n.name):Object.keys(e);xe(()=>{let n=pt(1,this.accBeta1),o=Pe(-this.learningRate,re(Q(this.iteration,this.decay),1));t.forEach((s,i)=>{let u=N.registeredVariables[s],l=!1;this.accumulatedFirstMoment[i]==null&&(this.accumulatedFirstMoment[i]={originalName:`${s}/m`,variable:ct(u).variable(l)}),this.accumulatedWeightedInfNorm[i]==null&&(this.accumulatedWeightedInfNorm[i]={originalName:`${s}/v`,variable:ct(u).variable(l)});let a=Array.isArray(e)?e[i].tensor:e[s];if(a==null)return;let c=this.accumulatedFirstMoment[i].variable,p=this.accumulatedWeightedInfNorm[i].variable,m=re(Q(c,this.beta1),Q(a,1-this.beta1)),d=Q(p,this.beta2),f=Ib(a),h=Ob(d,f);c.assign(m),p.assign(h);let g=re(Q(Pe(o,n),Pe(m,re(h,this.epsilon))),u);u.assign(g)}),this.iteration.assign(re(this.iteration,1)),this.accBeta1.assign(Q(this.accBeta1,this.beta1))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.iteration.dispose(),this.accumulatedFirstMoment!=null&&Ge(this.accumulatedFirstMoment.map(e=>e.variable)),this.accumulatedWeightedInfNorm!=null&&Ge(this.accumulatedWeightedInfNorm.map(e=>e.variable))}async getWeights(){throw new Error("getWeights() is not implemented for Adamax yet.")}async setWeights(e){throw new Error("setWeights() is not implemented for Adamax yet.")}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon,decay:this.decay}}static fromConfig(e,t){return new e(t.learningRate,t.beta1,t.beta2,t.epsilon,t.decay)}};var ps=class extends mt{static get className(){return"SGD"}constructor(e){super(),this.learningRate=e,this.setLearningRate(e)}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=Array.isArray(e)?e[o].tensor:e[n];if(s==null)return;let i=N.registeredVariables[n];xe(()=>{let u=re(Q(this.c,s),i);i.assign(u)})}),this.incrementIterations()}setLearningRate(e){this.learningRate=e,this.c!=null&&this.c.dispose(),this.c=ab(ot(-e))}dispose(){this.c.dispose()}async getWeights(){return[await this.saveIterations()]}async setWeights(e){if(e=await this.extractIterations(e),e.length!==0)throw new Error("SGD optimizer does not have settable weights.")}getConfig(){return{learningRate:this.learningRate}}static fromConfig(e,t){return new e(t.learningRate)}};var $l=class extends ps{static get className(){return"Momentum"}constructor(e,t,n=!1){super(e),this.learningRate=e,this.momentum=t,this.useNesterov=n,this.accumulations=[],this.m=ot(this.momentum)}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=N.registeredVariables[n];this.accumulations[o]==null&&(this.accumulations[o]={originalName:`${n}/momentum`,variable:xe(()=>ct(s).variable(!1))});let i=this.accumulations[o].variable,u=Array.isArray(e)?e[o].tensor:e[n];u!=null&&xe(()=>{let l,a=re(Q(this.m,i),u);this.useNesterov?l=re(Q(this.c,re(u,Q(a,this.m))),s):l=re(Q(this.c,a),s),i.assign(a),s.assign(l)})}),this.incrementIterations()}dispose(){this.m.dispose(),this.accumulations!=null&&Ge(this.accumulations.map(e=>e.variable))}setMomentum(e){this.momentum=e}async getWeights(){return[await this.saveIterations()].concat(this.accumulations.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=!1;this.accumulations=e.map(n=>({originalName:n.name,variable:n.tensor.variable(t)}))}getConfig(){return{learningRate:this.learningRate,momentum:this.momentum,useNesterov:this.useNesterov}}static fromConfig(e,t){return new e(t.learningRate,t.momentum,t.useNesterov)}};var Fl=class extends mt{static get className(){return"RMSProp"}constructor(e,t=.9,n=0,o=null,s=!1){if(super(),this.learningRate=e,this.decay=t,this.momentum=n,this.epsilon=o,this.accumulatedMeanSquares=[],this.accumulatedMoments=[],this.accumulatedMeanGrads=[],this.centered=s,o==null&&(this.epsilon=N.backend.epsilon()),e==null)throw new Error("learningRate for RMSPropOptimizer must be defined.")}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=N.registeredVariables[n],i=!1;this.accumulatedMeanSquares[o]==null&&(this.accumulatedMeanSquares[o]={originalName:`${n}/rms`,variable:xe(()=>ct(s).variable(i))}),this.accumulatedMoments[o]==null&&(this.accumulatedMoments[o]={originalName:`${n}/momentum`,variable:xe(()=>ct(s).variable(i))}),this.accumulatedMeanGrads[o]==null&&this.centered&&(this.accumulatedMeanGrads[o]={originalName:`${n}/mg`,variable:xe(()=>ct(s).variable(i))});let u=Array.isArray(e)?e[o].tensor:e[n];if(u==null)return;let l=this.accumulatedMeanSquares[o].variable,a=this.accumulatedMoments[o].variable;xe(()=>{let c=re(Q(l,this.decay),Q(Zt(u),1-this.decay));if(this.centered){let p=this.accumulatedMeanGrads[o].variable,m=re(Q(p,this.decay),Q(u,1-this.decay)),d=Pe(Q(u,this.learningRate),Qt(pt(c,re(Zt(m),this.epsilon)))),f=re(Q(a,this.momentum),d);l.assign(c),p.assign(m),a.assign(f);let h=pt(s,f);s.assign(h)}else{let p=re(Q(l,this.decay),Q(Zt(u),1-this.decay)),m=re(Q(a,this.momentum),Pe(Q(u,this.learningRate),Qt(re(p,this.epsilon))));l.assign(p),a.assign(m);let d=pt(s,m);s.assign(d)}})}),this.incrementIterations()}dispose(){this.accumulatedMeanSquares!=null&&Ge(this.accumulatedMeanSquares.map(e=>e.variable)),this.accumulatedMeanGrads!=null&&this.centered&&Ge(this.accumulatedMeanGrads.map(e=>e.variable)),this.accumulatedMoments!=null&&Ge(this.accumulatedMoments.map(e=>e.variable))}async getWeights(){let e=[...this.accumulatedMeanSquares,...this.accumulatedMoments];return this.centered&&e.push(...this.accumulatedMeanGrads),[await this.saveIterations()].concat(e.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=this.centered?e.length/3:e.length/2,n=!1;this.accumulatedMeanSquares=e.slice(0,t).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.accumulatedMoments=e.slice(t,t*2).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.centered&&(this.accumulatedMeanGrads=e.slice(t*2,t*3).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})))}getConfig(){return{learningRate:this.learningRate,decay:this.decay,momentum:this.momentum,epsilon:this.epsilon,centered:this.centered}}static fromConfig(e,t){return new e(t.learningRate,t.decay,t.momentum,t.epsilon,t.centered)}};var MR=[El,Nl,Rl,Al,$l,Fl,ps];function by(){for(let r of MR)xy(r)}var PR="model",OR=".json",BR=".weights.bin";function yy(r){return new Promise(e=>setTimeout(e)).then(r)}var ms=class r{constructor(e){if(!_().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");e.startsWith(r.URL_SCHEME)&&(e=e.slice(r.URL_SCHEME.length)),(e==null||e.length===0)&&(e=PR),this.modelJsonFileName=e+OR,this.weightDataFileName=e+BR}async save(e){if(typeof document>"u")throw new Error("Browser downloads are not supported in this environment since `document` is not present");let t=It.join(e.weightData),n=window.URL.createObjectURL(new Blob([t],{type:"application/octet-stream"}));if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{let o=[{paths:["./"+this.weightDataFileName],weights:e.weightSpecs}],s=dl(e,o),i=window.URL.createObjectURL(new Blob([JSON.stringify(s)],{type:"application/json"})),u=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(u.download=this.modelJsonFileName,u.href=i,await yy(()=>u.dispatchEvent(new MouseEvent("click"))),e.weightData!=null){let l=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;l.download=this.weightDataFileName,l.href=n,await yy(()=>l.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:vr(e)}}}};ms.URL_SCHEME="downloads://";var LR=r=>_().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(ms.URL_SCHEME)?UR(r.slice(ms.URL_SCHEME.length)):null;vt.registerSaveRouter(LR);function UR(r="model"){return new ms(r)}function wh(r,e,t,n){i(r),t=t??0,n=n??1,u(t,n);let o=0,s=l=>(l.then(a=>{let c=t+ ++o/r.length*(n-t);return e(c),a}),l);function i(l){E(l!=null&&Array.isArray(l)&&l.length>0,()=>"promises must be a none empty array")}function u(l,a){E(l>=0&&l<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${l}`),E(a>=0&&a<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${a}`),E(a>=l,()=>`startFraction must be no more than endFraction, but got startFraction ${l} and endFraction ${a}`)}return Promise.all(r.map(s))}async function Cy(r,e){e==null&&(e={});let t=e.fetchFunc==null?_().platform.fetch:e.fetchFunc,n=r.map(p=>t(p,e.requestInit,{isBinary:!0})),u=(e.onProgress==null?await Promise.all(n):await wh(n,e.onProgress,0,.5)).map(p=>p.arrayBuffer());return e.onProgress==null?await Promise.all(u):await wh(u,e.onProgress,.5,1)}function wy(r,e){var t;let n=e.fetchFunc==null?_().platform.fetch:e.fetchFunc,o=0,s;return(t=e.onProgress)===null||t===void 0||t.call(e,0),new ReadableStream({pull:async i=>{for(var u;o<r.length;){s||(s=(await n(r[o],e.requestInit,{isBinary:!0})).body.getReader());let{done:l,value:a}=await s.read();if(l){o++,s=void 0,(u=e.onProgress)===null||u===void 0||u.call(e,o/r.length);continue}i.enqueue(a);return}i.close()}})}var VR="application/octet-stream",GR="application/json",Oa=class{constructor(e,t){if(this.DEFAULT_METHOD="POST",t==null&&(t={}),this.weightPathPrefix=t.weightPathPrefix,this.weightUrlConverter=t.weightUrlConverter,t.fetchFunc!=null?(E(typeof t.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=t.fetchFunc):this.fetch=_().platform.fetch,E(e!=null&&e.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(e)&&E(e.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${e.length}).`),this.path=e,t.requestInit!=null&&t.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=t.requestInit||{},this.loadOptions=t}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");let t=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);t.body=new FormData;let n=[{paths:["./model.weights.bin"],weights:e.weightSpecs}],o=dl(e,n);if(t.body.append("model.json",new Blob([JSON.stringify(o)],{type:GR}),"model.json"),e.weightData!=null){let i=It.join(e.weightData);t.body.append("model.weights.bin",new Blob([i],{type:VR}),"model.weights.bin")}let s=await this.fetch(this.path,t);if(s.ok)return{modelArtifactsInfo:vr(e),responses:[s]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${s.status}.`)}async loadModelJSON(){let e=await this.fetch(this.path,this.requestInit);if(!e.ok)throw new Error(`Request to ${this.path} failed with status code ${e.status}. Please verify this URL points to the model JSON of the model to load.`);let t;try{t=await e.json()}catch{let i=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?i+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":i+=" Please make sure the server is serving valid JSON for this request.",new Error(i)}let n=t.modelTopology,o=t.weightsManifest;if(n==null&&o==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return t}async load(){if(this.loadOptions.streamWeights)return this.loadStream();let e=await this.loadModelJSON();return fl(e,t=>this.loadWeights(t))}async loadStream(){let e=await this.loadModelJSON(),t=await this.getWeightUrls(e.weightsManifest),n=hl(e.weightsManifest),o=()=>wy(t,this.loadOptions);return Object.assign(Object.assign({},e),{weightSpecs:n,getWeightStream:o})}async getWeightUrls(e){let t=Array.isArray(this.path)?this.path[1]:this.path,[n,o]=zR(t),s=this.weightPathPrefix||n,i=[],u=[];for(let l of e)for(let a of l.paths)this.weightUrlConverter!=null?u.push(this.weightUrlConverter(a)):i.push(s+a+o);return this.weightUrlConverter&&i.push(...await Promise.all(u)),i}async loadWeights(e){let t=await this.getWeightUrls(e),n=hl(e),o=await Cy(t,this.loadOptions);return[n,o]}};Oa.URL_SCHEME_REGEX=/^https?:\/\//;function zR(r){let e=r.lastIndexOf("/"),t=r.lastIndexOf("?"),n=r.substring(0,e),o=t>e?r.substring(t):"";return[n+"/",o]}function Ih(r){return r.match(Oa.URL_SCHEME_REGEX)!=null}var Iy=(r,e)=>{if(typeof fetch>"u"&&(e==null||e.fetchFunc==null))return null;{let t=!0;if(Array.isArray(r)?t=r.every(n=>Ih(n)):t=Ih(r),t)return vy(r,e)}return null};vt.registerSaveRouter(Iy);vt.registerLoadRouter(Iy);function vy(r,e){return new Oa(r,e)}var Dl={};Kt(Dl,{prepareAndValidate:()=>Sy});function Sy(r,e){let t=r.shape.length,n=e.shape.length;if(t<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${t}.`);if(n<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${n}.`);if(e.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${e.dtype}.`);if(e.shape[n-1]>t)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${e.shape[n-1]} vs. ${t}`);if(ve(r.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${r.shape}.`);let o=e.shape,s=o[o.length-1],i=1;for(let p=0;p<o.length-1;++p)i*=o[p];let u=r.shape,l=o.slice();l.pop();let a=1;for(let p=s;p<t;++p)a*=u[p],l.push(u[p]);let c=[...rr(r.shape).map(p=>p/a),1].slice(0,s);return[l,i,a,c]}var Le={};Kt(Le,{assertParamsValid:()=>qR,computeFlatOffset:()=>ZR,computeOutShape:()=>XR,getNormalizedAxes:()=>YR,isSliceContinous:()=>QR,maskToAxes:()=>jR,parseSliceParams:()=>JR,sliceInfo:()=>eA,startForAxis:()=>$y,startIndicesWithElidedDims:()=>Ny,stopForAxis:()=>Fy,stopIndicesWithElidedDims:()=>Ry,stridesForAxis:()=>Ay,stridesWithElidedDims:()=>ky});var vh=-2,KR=-1;function qR(r,e,t){let n=r.shape.length;E(n===e.length,()=>`Error in slice${n}D: Length of begin ${e} must match the rank of the array (${n}).`),E(n===t.length,()=>`Error in slice${n}D: Length of size ${t} must match the rank of the array (${n}).`);for(let o=0;o<n;++o)E(e[o]+t[o]<=r.shape[o],()=>`Error in slice${n}D: begin[${o}] + size[${o}] (${e[o]+t[o]}) would overflow input.shape[${o}] (${r.shape[o]})`)}function jR(r){let e=[],t=0;for(;r>0;)r&1&&e.push(t),r/=2,t++;return e}function XR(r,e,t){let n=[];for(let o=0;o<r.length;o++)n[o]=Math.ceil((e[o]-r[o])/t[o]);return n}function ky(r,e,t,n){let o=[...r];for(let s=o.length;s<n.length;s++)o.push(1);for(let s=0;s<t;s++)s===0?o[e]=1:(o.splice(e,0,1),o.pop());return o}function Ty(r,e,t){return t<=r?t:t-(e-1)}function Ey(r,e){let t=[];for(let n=0;n<r;n++)t.push(e+n);return t}function YR(r,e,t,n,o,s,i,u,l){let a=r.length,c=new Array(a),p=new Array(a),m=new Array(a);if(e.length&&t>0){let d=e[0],f=t+1;c=Ny(i,d,f,n,r),p=Ry(u,d,f,o,r),m=ky(s,d,f,r)}else for(let d=0;d<a;d++)c[d]=$y(i,n,s,r,d,l),p[d]=Fy(u,o,s,r,d,l),m[d]=Ay(s,d,l);return{begin:c,end:p,strides:m}}function Ny(r,e,t,n,o){let s=[...o],i=Ey(t,e);for(let u=0;u<s.length;u++)if(i.indexOf(u)>-1)s[u]=0;else{let l=Ty(e,t,u),a=n[l];r&1<<l&&(a=0),s[u]=a}return s}function Ry(r,e,t,n,o){let s=[...o],i=Ey(t,e);for(let u=0;u<s.length;u++)if(i.indexOf(u)>-1)s[u]=Number.MAX_SAFE_INTEGER;else{let l=Ty(e,t,u),a=n[l];r&1<<l&&(a=Number.MAX_SAFE_INTEGER),s[u]=a}for(let u=0;u<s.length;u++){let l=o[u];s[u]<0&&(s[u]+=l),s[u]=yo(0,s[u],o[u])}return s}function Ay(r,e,t){let n=r[e];return(t&1<<e||n==null)&&(n=1),n}function $y(r,e,t,n,o,s){let i=e[o],u=t[o]||1;(r&1<<o||s&1<<o||i==null)&&(u>0?i=Number.MIN_SAFE_INTEGER:i=Number.MAX_SAFE_INTEGER);let l=n[o];return i<0&&(i+=l),i=yo(0,i,l-1),i}function Fy(r,e,t,n,o,s){let i=e[o],u=t[o]||1;(r&1<<o||s&1<<o||i==null)&&(u>0?i=Number.MAX_SAFE_INTEGER:i=Number.MIN_SAFE_INTEGER);let l=n[o];return i<0&&(i+=l),u>0?i=yo(0,i,l):i=yo(-1,i,l-1),i}function QR(r,e,t){let n=t.length;for(let o=0;o<t.length;o++)if(t[o]>1){n=o;break}for(let o=n+1;o<t.length;o++)if(e[o]>0||t[o]!==r[o])return!1;return!0}function ZR(r,e){let t=r.length>0?r[r.length-1]:1;for(let n=0;n<r.length-1;n++)t+=r[n]*e[n];return t}function JR(r,e,t){let n,o=r.shape.length;typeof e=="number"?n=[e,...new Array(o-1).fill(0)]:e.length<o?n=e.concat(new Array(o-e.length).fill(0)):n=e.slice(),n.forEach(i=>{E(i!==-1,()=>"slice() does not support negative begin indexing.")});let s;return t==null?s=new Array(o).fill(-1):typeof t=="number"?s=[t,...new Array(o-1).fill(-1)]:t.length<o?s=t.concat(new Array(o-t.length).fill(-1)):s=t,s=s.map((i,u)=>i>=0?i:(E(i===-1,()=>`Negative size values should be exactly -1 but got ${i} for the slice() size at index ${u}.`),r.shape[u]-n[u])),[n,s]}function eA(r,e,t,n,o,s,i,u,l){let a;if(n==null?(a=new Array(e.length),a.fill(1)):a=n,i!=null&&(i&i-1)!==0)throw new Error("Multiple ellipses in slice is not allowed.");let c=!1,p={dims:a.length,numAddAxisAfterEllipsis:0,begin:e.slice(),end:t.slice(),strides:a.slice(),beginMask:o,endMask:s,ellipsisMask:i,newAxisMask:u,shrinkAxisMask:l};for(let w=0;w<p.dims;w++)c&&(1<<w&u)!==0&&p.numAddAxisAfterEllipsis++,1<<w&i&&(c=!0);c||(p.ellipsisMask|=1<<p.dims,p.dims++);let m={dims:r.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};tA(p,m);let d=!0,f=!0,h=!0,g=[],x=[];for(let w=0;w<r.length;++w){if(m.strides[w]===0)throw Error(`strides[${w}] must be non-zero`);let I=!!(m.shrinkAxisMask&1<<w),S=r[w];if(S===-1){g.push(I?1:-1);continue}let k=[m.beginMask&1<<w,m.endMask&1<<w],R=[m.strides[w]>0?0:-1,m.strides[w]>0?S:S-1];if(I&&m.strides[w]<=0)throw Error("only stride 1 allowed on non-range indexing.");h=h&&m.strides[w]===1;let A=!!(m.beginMask&1<<w&&m.endMask&1<<w);if(m.beginValid&&m.endValid){if(I){let V=m.begin[w]<0?S+m.begin[w]:m.begin[w];if(m.begin[w]=V,m.end[w]=m.begin[w]+1,V<0||V>=S)throw Error(`slice index ${m.begin[w]} of dimension ${w} out of bounds.`)}else m.begin[w]=_y(m.begin[w],0,m.strides[w],S,k,R),m.end[w]=_y(m.end[w],1,m.strides[w],S,k,R);let L=m.strides[w]===1&&m.begin[w]===0&&m.end[w]===S;d=d&&L,f=f&&(w===0&&m.strides[w]===1||L)}else d=d&&m.strides[w]===1&&A,f=f&&(w===0&&m.strides[w]===1||A);let D,P=!1;if(m.beginValid&&m.endValid?(D=m.end[w]-m.begin[w],P=!0):I?(D=1,P=!0):A&&S>=0&&(m.strides[w]<0?D=-S:D=S,P=!0),P){let L;D===0||D<0!=m.strides[w]<0?L=0:L=Math.trunc(D/m.strides[w])+(D%m.strides[w]!==0?1:0),g.push(L)}else g.push(-1)}for(let w=0;w<m.finalShapeGatherIndices.length;++w){let I=m.finalShapeGatherIndices[w];I>=0?x.push(g[I]):I===vh&&x.push(1)}return{finalShapeSparse:x.filter((w,I)=>m.finalShapeGatherIndices[I]!==vh),finalShape:x,isIdentity:d,sliceDim0:f,isSimpleSlice:h,begin:m.begin,end:m.end,strides:m.strides}}function tA(r,e){e.beginMask=0,e.endMask=0,e.shrinkAxisMask=0;let t=0;e.beginValid=r.begin!=null,e.endValid=r.end!=null,e.begin=new Array(e.dims),e.end=new Array(e.dims),e.strides=new Array(e.dims),e.finalShapeGatherIndices=[],e.finalShapeGatherIndicesSparse=[],e.inputShapeGatherIndicesSparse=new Array(e.dims);for(let n=0;n<r.dims;n++)if(1<<n&r.ellipsisMask){let o=Math.min(e.dims-(r.dims-n)+1+r.numAddAxisAfterEllipsis,e.dims);for(;t<o;t++)e.begin[t]=0,e.end[t]=0,e.strides[t]=1,e.beginMask|=1<<t,e.endMask|=1<<t,e.finalShapeGatherIndices.push(t),e.finalShapeGatherIndicesSparse.push(-1),e.inputShapeGatherIndicesSparse[t]=n}else if(1<<n&r.newAxisMask)e.finalShapeGatherIndices.push(vh),e.finalShapeGatherIndicesSparse.push(-1);else{if(t===e.begin.length)throw Error(`Index out of range using input dim ${t}; input has only ${e.dims} dims, ${e.begin.length}.`);r.begin!=null&&(e.begin[t]=r.begin[n]),r.end!=null&&(e.end[t]=r.end[n]),e.strides[t]=r.strides[n],r.beginMask&1<<n&&(e.beginMask|=1<<t),r.endMask&1<<n&&(e.endMask|=1<<t),r.shrinkAxisMask&1<<n?(e.finalShapeGatherIndices.push(KR),e.finalShapeGatherIndicesSparse.push(-1),e.shrinkAxisMask|=1<<t):(e.finalShapeGatherIndices.push(t),e.finalShapeGatherIndicesSparse.push(n)),e.inputShapeGatherIndicesSparse[t]=n,t++}}function _y(r,e,t,n,o,s){if(o[e])return t>0?s[e]:s[e+1&1];{let i=r<0?n+r:r;return i<s[0]?s[0]:i>s[1]?s[1]:i}}var rA=typeof requestAnimationFrame<"u"?requestAnimationFrame:typeof setImmediate<"u"?setImmediate:r=>r();function Sh(){return new Promise(r=>rA(()=>r()))}var C={};Kt(C,{ERF_A1:()=>yA,ERF_A2:()=>CA,ERF_A3:()=>wA,ERF_A4:()=>IA,ERF_A5:()=>vA,ERF_P:()=>bA,PARALLELIZE_THRESHOLD:()=>Ml,RowPartitionType:()=>ir,SELU_SCALE:()=>xA,SELU_SCALEALPHA:()=>gA,applyActivation:()=>Xn,assertAndGetBroadcastShape:()=>Ke,assertAxesAreInnerMostDims:()=>ON,assertParamsConsistent:()=>nA,assignToTypedArray:()=>NA,axesAreInnerMostDims:()=>ch,calculateShapes:()=>Hb,checkEinsumDimSizes:()=>MA,checkPadOnDimRoundingMode:()=>$t,combineLocations:()=>$b,combineRaggedTensorToTensorShapes:()=>sA,complexWithEvenIndex:()=>kA,complexWithOddIndex:()=>TA,computeConv2DInfo:()=>zn,computeConv3DInfo:()=>vb,computeDefaultPad:()=>uh,computeDilation2DInfo:()=>fN,computeOptimalWindowSize:()=>lA,computeOutAndReduceShapes:()=>MN,computeOutShape:()=>oA,computePool2DInfo:()=>hN,computePool3DInfo:()=>gN,convertConv2DDataFormat:()=>Sb,decodeEinsumEquation:()=>FA,eitherStridesOrDilationsAreOne:()=>Hn,expandShapeToKeepDim:()=>PN,exponent:()=>AA,exponents:()=>RA,fromStringArrayToUint8:()=>r$,fromUint8ToStringArray:()=>t$,getAxesPermutation:()=>BN,getBroadcastDims:()=>Rb,getComplexWithIndex:()=>EA,getEinsumComputePath:()=>PA,getEinsumPermutation:()=>DA,getFusedBiasGradient:()=>jn,getFusedDyActivation:()=>qn,getImageCenter:()=>cA,getInnerMostAxes:()=>UN,getPermuted:()=>mA,getRaggedRank:()=>iA,getReductionAxes:()=>wl,getReshaped:()=>pA,getReshapedPermuted:()=>dA,getRowPartitionTypesHelper:()=>aA,getSliceBeginCoords:()=>fA,getSliceSize:()=>hA,getSparseFillEmptyRowsIndicesDenseShapeMismatch:()=>UA,getSparseFillEmptyRowsNegativeIndexErrorMessage:()=>WA,getSparseFillEmptyRowsOutOfRangeIndexErrorMessage:()=>VA,getSparseReshapeEmptyTensorZeroOutputDimErrorMessage:()=>HA,getSparseReshapeInputOutputMismatchErrorMessage:()=>qA,getSparseReshapeInputOutputMultipleErrorMessage:()=>KA,getSparseReshapeMultipleNegativeOneOutputDimErrorMessage:()=>GA,getSparseReshapeNegativeOutputDimErrorMessage:()=>zA,getSparseSegmentReductionIndicesOutOfRangeErrorMessage:()=>QA,getSparseSegmentReductionNegativeSegmentIdsErrorMessage:()=>jA,getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage:()=>XA,getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage:()=>YA,getUndoAxesPermutation:()=>LN,isIdentityPermutation:()=>OA,log:()=>_2,mergeRealAndImagArrays:()=>SA,prepareAndValidate:()=>Sy,prepareSplitSize:()=>LA,segment_util:()=>kh,shouldFuse:()=>Yn,slice_util:()=>Le,splitRealAndImagArrays:()=>_A,stridesOrDilationsArePositive:()=>bl,tupleValuesAreOne:()=>Gn,upcastType:()=>nt,validateDefaultValueShape:()=>uA,validateInput:()=>zb,validateUpdateShape:()=>bh,warn:()=>Cr});function nA(r,e){let t=r[0].length;r.forEach((o,s)=>{E(o.length===t,()=>`Error in concat${t}D: rank of tensors[${s}] must be the same as the rank of the rest (${t})`)}),E(e>=0&&e<t,()=>`Error in concat${t}D: axis must be between 0 and ${t-1}.`);let n=r[0];r.forEach((o,s)=>{for(let i=0;i<t;i++)E(i===e||o[i]===n[i],()=>`Error in concat${t}D: Shape of tensors[${s}] (${o}) does not match the shape of the rest (${n}) along the non-concatenated axis ${s}.`)})}function oA(r,e){let t=r[0].slice();for(let n=1;n<r.length;n++)t[e]+=r[n][e];return t}var ir;(function(r){r[r.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",r[r.VALUE_ROWIDS=1]="VALUE_ROWIDS",r[r.ROW_LENGTHS=2]="ROW_LENGTHS",r[r.ROW_SPLITS=3]="ROW_SPLITS",r[r.ROW_LIMITS=4]="ROW_LIMITS",r[r.ROW_STARTS=5]="ROW_STARTS"})(ir||(ir={}));function sA(r,e,t){let n=new Array;if(t==null&&e==null)return n;if(e==null)for(;n.length<r+t.length;)n.push(-1);else n=e.slice();if(t==null)return n;if(r+t.length!==n.length)throw new Error(`rt input.shape and shape=${e} are incompatible: rt input.rank = ${r+t.length}, but shape.rank = ${n.length}`);for(let o=1;o<t.length;++o){let s=t[o],i=n[n.length-t.length+o],u=n[i];if(s>=0)if(u>=0){if(u!==s)throw new Error(`rt input.shape and shape=${e} are incompatible: rt input.shape[${o+r}] = ${s} but shape[${o+r}] = ${u}`)}else n[i]=s}return n}function aA(r){let e={FIRST_DIM_SIZE:ir.FIRST_DIM_SIZE,VALUE_ROWIDS:ir.VALUE_ROWIDS,ROW_LENGTHS:ir.ROW_LENGTHS,ROW_SPLITS:ir.ROW_SPLITS,ROW_LIMITS:ir.ROW_LIMITS,ROW_STARTS:ir.ROW_STARTS},t=[];for(let n of r)if(n in e)t.push(e[n]);else break;return t}function iA(r){return r.length===0?0:r[0]===ir.FIRST_DIM_SIZE?r.length-1:r.length}function uA(r,e){if(r==null||e==null)return;let t=r.length,n=e.length;if(t>=n)throw new Error(`defaultValue.shape=${r} and ragged tensor flatValues.shape=${e}, are incompatible: defaultValue.rank = ${t} must be less than ragged tensor input flatValues.rank = ${n})`);for(let o=0;o<Math.min(t,n-1);++o){let s=r[o],i=e[o+1];if(s>=0&&i>=0&&s!==1&&s!==i)throw new Error(`defaultValue.shape=${r}, and ragged tensor input flatValues.shape=${e} are incompatible: defaultValue.shape[${o-r.length}] = ${s} but ragged tensor input.flatValues.shape[${o-r.length}] = ${i}`)}}var Ml=30;function lA(r){return r<=Ml?r:So(r,Math.floor(Math.sqrt(r)))}function cA(r,e,t){let n=t*(typeof r=="number"?r:r[0]),o=e*(typeof r=="number"?r:r[1]);return[n,o]}function pA(r,e,t,n=!0){let o=[];if(n)o=o.concat(e.slice(0)),o.push(r[0]/t),o=o.concat(r.slice(1));else{o=o.concat(r[0]);let s=e.length;for(let i=0;i<s;++i)o=o.concat([r[i+1]/e[i],e[i]]);o=o.concat(r.slice(s+1))}return o}function mA(r,e,t=!0){let n=[];if(t){n.push(e);for(let o=e+1;o<r;++o)o<=2*e?(n.push(o),n.push(o-(e+1))):n.push(o)}else{let o=[],s=[];for(let i=1;i<r;++i)i>=e*2+1||i%2===1?s.push(i):o.push(i);n.push(...o),n.push(0),n.push(...s)}return n}function dA(r,e,t,n=!0){let o=[];n?o.push(r[0]/t):o.push(r[0]*t);for(let s=1;s<r.length;++s)s<=e.length?n?o.push(e[s-1]*r[s]):o.push(r[s]/e[s-1]):o.push(r[s]);return o}function fA(r,e){let t=[0];for(let n=0;n<e;++n)t.push(r[n][0]);return t}function hA(r,e,t){let n=r.slice(0,1);for(let o=0;o<t;++o)n.push(r[o+1]-e[o][0]-e[o][1]);return n}var gA=1.7580993408473768,xA=1.0507009873554805;var bA=.3275911,yA=.254829592,CA=-.284496736,wA=1.421413741,IA=-1.453152027,vA=1.061405429;function SA(r,e){if(r.length!==e.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${r.length}, imag: ${e.length}.`);let t=new Float32Array(r.length*2);for(let n=0;n<t.length;n+=2)t[n]=r[n/2],t[n+1]=e[n/2];return t}function _A(r){let e=new Float32Array(r.length/2),t=new Float32Array(r.length/2);for(let n=0;n<r.length;n+=2)e[n/2]=r[n],t[n/2]=r[n+1];return{real:e,imag:t}}function kA(r){let e=Math.ceil(r.length/4),t=new Float32Array(e),n=new Float32Array(e);for(let o=0;o<r.length;o+=4)t[Math.floor(o/4)]=r[o],n[Math.floor(o/4)]=r[o+1];return{real:t,imag:n}}function TA(r){let e=Math.floor(r.length/4),t=new Float32Array(e),n=new Float32Array(e);for(let o=2;o<r.length;o+=4)t[Math.floor(o/4)]=r[o],n[Math.floor(o/4)]=r[o+1];return{real:t,imag:n}}function EA(r,e){let t=r[e*2],n=r[e*2+1];return{real:t,imag:n}}function NA(r,e,t,n){r[n*2]=e,r[n*2+1]=t}function RA(r,e){let t=new Float32Array(r/2),n=new Float32Array(r/2);for(let o=0;o<Math.ceil(r/2);o++){let s=(e?2:-2)*Math.PI*(o/r);t[o]=Math.cos(s),n[o]=Math.sin(s)}return{real:t,imag:n}}function AA(r,e,t){let n=(t?2:-2)*Math.PI*(r/e),o=Math.cos(n),s=Math.sin(n);return{real:o,imag:s}}var _h="->",$A=/->/g,Dy=",",My="...";function FA(r,e){r=r.replace(/\s/g,"");let t=(r.length-r.replace($A,"").length)/_h.length;if(t<1)throw new Error("Equations without an arrow are not supported.");if(t>1)throw new Error(`Equation must contain exactly one arrow ("${_h}").`);let[n,o]=r.split(_h);E(n.indexOf(My)===-1,()=>`The ellipsis notation ("${My}") is not supported yet.`);let s=n.split(Dy),i=s.length;if(e!==i)throw new Error(`Expected ${i} input tensors, received ${e}`);if(i>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");let u=[];for(let m=0;m<o.length;++m){let d=o[m];if(!s.some(f=>f.indexOf(d)!==-1))throw new Error(`Output subscripts contain the label ${d} not present in the input subscripts.`);u.indexOf(d)===-1&&u.push(d)}for(let m=0;m<n.length;++m){let d=n[m];u.indexOf(d)===-1&&d!==Dy&&u.push(d)}let l=new Array(s.length);for(let m=0;m<i;++m){if(new Set(s[m].split("")).size!==s[m].length)throw new Error(`Found duplicate axes in input component ${s[m]}. Support for duplicate axes in input is not implemented yet.`);l[m]=[];for(let d=0;d<s[m].length;++d)l[m].push(u.indexOf(s[m][d]))}let a=u.length,c=o.length,p=[];for(let m=c;m<a;++m)p.push(m);return{allDims:u,summedDims:p,idDims:l}}function DA(r,e){let t=new Array(r);t.fill(-1);for(let o=0;o<e.length;++o)t[e[o]]=o;let n=[];for(let o=0;o<r;++o)t[o]===-1&&n.push(o);return t=t.filter(o=>o!==-1),{permutationIndices:t,expandDims:n}}function MA(r,e,t){let n=new Array(r);for(let o=0;o<t.length;++o){let s=t[o].shape;for(let i=0;i<e[o].length;++i)n[e[o][i]]===void 0?n[e[o][i]]=s[i]:E(n[e[o][i]]===s[i],()=>`Expected dimension ${n[e[o][i]]} at axis ${i} of input shaped ${JSON.stringify(s)}, but got dimension ${s[i]}`)}}function PA(r,e){let t=r,n=[],o=0;r.length===0&&t.push(-1),o=r.length+1;for(let i=0;i<o;++i)n.push([]);let s=[];for(let i=0;i<t.length;++i){let u=t[i],l=BA(e,u);for(let a of l)s.indexOf(a)===-1&&(n[i].push(a),s.push(a))}return{path:t,steps:n}}function OA(r){return r.every((e,t)=>e===t)}function BA(r,e){let t=[];for(let n=0;n<r.length;++n)(r[n].length===0||r[n].indexOf(e)!==-1||e===-1)&&t.push(n);return t}function LA(r,e,t=0){let n=[];if(typeof e=="number")E(r.shape[t]%e===0,()=>"Number of splits must evenly divide the axis."),n=new Array(e).fill(r.shape[t]/e);else{let o=e.reduce((i,u)=>(u===-1&&(i+=1),i),0);E(o<=1,()=>"There should be only one negative value in split array.");let s=e.indexOf(-1);if(s!==-1){let i=e.reduce((u,l)=>l>0?u+l:u);e[s]=r.shape[t]-i}E(r.shape[t]===e.reduce((i,u)=>i+u),()=>"The sum of sizes must match the size of the axis dimension."),n=e}return n}function UA(r){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${r}`}function WA(r,e){return`indices(${r}, 0) is invalid: ${e} < 0`}function VA(r,e,t){return`indices(${r}, 0) is invalid: ${e} >= ${t}`}function GA(r,e){return`only one output dimension may be -1, not both ${r} and ${e}`}function zA(r,e){return`size ${r} must be non-negative, not ${e}`}function HA(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function KA(r,e){let t=ve(r),n=ve(e);return`Input to reshape is a SparseTensor with ${t}
  dense values, but the requested shape requires a multiple of ${n}. inputShape=${r} outputShape= ${e}`}function qA(r,e){let t=ve(r),n=ve(e);return`Input to reshape is a tensor with ${t} dense values, but the requested shape has ${n}. inputShape=${r} outputShape=${e}`}function jA(){return"segment ids must be >= 0"}function XA(){return"segment ids are not increasing"}function YA(r,e){return`Segment id ${r} out of range [0, ${e}), possibly because segmentIds input is not sorted.`}function QA(r,e,t){return`Bad: indices[${r}] == ${e} out of range [0, ${t})`}var kh={};Kt(kh,{collectGatherOpShapeInfo:()=>e$,computeOutShape:()=>JA,segOpComputeOptimalWindowSize:()=>ZA});function ZA(r,e){let t=!1,n;for(r<=Ml?(n=r,t=!0):n=So(r,Math.floor(Math.sqrt(r)));!t;)n>e||n===r?t=!0:n=So(r,n+1);return n}function JA(r,e,t){let n=[],o=r.length;for(let s=0;s<o;s++)s!==e?n.push(r[s]):n.push(t);return n}function e$(r,e,t,n){let o=e.shape.length,s=r.shape.length;if(n!==0&&(n<-o||n>o))throw new Error(`Expect batchDims in the range of [-${o}, ${o}], but got ${n}`);if(n<0&&(n+=o),n>s)throw new Error(`batchDims (${n}) must be less than rank(x) (
    ${s}).`);if(t<n)throw new Error(`batchDims (${n}) must be less than or equal to axis (${t}).`);for(let p=0;p<n;++p)if(r.shape[p]!==e.shape[p])throw new Error(`x.shape[${p}]: ${r.shape[p]} should be equal to indices.shape[${p}]: ${e.shape[p]}.`);let i=r.shape[t],u=[],l=1,a=1,c=1;for(let p=0;p<n;++p)u.push(r.shape[p]),l*=r.shape[p];for(let p=n;p<t;p++)u.push(r.shape[p]),a*=r.shape[p];for(let p=n;p<o;p++)u.push(e.shape[p]);for(let p=t+1;p<s;p++)u.push(r.shape[p]),c*=r.shape[p];return{batchSize:l,sliceSize:c,outerSize:a,dimSize:i,outputShape:u}}function t$(r){try{return r.map(e=>es(e))}catch(e){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${e}`)}}function r$(r){return r.map(e=>Jo(e))}var ur={};Kt(ur,{nonMaxSuppressionV3Impl:()=>Sl,nonMaxSuppressionV4Impl:()=>_l,nonMaxSuppressionV5Impl:()=>kl,whereImpl:()=>Kb});by();var Qn={},Pl={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function Py(r,e){Qn[r]=e}function St(r,e){if(!(r in Qn)||e!=null){let n=o$(r,e);if(n!==null)Qn[r]=n;else return console.log("Could not get context for WebGL version",r),null}let t=Qn[r];return t==null||t.isContextLost()?(delete Qn[r],St(r)):(t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.BLEND),t.disable(t.DITHER),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SAMPLE_COVERAGE),t.enable(t.SCISSOR_TEST),t.enable(t.CULL_FACE),t.cullFace(t.BACK),Qn[r])}function n$(r){if(!_().getBool("IS_SAFARI")&&typeof OffscreenCanvas<"u"&&r===2)return new OffscreenCanvas(300,150);if(typeof document<"u")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")}function o$(r,e){if(r!==1&&r!==2)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");let t=e??n$(r);return t.addEventListener("webglcontextlost",n=>{n.preventDefault(),delete Qn[r]},!1),_().getBool("SOFTWARE_WEBGL_ENABLED")&&(Pl.failIfMajorPerformanceCaveat=!1),r===1?t.getContext("webgl",Pl)||t.getContext("experimental-webgl",Pl):t.getContext("webgl2",Pl)}var Jr;(function(r){r[r.DENSE=0]="DENSE",r[r.SHARED_BATCH=1]="SHARED_BATCH"})(Jr||(Jr={}));var Ye;(function(r){r[r.RENDER=0]="RENDER",r[r.UPLOAD=1]="UPLOAD",r[r.PIXELS=2]="PIXELS",r[r.DOWNLOAD=3]="DOWNLOAD"})(Ye||(Ye={}));var je;(function(r){r[r.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",r[r.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",r[r.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",r[r.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",r[r.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"})(je||(je={}));function Zn(r,e){return[e,r]}function Oy(r,e){return r*e}function Ba(r){let e=b.sizeFromShape(r),t=Math.ceil(e/4);return b.sizeToSquarishShape(t)}function lr(r,e){return[Math.max(1,Math.ceil(e/2)),Math.max(1,Math.ceil(r/2))]}function By(r,e){let[t,n]=lr(r,e);return t*n*4}function La(r,e){let t=r,n,o,s,i,u,l,a,c,p,m;return _().getNumber("WEBGL_VERSION")===2?(n=t.R32F,o=t.R16F,s=t.RGBA16F,i=t.RGBA32F,u=t.RED,a=4,c=1,p=t.HALF_FLOAT,m=t.FLOAT,l=t.RGBA8):(n=r.RGBA,o=r.RGBA,s=r.RGBA,i=t.RGBA,u=r.RGBA,a=4,c=4,p=e!=null?e.HALF_FLOAT_OES:null,m=r.FLOAT,l=r.RGBA),{internalFormatFloat:n,internalFormatHalfFloat:o,internalFormatPackedHalfFloat:s,internalFormatPackedFloat:i,textureFormatFloat:u,downloadTextureFormat:l,downloadUnpackNumChannels:a,defaultNumChannels:c,textureTypeHalfFloat:p,textureTypeFloat:m}}function G(r,e){let t=e();return _().getBool("DEBUG")&&s$(r),t}function s$(r){let e=r.getError();if(e!==r.NO_ERROR)throw new Error("WebGL Error: "+u$(r,e))}var a$=596e-10,i$=65504;function Ly(r){return!!(_().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||r===0||a$<Math.abs(r)&&Math.abs(r)<i$)}function u$(r,e){switch(e){case r.NO_ERROR:return"NO_ERROR";case r.INVALID_ENUM:return"INVALID_ENUM";case r.INVALID_VALUE:return"INVALID_VALUE";case r.INVALID_OPERATION:return"INVALID_OPERATION";case r.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case r.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case r.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${e}`}}function Ua(r,e){return Tr(r,()=>r.getExtension(e),'Extension "'+e+'" not supported on this browser.')}function Uy(r,e){let t=Tr(r,()=>r.createShader(r.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(G(r,()=>r.shaderSource(t,e)),G(r,()=>r.compileShader(t)),r.getShaderParameter(t,r.COMPILE_STATUS)===!1)throw console.log(r.getShaderInfoLog(t)),new Error("Failed to compile vertex shader.");return t}function Wy(r,e){let t=Tr(r,()=>r.createShader(r.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(G(r,()=>r.shaderSource(t,e)),G(r,()=>r.compileShader(t)),_().get("ENGINE_COMPILE_ONLY"))return t;if(r.getShaderParameter(t,r.COMPILE_STATUS)===!1)throw $h(e,r.getShaderInfoLog(t)),new Error("Failed to compile fragment shader.");return t}var l$=/ERROR: [0-9]+:([0-9]+):/g;function $h(r,e){let t=l$.exec(e);if(t==null){console.log(`Couldn't parse line number in error: ${e}`),console.log(r);return}let n=+t[1],o=r.split(`
`),s=o.length.toString().length+2,i=o.map((p,m)=>b.rightPad((m+1).toString(),s)+p),u=0;for(let p=0;p<i.length;p++)u=Math.max(i[p].length,u);let l=i.slice(0,n-1),a=i.slice(n-1,n),c=i.slice(n);console.log(l.join(`
`)),console.log(e.split(`
`)[0]),console.log(`%c ${b.rightPad(a[0],u)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(c.join(`
`))}function Vy(r){return Tr(r,()=>r.createProgram(),"Unable to create WebGLProgram.")}function Gy(r,e){if(G(r,()=>r.linkProgram(e)),!_().get("ENGINE_COMPILE_ONLY")&&r.getProgramParameter(e,r.LINK_STATUS)===!1)throw console.log(r.getProgramInfoLog(e)),new Error("Failed to link vertex and fragment shaders.")}function Bl(r,e){if(G(r,()=>r.validateProgram(e)),r.getProgramParameter(e,r.VALIDATE_STATUS)===!1)throw console.log(r.getProgramInfoLog(e)),new Error("Shader program validation failed.")}function zy(r,e){let t=Tr(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return G(r,()=>r.bindBuffer(r.ARRAY_BUFFER,t)),G(r,()=>r.bufferData(r.ARRAY_BUFFER,e,r.STATIC_DRAW)),t}function Hy(r,e){let t=Tr(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return G(r,()=>r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t)),G(r,()=>r.bufferData(r.ELEMENT_ARRAY_BUFFER,e,r.STATIC_DRAW)),t}function Ky(r){return Tr(r,()=>r.createTexture(),"Unable to create WebGLTexture.")}function qy(r,e){let t=_().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(r<=0||e<=0){let n=`[${r}x${e}]`;throw new Error("Requested texture size "+n+" is invalid.")}if(r>t||e>t){let n=`[${r}x${e}]`,o=`[${t}x${t}]`;throw new Error("Requested texture size "+n+" greater than WebGL maximum on this browser / GPU "+o+".")}}function jy(r){return Tr(r,()=>r.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function Fh(r,e,t,n,o,s,i){let u=r.getAttribLocation(e,t);return u===-1?!1:(G(r,()=>r.bindBuffer(r.ARRAY_BUFFER,n)),G(r,()=>r.vertexAttribPointer(u,o,r.FLOAT,!1,s,i)),G(r,()=>r.enableVertexAttribArray(u)),!0)}function c$(r,e,t){m$(r,t),G(r,()=>r.activeTexture(r.TEXTURE0+t)),G(r,()=>r.bindTexture(r.TEXTURE_2D,e))}function Xy(r,e,t){return Tr(r,()=>r.getUniformLocation(e,t),'uniform "'+t+'" not present in program.')}function Yy(r,e,t){return r.getUniformLocation(e,t)}function Qy(r,e,t,n){G(r,()=>c$(r,e,n)),G(r,()=>r.uniform1i(t,n))}function Ll(r,e,t){G(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,t)),G(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0))}function Dh(r,e){G(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,e)),G(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,null,0))}function Wa(r){let e=r.checkFramebufferStatus(r.FRAMEBUFFER);if(e!==r.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+p$(r,e))}function p$(r,e){switch(e){case r.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case r.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${e}`}}function Tr(r,e,t){let n=G(r,()=>e());if(n==null)throw new Error(t);return n}function m$(r,e){let t=r.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,n=e+r.TEXTURE0;if(n<r.TEXTURE0||n>t){let o=`[gl.TEXTURE0, gl.TEXTURE${t}]`;throw new Error(`textureUnit must be in ${o}.`)}}function en(r,e=2){return b.sizeFromShape(r.slice(0,r.length-e))}function tn(r){if(r.length===0)throw Error("Cannot get rows and columns of an empty shape array.");return[r.length>1?r[r.length-2]:1,r[r.length-1]]}function Va(r){let e=[1,1,1];return r.length===0||r.length===1&&r[0]===1||(e=[en(r),...tn(r)]),e}function Zy(r,e=!1){let t=_().getNumber("WEBGL_MAX_TEXTURE_SIZE"),n=_().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");n===1/0&&_().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(n=t/2),e&&(t=t*2,n=n*2,r=r.map((u,l)=>l>=r.length-2?b.nearestLargerEven(r[l]):r[l]),r.length===1&&(r=[2,r[0]])),r.length!==2&&(r=b.squeezeShape(r).newShape);let o=b.sizeFromShape(r),s=null;r.length<=1&&o<=t?s=[1,o]:r.length===2&&r[0]<=t&&r[1]<=t?s=r:r.length===3&&r[0]*r[1]<=t&&r[2]<=t?s=[r[0]*r[1],r[2]]:r.length===3&&r[0]<=t&&r[1]*r[2]<=t?s=[r[0],r[1]*r[2]]:r.length===4&&r[0]*r[1]*r[2]<=t&&r[3]<=t?s=[r[0]*r[1]*r[2],r[3]]:r.length===4&&r[0]<=t&&r[1]*r[2]*r[3]<=t&&(s=[r[0],r[1]*r[2]*r[3]]);let i=s!=null&&Math.max(...s)>n&&Math.min(...s)<=(e?2:1)&&Math.min(...s)>0;if(s==null||i)if(e){let u=en(r),l=2,a=2;r.length&&([l,a]=tn(r)),o=u*(l/2)*(a/2),s=b.sizeToSquarishShape(o).map(c=>c*2)}else s=b.sizeToSquarishShape(o);return s}function Ol(r){return r%2===0}function Jn(r,e){if(r=r.slice(-2),e=e.slice(-2),b.arraysEqual(r,e)||!r.length||!e.length||r[0]===0||r[1]===0||e[0]===0||e[1]===0)return!0;if(r.length!==e.length){let t=r[r.length-1],n=e[e.length-1];if(t===n||Ol(t)&&Ol(n)&&(r[0]===1||e[0]===1))return!0}return r[1]===e[1]&&Ol(r[0])&&Ol(e[0])}var Nh,Rh;function Jy(r){if(Nh==null){let e=St(r);Nh=e.getParameter(e.MAX_TEXTURE_SIZE)}return Nh}function eC(r){if(Rh==null){let e=St(r);Rh=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,Rh)}function tC(r){if(r===0)return 0;let e,t=St(r);return Dt(t,"EXT_disjoint_timer_query_webgl2")&&r===2?e=2:Dt(t,"EXT_disjoint_timer_query")?e=1:e=0,e}function Dt(r,e){return r.getExtension(e)!=null}function Mh(r){try{if(St(r)!=null)return!0}catch(e){return console.log("Error when getting WebGL context: ",e),!1}return!1}function rC(r){if(r===0)return!1;let e=St(r);if(r===1){if(!Dt(e,"OES_texture_float"))return!1}else if(!Dt(e,"EXT_color_buffer_float"))return!1;return Ah(e)}function nC(r){if(r===0)return!1;let e=St(r);if(r===1){if(!Dt(e,"OES_texture_float")||!Dt(e,"WEBGL_color_buffer_float"))return!1}else{if(Dt(e,"EXT_color_buffer_float"))return Ah(e);let n="EXT_color_buffer_half_float";if(Dt(e,n)){let o=e.getExtension(n);return d$(e,o)}return!1}return Ah(e)}function Ah(r){let e=La(r),t=r.createTexture();r.bindTexture(r.TEXTURE_2D,t),r.texImage2D(r.TEXTURE_2D,0,e.internalFormatFloat,1,1,0,e.textureFormatFloat,e.textureTypeFloat,null);let s=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,s),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0);let i=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(t),r.deleteFramebuffer(s),i}function d$(r,e){let t=La(r,e),n=r.createTexture();r.bindTexture(r.TEXTURE_2D,n),r.texImage2D(r.TEXTURE_2D,0,t.internalFormatHalfFloat,1,1,0,t.textureFormatFloat,t.textureTypeHalfFloat,null);let i=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,i),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,n,0);let u=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(n),r.deleteFramebuffer(i),u}function oC(r){return r!==2?!1:St(r).fenceSync!=null}function cr(r,e){Array.isArray(r)||(r=[r]),r.forEach(t=>{t!=null&&b.assert(t.dtype!=="complex64",()=>`${e} does not support complex64 tensors in the WebGL backend.`)})}var j=_();j.registerFlag("HAS_WEBGL",()=>j.getNumber("WEBGL_VERSION")>0);j.registerFlag("WEBGL_VERSION",()=>Mh(2)?2:Mh(1)?1:0);j.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1);j.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>j.get("WEBGL_VERSION")===2);j.registerFlag("WEBGL_CPU_FORWARD",()=>!0);j.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1);j.registerFlag("WEBGL_PACK",()=>j.getBool("HAS_WEBGL"));j.registerFlag("WEBGL_PACK_NORMALIZATION",()=>j.getBool("WEBGL_PACK"));j.registerFlag("WEBGL_PACK_CLIP",()=>j.getBool("WEBGL_PACK"));j.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>j.getBool("WEBGL_PACK"));j.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>j.getBool("WEBGL_PACK"));j.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>j.getBool("WEBGL_PACK"));j.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>j.getBool("WEBGL_PACK"));j.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>j.getBool("WEBGL_PACK"));j.registerFlag("WEBGL_PACK_REDUCE",()=>j.getBool("WEBGL_PACK"));j.registerFlag("WEBGL_LAZILY_UNPACK",()=>j.getBool("WEBGL_PACK"));j.registerFlag("WEBGL_CONV_IM2COL",()=>j.getBool("WEBGL_PACK"));j.registerFlag("WEBGL_PACK_CONV2DTRANSPOSE",()=>j.getBool("WEBGL_PACK"));j.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>Jy(j.getNumber("WEBGL_VERSION")));j.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>eC(j.getNumber("WEBGL_VERSION")));j.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let r=j.getNumber("WEBGL_VERSION");return r===0?0:tC(r)});j.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>j.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!Qr.isMobile());j.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>rC(j.getNumber("WEBGL_VERSION")));j.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>j.getBool("WEBGL_FORCE_F16_TEXTURES")?!1:j.getBool("WEBGL_RENDER_FLOAT32_CAPABLE"));j.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>nC(j.getNumber("WEBGL_VERSION")));j.registerFlag("WEBGL_FENCE_API_ENABLED",()=>oC(j.getNumber("WEBGL_VERSION")));j.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>j.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0);j.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${r}.`)});j.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>Qr.isMobile()?1:-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_FLUSH_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${r}.`)});j.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128);j.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1);j.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5);j.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128);j.registerFlag("WEBGL_EXP_CONV",()=>!1);j.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>j.getBool("IS_TEST"));j.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0);j.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1);j.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1);j.registerFlag("ENGINE_COMPILE_ONLY",()=>!1);function ke(){let r,e,t,n,o,s,i,u,l,a;return _().getNumber("WEBGL_VERSION")===2?(r="#version 300 es",e="in",t="out",n="in",o="texture",s="outputColor",i="out vec4 outputColor;",u=_().getBool("WEBGL2_ISNAN_CUSTOM")?`
      bool isnan_custom(float val) {
        uint floatToUint = floatBitsToUint(val);
        return (floatToUint & 0x7fffffffu) > 0x7f800000u;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `:"",l="",a=`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(r="",e="attribute",t="varying",n="varying",o="texture2D",s="gl_FragColor",i="",u=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,l=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,a=`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `),{version:r,attribute:e,varyingVs:t,varyingFs:n,texture2D:o,output:s,defineOutput:i,defineSpecialNaN:u,defineSpecialInf:l,defineRound:a}}function Jt(r,e,t="index"){let n=b.computeStrides(e);return n.map((o,s)=>{let i=`int ${r[s]} = ${t} / ${o}`,u=s===n.length-1?`int ${r[s+1]} = ${t} - ${r[s]} * ${o}`:`index -= ${r[s]} * ${o}`;return`${i}; ${u};`}).join("")}function eo(r,e,t="index"){let n=b.computeStrides(e);return n.map((o,s)=>{let i=`int ${r[s]} = ${t} / outShapeStrides[${s}]`,u=s===n.length-1?`int ${r[s+1]} = ${t} - ${r[s]} * outShapeStrides[${s}]`:`index -= ${r[s]} * outShapeStrides[${s}]`;return`${i}; ${u};`}).join("")}function f$(r,e){let t=r.length,n=r.map(s=>`${e}[${s}]`),o=new Array(t-1);o[t-2]=n[t-1];for(let s=t-3;s>=0;--s)o[s]=`(${o[s+1]} * ${n[s+1]})`;return o}function sC(r,e,t="index"){let n=r.map((s,i)=>i),o=f$(n,e);return o.map((s,i)=>{let u=`int ${r[i]} = ${t} / ${o[i]}`,l=i===o.length-1?`int ${r[i+1]} = ${t} - ${r[i]} * ${o[i]}`:`index -= ${r[i]} * ${o[i]}`;return`${u}; ${l};`}).join("")}function ds(r){let e=b.computeStrides(r).map(t=>t.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${e[0]} + coords.y * ${e[1]} + coords.z;
  }
`}function fs(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var Wl=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`;var{getBroadcastDims:aC}=C;function iC(r,e,t){let n=[];if(r.forEach(d=>{let f=b.sizeFromShape(d.shapeInfo.logicalShape);if(d.shapeInfo.isUniform?n.push(`uniform float ${d.name}${f>1?`[${f}]`:""};`):(n.push(`uniform sampler2D ${d.name};`),n.push(`uniform int offset${d.name};`)),t.enableShapeUniforms){let{uniformShape:h}=Vl(t.packedInputs,d.shapeInfo.logicalShape,d.shapeInfo.texShape);switch(h.length){case 1:n.push(`uniform int ${d.name}Shape;`);break;case 2:n.push(`uniform ivec2 ${d.name}Shape;`);break;case 3:n.push(`uniform ivec3 ${d.name}Shape;`);break;case 4:n.push(`uniform ivec4 ${d.name}Shape;`);break;default:break}n.push(`uniform ivec2 ${d.name}TexShape;`)}}),t.enableShapeUniforms){switch(e.logicalShape.length){case 1:n.push("uniform int outShape;");break;case 2:n.push("uniform ivec2 outShape;"),n.push("uniform int outShapeStrides;");break;case 3:n.push("uniform ivec3 outShape;"),n.push("uniform ivec2 outShapeStrides;");break;case 4:n.push("uniform ivec4 outShape;"),n.push("uniform ivec3 outShapeStrides;");break;default:break}n.push("uniform ivec2 outTexShape;")}t.customUniforms&&t.customUniforms.forEach(d=>{n.push(`uniform ${d.type} ${d.name}${d.arrayIndex?`[${d.arrayIndex}]`:""};`)});let o=n.join(`
`),s=r.map(d=>h$(d,e,t.packedInputs,t.enableShapeUniforms)).join(`
`),i=e.texShape,u=ke(),l=b$(u),a,c,p=w$(u);return e.isPacked?(a=g$(e.logicalShape,i,t.enableShapeUniforms),c=C$(u)):(a=x$(e.logicalShape,i,t.enableShapeUniforms),c=y$(u)),t.packedInputs&&(p+=_$),[p,l,c,o,a,s,t.userCode].join(`
`)}function gs(r,e=!1){let t=r.shapeInfo.logicalShape;switch(t.length){case 0:return O$(r,e);case 1:return L$(r,e);case 2:return W$(r,e);case 3:return G$(r,e);case 4:return H$(r,e);case 5:return K$(r);case 6:return q$(r);default:throw new Error(`${t.length}-D input sampling is not yet supported`)}}function uC(r,e){switch(r.shapeInfo.logicalShape.length){case 0:return P$(r);case 1:return B$(r,e);case 2:return U$(r,e);case 3:return V$(r,e);default:return z$(r,e)}}function h$(r,e,t=!1,n){let o="";t?o+=uC(r,n):o+=gs(r,n);let s=r.shapeInfo.logicalShape,i=e.logicalShape;return s.length<=i.length&&(t?o+=j$(r,e):o+=X$(r,e)),o}function g$(r,e,t){switch(r.length){case 0:return lC();case 1:return k$(r,e,t);case 2:return D$(r,e,t);case 3:return E$(r,e,t);default:return R$(r,e,t)}}function x$(r,e,t){switch(r.length){case 0:return lC();case 1:return T$(r,e,t);case 2:return M$(r,e,t);case 3:return N$(r,e,t);case 4:return A$(r,e,t);case 5:return $$(r,e);case 6:return F$(r,e);default:throw new Error(`${r.length}-D output sampling is not yet supported`)}}function b$(r){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${r.texture2D}(textureSampler, uv).r;
    }
  `}function y$(r){return`
    void setOutput(float val) {
      ${r.output} = vec4(val, 0, 0, 0);
    }
  `}function C$(r){return`
    void setOutput(vec4 val) {
      ${r.output} = val;
    }
  `}function w$(r){return`${r.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${r.varyingFs} vec2 resultUV;
    ${r.defineOutput}
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    ${r.defineSpecialNaN}
    ${r.defineSpecialInf}
    ${r.defineRound}

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${I$}
    ${v$}
    ${S$}
  `}var I$=`
vec2 uvFromFlat(int texNumR, int texNumC, int index) {
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
  int texelIndex = index / 2;
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,v$=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,S$=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,_$=`
  float getChannel(vec4 frag, vec2 innerDims) {
    vec2 modCoord = mod(innerDims, 2.);
    return modCoord.x == 0. ?
      (modCoord.y == 0. ? frag.r : frag.g) :
      (modCoord.y == 0. ? frag.b : frag.a);
  }
  float getChannel(vec4 frag, int dim) {
    float modCoord = mod(float(dim), 2.);
    return modCoord == 0. ? frag.r : frag.g;
  }
`;function lC(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function k$(r,e,t){let n=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)];return n[0]===1?t?`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ceil(float(outTexShape[1]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ${n[1]}.0);
      }
    `:n[1]===1?t?`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ceil(float(outTexShape[0]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ${n[0]}.0);
      }
    `:t?`
    int getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      return 2 * (resTexRC.x * packedTexShape[1] + resTexRC.y);
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${n[0]}, ${n[1]}));
      return 2 * (resTexRC.x * ${n[1]} + resTexRC.y);
    }
  `}function T$(r,e,t){return e[0]===1?t?`
      int getOutputCoords() {
        return int(resultUV.x * float(outTexShape[1]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.x * ${e[1]}.0);
      }
    `:e[1]===1?t?`
      int getOutputCoords() {
        return int(resultUV.y * float(outTexShape[0]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.y * ${e[0]}.0);
      }
    `:t?`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      return resTexRC.x * outTexShape[1] + resTexRC.y;
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${e[0]}, ${e[1]}));
      return resTexRC.x * ${e[1]} + resTexRC.y;
    }
  `}function E$(r,e,t){if(t)return`
    ivec3 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec3(b, r, c);
    }
  `;let n=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)],o=Math.ceil(r[2]/2),s=o*Math.ceil(r[1]/2);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${n[0]}, ${n[1]}));
      int index = resTexRC.x * ${n[1]} + resTexRC.y;

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${o});
      int c = imod(index, ${o}) * 2;

      return ivec3(b, r, c);
    }
  `}function N$(r,e,t){if(t)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${eo(["r","c","d"],r)}
    return ivec3(r, c, d);
  }
`;let n=Jt(["r","c","d"],r);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;
      ${n}
      return ivec3(r, c, d);
    }
  `}function R$(r,e,t){if(t)return`
    ivec4 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int texelsInLogicalRow = int(ceil(float(outShape[3]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatchN = texelsInBatch * outShape[1];

      int b2 = index / texelsInBatchN;
      index -= b2 * texelsInBatchN;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec4(b2, b, r, c);
    }
  `;let n=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)],o=Math.ceil(r[r.length-1]/2),s=o*Math.ceil(r[r.length-2]/2),i=s,u="",l="b, r, c";for(let a=2;a<r.length-1;a++)i*=r[r.length-a-1],u=`
      int b${a} = index / ${i};
      index -= b${a} * ${i};
    `+u,l=`b${a}, `+l;return`
    ivec${r.length} getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${n[0]}, ${n[1]}));
      int index = resTexRC.x * ${n[1]} + resTexRC.y;

      ${u}

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${o});
      int c = imod(index, ${o}) * 2;

      return ivec${r.length}(${l});
    }
  `}function A$(r,e,t){if(t)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${eo(["r","c","d","d2"],r)}
      return ivec4(r, c, d, d2);
    }
  `;let n=Jt(["r","c","d","d2"],r);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;
      ${n}
      return ivec4(r, c, d, d2);
    }
  `}function $$(r,e){let t=Jt(["r","c","d","d2","d3"],r);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${e[0]},
                             ${e[1]}));

      int index = resTexRC.x * ${e[1]} + resTexRC.y;

      ${t}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function F$(r,e){let t=Jt(["r","c","d","d2","d3","d4"],r);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;

      ${t}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function D$(r,e,t){let n=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)];if(b.arraysEqual(r,e))return t?`
      ivec2 getOutputCoords() {
        ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
        return 2 * ivec2(resultUV.yx * vec2(packedTexShape[0], packedTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(${n[0]}, ${n[1]}));
      }
    `;let o=Math.ceil(r[1]/2);return t?`
    ivec2 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));

      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;
      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${n[0]}, ${n[1]}));

      int index = resTexRC.x * ${n[1]} + resTexRC.y;
      int r = 2 * (index / ${o});
      int c = imod(index, ${o}) * 2;

      return ivec2(r, c);
    }
  `}function M$(r,e,t){return b.arraysEqual(r,e)?t?`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(outTexShape[0], outTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(${e[0]}, ${e[1]}));
      }
    `:r[1]===1?t?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(index, 0);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${e[0]}, ${e[1]}));
        int index = resTexRC.x * ${e[1]} + resTexRC.y;
        return ivec2(index, 0);
      }
    `:r[0]===1?t?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(0, index);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${e[0]}, ${e[1]}));
        int index = resTexRC.x * ${e[1]} + resTexRC.y;
        return ivec2(0, index);
      }
    `:t?`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      int r = index / outShape[1];
      int c = index - r * outShape[1];
      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;
      int r = index / ${r[1]};
      int c = index - r * ${r[1]};
      return ivec2(r, c);
    }
  `}function to(r){return`offset${r}`}function P$(r){let e=r.name,t="get"+e.charAt(0).toUpperCase()+e.slice(1),n=ke();return`
    vec4 ${t}() {
      return ${n.texture2D}(${e}, halfCR);
    }
  `}function O$(r,e){let t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1);if(r.shapeInfo.isUniform)return`float ${n}() {return ${t};}`;let[o,s]=r.shapeInfo.texShape;if(o===1&&s===1)return`
      float ${n}() {
        return sampleTexture(${t}, halfCR);
      }
    `;let i=to(t);if(e)return`
    float ${n}() {
      vec2 uv = uvFromFlat(${t}TexShape[0], ${t}TexShape[1], ${i});
      return sampleTexture(${t}, uv);
    }
  `;let[u,l]=r.shapeInfo.texShape;return`
    float ${n}() {
      vec2 uv = uvFromFlat(${u}, ${l}, ${i});
      return sampleTexture(${t}, uv);
    }
  `}function B$(r,e){let t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1),o=r.shapeInfo.texShape,s=ke();if(e)return`
    vec4 ${n}(int index) {
      ivec2 packedTexShape = ivec2(ceil(float(${t}TexShape[0]) / 2.0), ceil(float(${t}TexShape[1]) / 2.0));
      vec2 uv = packedUVfrom1D(
        packedTexShape[0], packedTexShape[1], index);
      return ${s.texture2D}(${t}, uv);
    }
  `;let i=[Math.ceil(o[0]/2),Math.ceil(o[1]/2)];return`
    vec4 ${n}(int index) {
      vec2 uv = packedUVfrom1D(
        ${i[0]}, ${i[1]}, index);
      return ${s.texture2D}(${t}, uv);
    }
  `}function L$(r,e){let t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1);if(r.shapeInfo.isUniform)return`
      float ${n}(int index) {
        ${xs(r)}
      }
    `;let o=r.shapeInfo.texShape,s=o[0],i=o[1];if(i===1&&s===1)return`
      float ${n}(int index) {
        return sampleTexture(${t}, halfCR);
      }
    `;let u=to(t);return i===1?e?`
      float ${n}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${u}) + 0.5) / float(${t}TexShape[0]));
        return sampleTexture(${t}, uv);
      }
    `:`
      float ${n}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${u}) + 0.5) / ${s}.0);
        return sampleTexture(${t}, uv);
      }
    `:s===1?e?`
      float ${n}(int index) {
        vec2 uv = vec2((float(index + ${u}) + 0.5) / float(${t}TexShape[1]), 0.5);
        return sampleTexture(${t}, uv);
      }
    `:`
      float ${n}(int index) {
        vec2 uv = vec2((float(index + ${u}) + 0.5) / ${i}.0, 0.5);
        return sampleTexture(${t}, uv);
      }
    `:e?`
    float ${n}(int index) {
      vec2 uv = uvFromFlat(${t}TexShape[0], ${t}TexShape[1], index + ${u});
      return sampleTexture(${t}, uv);
    }
  `:`
    float ${n}(int index) {
      vec2 uv = uvFromFlat(${s}, ${i}, index + ${u});
      return sampleTexture(${t}, uv);
    }
  `}function U$(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=r.shapeInfo.texShape,i=s[0],u=s[1],l=ke();if(s!=null&&b.arraysEqual(t,s))return e?`
      vec4 ${o}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${n}TexShape[1], ${n}TexShape[0]);

        return ${l.texture2D}(${n}, uv);
      }
    `:`
      vec4 ${o}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${u}.0, ${i}.0);

        return ${l.texture2D}(${n}, uv);
      }
    `;if(e)return`
    vec4 ${o}(int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${n}TexShape[0]) / 2.0), ceil(float(${n}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${n}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom2D(valuesPerRow, packedTexShape[0], packedTexShape[1], row, col);
      return ${l.texture2D}(${n}, uv);
    }
  `;let a=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)],c=Math.ceil(t[1]/2);return`
    vec4 ${o}(int row, int col) {
      vec2 uv = packedUVfrom2D(${c}, ${a[0]}, ${a[1]}, row, col);
      return ${l.texture2D}(${n}, uv);
    }
  `}function W$(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=r.shapeInfo.texShape;if(s!=null&&b.arraysEqual(t,s)){if(e)return`
      float ${o}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `;let m=s[0],d=s[1];return`
    float ${o}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${d}.0, ${m}.0);
      return sampleTexture(${n}, uv);
    }
  `}let{newShape:i,keptDims:u}=b.squeezeShape(t),l=i;if(l.length<t.length){let m=bs(r,l),d=["row","col"];return`
      ${gs(m,e)}
      float ${o}(int row, int col) {
        return ${o}(${ys(d,u)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${t[1]}, 1)));
        ${xs(r)}
      }
    `;let a=s[0],c=s[1],p=to(n);return c===1?e?`
      float ${o}(int row, int col) {
        float index = dot(vec3(row, col, ${p}), vec3(${n}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${n}TexShape[0]));
        return sampleTexture(${n}, uv);
      }
    `:`
    float ${o}(int row, int col) {
      float index = dot(vec3(row, col, ${p}), vec3(${t[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${a}.0);
      return sampleTexture(${n}, uv);
    }
  `:a===1?e?`
      float ${o}(int row, int col) {
        float index = dot(vec3(row, col, ${p}), vec3(${n}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${n}TexShape[1]), 0.5);
        return sampleTexture(${n}, uv);
      }
    `:`
    float ${o}(int row, int col) {
      float index = dot(vec3(row, col, ${p}), vec3(${t[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${c}.0, 0.5);
      return sampleTexture(${n}, uv);
    }
  `:e?`
      float ${o}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${n}Shape[1] + col + ${p};
        vec2 uv = uvFromFlat(${n}TexShape[0], ${n}TexShape[1], index);
        return sampleTexture(${n}, uv);
      }
    `:`
  float ${o}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${t[1]} + col + ${p};
    vec2 uv = uvFromFlat(${a}, ${c}, index);
    return sampleTexture(${n}, uv);
  }
`}function V$(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=r.shapeInfo.texShape,i=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)];if(t[0]===1){let m=t.slice(1),d=[1,2],f=bs(r,m),h=["b","row","col"];return`
        ${uC(f,e)}
        vec4 ${o}(int b, int row, int col) {
          return ${o}(${ys(h,d)});
        }
      `}let u=ke();if(e)return`
    vec4 ${o}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${n}TexShape[0]) / 2.0), ceil(float(${n}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${n}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${n}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${u.texture2D}(${n}, uv);
    }
  `;let l=i[0],a=i[1],c=Math.ceil(t[2]/2),p=c*Math.ceil(t[1]/2);return`
    vec4 ${o}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${l}, ${a}, ${p}, ${c}, b, row, col);
      return ${u.texture2D}(${n}, uv);
    }
  `}function G$(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=t[1]*t[2],i=t[2],{newShape:u,keptDims:l}=b.squeezeShape(t),a=u;if(a.length<t.length){let h=bs(r,a),g=["row","col","depth"];return`
        ${gs(h,e)}
        float ${o}(int row, int col, int depth) {
          return ${o}(${ys(g,l)});
        }
      `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${s}, ${i}, 1)));
        ${xs(r)}
      }
    `;let c=r.shapeInfo.texShape,p=c[0],m=c[1],d=r.shapeInfo.flatOffset;if(m===s&&d==null)return e?`
      float ${o}(int row, int col, int depth) {
        int stride1 = ${n}Shape[2];
        float texR = float(row);
        float texC = dot(vec2(col, depth), vec2(stride1, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `:`
        float ${o}(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(${i}, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(${m}.0, ${p}.0);
          return sampleTexture(${n}, uv);
        }
      `;if(m===i&&d==null)return e?`
      float ${o}(int row, int col, int depth) {
        float texR = dot(vec2(row, col), vec2(${n}Shape[1], 1));
        float texC = float(depth);
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `:`
    float ${o}(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(${t[1]}, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${m}.0, ${p}.0);
      return sampleTexture(${n}, uv);
    }
  `;let f=to(n);return e?`
    float ${o}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${n}Shape[1] * ${n}Shape[2];
      int stride1 = ${n}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${f};
      vec2 uv = uvFromFlat(${n}TexShape[0], ${n}TexShape[1], index);
      return sampleTexture(${n}, uv);
    }
    `:`
      float ${o}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${s} + col * ${i} + depth + ${f};
        vec2 uv = uvFromFlat(${p}, ${m}, index);
        return sampleTexture(${n}, uv);
      }
  `}function z$(r,e){let t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1),o=ke();if(e)return`
    vec4 ${n}(int b2, int b, int row, int col) {
      int valuesPerRow = int(ceil(float(${t}Shape[3]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${t}Shape[2]) / 2.0));
      int index = b * texelsInBatch + (row / 2) * valuesPerRow + (col / 2);
      texelsInBatch *= ${t}Shape[1];
      index = b2 * texelsInBatch + index;
      ivec2 packedTexShape = ivec2(ceil(float(${t}TexShape[0]) / 2.0), ceil(float(${t}TexShape[1]) / 2.0));
      int texR = index / packedTexShape[1];
      int texC = index - texR * packedTexShape[1];
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(packedTexShape[1], packedTexShape[0]); return ${o.texture2D}(${t}, uv);
    }
  `;let s=r.shapeInfo.logicalShape,i=s.length,u=r.shapeInfo.texShape,l=[Math.ceil(u[0]/2),Math.ceil(u[1]/2)],a=l[0],c=l[1],p=Math.ceil(s[i-1]/2),m=p*Math.ceil(s[i-2]/2),d="int b, int row, int col",f=`b * ${m} + (row / 2) * ${p} + (col / 2)`;for(let h=2;h<i-1;h++)d=`int b${h}, `+d,m*=s[i-h-1],f=`b${h} * ${m} + `+f;return`
    vec4 ${n}(${d}) {
      int index = ${f};
      int texR = index / ${c};
      int texC = index - texR * ${c};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${c}, ${a});
      return ${o.texture2D}(${t}, uv);
    }
  `}function H$(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=t[3],i=t[2]*s,u=t[1]*i,{newShape:l,keptDims:a}=b.squeezeShape(t);if(l.length<t.length){let y=bs(r,l),w=["row","col","depth","depth2"];return`
      ${gs(y,e)}
      float ${o}(int row, int col, int depth, int depth2) {
        return ${o}(${ys(w,a)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${u}, ${i}, ${s}, 1)));
        ${xs(r)}
      }
    `;let c=r.shapeInfo.flatOffset,p=r.shapeInfo.texShape,m=p[0],d=p[1],f=`int stride2 = ${n}Shape[3];`,h=`int stride1 = ${n}Shape[2] * stride2;`,g=`int stride0 = ${n}Shape[1] * stride1;`;if(d===u&&c==null)return e?`
      float ${o}(int row, int col, int depth, int depth2) {
        ${f}
        ${h}
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(stride1, stride2, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `:`
      float ${o}(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(${i}, ${s}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${d}.0, ${m}.0);
        return sampleTexture(${n}, uv);
      }
    `;if(d===s&&c==null)return e?`
      float ${o}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${n}Shape[1] * ${n}Shape[2], ${n}Shape[2], 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `:`
      float ${o}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${t[1]*t[2]}, ${t[2]}, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${d}.0, ${m}.0);
        return sampleTexture(${n}, uv);
      }
    `;let x=to(n);return e?`
    float ${o}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${f}
      ${h}
      ${g}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${n}TexShape[0], ${n}TexShape[1], index + ${x});
      return sampleTexture(${n}, uv);
    }
  `:`
    float ${o}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${i} +
          depth * ${s} + depth2;
      vec2 uv = uvFromFlat(${m}, ${d}, index + ${x});
      return sampleTexture(${n}, uv);
    }
  `}function K$(r){let e=r.shapeInfo.logicalShape,t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1),o=e[4],s=e[3]*o,i=e[2]*s,u=e[1]*i,{newShape:l,keptDims:a}=b.squeezeShape(e);if(l.length<e.length){let h=bs(r,l),g=["row","col","depth","depth2","depth3"];return`
      ${gs(h)}
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        return ${n}(${ys(g,a)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${u}, ${i}, ${s}, ${o})) +
          depth3;
        ${xs(r)}
      }
    `;let c=r.shapeInfo.flatOffset,p=r.shapeInfo.texShape,m=p[0],d=p[1];if(d===u&&c==null)return`
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${i}, ${s}, ${o}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${d}.0, ${m}.0);
        return sampleTexture(${t}, uv);
      }
    `;if(d===o&&c==null)return`
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${e[1]*e[2]*e[3]},
               ${e[2]*e[3]}, ${e[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${d}.0, ${m}.0);
        return sampleTexture(${t}, uv);
      }
    `;let f=to(t);return`
    float ${n}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${i} + depth * ${s} +
          depth2 * ${o} + depth3 + ${f};
      vec2 uv = uvFromFlat(${m}, ${d}, index);
      return sampleTexture(${t}, uv);
    }
  `}function q$(r){let e=r.shapeInfo.logicalShape,t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1),{newShape:o,keptDims:s}=b.squeezeShape(e);if(o.length<e.length){let g=bs(r,o),x=["row","col","depth","depth2","depth3","depth4"];return`
      ${gs(g)}
      float ${n}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${n}(${ys(x,s)});
      }
    `}let i=e[5],u=e[4]*i,l=e[3]*u,a=e[2]*l,c=e[1]*a;if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${c}, ${a}, ${l}, ${u})) +
          dot(
            vec2(depth3, depth4),
            vec2(${i}, 1)));
        ${xs(r)}
      }
    `;let p=r.shapeInfo.flatOffset,m=r.shapeInfo.texShape,d=m[0],f=m[1];if(f===c&&p==null)return`
      float ${n}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${a}, ${l}, ${u}, ${i})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${d}.0);
        return sampleTexture(${t}, uv);
      }
    `;if(f===i&&p==null)return`
      float ${n}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${e[1]*e[2]*e[3]*e[4]},
               ${e[2]*e[3]*e[4]},
               ${e[3]*e[4]},
               ${e[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${d}.0);
        return sampleTexture(${t}, uv);
      }
    `;let h=to(t);return`
    float ${n}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${c} + col * ${a} + depth * ${l} +
          depth2 * ${u} + depth3 * ${i} + depth4 + ${h};
      vec2 uv = uvFromFlat(${d}, ${f}, index);
      return sampleTexture(${t}, uv);
    }
  `}function xs(r){let e=r.name,t=b.sizeFromShape(r.shapeInfo.logicalShape);return t<2?`return ${e};`:`
    for (int i = 0; i < ${t}; i++) {
      if (i == index) {
        return ${e}[i];
      }
    }
  `}function j$(r,e){let t=r.name,n=t.charAt(0).toUpperCase()+t.slice(1),o="get"+n+"AtOutCoords",s=r.shapeInfo.logicalShape.length,i=e.logicalShape.length,u=aC(r.shapeInfo.logicalShape,e.logicalShape),l=ee(i),a=i-s,c,p=["x","y","z","w","u","v"];s===0?c="":i<2&&u.length>=1?c="coords = 0;":c=u.map(y=>`coords.${p[y+a]} = 0;`).join(`
`);let m="";i<2&&s>0?m="coords":m=r.shapeInfo.logicalShape.map((y,w)=>`coords.${p[w+a]}`).join(", ");let d="return outputValue;",h=b.sizeFromShape(r.shapeInfo.logicalShape)===1,x=b.sizeFromShape(e.logicalShape)===1;if(s===1&&!h&&!x)d=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(h&&!x)i===1?d=`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:d=`
        return vec4(outputValue.x);
      `;else if(u.length){let y=s-2,w=s-1;u.indexOf(y)>-1&&u.indexOf(w)>-1?d="return vec4(outputValue.x);":u.indexOf(y)>-1?d="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":u.indexOf(w)>-1&&(d="return vec4(outputValue.xx, outputValue.zz);")}return`
    vec4 ${o}() {
      ${l} coords = getOutputCoords();
      ${c}
      vec4 outputValue = get${n}(${m});
      ${d}
    }
  `}function X$(r,e){let t=r.name,n=t.charAt(0).toUpperCase()+t.slice(1),o="get"+n+"AtOutCoords",s=e.texShape,i=r.shapeInfo.texShape,u=r.shapeInfo.logicalShape.length,l=e.logicalShape.length;if(!r.shapeInfo.isUniform&&u===l&&r.shapeInfo.flatOffset==null&&b.arraysEqual(i,s))return`
      float ${o}() {
        return sampleTexture(${t}, resultUV);
      }
    `;let a=ee(l),c=aC(r.shapeInfo.logicalShape,e.logicalShape),p=l-u,m,d=["x","y","z","w","u","v"];u===0?m="":l<2&&c.length>=1?m="coords = 0;":m=c.map(h=>`coords.${d[h+p]} = 0;`).join(`
`);let f="";return l<2&&u>0?f="coords":f=r.shapeInfo.logicalShape.map((h,g)=>`coords.${d[g+p]}`).join(", "),`
    float ${o}() {
      ${a} coords = getOutputCoords();
      ${m}
      return get${n}(${f});
    }
  `}function ee(r){if(r<=1)return"int";if(r===2)return"ivec2";if(r===3)return"ivec3";if(r===4)return"ivec4";if(r===5)return"ivec5";if(r===6)return"ivec6";throw Error(`GPU for rank ${r} is not yet supported`)}function Vl(r,e,t){let{newShape:n,keptDims:o}=b.squeezeShape(e),s=e.length,i=r&&s===3&&e[0]===1,u=i?e.slice(1):n,l=!r&&s>1&&!b.arraysEqual(e,t)&&n.length<s||i;return{useSqueezeShape:l,uniformShape:l?u:e,keptDims:o}}function bs(r,e){let t=JSON.parse(JSON.stringify(r));return t.shapeInfo.logicalShape=e,t}function ys(r,e){return e.map(t=>r[t]).join(", ")}function pC(r,e,t,n){let o=t.map((c,p)=>{let m={logicalShape:c.shape,texShape:c.isUniform?null:c.texData.texShape,isUniform:c.isUniform,isPacked:c.isUniform?!1:c.texData.isPacked,flatOffset:null};return c.texData!=null&&c.texData.slice!=null&&c.texData.slice.flatOffset>0&&(m.flatOffset=c.texData.slice.flatOffset),{name:e.variableNames[p],shapeInfo:m}}),s=o.map(c=>c.shapeInfo),i={logicalShape:n.shape,texShape:n.texData.texShape,isUniform:!1,isPacked:n.texData.isPacked,flatOffset:null},u=iC(o,i,e),l=Wy(r.gl,u),a=r.createProgram(l);return _().get("ENGINE_COMPILE_ONLY")?{program:e,fragmentShader:l,source:u,webGLProgram:a,inShapeInfos:s,outShapeInfo:i,variablesLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:(r.buildVao(a),Object.assign({program:e,fragmentShader:l,source:u,webGLProgram:a,inShapeInfos:s,outShapeInfo:i},Ph(r,e,a)))}function Ph(r,e,t){let n=[],o=[],s,i,u,l=null,a=null;a=r.getUniformLocation(t,"NAN",!1),_().getNumber("WEBGL_VERSION")===1&&(l=r.getUniformLocation(t,"INFINITY",!1));let c=!1;for(let p of e.variableNames){let m={name:p,uniform:r.getUniformLocation(t,p,c),offset:r.getUniformLocation(t,`offset${p}`,c)};e.enableShapeUniforms&&(m.shape=r.getUniformLocation(t,`${p}Shape`,c),m.texShape=r.getUniformLocation(t,`${p}TexShape`,c)),n.push(m)}if(e.enableShapeUniforms&&(s=r.getUniformLocation(t,"outShape",c),u=r.getUniformLocation(t,"outShapeStrides",c),i=r.getUniformLocation(t,"outTexShape",c)),e.customUniforms)for(let p of e.customUniforms)o.push(r.getUniformLocation(t,p.name,c));return{variablesLocations:n,customUniformLocations:o,infLoc:l,nanLoc:a,outShapeLocation:s,outShapeStridesLocation:u,outTexShapeLocation:i}}function cC(r,e){if(r.length!==e.length)throw Error(`Binary was compiled with ${r.length} inputs, but was executed with ${e.length} inputs`);r.forEach((t,n)=>{let o=t.logicalShape,s=e[n],i=s.shape;if(!b.arraysEqual(o,i))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${o} and ${i} must match`);if(t.isUniform&&s.isUniform)return;let u=t.texShape,l=s.isUniform?null:s.texData.texShape;if(!b.arraysEqual(u,l))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${u} and ${l} must match`)})}function mC(r,e,t,n,o){e.program.enableShapeUniforms||(cC(e.inShapeInfos,t),cC([e.outShapeInfo],[n]));let s=n.texData.texture,i=n.texData.texShape;n.texData.isPacked?r.setOutputPackedMatrixTexture(s.texture,i[0],i[1]):r.setOutputMatrixTexture(s.texture,i[0],i[1]),r.setProgram(e.webGLProgram),r.bindVertexArray(e.webGLProgram.vao),_().getNumber("WEBGL_VERSION")===1&&e.infLoc!==null&&r.gl.uniform1f(e.infLoc,1/0),e.nanLoc!==null&&r.gl.uniform1f(e.nanLoc,NaN);for(let l=0;l<t.length;++l){let a=t[l],{uniform:c,offset:p,shape:m,texShape:d}=e.variablesLocations[l];if(m){let{uniformShape:f}=Vl(e.program.packedInputs,a.shape,a.texData.texShape);switch(f.length){case 1:r.gl.uniform1iv(m,new Int32Array(f));break;case 2:r.gl.uniform2iv(m,new Int32Array(f));break;case 3:r.gl.uniform3iv(m,new Int32Array(f));break;case 4:r.gl.uniform4iv(m,new Int32Array(f));break;default:break}}if(d&&r.gl.uniform2i(d,a.texData.texShape[0],a.texData.texShape[1]),c!=null){if(a.isUniform){if(b.sizeFromShape(a.shape)<2)r.gl.uniform1f(c,a.uniformValues[0]);else{let f=a.uniformValues;f instanceof Float32Array||(f=new Float32Array(f)),r.gl.uniform1fv(c,f)}continue}a.texData.slice!=null&&p!=null&&r.gl.uniform1i(p,a.texData.slice.flatOffset),r.setInputMatrixTexture(a.texData.texture.texture,c,l)}}let u=e.outShapeLocation;if(u)switch(n.shape.length){case 1:r.gl.uniform1iv(u,new Int32Array(n.shape));break;case 2:r.gl.uniform2iv(u,new Int32Array(n.shape));break;case 3:r.gl.uniform3iv(u,new Int32Array(n.shape));break;case 4:r.gl.uniform4iv(u,new Int32Array(n.shape));break;default:break}if(e.outShapeStridesLocation){let l=b.computeStrides(n.shape);switch(n.shape.length){case 2:r.gl.uniform1iv(e.outShapeStridesLocation,new Int32Array(l));break;case 3:r.gl.uniform2iv(e.outShapeStridesLocation,new Int32Array(l));break;case 4:r.gl.uniform3iv(e.outShapeStridesLocation,new Int32Array(l));break;default:break}}if(e.outTexShapeLocation&&r.gl.uniform2i(e.outTexShapeLocation,n.texData.texShape[0],n.texData.texShape[1]),e.program.customUniforms&&o)for(let l=0;l<e.program.customUniforms.length;++l){let a=e.program.customUniforms[l],c=e.customUniformLocations[l],p=o[l];if(a.type==="float")r.gl.uniform1fv(c,p);else if(a.type==="vec2")r.gl.uniform2fv(c,p);else if(a.type==="vec3")r.gl.uniform3fv(c,p);else if(a.type==="vec4")r.gl.uniform4fv(c,p);else if(a.type==="int")r.gl.uniform1iv(c,p);else if(a.type==="ivec2")r.gl.uniform2iv(c,p);else if(a.type==="ivec3")r.gl.uniform3iv(c,p);else if(a.type==="ivec4")r.gl.uniform4iv(c,p);else throw Error(`uniform type ${a.type} is not supported yet.`)}r.executeProgram()}function dC(r,e,t){let n="";e.concat(t).forEach(i=>{let u=i.texData!=null&&i.texData.slice!=null&&i.texData.slice.flatOffset>0;if(r.enableShapeUniforms&&!i.isUniform){let l=i.texData.texShape,{useSqueezeShape:a,uniformShape:c,keptDims:p}=Vl(r.packedInputs,i.shape,l),m="",d="",f="";if(c.length===1&&r.packedInputs){let S=[Math.ceil(l[0]/2),Math.ceil(l[1]/2)];m=`${S[0]>1}_${S[1]>1}`}else if(c.length===2&&!r.packedInputs)d=`${c[0]>1}_${c[1]>1}`;else if(c.length>2&&!r.packedInputs){let S=b.computeStrides(c);f=`${S[0]===l[1]}_${S[S.length-1]===l[1]}`}let h=i.shape.length,g=c.length===2&&b.arraysEqual(i.shape,l),x=b.sizeFromShape(i.shape)===1,y=C.getBroadcastDims(i.shape,t.shape),w=!r.packedInputs&&h===t.shape.length&&b.arraysEqual(l,t.texData.texShape),I=r.packedInputs||c.length>2?"":`${l[0]>1}_${l[1]>1}`;n+=`${h}_${w}_${a?p:""}_${c.length}_${x}_${y}_${g}_${m}_${d}_${f}_${I}_${u}`}else{let l=i.isUniform?"uniform":i.texData.texShape;n+=`${i.shape}_${l}_${u}`}});let o=r.userCode,s=r.constructor.name;return s+="_"+n+"_"+o+`${_().getNumber("WEBGL_VERSION")}`,s}function fe(r){return _().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&r<=4}var Gl=class{constructor(e){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=Jr.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let t=ke();this.outputShape=e,this.enableShapeUniforms=fe(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?eo(["r","c","d"],e):Jt(["r","c","d"],e)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        ${t.output} = result;
      }
    `}};var zl=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=Jr.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let t=ke();this.outputShape=e,this.enableShapeUniforms=fe(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?eo(["r","c","d"],e):Jt(["r","c","d"],e)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        ${t.output} = result;
      }
    `}};var Hl=class{constructor(e){this.variableNames=["A"],this.outTexUsage=Ye.DOWNLOAD;let t=ke();this.outputShape=e,this.userCode=`
      ${Wl}

      void main() {
        float x = getAAtOutCoords();
        ${t.output} = encode_float(x);
      }
    `}};var Kl=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=Ye.DOWNLOAD;let t=ke();this.outputShape=e,this.userCode=`
      ${Wl}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${t.output} = encode_float(x);
      }
    `}};var Z$={R:0,G:1,B:2,A:3},Ga=class{constructor(e,t=!1,n="RGBA"){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=ke();this.outputShape=e,this.enableShapeUniforms=fe(this.outputShape.length);let s="result";t&&(s="floor(result * 255. + 0.5)");let i="";for(let u=0;u<n.length;u++){let l=n[u];i+=`
          if(offset == ${u}) {
            result = values[${Z$[l]}];
          }`}this.userCode=`
      ${this.enableShapeUniforms?fs():ds(e)}

      void main() {
        ivec3 coords = getOutputCoords();
        int flatIndex = getFlatIndex(coords);
        float result = 0.;
        int offset = imod(flatIndex, ${n.length});

        flatIndex = idiv(flatIndex, ${n.length}, 1.);

        int r = flatIndex / texShape[1];
        if (r < texShape[0]) {
          int c = imod(flatIndex, texShape[1]);
          vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
          vec4 values = ${o.texture2D}(A, uv);
          ${i}
        }
        ${o.output} = vec4(${s}, 0., 0., 0.);
      }
    `}};var ql=class{constructor(e,t=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];let n=ke();this.outputShape=e,this.enableShapeUniforms=fe(this.outputShape.length);let o="",s="result";t&&(s="floor(result * 255. + 0.5)");for(let i=0;i<=1;i++)for(let u=0;u<=1;u++){let l=i*2+u;o+=`
          localCoords = coords;
          if(localCoords[2] + ${u} < ${this.enableShapeUniforms?"outShape[2]":`${e[2]}`}) {
          localCoords[2] += ${u};
          if (localCoords[1] + ${i} < ${this.enableShapeUniforms?"outShape[1]":`${e[1]}`}) {
            localCoords[1] += ${i};

            flatIndex = getFlatIndex(localCoords);
            offset = imod(flatIndex, 4);

            flatIndex = idiv(flatIndex, 4, 1.);

            int r = flatIndex / texShape[1];
            int c = imod(flatIndex, texShape[1]);
            vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
            values = ${n.texture2D}(A, uv);

            if (offset == 0) {
              result[${l}] = values[0];
            } else if (offset == 1) {
              result[${l}] = values[1];
            } else if (offset == 2) {
              result[${l}] = values[2];
            } else {
              result[${l}] = values[3];
            }
          }
        }
        `}this.userCode=`
        ${this.enableShapeUniforms?fs():ds(e)}

        void main() {
          ivec3 coords = getOutputCoords();

          vec4 result = vec4(0.);
          int flatIndex, r, c, offset;
          ivec3 localCoords;
          vec2 uv;
          vec4 values;

          ${o}

          ${n.output} = ${s};
        }
    `}};function fC(r){let e=ke(),t=`${e.version}
    precision highp float;
    ${e.attribute} vec3 clipSpacePos;
    ${e.attribute} vec2 uv;
    ${e.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return Uy(r,t)}function hC(r){let e=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return zy(r,e)}function gC(r){let e=new Uint16Array([0,1,2,2,1,3]);return Hy(r,e)}function za(r,e,t,n,o,s){qy(e,t);let i=Ky(r),u=r.TEXTURE_2D;return G(r,()=>r.bindTexture(u,i)),G(r,()=>r.texParameteri(u,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE)),G(r,()=>r.texParameteri(u,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)),G(r,()=>r.texParameteri(u,r.TEXTURE_MIN_FILTER,r.NEAREST)),G(r,()=>r.texParameteri(u,r.TEXTURE_MAG_FILTER,r.NEAREST)),_().getNumber("WEBGL_VERSION")===1?G(r,()=>r.texImage2D(u,0,n,e,t,0,o,s,null)):G(r,()=>r.texStorage2D(u,1,n,e,t)),G(r,()=>r.bindTexture(r.TEXTURE_2D,null)),{texture:i,texShape:[t,e]}}function Oh(r){return r.internalFormatFloat}function xC(r,e,t,n){let[o,s]=Zn(e,t);return za(r,o,s,Oh(n),n.textureFormatFloat,r.FLOAT)}function Bh(r){return r.internalFormatHalfFloat}function bC(r,e,t,n){let[o,s]=Zn(e,t);return za(r,o,s,Bh(n),n.textureFormatFloat,n.textureTypeHalfFloat)}function Lh(r){return r.downloadTextureFormat}function yC(r,e,t,n){let[o,s]=Zn(e,t);return za(r,o,s,Lh(n),r.RGBA,r.UNSIGNED_BYTE)}function Uh(r){return r.internalFormatPackedFloat}function CC(r,e,t,n){let[o,s]=lr(e,t);return za(r,o,s,Uh(n),r.RGBA,r.FLOAT)}function Wh(r){return r.internalFormatPackedHalfFloat}function wC(r,e,t,n){let[o,s]=lr(e,t);return za(r,o,s,Wh(n),r.RGBA,n.textureTypeHalfFloat)}function IC(r,e,t){return G(r,()=>r.bindBuffer(r.ARRAY_BUFFER,t)),Fh(r,e,"clipSpacePos",t,3,20,0)&&Fh(r,e,"uv",t,2,20,12)}function vC(r,e,t,n,o,s){G(r,()=>r.bindTexture(r.TEXTURE_2D,e));let i,u,l;o instanceof Uint8Array?(i=new Uint8Array(t*n*4),u=r.UNSIGNED_BYTE,l=r.RGBA):(i=new Float32Array(t*n*4),u=r.FLOAT,l=s.internalFormatPackedFloat),i.set(o),_().getNumber("WEBGL_VERSION")===2?G(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,t,n,r.RGBA,u,i)):G(r,()=>r.texImage2D(r.TEXTURE_2D,0,l,t,n,0,r.RGBA,u,i)),G(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function SC(r,e,t){G(r,()=>r.bindTexture(r.TEXTURE_2D,e)),t.data instanceof Uint8Array?_().getNumber("WEBGL_VERSION")===2?G(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,t.width,t.height,r.RGBA,r.UNSIGNED_BYTE,t.data)):G(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,t.width,t.height,0,r.RGBA,r.UNSIGNED_BYTE,t.data)):_().getNumber("WEBGL_VERSION")===2?G(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,t)):G(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,t)),G(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function _C(r,e,t,n){let o=r.createBuffer();G(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,o));let u=4*4*e*t;return G(r,()=>r.bufferData(r.PIXEL_PACK_BUFFER,u,r.STREAM_READ)),G(r,()=>r.readPixels(0,0,t,e,r.RGBA,r.FLOAT,0)),G(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,null)),o}function kC(r,e,t){let n=r,o=new Float32Array(t);return n.bindBuffer(n.PIXEL_PACK_BUFFER,e),n.getBufferSubData(n.PIXEL_PACK_BUFFER,0,o),n.bindBuffer(n.PIXEL_PACK_BUFFER,null),o}function TC(r,e,t,n){let[o,s]=Zn(e,t),i=4,u=new Uint8Array(Oy(e*t,i));return G(r,()=>r.readPixels(0,0,o,s,n.downloadTextureFormat,r.UNSIGNED_BYTE,u)),new Float32Array(u.buffer)}function EC(r,e,t,n,o,s,i,u){let l=r,a=new Float32Array(By(s,i));return l.bindBuffer(l.PIXEL_PACK_BUFFER,e),l.getBufferSubData(l.PIXEL_PACK_BUFFER,0,a),l.bindBuffer(l.PIXEL_PACK_BUFFER,null),a}function NC(r,e,t){let n=new Float32Array(e*t*4);return G(r,()=>r.readPixels(0,0,t,e,r.RGBA,r.FLOAT,n)),n}var Cs=class{constructor(e){this.outputTexture=null,this.program=null,this.disposed=!1,this.itemsToPoll=[];let t=_().getNumber("WEBGL_VERSION");if(e!=null?(this.gl=e,Py(t,e)):this.gl=St(t),e=this.gl,_().getNumber("WEBGL_VERSION")===2){let s=e;this.createVertexArray=()=>G(s,()=>s.createVertexArray()),this.bindVertexArray=i=>G(s,()=>s.bindVertexArray(i)),this.deleteVertexArray=i=>G(s,()=>s.deleteVertexArray(i)),this.getVertexArray=()=>G(s,()=>s.getParameter(s.VERTEX_ARRAY_BINDING))}else if(e!=null){let s=e.getExtension("OES_vertex_array_object");if(s==null)throw new Error("All WebGL1 implementations are expected to offer OES_vertex_array_object.");this.createVertexArray=()=>G(e,()=>s.createVertexArrayOES()),this.bindVertexArray=i=>G(e,()=>s.bindVertexArrayOES(i)),this.deleteVertexArray=i=>G(e,()=>s.deleteVertexArrayOES(i)),this.getVertexArray=()=>G(e,()=>e.getParameter(s.VERTEX_ARRAY_BINDING_OES))}let n="WEBGL_color_buffer_float",o="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),_().getNumber("WEBGL_VERSION")===1){let s="OES_texture_float",i="OES_texture_half_float";if(this.textureFloatExtension=Ua(this.gl,s),Dt(this.gl,i))this.textureHalfFloatExtension=Ua(this.gl,i);else if(_().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(n),Dt(this.gl,o))this.colorBufferHalfFloatExtension=Ua(this.gl,o);else if(_().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(n="EXT_color_buffer_float",Dt(this.gl,n))this.colorBufferFloatExtension=this.gl.getExtension(n);else if(Dt(this.gl,o))this.colorBufferHalfFloatExtension=this.gl.getExtension(o);else throw new Error("GL context does not support color renderable floats");this.vertexBuffer=hC(this.gl),this.indexBuffer=gC(this.gl),this.framebuffer=jy(this.gl),this.textureConfig=La(this.gl,this.textureHalfFloatExtension)}get debug(){return _().getBool("DEBUG")}dispose(){if(this.disposed)return;this.program!=null&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),this.outputTexture!=null&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let e=this.gl;G(e,()=>e.finish()),G(e,()=>e.bindFramebuffer(e.FRAMEBUFFER,null)),G(e,()=>e.deleteFramebuffer(this.framebuffer)),G(e,()=>e.bindBuffer(e.ARRAY_BUFFER,null)),G(e,()=>e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,null)),G(e,()=>e.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(e,t){return this.throwIfDisposed(),xC(this.gl,e,t,this.textureConfig)}createFloat16MatrixTexture(e,t){return this.throwIfDisposed(),bC(this.gl,e,t,this.textureConfig)}createUnsignedBytesMatrixTexture(e,t){return this.throwIfDisposed(),yC(this.gl,e,t,this.textureConfig)}uploadPixelDataToTexture(e,t){this.throwIfDisposed(),SC(this.gl,e,t)}uploadDenseMatrixToTexture(e,t,n,o){this.throwIfDisposed(),vC(this.gl,e,t,n,o,this.textureConfig)}createFloat16PackedMatrixTexture(e,t){return this.throwIfDisposed(),wC(this.gl,e,t,this.textureConfig)}createPackedMatrixTexture(e,t){return this.throwIfDisposed(),CC(this.gl,e,t,this.textureConfig)}deleteMatrixTexture(e){this.throwIfDisposed(),this.outputTexture===e&&(Dh(this.gl,this.framebuffer),this.outputTexture=null),G(this.gl,()=>this.gl.deleteTexture(e))}downloadByteEncodedFloatMatrixFromOutputTexture(e,t,n){return this.downloadMatrixDriver(e,()=>TC(this.gl,t,n,this.textureConfig))}downloadPackedMatrixFromBuffer(e,t,n,o,s,i){return EC(this.gl,e,t,n,o,s,i,this.textureConfig)}downloadFloat32MatrixFromBuffer(e,t){return kC(this.gl,e,t)}createBufferFromTexture(e,t,n){this.bindTextureToFrameBuffer(e);let o=_C(this.gl,t,n,this.textureConfig);return this.unbindTextureToFrameBuffer(),o}createAndWaitForFence(){let e=this.createFence(this.gl);return this.pollFence(e)}createFence(e){let t,n;if(_().getBool("WEBGL_FENCE_API_ENABLED")){let o=e,s=o.fenceSync(o.SYNC_GPU_COMMANDS_COMPLETE,0);e.flush(),n=()=>{let i=o.clientWaitSync(s,0,0);return i===o.ALREADY_SIGNALED||i===o.CONDITION_SATISFIED},t=s}else _().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(t=this.beginQuery(),this.endQuery(),n=()=>this.isQueryAvailable(t,_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):n=()=>!0;return{query:t,isFencePassed:n}}downloadMatrixFromPackedTexture(e,t,n){return this.downloadMatrixDriver(e,()=>NC(this.gl,t,n))}createProgram(e){this.throwIfDisposed();let t=this.gl;this.vertexShader==null&&(this.vertexShader=fC(t));let n=Vy(t);G(t,()=>t.attachShader(n,this.vertexShader)),G(t,()=>t.attachShader(n,e)),Gy(t,n);let o=Object.assign(n,{vao:this.createVertexArray()});return this.debug&&Bl(t,o),o}buildVao(e){this.setProgram(e),this.bindVertexArray(e.vao);let t=this.gl;G(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.indexBuffer)),IC(t,e,this.vertexBuffer)}deleteProgram(e){this.throwIfDisposed(),e===this.program&&(this.program=null),e!=null&&(G(this.gl,()=>this.gl.deleteProgram(e)),this.deleteVertexArray(e.vao))}setProgram(e){this.throwIfDisposed(),this.program=e,this.program!=null&&this.debug&&Bl(this.gl,this.program),G(this.gl,()=>this.gl.useProgram(e))}getUniformLocation(e,t,n=!0){return this.throwIfDisposed(),n?Xy(this.gl,e,t):Yy(this.gl,e,t)}getAttributeLocation(e,t){return this.throwIfDisposed(),G(this.gl,()=>this.gl.getAttribLocation(e,t))}getUniformLocationNoThrow(e,t){return this.throwIfDisposed(),this.gl.getUniformLocation(e,t)}setInputMatrixTexture(e,t,n){this.throwIfDisposed(),this.throwIfNoProgram(),Qy(this.gl,e,t,n)}setOutputMatrixTexture(e,t,n){this.setOutputMatrixTextureDriver(e,n,t)}setOutputPackedMatrixTexture(e,t,n){this.throwIfDisposed();let[o,s]=lr(t,n);this.setOutputMatrixTextureDriver(e,o,s)}setOutputMatrixWriteRegion(e,t,n,o){this.setOutputMatrixWriteRegionDriver(n,e,o,t)}setOutputPackedMatrixWriteRegion(e,t,n,o){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){this.program!=null&&Bl(this.gl,this.program),Wa(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let e=this.gl;if(this.debug){let t=this.getVertexArray();console.assert(t===this.program.vao,"VAO changed between setProgram and executeProgram!"),this.debugValidate()}G(e,()=>e.drawElements(e.TRIANGLES,6,e.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),G(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension==null&&(this.disjointQueryTimerExtension=Ua(this.gl,_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if(_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let n=this.gl,o=this.getQueryTimerExtensionWebGL2(),s=n.createQuery();return n.beginQuery(o.TIME_ELAPSED_EXT,s),s}let e=this.getQueryTimerExtensionWebGL1(),t=e.createQueryEXT();return e.beginQueryEXT(e.TIME_ELAPSED_EXT,t),t}endQuery(){if(_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let t=this.gl,n=this.getQueryTimerExtensionWebGL2();t.endQuery(n.TIME_ELAPSED_EXT);return}let e=this.getQueryTimerExtensionWebGL1();e.endQueryEXT(e.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(e){return await b.repeatedTry(()=>this.disposed||this.isQueryAvailable(e,_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(e,_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(e,t){if(t===0)return null;if(t===2){let n=this.gl;return n.getQueryParameter(e,n.QUERY_RESULT)/1e6}else{let n=this.getQueryTimerExtensionWebGL1();return n.getQueryObjectEXT(e,n.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(e,t){if(t===0)return!0;if(t===2){let n=this.gl,o=this.getQueryTimerExtensionWebGL2(),s=n.getQueryParameter(e,n.QUERY_RESULT_AVAILABLE);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(o.GPU_DISJOINT_EXT)),s&&!this.disjoint}else{let n=this.getQueryTimerExtensionWebGL1(),o=n.getQueryObjectEXT(e,n.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(n.GPU_DISJOINT_EXT)),o&&!this.disjoint}}pollFence(e){return new Promise(t=>{this.addItemToPoll(()=>e.isFencePassed(),()=>t())})}pollItems(){let e=eF(this.itemsToPoll.map(t=>t.isDoneFn));for(let t=0;t<=e;++t){let{resolveFn:n}=this.itemsToPoll[t];n()}this.itemsToPoll=this.itemsToPoll.slice(e+1)}addItemToPoll(e,t){if(this.itemsToPoll.push({isDoneFn:e,resolveFn:t}),this.itemsToPoll.length>1)return;let n;"setTimeoutCustom"in _().platform&&(n=_().platform.setTimeoutCustom.bind(_().platform)),b.repeatedTry(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,n)}bindTextureToFrameBuffer(e){this.throwIfDisposed(),Ll(this.gl,e,this.framebuffer),this.debug&&Wa(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture!=null?(Ll(this.gl,this.outputTexture,this.framebuffer),this.debug&&Wa(this.gl)):Dh(this.gl,this.framebuffer)}downloadMatrixDriver(e,t){this.bindTextureToFrameBuffer(e);let n=t();return this.unbindTextureToFrameBuffer(),n}setOutputMatrixTextureDriver(e,t,n){this.throwIfDisposed();let o=this.gl;Ll(o,e,this.framebuffer),this.debug&&Wa(o),this.outputTexture=e,G(o,()=>o.viewport(0,0,t,n)),G(o,()=>o.scissor(0,0,t,n))}setOutputMatrixWriteRegionDriver(e,t,n,o){this.throwIfDisposed(),G(this.gl,()=>this.gl.scissor(e,t,n,o))}throwIfDisposed(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(this.program==null)throw new Error("No GPU program is currently set.")}};function eF(r){let e=0;for(;e<r.length&&r[e]();++e);return e-1}var mg={};Kt(mg,{addImpl:()=>zh,bincountImpl:()=>$C,bincountReduceImpl:()=>FC,bitwiseAndImpl:()=>Hh,castImpl:()=>Gh,ceilImpl:()=>Kh,concatImpl:()=>Ka,equalImpl:()=>qh,expImpl:()=>jh,expm1Impl:()=>Xh,floorDivImpl:()=>Qh,floorImpl:()=>Yh,gatherNdImpl:()=>DC,gatherV2Impl:()=>MC,greaterEqualImpl:()=>Jh,greaterImpl:()=>Zh,lessEqualImpl:()=>tg,lessImpl:()=>eg,linSpaceImpl:()=>PC,logImpl:()=>rg,maxImpl:()=>OC,maximumImpl:()=>ng,minimumImpl:()=>og,multiplyImpl:()=>Xa,negImpl:()=>BC,notEqualImpl:()=>sg,prodImpl:()=>UC,raggedGatherImpl:()=>VC,raggedRangeImpl:()=>zC,raggedTensorToTensorImpl:()=>qC,rangeImpl:()=>Ya,rsqrtImpl:()=>ig,scatterImpl:()=>jC,sigmoidImpl:()=>XC,simpleAbsImpl:()=>RC,sliceImpl:()=>vs,sparseFillEmptyRowsImpl:()=>YC,sparseReshapeImpl:()=>QC,sparseSegmentReductionImpl:()=>ZC,sqrtImpl:()=>JC,squaredDifferenceImpl:()=>ug,staticRegexReplaceImpl:()=>lg,stridedSliceImpl:()=>ew,stringNGramsImpl:()=>Qa,stringSplitImpl:()=>Za,stringToHashBucketFastImpl:()=>Ja,subImpl:()=>pg,tileImpl:()=>tw,topKImpl:()=>nw,transposeImpl:()=>LC,uniqueImpl:()=>ti});function jl(r,e){Array.isArray(r)||(r=[r]),r.forEach(t=>{t!=null&&b.assert(t.dtype!=="complex64",()=>`${e} does not support complex64 tensors in the CPU backend.`)})}function RC(r){let e=new Float32Array(r.length);for(let t=0;t<r.length;++t)e[t]=Math.abs(r[t]);return e}function Ce(r){return(e,t,n,o,s)=>{let i=C.assertAndGetBroadcastShape(e,t),u=i.length,l=b.computeStrides(i),a=b.sizeFromShape(i),c=b.getTypedArrayFromDType(s,a),p=e.length,m=t.length,d=b.computeStrides(e),f=b.computeStrides(t),h=C.getBroadcastDims(e,i),g=C.getBroadcastDims(t,i);if(h.length+g.length===0)for(let x=0;x<c.length;++x)c[x]=r(n[x%n.length],o[x%o.length]);else for(let x=0;x<c.length;++x){let y=b.indexToLoc(x,u,l),w=y.slice(-p);h.forEach(R=>w[R]=0);let I=b.locToIndex(w,p,d),S=y.slice(-m);g.forEach(R=>S[R]=0);let k=b.locToIndex(S,m,f);c[x]=r(n[I],o[k])}return[c,i]}}function ws(r){let{inputs:e,backend:t}=r,{real:n,imag:o}=e,s=t.data.get(n.dataId).values,i=t.data.get(o.dataId).values,u=t.makeTensorInfo(n.shape,"complex64"),l=t.data.get(u.dataId);return l.complexTensorInfos={real:t.makeTensorInfo(n.shape,"float32",s),imag:t.makeTensorInfo(o.shape,"float32",i)},u}function Xl(r,e,t="float32"){if(t==="complex64"){let o=Xl(r,e,"float32"),s=Xl(r,e,"float32");return ws({inputs:{real:o,imag:s},backend:r})}let n=b.makeZerosTypedArray(b.sizeFromShape(e),t);return r.makeTensorInfo(e,t,n)}function Vh(r){let{inputs:e,backend:t}=r,{x:n}=e;return t.incRef(n.dataId),{dataId:n.dataId,shape:n.shape,dtype:n.dtype}}function AC(r){let{inputs:e,backend:t}=r,{input:n}=e,o=t.data.get(n.dataId).complexTensorInfos.real,s=t.data.get(o.dataId).values;return t.makeTensorInfo(o.shape,o.dtype,s)}function Gh(r,e,t,n){if(n==="int32"){let o=Int32Array.from(r);return[e,"int32",o]}if(n==="bool"){let o=b.toTypedArray([0],t),[s,i]=Ce((u,l)=>u!==l?1:0)(e,[],r,o,"bool");return[i,"bool",s]}throw new Error(`Error in Cast: failed to cast ${t} to ${n}`)}function Ha(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{dtype:s}=n;if(s==="complex64"){if(o.dtype==="complex64")return Vh({inputs:{x:o},backend:t});let c=Xl(t,o.shape,o.dtype),p=Ha({inputs:{x:o},backend:t,attrs:{dtype:"float32"}}),m=ws({inputs:{real:p,imag:c},backend:t});return t.disposeIntermediateTensorInfo(c),t.disposeIntermediateTensorInfo(p),m}if(o.dtype==="complex64"){let c=AC({inputs:{input:o},backend:t}),p=Ha({inputs:{x:c},backend:t,attrs:{dtype:s}});return t.disposeIntermediateTensorInfo(c),p}if(!b.hasEncodingLoss(o.dtype,s)){let c=Vh({inputs:{x:o},backend:t});return{dataId:c.dataId,shape:c.shape,dtype:s}}let i=t.data.get(o.dataId).values,[u,l,a]=Gh(i,o.shape,o.dtype,s);return t.makeTensorInfo(u,l,a)}function we(r,e,t,n){return t==null?({inputs:o,backend:s})=>{let{a:i,b:u}=o,l=s;jl([i,u],r);let a=l.data.get(i.dataId).values,c=l.data.get(u.dataId).values,p=i.dtype==="string"?C.fromUint8ToStringArray(a):a,m=i.dtype==="string"?C.fromUint8ToStringArray(c):c,d=n||i.dtype,[f,h]=e(i.shape,u.shape,p,m,d);return l.makeTensorInfo(h,d,f)}:({inputs:o,backend:s})=>{let{a:i,b:u}=o,l=s;if(i.dtype==="complex64"||u.dtype==="complex64"){let a=Ha({inputs:{x:i},backend:l,attrs:{dtype:"complex64"}}),c=l.data.get(a.dataId),p=c.complexTensorInfos.real,m=c.complexTensorInfos.imag,d=l.data.get(p.dataId).values,f=l.data.get(m.dataId).values,h=Ha({inputs:{x:u},backend:l,attrs:{dtype:"complex64"}}),g=l.data.get(h.dataId),x=g.complexTensorInfos.real,y=g.complexTensorInfos.imag,w=l.data.get(x.dataId).values,I=l.data.get(y.dataId).values,[S,k,R]=t(i.shape,u.shape,d,f,w,I),A=l.makeTensorInfo(R,"float32",S),D=l.makeTensorInfo(R,"float32",k),P=ws({inputs:{real:A,imag:D},backend:l});return l.disposeIntermediateTensorInfo(a),l.disposeIntermediateTensorInfo(h),l.disposeIntermediateTensorInfo(A),l.disposeIntermediateTensorInfo(D),P}else{let a=l.data.get(i.dataId).values,c=l.data.get(u.dataId).values,p=n||i.dtype,[m,d]=e(i.shape,u.shape,a,c,p);return l.makeTensorInfo(d,p,m)}}}function Is(r){return(e,t,n,o,s,i)=>{let u=C.assertAndGetBroadcastShape(e,t),l=b.sizeFromShape(u),a=u.length,c=b.computeStrides(u),p=b.getTypedArrayFromDType("float32",l),m=b.getTypedArrayFromDType("float32",l),d=C.getBroadcastDims(e,u),f=C.getBroadcastDims(t,u),h=C.mergeRealAndImagArrays(n,o),g=C.mergeRealAndImagArrays(s,i),x=e.length,y=b.computeStrides(e),w=t.length,I=b.computeStrides(t);if(d.length+f.length===0)for(let S=0;S<p.length;S++){let k=S%h.length,R=S%g.length,A=r(h[k*2],h[k*2+1],g[R*2],g[R*2+1]);p[S]=A.real,m[S]=A.imag}else for(let S=0;S<p.length;S++){let k=b.indexToLoc(S,a,c),R=k.slice(-x);d.forEach(V=>R[V]=0);let A=b.locToIndex(R,x,y),D=k.slice(-w);f.forEach(V=>D[V]=0);let P=b.locToIndex(D,w,I),L=r(h[A*2],h[A*2+1],g[P*2],g[P*2+1]);p[S]=L.real,m[S]=L.imag}return[p,m,u]}}var zh=Ce(((r,e)=>r+e)),tF=Is(((r,e,t,n)=>({real:r+t,imag:e+n}))),uQ=we("Add",zh,tF);function $C(r,e,t,n,o){let s=b.sizeFromShape(n),i=b.makeZerosTypedArray(o,t);for(let u=0;u<r.length;u++){let l=r[u];if(l<0)throw new Error("Input x must be non-negative!");l>=o||(s>0?i[l]+=e[u]:i[l]+=1)}return i}function FC(r,e,t,n=!1){let o=r.shape[0],s=r.shape[1],i=be([o,t],e.dtype);for(let u=0;u<o;u++)for(let l=0;l<s;l++){let a=r.get(u,l);if(a<0)throw new Error("Input x must be non-negative!");a>=t||(n?i.set(1,u,a):e.size>0?i.set(i.get(u,a)+e.get(u,l),u,a):i.set(i.get(u,a)+1,u,a))}return i}var Hh=Ce(((r,e)=>r&e)),hQ=we(ko,Hh);function ze(r){return(e,t,n)=>{let o=b.getArrayFromDType(t,e.length);for(let s=0;s<e.length;++s)o[s]=r(e[s],n);return o}}function Yl(r,e,t){let n=ze(e);return dt(r,n,t)}function dt(r,e,t){return({inputs:n,attrs:o,backend:s})=>{let{x:i}=n;jl(i,r);let u=s,l=u.data.get(i.dataId).values,a;if(i.dtype==="string"){if(!Array.isArray(l))throw new Error("String tensor's value was not an instance of Array");a=C.fromUint8ToStringArray(l)}else a=l;let c=t||i.dtype,p=e(a,c,o);return u.makeTensorInfo(i.shape,c,p)}}var Kh=ze(r=>Math.ceil(r)),kQ=dt(To,Kh);function Ka(r,e,t,n){let o=b.getArrayFromDType(t,b.sizeFromShape(e));if(n&&t!=="string"){let s=0;r.forEach(i=>{let u=b.sizeFromShape(i.shape);o.set(i.vals,s),s+=u})}else{let s=0;r.forEach(i=>{let u=t==="string"?C.fromUint8ToStringArray(i.vals):i.vals,l=0;for(let a=0;a<i.shape[0];++a){let c=a*e[1]+s;for(let p=0;p<i.shape[1];++p)o[c+p]=u[l++]}s+=i.shape[1]})}return o}var qh=Ce((r,e)=>r===e?1:0),FQ=we(Ro,qh,null,"bool");var jh=ze(r=>Math.exp(r)),BQ=dt("Exp",jh,"float32");var Xh=ze(r=>Math.expm1(r)),GQ=dt($o,Xh);var Yh=ze(r=>Math.floor(r)),jQ=dt(Do,Yh);var Qh=Ce((r,e)=>Math.floor(r/e)),JQ=we(Br,Qh,null,"int32");function DC(r,e,t,n,o,s,i,u,l){let a=be([n,s],t);for(let c=0;c<n;c++){let p=[],m=0;for(let d=0;d<o;d++){let f=r[c*o+d];m+=f*i[d],p.push(f)}if(m<0||m>=l/s)throw new Error(`Invalid indices: ${p} does not index into ${u}`);for(let d=0;d<s;d++)a.values[c*s+d]=e.get(...e.indexToLoc(m*s+d))}return a}function MC(r,e,t){let n=be(t,r.dtype);for(let o=0;o<n.size;++o){let i=n.indexToLoc(o).slice(),u=i[0],l=i[2],a=e.locToIndex([u,l]);i[2]=e.values[a];let c=r.locToIndex(i);0<=c&&c<r.values.length&&(n.values[o]=r.values[c])}return n}var Zh=Ce((r,e)=>r>e?1:0),uZ=we(Lr,Zh,null,"bool");var Jh=Ce((r,e)=>r>=e?1:0),dZ=we(Mo,Jh,null,"bool");var eg=Ce((r,e)=>r<e?1:0),bZ=we(Po,eg,null,"bool");var tg=Ce((r,e)=>r<=e?1:0),vZ=we(Ur,tg,null,"bool");function PC(r,e,t){let n=(e-r)/(t-1),o=b.makeZerosTypedArray(t,"float32");o[0]=r;for(let s=1;s<o.length;s++)o[s]=o[s-1]+n;return o}var rg=ze(r=>Math.log(r)),RZ=dt("Log",rg);function OC(r,e,t,n){let o=b.getTypedArrayFromDType(n,b.sizeFromShape(t));for(let s=0;s<o.length;++s){let i=s*e,u=r[i];for(let l=0;l<e;++l){let a=r[i+l];(Number.isNaN(a)||a>u)&&(u=a)}o[s]=u}return o}var ng=Ce(((r,e)=>Math.max(r,e))),OZ=we(Wr,ng);var og=Ce(((r,e)=>Math.min(r,e))),VZ=we(Oo,og);var Xa=Ce(((r,e)=>r*e)),rF=Is(((r,e,t,n)=>({real:r*t-e*n,imag:r*n+e*t}))),qZ=we(Vr,Xa,rF);function BC(r,e,t){let n=b.createScalarValue(-1,t);return Xa([],e,n,r,t)}var sg=Ce(((r,e)=>r!==e?1:0)),t9=we(Bo,sg,null,"bool");function LC(r,e,t,n,o){let s=e.length,i=b.sizeFromShape(e),u=b.computeStrides(e),l=b.computeStrides(o),a=b.getTypedArrayFromDType(t,b.sizeFromShape(o));for(let c=0;c<i;++c){let p=b.indexToLoc(c,s,u),m=new Array(p.length);for(let f=0;f<m.length;f++)m[f]=p[n[f]];let d=b.locToIndex(m,s,l);a[d]=r[c]}return a}function UC(r,e,t,n){let[o,s]=C.computeOutAndReduceShapes(r,n),i=nt(e,"int32"),u=b.makeZerosTypedArray(b.sizeFromShape(o),i),l=b.sizeFromShape(s);for(let a=0;a<u.length;++a){let c=a*l,p=1;for(let m=0;m<l;++m)p*=t[c+m];u[a]=p}return{outVals:u,outShape:o,outDtype:i}}function nF(r,e,t){r.forEach((n,o)=>{if(n<0||n>=t){let s=b.indexToLoc(o,e.length,b.computeStrides(e)).join(",");throw new Error(`indices[${s}] = ${n} is not in [0, ${t})`)}})}function oF(r,e){for(let t=0;t<r.length;++t){let n=r[t],o=t===r.length-1?e:r[t+1].length;if(n.length===0)throw new Error("Ragged splits may not be empty");if(n[0]<0)throw new Error("Ragged splits must be non-negative");if(n[n.length-1]>o)throw new Error("Ragged splits must not point past values");for(let s=1;s<n.length;++s)if(n[s-1]>n[s])throw new Error("Ragged splits must be sorted in ascending order")}}function sF(r,e,t,n){let o=[],s=0,i=e.length-1+t.length,u=new Array(i).fill(null).map(()=>[0]);oF(t,n);let l=1;for(let a=0;a<e.length-1;++a){l*=e[a];let c=e[a+1];for(let p=1;p<l+1;++p)u[a].push(p*c)}for(let a=0;a<r.length;++a){let c=r[a],p=r[a]+1;for(let m=0;m<t.length;++m){let d=t[m],f=m+e.length-1;if(f>=0){let h=u[f],g=h[h.length-1]-d[c];for(let x=c;x<p;++x)u[f].push(d[x+1]+g)}c=d[c],p=d[p]}p!==c&&(o.push([c,p]),s+=p-c)}return{outSplits:u,valueSlices:o,numValues:s}}function aF(r){let e=[];for(let t=0;t<r.length;++t){let n=r[t].length,o=b.getArrayFromDType("int32",n);e.push(o),r[t].forEach((s,i)=>o[i]=s)}return e}function WC(r,e){let t=r.slice(0,e);for(;t.length<e;)t.push(1);for(let n=e;n<r.length;n++)t[e-1]*=r[n];return t}function iF(r,e,t,n,o,s){let i=WC(e,2)[1],u=WC(s,2)[1],l=0;for(let a of t)for(let c=a[0];c<a[1];++c){for(let p=0;p<n;++p)o[l*u+p]=r[c*i+p];++l}}function uF(r,e,t,n,o){let s=e.slice();s[0]=o;let i=b.getArrayFromDType(t,b.sizeFromShape(s)),u=r.length,l=u===0?0:u/e[0];return iF(r,e,n,l,i,s),[i,s]}function VC(r,e,t,n,o,s,i,u){if(r.length===0)throw new Error("paramsNestedSplits must be non empty");if(e[0].length===0)throw new Error("Split tensors must not be scalars");let l=e[0][0]-1;if(nF(s,i,l),n.length===0)throw new Error("params.rank must be nonzero");let a=n[0],{outSplits:c,valueSlices:p,numValues:m}=sF(s,i,r,a),d=aF(c),f=uF(t,n,o,p,m);return[d,f[0],f[1]]}var GC=2147483647;function zC(r,e,t,n,o,s,i){if(e.length>1)throw new Error("starts must be a scalar or vector");if(o.length>1)throw new Error("limits must be a scalar or vector");if(i.length>1)throw new Error("deltas must be a scalar or vector");let u=e.length===0,l=o.length===0,a=i.length===0,c=[];u||c.push(e[0]),l||c.push(o[0]),a||c.push(i[0]);for(let g=1;g<c.length;++g)if(c[g]!==c[g-1])throw new Error("starts, limits, and deltas must have the same shape");let p=c.length===0?1:c[0],m=b.getArrayFromDType("int32",p+1);m[0]=0;for(let g=0;g<p;++g){let x=u?r[0]:r[g],y=l?n[0]:n[g],w=a?s[0]:s[g];if(w===0)throw new Error("Requires delta != 0");let I;if(w>0&&y<x||w<0&&y>x)I=0;else if(I=Math.ceil(Math.abs((y-x)/w)),I>GC)throw new Error(`Requires ((limit - start) / delta) <= ${GC}`);m[g+1]=m[g]+I}let d=m[p],f=b.getArrayFromDType(t,d),h=0;for(let g=0;g<p;++g){let x=m[g+1]-m[g],y=u?r[0]:r[g],w=a?s[0]:s[g];for(let I=0;I<x;++I)f[h++]=y,y+=w}return[m,f]}var Vt=C.RowPartitionType,ag=class r{constructor(e,t,n,o,s,i,u,l,a,c){this.shape=e,this.shapeShape=t,this.values=n,this.valuesShape=o,this.valuesDType=s,this.defaultValue=i,this.defaultValueShape=u,this.rowPartitionValues=l,this.rowPartitionValuesShapes=a,this.rowPartitionTypes=C.getRowPartitionTypesHelper(c),this.raggedRank=C.getRaggedRank(this.rowPartitionTypes)}getRowPartitionTypeByDimension(e){return this.rowPartitionTypes[0]===Vt.FIRST_DIM_SIZE?this.rowPartitionTypes[e+1]:this.rowPartitionTypes[e]}getRowPartitionTensor(e){return this.rowPartitionTypes[0]===Vt.FIRST_DIM_SIZE?this.rowPartitionValues[e+1]:this.rowPartitionValues[e]}getMaxWidth(e){let t=this.getRowPartitionTensor(e-1);switch(this.getRowPartitionTypeByDimension(e-1)){case Vt.VALUE_ROWIDS:return r.getMaxWidthValueRowID(t);case Vt.ROW_SPLITS:return r.getMaxWidthRowSplit(t);default:throw new Error(`Cannot handle partition type ${Vt[this.getRowPartitionTypeByDimension(e-1)]}`)}}static getMaxWidthRowSplit(e){let t=e.length;if(t===0||t===1)return 0;let n=0;for(let o=0;o<t-1;++o){let s=e[o+1]-e[o];s>n&&(n=s)}return n}static getMaxWidthValueRowID(e){let t=e.length;if(t===0)return 0;let n=0,o=e[0],s=0;for(let i=1;i<t;++i){let u=e[i];u!==o&&(o=u,s=Math.max(i-n,s),n=i)}return Math.max(t-n,s)}tensorShapeFromTensor(e,t,n=!0){if(t.length===0){if(e[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return KC(e,n)}calculateOutputSize(e){let t=this.valuesShape,n=this.defaultValueShape;C.validateDefaultValueShape(n,t);let o=this.tensorShapeFromTensor(this.shape,this.shapeShape),i=C.combineRaggedTensorToTensorShapes(this.raggedRank,o,t);i[0]<0&&(i[0]=e);for(let u=1;u<=this.raggedRank;++u)i[u]<0&&(i[u]=this.getMaxWidth(u));return i}calculateFirstParentOutputIndex(e,t,n){let o=Math.min(e,n),s=[],i=0;for(let u=0;u<o;++u,i+=t)s.push(i);for(let u=o;u<e;++u)s.push(-1);return b.assert(s.length===e,()=>"Final length of result must be equal to firstDimension."),s}calculateOutputIndexRowSplit(e,t,n,o){let s=e.length,i=[];for(let u=0;u<s-1;++u){let l=e[u+1]-e[u],a=Math.min(o,l),c=t[u];c===-1&&(a=0);for(let p=0;p<a;++p)i.push(c),c+=n;for(let p=0;p<l-a;++p)i.push(-1)}if(s>0&&i.length!==e[s-1])throw new Error("Invalid row split size.");return i}calculateOutputIndexValueRowID(e,t,n,o){let s=e.length,i=[];if(s===0)return[];let u=0,l=e[0];if(l>=t.length)throw new Error(`Got currentValueRowId=${l}, which is not less than ${t.length}`);let a=t[l];i.push(a);for(let c=1;c<s;++c){let p=e[c];if(p===l)a>=0&&(++u,u<o?a+=n:a=-1);else{if(u=0,l=p,p>=t.length)throw new Error(`Got nextValueRowId=${p} which is not less than ${t.length}`);a=t[p]}i.push(a)}if(i.length!==e.length)throw new Error("Invalid row ids.");return i}calculateOutputIndex(e,t,n,o){let s=this.getRowPartitionTensor(e),i=this.getRowPartitionTypeByDimension(e);switch(i){case Vt.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(s,t,n,o);case Vt.ROW_SPLITS:if(s.length-1>t.length)throw new Error(`Row partition size is greater than output size: ${s.length-1} > ${t.length}`);return this.calculateOutputIndexRowSplit(s,t,n,o);default:throw new Error(`Unsupported partition type: ${Vt[i]}`)}}getFirstDimensionSize(){let e=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");let t=this.rowPartitionTypes[0];switch(t){case Vt.FIRST_DIM_SIZE:return e[0];case Vt.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case Vt.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${Vt[t]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");let t=this.getFirstDimensionSize(),n=this.calculateOutputSize(t),o=new Array(this.raggedRank+1);o[o.length-1]=1;for(let l=o.length-2;l>=0;--l)o[l]=o[l+1]*n[l+1];let s=KC(n,!1),i=b.getArrayFromDType(this.valuesDType,b.sizeFromShape(s));if(o[0]*n[0]>0){let l=this.calculateFirstParentOutputIndex(t,o[0],n[0]);for(let a=1;a<=this.raggedRank;++a)l=this.calculateOutputIndex(a-1,l,o[a],n[a]);this.setOutput(this.raggedRank,l,i,s)}return[s,i]}setOutput(e,t,n,o){if(n.length===0)return;let s=this.values,i=n,u=o.slice();u=u.slice(e+1);let l=b.sizeFromShape(u),a=t.length,c=this.defaultValue;if(c.length!==l&&c.length!==1){let f=this.defaultValueShape;xe(()=>{let h=te(c,f);c=Kn(h,u).dataSync()})}let p=0,m=0,d=0;for(let f=0;f<=a;++f){let h=f<a?t[f]:-1;if(h===d){++d;continue}if(m<d){let g=s.subarray(p*l),x=i.subarray(m*l),y=(d-m)*l;HC(x,g,y)}if(f>=a){let g=n.length;h=Math.floor(g/l)}if(h>d)if(this.defaultValue.length===1)i.subarray(d*l,h*l).fill(this.defaultValue[0]),d=h;else for(;h>d;){let g=i.slice(d*l);HC(g,c,l),++d}h<0?(p=f+1,m=d):(p=f,m=d,d=m+1)}}};function HC(r,e,t){for(let n=0;n<t;n++)r[n]=e[n]}function KC(r,e){let t=[];for(let n of r){if(n<0){if(!e)throw new Error(`Dimension ${n} must be >= 0`);if(n<-1)throw new Error(`Dimension ${n} must be >= -1`);n=-1}t.push(n)}return t}function qC(r,e,t,n,o,s,i,u,l,a){return new ag(r,e,t,n,o,s,i,u,l,a).compute()}function Ya(r,e,t,n){let o=r===e,s=r<e&&t<0,i=e<r&&t>1;if(o||s||i)return b.makeZerosTypedArray(0,n);let u=Math.abs(Math.ceil((e-r)/t)),l=b.makeZerosTypedArray(u,n);e<r&&t===1&&(t=-1),l[0]=r;for(let a=1;a<l.length;a++)l[a]=l[a-1]+t;return l}var ig=ze(r=>1/Math.sqrt(r)),b9=dt(Ho,ig);function jC(r,e,t,n,o,s,i,u,l,a){let c=[n/o,o],p=r.values,m=e.values;if(n===0)return be(t,e.dtype);let d=l instanceof nr?l:be(c,e.dtype);typeof l=="string"||typeof l=="number"?d.values.fill(l):typeof l=="boolean"&&d.values.fill(+l);for(let f=0;f<s;f++){let h=[],g=0;for(let x=0;x<i;x++){let y=p[f*i+x];h.push(y),g+=y*u[x]}if(g<0||g>=n/o)throw new Error(`Invalid indices: ${h} does not index into ${t}`);for(let x=0;x<o;x++)a?d.values[g*o+x]+=m[f*o+x]:d.values[g*o+x]=e.rank===0?m[0]:m[f*o+x]}return d}var XC=ze(r=>1/(1+Math.exp(-r))),_9=Yl(Gr,r=>1/(1+Math.exp(-r)));function vs(r,e,t,n,o){let s=Le.isSliceContinous(n,e,t),i=b.sizeFromShape(t),u=b.computeStrides(n);if(s){let p=Le.computeFlatOffset(e,u);return o==="string"?r.slice(p,p+i):r.subarray(p,p+i)}let l=o==="string"?C.fromUint8ToStringArray(r):r,a=be(n,o,l),c=be(t,o);for(let p=0;p<c.size;++p){let m=c.indexToLoc(p),d=m.map((f,h)=>f+e[h]);c.set(a.get(...d),...m)}return o==="string"?C.fromStringArrayToUint8(c.values):c.values}function YC(r,e,t,n,o,s,i){let u=e[0],l=s[0],a=new Array(l),c=new Array(u),p=e[1];if(l===0){if(u!==0)throw new Error(C.getSparseFillEmptyRowsIndicesDenseShapeMismatch(u));let g=b.getArrayFromDType(t,0),x=b.getArrayFromDType(o,0);return[g,[0,p],x,a,c]}let m=!0,d=0,f=new Array(l).fill(0);for(let g=0;g<u;++g){let x=r[g*p];if(x<0)throw new Error(C.getSparseFillEmptyRowsNegativeIndexErrorMessage(g,x));if(x>=l)throw new Error(C.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(g,x,l));++f[x],m=m&&x>=d,d=x}let h=!0;for(let g=0;g<l;++g){let x=f[g]===0;a[g]=x,h=h&&!x,f[g]=Math.max(f[g],1),g>0&&(f[g]+=f[g-1])}if(h&&m){let g=r,x=n;for(let y=0;y<u;++y)c[y]=y;return[g,[u,p],x,a,c]}else{let g=f[l-1],x=b.getArrayFromDType(t,g*p),y=b.getArrayFromDType(o,g),w=new Array(l).fill(0);for(let I=0;I<u;++I){let S=r[I*p],k=w[S],R=(S===0?0:f[S-1])+k;w[S]++;for(let A=0;A<p;++A)x[R*p+A]=r[I*p+A];y[R]=n[I],c[I]=R}for(let I=0;I<l;++I)if(w[I]===0){let k=I===0?0:f[I-1];x[k*p+0]=I;for(let R=1;R<p;++R)x[k*p+R]=0;y[k]=i}return[x,[g,p],y,a,c]}}function QC(r,e,t,n,o){let s=b.sizeFromShape(n),i=e[0],u=o.length,l=[],a=1,c=-1;for(let g=0;g<u;++g){let x=o[g];if(x===-1){if(c!==-1)throw new Error(C.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(c,g));c=g,l.push(1)}else{if(x<0)throw new Error(C.getSparseReshapeNegativeOutputDimErrorMessage(g,x));a*=x,l.push(x)}}if(c!==-1){if(a<=0)throw new Error(C.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage());let g=Math.trunc(s/a);if(a*g!==s)throw new Error(C.getSparseReshapeInputOutputMultipleErrorMessage(n,l));l[c]=g}if(b.sizeFromShape(l)!==s)throw new Error(C.getSparseReshapeInputOutputMismatchErrorMessage(n,l));let m=n.length,d=[];if(m>0){d[m-1]=1;for(let g=m-2;g>=0;--g)d[g]=d[g+1]*n[g+1]}let f=[];if(u>0){f[u-1]=1;for(let g=u-2;g>=0;--g)f[g]=f[g+1]*l[g+1]}let h=b.getArrayFromDType(t,i*u);for(let g=0;g<i;++g){let x=0;for(let y=0;y<m;++y)x+=r[g*m+y]*d[y];for(let y=0;y<u;++y)h[g*u+y]=Math.trunc(x/f[y]),x%=f[y]}return[h,[i,u],l]}function ZC(r,e,t,n,o,s=!1,i=0){let u=n.length,l=[e[0],r.length/e[0]],a=l[1],p=u>0?o[u-1]+1:0;if(p<0)throw new Error(C.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let m=e.slice();m[0]=p;let d=m.reduce((w,I)=>w*I,1),f=b.getArrayFromDType(t,d);if(u===0)return p>0&&f.fill(i),[f,m];if(p<=0)throw new Error(C.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let h=0,g=1,x=0,y=o[h];for(;;){let w=0;if(g<u){if(w=o[g],y===w){++g;continue}if(y>=w)throw new Error(C.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage())}if(y<0||y>=p)throw new Error(C.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(y,p));y>x&&f.fill(i,x*a,y*a);for(let I=h;I<g;++I){let S=n[I];if(S<0||S>=l[0])throw new Error(C.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(I,n[I],l[0]));for(let k=0;k<a;k++)f[y*a+k]+=r[S*a+k]}if(s)for(let I=0;I<a;I++)f[y*a+I]/=g-h;if(h=g,++g,x=y+1,y=w,g>u)break}return x<p&&f.fill(i,x*a,p*a),[f,m]}var JC=ze(r=>Math.sqrt(r)),B9=Yl(zr,r=>Math.sqrt(r));var ug=Ce(((r,e)=>{let t=r-e;return t*t})),G9=we(jo,ug);var lg=ze((r,e)=>{let{pattern:t,replaceGlobal:n,rewrite:o}=e;return r.replace(new RegExp(t,n?"g":""),o)}),j9=dt(ju,lg);function ew(r,e,t,n){let o=be(r,e.dtype);for(let s=0;s<o.size;s++){let i=o.indexToLoc(s),u=new Array(i.length);for(let l=0;l<u.length;l++)u[l]=i[l]*t[l]+n[l];o.set(e.get(...u),...i)}return o}var cg=class{constructor(e,t,n,o,s,i){this.separator=b.encodeString(e),this.nGramWidths=t,this.leftPad=b.encodeString(n),this.rightPad=b.encodeString(o),this.padWidth=s,this.preserveShort=i}getPadWidth(e){return Math.min(this.padWidth<0?e-1:this.padWidth,e-1)}getNumNGrams(e,t){let n=this.getPadWidth(t);return Math.max(0,e+2*n-t+1)}createNGrams(e,t,n,o,s,i){for(let u=0;u<s;++u){let l=this.getPadWidth(i),a=Math.max(0,l-u),c=Math.max(0,l-(s-(u+1))),p=i-(a+c),m=t+(a>0?0:u-l),d=0;d+=a*this.leftPad.length;for(let y=0;y<p;++y)d+=e[m+y].length;d+=c*this.rightPad.length;let f=a+c+p-1;d+=f*this.separator.length,n[o+u]=new Uint8Array(d);let h=n[o+u],g=0,x=y=>y.forEach(w=>h[g++]=w);for(let y=0;y<a;++y)x(this.leftPad),x(this.separator);for(let y=0;y<p-1;++y)x(e[m+y]),x(this.separator);if(p>0){x(e[m+p-1]);for(let y=0;y<c;++y)x(this.separator),x(this.rightPad)}else{for(let y=0;y<c-1;++y)x(this.rightPad),x(this.separator);x(this.rightPad)}}}compute(e,t){let n=e.length,o=t.length;if(o>0){let l=t[0];if(l!==0)throw new Error(`First split value must be 0, got ${l}`);for(let a=1;a<o;++a){let c=t[a]>=l;if(c=c&&t[a]<=n,!c)throw new Error(`Invalid split value ${t[a]}, must be in [${l}, ${n}]`);l=t[a]}if(l!==n)throw new Error(`Last split value must be data size. Expected ${n}, got ${l}`)}let s=o-1,i=b.getArrayFromDType("int32",o);if(n===0||o===0){let l=new Array(n);for(let a=0;a<=s;++a)i[a]=0;return[l,i]}i[0]=0;for(let l=1;l<=s;++l){let a=t[l]-t[l-1],c=0;this.nGramWidths.forEach(p=>{c+=this.getNumNGrams(a,p)}),this.preserveShort&&a>0&&c===0&&(c=1),i[l]=i[l-1]+c}let u=new Array(i[s]);for(let l=0;l<s;++l){let a=t[l],c=i[l];if(this.nGramWidths.forEach(p=>{let m=t[l+1]-t[l],d=this.getNumNGrams(m,p);this.createNGrams(e,a,u,c,d,p),c+=d}),this.preserveShort&&c===i[l]){let p=t[l+1]-t[l];if(p===0)continue;let m=p+2*this.padWidth;this.createNGrams(e,a,u,c,1,m)}}return[u,i]}};function Qa(r,e,t,n,o,s,i,u){return new cg(t,n,o,s,i,u).compute(r,e)}function lF(r,e,t,n){if(!r.length)return;if(e.length===0){for(let s=0;s<r.length;++s)n.push(r.subarray(s,s+1));return}if(e.length===1){let s=e[0],i=r.indexOf(s);for(;i!==-1;){let u=r.subarray(0,i);(!t||u.length!==0)&&n.push(u),r=r.subarray(i+1),i=r.indexOf(s)}(!t||r.length!==0)&&n.push(r);return}let o=0;for(let s=0;s<r.length+1;s++)if(s===r.length||e.indexOf(r[s])!==-1){let i=r.subarray(o,s);(!t||i.length!==0)&&n.push(i),o=s+1}}function Za(r,e,t){let n=r.length,o=[],s=0,i=0,u=new Array(n);for(let m=0;m<n;++m){let d=o.length;lF(r[m],e,t,o);let f=o.length-d;u[m]=f,s+=f,i=Math.max(i,f)}let l=b.getArrayFromDType("int32",s*2),a=new Array(s),c=[n,i],p=0;for(let m=0;m<n;++m)for(let d=0;d<u[m];++d)l[p*2]=m,l[p*2+1]=d,a[p]=o[p],++p;return[l,a,c]}function Ja(r,e){let t=b.getArrayFromDType("int32",r.length);for(let n=0;n<r.length;++n)t[n]=b.fingerPrint64(r[n]).modulo(e).getLowBitsUnsigned();return t}var pg=Ce(((r,e)=>r-e)),cF=Is(((r,e,t,n)=>({real:r-t,imag:e-n}))),iJ=we("Sub",pg,cF);function tw(r,e){let t=new Array(r.rank);for(let o=0;o<t.length;o++)t[o]=r.shape[o]*e[o];let n=be(t,r.dtype);for(let o=0;o<n.values.length;++o){let s=n.indexToLoc(o),i=new Array(r.rank);for(let l=0;l<i.length;l++)i[l]=s[l]%r.shape[l];let u=r.locToIndex(i);n.values[o]=r.values[u]}return n}var ei=(r,e)=>{let t=e.value-r.value;return t===0?r.index-e.index:t};function rw(r,e,t=0,n=r.length-1){for(;n>t;){if(n-t>600){let u=n-t+1,l=e-t+1,a=Math.log(u),c=.5*Math.exp(2*a/3),p=.5*Math.sqrt(a*c*(u-c)/u)*Math.sign(l-u/2),m=Math.max(t,Math.floor(e-l*c/u+p)),d=Math.min(n,Math.floor(e+(u-l)*c/u+p));rw(r,e,m,d)}let o=r[e],s=t,i=n;for(b.swap(r,t,e),ei(r[n],o)>0&&b.swap(r,t,n);s<i;){for(b.swap(r,s,i),s++,i--;ei(r[s],o)<0;)s=s+1;for(;ei(r[i],o)>0;)i=i-1}ei(r[t],o)===0?b.swap(r,t,i):(i=i+1,b.swap(r,i,n)),i<=e&&(t=i+1),e<=i&&(n=i-1)}}function nw(r,e,t,n,o){let s=e[e.length-1],[i,u]=[r.length/s,s],l=b.getTypedArrayFromDType(t,i*n),a=b.getTypedArrayFromDType("int32",i*n);for(let p=0;p<i;p++){let m=p*u,d=r.subarray(m,m+u),f=new Array(d.length);d.forEach((y,w)=>f[w]={value:y,index:w}),n<f.length&&(rw(f,n),f=f.slice(0,n)),o&&f.sort(ei);let h=p*n,g=l.subarray(h,h+n),x=a.subarray(h,h+n);for(let y=0;y<n;y++)g[y]=f[y].value,x[y]=f[y].index}let c=e.slice();return c[c.length-1]=n,[be(c,t,l),be(c,"int32",a)]}function ti(r,e,t,n){let o=b.parseAxisParam(e,t)[0],s=[1,t[0],1];for(let f=0;f<o;f++)s[0]*=t[f];s[1]=t[o];for(let f=o+1;f<t.length;f++)s[2]*=t[f];let i=new Map,u=new Int32Array(t[o]),l=new nr(s,n,r),a=[],c=s[0]===1&&s[2]===1;for(let f=0;f<t[o];f++){let h;if(c)h=r[f].toString();else{let x=[];for(let y=0;y<s[0];y++)for(let w=0;w<s[2];w++)x.push(l.get(y,f,w));h=x.join(",")}let g=i.get(h);if(g!=null)u[f]=g;else{let x=i.size;i.set(h,x),u[f]=x,a.push(f)}}let p=s.slice();p[1]=i.size;let m=new nr(p,n);a.forEach((f,h)=>{for(let g=0;g<s[0];g++)for(let x=0;x<s[2];x++)m.set(l.get(g,f,x),g,h,x)});let d=t.slice();return d[o]=p[1],{outputValues:m.values,outputShape:d,indices:u}}var{addImpl:ow,bincountImpl:Zl,bincountReduceImpl:sw,bitwiseAndImpl:aw,castImpl:iw,ceilImpl:uw,concatImpl:lw,equalImpl:cw,expImpl:pw,expm1Impl:mw,floorImpl:dw,gatherNdImpl:fw,gatherV2Impl:hw,greaterImpl:gw,greaterEqualImpl:xw,lessImpl:bw,lessEqualImpl:yw,linSpaceImpl:Cw,logImpl:ww,maxImpl:Iw,maximumImpl:vw,minimumImpl:Sw,multiplyImpl:_w,negImpl:kw,notEqualImpl:Tw,prodImpl:Ew,raggedGatherImpl:Nw,raggedRangeImpl:Rw,raggedTensorToTensorImpl:Aw,rangeImpl:$w,rsqrtImpl:Fw,scatterImpl:Dw,sigmoidImpl:Mw,simpleAbsImpl:Jl,sliceImpl:Pw,sparseFillEmptyRowsImpl:Ow,sparseReshapeImpl:Bw,sparseSegmentReductionImpl:ec,sqrtImpl:Lw,staticRegexReplaceImpl:Uw,stridedSliceImpl:Ww,stringNGramsImpl:Vw,stringSplitImpl:Gw,stringToHashBucketFastImpl:zw,subImpl:Hw,tileImpl:Kw,topKImpl:qw,transposeImpl:ro,uniqueImpl:jw}=mg;function dg(r,e){return["x","y","z","w","u","v"].slice(0,e).map(t=>`${r}.${t}`)}function Ae(r,e){return e===1?[r]:dg(r,e)}function Xw(r,e){if(r===1)return"rc";let t="";for(let n=0;n<r;n++)t+=e[n],n<r-1&&(t+=",");return t}var tc=class{constructor(e){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=e,this.rank=e.length,this.enableShapeUniforms=fe(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let t=Ae("rc",this.rank),n=ee(this.rank),o=this.getOutOfBoundsCondition(t),s=this.getSetup(t),i=this.getOutput(t);this.userCode=`
        void main() {
          ${n} rc = getOutputCoords();

          if(${o}) {
            setOutput(vec4(0));
          } else {
            ${s}

            setOutput(vec4(${i}));
          }
        }
      `}}getSourceCoordsArr(e){let t=[];for(let n=0;n<=1;n++)for(let o=0;o<=1;o++){let s=`${n===0?"r":"rp1"}, ${o===0?"c":"cp1"}`;for(let i=2;i<this.rank;i++)s=`${e[e.length-1-i]},`+s;t.push(s)}return t}getOutOfBoundsCondition(e){if(this.rank===1)return`rc > ${this.enableShapeUniforms?"outShape":this.outputShape[0]}`;let t="";for(let n=this.rank-2;n<this.rank;n++)t+=`${e[n]} >= ${this.enableShapeUniforms?`outShape[${n}]`:this.outputShape[n]}`,n<this.rank-1&&(t+="||");return t}getSetup(e){if(this.rank===1)return"";let t=e.slice(-2),n=this.enableShapeUniforms?`outShape[${this.rank} - 1]`:this.outputShape[this.rank-1],o=this.enableShapeUniforms?`outShape[${this.rank} - 2]`:this.outputShape[this.rank-2];return`
      int r = ${t[0]};
      int c = ${t[1]};
      int rp1 = r + 1;
      int cp1 = c + 1;

      bool cEdge = cp1 >= ${n};
      bool rEdge = rp1 >= ${o};
    `}getOutput(e){let t=this.getSourceCoordsArr(e);return this.rank===1?`getA(rc), (rc + 1 >= ${this.enableShapeUniforms?"outShape":this.outputShape[0]} ? 0. : getA(rc + 1)), 0, 0`:`getA(${t[0]}),
            cEdge ? 0. : getA(${t[1]}),
            rEdge ? 0. : getA(${t[2]}),
            rEdge || cEdge ? 0. : getA(${t[3]})`}};var Ss=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=e,this.enableShapeUniforms=fe(this.outputShape.length);let n="";for(let o=0;o<4;o++){let s="thisRC = rc;";o%2===1&&(s+="thisRC.z += 1;"),o>1&&(s+="thisRC.y += 1;"),n+=`
        ${s}
        ${o>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${o}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${o>0?"}":""}
      `}this.userCode=`
      ${pF(t,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?fs():ds(e)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":e[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":e[2]};

        ${n}

        setOutput(result);
      }
    `}};function pF(r,e){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${e?sC(["r","c","d"],"inputShape"):Jt(["r","c","d"],r)}
      return ivec3(r, c, d);
    }
  `}var rc=class{constructor(e){this.gpgpu=e,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.usedTextures={},this.logEnabled=!1}acquireTexture(e,t,n){let o=Qw(t,n),s=Zw(e,o,n);s in this.freeTextures||(this.freeTextures[s]=[]),s in this.usedTextures||(this.usedTextures[s]=[]);let i=Yw(e,o,this.gpgpu.gl,this.gpgpu.textureConfig,n);if(this.freeTextures[s].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=i,this.log();let l=this.freeTextures[s].pop();return this.usedTextures[s].push(l),l}let u;return o===je.PACKED_2X2_FLOAT32?u=this.gpgpu.createPackedMatrixTexture(e[0],e[1]):o===je.PACKED_2X2_FLOAT16?u=this.gpgpu.createFloat16PackedMatrixTexture(e[0],e[1]):o===je.UNPACKED_FLOAT32?u=this.gpgpu.createFloat32MatrixTexture(e[0],e[1]):o===je.UNPACKED_FLOAT16?u=this.gpgpu.createFloat16MatrixTexture(e[0],e[1]):o===je.PACKED_4X1_UNSIGNED_BYTE&&(u=this.gpgpu.createUnsignedBytesMatrixTexture(e[0],e[1])),this.usedTextures[s].push(u),this.numUsedTextures++,this._numBytesAllocated+=i,this.log(),u}releaseTexture(e,t,n,o){if(this.freeTextures==null)return;let s=Qw(n,o),i=Zw(t,s,o);i in this.freeTextures||(this.freeTextures[i]=[]);let u=Yw(t,s,this.gpgpu.gl,this.gpgpu.textureConfig,o),l=_().getNumber("WEBGL_DELETE_TEXTURE_THRESHOLD");l!==-1&&this._numBytesAllocated>l?(this.gpgpu.deleteMatrixTexture(e.texture),this._numBytesAllocated-=u):(this.freeTextures[i].push(e),this.numFreeTextures++,this._numBytesFree+=u),this.numUsedTextures--;let a=this.usedTextures[i],c=a&&a.indexOf(e);if(c==null||c<0)throw new Error("Cannot release a texture that was never provided by this texture manager");a[c]=a[a.length-1],a.pop(),this.log()}log(){if(!this.logEnabled)return;let e=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${e})`);let t=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*t)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let e in this.freeTextures)this.freeTextures[e].forEach(t=>{this.gpgpu.deleteMatrixTexture(t.texture)});for(let e in this.usedTextures)this.usedTextures[e].forEach(t=>{this.gpgpu.deleteMatrixTexture(t.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}};function mF(r,e){let t=r;if(e===t.R32F)return 4;if(e===t.R16F)return 2;if(e===t.RGBA32F)return 16;if(e===r.RGBA)return 16;if(e===t.RGBA16F)return 8;if(e===t.RGBA8)return 4;throw new Error(`Unknown internal format ${e}`)}function Yw(r,e,t,n,o){let s=dF(e,n),i;if(o){let[l,a]=lr(r[0],r[1]);i=l*a}else{let[l,a]=Zn(r[0],r[1]);i=l*a}let u=mF(t,s);return i*u}function dF(r,e){switch(r){case je.PACKED_2X2_FLOAT32:return Uh(e);case je.PACKED_2X2_FLOAT16:return Wh(e);case je.UNPACKED_FLOAT32:return Oh(e);case je.UNPACKED_FLOAT16:return Bh(e);case je.PACKED_4X1_UNSIGNED_BYTE:return Lh(e);default:throw new Error(`Unknown physical texture type ${r}`)}}function fF(r){return _().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?r?je.PACKED_2X2_FLOAT32:je.UNPACKED_FLOAT32:r?je.PACKED_2X2_FLOAT16:je.UNPACKED_FLOAT16}function Qw(r,e){if(r===Ye.UPLOAD)return je.PACKED_2X2_FLOAT32;if(r===Ye.RENDER||r==null)return fF(e);if(r===Ye.DOWNLOAD||r===Ye.PIXELS)return je.PACKED_4X1_UNSIGNED_BYTE;throw new Error(`Unknown logical texture type ${r}`)}function Zw(r,e,t){return`${r[0]}_${r[1]}_${e}_${t}`}var Xe=class{constructor(e,t){this.variableNames=["A"],this.outputShape=e,this.enableShapeUniforms=fe(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${t}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},Ue="if (isnan(x)) return x;",Jw="return x;",fg="return abs(x);";var eI="return (x >= 0.0) ? x : (exp(x) - 1.0);",tI=Ue+`
  return (x < 0.0) ? 0.0 : x;
`,rI=Ue+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,pr="return x;",nI="return 1.0 / (1.0 + exp(-1.0 * x));";var sI="return x;",aI=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,iI=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,uI=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,lI="return 1.0 / (1.0 + exp(-1.0 * x));",ft=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.enableShapeUniforms=fe(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${t}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}};var nc=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=e,this.enableShapeUniforms=fe(this.outputShape.length);let t=e.length,n=Ae("rc",t),o=ee(t),s=Xw(t,n),i=n.slice(-2),u=t<=1?"rc":`vec2(${i.join(",")})`;this.userCode=`
      void main() {
        ${o} rc = getOutputCoords();
        vec4 packedInput = getA(${s});

        setOutput(getChannel(packedInput, ${u}));
      }
    `}};var gF=ur.whereImpl,xF=1e-7,bF=1e-4,oc={};function yF(r){return r in oc||(oc[r]={}),oc[r]}var CF=_().getNumber("CPU_HANDOFF_SIZE_THRESHOLD"),wF=600;function IF(){return _().global.screen==null?1024:_().global.screen.height*_().global.screen.width*window.devicePixelRatio*wF/1024/1024}var ri=class r extends gr{nextDataId(){return r.nextDataId++}constructor(e){if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!_().getBool("HAS_WEBGL"))throw new Error("WebGL is not supported on this device");let t;if(e!=null){if(e instanceof Cs)t=e;else{let n=St(_().getNumber("WEBGL_VERSION"),e);t=new Cs(n)}this.binaryCache={},this.gpgpuCreatedLocally=!1}else{let n=St(_().getNumber("WEBGL_VERSION"));t=new Cs(n),this.binaryCache=yF(_().getNumber("WEBGL_VERSION")),this.gpgpuCreatedLocally=!0}this.gpgpu=t,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new rc(this.gpgpu),this.numMBBeforeWarning=IF(),this.texData=new pn(this,Yt())}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}writeTexture(e,t,n,o,s,i){let u=this.makeTensorInfo(t,n),l=this.texData.get(u.dataId);l.isPacked=!1,l.texture={texture:e,texShape:[o,s]},l.texShape=[o,s];let a=Va(t),c=new Ga(a,!1,i),p=this.runWebGLProgram(c,[u],n,[[o,s]]);return p.shape=t,l.texture=null,this.disposeIntermediateTensorInfo(u),p.dataId}write(e,t,n){if((_().getBool("WEBGL_CHECK_NUMERICAL_PROBLEMS")||_().getBool("DEBUG"))&&this.checkNumericalProblems(e),n==="complex64"&&e!=null)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");let o={id:this.nextDataId()};return this.texData.set(o,{shape:t,dtype:n,values:e,usage:Ye.UPLOAD,refCount:1}),o}refCount(e){return this.texData.has(e)?this.texData.get(e).refCount:0}incRef(e){let t=this.texData.get(e);t.refCount++}decRef(e){if(this.texData.has(e)){let t=this.texData.get(e);t.refCount--}}move(e,t,n,o,s){if(_().getBool("DEBUG")&&this.checkNumericalProblems(t),o==="complex64")throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(e,{shape:n,dtype:o,values:t,usage:Ye.UPLOAD,refCount:s})}disposeIntermediateTensorInfo(e){this.disposeData(e.dataId)}readSync(e){let t=this.texData.get(e),{values:n,dtype:o,complexTensorInfos:s,slice:i,shape:u,isPacked:l}=t;if(i!=null){let m;l?m=new ft(u,pr):m=new Xe(u,pr);let d=this.runWebGLProgram(m,[{dataId:e,shape:u,dtype:o}],o),f=this.readSync(d.dataId);return this.disposeIntermediateTensorInfo(d),f}if(n!=null)return this.convertAndCacheOnCPU(e);if(o==="string")return n;let a=this.activeTimers!=null,c;a&&(c=b.now());let p;if(o==="complex64"){let m=this.readSync(s.real.dataId),d=this.readSync(s.imag.dataId);p=C.mergeRealAndImagArrays(m,d)}else p=this.getValuesFromTexture(e);return a&&(this.downloadWaitMs+=b.now()-c),this.convertAndCacheOnCPU(e,p)}async read(e){if(this.pendingRead.has(e)){let f=this.pendingRead.get(e);return new Promise(h=>f.push(h))}let t=this.texData.get(e),{values:n,shape:o,slice:s,dtype:i,complexTensorInfos:u,isPacked:l}=t;if(s!=null){let f;l?f=new ft(o,pr):f=new Xe(o,pr);let h=this.runWebGLProgram(f,[{dataId:e,shape:o,dtype:i}],i),g=this.read(h.dataId);return this.disposeIntermediateTensorInfo(h),g}if(n!=null)return this.convertAndCacheOnCPU(e);if(_().getBool("DEBUG")&&!_().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")&&_().getNumber("WEBGL_VERSION")===2)throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");let a=null,c;if(i!=="complex64"&&_().get("WEBGL_BUFFER_SUPPORTED")){c=this.decode(e);let f=this.texData.get(c.dataId);a=this.gpgpu.createBufferFromTexture(f.texture.texture,...Ba(o))}this.pendingRead.set(e,[]),i!=="complex64"&&await this.gpgpu.createAndWaitForFence();let p;if(i==="complex64"){let f=await Promise.all([this.read(u.real.dataId),this.read(u.imag.dataId)]),h=f[0],g=f[1];p=C.mergeRealAndImagArrays(h,g)}else if(a==null)p=this.getValuesFromTexture(e);else{let f=b.sizeFromShape(o);p=this.gpgpu.downloadFloat32MatrixFromBuffer(a,f)}if(c!=null&&this.disposeIntermediateTensorInfo(c),a!=null){let f=this.gpgpu.gl;G(f,()=>f.deleteBuffer(a))}let m=this.convertAndCacheOnCPU(e,p),d=this.pendingRead.get(e);return this.pendingRead.delete(e),d.forEach(f=>f(m)),this.pendingDisposal.has(e)&&(this.pendingDisposal.delete(e),this.disposeData(e)&&Yt().removeDataId(e,this),this.pendingDeletes--),m}readToGPU(e,t={}){let n=this.texData.get(e),{values:o,shape:s,slice:i,dtype:u,isPacked:l,texture:a}=n;if(u==="complex64")throw new Error("Does not support reading texture for complex64 dtype.");if(i!=null){let d;l?d=new ft(s,pr):d=new Xe(s,pr);let f=this.runWebGLProgram(d,[{dataId:e,shape:s,dtype:u}],u),h=this.readToGPU(f,t);return this.disposeIntermediateTensorInfo(f),h}if(a==null)throw o!=null?new Error("Data is not on GPU but on CPU."):new Error("There is no data on GPU or CPU.");let c=this.decode(e,t.customTexShape),p=Yt().makeTensorFromTensorInfo(c),m=this.texData.get(c.dataId);return Object.assign({tensorRef:p},m.texture)}bufferSync(e){let t=this.readSync(e.dataId);if(e.dtype==="string")try{let n=t.map(o=>b.decodeString(o));return be(e.shape,e.dtype,n)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return be(e.shape,e.dtype,t)}checkNumericalProblems(e){if(e!=null)for(let t=0;t<e.length;t++){let n=e[t];if(!Ly(n))throw _().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error(`The value ${n} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${n} cannot be represented on this device.`)}}getValuesFromTexture(e){let{shape:t,dtype:n,isPacked:o}=this.texData.get(e),s=b.sizeFromShape(t);if(_().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")){let m=this.decode(e),d=this.texData.get(m.dataId),f=this.gpgpu.downloadMatrixFromPackedTexture(d.texture.texture,...Ba(t)).subarray(0,s);return this.disposeIntermediateTensorInfo(m),f}let i=_().getBool("WEBGL_PACK")&&o===!0,u=i?Va(t):t,l=i?new Kl(u):new Hl(u),a=this.runWebGLProgram(l,[{shape:u,dtype:n,dataId:e}],"float32"),c=this.texData.get(a.dataId),p=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(c.texture.texture,c.texShape[0],c.texShape[1]).subarray(0,s);return this.disposeIntermediateTensorInfo(a),p}timerAvailable(){return _().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0}time(e){let t=this.activeTimers,n=[],o=!1;this.programTimersStack==null?(this.programTimersStack=n,o=!0):this.activeTimers.push(n),this.activeTimers=n,e();let s=b.flatten(this.activeTimers.map(l=>l.query)).filter(l=>l!=null),i=b.flatten(this.activeTimers.map(l=>l.name)).filter(l=>l!=null);this.activeTimers=t,o&&(this.programTimersStack=null);let u={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if(_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0){let l=await Promise.all(s);u.kernelMs=b.sum(l),u.getExtraProfileInfo=()=>l.map((a,c)=>({name:i[c],ms:a})).map(a=>`${a.name}: ${a.ms}`).join(", ")}else u.kernelMs={error:"WebGL query timers are not supported in this environment."};return this.uploadWaitMs=0,this.downloadWaitMs=0,u})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return _().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?this.gpgpu.beginQuery():{startMs:b.now(),endMs:null}}endTimer(e){return _().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?(this.gpgpu.endQuery(),e):(e.endMs=b.now(),e)}async getQueryTime(e){if(_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0)return this.gpgpu.waitForQueryAndGetTime(e);let t=e;return t.endMs-t.startMs}disposeData(e,t=!1){if(this.pendingDisposal.has(e))return!1;if(!this.texData.has(e))return!0;if(t?this.texData.get(e).refCount=0:this.texData.get(e).refCount--,!t&&this.texData.get(e).refCount>0)return!1;if(this.pendingRead.has(e))return this.pendingDisposal.add(e),this.pendingDeletes++,!1;this.releaseGPUData(e);let{complexTensorInfos:n}=this.texData.get(e);return n!=null&&(this.disposeData(n.real.dataId,t),this.disposeData(n.imag.dataId,t)),this.texData.delete(e),!0}releaseGPUData(e){let{texture:t,dtype:n,texShape:o,usage:s,isPacked:i,slice:u}=this.texData.get(e),l=u&&u.origDataId||e,a=this.dataRefCount.get(l);a>1?this.dataRefCount.set(l,a-1):(this.dataRefCount.delete(l),t!=null&&(this.numBytesInGPU-=this.computeBytes(o,n),this.textureManager.releaseTexture(t,o,s,i)));let c=this.texData.get(e);c.texture=null,c.texShape=null,c.isPacked=!1,c.slice=null}getTexture(e){return this.uploadToGPU(e),this.texData.get(e).texture.texture}getDataInfo(e){return this.texData.get(e)}shouldExecuteOnCPU(e,t=CF){return _().getBool("WEBGL_CPU_FORWARD")&&e.every(n=>this.texData.get(n.dataId).texture==null&&b.sizeFromShape(n.shape)<t)}getGPGPUContext(){return this.gpgpu}where(e){C.warn("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");let t=e.dataSync();return gF(e.shape,t)}packedUnaryOp(e,t,n){let o=new ft(e.shape,t),s=this.compileAndRun(o,[e],n);return Yt().makeTensorFromTensorInfo(s)}abs(e){if(this.shouldExecuteOnCPU([e])&&e.dtype!=="complex64"){let o=Jl(this.texData.get(e.dataId).values);return this.makeOutput(e.shape,e.dtype,o)}if(_().getBool("WEBGL_PACK_UNARY_OPERATIONS"))return this.packedUnaryOp(e,fg,e.dtype);let t=new Xe(e.shape,fg),n=this.compileAndRun(t,[e]);return Yt().makeTensorFromTensorInfo(n)}makeTensorInfo(e,t,n){let o;if(t==="string"&&n!=null&&n.length>0&&b.isString(n[0])){let s=n.map(i=>b.encodeString(i));o=this.write(s,e,t)}else o=this.write(n,e,t);return this.texData.get(o).usage=null,{dataId:o,shape:e,dtype:t}}makeOutput(e,t,n){return Yt().makeTensorFromTensorInfo(this.makeTensorInfo(e,t,n),this)}unpackTensor(e){let t=new nc(e.shape);return this.runWebGLProgram(t,[e],e.dtype)}packTensor(e){let t=new tc(e.shape);return this.runWebGLProgram(t,[e],e.dtype,null,!0)}packedReshape(e,t){let n=[en(e.shape),...tn(e.shape)],o={dtype:e.dtype,shape:n,dataId:e.dataId},s=[en(t),...tn(t)],i=new Ss(s,n),u=!0,l=[n],a=this.runWebGLProgram(i,[o],e.dtype,l,u);return{dataId:a.dataId,shape:t,dtype:a.dtype}}decode(e,t){let n=this.texData.get(e),{isPacked:o,shape:s,dtype:i}=n;if(t!=null){let m=b.sizeFromShape(s),d=t[0]*t[1]*4;b.assert(m<=d,()=>"customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.")}let u=Va(s),l;o?l=new zl(u):l=new Gl(u);let a=!0,c=[t??Ba(u)],p=this.runWebGLProgram(l,[{shape:u,dtype:i,dataId:e}],i,c,a,t);return{dtype:i,shape:s,dataId:p.dataId}}runWebGLProgram(e,t,n,o,s=!1,i){let u=this.makeTensorInfo(e.outputShape,n),l=this.texData.get(u.dataId);if(e.packedOutput&&(l.isPacked=!0),e.outPackingScheme===Jr.DENSE){let x=i??Ba(e.outputShape);l.texShape=x.map(y=>y*2)}if(e.outTexUsage!=null&&(l.usage=e.outTexUsage),b.sizeFromShape(u.shape)===0)return l.values=b.getTypedArrayFromDType(u.dtype,0),u;let a=[],c=t.map(x=>{if(x.dtype==="complex64")throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");let y=this.texData.get(x.dataId);if(y.texture==null){if(!e.packedInputs&&b.sizeFromShape(x.shape)<=_().getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:x.shape,texData:null,isUniform:!0,uniformValues:y.values};e.packedInputs&&(y.isPacked=!0,y.shape=x.shape)}if(this.uploadToGPU(x.dataId),!!y.isPacked!=!!e.packedInputs)x=y.isPacked?this.unpackTensor(x):this.packTensor(x),a.push(x),y=this.texData.get(x.dataId);else if(y.isPacked&&!Jn(y.shape,x.shape)){let w=x,I=x.shape;x.shape=y.shape,x=this.packedReshape(x,I),a.push(x),y=this.texData.get(x.dataId),w.shape=I}return{shape:x.shape,texData:y,isUniform:!1}});this.uploadToGPU(u.dataId);let p={shape:u.shape,texData:l,isUniform:!1},m=dC(e,c,p),d=this.getAndSaveBinary(m,()=>pC(this.gpgpu,e,c,p)),f=this.activeTimers!=null,h;f&&(h=this.startTimer()),_().get("ENGINE_COMPILE_ONLY")||mC(this.gpgpu,d,c,p,o),a.forEach(x=>this.disposeIntermediateTensorInfo(x)),f&&(h=this.endTimer(h),this.activeTimers.push({name:e.constructor.name,query:this.getQueryTime(h)}));let g=_().getNumber("WEBGL_FLUSH_THRESHOLD");if(g>0){let x=b.now();x-this.lastGlFlushTime>g&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=x)}if(!_().getBool("WEBGL_LAZILY_UNPACK")&&l.isPacked&&s===!1){let x=this.unpackTensor(u);return this.disposeIntermediateTensorInfo(u),x}return u}compileAndRun(e,t,n,o,s=!1){return n=n||t[0].dtype,this.runWebGLProgram(e,t,n,o,s)}getAndSaveBinary(e,t){return e in this.binaryCache||(this.binaryCache[e]=t()),this.binaryCache[e]}getTextureManager(){return this.textureManager}dispose(){this.disposed||(_().getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(t=>{this.gpgpu.deleteProgram(this.binaryCache[t].webGLProgram),delete this.binaryCache[t]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement<"u"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)}floatPrecision(){return this.floatPrecisionValue==null&&(this.floatPrecisionValue=xe(()=>{if(!_().get("WEBGL_RENDER_FLOAT32_ENABLED")){let e=_().getBool("DEBUG");_().set("DEBUG",!1);let t=this.abs(ot(1e-8)).dataSync()[0];if(_().set("DEBUG",e),t>0)return 32}return 16})),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?xF:bF}uploadToGPU(e){let t=this.texData.get(e),{shape:n,dtype:o,values:s,texture:i,usage:u,isPacked:l}=t;if(i!=null)return;let a=this.activeTimers!=null,c;a&&(c=b.now());let p=t.texShape;if(p==null&&(p=Zy(n,l),t.texShape=p),s!=null){let m=Va(n),d,f=p[1],h=p[0],g=s instanceof Uint8Array||s instanceof Uint8ClampedArray;(l||!g)&&([f,h]=lr(p[0],p[1])),l?d=new ql(m,g):d=new Ga(m,g);let x=g?[h,f]:p,y=this.makeTensorInfo(x,o),w=this.texData.get(y.dataId);g?w.usage=Ye.PIXELS:w.usage=Ye.UPLOAD,w.texShape=x,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(y.dataId),f,h,s);let I=[[h,f]],k=this.runWebGLProgram(d,[y],o,I,!0),R=this.texData.get(k.dataId);t.texShape=R.texShape,t.isPacked=R.isPacked,t.usage=R.usage,_().get("ENGINE_COMPILE_ONLY")?this.disposeData(k.dataId):(t.texture=R.texture,t.values=null,this.texData.delete(k.dataId)),this.disposeIntermediateTensorInfo(y),a&&(this.uploadWaitMs+=b.now()-c)}else{let m=this.acquireTexture(p,u,o,l);t.texture=m}}convertAndCacheOnCPU(e,t){let n=this.texData.get(e),{dtype:o}=n;return t!=null&&(n.values=vF(t,o)),n.values}acquireTexture(e,t,n,o){if(this.numBytesInGPU+=this.computeBytes(e,n),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let s=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${s} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(e,t,o)}computeBytes(e,t){return e[0]*e[1]*b.bytesPerElement(t)}checkCompileCompletion(){for(let[,e]of Object.entries(this.binaryCache))this.checkCompletion_(e)}async checkCompileCompletionAsync(){let e=[];if(this.gpgpu.parallelCompilationExtension){for(let[,t]of Object.entries(this.binaryCache))e.push(this.checkCompletionAsync_(t));return Promise.all(e)}else{for(let[,t]of Object.entries(this.binaryCache)){let n=new Promise(o=>{try{this.checkCompletion_(t),o(!0)}catch(s){throw s}});e.push(n)}return Promise.all(e)}}async checkCompletionAsync_(e){return this.gpgpu.gl.getProgramParameter(e.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(e):(await Sh(),this.checkCompletionAsync_(e))}checkCompletion_(e){if(this.gpgpu.gl.getProgramParameter(e.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(e.webGLProgram)),this.gpgpu.gl.getShaderParameter(e.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?($h(e.source,this.gpgpu.gl.getShaderInfoLog(e.fragmentShader)),new Error("Failed to compile fragment shader.")):new Error("Failed to link vertex and fragment shaders.");return!0}getUniformLocations(){for(let e of Object.values(this.binaryCache)){this.gpgpu.buildVao(e.webGLProgram);let{variablesLocations:t,customUniformLocations:n,infLoc:o,nanLoc:s,outShapeLocation:i,outShapeStridesLocation:u,outTexShapeLocation:l}=Ph(this.gpgpu,e.program,e.webGLProgram);e.variablesLocations=t,e.customUniformLocations=n,e.infLoc=o,e.nanLoc=s,e.outShapeLocation=i,e.outShapeStridesLocation=u,e.outTexShapeLocation=l}}createTensorFromGPUData(e,t,n){e.channels=e.channels||"RGBA";let{texture:o,height:s,width:i,channels:u}=e,l=Yt().backend;if(!l.gpgpu.gl.isTexture(o))throw new Error("The texture is invalid. Also, please make sure the texture and the TFJS WebGL backend are using the same canvas. If you want to use your own custom canvas, you have to create and use the custom TFJS WebGL backend created from the canvas through 'new tf.MathBackendWebGL(customCanvas)'.");let a=l.writeTexture(o,t,n,s,i,u);return Yt().makeTensorFromDataId(a,t,n,l)}};ri.nextDataId=0;function vF(r,e){if(e==="float32"||e==="complex64")return r;if(e==="int32"||e==="bool"){let t=e==="int32"?new Int32Array(r.length):new Uint8Array(r.length);for(let n=0;n<t.length;++n)t[n]=Math.round(r[n]);return t}else throw new Error(`Unknown dtype ${e}`)}Qr.isBrowser()&&ml("webgl",()=>new ri,2);var _s=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`;var ht=class{constructor(e,t,n){this.variableNames=["A","B"],this.outputShape=C.assertAndGetBroadcastShape(t,n),this.enableShapeUniforms=fe(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${e}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}};var kt=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`;var _t=class{constructor(e,t,n,o=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=C.assertAndGetBroadcastShape(t,n);let s=this.outputShape.length;this.enableShapeUniforms=fe(s);let i="";if(o)if(s===0||b.sizeFromShape(this.outputShape)===1)i=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(i=`
          ${ee(s)} coords = getOutputCoords();
        `,s===1)this.enableShapeUniforms?i+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:i+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let l=Ae("coords",s);this.enableShapeUniforms?i+=`
            bool nextRowOutOfBounds =
              (${l[s-2]} + 1) >= outShape[${s} - 2];
            bool nextColOutOfBounds =
              (${l[s-1]} + 1) >= outShape[${s} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `:i+=`
            bool nextRowOutOfBounds =
              (${l[s-2]} + 1) >= ${this.outputShape[s-2]};
            bool nextColOutOfBounds =
              (${l[s-1]} + 1) >= ${this.outputShape[s-1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `}this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${e}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${i}

        setOutput(result);
      }
    `}};function $e(r){let{inputs:e,backend:t}=r,{x:n}=e;return t.incRef(n.dataId),{dataId:n.dataId,shape:n.shape,dtype:n.dtype}}var cI={kernelName:br,backendName:"webgl",kernelFunc:$e};function gt(r){let{inputs:e,backend:t}=r,{real:n,imag:o}=e,s=t.makeTensorInfo(n.shape,"complex64"),i=t.texData.get(s.dataId),u=$e({inputs:{x:n},backend:t}),l=$e({inputs:{x:o},backend:t});return i.complexTensorInfos={real:u,imag:l},s}var pI={kernelName:Xs,backendName:"webgl",kernelFunc:gt};var hg="return (a < 0.) ? b * a : a;",gg=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function SF(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{alpha:s}=n,i=t.makeTensorInfo([],"float32",b.createScalarValue(s,"float32")),u=_().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new _t(gg,o.shape,i.shape):new ht(hg,o.shape,i.shape),l=t.runWebGLProgram(u,[o,i],"float32");return t.disposeIntermediateTensorInfo(i),l}var mI={kernelName:vn,backendName:"webgl",kernelFunc:SF};var xg="return (a < 0.) ? b * a : a;",bg=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function _F(r){let{inputs:e,backend:t}=r,{x:n,alpha:o}=e,s=_().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new _t(bg,n.shape,o.shape):new ht(xg,n.shape,o.shape);return t.runWebGLProgram(s,[n,o],"float32")}var dI={kernelName:En,backendName:"webgl",kernelFunc:_F};var Gt="if (isnan(x)) return x;";function K({opSnippet:r,packedOpSnippet:e,cpuKernelImpl:t,dtype:n}){return({inputs:o,backend:s})=>{let{x:i}=o,u=s,l=n||i.dtype;if(u.shouldExecuteOnCPU([i])&&t!=null){let p=u.texData.get(i.dataId),m=t(p.values,l);return u.makeTensorInfo(i.shape,l,m)}let a=_().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&e!=null,c;return a?c=new ft(i.shape,e):c=new Xe(i.shape,r),u.runWebGLProgram(c,[i],l)}}function me({opSnippet:r,packedOpSnippet:e,checkOutOfBounds:t=!1,supportsComplex:n=!1,cpuKernelImpl:o,dtype:s}){return({inputs:i,backend:u})=>{let{a:l,b:a}=i,c=u;if(n&&l.dtype==="complex64"){let f=c.texData.get(l.dataId),h=c.texData.get(a.dataId),[g,x]=[[f.complexTensorInfos.real,h.complexTensorInfos.real],[f.complexTensorInfos.imag,h.complexTensorInfos.imag]].map(w=>{let[I,S]=w,k={dataId:I.dataId,dtype:I.dtype,shape:l.shape},R={dataId:S.dataId,dtype:S.dtype,shape:a.shape},A=new ht(r,l.shape,a.shape);return c.runWebGLProgram(A,[k,R],nt(I.dtype,S.dtype))}),y=gt({inputs:{real:g,imag:x},backend:c});return c.disposeIntermediateTensorInfo(g),c.disposeIntermediateTensorInfo(x),y}let p=s||nt(l.dtype,a.dtype);if((l.dtype==="string"||a.dtype==="string"||c.shouldExecuteOnCPU([l,a]))&&o!=null){let f=c.texData.get(l.dataId).values,h=c.texData.get(a.dataId).values,g=l.dtype==="string"?C.fromUint8ToStringArray(f):f,x=l.dtype==="string"?C.fromUint8ToStringArray(h):h,[y,w]=o(l.shape,a.shape,g,x,p),I=c.makeTensorInfo(w,p),S=c.texData.get(I.dataId);return S.values=y,I}let m=_().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&e!=null,d;return m?d=new _t(e,l.shape,a.shape,t):d=new ht(r,l.shape,a.shape),c.runWebGLProgram(d,[l,a],p)}}function Er(r,e=!1){if(r==="linear")return e?sI:Jw;if(r==="relu")return e?iI:tI;if(r==="elu")return e?aI:eI;if(r==="relu6")return e?uI:rI;if(r==="prelu")return e?bg:xg;if(r==="leakyrelu")return e?gg:hg;if(r==="sigmoid")return e?lI:nI;throw new Error(`Activation ${r} has not been implemented for the WebGL backend.`)}var ks=class{constructor(e,t,n,o=!1,s=!1,i=!1,u=null,l=!1,a=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=n,this.enableShapeUniforms=fe(this.outputShape.length);let c=o?e[1]:e[2],p=Math.ceil(c/2),m=o?"i * 2, rc.y":"rc.y, i * 2",d=s?"rc.z, i * 2":"i * 2, rc.z",f=o?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],h=s?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],g="",x="";u&&(l?g=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${u}
        }`:a?g=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${u}
        }`:g=`vec4 activation(vec4 x) {
          ${u}
        }`,x="result = activation(result);");let y=i?"result += getBiasAtOutCoords();":"";i&&this.variableNames.push("bias"),l&&this.variableNames.push("preluActivationWeights"),a&&this.variableNames.push("leakyreluAlpha");let w="rc.x",I="rc.x";e[0]<t[0]?w=`imod(rc.x, ${e[0]})`:t[0]<e[0]&&(I=`imod(rc.x, ${t[0]})`),this.userCode=`
      ${g}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${p}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        int batchA = ${w};
        int batchB = ${I};
        for (int i = 0; i < ${p}; i++) {
          vec4 a = getMatrixA(batchA, ${m});
          vec4 b = getMatrixB(batchB, ${d});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${f[0]} * ${h[0]});
          result += (${f[1]} * ${h[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${y}

        ${x}

        setOutput(result);
      }
    `}};var yg={REAL:"return areal * breal - aimag * bimag;",IMAG:"return areal * bimag + aimag * breal;"},ni=class{constructor(e,t,n){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=C.assertAndGetBroadcastShape(t,n),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        ${e}
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}};var fI="return a * b;";function oi(r){let{inputs:e,backend:t}=r,{a:n,b:o}=e,s=C.upcastType(n.dtype,o.dtype);if(n.dtype==="complex64"){let u=t.texData.get(n.dataId),l=t.texData.get(o.dataId),a=new ni(yg.REAL,n.shape,o.shape),c=new ni(yg.IMAG,n.shape,o.shape),p=[{dataId:u.complexTensorInfos.real.dataId,dtype:u.complexTensorInfos.real.dtype,shape:n.shape},{dataId:u.complexTensorInfos.imag.dataId,dtype:u.complexTensorInfos.imag.dtype,shape:n.shape},{dataId:l.complexTensorInfos.real.dataId,dtype:l.complexTensorInfos.real.dtype,shape:o.shape},{dataId:l.complexTensorInfos.imag.dataId,dtype:l.complexTensorInfos.imag.dtype,shape:o.shape}],m=t.runWebGLProgram(a,p,"float32"),d=t.runWebGLProgram(c,p,"float32"),f=gt({inputs:{real:m,imag:d},backend:t});return t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(d),f}if(t.shouldExecuteOnCPU([n,o])){let u=t.texData.get(n.dataId),l=t.texData.get(o.dataId),[a,c]=_w(n.shape,o.shape,u.values,l.values,s),p=t.makeTensorInfo(c,s),m=t.texData.get(p.dataId);return m.values=a,p}let i;return _().getBool("WEBGL_PACK_BINARY_OPERATIONS")?i=new _t(fI,n.shape,o.shape):i=new ht(fI,n.shape,o.shape),t.runWebGLProgram(i,[n,o],s)}var hI={kernelName:Vr,backendName:"webgl",kernelFunc:oi};function gI(r,e,t){let n=[en(r.shape),...tn(r.shape)],o={dtype:r.dtype,shape:n,dataId:r.dataId},s=[en(e),...tn(e)],i=new Ss(s,n),u=!0,l=[n],a=t.runWebGLProgram(i,[o],r.dtype,l,u);return{dataId:a.dataId,shape:e,dtype:a.dtype}}function O(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{shape:s}=n,i=t,u=b.sizeFromShape(o.shape),l=b.inferFromImplicitShape(s,u),a=b.sizeFromShape(l);b.assert(u===a,()=>`The new shape (${l}) has ${a} elements and the old shape (${o.shape}) has ${u} elements. The new shape and old shape must have the same number of elements.`);let c=i.texData.get(o.dataId);return c.isPacked&&!Jn(o.shape,l)&&!(c.texture!==null&&Jn(c.shape,l))?gI(o,l,i):(i.incRef(o.dataId),{dataId:o.dataId,shape:l,dtype:o.dtype})}var xI={kernelName:Vo,backendName:"webgl",kernelFunc:O};var si=class{constructor(e,t){this.variableNames=["x"];let{windowSize:n,batchSize:o,inSize:s,outSize:i}=e;this.outputShape=[o,i];let u=Math.floor(n/4)*4,l=n%4,a="sumValue += dot(values, ones);";if(t!=null){let p=1/t;a=`sumValue += dot(values * ${b.isInt(p)?p.toPrecision(2):p}, ones);`}let c="";s%n>0&&(c=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${c}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        float sumValue = 0.0;

        for (int i = 0; i < ${u}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${a}
        }

        int inIdx = inOffset + ${u};
        if (${l===1}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${a}
        } else if (${l===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${a}
        } else if (${l===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${a}
        }
        setOutput(sumValue);
      }
    `}};var sc=class{constructor(e,t){this.variableNames=["x"];let{windowSize:n,batchSize:o,inSize:s,outSize:i}=e;this.outputShape=[o,i];let u="0.0",l="";t==="prod"?u="1.0":t==="min"?(u="1.0 / 1e-20",l="min"):t==="max"&&(u="-1.0 / 1e-20",l="max");let a=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t==="sum"?a="sumValue":t==="prod"?a="prodValue":t==="all"?a="allValue":t==="any"&&(a="anyValue");let c=Math.floor(n/4)*4,p=n%4,m=`
      if (${t==="sum"}) {
        sumValue += dot(values, ones);
      } else if (${t==="prod"}) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = ${l}(values, minMaxValue);
        if (${t==="min"} || ${t==="max"}) {
          minMaxValue = ${l}(values, minMaxValue);
          bvec4 isNaN = isnan(values);
          if (isNaN.r || isNaN.g || isNaN.b || isNaN.a) {
            minMaxValue = vec4(NAN);
          }
        }
      }
    `,d="vec4";t==="all"?(u="1.0",m=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,d="bvec4"):t==="any"&&(u="0.0",m=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,d="bvec4");let f="";s%n>0&&(f=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${u};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${f}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        vec4 minMaxValue = vec4(${u});
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < ${c}; i += 4) {
          int inIdx = inOffset + i;
          ${d} values = ${d}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${m}
        }

        int inIdx = inOffset + ${c};
        if (${p===1}) {
          ${d} values = ${d}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${p===2}) {
          ${d} values = ${d}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${p===3}) {
          ${d} values = ${d}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${m}
        }
        setOutput(${a});
      }
    `}};function TF(r){let e=[];for(;e.length===0||e[e.length-1].outSize!==1;){let t=e.length?e[e.length-1].outSize:r[1],n=C.computeOptimalWindowSize(t);e.push({inSize:t,windowSize:n,outSize:Math.ceil(t/n)})}return e}function Tt(r,e,t,n){let o=TF(r.shape),s=r;for(let i=0;i<o.length;i++){let{inSize:u,windowSize:l,outSize:a}=o[i],c,p;t==="mean"?c=i===0?new si({windowSize:l,inSize:u,batchSize:r.shape[0],outSize:a},u):new si({windowSize:l,inSize:u,batchSize:r.shape[0],outSize:a}):c=new sc({windowSize:l,inSize:u,batchSize:r.shape[0],outSize:a},t),p=s,s=n.runWebGLProgram(c,[s],e),p.dataId!==r.dataId&&n.disposeIntermediateTensorInfo(p)}return s}var ac=class{constructor(e,t){this.variableNames=["A"];let n=new Array(e.length);for(let i=0;i<n.length;i++)n[i]=e[t[i]];this.outputShape=n,this.rank=n.length;let o=ee(this.rank),s=EF(t);this.userCode=`
    void main() {
      ${o} resRC = getOutputCoords();
      setOutput(getA(${s}));
    }
    `}};function EF(r){let e=r.length;if(e>6)throw Error(`Transpose for rank ${e} is not yet supported`);let t=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],n=new Array(e);for(let o=0;o<r.length;o++)n[r[o]]=t[o];return n.join()}var ic=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;let n=new Array(e.length);for(let c=0;c<n.length;c++)n[c]=e[t[c]];if(this.outputShape=n,this.rank=n.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let o=ee(this.rank),s=dg("rc",this.rank),i=new Array(this.rank);for(let c=0;c<t.length;c++)i[t[c]]=s[c];let u=`vec2(${i.slice(-2).join()})`,l=`++${s[this.rank-1]} < ${n[this.rank-1]}`,a=`getChannel(getA(${i.join()}), ${u})`;this.userCode=`
    void main() {
      ${o} rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = ${a};
      if(${l}) {
        result[1] = ${a};
      }
      --${s[this.rank-1]};
      if(++${s[this.rank-2]} < ${n[this.rank-2]}) {
        result[2] = ${a};
        if(${l}) {
          result[3] = ${a};
        }
      }
      setOutput(result);
    }
    `}};function rn(r,e,t){let n=_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new ic(r.shape,e):new ac(r.shape,e);return t.runWebGLProgram(n,[r],r.dtype)}function bI(r,e,t,n){let o=e,s=r.shape.length,i=b.parseAxisParam(o,r.shape),u=i,l=C.getAxesPermutation(u,s),a=l!=null,c=r;a&&(c=rn(r,l,n),u=C.getInnerMostAxes(u.length,s)),C.assertAxesAreInnerMostDims("sum",u,s);let[p,m]=C.computeOutAndReduceShapes(c.shape,u),d=p;t&&(d=C.expandShapeToKeepDim(p,i));let f=b.sizeFromShape(m),g=b.sizeFromShape(r.shape)/f,x=O({inputs:{x:c},attrs:{shape:[g,f]},backend:n}),y=Wn(r.dtype),w=Tt(x,y,"sum",n),I=O({inputs:{x:w},attrs:{shape:d},backend:n});return n.disposeIntermediateTensorInfo(x),n.disposeIntermediateTensorInfo(w),a&&n.disposeIntermediateTensorInfo(c),I}function no(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:i}=n;return bI(o,s,i,t)}var yI={kernelName:"Sum",backendName:"webgl",kernelFunc:no};function Ie(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{perm:s}=n,i=t,u=o.shape.length,l=new Array(u);for(let c=0;c<l.length;c++)l[c]=o.shape[s[c]];let a;if(i.shouldExecuteOnCPU([o])){let p=i.texData.get(o.dataId).values,m=ro(p,o.shape,o.dtype,s,l);a=i.makeTensorInfo(l,o.dtype);let d=i.texData.get(a.dataId);d.values=m}else a=rn(o,s,i);return a}var CI={kernelName:va,backendName:"webgl",kernelFunc:Ie};var Cg=1e3;function oo({a:r,b:e,transposeA:t,transposeB:n,backend:o,bias:s=null,preluActivationWeights:i=null,leakyreluAlpha:u=0,activation:l=null}){let a=r.shape.length,c=e.shape.length,p=t?r.shape[a-2]:r.shape[a-1],m=n?e.shape[c-1]:e.shape[c-2],d=t?r.shape[a-1]:r.shape[a-2],f=n?e.shape[c-2]:e.shape[c-1],h=r.shape.slice(0,-2),g=e.shape.slice(0,-2),x=b.sizeFromShape(h),y=b.sizeFromShape(g),I=Ut.assertAndGetBroadcastShape(r.shape.slice(0,-2),e.shape.slice(0,-2)).concat([d,f]);b.assert(p===m,()=>`Error in matMul: inner shapes (${p}) and (${m}) of Tensors with shapes ${r.shape} and ${e.shape} and transposeA=${t} and transposeB=${n} must match.`);let S=t?[x,p,d]:[x,d,p],k=n?[y,f,m]:[y,m,f],R=O({inputs:{x:r},backend:o,attrs:{shape:S}}),A=O({inputs:{x:e},backend:o,attrs:{shape:k}}),D=[R,A],P=Math.max(x,y),L=t?R.shape[1]:R.shape[2],V=s!=null,Z=i!=null,oe=l==="leakyrelu",ue=l!=null?Er(l,!0):null,he=V||Z||oe||ue!=null,ne;if((d===1||f===1)&&L>Cg&&he===!1){let Fe=R,Ve=A;t&&(Fe=Ie({inputs:{x:R},backend:o,attrs:{perm:[0,2,1]}}),D.push(Fe)),n&&(Ve=Ie({inputs:{x:A},backend:o,attrs:{perm:[0,2,1]}}),D.push(Ve));let st=f!==1,Me=f===1,Be=Fe;st&&(Be=O({inputs:{x:Fe},backend:o,attrs:{shape:[P,L,1]}}),D.push(Be));let ye=f===1?2:1,Pt=Ve;Me&&(Pt=O({inputs:{x:Ve},backend:o,attrs:{shape:[P,1,L]}}),D.push(Pt));let Et=oi({inputs:{a:Be,b:Pt},backend:o});ne=no({inputs:{x:Et},backend:o,attrs:{axis:ye,keepDims:!0}}),D.push(Et)}else{let Fe=nt(r.dtype,e.dtype),Ve=new ks(S,k,[P,d,f],t,n,V,ue,Z,oe),st=[R,A];if(s!=null&&st.push(s),Z&&st.push(i),oe){let Me=o.makeTensorInfo([],"float32",b.createScalarValue(u,"float32"));st.push(Me),D.push(Me)}ne=o.runWebGLProgram(Ve,st,Fe)}let ge=O({inputs:{x:ne},backend:o,attrs:{shape:I}});D.push(ne);for(let Fe of D)o.disposeIntermediateTensorInfo(Fe);return ge}function NF(r){let{inputs:e,backend:t,attrs:n}=r,{a:o,b:s,bias:i,preluActivationWeights:u}=e,{transposeA:l,transposeB:a,activation:c,leakyreluAlpha:p}=n;return oo({a:o,b:s,transposeA:l,transposeB:a,backend:t,bias:i,preluActivationWeights:u,leakyreluAlpha:p,activation:c})}var wI={kernelName:Hr,backendName:"webgl",kernelFunc:NF};var II="return abs(x);";function RF(r){let{inputs:e,backend:t}=r,{x:n}=e;if(t.shouldExecuteOnCPU([n])&&n.dtype!=="complex64"){let s=t.texData.get(n.dataId),i=Jl(s.values);return t.makeTensorInfo(n.shape,n.dtype,i)}let o;return _().getBool("WEBGL_PACK_UNARY_OPERATIONS")?o=new ft(n.shape,II):o=new Xe(n.shape,II),t.runWebGLProgram(o,[n],n.dtype)}var vI={kernelName:"Abs",backendName:"webgl",kernelFunc:RF};var AF=Ue+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`,$F=K({opSnippet:AF}),SI={kernelName:ru,backendName:"webgl",kernelFunc:$F};var FF=Ue+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`,DF=K({opSnippet:FF}),_I={kernelName:nu,backendName:"webgl",kernelFunc:DF};var kI="return a + b;",MF=me({opSnippet:kI,packedOpSnippet:kI,supportsComplex:!0,cpuKernelImpl:ow}),TI={kernelName:"Add",backendName:"webgl",kernelFunc:MF};var uc=class{constructor(e,t){this.outputShape=[],this.outputShape=e,this.variableNames=t.map((s,i)=>`T${i}`);let n=[];this.variableNames.forEach(s=>{n.push(`float v${s} = get${s}AtOutCoords();`)});let o=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${n.join(`
        `)}

        float result = ${o};
        setOutput(result);
      }
    `}};var lc=class{constructor(e,t){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.variableNames=t.map((s,i)=>`T${i}`);let n=[];this.variableNames.forEach(s=>{n.push(`vec4 v${s} = get${s}AtOutCoords();`)});let o=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${n.join(`
        `)}

        vec4 result = ${o};
        setOutput(result);
      }
    `}};function cc(r){let{inputs:e,backend:t}=r,n=e;if(n.length===1)return $e({inputs:{x:n[0]},backend:t});if(n.length>_().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER")){let l=Math.floor(n.length/2),a=cc({inputs:n.slice(0,l),backend:t}),c=cc({inputs:n.slice(l),backend:t});return cc({inputs:[a,c],backend:t})}let o=n.map(l=>l.dtype).reduce((l,a)=>nt(l,a)),s=n.map(l=>l.shape),u=_().getBool("WEBGL_PACK")?new lc(n[0].shape,s):new uc(n[0].shape,s);return t.runWebGLProgram(u,n,o)}var EI={kernelName:Ks,backendName:"webgl",kernelFunc:cc};function PF(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:i}=n,u=o.shape.length,l=b.parseAxisParam(s,o.shape),a=l,c=C.getAxesPermutation(a,u),p=o;c!=null&&(p=Ie({inputs:{x:o},backend:t,attrs:{perm:c}}),a=C.getInnerMostAxes(a.length,u)),C.assertAxesAreInnerMostDims("all",a,u);let[m,d]=C.computeOutAndReduceShapes(p.shape,a),f=b.sizeFromShape(d),h=O({inputs:{x:p},backend:t,attrs:{shape:[-1,f]}}),g=Tt(h,h.dtype,"all",t),x;if(i){let y=C.expandShapeToKeepDim(m,l);x=O({inputs:{x:g},backend:t,attrs:{shape:y}})}else x=O({inputs:{x:g},backend:t,attrs:{shape:m}});return t.disposeIntermediateTensorInfo(h),t.disposeIntermediateTensorInfo(g),c!=null&&t.disposeIntermediateTensorInfo(p),x}var NI={kernelName:"All",backendName:"webgl",kernelFunc:PF};function OF(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:i}=n,u=o.shape.length,l=b.parseAxisParam(s,o.shape),a=l,c=C.getAxesPermutation(a,u),p=o;c!=null&&(p=Ie({inputs:{x:o},backend:t,attrs:{perm:c}}),a=C.getInnerMostAxes(a.length,u)),C.assertAxesAreInnerMostDims("any",a,u);let[m,d]=C.computeOutAndReduceShapes(p.shape,a),f=b.sizeFromShape(d),h=O({inputs:{x:p},backend:t,attrs:{shape:[-1,f]}}),g=Tt(h,h.dtype,"any",t),x;if(i){let y=C.expandShapeToKeepDim(m,l);x=O({inputs:{x:g},backend:t,attrs:{shape:y}})}else x=O({inputs:{x:g},backend:t,attrs:{shape:m}});return t.disposeIntermediateTensorInfo(h),t.disposeIntermediateTensorInfo(g),c!=null&&t.disposeIntermediateTensorInfo(p),x}var RI={kernelName:"Any",backendName:"webgl",kernelFunc:OF};var dc=class{constructor(e,t,n){this.variableNames=["A"];let{windowSize:o,batchSize:s,outSize:i}=e;n||this.variableNames.push("bestIndicesA"),this.outputShape=[s,i];let u=t==="max"?">":"<",l=n?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));";this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < ${o}; i++) {
          int inIdx = ${l};
          float candidate = getA(batch, inIdx);
          if (candidate ${u} bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}};var fc=class{constructor(e,t,n,o){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,b.assert(e.length>2,()=>`Packed arg${n.charAt(0).toUpperCase()+n.slice(1)} supports only inputs with rank above 2.`);let s=e[e.length-1],i=Math.ceil(s/t);this.outputShape=e.slice(0,-1),i>1&&this.outputShape.push(i),o||this.variableNames.push("bestIndicesA");let u=this.outputShape,l=u.length,a=ee(l),c=Ae("coords",l),p,m;if(i===1){m=l+1;let A=ee(m);p=`
        ${A} sourceLocR = ${A}(${c.join()}, 0);
        ++${c[l-1]};
        ${A} sourceLocG = ${A}(${c.join()}, 0);
        ++${c[l-2]};
        ${A} sourceLocA = ${A}(${c.join()}, 0);
        --${c[l-1]};
        ${A} sourceLocB = ${A}(${c.join()}, 0);
        --${c[l-2]};`}else m=l,p=`
        ${a} sourceLocR = coords;
        ++${c[l-1]};
        ${a} sourceLocG = coords;
        ++${c[l-2]};
        ${a} sourceLocA = coords;
        --${c[l-1]};
        ${a} sourceLocB = coords;
        --${c[l-2]};`;let d=["x","y","z","w","u","v"].slice(0,m),f="."+d[m-1],h=d.map(A=>"int "+A),g=Ae("sourceLocR",m-1).concat("inIdx.r"),x=Ae("sourceLocG",m-1).concat("inIdx.g"),y=Ae("sourceLocB",m-1).concat("inIdx.b"),w=Ae("sourceLocA",m-1).concat("inIdx.a"),I=n==="max"?"greaterThan":"lessThan",S=o?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${g.join()}),
                             getBestIndicesAChannel(${x.join()}),
                             getBestIndicesAChannel(${y.join()}),
                             getBestIndicesAChannel(${w.join()})));`,k=`vec4(
            getAChannel(${g.join()}),
            hasNextCol ? getAChannel(${x.join()}) : 0.,
            hasNextRow ? getAChannel(${y.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${w.join()}) : 0.)`,R=o?"":`
      float getBestIndicesAChannel(${h.join()}) {
        return getChannel(getBestIndicesA(${d.join()}),
                                          vec2(${d.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${h.join()}) {
        return getChannel(getA(${d.join()}),
                               vec2(${d.slice(-2).join()}));
      }
      ${R}
      void main() {
        ${a} coords = getOutputCoords();
        bool hasNextCol = ${c[l-1]} < ${u[l-1]-1};
        bool hasNextRow = ${c[l-2]} < ${u[l-2]-1};
        ${p}
        ivec4 srcIdx = ivec4(sourceLocR${f}, sourceLocG${f},
          sourceLocB${f}, sourceLocA${f}) * ${t};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${k};

        for (int i = 0; i < ${t}; i++) {
          inIdx = srcIdx;
          ${S}
          vec4 candidate = ${k};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${I}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}};function AI(r,e,t,n=null){let o=e.shape[0],s=e.shape[1];n!=null&&(o=n.shape[0],s=n.shape[1]);let i=C.computeOptimalWindowSize(s),u={windowSize:i,inSize:s,batchSize:o,outSize:Math.ceil(s/i)},l=new dc(u,t,n==null),a=[e];n!=null&&a.push(n);let c=r.runWebGLProgram(l,a,"int32");if(c.shape[1]===1)return c;let p=AI(r,e,t,c);return r.disposeIntermediateTensorInfo(c),p}function $I(r,e,t,n=null){let o=n!=null?n.shape:e.shape,s=o[o.length-1],i=C.computeOptimalWindowSize(s),u=new fc(o,i,t,n==null),l=n==null?[e]:[e,n],a=r.runWebGLProgram(u,l,"int32");if(a.shape.length===e.shape.length){let c=$I(r,e,t,a);return r.disposeIntermediateTensorInfo(a),c}return a}function hc(r,e,t,n){let o=[t];if(C.assertAxesAreInnerMostDims("arg"+n.charAt(0).toUpperCase()+n.slice(1),o,e.shape.length),!_().getBool("WEBGL_PACK_REDUCE")||e.shape.length<=2){let s=[],i=r.texData.get(e.dataId),u=i!==null&&i.isPacked,l=e;u&&(l=r.unpackTensor(e),s.push(l));let[a,c]=C.computeOutAndReduceShapes(l.shape,o),p=b.sizeFromShape(c),m=O({inputs:{x:l},backend:r,attrs:{shape:[-1,p]}});s.push(m);let d=AI(r,m,n);s.push(d);let f=O({inputs:{x:d},backend:r,attrs:{shape:a}});return s.forEach(h=>r.disposeIntermediateTensorInfo(h)),f}return $I(r,e,n)}function BF(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s}=n,i=b.parseAxisParam(s,o.shape),u=C.getAxesPermutation(i,o.shape.length),l=o,a=[];u!=null&&(l=Ie({inputs:{x:o},backend:t,attrs:{perm:u}}),a.push(l),i=C.getInnerMostAxes(i.length,l.shape.length)),C.assertAxesAreInnerMostDims("argMax",[i[0]],l.shape.length);let c=hc(t,l,i[0],"max");return a.forEach(p=>t.disposeIntermediateTensorInfo(p)),c}var FI={kernelName:ou,backendName:"webgl",kernelFunc:BF};function LF(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s}=n,i=b.parseAxisParam(s,o.shape),u=C.getAxesPermutation(i,o.shape.length),l=o,a=[];u!=null&&(l=Ie({inputs:{x:o},backend:t,attrs:{perm:u}}),a.push(l),i=C.getInnerMostAxes(i.length,l.shape.length)),C.assertAxesAreInnerMostDims("argMin",[i[0]],l.shape.length);let c=hc(t,l,i[0],"min");return a.forEach(p=>t.disposeIntermediateTensorInfo(p)),c}var DI={kernelName:su,backendName:"webgl",kernelFunc:LF};var UF=Ue+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`,WF=K({opSnippet:UF}),MI={kernelName:au,backendName:"webgl",kernelFunc:WF};var VF=Ue+"return log(x + sqrt(x * x + 1.0));",GF=K({opSnippet:VF}),PI={kernelName:iu,backendName:"webgl",kernelFunc:GF};var zF=Ue+`
  return atan(x);
`,HF=K({opSnippet:zF}),OI={kernelName:uu,backendName:"webgl",kernelFunc:HF};var KF=_s+`
  return atan(a, b);
`,qF=`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+kt+`
  return result;
`,jF=me({opSnippet:KF,packedOpSnippet:qF}),BI={kernelName:cu,backendName:"webgl",kernelFunc:jF};var XF=Ue+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`,YF=K({opSnippet:XF}),LI={kernelName:lu,backendName:"webgl",kernelFunc:YF};var er=class{constructor(e,t,n,o=!1,s=!1){if(this.variableNames=["x"],t==="avg"&&n)throw new Error("Cannot compute positions for average pool.");let i=e.filterWidth,u=e.strideHeight,l=e.strideWidth,a=e.dilationHeight,c=e.dilationWidth,p=e.effectiveFilterHeight,m=e.effectiveFilterWidth,d=e.padInfo.top,f=e.padInfo.left;this.outputShape=e.outShape;let h=t==="avg",g=`((batch  * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + d`,x=`(xR * ${e.inWidth} + xC) * ${e.inChannels} + d`,y="0.0";if(h||(y="-1.0 / 1e-20"),n){this.userCode=`
        const ivec2 strides = ivec2(${u}, ${l});
        const ivec2 pads = ivec2(${d}, ${f});

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < ${p};
              wR += ${a}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${m};
                wC += ${c}) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value >= currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = ${o?s?g:x:`wR * ${m} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let w="max",I=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t==="avg"&&(I="avgValue / max(count, 1.0)");let S=Math.floor(i/4)*4,k=i%4,R=`
      if (${h}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${w}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${u}, ${l});
      const ivec2 pads = ivec2(${d}, ${f});
      const float initializationValue = ${y};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= ${e.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(${y});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${p};
            wR += ${a}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${e.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${S}; wC += 4) {
            int xC = xCCorner + wC * ${c};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              getValue(batch, xR, xC + 2 * ${c}, d),
              getValue(batch, xR, xC + 3 * ${c}, d)
            );

            ${R}
          }

          int xC = xCCorner + ${S};
          if (${k===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${R}
          } else if (${k===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              initializationValue,
              initializationValue
            );

            ${R}
          } else if (${k===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              getValue(batch, xR, xC + 2 * ${c}, d),
              initializationValue
            );

            ${R}
          }
        }
        setOutput(${I});
      }
    `}},nn=class{constructor(e,t,n,o=!1,s=!1){if(this.variableNames=["x"],t==="avg"&&n)throw new Error("Cannot compute positions for average pool.");let i=e.filterWidth,u=e.strideDepth,l=e.strideHeight,a=e.strideWidth,c=e.dilationDepth,p=e.dilationHeight,m=e.dilationWidth,d=e.effectiveFilterDepth,f=e.effectiveFilterHeight,h=e.effectiveFilterWidth,g=e.padInfo.front,x=e.padInfo.top,y=e.padInfo.left;this.outputShape=e.outShape;let w=t==="avg",I="0.0";if(w||(I="-1.0 / 1e-20"),n){this.userCode=`
        const ivec3 strides =
            ivec3(${u}, ${l}, ${a});
        const ivec3 pads = ivec3(${g}, ${x}, ${y});

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < ${d};
              wD += ${c}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${e.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${f};
                wR += ${p}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${e.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${h};
                  wC += ${m}) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= ${e.inWidth}) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value >= currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition = ${o?s?`(((batch * ${e.inDepth} + xD) * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + ch`:`((xD * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + ch`:`wD * ${f} * ${h} +
                      wR * ${h} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let S="max",k=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t==="avg"&&(k="avgValue / max(count, 1.0)");let R=Math.floor(i/4)*4,A=i%4,D=`
      if (${w}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${S}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${u}, ${l}, ${a});
      const ivec3 pads = ivec3(${g}, ${x}, ${y});
      const float initializationValue = ${I};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= ${e.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(${I});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${d};
            wD += ${c}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${e.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${f};
            wR += ${p}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${R}; wC += 4) {
              int xC = xCCorner + wC * ${m};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                getValue(batch, xD, xR, xC + 3 * ${m}, ch)
              );

              ${D}
            }

            int xC = xCCorner + ${R};
            if (${A===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${D}
            } else if (${A===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                initializationValue,
                initializationValue
              );

              ${D}
            } else if (${A===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                initializationValue
              );

              ${D}
            }
          }
        }
        setOutput(${k});
      }
    `}};function QF(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e;cr(o,"avgPool");let{filterSize:s,strides:i,pad:u,dimRoundingMode:l}=n,a=1;b.assert(C.eitherStridesOrDilationsAreOne(i,a),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${a}'`);let c=C.computePool2DInfo(o.shape,s,i,a,u,l);if(c.filterWidth===1&&c.filterHeight===1&&b.arraysEqual(c.inShape,c.outShape))return $e({inputs:{x:o},backend:t});let p=new er(c,"avg",!1);return t.runWebGLProgram(p,[o],"float32")}var UI={kernelName:qs,backendName:"webgl",kernelFunc:QF};function ZF(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:i,pad:u,dimRoundingMode:l,dataFormat:a}=n,c=[1,1,1],p=C.computePool3DInfo(o.shape,s,i,c,u,l,a),m=new nn(p,"avg",!1);return t.runWebGLProgram(m,[o],"float32")}var WI={kernelName:mu,backendName:"webgl",kernelFunc:ZF};var gc=class{constructor(e){this.variableNames=["dy"],this.outputShape=e.inShape;let t=e.filterHeight,n=e.filterWidth,o=e.strideHeight,s=e.strideWidth,i=e.dilationHeight,u=e.dilationWidth,l=e.effectiveFilterHeight,a=e.effectiveFilterWidth,c=l-1-e.padInfo.top,p=a-1-e.padInfo.left,m=1/(t*n);this.userCode=`
      const ivec2 pads = ivec2(${c}, ${p});
      const float avgMultiplier = float(${m});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${l};
            wR += ${i}) {
          float dyR = float(dyRCorner + wR) / ${o}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${a};
            wC+= ${u}) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}},xc=class{constructor(e){this.variableNames=["dy"],this.outputShape=e.inShape;let t=e.filterDepth,n=e.filterHeight,o=e.filterWidth,s=e.strideDepth,i=e.strideHeight,u=e.strideWidth,l=e.dilationDepth,a=e.dilationHeight,c=e.dilationWidth,p=e.effectiveFilterDepth,m=e.effectiveFilterHeight,d=e.effectiveFilterWidth,f=p-1-e.padInfo.front,h=m-1-e.padInfo.top,g=d-1-e.padInfo.left,x=1/(t*n*o);this.userCode=`
      const ivec3 pads = ivec3(${f}, ${h}, ${g});
      const float avgMultiplier = float(${x});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${p};
            wD += ${l}) {
          float dyD = float(dyDCorner + wD) / ${s}.0;

          if (dyD < 0.0 || dyD >= ${e.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${m};
              wR += ${a}) {
            float dyR = float(dyRCorner + wR) / ${i}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${d};
                wC += ${c}) {
              float dyC = float(dyCCorner + wC) / ${u}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function JF(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,i=s,{filterSize:u,strides:l,pad:a,dimRoundingMode:c}=n,p=[1,1,1],m=C.computePool3DInfo(i.shape,u,l,p,a,c),d=new xc(m);return t.runWebGLProgram(d,[o],i.dtype)}var VI={kernelName:du,backendName:"webgl",kernelFunc:JF};function eD(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,i=s;cr([o,s],"avgPoolGrad");let{filterSize:u,strides:l,pad:a}=n,c=C.computePool2DInfo(i.shape,u,l,1,a),p=new gc(c);return t.runWebGLProgram(p,[o],i.dtype)}var GI={kernelName:pu,backendName:"webgl",kernelFunc:eD};function tD(r){let{inputs:e,backend:t,attrs:n}=r,{a:o,b:s}=e,{transposeA:i,transposeB:u}=n;return oo({a:o,b:s,transposeA:i,transposeB:u,backend:t})}var zI={kernelName:gn,backendName:"webgl",kernelFunc:tD};var bc=class{constructor(e,t,n,o,s,i){this.outputShape=[],this.variableNames=["x","mean","variance"],C.assertAndGetBroadcastShape(e,t),C.assertAndGetBroadcastShape(e,n);let u="0.0";o!=null&&(C.assertAndGetBroadcastShape(e,o),this.variableNames.push("offset"),u="getOffsetAtOutCoords()");let l="1.0";s!=null&&(C.assertAndGetBroadcastShape(e,s),this.variableNames.push("scale"),l="getScaleAtOutCoords()"),this.outputShape=e,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${u};
        float scale = ${l};
        float inv = scale * inversesqrt(variance + float(${i}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}};var yc=class{constructor(e,t,n,o,s,i){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],C.assertAndGetBroadcastShape(e,t),C.assertAndGetBroadcastShape(e,n);let u="vec4(0.0)";o!=null&&(C.assertAndGetBroadcastShape(e,o),this.variableNames.push("offset"),u="getOffsetAtOutCoords()");let l="vec4(1.0)";s!=null&&(C.assertAndGetBroadcastShape(e,s),this.variableNames.push("scale"),l="getScaleAtOutCoords()"),this.outputShape=e,this.userCode=`
      void main() {
        vec4 offset = ${u};
        vec4 scale = ${l};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${i}));

        setOutput((x - mean) * inv + offset);
      }
    `}};var rD=({inputs:r,backend:e,attrs:t})=>{let{x:n,mean:o,variance:s,offset:i,scale:u}=r;b.assert(o.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),b.assert(i==null||o.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),b.assert(u==null||o.shape.length===u.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:l}=t;l==null&&(l=.001);let a=[n,o,s],c=null;i!=null&&(c=i.shape,a.push(i));let p=null;u!=null&&(p=u.shape,a.push(u));let m=_().getBool("WEBGL_PACK_NORMALIZATION")?new yc(n.shape,o.shape,s.shape,c,p,l):new bc(n.shape,o.shape,s.shape,c,p,l);return e.runWebGLProgram(m,a,a[0].dtype)},HI={kernelName:oa,backendName:"webgl",kernelFunc:rD};var Cc=class{constructor(e){this.variableNames=["source"],this.outputShape=e,this.rank=e.length;let t=ee(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let n=nD(this.rank),o,s=e.map((i,u)=>`sourceLoc.${wg[u]} = start[${u}] + coords.${wg[u]};`);o=`
        ${t} sourceLoc;
        ${t} coords = getOutputCoords();
        ${s.join(`
`)}
      `,this.userCode=`
      void main() {
        ${o}
        setOutput(getSource(${n}));
      }
    `}},wg=["x","y","z","w","u","v"];function nD(r){if(r===1)return"sourceLoc";if(r<=6)return wg.slice(0,r).map(e=>"sourceLoc."+e).join(",");throw Error(`Slicing for rank ${r} is not yet supported`)}var wc=class{constructor(e){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.rank=e.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let t=ee(this.rank),n=Ae("coords",this.rank),o=Ae("sourceLoc",this.rank),s=this.rank===1?"sourceLoc":`vec2(${o.slice(-2).join()})`,i=`getChannel(getSource(${o.join()}), ${s})`,u=`
      result.x = ${i};
      if (++${n[this.rank-1]} < ${e[this.rank-1]}) {
        ++${o[this.rank-1]};
        result.y = ${i};
        --${o[this.rank-1]};
      }
    `,l=this.rank===1?"":`
      --${n[this.rank-1]};
      if (++${n[this.rank-2]} < ${e[this.rank-2]}) {
        ++${o[this.rank-2]};
        result.z = ${i};
        if (++${n[this.rank-1]} < ${e[this.rank-1]}) {
          ++${o[this.rank-1]};
          result.w = ${i};
        }
      }
    `,a=this.rank<=4?`sourceLoc = coords +
            ${t}(${e.map((c,p)=>`start[${p}]`).join()});`:e.map((c,p)=>`${o[p]} = ${n[p]} + start[${p}];`).join(`
`);this.userCode=`
      void main() {
        ${t} coords = getOutputCoords();
        ${t} sourceLoc;
        ${a}
        vec4 result = vec4(0.);
        ${u}
        ${l}
        setOutput(result);
      }
    `}};function oD(r,e,t,n){let o=n.texData.get(r.dataId),s=n.makeTensorInfo(t,r.dtype),i=n.texData.get(s.dataId);Object.assign(i,o),i.refCount=1,i.shape=t,i.dtype=r.dtype;let u=Le.computeFlatOffset(e,b.computeStrides(r.shape));o.slice&&(u+=o.slice.flatOffset),i.slice={flatOffset:u,origDataId:o.slice&&o.slice.origDataId||r.dataId};let l=n.dataRefCount.get(i.slice.origDataId)||1;return n.dataRefCount.set(i.slice.origDataId,l+1),s}function tr(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{begin:s,size:i}=n,[u,l]=Le.parseSliceParams(o,s,i);if(Le.assertParamsValid(o,u,l),b.sizeFromShape(l)===0)return t.makeTensorInfo(l,o.dtype,[]);if(t.shouldExecuteOnCPU([o])||o.dtype==="string"){let p=t.texData.get(o.dataId),m=Pw(p.values,u,l,o.shape,o.dtype);return t.makeTensorInfo(l,o.dtype,m)}let{isPacked:a}=t.texData.get(o.dataId),c=Le.isSliceContinous(o.shape,u,l);if(a||!c){let p=_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new wc(l):new Cc(l),m=[u];return t.runWebGLProgram(p,[o],o.dtype,m)}return t.uploadToGPU(o.dataId),oD(o,u,l,t)}var KI={kernelName:An,backendName:"webgl",kernelFunc:tr};var sD=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockShape:s,crops:i}=n;b.assert(o.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let u=s.reduce((y,w)=>y*w),l=C.getReshaped(o.shape,s,u),a=C.getPermuted(l.length,s.length),c=C.getReshapedPermuted(o.shape,s,u),p=C.getSliceBeginCoords(i,s.length),m=C.getSliceSize(c,i,s.length),d=[],f=O({inputs:{x:o},backend:t,attrs:{shape:l}}),h=Ie({inputs:{x:f},backend:t,attrs:{perm:a}}),g=O({inputs:{x:h},backend:t,attrs:{shape:c}}),x=tr({inputs:{x:g},backend:t,attrs:{begin:p,size:m}});return d.push(f),d.push(h),d.push(g),d.forEach(y=>t.disposeIntermediateTensorInfo(y)),x},qI={kernelName:fu,backendName:"webgl",kernelFunc:sD};function aD(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,weights:s}=e,{size:i}=n,u=t.readSync(o.dataId),l=t.readSync(s.dataId),a=Zl(u,l,s.dtype,s.shape,i);return t.makeTensorInfo([i],s.dtype,a)}var jI={kernelName:xn,backendName:"webgl",kernelFunc:aD};var iD=`
  int r = int(a.r) & int(b.r);
  int g = int(a.g) & int(b.g);
  int rb = int(a.b) & int(b.b);
  int ra = int(a.a) & int(b.a);
  return vec4(r, g, rb, ra);
`,uD=`
  return float(int(a.r) & int(b.r));
`;function lD(r){let{inputs:e,backend:t}=r,{a:n,b:o}=e,s=_().getBool("WEBGL_PACK_BINARY_OPERATIONS"),i=_().getNumber("WEBGL_VERSION");if(t.shouldExecuteOnCPU([n,o])||i===1){let l=t.texData.get(n.dataId).values,a=t.texData.get(o.dataId).values,[c,p]=aw(n.shape,o.shape,l,a,n.dtype),m=t.makeTensorInfo(p,n.dtype),d=t.texData.get(m.dataId);return d.values=c,m}let u;return s?u=new _t(iD,n.shape,o.shape,!1):u=new ht(uD,n.shape,o.shape),t.runWebGLProgram(u,[n,o],n.dtype)}var XI={kernelName:ko,backendName:"webgl",kernelFunc:lD};function cD(r){let{inputs:e,backend:t}=r,{s0:n,s1:o}=e,s=t.readSync(n.dataId),i=t.readSync(o.dataId),u=C.assertAndGetBroadcastShape(Array.from(s),Array.from(i));return t.makeTensorInfo([u.length],"int32",Int32Array.from(u))}var YI={kernelName:hu,backendName:"webgl",kernelFunc:cD};var pD="return float(a != b);",Ig=me({opSnippet:pD,cpuKernelImpl:Tw,dtype:"bool"}),QI={kernelName:Bo,backendName:"webgl",kernelFunc:Ig};function Nr(r){let{inputs:e,backend:t}=r,{input:n}=e,o=t.texData.get(n.dataId);return $e({inputs:{x:o.complexTensorInfos.real},backend:t})}var ZI={kernelName:$f,backendName:"webgl",kernelFunc:Nr};var mD="return float(int(x));";function JI(r,e){let t=new Xe(r.shape,mD),n=e.runWebGLProgram(t,[r],"int32");return{dataId:n.dataId,shape:n.shape,dtype:n.dtype}}function vg(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{dtype:s}=n;if(s==="complex64"){if(o.dtype==="complex64")return $e({inputs:{x:o},backend:t});let i=Ma(o.shape),u=vg({inputs:{x:o},backend:t,attrs:{dtype:"float32"}}),l=gt({inputs:{real:u,imag:i},backend:t});return i.dispose(),t.disposeIntermediateTensorInfo(u),l}if(o.dtype==="complex64"){let i=Nr({inputs:{input:o},backend:t}),u=vg({inputs:{x:i},backend:t,attrs:{dtype:s}});return t.disposeIntermediateTensorInfo(i),u}if(!b.hasEncodingLoss(o.dtype,s)){let i=$e({inputs:{x:o},backend:t});return{dataId:i.dataId,shape:i.shape,dtype:s}}if(t.shouldExecuteOnCPU([o])){let i=t.texData.get(o.dataId).values,[u,l,a]=iw(i,o.shape,o.dtype,s);return t.makeTensorInfo(u,l,a)}if(s==="int32")return JI(o,t);if(s==="bool"){let i=t.makeTensorInfo([],"bool",b.getTypedArrayFromDType("bool",1)),l=Ig({inputs:{a:o,b:i},backend:t});return t.disposeIntermediateTensorInfo(i),l}throw new Error(`Error in Cast: failed to cast ${o.dtype} to ${s}`)}var ev={kernelName:xr,backendName:"webgl",kernelFunc:vg};var tv="return ceil(x);",dD=K({opSnippet:tv,packedOpSnippet:tv,cpuKernelImpl:uw}),rv={kernelName:To,backendName:"webgl",kernelFunc:dD};var Ic=class{constructor(e){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=e,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}};var vc=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=e,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}};function fD(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{clipValueMin:s,clipValueMax:i}=n,u;_().getBool("WEBGL_PACK_CLIP")?u=new vc(o.shape):u=new Ic(o.shape);let l=[[s],[i]];return t.runWebGLProgram(u,[o],o.dtype,l)}var nv={kernelName:js,backendName:"webgl",kernelFunc:fD};var Sc=class{constructor(e){this.variableNames=["real","imag"],this.outputShape=e,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}};function ov(r,e){return{dataId:e.dataId,dtype:e.dtype,shape:r.shape}}function hD(r){let{inputs:e,backend:t}=r,{x:n}=e,o=t.texData.get(n.dataId),s=new Sc(n.shape),i=[ov(n,o.complexTensorInfos.real),ov(n,o.complexTensorInfos.imag)];return t.runWebGLProgram(s,i,i[0].dtype)}var sv={kernelName:gu,backendName:"webgl",kernelFunc:hD};var _c=class{constructor(e){this.outputShape=[],this.outputShape=C.computeOutShape(e,1),this.variableNames=e.map((i,u)=>`T${u}`);let t=new Array(e.length-1);t[0]=e[0][1];for(let i=1;i<t.length;i++)t[i]=t[i-1]+e[i][1];let n=[`if (yC < ${t[0]}) setOutput(getT0(yR, yC));`];for(let i=1;i<t.length;i++){let u=t[i-1];n.push(`else if (yC < ${t[i]}) setOutput(getT${i}(yR, yC-${u}));`)}let o=t.length,s=t[t.length-1];n.push(`else setOutput(getT${o}(yR, yC-${s}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${n.join(`
        `)}
      }
    `}};var Tc=class{constructor(e,t){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=C.computeOutShape(e,t);let n=this.outputShape,o=n.length,s=ee(o),i=Ae("coords",o),u=["x","y","z","w","u","v"].slice(0,o);this.variableNames=e.map((h,g)=>`T${g}`);let l=new Array(e.length-1);l[0]=e[0][t];for(let h=1;h<l.length;h++)l[h]=l[h-1]+e[h][t];let a=u[t],c=u.slice(-2),p=u.join(),m=`if (${a} < ${l[0]}) {
        return getChannel(
            getT0(${p}), vec2(${c.join()}));
        }`;for(let h=1;h<l.length;h++){let g=l[h-1];m+=`
        if (${a} < ${l[h]}  && ${a} >= ${l[h-1]}) {
          return getChannel(
            getT${h}(${kc(u,a,g)}),
            vec2(${kc(c,a,g)}));
        }`}let d=l.length,f=l[l.length-1];m+=`
        return getChannel(
          getT${d}(${kc(u,a,f)}),
          vec2(${kc(c,a,f)}));`,this.userCode=`
      float getValue(${u.map(h=>"int "+h)}) {
        ${m}
      }

      void main() {
        ${s} coords = getOutputCoords();
        vec4 result = vec4(getValue(${i}), 0., 0., 0.);

        ${i[o-1]} = ${i[o-1]} + 1;
        if (${i[o-1]} < ${n[o-1]}) {
          result.g = getValue(${i});
        }

        ${i[o-2]} = ${i[o-2]} + 1;
        if (${i[o-2]} < ${n[o-2]}) {
          result.a = getValue(${i});
        }

        ${i[o-1]} = ${i[o-1]} - 1;
        if (${i[o-2]} < ${n[o-2]} &&
            ${i[o-1]} < ${n[o-1]}) {
          result.b = getValue(${i});
        }
        setOutput(result);
      }
    `}};function kc(r,e,t){let n=r.indexOf(e);return r.map((s,i)=>i===n?`${s} - ${t}`:s).join()}function so(r){let{inputs:e,backend:t}=r,{input:n}=e,o=t.texData.get(n.dataId);return $e({inputs:{x:o.complexTensorInfos.imag},backend:t})}var av={kernelName:vx,backendName:"webgl",kernelFunc:so};function Ts(r,e,t){let n=r[0].dtype;if(n==="complex64"){let d=r.map(y=>Nr({inputs:{input:y},backend:t})),f=r.map(y=>so({inputs:{input:y},backend:t})),h=Ts(d,e,t),g=Ts(f,e,t),x=gt({inputs:{real:h,imag:g},backend:t});return d.forEach(y=>t.disposeIntermediateTensorInfo(y)),f.forEach(y=>t.disposeIntermediateTensorInfo(y)),t.disposeIntermediateTensorInfo(h),t.disposeIntermediateTensorInfo(g),x}let o=t.shouldExecuteOnCPU(r);if(n==="string"&&(o=!0),o){let d=r.map(I=>{let k=[-1,b.sizeFromShape(I.shape.slice(e))];return O({inputs:{x:I},backend:t,attrs:{shape:k}})}),f=d.map(I=>({vals:t.readSync(I.dataId),shape:I.shape})),h=C.computeOutShape(d.map(I=>I.shape),1),g=d[0].shape[0]===1,x=lw(f,h,n,g),y=C.computeOutShape(r.map(I=>I.shape),e),w=t.makeTensorInfo(y,n,x);return d.forEach(I=>t.disposeIntermediateTensorInfo(I)),w}let s=r.filter(d=>b.sizeFromShape(d.shape)>0),i=_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&s[0].shape.length>1;if(s.length===1){let d=i?new Xe(r[0].shape,pr):new ft(r[0].shape,pr);return t.runWebGLProgram(d,r,n)}let u=_().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(s.length>u){let d=[];for(let h=0;h<s.length;h+=u){let g=s.slice(h,h+u);d.push(Ts(g,e,t))}let f=Ts(d,e,t);for(let h of d)t.disposeIntermediateTensorInfo(h);return f}if(i){let d=new Tc(s.map(f=>f.shape),e);return t.runWebGLProgram(d,s,n)}let{tensors2D:l,outShape:a}=gD(s,e,t),c=new _c(l.map(d=>d.shape)),p=t.runWebGLProgram(c,l,n);l.forEach(d=>t.disposeIntermediateTensorInfo(d));let m=O({inputs:{x:p},attrs:{shape:a},backend:t});return t.disposeIntermediateTensorInfo(p),m}function gD(r,e,t){let n=C.computeOutShape(r.map(s=>s.shape),e);return{tensors2D:r.map(s=>O({inputs:{x:s},attrs:{shape:[-1,b.sizeFromShape(s.shape.slice(e))]},backend:t})),outShape:n}}function Sg(r){let{inputs:e,backend:t,attrs:n}=r,{axis:o}=n,s=b.parseAxisParam(o,e[0].shape)[0],i=e.map(a=>a.shape);C.assertParamsConsistent(i,s);let u=C.computeOutShape(e.map(a=>a.shape),s);if(b.sizeFromShape(u)===0)return t.makeTensorInfo(u,e[0].dtype,[]);let l=e.filter(a=>b.sizeFromShape(a.shape)>0);return l.length===1?$e({inputs:{x:l[0]},backend:t}):Ts(l,s,t)}var iv={kernelName:Eo,backendName:"webgl",kernelFunc:Sg};var Es=class{constructor(e,t=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.outputShape=e.outShape;let i=e.padInfo.top,u=e.padInfo.left,l=e.strideHeight,a=e.strideWidth,c=e.dilationHeight,p=e.dilationWidth,m=e.filterHeight,d=e.filterWidth,f=Math.floor(e.inChannels/4)*4,h=e.inChannels%4,g=e.dataFormat==="channelsLast",x=g?1:2,y=g?2:3,w=g?3:1,I="",S="";n&&(o?I=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${n}
        }`:s?I=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${n}
        }`:I=`
          float activation(float x) {
            ${n}
          }
        `,S="result = activation(result);");let k=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${I}

      const ivec2 strides = ivec2(${l}, ${a});
      const ivec2 pads = ivec2(${i}, ${u});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${w}];

        ivec2 xRCCorner =
            ivec2(coords[${x}], coords[${y}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${m}; wR++) {
          int xR = xRCorner + wR * ${c};

          if (xR < 0 || xR >= ${e.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${d}; wC++) {
            int xC = xCCorner + wC * ${p};

            if (xC < 0 || xC >= ${e.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${f}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${g}) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (${h===1}) {

              if (${g}) {
                dotProd +=
                    getX(batch, xR, xC, ${f}) *
                    getW(wR, wC, ${f}, d2);
              } else {
                dotProd +=
                    getX(batch, ${f}, xR, xC) *
                    getW(wR, wC, ${f}, d2);
              }

            } else if (${h===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${f}, d2),
                getW(wR, wC, ${f} + 1, d2)
              );

              if (${g}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${f}),
                  getX(batch, xR, xC, ${f} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${f}, xR, xC),
                  getX(batch, ${f} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${h===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${f}, d2),
                getW(wR, wC, ${f} + 1, d2),
                getW(wR, wC, ${f} + 2, d2)
              );

              if (${g}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${f}),
                  getX(batch, xR, xC, ${f} + 1),
                  getX(batch, xR, xC, ${f} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${f}, xR, xC),
                  getX(batch, ${f} + 1, xR, xC),
                  getX(batch, ${f} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${k}
        ${S}
        setOutput(result);
      }
    `}},Ec=class{constructor(e){this.variableNames=["x","W"],this.outputShape=e.outShape;let t=e.padInfo.front,n=e.padInfo.top,o=e.padInfo.left,s=e.strideDepth,i=e.strideHeight,u=e.strideWidth,l=e.dilationDepth,a=e.dilationHeight,c=e.dilationWidth,p=e.filterDepth,m=e.filterHeight,d=e.filterWidth,f=Math.floor(e.inChannels/4)*4,h=e.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(${s}, ${i}, ${u});
      const ivec3 pads = ivec3(${t}, ${n}, ${o});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < ${p}; wF++) {
          int xF = xFCorner + wF * ${l};

          if (xF < 0 || xF >= ${e.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${m}; wR++) {
            int xR = xRCorner + wR * ${a};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${d}; wC++) {
              int xC = xCCorner + wC * ${c};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${f}; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (${h===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${f}) *
                  getW(wF, wR, wC, ${f}, d2);
              } else if (${h===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${f}),
                  getX(batch, xF, xR, xC, ${f} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${f}, d2),
                  getW(wF, wR, wC, ${f} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${h===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${f}),
                  getX(batch, xF, xR, xC, ${f} + 1),
                  getX(batch, xF, xR, xC, ${f} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${f}, d2),
                  getW(wF, wR, wC, ${f} + 1, d2),
                  getW(wF, wR, wC, ${f} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};var Ns=class{constructor(e,t=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=fe(this.outputShape.length);let i=e.padInfo.left,u=e.strideWidth,l=e.dilationWidth,a=e.filterHeight,c=e.filterWidth,p=c,m=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let g=0;g<c;g++)m+=`
           vec4 xTexelC${g*2};
           int xTexelC${g*2}Ready;
           vec4 xTexelC${g*2+1};
           int xTexelC${g*2+1}Ready;
           vec4 xC${g};`;m+=`
     for (int r = 0; r < ${a}; r++) {
      for (int d1 = 0; d1 < ${e.inChannels}; d1 += 2) {
       `;for(let g=0;g<c;g++)m+=`
           xTexelC${g*2} = vec4(0.0);
           xTexelC${g*2}Ready = 0;
           xTexelC${g*2+1} = vec4(0.0);
           xTexelC${g*2+1}Ready = 0;
           xC${g} = vec4(0.0);`;m+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let g=0;g<(p+1)/2;g++){let x=g*2;if(m+=`
           xC = xCCorner + ${x*l};
           `,u===1){if(x<c&&(i%2===1?(m+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }
               `,l===1&&x>0?m+=`
                 xC${x} = vec4(xTexelC${x-2}.zw, xTexelC${x}.xy);
                 `:m+=`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${x} = vec4(previous.zw, xTexelC${x}.xy);
                   } else {
                     xC${x} = vec4(0.0, 0.0, xTexelC${x}.xy);
                   }
                   `):m+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xC${x} = xTexelC${x};
                 `,x+1<c)){let y=i%2===0?b.nearestLargerEven(l):l;l%2===0&&i%2===1||l%2!==0&&i%2!==1?(m+=`
                   xCOffset = xC + imod(pads[1], 2) + ${y};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                     xTexelC${x+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${x+1}.zw = vec2(0.0);
                     }
                     xTexelC${x+1}Ready = 1;
                   }
                   `,l>1?m+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${x+1} = vec4(previous.zw, xTexelC${x+1}.xy);
                     } else {
                      xC${x+1} = vec4(0.0, 0.0, xTexelC${x+1}.xy);
                     }
                     `:m+=`
                     xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.xy);
                     `):y===1?m+=`
                     xC${x+1} = xTexelC${x};
                     `:m+=`
                     xCOffset = xC + ${y};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                       xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${x+1}.zw = vec2(0.0);
                       }
                       xTexelC${x+1}Ready = 1;
                     }

                     xC${x+1} = xTexelC${x+1};
                     `}}else x<c&&(i%2===1?(m+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.0);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
               `,x+1<c&&(m+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${x+1} = vec4(xTexelC${x+1}.xy, final.xy);
                 `)):(m+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(
                   xTexelC${x}.xy, xTexelC${x+1}.xy);
               `,x+1<c&&(m+=`
                   xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
                 `)));x<c&&(m+=`
             wTexel = getW(r, ${x}, d1, d2);
             dotProd += xC${x}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${e.inChannels}) {
               dotProd += xC${x}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,x+1<c&&(m+=`
               wTexel = getW(r, ${x+1}, d1, d2);
               dotProd += xC${x+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${e.inChannels}) {
                 dotProd += xC${x+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}m+=`
     }
   `,m+=`
     }
   `,m+=`
     }
   `;let d="",f="";n&&(o?d=`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${n}
         }`:s?d=`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${n}
         }`:d=`vec4 activation(vec4 x) {
           ${n}
         }`,f="result = activation(result);");let h=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${d}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${m}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${h}
         ${f}
         setOutput(result);
       }
     `}};var Nc=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=e,this.enableShapeUniforms=fe(this.outputShape.length);let{dataFormat:n}=t,o=ke(),s=n==="channelsLast",i=s?1:2,u=s?2:3,l=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${e[2]} && pos < ${e[1]}) {`,a="";for(let c=0;c<=1;c++)for(let p=0;p<=1;p++)a+=`
          blockIndex = rc.z + ${p};
          pos = rc.y + ${c};

          ${l}
            offsetY = int(blockIndex / outWidth) * stride[0] - pad[0];
            d0 = offsetY + dilation[0] * (pos / itemsPerBlockRow);

            if(d0 < inputShape[${i}] && d0 >= 0) {
              // Use custom imod instead mod. On Intel GPU, mod may generate
              // unexpected value.
              // https://github.com/tensorflow/tfjs/issues/5447
              offsetX = imod(blockIndex, outWidth) * stride[1] - pad[1];
              d1 = offsetX + dilation[1] * (imod(pos, itemsPerBlockRow) /
                  inChannels);

              if(d1 < inputShape[${u}] && d1 >= 0) {

                ch = imod(pos, inChannels);

                if (${s}) {
                  innerDims = vec2(d1, ch);
                  result[${c*2+p}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${c*2+p}] = getChannel(
                    getA(rc.x, ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        ${a}

        ${o.output} = result;
      }
    `}};function Rc(r,e){let t=r.length;return t>=3?e?[...r.slice(0,-3),r[t-3]*r[t-2],r[t-1]]:[...r.slice(0,-3),r[t-3],r[t-2]*r[t-1]]:!e&&t===1&&r[0]>1?[r[0],1]:null}function Ac({x:r,filter:e,convInfo:t,backend:n,bias:o=null,preluActivationWeights:s=null,leakyreluAlpha:i=0,activation:u=null}){let l=r.shape,a=n.texData.get(r.dataId),c=t.inChannels,p=l[0]*l[1]*l[2],m=t.outChannels,d=t.dataFormat==="channelsLast",f=!1,h=!1,g,x=[];if(s!=null){let I=Rc(s.shape,d);I!=null&&(s=O({inputs:{x:s},backend:n,attrs:{shape:I}}),x.push(s))}if(o!=null){let I=Rc(o.shape,d);I!=null&&(o=O({inputs:{x:o},backend:n,attrs:{shape:I}}),x.push(o))}if(!((p===1||m===1)&&c>Cg)&&a.isPacked&&d&&a.texture!=null&&l[2]%2!==0&&b.arraysEqual(a.shape.slice(-3),l.slice(-3))){let I=l[0]*l[1]*(l[2]+1),S={dataId:r.dataId,shape:[1,I,t.inChannels],dtype:r.dtype},k=a.shape;a.shape=a.shape.slice(),a.shape[a.shape.length-2]++,b.assert(Jn(a.shape,S.shape),()=>`packed reshape ${a.shape} to ${S.shape} isn't free`);let R=O({inputs:{x:e},backend:n,attrs:{shape:[1,t.inChannels,t.outChannels]}});x.push(R);let A=oo({a:S,b:R,backend:n,transposeA:f,transposeB:h,bias:o,activation:u,preluActivationWeights:s,leakyreluAlpha:i}),D=n.texData.get(A.dataId);b.assert(D.isPacked,()=>"batchMatMul result is expected to be packed"),a.shape=k,D.shape=t.outShape,g=$e({inputs:{x:A},backend:n}),g.shape=t.outShape,x.push(A)}else{let I=t.outHeight*t.outWidth,S=O({inputs:{x:r},backend:n,attrs:{shape:d?[t.batchSize,I,t.inChannels]:[t.batchSize,t.inChannels,I]}}),k=O({inputs:{x:e},backend:n,attrs:{shape:[1,t.inChannels,t.outChannels]}}),R=oo({a:d?S:k,b:d?k:S,transposeA:!d,transposeB:h,backend:n,bias:o,activation:u,preluActivationWeights:s,leakyreluAlpha:i});g=O({inputs:{x:R},backend:n,attrs:{shape:t.outShape}}),x.push(S),x.push(k),x.push(R)}for(let I of x)n.disposeIntermediateTensorInfo(I);return g}function $c({x:r,filter:e,convInfo:t,backend:n,bias:o=null,preluActivationWeights:s=null,leakyreluAlpha:i=0,activation:u=null}){let{filterWidth:l,filterHeight:a,inChannels:c,outWidth:p,outHeight:m,dataFormat:d}=t,f=d==="channelsLast",h=l*a*c,g=m*p,x=[t.batchSize,h,g],y=!0,w=!1,I=[];if(s!=null){let ge=Rc(s.shape,f);ge!=null&&(s=O({inputs:{x:s},backend:n,attrs:{shape:ge}}),I.push(s))}if(o!=null){let ge=Rc(o.shape,f);ge!=null&&(o=O({inputs:{x:o},backend:n,attrs:{shape:ge}}),I.push(o))}let S=O({inputs:{x:e},backend:n,attrs:{shape:[1,h,b.sizeFromShape(e.shape)/h]}});I.push(S);let k=new Nc(x,t),R=[r.shape,[t.padInfo.top,t.padInfo.left],[t.strideHeight,t.strideWidth],[t.dilationHeight,t.dilationWidth],[t.inChannels],[t.filterWidth*t.inChannels],[t.outWidth]],A=n.runWebGLProgram(k,[r],"float32",R),D=O({inputs:{x:A},backend:n,attrs:{shape:x}});I.push(A),I.push(D);let P=o!=null,L=s!=null,V=u==="leakyrelu",Z=u?Er(u,!0):null,oe=new ks(f?D.shape:S.shape,f?S.shape:D.shape,f?[t.batchSize,g,t.outChannels]:[t.batchSize,t.outChannels,g],y,w,P,Z,L,V),ue=f?[D,S]:[S,D];if(o&&ue.push(o),L&&ue.push(s),V){let ge=n.makeTensorInfo([],"float32",b.createScalarValue(i,"float32"));ue.push(ge),I.push(ge)}let he=n.runWebGLProgram(oe,ue,"float32"),ne=O({inputs:{x:he},backend:n,attrs:{shape:t.outShape}});I.push(he);for(let ge of I)n.disposeIntermediateTensorInfo(ge);return ne}function xD(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:i,pad:u,dataFormat:l,dilations:a,dimRoundingMode:c}=n,p=C.convertConv2DDataFormat(l),m=C.computeConv2DInfo(o.shape,s.shape,i,a,u,c,!1,p),d;if(m.filterHeight===1&&m.filterWidth===1&&m.dilationHeight===1&&m.dilationWidth===1&&m.strideHeight===1&&m.strideWidth===1&&(m.padInfo.type==="SAME"||m.padInfo.type==="VALID"))d=Ac({x:o,filter:s,convInfo:m,backend:t});else if(m.strideWidth<=2&&p==="channelsLast"&&_().getBool("WEBGL_EXP_CONV")){let h=new Ns(m),g=[[m.padInfo.top,m.padInfo.left],[m.strideHeight,m.strideWidth],[m.dilationHeight,m.dilationWidth],[m.inHeight,m.inWidth]];d=t.runWebGLProgram(h,[o,s],"float32",g)}else if(_().getBool("WEBGL_CONV_IM2COL"))d=$c({x:o,filter:s,convInfo:m,backend:t});else{let h=new Es(m);d=t.runWebGLProgram(h,[o,s],"float32")}let f=O({inputs:{x:d},backend:t,attrs:{shape:m.outShape}});return t.disposeIntermediateTensorInfo(d),f}var uv={kernelName:bn,backendName:"webgl",kernelFunc:xD};var Fc=class{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;let t=e.strideHeight,n=e.strideWidth,o=e.padInfo.top,s=e.padInfo.left,i=e.dataFormat==="channelsLast";this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yR = 0; yR < ${e.outHeight}; yR++) {
            int xR = wR + yR * ${t} - ${o};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${e.outWidth}; yC++) {
              int xC = wC + yC * ${n} - ${s};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              ${i?`float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);`:`float dyValue = getDy(b, d2, yR, yC);
              float xValue = getX(b, d1, xR, xC);
              dotProd += (xValue * dyValue);`}
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Dc=class{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;let t=e.filterHeight,n=e.filterWidth,o=e.strideHeight,s=e.strideWidth,i=e.dataFormat==="channelsLast",u=t-1-e.padInfo.top,l=n-1-e.padInfo.left,a=i?1:2,c=i?2:3,p=i?3:1;this.userCode=`
      const ivec2 pads = ivec2(${u}, ${l});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${p}];

        ivec2 dyCorner = ivec2(coords[${a}], coords[${c}]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / ${o}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${n}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${n} - 1 - wC;

            for (int d2 = 0; d2 < ${e.outChannels}; d2++) {

              if (${i}) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},Mc=class{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;let t=e.strideDepth,n=e.strideHeight,o=e.strideWidth,s=e.padInfo.front,i=e.padInfo.top,u=e.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yF = 0; yF < ${e.outDepth}; yF++) {
            int xF = wF + yF * ${t} - ${s};

            if (xF < 0 || xF >= ${e.inDepth}) {
              continue;
            }

            for (int yR = 0; yR < ${e.outHeight}; yR++) {
              int xR = wR + yR * ${n} - ${i};

              if (xR < 0 || xR >= ${e.inHeight}) {
                continue;
              }

              for (int yC = 0; yC < ${e.outWidth}; yC++) {
                int xC = wC + yC * ${o} - ${u};

                if (xC < 0 || xC >= ${e.inWidth}) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Pc=class{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;let t=e.filterDepth,n=e.filterHeight,o=e.filterWidth,s=e.strideDepth,i=e.strideHeight,u=e.strideWidth,l=t-1-e.padInfo.front,a=n-1-e.padInfo.top,c=o-1-e.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${l}, ${a}, ${c});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < ${t}; wF++) {
          float dyF = float(dyFCorner + wF) / ${s}.0;

          if (dyF < 0.0 || dyF >= ${e.outDepth}.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = ${t} - 1 - wF;

          for (int wR = 0; wR < ${n}; wR++) {
            float dyR = float(dyRCorner + wR) / ${i}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = ${n} - 1 - wR;

            for (int wC = 0; wC < ${o}; wC++) {
              float dyC = float(dyCCorner + wC) / ${u}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = ${o} - 1 - wC;

              for (int d2 = 0; d2 < ${e.outChannels}; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function bD(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,dy:s}=e,{strides:i,pad:u,dataFormat:l,dimRoundingMode:a,filterShape:c}=n,p=C.convertConv2DDataFormat(l),m=C.computeConv2DInfo(o.shape,c,i,1,u,a,!1,p),d=new Fc(m);return t.runWebGLProgram(d,[o,s],"float32")}var lv={kernelName:xu,backendName:"webgl",kernelFunc:bD};var Oc=class{constructor(e){this.variableNames=["dy","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"strides",type:"vec2"}],this.outputShape=e.inShape,this.enableShapeUniforms=fe(this.outputShape.length);let t=e.filterHeight,n=e.filterWidth,o=t-1-e.padInfo.top,s=n-1-e.padInfo.left;this.userCode=`
      const ivec2 pads = ivec2(${o}, ${s});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];

        ivec2 dyCorner = ivec2(coords[1], coords[2]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        vec4 result = vec4(0.);
        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / strides[0];
          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);
          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${n}; wC++) {
            int wCPerm = ${n} - 1 - wC;

            float dyC = float(dyCCorner + wC) / strides[1];
            bool idyCVal = (dyC >= 0.0) && (dyC < ${e.outWidth}.0)
              && (fract(dyC) == 0.0);
            int idyC = int(dyC);

            float dyC2 = float(dyCCorner + wC + 1) / strides[1];
            bool idyCVal2 = (dyC2 >= 0.0) && (dyC2 < ${e.outWidth}.0)
              && (fract(dyC2) == 0.0);
            int idyC2 = int(dyC2);

            if (idyCVal && idyCVal2) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec4 dySample2 = (idyC / 2 == idyC2 / 2) ?
                  dySample : getDy(batch, idyR, idyC2, d2);

                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));

                dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample2.xy : dySample2.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal2) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC2, d2);
                vec2 dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            }
          }
        }
        setOutput(result);
      }
    `}};function yD(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,filter:s}=e,{inputShape:i,strides:u,pad:l,dataFormat:a,dimRoundingMode:c}=n,p=C.convertConv2DDataFormat(a),m=C.computeConv2DInfo(i,s.shape,u,1,l,c,!1,p);if(_().getBool("WEBGL_PACK_CONV2DTRANSPOSE")&&p==="channelsLast"){let d=[[m.strideHeight,m.strideWidth]],f=new Oc(m);return t.runWebGLProgram(f,[o,s],"float32",d)}else{let d=new Dc(m);return t.runWebGLProgram(d,[o,s],"float32")}}var cv={kernelName:yn,backendName:"webgl",kernelFunc:yD};function CD(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:i,pad:u,dilations:l}=n,a=C.computeConv3DInfo(o.shape,s.shape,i,l,u),c=new Ec(a);return t.runWebGLProgram(c,[o,s],"float32")}var pv={kernelName:Ys,backendName:"webgl",kernelFunc:CD};function wD(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,dy:s}=e,{strides:i,pad:u,filterShape:l}=n,a=C.computeConv3DInfo(o.shape,l,i,1,u),c=new Mc(a);return t.runWebGLProgram(c,[o,s],"float32")}var mv={kernelName:Qs,backendName:"webgl",kernelFunc:wD};function ID(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,filter:s}=e,{pad:i,strides:u,inputShape:l}=n,a=C.computeConv3DInfo(l,s.shape,u,1,i),c=new Pc(a);return t.runWebGLProgram(c,[o,s],"float32")}var dv={kernelName:Zs,backendName:"webgl",kernelFunc:ID};var vD=Gt+`
  return cos(x);
`,SD=`
  vec4 result = cos(x);
  bvec4 isNaN = isnan(x);
  ${kt}
  return result;
`,_D=K({opSnippet:vD,packedOpSnippet:SD}),fv={kernelName:"Cos",backendName:"webgl",kernelFunc:_D};var kD=`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`,TD=K({opSnippet:kD}),hv={kernelName:bu,backendName:"webgl",kernelFunc:TD};var Bc=class{constructor(e,t,n,o,s){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];let[i,u,l,a]=e,[c]=t,[p,m]=n;this.outputShape=[c,p,m,a];let d=o==="bilinear"?1:0,[f,h]=[`${u-1}.0`,`${l-1}.0`],[g,x,y]=p>1?[`${(u-1)/(p-1)}`,"(y2-y1) * height_ratio",`y1*${f} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${f}`],[w,I,S]=m>1?[`${(l-1)/(m-1)}`,"(x2-x1) * width_ratio",`x1*${h} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${h}`];this.userCode=`
      const float height_ratio = float(${g});
      const float width_ratio = float(${w});
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= ${i}) {
          return;
        }

        float height_scale = ${x};
        float width_scale = ${I};

        float in_y = ${y};
        if( in_y < 0.0 || in_y > ${f} ) {
          setOutput(float(${s}));
          return;
        }
        float in_x = ${S};
        if( in_x < 0.0 || in_x > ${h} ) {
          setOutput(float(${s}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${d} == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}};var ED=r=>{let{inputs:e,backend:t,attrs:n}=r,{image:o,boxes:s,boxInd:i}=e,{cropSize:u,method:l,extrapolationValue:a}=n,c=new Bc(o.shape,s.shape,u,l,a);return t.runWebGLProgram(c,[o,s,i],"float32")},gv={kernelName:Cn,backendName:"webgl",kernelFunc:ED};var ao;(function(r){r.Prod="*",r.Sum="+"})(ao||(ao={}));var ai=class{constructor(e,t,n,o){this.op=e,this.outputShape=t,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];let s=this.outputShape.length,i=this.op===ao.Prod?"1.0":"0.0",u=n?i:`getX(${xv(s,"coords",this.op)})`,l=this.outputShape[this.outputShape.length-1],a="",c="";n?(a=o?`end != ${l-1}`:"end != 0",c=o?"end + 1":"end - 1"):(a=o?`end + pow2 < ${l}`:"end >= pow2",c=o?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${ee(s)} coords = getOutputCoords();
        int end = ${bv(s,"coords",this.op)};
        float val = ${u};
        int pow2 = int(pow(2.0, index));
        if (${a}) {
          int idx = ${c};
          ${bv(s,"coords",this.op)} = idx;
          val ${this.op}= getX(${xv(s,"coords",this.op)});
        }
        setOutput(val);
      }
    `}};function xv(r,e,t){if(r===1)return`${e}`;if(r===2)return`${e}.x, ${e}.y`;if(r===3)return`${e}.x, ${e}.y, ${e}.z`;if(r===4)return`${e}.x, ${e}.y, ${e}.z, ${e}.w`;throw new Error(`Cumulative ${t} for rank ${r} is not yet supported`)}function bv(r,e,t){if(r===1)return`${e}`;if(r===2)return`${e}.y`;if(r===3)return`${e}.z`;if(r===4)return`${e}.w`;throw new Error(`Cumulative ${t} for rank ${r} is not yet supported`)}function Lc(r,e,t,n,o,s){let i=e.shape.length,u=C.getAxesPermutation([n],i),l=e;u!=null&&(l=Ie({inputs:{x:e},backend:t,attrs:{perm:u}}));let a=C.getInnerMostAxes(1,i)[0];if(a!==i-1)throw new Error(`WebGL cumprod shader expects an inner-most axis=${e.shape.length-1} but got axis=${n}`);let c=l.shape[a],p=$e({inputs:{x:l},backend:t});for(let m=0;m<=Math.ceil(Math.log2(c))-1;m++){let d=new ai(r,l.shape,!1,s),f=[[m]],h=p;p=t.runWebGLProgram(d,[p],p.dtype,f),t.disposeIntermediateTensorInfo(h)}if(o){let m=new ai(r,l.shape,o,s),d=p;p=t.runWebGLProgram(m,[p],p.dtype),t.disposeIntermediateTensorInfo(d)}if(u!=null){let m=C.getUndoAxesPermutation(u),d=Ie({inputs:{x:p},backend:t,attrs:{perm:m}});return t.disposeIntermediateTensorInfo(p),t.disposeIntermediateTensorInfo(l),d}return p}function ND(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,exclusive:i,reverse:u}=n;return Lc(ao.Prod,o,t,s,i,u)}var yv={kernelName:Js,backendName:"webgl",kernelFunc:ND};function RD(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,exclusive:i,reverse:u}=n;return Lc(ao.Sum,o,t,s,i,u)}var Cv={kernelName:ea,backendName:"webgl",kernelFunc:RD};function AD(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,weights:s}=e,{size:i,binaryOutput:u}=n;if(o.shape.length===1){let l=t.readSync(o.dataId),a=t.readSync(s.dataId),c=Zl(l,a,s.dtype,s.shape,i);return t.makeTensorInfo([i],s.dtype,c)}else if(o.shape.length===2){let l=t.bufferSync(o),a=t.bufferSync(s),c=sw(l,a,i,u);return t.makeTensorInfo(c.shape,s.dtype,c.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${o.shape.length}.`)}var wv={kernelName:yu,backendName:"webgl",kernelFunc:AD};var Uc=class{constructor(e,t,n){this.variableNames=["x"],this.outputShape=[],this.outputShape=e,this.blockSize=t,this.dataFormat=n,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = ${this.getHeightCoordString()};
      int w = ${this.getWidthCoordString()};
      int d = ${this.getDepthCoordString()};

      int in_h = h / ${t};
      int offset_h = imod(h, ${t});
      int in_w = w / ${t};
      int offset_w = imod(w, ${t});
      int offset_d = (offset_h * ${t} + offset_w) *
        ${this.getOutputDepthSize()};
      int in_d = d + offset_d;

      float result = ${this.getInputSamplingString()};
      setOutput(result);
    }
  `}getHeightCoordString(){return this.dataFormat==="NHWC"?"coords[1]":"coords[2]"}getWidthCoordString(){return this.dataFormat==="NHWC"?"coords[2]":"coords[3]"}getDepthCoordString(){return this.dataFormat==="NHWC"?"coords[3]":"coords[1]"}getOutputDepthSize(){return this.dataFormat==="NHWC"?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat==="NHWC"?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}};function $D(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockSize:s,dataFormat:i}=n,u=o.shape[0],l=i==="NHWC"?o.shape[1]:o.shape[2],a=i==="NHWC"?o.shape[2]:o.shape[3],c=i==="NHWC"?o.shape[3]:o.shape[1],p=l*s,m=a*s,d=c/(s*s),f=i==="NHWC"?[u,p,m,d]:[u,d,p,m],h=new Uc(f,s,i);return t.runWebGLProgram(h,[o],o.dtype)}var Iv={kernelName:ta,backendName:"webgl",kernelFunc:$D};var Rs=class{constructor(e,t=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=fe(this.outputShape.length);let i=e.filterHeight,u=e.filterWidth,l=e.outChannels/e.inChannels,a="",c="";n&&(o?a=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${n}
        }`:s?a=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${n}
        }`:a=`
          float activation(float x) {
            ${n}
          }
        `,c="result = activation(result);");let p=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${a}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${l};
        int q = d2 - d1 * ${l};

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < ${i}; wR++) {
          int xR = xRCorner + wR * dilations[0];

          if (xR < 0 || xR >= inDims[0]) {
            continue;
          }

          for (int wC = 0; wC < ${u}; wC++) {
            int xC = xCCorner + wC * dilations[1];

            if (xC < 0 || xC >= inDims[1]) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        ${p}
        ${c}
        setOutput(result);
      }
    `}};var As=class{constructor(e,t=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=fe(this.outputShape.length);let i=e.outChannels/e.inChannels,u=e.padInfo.left,l=e.strideWidth,a=e.dilationWidth,c=e.filterHeight,p=e.filterWidth,m=p,d=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let x=0;x<p;x++)d+=`
          vec4 xTexelC${x*2};
          int xTexelC${x*2}Ready;
          vec4 xTexelC${x*2+1};
          int xTexelC${x*2+1}Ready;
          vec4 xC${x};`;d+=`
    for (int r = 0; r < ${c}; r++) {
      `;for(let x=0;x<p;x++)d+=`
          xTexelC${x*2} = vec4(0.0);
          xTexelC${x*2}Ready = 0;
          xTexelC${x*2+1} = vec4(0.0);
          xTexelC${x*2+1}Ready = 0;
          xC${x} = vec4(0.0);`;d+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let x=0;x<(m+1)/2;x++){let y=x*2;if(d+=`
          xC = xCCorner + ${y*a};
          `,l===1){if(y<p&&(u%2===1?(d+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y}Ready == 0) {
                  xTexelC${y} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${y}.zw = vec2(0.0);
                  }
                  xTexelC${y}Ready = 1;
                }
              `,a===1&&y>0?d+=`
                xC${y} = vec4(xTexelC${y-2}.zw, xTexelC${y}.xy);
                `:d+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${y} = vec4(previous.zw, xTexelC${y}.xy);
                  } else {
                    xC${y} = vec4(0.0, 0.0, xTexelC${y}.xy);
                  }
                  `):d+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${y}Ready == 0) {
                  xTexelC${y} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${y}.zw = vec2(0.0);
                  }
                  xTexelC${y}Ready = 1;
                }

                xC${y} = xTexelC${y};
                `,y+1<p)){let w=u%2===0?b.nearestLargerEven(a):a;a%2===0&&u%2===1||a%2!==0&&u%2!==1?(d+=`
                  xCOffset = xC + imod(pads[1], 2) + ${w};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y+1}Ready == 0) {
                    xTexelC${y+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${y+1}.zw = vec2(0.0);
                    }
                    xTexelC${y+1}Ready = 1;
                  }
                  `,a>1?d+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${y+1} = vec4(previous.zw, xTexelC${y+1}.xy);
                    } else {
                     xC${y+1} = vec4(0.0, 0.0, xTexelC${y+1}.xy);
                    }
                    `:d+=`
                    xC${y+1} = vec4(xTexelC${y}.zw, xTexelC${y+1}.xy);
                    `):w===1?d+=`
                    xC${y+1} = xTexelC${y};
                    `:d+=`
                    xCOffset = xC + ${w};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y+1}Ready == 0) {
                      xTexelC${y+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${y+1}.zw = vec2(0.0);
                      }
                      xTexelC${y+1}Ready = 1;
                    }

                    xC${y+1} = xTexelC${y+1};
                    `}}else y<p&&(u%2===1?(d+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y}Ready == 0) {
                  xTexelC${y} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${y}.zw = vec2(0.0);
                  }
                  xTexelC${y}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${y+1}Ready == 0) {
                  xTexelC${y+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${y+1}.zw = vec2(0.0);
                  }
                  xTexelC${y+1}Ready = 1;
                }

                xC${y} = vec4(xTexelC${y}.zw, xTexelC${y+1}.zw);
              `,y+1<p&&(d+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${y+1} = vec4(xTexelC${y+1}.xy, final.xy);
                `)):(d+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${y}Ready == 0) {
                  xTexelC${y} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${y}.zw = vec2(0.0);
                  }
                  xTexelC${y}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y+1}Ready == 0) {
                  xTexelC${y+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${y+1}.zw = vec2(0.);
                  }
                  xTexelC${y+1}Ready = 1;
                }

                xC${y} = vec4(
                  xTexelC${y}.xy, xTexelC${y+1}.xy);
              `,y+1<p&&(d+=`
                  xC${y+1} = vec4(xTexelC${y}.zw, xTexelC${y+1}.zw);
                `)));y<p&&(d+=`
            wTexel = getW(r, ${y}, d1, q);
            dotProd += xC${y} * vec4(wTexel.xz, wTexel.xz);
          `,y+1<p&&(d+=`
              wTexel = getW(r, ${y+1}, d1, q);
              dotProd += xC${y+1} * vec4(wTexel.xz, wTexel.xz);
            `))}d+=`
    }
  `,d+=`
      }
    `;let f="",h="";n&&(o?f=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${n}
        }`:s?f=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${n}
        }`:f=`vec4 activation(vec4 x) {
          ${n}
        }`,h="result = activation(result);");let g=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${f}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${i};
        int q = d2 - d1 * ${i};
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
        vec4 dotProd = vec4(0.000000000000001);

        ${d}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${g}
        ${h}
        setOutput(result);
      }
    `}};function FD(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:i,pad:u,dilations:l,dimRoundingMode:a}=n,c=l;c==null&&(c=[1,1]),b.assert(C.eitherStridesOrDilationsAreOne(i,c),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${i} and dilations '${c}'`);let p=C.computeConv2DInfo(o.shape,s.shape,i,c,u,a,!0),m;_().getBool("WEBGL_PACK_DEPTHWISECONV")&&p.strideWidth<=2&&p.outChannels/p.inChannels===1?m=new As(p):m=new Rs(p);let d=[[p.padInfo.top,p.padInfo.left],[p.strideHeight,p.strideWidth],[p.dilationHeight,p.dilationWidth],[p.inHeight,p.inWidth]];return t.runWebGLProgram(m,[o,s],"float32",d)}var vv={kernelName:wn,backendName:"webgl",kernelFunc:FD};var Wc=class{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;let t=e.strideHeight,n=e.strideWidth,o=e.padInfo.top,s=e.padInfo.left,i=e.outChannels/e.inChannels;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * ${i} + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yR = 0; yR < ${e.outHeight}; yR++) {
            int xR = wR + yR * ${t} - ${o};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${e.outWidth}; yC++) {
              int xC = wC + yC * ${n} - ${s};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Vc=class{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;let t=e.filterHeight,n=e.filterWidth,o=e.strideHeight,s=e.strideWidth,i=t-1-e.padInfo.top,u=n-1-e.padInfo.left,l=e.outChannels/e.inChannels;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${u});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / ${o}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${n}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${n} - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < ${l}; dm++) {
              int d2 = d1 * ${l} + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function DD(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,dy:s}=e,{strides:i,dilations:u,pad:l,dimRoundingMode:a,filterShape:c}=n,p=C.computeConv2DInfo(o.shape,c,i,u,l,a,!0),m=new Wc(p);return t.runWebGLProgram(m,[o,s],"float32")}var Sv={kernelName:Cu,backendName:"webgl",kernelFunc:DD};function MD(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,filter:s}=e,{strides:i,dilations:u,pad:l,dimRoundingMode:a,inputShape:c}=n,p=C.computeConv2DInfo(c,s.shape,i,u,l,a,!0),m=new Vc(p);return t.runWebGLProgram(m,[o,s],"float32")}var _v={kernelName:wu,backendName:"webgl",kernelFunc:MD};var Gc=class{constructor(e){this.variableNames=["X"],this.outputShape=[e,e],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}};function PD(r){let{inputs:e,backend:t}=r,{x:n}=e,o=[...n.shape,...n.shape],s=b.sizeFromShape(n.shape),i=O({inputs:{x:n},backend:t,attrs:{shape:[s]}}),u=new Gc(s),l=t.runWebGLProgram(u,[i],i.dtype),a=O({inputs:{x:l},backend:t,attrs:{shape:o}});return t.disposeIntermediateTensorInfo(i),t.disposeIntermediateTensorInfo(l),a}var kv={kernelName:Iu,backendName:"webgl",kernelFunc:PD};var zc=class{constructor(e){this.variableNames=["x","W"],this.outputShape=e.outShape;let{inHeight:t,inWidth:n,padInfo:o,strideHeight:s,strideWidth:i,filterHeight:u,filterWidth:l,dilationHeight:a,dilationWidth:c}=e,{top:p,left:m}=o;this.userCode=`
      const ivec2 strides = ivec2(${s}, ${i});
      const ivec2 pads = ivec2(${p}, ${m});
      const float neg_infinity = -3.4e38;

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.w;
        ivec2 outTopLeftCorner =
            coords.yz * strides - pads;
        int hBeg = outTopLeftCorner.x;
        int wBeg = outTopLeftCorner.y;

        float curVal = neg_infinity;
        for (int h = 0; h < ${u}; h++) {
          int hIn = hBeg + h * ${a};

          if (hIn >= 0 && hIn < ${t}) {
            for (int w = 0; w < ${l}; w++) {
              int wIn = wBeg + w * ${c};

              if (wIn >= 0 && wIn < ${n}) {
                float xVal = getX(batch, hIn, wIn, d1);
                float wVal = getW(h, w, d1);

                float val = xVal + wVal;
                if (val > curVal) {
                  curVal = val;
                }
              }
            }
          }
        }

        float result = curVal;
        setOutput(result);
      }
    `}};function OD(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:i,pad:u,dilations:l}=n,a=C.computeDilation2DInfo(o.shape,s.shape,i,u,"NHWC",l),c,p=new zc(a);c=t.runWebGLProgram(p,[o,s],"float32");let m=O({inputs:{x:c},backend:t,attrs:{shape:a.outShape}});return t.disposeIntermediateTensorInfo(c),m}var Tv={kernelName:ra,backendName:"webgl",kernelFunc:OD};function BD(r){let{inputs:e,backend:t,attrs:n}=r,{equation:o}=n,s=e,{allDims:i,summedDims:u,idDims:l}=C.decodeEinsumEquation(o,s.length);C.checkEinsumDimSizes(i.length,l,s);let{path:a,steps:c}=C.getEinsumComputePath(u,l),p=c.length,m=null,d=i.length,f=[];for(let h=0;h<p;++h){for(let g of c[h]){let{permutationIndices:x,expandDims:y}=C.getEinsumPermutation(d,l[g]),w;C.isIdentityPermutation(x)?w=s[g]:(w=Ie({inputs:{x:s[g]},backend:t,attrs:{perm:x}}),f.push(w));let I=w.shape.slice();for(let S=0;S<y.length;++S)I.splice(y[S],0,1);b.arraysEqual(w.shape,I)||(w=O({inputs:{x:w},backend:t,attrs:{shape:I}}),f.push(w)),m===null?m=w:(m=oi({inputs:{a:w,b:m},backend:t}),f.push(m))}h<p-1&&(a[h]>=0&&(m=no({inputs:{x:m},backend:t,attrs:{axis:a[h]-(i.length-d),keepDims:!1}}),f.push(m)),d--)}for(let h of f)h!==m&&t.disposeIntermediateTensorInfo(h);return m}var Ev={kernelName:vu,backendName:"webgl",kernelFunc:BD};var LD="return (x >= 0.0) ? x : (exp(x) - 1.0);",UD=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,WD=K({opSnippet:LD,packedOpSnippet:UD}),Nv={kernelName:"Elu",backendName:"webgl",kernelFunc:WD};var VD="return (b >= 0.0) ? a : a * (b + 1.0);",GD=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,zD=r=>{let{inputs:e,backend:t}=r,{dy:n,y:o}=e,s=_().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new _t(GD,n.shape,o.shape):new ht(VD,n.shape,o.shape);return t.runWebGLProgram(s,[n,o],n.dtype)},Rv={kernelName:na,backendName:"webgl",kernelFunc:zD};var HD=`
  return vec4(equal(a, b));
`,KD="return float(a == b);",qD=me({opSnippet:KD,packedOpSnippet:HD,dtype:"bool",cpuKernelImpl:cw}),Av={kernelName:Ro,backendName:"webgl",kernelFunc:qD};var jD=`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${C.ERF_P};
  float a1 = ${C.ERF_A1};
  float a2 = ${C.ERF_A2};
  float a3 = ${C.ERF_A3};
  float a4 = ${C.ERF_A4};
  float a5 = ${C.ERF_A5};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`,XD=K({opSnippet:jD}),$v={kernelName:"Erf",backendName:"webgl",kernelFunc:XD};var YD=Gt+`
  return exp(x);
`,QD=`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,Tg=K({opSnippet:YD,packedOpSnippet:QD,cpuKernelImpl:pw,dtype:"float32"}),Fv={kernelName:"Exp",backendName:"webgl",kernelFunc:Tg};function Hc(r){let{inputs:e,attrs:t,backend:n}=r,{dim:o}=t,{input:s}=e,i=s.shape.length,u=s.shape.slice(),l=o;return o<0&&(b.assert(-(i+1)<=o,()=>`Axis must be in the interval [${-(i+1)}, ${i}]`),l=i+o+1),u.splice(l,0,1),O({inputs:{x:s},backend:n,attrs:{shape:u}})}var Dv={kernelName:Ao,backendName:"webgl",kernelFunc:Hc};var Mv="return exp(x) - 1.0;",ZD=K({opSnippet:Mv,packedOpSnippet:Mv,cpuKernelImpl:mw}),Pv={kernelName:$o,backendName:"webgl",kernelFunc:ZD};var ii=class{constructor(e,t,n){this.variableNames=["real","imag"];let o=t[1];this.outputShape=t;let s=n?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,i=n?`${o}.0`:"1.0",u;if(e==="real")u="return real * expR - imag * expI;";else if(e==="imag")u="return real * expI + imag * expR;";else throw new Error(`FFT component must be either "real" or "imag", got ${e}.`);this.userCode=`
      const float exponentMultiplier = ${s};

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        ${u}
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(${o});
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < ${o}; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / ${i};
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}};function Kc(r,e,t){let n=t.texData.get(r.dataId),o=b.sizeFromShape(r.shape),s=r.shape[r.shape.length-1],i=o/s,u=O({inputs:{x:r},backend:t,attrs:{shape:[i,s]}}),l=u.shape,a=new ii("real",l,e),c=new ii("imag",l,e),p=[{dataId:n.complexTensorInfos.real.dataId,dtype:n.complexTensorInfos.real.dtype,shape:l},{dataId:n.complexTensorInfos.imag.dataId,dtype:n.complexTensorInfos.imag.dtype,shape:l}],m=t.runWebGLProgram(a,p,"float32"),d=t.runWebGLProgram(c,p,"float32"),f=gt({inputs:{real:m,imag:d},backend:t});t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(d);let h=O({inputs:{x:f},backend:t,attrs:{shape:r.shape}});return t.disposeIntermediateTensorInfo(u),t.disposeIntermediateTensorInfo(f),h}function eM(r){let{inputs:e,backend:t}=r,{input:n}=e;return Kc(n,!1,t)}var Ov={kernelName:"FFT",backendName:"webgl",kernelFunc:eM};var qc=class{constructor(e,t){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=e,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}};function Rr(r){let{backend:e,attrs:t}=r,{shape:n,value:o}=t,{dtype:s}=t;if(s=s||b.inferDtype(o),s==="string"){let i=b.getArrayFromDType(s,b.sizeFromShape(n));return i.fill(o),e.makeTensorInfo(n,s,i)}else{let i=new qc(n,o),u=[[o]];return e.runWebGLProgram(i,[],s,u)}}var Bv={kernelName:Fo,backendName:"webgl",kernelFunc:Rr};var jc=class{constructor(e){this.variableNames=["Image"],this.outputShape=[];let t=e[2];this.outputShape=e,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];

          int coordX = ${t} - x - 1;
          float outputValue;
          if(coordX >= 0 && coordX < ${t}) {
            outputValue = getImage(coords[0], coords[1], coordX, coords[3]);
          } else {
            outputValue = getImage(coords[0], coords[1], coords[2], coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var Lv={kernelName:In,backendName:"webgl",kernelFunc:({inputs:r,backend:e})=>{let{image:t}=r,n=e,o=new jc(t.shape);return n.runWebGLProgram(o,[t],t.dtype)}};var Uv="return floor(x);",tM=K({opSnippet:Uv,packedOpSnippet:Uv,cpuKernelImpl:dw}),Wv={kernelName:Do,backendName:"webgl",kernelFunc:tM};var rM=`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,nM=`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,oM=me({opSnippet:rM,packedOpSnippet:nM,dtype:"int32"}),Vv={kernelName:Br,backendName:"webgl",kernelFunc:oM};var Xc=class{constructor(e){this.variableNames=["A"];let t=ke(),[n,o]=e;this.outputShape=e,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${o}.0, ${n}.0);

        vec4 values = ${t.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}};var Yc=class{constructor(e){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;let t=ke(),[n,o]=e;this.outputShape=e,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${o}.0, ${n}.0);
            vec4 values = ${t.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${t.output} = result;
      }
    `}};var Gv={kernelName:Nx,backendName:"webgl",kernelFunc:sM},$s,Eg=_().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");function sM(r){let{inputs:e,backend:t,attrs:n}=r,{pixels:o}=e,{numChannels:s}=n,i=typeof HTMLVideoElement<"u"&&o instanceof HTMLVideoElement,u=typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement,[l,a]=i?[o.videoWidth,o.videoHeight]:[o.width,o.height],c=[a,l],p=[a,l,s];if(u||i){let h=_().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");($s==null||h!==Eg)&&(Eg=h,$s=document.createElement("canvas").getContext("2d",{willReadFrequently:Eg})),$s.canvas.width=l,$s.canvas.height=a,$s.drawImage(o,0,0,l,a),o=$s.canvas}let m=t.makeTensorInfo(c,"int32");t.texData.get(m.dataId).usage=Ye.PIXELS,t.gpgpu.uploadPixelDataToTexture(t.getTexture(m.dataId),o);let d=_().getBool("WEBGL_PACK")?new Yc(p):new Xc(p),f=t.runWebGLProgram(d,[m],"int32");return t.disposeData(m.dataId),f}function aM(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s,bias:i,preluActivationWeights:u}=e,{strides:l,pad:a,dataFormat:c,dilations:p,dimRoundingMode:m,activation:d,leakyreluAlpha:f}=n,h=C.convertConv2DDataFormat(c),g=C.computeConv2DInfo(o.shape,s.shape,l,p,a,m,!1,h),x,y=[],w=i!=null,I=u!=null,S=d==="leakyrelu",k=()=>{let A=[o,s],D=(P,L)=>{if(L==="NCHW"&&P.shape.length===1&&P.shape[0]!==1){let V=O({inputs:{x:P},backend:t,attrs:{shape:[P.shape[0],1,1]}});return y.push(V),V}return P};if(w&&A.push(D(i,c)),I&&A.push(D(u,c)),S){let P=t.makeTensorInfo([],"float32",b.createScalarValue(f,"float32"));A.push(P),y.push(P)}return A};if(g.filterHeight===1&&g.filterWidth===1&&g.dilationHeight===1&&g.dilationWidth===1&&g.strideHeight===1&&g.strideWidth===1&&(g.padInfo.type==="SAME"||g.padInfo.type==="VALID"))x=Ac({x:o,filter:s,convInfo:g,backend:t,bias:i,activation:d,preluActivationWeights:u,leakyreluAlpha:f});else if(g.strideWidth<=2&&h==="channelsLast"&&_().getBool("WEBGL_EXP_CONV")){let A=d?Er(d,!0):null,D=new Ns(g,w,A,I,S),P=[[g.padInfo.top,g.padInfo.left],[g.strideHeight,g.strideWidth],[g.dilationHeight,g.dilationWidth],[g.inHeight,g.inWidth]],L=k();x=t.runWebGLProgram(D,L,"float32",P)}else if(_().getBool("WEBGL_CONV_IM2COL"))x=$c({x:o,filter:s,convInfo:g,backend:t,bias:i,activation:d,preluActivationWeights:u,leakyreluAlpha:f});else{let A=d?Er(d,!1):null,D=new Es(g,w,A,I,S),P=k();x=t.runWebGLProgram(D,P,"float32")}let R=O({inputs:{x},backend:t,attrs:{shape:g.outShape}});return y.push(x),y.forEach(A=>t.disposeIntermediateTensorInfo(A)),R}var zv={kernelName:Kr,backendName:"webgl",kernelFunc:aM};function iM(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s,bias:i,preluActivationWeights:u}=e,{strides:l,pad:a,dilations:c,dimRoundingMode:p,activation:m,leakyreluAlpha:d}=n,f=[],h=c;h==null&&(h=[1,1]),b.assert(C.eitherStridesOrDilationsAreOne(l,h),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${l} and dilations '${h}'`);let g=C.computeConv2DInfo(o.shape,s.shape,l,h,a,p,!0),x=_().getBool("WEBGL_PACK_DEPTHWISECONV")&&g.strideWidth<=2&&g.outChannels/g.inChannels===1,y=m?Er(m,x):null,w=[o,s],I=i!=null,S=u!=null,k=m==="leakyrelu";if(I&&w.push(i),S&&w.push(u),k){let P=t.makeTensorInfo([],"float32",b.createScalarValue(d,"float32"));w.push(P),f.push(P)}let R;x?R=new As(g,I,y,S,k):R=new Rs(g,I,y,S,k);let A=[[g.padInfo.top,g.padInfo.left],[g.strideHeight,g.strideWidth],[g.dilationHeight,g.dilationWidth],[g.inHeight,g.inWidth]],D=t.runWebGLProgram(R,w,"float32",A);return f.forEach(P=>t.disposeIntermediateTensorInfo(P)),D}var Hv={kernelName:qr,backendName:"webgl",kernelFunc:iM};var Qc=class{constructor(e,t,n,o){this.sliceDim=e,this.strides=t,this.paramsShape=o,this.variableNames=["x","indices"],this.outputShape=n;let s=ee(n.length),i=`
    int index;`;for(let u=0;u<this.sliceDim;u++)i+=`
          index = round(getIndices(coords[0], ${u}));
          out_of_bounds = out_of_bounds || index < 0;
          out_of_bounds = out_of_bounds || index >= ${this.paramsShape[u]};
          flattenIndex += index * ${this.strides[u]};`;this.userCode=`
         void main() {
          ${s} coords = getOutputCoords();
          int flattenIndex = 0;
          bool out_of_bounds = false;

          ${i}

          setOutput(out_of_bounds ? 0.0 : getX(flattenIndex, coords[1]));
        }
      `}};function uM(r){let{inputs:e,backend:t}=r,{params:n,indices:o}=e,s=o.shape,i=s[s.length-1],u=b.sizeFromShape(n.shape),[l,a,c,p]=C.prepareAndValidate(n,o),m=O({inputs:{x:o},backend:t,attrs:{shape:[a,i]}}),d=O({inputs:{x:n},backend:t,attrs:{shape:[b.sizeFromShape(n.shape)/c,c]}});if(t.shouldExecuteOnCPU([n,o])||n.dtype==="string"){let x=t.readSync(o.dataId),y=t.bufferSync(n),w=fw(x,y,n.dtype,a,i,c,p,n.shape,u);return t.makeTensorInfo(l,n.dtype,w.values)}let f=new Qc(i,p,[a,c],n.shape),h=t.runWebGLProgram(f,[d,m],d.dtype),g=O({inputs:{x:h},backend:t,attrs:{shape:l}});return t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(d),t.disposeIntermediateTensorInfo(h),g}var Kv={kernelName:sa,backendName:"webgl",kernelFunc:uM};var Zc=class{constructor(e,t){this.variableNames=["A","indices"],this.outputShape=t,this.rank=t.length;let n=ee(this.rank),o=lM(e,2);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${e[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${o}));
      }
    `}};function lM(r,e){let t=["resRC.x","resRC.y","resRC.z","resRC.w"],n=[];for(let o=0;o<r.length;o++)o===2?n.push("index"):n.push(`${t[o]}`);return n.join()}function Ng(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,indices:s}=e,{axis:i,batchDims:u}=n,l=b.parseAxisParam(i,o.shape)[0];if(_().get("DEBUG")){let y=t.readSync(s.dataId),w=o.shape[l];for(let I=0;I<y.length;++I){let S=y[I];b.assert(S<=w-1&&S>=0,()=>`GatherV2: the index value ${S} is not in [0, ${w-1}]`)}}let a=C.segment_util.collectGatherOpShapeInfo(o,s,l,u),c=b.sizeFromShape(s.shape),p=[],m=O({inputs:{x:o},backend:t,attrs:{shape:[a.batchSize,a.outerSize,a.dimSize,a.sliceSize]}}),d=O({inputs:{x:s},backend:t,attrs:{shape:[a.batchSize,c/a.batchSize]}});p.push(m),p.push(d);let f=[a.batchSize,a.outerSize,c/a.batchSize,a.sliceSize];if(t.shouldExecuteOnCPU([o,s])||o.dtype==="string"){let y=t.bufferSync(d),w=t.bufferSync(m),I=hw(w,y,f);return p.forEach(S=>t.disposeIntermediateTensorInfo(S)),t.makeTensorInfo(a.outputShape,I.dtype,I.values)}let h=new Zc(m.shape,f),g=t.runWebGLProgram(h,[m,d],m.dtype);p.push(g);let x=O({inputs:{x:g},backend:t,attrs:{shape:a.outputShape}});return p.forEach(y=>t.disposeIntermediateTensorInfo(y)),x}var qv={kernelName:Su,backendName:"webgl",kernelFunc:Ng};var cM="return float(a > b);",pM=`
  return vec4(greaterThan(a, b));
`,mM=me({opSnippet:cM,packedOpSnippet:pM,cpuKernelImpl:gw,dtype:"bool"}),jv={kernelName:Lr,backendName:"webgl",kernelFunc:mM};var dM="return float(a >= b);",fM=`
  return vec4(greaterThanEqual(a, b));
`,hM=me({opSnippet:dM,packedOpSnippet:fM,dtype:"bool",cpuKernelImpl:xw}),Xv={kernelName:Mo,backendName:"webgl",kernelFunc:hM};function gM(r){let{inputs:e,backend:t}=r,{input:n}=e;return Kc(n,!0,t)}var Yv={kernelName:Ix,backendName:"webgl",kernelFunc:gM};var xM="return float(!isnan(x) && !isinf(x));",bM=K({opSnippet:xM,dtype:"bool"}),Qv={kernelName:_u,backendName:"webgl",kernelFunc:bM};var yM="return float(isinf(x));",CM=K({opSnippet:yM,dtype:"bool"}),Zv={kernelName:ku,backendName:"webgl",kernelFunc:CM};var wM="return float(isnan(x));",IM=K({opSnippet:wM,dtype:"bool"}),Jv={kernelName:Tu,backendName:"webgl",kernelFunc:IM};var vM="return float(a < b);",SM=`
  return vec4(lessThan(a, b));
`,_M=me({opSnippet:vM,packedOpSnippet:SM,cpuKernelImpl:bw,dtype:"bool"}),eS={kernelName:Po,backendName:"webgl",kernelFunc:_M};var kM="return float(a <= b);",TM=`
  return vec4(lessThanEqual(a, b));
`,EM=me({opSnippet:kM,packedOpSnippet:TM,cpuKernelImpl:yw,dtype:"bool"}),tS={kernelName:Ur,backendName:"webgl",kernelFunc:EM};function NM(r){let{backend:e,attrs:t}=r,{start:n,stop:o,num:s}=t,i=Cw(n,o,s);return e.makeTensorInfo([i.length],"float32",i)}var rS={kernelName:aa,backendName:"webgl",kernelFunc:NM};var RM=Gt+`
  return x < 0.0 ? 0./0. : log(x);
`,AM=`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,$M=K({opSnippet:RM,packedOpSnippet:AM,cpuKernelImpl:ww}),nS={kernelName:"Log",backendName:"webgl",kernelFunc:$M};var FM=Gt+`
  return log(1.0 + x);
`,DM=K({opSnippet:FM}),oS={kernelName:Eu,backendName:"webgl",kernelFunc:DM};var MM="return float(a >= 1.0 && b >= 1.0);",PM=`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,OM=me({opSnippet:MM,packedOpSnippet:PM,dtype:"bool"}),sS={kernelName:Nu,backendName:"webgl",kernelFunc:OM};var BM="return float(!(x >= 1.0));",LM=K({opSnippet:BM}),aS={kernelName:Ru,backendName:"webgl",kernelFunc:LM};var UM="return float(a >= 1.0 || b >= 1.0);",WM=`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,VM=me({opSnippet:UM,packedOpSnippet:WM,dtype:"bool"}),iS={kernelName:Au,backendName:"webgl",kernelFunc:VM};var Jc=class{constructor(e,t,n,o,s){this.variableNames=["x"],this.outputShape=[];let i=t,u=e[3]-1;this.outputShape=e;let l,a=`float(${n}) + float(${o}) * sum`;s===.5?l=`inversesqrt(${a})`:s===1?l=`1.0/(${a})`:l=`exp(log(${a}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -${i}; j <= ${i}; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  ${u}) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * ${l};
        setOutput(val);
      }
    `}};var ep=class{constructor(e,t,n,o,s){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let i=t,u=e[3]-1;this.outputShape=e;let l,a=`float(${n}) + float(${o}) * sum`;s===.5?l=`inversesqrt(${a})`:s===1?l=`1.0/(${a})`:l=`exp(log(${a}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < ${this.outputShape[3]};
        bool hasNextRow = c < ${this.outputShape[2]};

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - ${i};
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - ${i}; j <= ${i}; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(${u}));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * ${l};
        setOutput(result);
      }
    `}};var GM=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{depthRadius:s,bias:i,alpha:u,beta:l}=n,a=_().getBool("WEBGL_PACK_NORMALIZATION")?new ep(o.shape,s,i,u,l):new Jc(o.shape,s,i,u,l);return t.runWebGLProgram(a,[o],o.dtype)},uS={kernelName:"LRN",backendName:"webgl",kernelFunc:GM};var rp=class{constructor(e,t,n,o,s){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=e,this.depth=e[3],this.depthRadius=t,this.bias=n,this.alpha=o,this.beta=s,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < ${this.depth}; ++d) {
          int depthBegin = int(max(0.0, float(d - ${t})));
          int depthEnd = int(min(float(${this.depth}),
              float(d + ${t} + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = ${this.depth};

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(${o}) * norm + float(${n});

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(${o})
                * float(${s})
                * getInputImage(b, r, c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * ${s});
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}};var zM=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o,y:s,dy:i}=e,{depthRadius:u,bias:l,alpha:a,beta:c}=n,p=new rp(o.shape,u,l,a,c);return t.runWebGLProgram(p,[o,s,i],o.dtype)},lS={kernelName:ia,backendName:"webgl",kernelFunc:zM};function cS(r,e,t,n){let o=b.sizeFromShape(e),i=b.sizeFromShape(r.shape)/o,u=O({inputs:{x:r},attrs:{shape:[i,o]},backend:n}),l=Tt(u,r.dtype,"max",n),a=O({inputs:{x:l},attrs:{shape:t},backend:n});return n.disposeIntermediateTensorInfo(u),n.disposeIntermediateTensorInfo(l),a}function Rg(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{reductionIndices:s,keepDims:i}=n,u=o.shape.length,l=b.parseAxisParam(s,o.shape),a=l,c=C.getAxesPermutation(a,u),p=c!=null,m=t.shouldExecuteOnCPU([o]),d=o;if(p){if(m){let w=t.texData.get(d.dataId).values,I=new Array(u);for(let R=0;R<I.length;R++)I[R]=o.shape[c[R]];let S=ro(w,o.shape,o.dtype,c,I);d=t.makeTensorInfo(I,o.dtype);let k=t.texData.get(d.dataId);k.values=S}else d=rn(o,c,t);a=C.getInnerMostAxes(a.length,u)}C.assertAxesAreInnerMostDims("max",a,u);let[f,h]=C.computeOutAndReduceShapes(d.shape,a),g=f;i&&(g=C.expandShapeToKeepDim(f,l));let x;if(m){let w=t.texData.get(d.dataId).values,I=Iw(w,b.sizeFromShape(h),g,o.dtype);x=t.makeTensorInfo(g,o.dtype);let S=t.texData.get(x.dataId);S.values=I}else x=cS(d,h,g,t);return p&&t.disposeIntermediateTensorInfo(d),x}var pS={kernelName:"Max",backendName:"webgl",kernelFunc:Rg};var HM=_s+`
  return max(a, b);
`,KM=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+kt+`
  return result;
`,qM=me({opSnippet:HM,packedOpSnippet:KM,cpuKernelImpl:vw}),mS={kernelName:Wr,backendName:"webgl",kernelFunc:qM};function jM(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e;cr(o,"maxPool");let{filterSize:s,strides:i,pad:u,dimRoundingMode:l}=n,a=1;b.assert(C.eitherStridesOrDilationsAreOne(i,a),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${a}'`);let c=C.computePool2DInfo(o.shape,s,i,a,u,l);if(c.filterWidth===1&&c.filterHeight===1&&b.arraysEqual(c.inShape,c.outShape))return $e({inputs:{x:o},backend:t});let p=new er(c,"max",!1);return t.runWebGLProgram(p,[o],o.dtype)}var dS={kernelName:ua,backendName:"webgl",kernelFunc:jM};function XM(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:i,pad:u,dataFormat:l,dimRoundingMode:a}=n,c=[1,1,1],p=C.computePool3DInfo(o.shape,s,i,c,u,a,l),m=new nn(p,"max",!1);return t.runWebGLProgram(m,[o],o.dtype)}var fS={kernelName:Fu,backendName:"webgl",kernelFunc:XM};var op=class{constructor(e){this.variableNames=["dy","maxPos"],this.outputShape=e.inShape;let t=e.strideHeight,n=e.strideWidth,o=e.dilationHeight,s=e.effectiveFilterHeight,i=e.effectiveFilterWidth,u=s-1-e.padInfo.top,l=i-1-e.padInfo.left,a=s*i-1;this.userCode=`
      const ivec2 pads = ivec2(${u}, ${l});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${s};
          wR += ${o}) {
          float dyR = float(dyRCorner + wR) / ${t}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${i}; wC++) {
            float dyC = float(dyCCorner + wC) / ${n}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = ${a} - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * ${i} + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}},sp=class{constructor(e){this.variableNames=["dy","maxPos"],this.outputShape=e.inShape;let t=e.strideDepth,n=e.strideHeight,o=e.strideWidth,s=e.dilationDepth,i=e.dilationHeight,u=e.dilationWidth,l=e.effectiveFilterDepth,a=e.effectiveFilterHeight,c=e.effectiveFilterWidth,p=l-1-e.padInfo.front,m=a-1-e.padInfo.top,d=c-1-e.padInfo.left,f=l*a*c-1;this.userCode=`
      const ivec3 pads = ivec3(${p}, ${m}, ${d});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${l};
           wD += ${s}) {
          float dyD = float(dyDCorner + wD) / ${t}.0;

          if (dyD < 0.0 || dyD >= ${e.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${a};
              wR += ${i}) {
            float dyR = float(dyRCorner + wR) / ${n}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${c};
                wC += ${u}) {
              float dyC = float(dyCCorner + wC) / ${o}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${f} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${a} * ${c} +
                  wR * ${c} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function YM(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,i=s,{filterSize:u,strides:l,pad:a,dimRoundingMode:c}=n,p=[1,1,1],m=C.computePool3DInfo(i.shape,u,l,p,a,c),d=new nn(m,"max",!0),f=t.runWebGLProgram(d,[i],i.dtype),h=new sp(m),g=t.runWebGLProgram(h,[o,f],i.dtype);return t.disposeIntermediateTensorInfo(f),g}var hS={kernelName:Du,backendName:"webgl",kernelFunc:YM};function QM(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s,output:i}=e,u=s;cr([s,i],"maxPoolGrad");let{filterSize:l,strides:a,pad:c,dimRoundingMode:p}=n,m=C.computePool2DInfo(u.shape,l,a,1,c,p),d=!0,f=new er(m,"max",d),h=t.runWebGLProgram(f,[u],u.dtype),g=new op(m),x=t.runWebGLProgram(g,[o,h],u.dtype);return t.disposeIntermediateTensorInfo(h),x}var gS={kernelName:$u,backendName:"webgl",kernelFunc:QM};function xS(r,e,t,n){let o=new er(t,"max",!1),s=n.runWebGLProgram(o,[r],"float32");o=new er(t,"max",!0,!0,e);let i=n.runWebGLProgram(o,[r],"float32");return[s,i]}var bS={kernelName:Mu,backendName:"webgl",kernelFunc:({inputs:r,attrs:e,backend:t})=>{let{x:n}=r,{filterSize:o,strides:s,pad:i,includeBatchInIndex:u}=e,l=t;b.assert(n.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${n.shape.length}.`);let a=[1,1];b.assert(C.eitherStridesOrDilationsAreOne(s,a),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${s} and dilations '${a}'`);let c=C.computePool2DInfo(n.shape,o,s,a,i),[p,m]=xS(n,u,c,l);return[p,m]}};function yS(r,e,t,n){let o=b.sizeFromShape(e),i=b.sizeFromShape(r.shape)/o,u=O({inputs:{x:r},attrs:{shape:[i,o]},backend:n}),l=Tt(u,"float32","mean",n),a=O({inputs:{x:l},attrs:{shape:t},backend:n});return n.disposeIntermediateTensorInfo(u),n.disposeIntermediateTensorInfo(l),a}var CS={kernelName:Sn,backendName:"webgl",kernelFunc:({inputs:r,attrs:e,backend:t})=>{let{x:n}=r,{keepDims:o,axis:s}=e,i=t,u=n.shape.length,l=b.parseAxisParam(s,n.shape),a=l,c=C.getAxesPermutation(a,u),p=c!=null,m=i.shouldExecuteOnCPU([n]),d=[],f=n;if(p){if(m){let I=i.texData.get(f.dataId).values,S=new Array(u);for(let A=0;A<S.length;A++)S[A]=n.shape[c[A]];let k=ro(I,n.shape,n.dtype,c,S);f=i.makeTensorInfo(S,n.dtype);let R=i.texData.get(f.dataId);R.values=k}else f=rn(n,c,i);d.push(f),a=C.getInnerMostAxes(a.length,u)}C.assertAxesAreInnerMostDims("sum",a,u);let[h,g]=C.computeOutAndReduceShapes(f.shape,a),x=h;o&&(x=C.expandShapeToKeepDim(h,l));let y=yS(f,g,x,i);for(let w of d)i.disposeIntermediateTensorInfo(w);return y}};function ZM(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:i}=n,u=o.shape.length,l=b.parseAxisParam(s,o.shape),a=l,c=C.getAxesPermutation(a,u),p=o;c!=null&&(p=Ie({inputs:{x:o},backend:t,attrs:{perm:c}}),a=C.getInnerMostAxes(a.length,o.shape.length)),C.assertAxesAreInnerMostDims("min",a,u);let[m,d]=C.computeOutAndReduceShapes(p.shape,a),f=b.sizeFromShape(d),h=O({inputs:{x:p},backend:t,attrs:{shape:[-1,f]}}),g=Tt(h,h.dtype,"min",t),x;if(i){let y=C.expandShapeToKeepDim(m,l);x=O({inputs:{x:g},backend:t,attrs:{shape:y}})}else x=O({inputs:{x:g},backend:t,attrs:{shape:m}});return t.disposeIntermediateTensorInfo(h),t.disposeIntermediateTensorInfo(g),c!=null&&t.disposeIntermediateTensorInfo(p),x}var wS={kernelName:"Min",backendName:"webgl",kernelFunc:ZM};var JM=_s+`
  return min(a, b);
`,eP=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+kt+`
  return result;
`,tP=me({opSnippet:JM,packedOpSnippet:eP,cpuKernelImpl:Sw}),IS={kernelName:Oo,backendName:"webgl",kernelFunc:tP};var ip=class{constructor(e,t,n){this.variableNames=["x"],this.outputShape=t.map((c,p)=>c[0]+e[p]+c[1]);let o=e.length,s=ee(o),i=t.map(c=>c[0]).join(","),u=t.map((c,p)=>c[0]+e[p]).join(","),l=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,o),a=n==="reflect"?0:1;if(o===1){this.userCode=`
        int start = ${i};
        int end = ${u};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${a};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${a};
          }
          setOutput(getX(outC - start));
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${i});
      ${s} end = ${s}(${u});

      void main() {
        ${s} outC = getOutputCoords();
        for (int i = 0; i < ${o}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${a};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${a};
          }
        }
        ${s} coords = outC - start;
        setOutput(getX(${l}));
      }
    `}};var up=class{constructor(e,t,n){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t.map((f,h)=>f[0]+e[h]+f[1]);let o=e.length,s=ee(o),i=t.map(f=>f[0]).join(","),u=t.map((f,h)=>f[0]+e[h]).join(","),l=Ae("rc",o),a=Ae("source",o),c=`${l[o-1]} < ${this.outputShape[o-1]}`,p=o===1?"source":`vec2(${a.slice(-2).join()})`,m=n==="reflect"?0:1,d="";if(o===1){let f=`
        ${s} source = rc;
        if (source < start) {
          source = start * 2 - source - ${m};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${m};
        }
        source -= start;
      `;d=`
        ${s} rc = outputLoc;
        ${f}
        result[0] = getChannel(getX(${a.join()}), ${p});
        ${l[o-1]} += 1;
        if(${c}) {
          ${f}
          result[1] = getChannel(getX(${a.join()}), ${p});
        }
      `}else{let f=`
        ${s} source = rc;
        ${s} lt = ${s}(lessThan(source, start));
        ${s} gte = ${s}(greaterThanEqual(source, end));
        ${s} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${m}) +
                gte * ((end - 1) * 2 - source + ${m});
        source -= start;
      `;d=`
        ${s} rc = outputLoc;
        ${f}
        result[0] = getChannel(getX(${a.join()}), ${p});
        ${l[o-1]} += 1;
        if(${c}) {
          ${f}
          result[1] = getChannel(getX(${a.join()}), ${p});
        }
        rc = outputLoc;
        ${l[o-2]} += 1;
        if(${l[o-2]} < ${this.outputShape[o-2]}) {
          ${f}
          result[2] = getChannel(getX(${a.join()}), ${p});
          ${l[o-1]} += 1;
          if(${c}) {
            ${f}
            result[3] = getChannel(getX(${a.join()}), ${p});
          }
        }
      `}this.userCode=`
      const ${s} start = ${s}(${i});
      const ${s} end = ${s}(${u});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${d}
        setOutput(result);
      }
    `}};var rP=({inputs:r,backend:e,attrs:t})=>{let{x:n}=r,{paddings:o,mode:s}=t,i=_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new up(n.shape,o,s):new ip(n.shape,o,s);return e.runWebGLProgram(i,[n],n.dtype)},vS={kernelName:la,backendName:"webgl",kernelFunc:rP};var nP=`if (b == 0.0) return NAN;
  return mod(a, b);`,oP=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+kt+`
  return result;
`,sP=me({opSnippet:nP,packedOpSnippet:oP}),SS={kernelName:"Mod",backendName:"webgl",kernelFunc:sP};var lp=class{constructor(e,t,n){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[e,n],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${t-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${t-1}));
      }
    `}};var aP=`
if (a == b) {
  return 1.0;
};
return a / b;`,iP=`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,$g=me({opSnippet:aP,packedOpSnippet:iP,checkOutOfBounds:!0}),_S={kernelName:No,backendName:"webgl",kernelFunc:$g};var kS="return a - b;",Fg=me({opSnippet:kS,packedOpSnippet:kS,supportsComplex:!0,cpuKernelImpl:Hw}),TS={kernelName:"Sub",backendName:"webgl",kernelFunc:Fg};function Dg(r){let{inputs:e,backend:t,attrs:n}=r,{logits:o}=e,{dim:s}=n,i=b.parseAxisParam([s],o.shape),u=Rg({inputs:{x:o},backend:t,attrs:{reductionIndices:i,keepDims:!1}}),l=C.expandShapeToKeepDim(u.shape,i),a=O({inputs:{x:u},backend:t,attrs:{shape:l}}),c=Fg({inputs:{a:o,b:a},backend:t}),p=Tg({inputs:{x:c},backend:t}),m=no({inputs:{x:p},backend:t,attrs:{axis:i,keepDims:!1}}),d=O({inputs:{x:m},backend:t,attrs:{shape:l}}),f=$g({inputs:{a:p,b:d},backend:t});return t.disposeIntermediateTensorInfo(u),t.disposeIntermediateTensorInfo(a),t.disposeIntermediateTensorInfo(c),t.disposeIntermediateTensorInfo(p),t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(d),f}var ES={kernelName:$n,backendName:"webgl",kernelFunc:Dg};function uP(r){let{inputs:e,backend:t,attrs:n}=r,{logits:o}=e,{numSamples:s,seed:i,normalized:u}=n,l=u?o:Dg({inputs:{logits:o},backend:t,attrs:{dim:o.shape.length-1}}),a=l.shape[0],c=l.shape[1],p=new lp(a,c,s),m=[[i]],d=t.runWebGLProgram(p,[l],"int32",m);return u||t.disposeIntermediateTensorInfo(l),d}var NS={kernelName:ca,backendName:"webgl",kernelFunc:uP};var lP=Ue+`
  return -x;
`,cP=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`;function pP(r){let{inputs:e,backend:t}=r,{x:n}=e;if(t.shouldExecuteOnCPU([n])){let s=t.texData.get(n.dataId),[i,u]=kw(s.values,n.shape,n.dtype);return t.makeTensorInfo(u,n.dtype,i)}let o;return _().getBool("WEBGL_PACK_UNARY_OPERATIONS")?o=new ft(n.shape,cP):o=new Xe(n.shape,lP),t.runWebGLProgram(o,[n],n.dtype)}var RS={kernelName:"Neg",backendName:"webgl",kernelFunc:pP};var mP=ur.nonMaxSuppressionV3Impl;function dP(r){C.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:e,backend:t,attrs:n}=r,{boxes:o,scores:s}=e,{maxOutputSize:i,iouThreshold:u,scoreThreshold:l}=n,a=t.readSync(o.dataId),c=t.readSync(s.dataId),{selectedIndices:p}=mP(a,c,i,u,l);return t.makeTensorInfo([p.length],"int32",new Int32Array(p))}var AS={kernelName:_n,backendName:"webgl",kernelFunc:dP};var fP=ur.nonMaxSuppressionV4Impl;function hP(r){C.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:e,backend:t,attrs:n}=r,{boxes:o,scores:s}=e,{maxOutputSize:i,iouThreshold:u,scoreThreshold:l,padToMaxOutputSize:a}=n,c=t.readSync(o.dataId),p=t.readSync(s.dataId),{selectedIndices:m,validOutputs:d}=fP(c,p,i,u,l,a);return[t.makeTensorInfo([m.length],"int32",new Int32Array(m)),t.makeTensorInfo([],"int32",new Int32Array([d]))]}var $S={kernelName:kn,backendName:"webgl",kernelFunc:hP};var gP=ur.nonMaxSuppressionV5Impl;function xP(r){C.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:e,backend:t,attrs:n}=r,{boxes:o,scores:s}=e,{maxOutputSize:i,iouThreshold:u,scoreThreshold:l,softNmsSigma:a}=n,c=t.readSync(o.dataId),p=t.readSync(s.dataId),m=i,d=u,f=l,h=a,{selectedIndices:g,selectedScores:x}=gP(c,p,m,d,f,h);return[t.makeTensorInfo([g.length],"int32",new Int32Array(g)),t.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var FS={kernelName:Tn,backendName:"webgl",kernelFunc:xP};var cp=class{constructor(e,t,n,o){this.variableNames=["indices"],this.outputShape=[e,t],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${o}), float(${n}),
                      float(index == coords.y)));
      }
    `}};var bP=r=>{let{inputs:e,backend:t,attrs:n}=r,{indices:o}=e,{dtype:s,depth:i,onValue:u,offValue:l}=n,a=b.sizeFromShape(o.shape),c=new cp(a,i,u,l),p=O({inputs:{x:o},backend:t,attrs:{shape:[a]}}),m=t.runWebGLProgram(c,[p],s);t.disposeIntermediateTensorInfo(p);let d=[...o.shape,i],f=O({inputs:{x:m},backend:t,attrs:{shape:d}});return t.disposeIntermediateTensorInfo(m),f},DS={kernelName:pa,backendName:"webgl",kernelFunc:bP};function ui(r){let{inputs:e,backend:t}=r,{x:n}=e;if(n.dtype==="complex64"){let o=Nr({inputs:{input:n},backend:t}),s=ui({inputs:{x:o},backend:t}),i=so({inputs:{input:n},backend:t}),u=ui({inputs:{x:i},backend:t}),l=gt({inputs:{real:s,imag:u},backend:t});return t.disposeIntermediateTensorInfo(o),t.disposeIntermediateTensorInfo(s),t.disposeIntermediateTensorInfo(i),t.disposeIntermediateTensorInfo(u),l}else return Rr({attrs:{shape:n.shape,dtype:n.dtype,value:n.dtype==="string"?"":0},backend:t})}var MS={kernelName:Xo,backendName:"webgl",kernelFunc:ui};function PS(r){let{inputs:e,backend:t}=r,{x:n}=e;if(n.dtype==="string")throw new Error("onesLike is not supported under string dtype");if(n.dtype==="complex64"){let o=Nr({inputs:{input:n},backend:t}),s=PS({inputs:{x:o},backend:t}),i=so({inputs:{input:n},backend:t}),u=ui({inputs:{x:i},backend:t}),l=gt({inputs:{real:s,imag:u},backend:t});return t.disposeIntermediateTensorInfo(o),t.disposeIntermediateTensorInfo(s),t.disposeIntermediateTensorInfo(i),t.disposeIntermediateTensorInfo(u),l}else return Rr({attrs:{shape:n.shape,dtype:n.dtype,value:1},backend:t})}var OS={kernelName:Pu,backendName:"webgl",kernelFunc:PS};function yP(r){let{inputs:e,backend:t,attrs:n}=r,{axis:o}=n;if(e.length===1)return Hc({inputs:{input:e[0]},backend:t,attrs:{dim:o}});let s=e[0].shape,i=e[0].dtype;e.forEach(c=>{b.assertShapesMatch(s,c.shape,"All tensors passed to stack must have matching shapes"),b.assert(i===c.dtype,()=>"All tensors passed to stack must have matching dtypes")});let u=[],l=e.map(c=>{let p=Hc({inputs:{input:c},backend:t,attrs:{dim:o}});return u.push(p),p}),a=Sg({inputs:l,backend:t,attrs:{axis:o}});return u.forEach(c=>t.disposeIntermediateTensorInfo(c)),a}var BS={kernelName:Ou,backendName:"webgl",kernelFunc:yP};var pp=class{constructor(e,t,n){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=t.map((a,c)=>a[0]+e[c]+a[1]);let o=e.length,s=ee(o),i=t.map(a=>a[0]).join(","),u=t.map((a,c)=>a[0]+e[c]).join(","),l=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,o);if(o===1){this.userCode=`
        int start = ${i};
        int end = ${u};

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(value);
          } else {
            setOutput(getX(outC - start));
          }
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${i});
      ${s} end = ${s}(${u});

      void main() {
        ${s} outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(value);
        } else {
          ${s} coords = outC - start;
          setOutput(getX(${l}));
        }
      }
    `}};var mp=class{constructor(e,t,n){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=t.map((h,g)=>h[0]+e[g]+h[1]);let o=e.length,s=ee(o),i=t.map(h=>h[0]).join(","),u=t.map((h,g)=>h[0]+e[g]).join(","),l=Ae("rc",o),a=Ae("source",o),c=`${l[o-1]} < ${this.outputShape[o-1]}`,p=o===1?"source":`vec2(${a.slice(-2).join()})`,m=[`${s} rc = outputLoc;`,`${l[o-1]} += 1;
       if(${c}) {
      `,o===1?"":`}
       rc = outputLoc;
       ${l[o-2]} += 1;
       if(${l[o-2]} < ${this.outputShape[o-2]}) {`,o===1?"":`  ${l[o-1]} += 1;
         if(${c}) {`],d=o===1?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",f="";for(let h=0,g=o===1?2:4;h<g;h++)f+=`
        ${m[h]}
        if (${d}) {
          result[${h}] = float(value);
        } else {
          ${s} source = rc - start;
          result[${h}] = getChannel(getX(${a.join()}), ${p});
        }
      `;f+=o===1?"} ":"}}",this.userCode=`
      const ${s} start = ${s}(${i});
      const ${s} end = ${s}(${u});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${f}
        setOutput(result);
      }
    `}};var Mg=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{paddings:s,constantValue:i}=n;if(b.sizeFromShape(o.shape)===0){let a=s.map((c,p)=>c[0]+o.shape[p]+c[1]);return Rr({backend:t,attrs:{shape:a,value:i,dtype:o.dtype}})}let u=_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new mp(o.shape,s,i):new pp(o.shape,s,i),l=[[i]];return t.runWebGLProgram(u,[o],o.dtype,l)},LS={kernelName:ma,backendName:"webgl",kernelFunc:Mg};var CP=`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,wP=`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  bvec4 isNaN1 = lessThan(a, vec4(0.0));
  bvec4 isNaN2 = lessThan(floor(b), b);
  bvec4 isNaN = bvec4(isNaN1.x && isNaN2.x, isNaN1.y && isNaN2.y, isNaN1.z && isNaN2.z, isNaN1.w && isNaN2.w);
  `+kt+`
  return result;
`,IP=me({opSnippet:CP,packedOpSnippet:wP}),US={kernelName:"Pow",backendName:"webgl",kernelFunc:IP};function vP(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:i}=n,u=o.shape.length,l=[],a=b.parseAxisParam(s,o.shape),c=a,p=C.getAxesPermutation(c,u),m=o;p!=null&&(m=Ie({inputs:{x:o},backend:t,attrs:{perm:p}}),c=C.getInnerMostAxes(c.length,u),l.push(m)),C.assertAxesAreInnerMostDims("prod",c,u);let d;if(t.shouldExecuteOnCPU([m])){let f=t.texData.get(m.dataId).values,{outVals:h,outShape:g,outDtype:x}=Ew(m.shape,m.dtype,f,c);d=t.makeTensorInfo(g,x,h)}else{let[f,h]=C.computeOutAndReduceShapes(m.shape,c),g=b.sizeFromShape(h),x=O({inputs:{x:m},backend:t,attrs:{shape:[-1,g]}}),y=Wn(o.dtype),w=Tt(x,y,"prod",t);d=O({inputs:{x:w},backend:t,attrs:{shape:f}}),l.push(x),l.push(w)}if(i){l.push(d);let f=C.expandShapeToKeepDim(d.shape,a);d=O({inputs:{x:d},backend:t,attrs:{shape:f}})}return l.forEach(f=>t.disposeIntermediateTensorInfo(f)),d}var WS={kernelName:Lo,backendName:"webgl",kernelFunc:vP};function SP(r){let{inputs:e,backend:t,attrs:n}=r,{paramsNestedSplits:o,paramsDenseValues:s,indices:i}=e,{outputRaggedRank:u}=n,l=o.map(x=>t.readSync(x.dataId)),a=o.map(x=>x.shape),c=t.readSync(s.dataId),p=t.readSync(i.dataId),[m,d,f]=Nw(l,a,c,s.shape,s.dtype,p,i.shape,u),h=m.map(x=>t.makeTensorInfo([x.length],"int32",x)),g=t.makeTensorInfo(f,s.dtype,d);return h.concat([g])}var VS={kernelName:_x,backendName:"webgl",kernelFunc:SP};function _P(r){let{inputs:e,backend:t}=r,{starts:n,limits:o,deltas:s}=e,i=t.readSync(n.dataId),u=t.readSync(o.dataId),l=t.readSync(s.dataId),[a,c]=Rw(i,n.shape,n.dtype,u,o.shape,l,s.shape),p=t.makeTensorInfo([a.length],"int32",a),m=t.makeTensorInfo([c.length],n.dtype,c);return[p,m]}var GS={kernelName:kx,backendName:"webgl",kernelFunc:_P};function kP(r){let{inputs:e,backend:t,attrs:n}=r,{shape:o,values:s,defaultValue:i,rowPartitionTensors:u}=e,{rowPartitionTypes:l}=n,a=t.readSync(o.dataId),c=t.readSync(s.dataId),p=t.readSync(i.dataId),m=u.map(g=>t.readSync(g.dataId)),d=u.map(g=>g.shape),[f,h]=Aw(a,o.shape,c,s.shape,s.dtype,p,i.shape,m,d,l);return t.makeTensorInfo(f,s.dtype,h)}var zS={kernelName:Tx,backendName:"webgl",kernelFunc:kP};var Pg=r=>{let{backend:e,attrs:t}=r,{start:n,stop:o,step:s,dtype:i}=t,u=$w(n,o,s,i);return e.makeTensorInfo([u.length],i,u)},HS={kernelName:Uo,backendName:"webgl",kernelFunc:Pg};var TP="return 1.0 / x;",EP=K({opSnippet:TP}),KS={kernelName:Bu,backendName:"webgl",kernelFunc:EP};var NP=Ue+`
  return (x < 0.0) ? 0.0 : x;
`,RP=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,AP=K({opSnippet:NP,packedOpSnippet:RP}),qS={kernelName:Wo,backendName:"webgl",kernelFunc:AP};var $P=Ue+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,FP=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,DP=K({opSnippet:$P,packedOpSnippet:FP}),jS={kernelName:Go,backendName:"webgl",kernelFunc:DP};var dp=class{constructor(e,t,n,o,s){this.variableNames=["A"],this.outputShape=[];let[i,u,l,a]=e;this.outputShape=[i,t,n,a];let c=[o&&t>1?u-1:u,o&&n>1?l-1:l],p=[o&&t>1?t-1:t,o&&n>1?n-1:n],m;s?m="(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":m="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${c[0]/p[0]},
          ${c[1]/p[1]});
      const vec2 inputShapeRC = vec2(${u}.0, ${l}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(max(sourceFracIndexRC, vec2(0.0)));
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}};var fp=class{constructor(e,t,n,o,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[i,u,l,a]=e;this.outputShape=[i,t,n,a];let c=[o&&t>1?u-1:u,o&&n>1?l-1:l],p=[o&&t>1?t-1:t,o&&n>1?n-1:n],m;s?m="(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":m="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${c[0]/p[0]},
          ${c[1]/p[1]},
          ${c[1]/p[1]});
      const vec3 inputShapeRC = vec3(${u}.0, ${l}.0,
                                     ${l}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(max(sourceFracIndexRC, vec3(0.0)));
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${a-1};
        bool hasNextRow = coords.z < ${n-1};

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}};function MP(r){let{inputs:e,backend:t,attrs:n}=r,{images:o}=e,{alignCorners:s,halfPixelCenters:i,size:u}=n,[l,a]=u,c=_().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new fp(o.shape,l,a,s,i):new dp(o.shape,l,a,s,i);return t.runWebGLProgram(c,[o],"float32")}var XS={kernelName:Rn,backendName:"webgl",kernelFunc:MP};var hp=class{constructor(e,t,n){this.variableNames=["dy"],this.outputShape=[],this.outputShape=t;let[,o,s]=t,[,i,u]=e,l=[n&&i>1?o-1:o,n&&u>1?s-1:s],a=[n&&i>1?i-1:i,n&&u>1?u-1:u],c=l[0]/a[0],p=l[1]/a[1],m=1/c,d=1/p,f=Math.ceil(m)*2+2,h=Math.ceil(d)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${c});
        const float widthScale = float(${p});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${d});

        const int winHeight = int(${f});
        const int winWidth = int(${h});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${i}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${u}) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), ${o-1}.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), ${s-1}.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function PP(r){let{inputs:e,backend:t,attrs:n}=r,{images:o,dy:s}=e,{alignCorners:i}=n,u=new hp(s.shape,o.shape,i);return t.runWebGLProgram(u,[s],s.dtype)}var YS={kernelName:fa,backendName:"webgl",kernelFunc:PP};var gp=class{constructor(e,t,n,o,s){this.variableNames=["A"],this.outputShape=[];let[i,u,l,a]=e;this.outputShape=[i,t,n,a];let c=[o&&t>1?u-1:u,o&&n>1?l-1:l],p=[o&&t>1?t-1:t,o&&n>1?n-1:n],m=o?"0.5":"0.0",d;s?d="max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":d="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${c[0]/p[0]},
          ${c[1]/p[1]});
      const vec2 inputShapeRC = vec2(${u}.0, ${l}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${d};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}};var xp=class{constructor(e,t,n,o,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[i,u,l,a]=e;this.outputShape=[i,t,n,a];let c=[o&&t>1?u-1:u,o&&n>1?l-1:l],p=[o&&t>1?t-1:t,o&&n>1?n-1:n],m=o?"0.5":"0.0",d;s?d="max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":d="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${c[0]/p[0]},
          ${c[1]/p[1]},
          ${c[1]/p[1]});
      const vec3 inputShapeRC = vec3(${u}.0, ${l}.0,
                                     ${l}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${d};

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${a-1};
        bool hasNextRow = coords.z < ${n-1};

        vec4 newValue = vec4(
          getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d),
          hasNextCol ? getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d + 1) : 0.0);

        setOutput(newValue);
      }
    `}};function OP(r){let{inputs:e,backend:t,attrs:n}=r,{images:o}=e,{alignCorners:s,halfPixelCenters:i,size:u}=n,[l,a]=u,c=_().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new xp(o.shape,l,a,s,i):new gp(o.shape,l,a,s,i);return t.runWebGLProgram(c,[o],o.dtype)}var QS={kernelName:Nn,backendName:"webgl",kernelFunc:OP};var bp=class{constructor(e,t,n){this.variableNames=["dy"],this.outputShape=[],this.outputShape=t;let[,o,s]=t,[,i,u]=e,l=[n&&i>1?o-1:o,n&&u>1?s-1:s],a=[n&&i>1?i-1:i,n&&u>1?u-1:u],c=l[0]/a[0],p=l[1]/a[1],m=1/c,d=1/p,f=Math.ceil(m)*2+2,h=Math.ceil(d)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${c});
        const float widthScale = float(${p});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${d});

        const int winHeight = int(${f});
        const int winWidth = int(${h});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${i}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${u}) {
              continue;
            }

            float sourceFracRow =
              float(${l[0]}) *
                (float(dyR) / float(${a[0]}));

            float sourceFracCol =
                float(${l[1]}) *
                  (float(dyC) / float(${a[1]}));

            int sourceNearestRow = int(min(
                float(int(${o}) - 1),
                ${n} ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(${s}) - 1),
                ${n} ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function BP(r){let{inputs:e,backend:t,attrs:n}=r,{images:o,dy:s}=e,{alignCorners:i}=n,u=new bp(s.shape,o.shape,i);return t.runWebGLProgram(u,[s],s.dtype)}var ZS={kernelName:da,backendName:"webgl",kernelFunc:BP};var yp=class{constructor(e,t){this.variableNames=["x"];let n=e.length;if(n>4)throw new Error(`WebGL backend: Reverse of rank-${n} tensor is not yet supported`);if(this.outputShape=e,n===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${e[0]} - coord - 1));
        }
      `;return}let o=u=>t.indexOf(u)!==-1&&e[u]!==1?`${e[u]} - coords[${u}] - 1`:`coords[${u}]`,s=e.map((u,l)=>o(l)).join(","),i=ee(n);this.userCode=`
      void main() {
        ${i} coords = getOutputCoords();
        setOutput(getX(${s}));
      }
    `}};var Cp=class{constructor(e,t){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;let n=e.length;if(n>4)throw new Error(`WebGL backend: Reverse of rank-${n} tensor is not yet supported`);this.outputShape=e;let o=Ae("rc",n),s=`${o[n-1]} + 1 < ${this.outputShape[n-1]}`,i=`${o[n-2]} + 1 < ${this.outputShape[n-2]}`,u=ee(n);n===1?this.userCode=`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(${e[0]} - rc - 1),
            ${e[0]} - rc - 1);
          if(${s}){
              result.g = getChannel(getX(${e[0]} - (rc  + 1) - 1),
                ${e[0]} - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:this.userCode=`
        void main() {
          ${u} rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = ${l(o.slice())};
          if(${s}){
            result.g = ${a(o.slice())};
          }
          if(${i}) {
            result.b = ${c(o.slice())};
            if(${s}) {
              result.a = ${p(o.slice())};
            }
          }
          setOutput(result);
        }
    `;function l(f){return m(f)}function a(f){return f[n-1]="("+f[n-1]+" + 1)",m(f)}function c(f){return f[n-2]="("+f[n-2]+" + 1)",m(f)}function p(f){return f[n-1]="("+f[n-1]+" + 1)",f[n-2]="("+f[n-2]+" + 1)",m(f)}function m(f){let h=e.map((y,w)=>d(w,f)),g=h.join(","),x=h.slice(-2).join(",");return`getChannel(getX(${g}), vec2(${x}))`}function d(f,h){return t.indexOf(f)!==-1&&e[f]!==1?`${e[f]} - ${h[f]} - 1`:`${h[f]}`}}};function LP(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{dims:s}=n,i=o.shape.length,u=b.parseAxisParam(s,o.shape);if(i===0)return $e({inputs:{x:o},backend:t});let l=_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Cp(o.shape,u):new yp(o.shape,u);return t.runWebGLProgram(l,[o],o.dtype)}var JS={kernelName:ha,backendName:"webgl",kernelFunc:LP};var wp=class{constructor(e,t){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];let n=e[1],o=e[2];this.outputShape=e;let s="";typeof t=="number"?s=`float outputValue = ${t.toFixed(2)};`:s=`
        vec3 fill = vec3(${t.join(",")});
        float outputValue = fill[coords[3]];`,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];
          int y = coords[1];
          float coordXFloat = (float(x) - params[0]) * params[3] -
            (float(y) - params[1]) * params[2];
          float coordYFloat = (float(x) - params[0]) * params[2] +
            (float(y) - params[1]) * params[3];
          int coordX = int(round(coordXFloat + params[0]));
          int coordY = int(round(coordYFloat + params[1]));
          ${s}
          if(coordX >= 0 && coordX < ${o} && coordY >= 0 && coordY < ${n}) {
            outputValue = getImage(coords[0], coordY, coordX, coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var e_={kernelName:Mn,backendName:"webgl",kernelFunc:({inputs:r,attrs:e,backend:t})=>{let{image:n}=r,{radians:o,fillValue:s,center:i}=e,u=t,l=new wp(n.shape,s),[a,c]=C.getImageCenter(i,n.shape[1],n.shape[2]),p=[[a,c,Math.sin(o),Math.cos(o)]];return u.runWebGLProgram(l,[n],n.dtype,p)}};var UP=`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`,WP=K({opSnippet:UP}),t_={kernelName:zo,backendName:"webgl",kernelFunc:WP};var VP="return inversesqrt(x);",GP=K({opSnippet:VP,cpuKernelImpl:Fw}),r_={kernelName:Ho,backendName:"webgl",kernelFunc:GP};var on=class{constructor(e,t,n,o,s,i,u=!0,l=!1){this.variableNames=["updates","indices","defaultValue"],this.outputShape=i;let a=ee(s.length),c=ee(i.length),p="";n===1?p="i":n===2&&(p="i, j");let m=`getIndices(${p})`,d="";o===1?d="i":o===2&&(d="i, coords[1]");let f=`getUpdates(${d})`,h="";l&&(h="coords[0], coords[1]");let g=`getDefaultValue(${h})`,x=t>1?"strides[j]":"strides";this.userCode=`
        ${a} strides = ${a}(${s});

        void main() {
          ${c} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${e}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${t}; j++) {
              int index = round(${m});
              flattenedIndex += index * ${x};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${f};
              found = true;
            }
          }
          setOutput(mix(${g}, sum, float(found)));
        }
      `}};var Ip=class{constructor(e,t,n,o,s,i,u=!0,l=!1){this.variableNames=["updates","indices","defaultValue"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=i;let a=ee(s.length),c=ee(i.length),p="";n===1?p="i":n===2&&(p="i, j");let m=`getIndices(${p})`,d="";o===1?d="i":o===2&&(d="i, coords[1]");let f=`getUpdates(${d})`,h="";l&&(h="coords[0], coords[1]");let g=`getDefaultValue(${h})`,x=t>1?"strides[j]":"strides",y=t>1?"strides[j + 1]":"strides";this.userCode=`
        ${a} strides = ${a}(${s});

        void main() {
          ${c} coords = getOutputCoords();
          vec4 sum = vec4(0.);
          vec4 found = vec4(0.);
          for (int i = 0; i < ${e}; i+=2) {
            ivec2 flattenedIndex = ivec2(0);
            for (int j = 0; j < ${t}; j+=2) {
              ivec4 index = round(${m});
              flattenedIndex += index.xz * ${x};
              if (j + 1 < ${t}) {
                flattenedIndex += index.yw * ${y};
              }
            }
            if (flattenedIndex[0] == coords[0] || flattenedIndex[1] == coords[0] ||
                flattenedIndex[0] == coords[0] + 1 || flattenedIndex[1] == coords[0] + 1) {
              vec4 updVals = ${f};
              if (flattenedIndex[0] == coords[0]) {
                sum.xy += updVals.xy;
                found.xy = vec2(1.);
              } else if (flattenedIndex[0] == coords[0] + 1) {
                sum.zw += updVals.xy;
                found.zw = vec2(1.);
              }
              if (flattenedIndex[1] == coords[0]) {
                sum.xy += updVals.zw;
                found.xy = vec2(1.);
              } else if (flattenedIndex[1] == coords[0] + 1) {
                sum.zw += updVals.zw;
                found.zw = vec2(1.);
              }
            }
          }
          setOutput(mix(${g}, sum, found));
        }
      `}};function zP(r){let{inputs:e,backend:t,attrs:n}=r,{indices:o,updates:s}=e,{shape:i}=n,{sliceRank:u,numUpdates:l,sliceSize:a,strides:c,outputSize:p}=C.calculateShapes(s,o,i),m=[p/a,a];if(p===0)return t.makeTensorInfo(i,o.dtype);let d=O({inputs:{x:o},backend:t,attrs:{shape:[l,u]}}),f=O({inputs:{x:s},backend:t,attrs:{shape:[l,a]}}),h=t.makeTensorInfo([],"float32",new Float32Array([0])),g;_().getBool("WEBGL_PACK")?g=new Ip(l,u,d.shape.length,f.shape.length,c,m):g=new on(l,u,d.shape.length,f.shape.length,c,m);let x=t.runWebGLProgram(g,[f,d,h],f.dtype),y=O({inputs:{x},backend:t,attrs:{shape:i}});return t.disposeIntermediateTensorInfo(d),t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(x),t.disposeIntermediateTensorInfo(h),y}var n_={kernelName:ga,backendName:"webgl",kernelFunc:zP};var vp=class{constructor(e,t,n,o){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[e,n];let s="while (left < right) {",i=`for (int i = 0; i < ${Math.ceil(Math.log2(t+1))}; ++i) { if (left >= right) break;`,u=_().getNumber("WEBGL_VERSION")===2?s:i,l=o==="left"?"<":"<=";this.userCode=`
       int findBound(int batch, float value) {
         int left = 0;
         int right = numInputs;
         int mid;
         ${u}
           mid = (left + right) / 2;
           if (getSortedSequence(batch, mid) ${l} value) {
             left = mid + 1;
           } else {
             right = mid;
           }
         }
         return right;
       }

       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int valueIndex = coords[1];

         float value = getValues(batch, valueIndex);

         setOutput(float(findBound(batch, value)));
       }
     `}};function HP(r){let{inputs:e,backend:t,attrs:n}=r,{sortedSequence:o,values:s}=e,{side:i}=n,u=new vp(o.shape[0],o.shape[1],s.shape[1],i),l=[[o.shape[1]]];return t.runWebGLProgram(u,[o,s],"int32",l)}var o_={kernelName:ba,backendName:"webgl",kernelFunc:HP};var Sp=class{constructor(e,t,n){this.variableNames=["c","a","b"],this.outputShape=t;let o,s;if(n>4)throw Error(`Where for rank ${n} is not yet supported`);if(n===1)s="resRC",o="resRC";else{let u=["resRC.x","resRC.y","resRC.z","resRC.w"],l=[],a=[];for(let c=0;c<t.length;c++)a.push(`${u[c]}`),c<e&&l.push(`${u[c]}`);o=l.join(),s=a.join()}let i=ee(n);this.userCode=`
      void main() {
        ${i} resRC = getOutputCoords();
        float cVal = getC(${o});
        if (cVal >= 1.0) {
          setOutput(getA(${s}));
        } else {
          setOutput(getB(${s}));
        }
      }
    `}};function KP(r){let{inputs:e,backend:t}=r,{condition:n,t:o,e:s}=e,i=new Sp(n.shape.length,o.shape,o.shape.length);return t.runWebGLProgram(i,[n,o,s],nt(o.dtype,s.dtype))}var s_={kernelName:Ko,backendName:"webgl",kernelFunc:KP};var qP=`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${C.SELU_SCALEALPHA};
  float scale = ${C.SELU_SCALE};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`,jP=K({opSnippet:qP}),a_={kernelName:Lu,backendName:"webgl",kernelFunc:jP};var XP=Gt+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,YP=`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,QP=K({opSnippet:XP,packedOpSnippet:YP,cpuKernelImpl:Mw}),i_={kernelName:Gr,backendName:"webgl",kernelFunc:QP};var ZP=`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`,JP=K({opSnippet:ZP}),u_={kernelName:Wu,backendName:"webgl",kernelFunc:JP};var eO=Gt+`
  return sin(x);
`,tO=`
  vec4 result = sin(x);
  bvec4 isNaN = isnan(x);
  ${kt}
  return result;
`,rO=K({opSnippet:eO,packedOpSnippet:tO}),l_={kernelName:"Sin",backendName:"webgl",kernelFunc:rO};var nO=`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`,oO=K({opSnippet:nO}),c_={kernelName:Uu,backendName:"webgl",kernelFunc:oO};var sO=`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`,aO=K({opSnippet:sO}),p_={kernelName:Vu,backendName:"webgl",kernelFunc:aO};var iO=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockShape:s,paddings:i}=n;b.assert(o.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let u=s.reduce((x,y)=>x*y),l=[[0,0]];l.push(...i);for(let x=1+s.length;x<o.shape.length;++x)l.push([0,0]);let a=[],c=Mg({inputs:{x:o},backend:t,attrs:{paddings:l,constantValue:0}}),p=C.getReshaped(c.shape,s,u,!1),m=C.getPermuted(p.length,s.length,!1),d=C.getReshapedPermuted(c.shape,s,u,!1),f=O({inputs:{x:c},backend:t,attrs:{shape:p}}),h=Ie({inputs:{x:f},backend:t,attrs:{perm:m}}),g=O({inputs:{x:h},backend:t,attrs:{shape:d}});return a.push(c),a.push(f),a.push(h),a.forEach(x=>t.disposeIntermediateTensorInfo(x)),g},m_={kernelName:Gu,backendName:"webgl",kernelFunc:iO};function uO(r){let{inputs:e,backend:t}=r,{indices:n,values:o,denseShape:s,defaultValue:i}=e;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
         ${s.shape}`);if(n.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
         ${n.shape}`);if(o.shape.length!==1)throw new Error(`Values must be a vector, saw:
         ${o.shape}`);if(i.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${i.shape}`);let u=t.readSync(n.dataId),l=t.readSync(o.dataId),a=t.readSync(s.dataId),c=t.readSync(i.dataId)[0],[p,m,d,f,h]=Ow(u,n.shape,n.dtype,l,o.dtype,a,c);return[t.makeTensorInfo(m,n.dtype,p),t.makeTensorInfo([m[0]],o.dtype,d),t.makeTensorInfo([f.length],"bool",new Uint8Array(f.map(g=>Number(g)))),t.makeTensorInfo([h.length],n.dtype,new Int32Array(h))]}var d_={kernelName:zu,backendName:"webgl",kernelFunc:uO};function lO(r){let{inputs:e,backend:t}=r,{inputIndices:n,inputShape:o,newShape:s}=e;if(n.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape ${n.shape}`);if(o.shape.length!==1)throw new Error(`Input shape should be a vector but received shape ${o.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let i=Array.from(t.readSync(o.dataId)),u=t.readSync(n.dataId),l=Array.from(t.readSync(s.dataId)),[a,c,p]=Bw(u,n.shape,n.dtype,i,l);return[t.makeTensorInfo(c,n.dtype,a),t.makeTensorInfo([p.length],s.dtype,new Int32Array(p))]}var f_={kernelName:ya,backendName:"webgl",kernelFunc:lO};function cO(r){let{inputs:e,backend:t}=r,{data:n,indices:o,segmentIds:s}=e;if(n.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(o.shape.length!==1)throw new Error(`Indices should be a vector but received shape
              ${o.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
              ${s.shape}`);let i=t.readSync(n.dataId),u=t.readSync(o.dataId),l=t.readSync(s.dataId),[a,c]=ec(i,n.shape,n.dtype,u,l,!0);return t.makeTensorInfo(c,n.dtype,a)}var h_={kernelName:Hu,backendName:"webgl",kernelFunc:cO};function pO(r){let{inputs:e,backend:t}=r,{data:n,indices:o,segmentIds:s}=e;if(n.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(o.shape.length!==1)throw new Error(`Indices should be a vector but received shape
             ${o.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
             ${s.shape}`);let i=t.readSync(n.dataId),u=t.readSync(o.dataId),l=t.readSync(s.dataId),[a,c]=ec(i,n.shape,n.dtype,u,l);return t.makeTensorInfo(c,n.dtype,a)}var g_={kernelName:Ku,backendName:"webgl",kernelFunc:pO};function mO(r){let{inputs:e,backend:t,attrs:n}=r,{sparseIndices:o,sparseValues:s,defaultValue:i}=e,{outputShape:u}=n,{sliceRank:l,numUpdates:a,sliceSize:c,strides:p,outputSize:m}=C.calculateShapes(s,o,u),d=!1;if(s.dtype==="string"){let x=t.bufferSync(o),y=t.bufferSync(s),w=b.decodeString(t.readSync(i.dataId)[0]),I=Dw(x,y,u,m,c,a,l,p,w,d);return t.makeTensorInfo(u,I.dtype,I.values)}let f=new on(a,l,o.shape.length,s.shape.length,p,[m,1],d),h=t.runWebGLProgram(f,[s,o,i],s.dtype),g=O({inputs:{x:h},backend:t,attrs:{shape:u}});return t.disposeIntermediateTensorInfo(h),g}var x_={kernelName:Ca,backendName:"webgl",kernelFunc:mO};function dO(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{numOrSizeSplits:s,axis:i}=n,u=b.parseAxisParam(i,o.shape)[0],l=C.prepareSplitSize(o,s,u),a=o.shape.length,c=new Array(a).fill(0),p=o.shape.slice();return l.map(m=>{let d=[...p];d[u]=m;let f=tr({inputs:{x:o},backend:t,attrs:{begin:c,size:d}});return c[u]+=m,f})}var b_={kernelName:qo,backendName:"webgl",kernelFunc:dO};var y_="return sqrt(x);",fO=K({opSnippet:y_,packedOpSnippet:y_,cpuKernelImpl:Lw}),C_={kernelName:zr,backendName:"webgl",kernelFunc:fO};var hO="return x * x;",gO=K({opSnippet:hO}),w_={kernelName:qu,backendName:"webgl",kernelFunc:gO};var I_="return (a - b) * (a - b);",xO=me({opSnippet:I_,packedOpSnippet:I_}),v_={kernelName:jo,backendName:"webgl",kernelFunc:xO};function bO(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e;if(o.dtype!=="string")throw new Error("Input must be of datatype string");let s=t.readSync(o.dataId),i=C.fromUint8ToStringArray(s),u=Uw(i,"string",n);return t.makeTensorInfo(o.shape,"string",u)}var S_={kernelName:ju,backendName:"webgl",kernelFunc:bO};function yO({inputs:r,attrs:e,backend:t}){let{x:n}=r,o=Ue+`
    return x > 0.0 ? 1.0 : float(${e.alpha});
  `,s=new Xe(n.shape,o);return t.runWebGLProgram(s,[n],n.dtype)}var __={kernelName:Dn,backendName:"webgl",kernelFunc:yO};var _p=class{constructor(e,t,n){this.variableNames=["x"],this.outputShape=n;let o=n.length,s=ee(n.length),i=ee(n.length),u="";if(o===1)u="coords * strides + begin";else{let l=0;u=n.map((a,c)=>(l++,n.length===1?`coords * strides[${c}] + begin[${c}]`:`coords[${l-1}] * strides[${c}] + begin[${c}]`)).join(",")}this.userCode=`
      ${s} begin = ${s}(${e});
      ${s} strides = ${s}(${t});

      void main() {
        ${i} coords = getOutputCoords();
        setOutput(getX(${u}));
      }
    `}};function CO(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{begin:s,end:i,strides:u,beginMask:l,endMask:a,ellipsisMask:c,newAxisMask:p,shrinkAxisMask:m}=n,{finalShapeSparse:d,finalShape:f,isIdentity:h,sliceDim0:g,isSimpleSlice:x,begin:y,end:w,strides:I}=Le.sliceInfo(o.shape,s,i,u,l,a,c,p,m),S;if(h)S=O({inputs:{x:o},backend:t,attrs:{shape:f}});else if(g||x){b.assert(o.shape.length>=1,()=>`Input must have rank at least 1, got: ${o.shape.length}`);let R=Le.computeOutShape(y,w,I),A=tr({inputs:{x:o},backend:t,attrs:{begin:y,size:R}});S=O({inputs:{x:A},backend:t,attrs:{shape:f}}),t.disposeIntermediateTensorInfo(A)}else if(t.shouldExecuteOnCPU([o])){let A=t.readSync(o.dataId),D=be(o.shape,o.dtype,A),P=Ww(d,D,I,y);S=t.makeTensorInfo(f,o.dtype,P.values)}else{let A=new _p(y,I,d);S=t.runWebGLProgram(A,[o],o.dtype)}let k=O({inputs:{x:S},backend:t,attrs:{shape:f}});return t.disposeIntermediateTensorInfo(S),k}var k_={kernelName:wa,backendName:"webgl",kernelFunc:CO};function wO(r){let{inputs:e,backend:t,attrs:n}=r,{separator:o,nGramWidths:s,leftPad:i,rightPad:u,padWidth:l,preserveShortSequences:a}=n,{data:c,dataSplits:p}=e,m=t.readSync(c.dataId),d=t.readSync(p.dataId),[f,h]=Vw(m,d,o,s,i,u,l,a);return[t.makeTensorInfo([f.length],"string",f),t.makeTensorInfo(p.shape,"int32",h)]}var T_={kernelName:Xu,backendName:"webgl",kernelFunc:wO};function IO(r){let{inputs:e,backend:t,attrs:n}=r,{skipEmpty:o}=n,{input:s,delimiter:i}=e;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(i.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${i.shape}`);let u=t.readSync(s.dataId),l=t.readSync(i.dataId)[0],[a,c,p]=Gw(u,l,o),m=c.length;return[t.makeTensorInfo([m,2],"int32",a),t.makeTensorInfo([m],"string",c),t.makeTensorInfo([2],"int32",new Int32Array(p))]}var E_={kernelName:Yu,backendName:"webgl",kernelFunc:IO};function vO(r){let{inputs:e,backend:t,attrs:n}=r,{numBuckets:o}=n,{input:s}=e;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(o<=0)throw new Error("Number of buckets must be at least 1");let i=t.readSync(s.dataId),u=zw(i,o);return t.makeTensorInfo(s.shape,"int32",u)}var N_={kernelName:Qu,backendName:"webgl",kernelFunc:vO};var SO="return tan(x);",_O=K({opSnippet:SO}),R_={kernelName:"Tan",backendName:"webgl",kernelFunc:_O};var kO=`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`,TO=K({opSnippet:kO}),A_={kernelName:Zu,backendName:"webgl",kernelFunc:TO};function EO(r){let{inputs:e,backend:t,attrs:n}=r,{tensor:o,indices:s,updates:i}=e,{}=n,{sliceRank:u,numUpdates:l,sliceSize:a,strides:c,outputSize:p}=C.calculateShapes(i,s,o.shape),m=[p/a,a];if(p===0)return t.makeTensorInfo(o.shape,s.dtype);let d=O({inputs:{x:s},backend:t,attrs:{shape:[l,u]}}),f=O({inputs:{x:i},backend:t,attrs:{shape:[l,a]}}),h=O({inputs:{x:o},backend:t,attrs:{shape:m}}),g=new on(l,u,d.shape.length,f.shape.length,c,m,!1,!0),x=t.runWebGLProgram(g,[f,d,h],h.dtype),y=O({inputs:{x},backend:t,attrs:{shape:o.shape}});return t.disposeIntermediateTensorInfo(d),t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(h),t.disposeIntermediateTensorInfo(x),y}var $_={kernelName:xa,backendName:"webgl",kernelFunc:EO};var kp=class{constructor(e,t){this.variableNames=["A"];let n=new Array(e.length);for(let i=0;i<n.length;i++)n[i]=e[i]*t[i];this.outputShape=n,this.rank=n.length;let o=ee(this.rank),s=NO(e);this.userCode=`
      void main() {
        ${o} resRC = getOutputCoords();
        setOutput(getA(${s}));
      }
    `}};function NO(r){let e=r.length;if(e>5)throw Error(`Tile for rank ${e} is not yet supported`);if(e===1)return`imod(resRC, ${r[0]})`;let t=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],n=[];for(let o=0;o<r.length;o++)n.push(`imod(${t[o]}, ${r[o]})`);return n.join()}function Lg(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{reps:s}=n;if(o.dtype==="string"||o.shape.length>5){let l=t.readSync(o.dataId),a=o.dtype==="string"?l.map(m=>b.decodeString(m)):l,c=be(o.shape,o.dtype,a),p=Kw(c,s);return t.makeTensorInfo(p.shape,p.dtype,p.values)}let i=new kp(o.shape,s);return t.runWebGLProgram(i,[o],o.dtype)}var F_={kernelName:yr,backendName:"webgl",kernelFunc:Lg};var Tp=class{constructor(e){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=e,this.userCode=`
       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // We compare elements pair-wise within a group of size 2 * inc.
         // The comparing rule for each group alternates between ascending
         // and descending. Within each group, we compare each pair at
         // positions i and i+inc. To decide whether an element at position i
         // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
         // inc, it is in the first half of the group, we denote it as x0,
         // otherwise we denote it as x1.
         // For example, as shown in the Bitonic top K paper referenced above,
         // Figure5(a) shows that element[1] is in the
         // second half of the group when group size is 2, but it is in the
         // first half of the group when group size is 4.

         bool isFirstInPair = imod(elemIdx, 2 * inc) < inc;
         int i = isFirstInPair ? elemIdx : elemIdx - inc;

         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + inc : int(getIndices(batch, i + inc));
         float x0 = i0 < n ? getX(batch, i0) : negativeInf;
         float x1 = i1 < n ? getX(batch, i1) : negativeInf;

         // Denotes which direction indices are in (ascending or descending).
         bool reverse = imod(elemIdx, 2 * dir) >= dir;
         bool isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
         if (reverse == isGreater) { // Elements in opposite order of direction
           int iTemp = i0;
           i0 = i1;
           i1 = iTemp;
         }
         if (isFirstInPair) {
            setOutput(float(i0));
         } else {
            setOutput(float(i1));
         }
       }
     `}},Ep=class{constructor(e){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=e,this.userCode=`
    void main() {
         // Takes max of indices (0, k), (1, k + 1), (2, k + 2) ...
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // The output size is half of the previous size.
         // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _ (k=4),
         // we only need to output the indices at positions |, the indices at
         // positions _ can be thrown away, see Figure5(b) After Phase 2
         // (Merge phase) in the Bitonic Top K paper referenced above.
         // For example, the paper shows we only need to output the orange bars.
         // The output sequence should look like this | | | | | | | |.
         // Because the sequence is halved, to map the output index back
         // to the previous sequence to find the corresponding value,
         // we need to double the index. When we double the index,
         // we basically interpolate a position, so 2i looks like
         // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k position
         // of each 2k positions by - elemIdx % k. E.g. for output at
         // index 4,5,6,7, we want to get the corresponding element at
         // original index 8,9,10,11, for output at index 8,9,10,11,
         // we want to get the corresponding element at original index
         // 16,17,18,19, so on and so forth.

         int i = elemIdx < k ? elemIdx : (elemIdx * 2 - imod(elemIdx, k));
         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + k : int(getIndices(batch, i + k));

         float x0 = getX(batch, i0);
         float x1 = i1 < n ? getX(batch, i1) : x0;

         setOutput(x0 >= x1 ? float(i0) : float(i1));
       }
     `}};function io(r,e){e!==null&&r.disposeIntermediateTensorInfo(e)}function D_(r){let e=1;for(;e<r;)e*=2;return e}function RO(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{k:s,sorted:i}=n,u=_().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),l=_().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),a=o.shape,c=a[a.length-1];if(t.shouldExecuteOnCPU([o])||c<u||s>l){let P=t.readSync(o.dataId),[L,V]=qw(P,a,o.dtype,s,i);return[t.makeTensorInfo(L.shape,L.dtype,L.values),t.makeTensorInfo(V.shape,V.dtype,V.values)]}if(s===0)return a[a.length-1]=0,[t.makeTensorInfo(a,o.dtype,[]),t.makeTensorInfo(a,"int32",[])];if(c===1)return[o,Rr({attrs:{shape:a,dtype:"int32",value:0},backend:t})];let p=t.texData.get(o.dataId),m=p!==null&&p.isPacked,d=m?t.unpackTensor(o):o,h=b.sizeFromShape(a)/c,g=O({inputs:{x:d},attrs:{shape:[h,c]},backend:t});m&&io(t,d);let x=D_(s),y=D_(c),w=null,I=()=>w===null?[g,g]:[g,w],S=(P,L,V)=>{let Z=I(),oe=new Tp(V),he=[[c],[w===null?1:0],[Number.NEGATIVE_INFINITY],[P],[L]],ne=w;w=t.runWebGLProgram(oe,Z,"int32",he),io(t,ne)};for(let P=1;P<x;P*=2){let L=P*2;for(let V=P;V>=1;V/=2)S(L,V,[h,y])}for(let P=y;P>x;P/=2){let L=I(),V=new Ep([h,P/2]),oe=[[c],[w===null?1:0],[x]],ue=w;w=t.runWebGLProgram(V,L,"int32",oe),io(t,ue);let he=x/2,ne=he*2;for(let ge=he;ge>=1;ge/=2)S(ne,ge,w.shape)}let k=w;w=tr({inputs:{x:w},backend:t,attrs:{begin:0,size:[h,s]}}),io(t,k);let R=Ng({inputs:{x:g,indices:w},backend:t,attrs:{axis:1,batchDims:1}});io(t,g);let A=a.slice(0,-1);A.push(s),k=w,w=O({inputs:{x:w},attrs:{shape:A},backend:t}),io(t,k);let D=R;return R=O({inputs:{x:R},attrs:{shape:A},backend:t}),io(t,D),[R,w]}var M_={kernelName:Ia,backendName:"webgl",kernelFunc:RO};var Np=class{constructor(e,t,n,o,s,i){this.variableNames=["Image","Transforms"],this.outputShape=i;let u=n==="nearest"?1:2,l;switch(o){case"constant":l=1;break;case"reflect":l=2;break;case"wrap":l=3;break;case"nearest":l=4;break;default:l=1;break}this.userCode=`
            float mapCoord(float outCoord, float len) {
              float inCoord = outCoord;
              if(${l} == 2) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    if (inCoord < sz2) {
                      inCoord = sz2 * float(int(float(-inCoord / sz2))) +
                      inCoord;
                    }
                    inCoord = inCoord < -len ? inCoord + sz2 : -inCoord - 1.0;
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    inCoord -= sz2 * float(int(float(inCoord / sz2)));
                    if (inCoord >= len) {
                      inCoord = sz2 - inCoord - 1.0;
                    }
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${l} == 3) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord += len * (float(int(float(-inCoord / sz))) + 1.0);
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord -= len * float(int(float(inCoord / sz)));
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${l} == 4) {
                return clamp(outCoord, 0.0, len - 1.0);
              } else {
                return outCoord;
              }
            }

            float readWithFillValue(int batch, int coordY, int coordX,
              int channel) {
              float outputValue;
              if (0 <= coordY && coordY < ${e} && 0 <= coordX && coordX < ${t}) {
                  outputValue = getImage(batch, coordY, coordX, channel);
              } else {
                outputValue = float(${s});
              }
              return outputValue;
            }

            void main() {
              ivec4 coords = getOutputCoords();
              float outputValue;
              int batch = coords[0];
              int x = coords[2];
              int y = coords[1];
              int channel = coords[3];
              float xf = float(x);
              float yf = float(y);
              float a1 = getTransforms(batch, 0);
              float a2 = getTransforms(batch, 1);
              float a3 = getTransforms(batch, 2);
              float b1 = getTransforms(batch, 3);
              float b2 = getTransforms(batch, 4);
              float b3 = getTransforms(batch, 5);
              float c1 = getTransforms(batch, 6);
              float c2 = getTransforms(batch, 7);
              float projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = float(${s});
              } else {
                float inX = (a1 * xf + a2 * yf + a3) / projection;
                float inY = (b1 * xf + b2 * yf + b3) / projection;
                float mapX = mapCoord(inX, float(${t}));
                float mapY = mapCoord(inY, float(${e}));

                if (${u} == 1) {
                  int coordY = int(round(mapY));
                  int coordX = int(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  float yFloor = floor(mapY);
                  float xFloor = floor(mapX);
                  float yCeil = yFloor + 1.0;
                  float xCeil = xFloor + 1.0;
                  float valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, int(yFloor), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yFloor), int(xCeil), channel);
                  float valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, int(yCeil), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yCeil), int(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutput(outputValue);
            }
        `}};function AO(r){let{inputs:e,backend:t,attrs:n}=r,{image:o,transforms:s}=e,{interpolation:i,fillMode:u,fillValue:l,outputShape:a}=n,[c,p,m,d]=o.shape,[f,h]=a??[p,m],g=[c,f,h,d],x=new Np(p,m,i,u,l,g);return t.runWebGLProgram(x,[o,s],"float32")}var P_={kernelName:Fn,backendName:"webgl",kernelFunc:AO};function $O(r){let{inputs:e,attrs:t,backend:n}=r,{axis:o}=t,{x:s}=e;cr(s,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let i=n.readSync(s.dataId),{outputValues:u,outputShape:l,indices:a}=jw(i,o,s.shape,s.dtype);return[n.makeTensorInfo(l,s.dtype,u),n.makeTensorInfo([a.length],"int32",a)]}var O_={kernelName:Ju,backendName:"webgl",kernelFunc:$O};function FO(r){let{inputs:e,backend:t,attrs:n}=r,{value:o}=e,{axis:s}=n;s<0&&(s+=o.shape.length);let i=o,u=i.shape.length,l=o.shape[s],a=new Array(u-1),c=0;for(let h=0;h<u;h++)h!==s&&(a[c++]=i.shape[h]);let p=[],m=new Array(u).fill(0),d=i.shape.slice();d[s]=1;let f=new Array(l);for(let h=0;h<f.length;h++){m[s]=h;let g=tr({inputs:{x:i},backend:t,attrs:{begin:m,size:d}}),x=O({inputs:{x:g},backend:t,attrs:{shape:a}});f[h]=x,p.push(g)}return p.forEach(h=>t.disposeIntermediateTensorInfo(h)),f}var B_={kernelName:el,backendName:"webgl",kernelFunc:FO};var Rp=class{constructor(e,t){this.variableNames=["x","segmentIds"];let n=e.windowSize,o=e.batchSize,s=e.inSize,i=e.numSegments,u=i*Math.ceil(s/n);this.outputShape=[o,u];let l="0.0",a="sumValue",c=Math.floor(n/4)*4,p=n%4,m=`
        sumValue += dot(values, segFilter);
    `,d="";s%n>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `);let f="";s%n>0&&(f=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = ${l};

      float getValue(int batch, int inIdx) {
        ${d}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${f}
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          ${i})) * float(${n}));
        int currentSeg = int(mod(float(outIdx), float(${i})));

        float sumValue = 0.0;

        for (int i = 0; i < ${c}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          ${m}
        }

        int inIdx = inOffset + ${c};
        if (${p===1}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          ${m}
        } else if (${p===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          ${m}
        } else if (${p===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          ${m}
        }
        setOutput(${a});
      }
    `}};function DO(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,segmentIds:s}=e,{numSegments:i}=n,u=o.shape.length,l=[],a=0,c=C.getAxesPermutation([a],u),p=o;c!=null&&(p=Ie({inputs:{x:o},backend:t,attrs:{perm:c}}),l.push(p),a=C.getInnerMostAxes(1,u)[0]);let m=C.segment_util.computeOutShape(p.shape,a,i),d=b.sizeFromShape([p.shape[a]]),f=O({inputs:{x:p},backend:t,attrs:{shape:[-1,d]}});l.push(f);let h=Wn(o.dtype),g=(I,S,k,R,A)=>{let D=I.shape[0],P=I.shape[1],L=C.segment_util.segOpComputeOptimalWindowSize(P,A),V={windowSize:L,inSize:P,batchSize:D,numSegments:A},Z=new Rp(V,S),oe=t.compileAndRun(Z,[I,k],R);if(l.push(oe),oe.shape[1]===A)return oe;let ue=Pg({backend:t,attrs:{start:0,stop:A,step:1,dtype:"float32"}}),he=Lg({inputs:{x:ue},backend:t,attrs:{reps:[P/L]}});return l.push(ue),l.push(he),g(oe,S,he,R,A)},x=g(f,"unsortedSegmentSum",s,h,i),y=O({inputs:{x},backend:t,attrs:{shape:m}}),w=y;if(c!=null){l.push(y);let I=C.getUndoAxesPermutation(c);w=Ie({inputs:{x:w},backend:t,attrs:{perm:I}})}return l.forEach(I=>t.disposeIntermediateTensorInfo(I)),w}var L_={kernelName:Ex,backendName:"webgl",kernelFunc:DO};var MO=[wI,vI,SI,_I,TI,EI,NI,RI,FI,DI,MI,PI,OI,BI,LI,UI,WI,VI,GI,zI,HI,qI,jI,XI,YI,ev,rv,nv,pI,sv,iv,uv,lv,cv,pv,mv,dv,fv,hv,gv,yv,Cv,wv,Iv,vv,Sv,_v,kv,Tv,Ev,Nv,Rv,Av,$v,Fv,Dv,Pv,Ov,Bv,Lv,Wv,Vv,Gv,zv,Hv,Kv,qv,jv,Xv,cI,Yv,av,Qv,Zv,Jv,mI,eS,tS,rS,nS,oS,sS,aS,iS,uS,lS,pS,mS,dS,fS,hS,gS,bS,CS,wS,IS,vS,SS,NS,hI,RS,AS,$S,FS,QI,DS,OS,BS,LS,US,dI,WS,VS,GS,zS,HS,ZI,_S,KS,qS,jS,xI,XS,YS,QS,ZS,JS,e_,t_,r_,n_,o_,s_,a_,i_,u_,l_,c_,KI,ES,p_,m_,d_,f_,h_,g_,x_,b_,C_,w_,v_,S_,__,k_,T_,E_,N_,TS,yI,R_,A_,$_,F_,M_,P_,CI,O_,B_,L_,MS];for(let r of MO)rl(r);var q;(function(r){r[r.float32=0]="float32",r[r.int32=1]="int32",r[r.bool=2]="bool",r[r.string=3]="string",r[r.complex64=4]="complex64"})(q||(q={}));var sn;(function(r){r[r.linear=0]="linear",r[r.relu=1]="relu",r[r.relu6=2]="relu6",r[r.prelu=3]="prelu",r[r.leakyrelu=4]="leakyrelu",r[r.sigmoid=5]="sigmoid",r[r.elu=6]="elu"})(sn||(sn={}));var U_;function PO(r){U_=r.wasm.cwrap(Hr,null,["number","array","number","number","array","number","number","number","number","number","number","number","number"])}function OO(r){let{inputs:e,backend:t,attrs:n}=r,{a:o,b:s,bias:i,preluActivationWeights:u}=e;if(o.dtype!=="float32"||s.dtype!=="float32")throw new Error("_FusedMatMul for non non-float32 tensors not yet supported.");let{transposeA:l,transposeB:a,activation:c,leakyreluAlpha:p}=n,m=t.dataIdMap.get(o.dataId).id,d=t.dataIdMap.get(s.dataId).id,f=0;if(i!=null){let A=t.dataIdMap.get(i.dataId);if(A.shape.length!==1)throw new Error(`_FusedMatMul only supports rank-1 bias but got rank ${A.shape.length}.`);f=A.id}let h=u==null?0:t.dataIdMap.get(u.dataId).id,g=sn[c];if(g==null)throw new Error(`${c} activation not yet supported for FusedConv2D in the wasm backend.`);let x=l?o.shape[2]:o.shape[1],y=a?s.shape[1]:s.shape[2],w=Ut.assertAndGetBroadcastShape(o.shape.slice(0,-2),s.shape.slice(0,-2)),I=t.makeOutput([...w,x,y],o.dtype),S=t.dataIdMap.get(I.dataId).id,k=new Uint8Array(new Int32Array(o.shape).buffer),R=new Uint8Array(new Int32Array(s.shape).buffer);return U_(m,k,o.shape.length,d,R,s.shape.length,l,a,g,f,h,p||0,S),I}var W_={kernelName:Hr,backendName:"wasm",setupFunc:PO,kernelFunc:OO};function z(r,e){let t;function n(s){t=s.wasm.cwrap(r,null,["number","number","number"])}function o(s){let{backend:i,inputs:{x:u}}=s,l=i.dataIdMap.get(u.dataId).id,a=i.makeOutput(u.shape,e||u.dtype),c=i.dataIdMap.get(a.dataId).id;return b.sizeFromShape(a.shape)===0||t(l,q[u.dtype],c),a}return{kernelName:r,backendName:"wasm",setupFunc:n,kernelFunc:o}}var V_=z("Abs");var G_=z(ru);var z_=z(nu);function le(r,e,t){let n;function o(i){n=i.wasm.cwrap(r,null,["number","array","number","number","array","number","number","number"])}function s(i){let{backend:u,inputs:l}=i,{a,b:c}=l,p=u.dataIdMap.get(a.dataId).id,m=u.dataIdMap.get(c.dataId).id,d=t??a.dtype,f=C.assertAndGetBroadcastShape(a.shape,c.shape),h=u.makeOutput(f,d);if(b.sizeFromShape(f)===0)return h;let g=new Uint8Array(new Int32Array(a.shape).buffer),x=new Uint8Array(new Int32Array(c.shape).buffer),y=u.dataIdMap.get(h.dataId).id;return n(p,g,a.shape.length,m,x,c.shape.length,q[a.dtype],y),h}return{kernelName:r,backendName:"wasm",setupFunc:o,kernelFunc:s}}var BO=!0,H_=le("Add",BO);var K_;function LO(r){K_=r.wasm.cwrap(Ks,null,["array","number","number","number"])}function UO(r){let{inputs:e,backend:t}=r,n=t.makeOutput(e[0].shape,e[0].dtype);if(b.sizeFromShape(n.shape)===0)return n;let o=e.map(u=>t.dataIdMap.get(u.dataId).id),s=new Uint8Array(new Int32Array(o).buffer),i=t.dataIdMap.get(n.dataId).id;return K_(s,o.length,q[n.dtype],i),n}var q_={kernelName:Ks,backendName:"wasm",setupFunc:LO,kernelFunc:UO};function uo(r){let{inputs:{x:e},backend:t}=r;if(e.dtype==="string")return Na(t.readSync(e.dataId),e.shape,e.dtype);let n=t.makeOutput(e.shape,e.dtype),o=t.typedArrayFromHeap(e);return t.typedArrayFromHeap(n).set(o),n}var j_={kernelName:br,backendName:"wasm",kernelFunc:uo};var X_;function WO(r){X_=r.wasm.cwrap(va,null,["number","array","number","number","number","array","number"])}function Mt(r){let{inputs:e,backend:t,attrs:n}=r,[o,s]=GO(e.x.shape,n.perm),i=!0;for(let f=0;f<s.length;f++)s[f]!==f&&(i=!1);let u=VO(e.x.shape,n.perm),l={dataId:e.x.dataId,shape:o,dtype:e.x.dtype};if(i){let f=uo({inputs:e,backend:t});return f.shape=u,f}let a=t.makeOutput(u,l.dtype),c=t.dataIdMap.get(l.dataId).id,p=t.dataIdMap.get(a.dataId).id,m=new Uint8Array(new Int32Array(s).buffer),d=new Uint8Array(new Int32Array(l.shape).buffer);return X_(c,d,l.shape.length,q[l.dtype],p,m,s.length),a}function VO(r,e){let t=new Array(r.length);for(let n=0;n<t.length;n++)t[n]=r[e[n]];return t}function GO(r,e){let t=[],n=[];for(let o=0;o<r.length;++o)r[o]!==1&&t.push(r[o]),r[e[o]]!==1&&n.push(e[o]);for(let o=0;o<n.length;++o){let s=-1;for(let i=0;i<n.length;++i)n[i]>=o&&(s===-1||n[s]>n[i])&&(s=i);n[s]=o}return[t,n]}var Y_={kernelName:va,backendName:"wasm",kernelFunc:Mt,setupFunc:WO};function ut(r,e,t){let n=r.shape,o=r.shape.length,s=b.parseAxisParam(e,n),i=s,u=C.getAxesPermutation(i,o),l=null,a=!1;if(u!=null){let c=new Array(o);for(let d=0;d<c.length;d++)c[d]=n[u[d]];i=C.getInnerMostAxes(i.length,o),l=Mt({inputs:{x:r},attrs:{perm:u},backend:t});let p=t.dataIdMap.get(r.dataId).id;t.dataIdMap.get(l.dataId).id!==p&&(a=!0)}return{transposed:l,originalAxes:s,axes:i,inputWasTransposed:a}}var Q_;function zO(r){Q_=r.wasm.cwrap("All",null,["number, number, number"])}function HO(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:i}=t,l=e.dataIdMap.get(i.dataId).id,a=i,{transposed:c,axes:p,originalAxes:m,inputWasTransposed:d}=ut(i,o,e);if(d){let w=e.dataIdMap.get(c.dataId).id;a=c,l=w}let f=a.shape.length;C.assertAxesAreInnerMostDims("all",p,f);let[h,g]=C.computeOutAndReduceShapes(a.shape,p),x=b.sizeFromShape(g),y=e.makeOutput(h,i.dtype);if(b.sizeFromShape(a.shape)!==0){let w=e.dataIdMap.get(y.dataId).id;Q_(l,x,w)}if(d&&e.disposeData(c.dataId),s){let w=C.expandShapeToKeepDim(y.shape,m);y.shape=w}return y}var Z_={kernelName:"All",backendName:"wasm",setupFunc:zO,kernelFunc:HO};var J_;function KO(r){J_=r.wasm.cwrap("Any",null,["number, number, number"])}function qO(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:i}=t,l=e.dataIdMap.get(i.dataId).id,a=i,{transposed:c,axes:p,originalAxes:m,inputWasTransposed:d}=ut(i,o,e);if(d){let w=e.dataIdMap.get(c.dataId).id;a=c,l=w}let f=a.shape.length;C.assertAxesAreInnerMostDims("any",p,f);let[h,g]=C.computeOutAndReduceShapes(a.shape,p),x=b.sizeFromShape(g),y=e.makeOutput(h,i.dtype);if(b.sizeFromShape(a.shape)!==0){let w=e.dataIdMap.get(y.dataId).id;J_(l,x,w)}if(d&&e.disposeData(c.dataId),s){let w=C.expandShapeToKeepDim(y.shape,m);y.shape=w}return y}var e0={kernelName:"Any",backendName:"wasm",setupFunc:KO,kernelFunc:qO};function Ap(r){let e;function t(o){e=o.wasm.cwrap(r,null,["number","number","number","number","number"])}function n(o){let{backend:s,inputs:i,attrs:u}=o,{axis:l}=u,{x:a}=i,c=s.dataIdMap.get(a.dataId).id,p=c,m=a,{transposed:d,axes:f,inputWasTransposed:h}=ut(a,l,s);if(h){let S=s.dataIdMap.get(d.dataId).id;S!==c&&(m=d,p=S)}let g=m.shape.slice(0,-1),x=s.makeOutput(g,"int32"),y=s.dataIdMap.get(x.dataId).id,w=b.sizeFromShape(x.shape),I=m.shape[f[0]];return e(p,q[m.dtype],w,I,y),h&&s.disposeData(d.dataId),x}return{kernelName:r,backendName:"wasm",setupFunc:t,kernelFunc:n}}var t0=Ap(ou);var r0=Ap(su);var n0=z(au);var o0=z(iu);var s0=z(uu);var a0=le(cu,!1);var i0=z(lu);var u0;function jO(r){u0=r.wasm.cwrap(qs,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function XO(r){let{inputs:e,attrs:t,backend:n}=r,o=e.x,s=n.dataIdMap.get(o.dataId).id,{filterSize:i,strides:u,pad:l,dimRoundingMode:a}=t,c=C.computePool2DInfo(o.shape,i,u,1,l,a),p=c.filterHeight,m=c.filterWidth,d=c.padInfo.top,f=c.padInfo.right,h=c.padInfo.bottom,g=c.padInfo.left,x=c.strideHeight,y=c.strideWidth,w=c.inChannels;if(c.dataFormat!=="channelsLast")throw new Error(`wasm backend does not support dataFormat:'${c.dataFormat}'. Please use 'channelsLast'.`);if(c.dilationWidth!==1||c.dilationHeight!==1)throw new Error(`was backend only supports average pooling with dilation = [1, 1], got [${c.dilationHeight}, ${c.dilationWidth}].`);let I=n.makeOutput(c.outShape,"float32"),S=n.dataIdMap.get(I.dataId).id;return u0(s,o.shape[0],o.shape[1],o.shape[2],p,m,d,f,h,g,x,y,w,S),I}var l0={kernelName:qs,backendName:"wasm",setupFunc:jO,kernelFunc:XO};var c0;function YO(r){c0=r.wasm.cwrap("AvgPool3D",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function QO(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:i,pad:u,dimRoundingMode:l,dataFormat:a}=n,c=C.computePool3DInfo(o.shape,s,i,1,u,l,a),p=t.makeOutput(c.outShape,o.dtype);return c0(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(p.dataId).id,c.batchSize,c.inChannels,c.inDepth,c.inHeight,c.inWidth,c.outDepth,c.outHeight,c.outWidth,c.strideDepth,c.strideHeight,c.strideWidth,c.dilationDepth,c.dilationHeight,c.dilationWidth,c.effectiveFilterDepth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.front,c.padInfo.top,c.padInfo.left),p}var p0={kernelName:mu,backendName:"wasm",setupFunc:YO,kernelFunc:QO};var m0;function ZO(r){m0=r.wasm.cwrap("AvgPool3DGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function JO(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,{filterSize:i,strides:u,pad:l,dimRoundingMode:a}=n,c=C.computePool3DInfo(s.shape,i,u,1,l,a),p=t.makeOutput(s.shape,s.dtype);return m0(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(p.dataId).id,c.batchSize,c.inChannels,c.inDepth,c.inHeight,c.inWidth,c.outDepth,c.outHeight,c.outWidth,c.strideDepth,c.strideHeight,c.strideWidth,c.dilationDepth,c.dilationHeight,c.dilationWidth,c.effectiveFilterDepth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.front,c.padInfo.top,c.padInfo.left,c.filterDepth,c.filterHeight,c.filterWidth),p}var d0={kernelName:du,backendName:"wasm",setupFunc:ZO,kernelFunc:JO};var f0;function eB(r){f0=r.wasm.cwrap("AvgPoolGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function tB(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,{filterSize:i,strides:u,pad:l}=n,a=C.computePool2DInfo(s.shape,i,u,1,l),c=t.makeOutput(s.shape,s.dtype);return f0(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(c.dataId).id,a.batchSize,a.inChannels,a.inHeight,a.inWidth,a.outHeight,a.outWidth,a.strideHeight,a.strideWidth,a.dilationHeight,a.dilationWidth,a.effectiveFilterHeight,a.effectiveFilterWidth,a.padInfo.top,a.padInfo.left,a.filterHeight,a.filterWidth),c}var h0={kernelName:pu,backendName:"wasm",setupFunc:eB,kernelFunc:tB};function Oe(r){let{inputs:e,attrs:t}=r,{x:n}=e,{shape:o}=t,s=b.sizeFromShape(n.shape),i=b.inferFromImplicitShape(o,s);return b.assert(s===b.sizeFromShape(i),()=>`new shape: ${i}, old shape: ${n.shape}. New shape and old shape must have the same number of elements.`),r.backend.incRef(n.dataId),{dataId:n.dataId,shape:i,dtype:n.dtype}}var g0={kernelName:Vo,backendName:"wasm",kernelFunc:Oe};var x0;function rB(r){x0=r.wasm.cwrap(gn,null,["number","array","number","number","array","number","number","number","number"])}function nB(r){let{inputs:e,backend:t,attrs:n}=r,{a:o,b:s}=e,{transposeA:i,transposeB:u}=n;if(o.dtype!=="float32"||s.dtype!=="float32")throw new Error("BatchMatMul for non non-float32 tensors not yet supported.");let l=o.shape.length,a=s.shape.length,c=i?o.shape[l-2]:o.shape[l-1],p=u?s.shape[a-1]:s.shape[a-2],m=i?o.shape[l-1]:o.shape[l-2],d=u?s.shape[a-2]:s.shape[a-1],f=o.shape.slice(0,-2),h=s.shape.slice(0,-2),g=b.sizeFromShape(f),x=b.sizeFromShape(h),w=Ut.assertAndGetBroadcastShape(o.shape.slice(0,-2),s.shape.slice(0,-2)).concat([m,d]);b.assert(c===p,()=>`Error in matMul: inner shapes (${c}) and (${p}) of Tensors with shapes ${o.shape} and ${s.shape} and transposeA=${i} and transposeB=${u} must match.`);let I=i?[g,c,m]:[g,m,c],S=u?[x,d,p]:[x,p,d],k=Oe({inputs:{x:o},backend:t,attrs:{shape:I}}),R=Oe({inputs:{x:s},backend:t,attrs:{shape:S}}),A=t.dataIdMap.get(k.dataId).id,D=t.dataIdMap.get(R.dataId).id,P=i?k.shape[2]:k.shape[1],L=u?R.shape[1]:R.shape[2],V=Math.max(g,x),Z=t.makeOutput([V,P,L],k.dtype),oe=t.dataIdMap.get(Z.dataId).id,ue=new Uint8Array(new Int32Array(k.shape).buffer),he=new Uint8Array(new Int32Array(R.shape).buffer);return x0(A,ue,k.shape.length,D,he,R.shape.length,i,u,oe),t.disposeData(k.dataId),t.disposeData(R.dataId),Z.shape=w,Z}var b0={kernelName:gn,backendName:"wasm",setupFunc:rB,kernelFunc:nB};function zt(r){let{inputs:{x:e},attrs:{begin:t,size:n},backend:o}=r,[s,i]=Le.parseSliceParams(e,t,n),u=Le.isSliceContinous(e.shape,s,i),l=o.readSync(e.dataId),a=o.makeOutput(i,e.dtype),c=b.computeStrides(e.shape),p=o.dataIdMap.get(a.dataId);if(u){let f=Le.computeFlatOffset(s,c);return e.dtype==="string"?p.stringBytes=l.slice(f,f+b.sizeFromShape(i)):o.typedArrayFromHeap(a).set(l.subarray(f,f+b.sizeFromShape(i))),a}if(e.dtype==="string"){let f=vs(l,s,i,e.shape,e.dtype);return p.stringBytes=f,a}let m=o.typedArrayFromHeap(a),d=e.shape.length;if(d===2)oB(l,c[0],m,s,i);else if(d===3)sB(l,c[0],c[1],m,s,i);else if(d===4)aB(l,c[0],c[1],c[2],m,s,i);else{let f=vs(l,s,i,e.shape,e.dtype);m.set(f)}return a}function oB(r,e,t,n,o){let s=0,i=n[0],u=n[1],l=i+o[0];for(let a=i;a<l;a++){let c=a*e+u;t.set(r.subarray(c,c+o[1]),s),s+=o[1]}}function sB(r,e,t,n,o,s){let i=0,u=o[0],l=o[1],a=o[2],c=u+s[0],p=l+s[1];for(let m=u;m<c;m++)for(let d=l;d<p;d++){let f=m*e+d*t+a;n.set(r.subarray(f,f+s[2]),i),i+=s[2]}}function aB(r,e,t,n,o,s,i){let u=0,l=s[0],a=s[1],c=s[2],p=l+i[0],m=a+i[1],d=c+i[2],f=s[3];for(let h=l;h<p;h++)for(let g=a;g<m;g++)for(let x=c;x<d;x++){let y=h*e+g*t+x*n+f;o.set(r.subarray(y,y+i[3]),u),u+=i[3]}}var y0={kernelName:An,backendName:"wasm",kernelFunc:zt};function iB(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockShape:s,crops:i}=n,u=s.reduce((x,y)=>x*y),l=C.getReshaped(o.shape,s,u),a=C.getPermuted(l.length,s.length),c=C.getReshapedPermuted(o.shape,s,u),p=C.getSliceBeginCoords(i,s.length),m=C.getSliceSize(c,i,s.length),d=Oe({inputs:{x:o},backend:t,attrs:{shape:l}}),f=Mt({inputs:{x:d},backend:t,attrs:{perm:a}}),h=Oe({inputs:{x:f},backend:t,attrs:{shape:c}}),g=zt({inputs:{x:h},backend:t,attrs:{begin:p,size:m}});return t.disposeData(d.dataId),t.disposeData(f.dataId),t.disposeData(h.dataId),g}var C0={kernelName:fu,backendName:"wasm",kernelFunc:iB};var w0;function uB(r){w0=r.wasm.cwrap(xn,null,["number","number","boolean","number","number","number"])}function lB(r){let{backend:e,inputs:t,attrs:n}=r,{x:o,weights:s}=t,{size:i}=n,u=s.shape.reduce((p,m)=>p*m,1)!==0,l=o.shape.length===1?[i]:[o.shape[0],i],a=e.makeOutput(l,s.dtype);function c(p){return e.dataIdMap.get(p.dataId).id}return w0(c(o),i,u,c(s),q[s.dtype],c(a)),a}var I0={kernelName:xn,backendName:"wasm",setupFunc:uB,kernelFunc:lB};var cB=!0,v0=le(ko,cB);function pB(r){let{inputs:e,backend:t}=r,{s0:n,s1:o}=e,s=t.typedArrayFromHeap(n),i=t.typedArrayFromHeap(o),u=C.assertAndGetBroadcastShape(Array.from(s),Array.from(i));return t.makeOutput([u.length],"int32",void 0,new Int32Array(u))}var S0={kernelName:hu,backendName:"wasm",kernelFunc:pB};function xt(r){let{inputs:{x:e},attrs:{dtype:t},backend:n}=r,o=n.makeOutput(e.shape,t),s=n.typedArrayFromHeap(e);return n.typedArrayFromHeap(o).set(s),o}var _0={kernelName:xr,backendName:"wasm",kernelFunc:xt};var k0=z(To);var T0;function mB(r){T0=r.wasm.cwrap(js,null,["number","number","number","number"])}function dB(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{clipValueMin:s,clipValueMax:i}=n,u=t.dataIdMap.get(o.dataId).id,l=t.makeOutput(o.shape,o.dtype),a=t.dataIdMap.get(l.dataId).id;return T0(u,s,i,a),l}var E0={kernelName:js,backendName:"wasm",setupFunc:mB,kernelFunc:dB};function Ug(r){let{inputs:e,backend:t}=r,n=b.parseAxisParam(r.attrs.axis,e[0].shape)[0],o=e.map(d=>d.shape);C.assertParamsConsistent(o,n);let s=C.computeOutShape(e.map(d=>d.shape),n),i=e.filter(d=>b.sizeFromShape(d.shape)>0);if(i.length===1)return uo({inputs:{x:i[0]},backend:t});let u=t.makeOutput(s,e[0].dtype);if(b.sizeFromShape(s)===0)return u;if(i[0].dtype==="string"){let d=i.map(w=>{let S=[-1,b.sizeFromShape(w.shape.slice(n))];return Oe({inputs:{x:w},backend:t,attrs:{shape:S}})}),f=d.map(w=>({vals:t.readSync(w.dataId),shape:w.shape}));s=C.computeOutShape(d.map(w=>w.shape),1);let h=d[0].shape[0]===1,g=Ka(f,s,e[0].dtype,h),x=C.computeOutShape(i.map(w=>w.shape),n);u.shape=x;let y=t.dataIdMap.get(u.dataId);return y.stringBytes=C.fromStringArrayToUint8(g),d.forEach(w=>t.disposeData(w.dataId)),u}let l=b.sizeFromShape(i[0].shape.slice(0,n)),a=0,c=i.map(d=>{let f=b.sizeFromShape(d.shape.slice(n));return a+=f,f}),p=i.map(d=>t.typedArrayFromHeap(d)),m=t.typedArrayFromHeap(u);for(let d=0;d<l;d++){let f=d*a;for(let h=0;h<p.length;h++){let g=c[h],x=d*g,y=p[h].subarray(x,x+g);m.set(y,f),f+=g}}return u}var N0={kernelName:Eo,backendName:"wasm",kernelFunc:Ug};var R0;function fB(r){R0=r.wasm.cwrap(bn,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function hB(r){let{inputs:e,attrs:t,backend:n}=r,{x:o,filter:s}=e,i=n.dataIdMap.get(o.dataId).id,u=n.dataIdMap.get(s.dataId).id,{strides:l,dilations:a,pad:c,dimRoundingMode:p,dataFormat:m}=t,d=C.convertConv2DDataFormat(m),f=C.computeConv2DInfo(o.shape,s.shape,l,a,c,p,!1,d),h=f.filterHeight,g=f.filterWidth,x=f.padInfo.top,y=f.padInfo.right,w=f.padInfo.bottom,I=f.padInfo.left,S=f.dilationHeight,k=f.dilationWidth,R=f.strideHeight,A=f.strideWidth,D=f.inChannels,P=f.outChannels,L=f.padInfo.type==="SAME"?1:0;if(f.dataFormat!=="channelsLast")throw new Error(`wasm backend Conv2D does not support dataFormat:'${f.dataFormat}'. Please use 'channelsLast'.`);let V=n.makeOutput(f.outShape,"float32"),Z=n.dataIdMap.get(V.dataId).id;return R0(i,o.shape[0],o.shape[1],o.shape[2],u,h,g,x,y,w,I,L,S,k,R,A,D,P,Z),V}var A0={kernelName:bn,backendName:"wasm",setupFunc:fB,kernelFunc:hB};var $0;function gB(r){$0=r.wasm.cwrap(yn,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function xB(r){let{backend:e,inputs:t,attrs:n}=r,{dy:o,filter:s}=t,{strides:i,pad:u,dataFormat:l,dimRoundingMode:a,inputShape:c}=n,p=1,m=C.convertConv2DDataFormat(l),d=C.computeConv2DInfo(c,s.shape,i,p,u,a,!1,m),{batchSize:f,filterHeight:h,filterWidth:g,inChannels:x,inHeight:y,inWidth:w,outChannels:I,outHeight:S,outWidth:k,strideHeight:R,strideWidth:A}=d,D=h-1-d.padInfo.top,P=g-1-d.padInfo.left,L=d.dataFormat==="channelsLast",V=b.computeStrides(d.inShape),Z=b.computeStrides(o.shape),[oe,ue,he]=b.computeStrides(s.shape),ne=V[0],ge=L?V[1]:V[2],Fe=L?V[2]:1,Ve=L?1:V[1],st=Z[0],Me=L?Z[1]:Z[2],Be=L?Z[2]:1,ye=L?1:Z[1],Pt=e.makeOutput(d.inShape,"float32"),Et=e.dataIdMap.get(Pt.dataId).id,mr=e.dataIdMap.get(o.dataId).id,Ds=e.dataIdMap.get(s.dataId).id;return $0(mr,Ds,f,h,g,y,w,x,S,k,I,R,A,D,P,oe,ue,he,ne,ge,Fe,Ve,st,Me,Be,ye,Et),Pt}var F0={kernelName:yn,backendName:"wasm",setupFunc:gB,kernelFunc:xB};var D0;function bB(r){D0=r.wasm.cwrap(Ys,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function yB(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:i,pad:u,dilations:l}=n;if(o.dtype!=="float32")throw new Error(`Tensor x must have dtype float32, got ${o.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);let a=C.computeConv3DInfo(o.shape,s.shape,i,l,u),c=t.makeOutput(a.outShape,o.dtype);return D0(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(c.dataId).id,a.batchSize,a.inDepth,a.inHeight,a.inWidth,a.inChannels,a.outDepth,a.outHeight,a.outWidth,a.outChannels,a.strideDepth,a.strideHeight,a.strideWidth,a.dilationDepth,a.dilationHeight,a.dilationWidth,a.filterDepth,a.filterHeight,a.filterWidth,a.padInfo.front,a.padInfo.top,a.padInfo.left),c}var M0={kernelName:Ys,backendName:"wasm",setupFunc:bB,kernelFunc:yB};var P0;function CB(r){P0=r.wasm.cwrap(Qs,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function wB(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,dy:s}=e,{strides:i,pad:u,filterShape:l}=n;if(o.dtype!=="float32")throw new Error(`Tensor dy must have dtype float32, got ${o.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);let a=C.computeConv3DInfo(o.shape,l,i,1,u),c=t.makeOutput(a.filterShape,s.dtype);return P0(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(c.dataId).id,a.batchSize,a.inDepth,a.inHeight,a.inWidth,a.inChannels,a.outDepth,a.outHeight,a.outWidth,a.outChannels,a.strideDepth,a.strideHeight,a.strideWidth,a.dilationDepth,a.dilationHeight,a.dilationWidth,a.filterDepth,a.filterHeight,a.filterWidth,a.padInfo.front,a.padInfo.top,a.padInfo.left),c}var O0={kernelName:Qs,backendName:"wasm",setupFunc:CB,kernelFunc:wB};var B0;function IB(r){B0=r.wasm.cwrap(Zs,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function vB(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,filter:s}=e,{pad:i,strides:u,inputShape:l}=n;if(o.dtype!=="float32")throw new Error(`Tensor dy must have dtype float32, got ${o.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);let a=C.computeConv3DInfo(l,s.shape,u,1,i),c=t.makeOutput(a.inShape,o.dtype);return B0(t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(c.dataId).id,a.batchSize,a.inDepth,a.inHeight,a.inWidth,a.inChannels,a.outDepth,a.outHeight,a.outWidth,a.outChannels,a.strideDepth,a.strideHeight,a.strideWidth,a.dilationDepth,a.dilationHeight,a.dilationWidth,a.filterDepth,a.filterHeight,a.filterWidth,a.padInfo.front,a.padInfo.top,a.padInfo.left),c}var L0={kernelName:Zs,backendName:"wasm",setupFunc:IB,kernelFunc:vB};var U0=z("Cos");var W0=z(bu);var Wg;(function(r){r[r.bilinear=0]="bilinear",r[r.nearest=1]="nearest"})(Wg||(Wg={}));var V0;function SB(r){V0=r.wasm.cwrap(Cn,null,["number","number","number","number","array","number","number","number","number","number"])}function _B(r){let{backend:e,inputs:t,attrs:n}=r,{method:o,extrapolationValue:s,cropSize:i}=n,{image:u,boxes:l,boxInd:a}=t,c=l.shape[0],[p,m]=i,d=[c,p,m,u.shape[3]],f=e.dataIdMap.get(u.dataId),h;u.dtype!=="float32"&&(h=xt({backend:e,inputs:{x:u},attrs:{dtype:"float32"}}),f=e.dataIdMap.get(h.dataId));let g=f.id,x=e.dataIdMap.get(l.dataId).id,y=e.dataIdMap.get(a.dataId).id,w=e.makeOutput(d,"float32"),I=e.dataIdMap.get(w.dataId).id,S=new Uint8Array(new Int32Array(u.shape).buffer);return V0(g,x,y,c,S,p,m,Wg[o],s,I),h!=null&&e.disposeData(h.dataId),w}var G0={kernelName:Cn,backendName:"wasm",setupFunc:SB,kernelFunc:_B};var z0;function kB(r){z0=r.wasm.cwrap(Js,null,["number","number","number","number","number","number"])}function TB(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,exclusive:i,reverse:u}=n,l=o.shape.length;b.assert(o.dtype==="float32"||o.dtype==="int32",()=>`cumprod does not support ${o.dtype} tensors in the WASM backend`);let a=C.getAxesPermutation([s],l),c=o;a!==null&&(c=Mt({inputs:{x:o},attrs:{perm:a},backend:t}));let p=C.getInnerMostAxes(1,l)[0];C.assertAxesAreInnerMostDims("cumprod",[p],l);let m=t.makeOutput(c.shape,c.dtype),d=c.shape[p],f=t.dataIdMap.get(c.dataId).id,h=t.dataIdMap.get(m.dataId).id;z0(f,i?1:0,u?1:0,d,h,q[o.dtype]);let g=m;if(a!==null){let x=C.getUndoAxesPermutation(a);g=Mt({inputs:{x:m},attrs:{perm:x},backend:t}),t.disposeData(c.dataId),t.disposeData(m.dataId)}return g}var H0={kernelName:Js,backendName:"wasm",setupFunc:kB,kernelFunc:TB};var K0;function EB(r){K0=r.wasm.cwrap(ea,null,["number","number","number","number","number","number"])}function NB(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,exclusive:i,reverse:u}=n,l=o.shape.length;b.assert(o.dtype==="float32"||o.dtype==="int32",()=>`cumsum does not support ${o.dtype} tensors in the WASM backend`);let a=C.getAxesPermutation([s],l),c=o;a!==null&&(c=Mt({inputs:{x:o},attrs:{perm:a},backend:t}));let p=C.getInnerMostAxes(1,l)[0];C.assertAxesAreInnerMostDims("cumsum",[p],l);let m=t.makeOutput(c.shape,c.dtype),d=c.shape[p],f=t.dataIdMap.get(c.dataId).id,h=t.dataIdMap.get(m.dataId).id;K0(f,i?1:0,u?1:0,d,h,q[o.dtype]);let g=m;if(a!==null){let x=C.getUndoAxesPermutation(a);g=Mt({inputs:{x:m},attrs:{perm:x},backend:t}),t.disposeData(c.dataId),t.disposeData(m.dataId)}return g}var q0={kernelName:ea,backendName:"wasm",setupFunc:EB,kernelFunc:NB};var j0;function RB(r){j0=r.wasm.cwrap("DenseBincount",null,["number","array","number","number","boolean","number","number","boolean","number"])}function AB(r){let{backend:e,inputs:t,attrs:n}=r,{x:o,weights:s}=t,{size:i,binaryOutput:u}=n,l=s.shape.reduce((m,d)=>m*d,1)!==0,a=o.shape.length===1?[i]:[o.shape[0],i],c=e.makeOutput(a,s.dtype);function p(m){return e.dataIdMap.get(m.dataId).id}return j0(p(o),new Uint8Array(new Int32Array(o.shape).buffer),o.shape.length,i,l,p(s),q[s.dtype],u,p(c)),c}var X0={kernelName:yu,backendName:"wasm",setupFunc:RB,kernelFunc:AB};var Y0;function $B(r){Y0=r.wasm.cwrap(ta,null,["number","number","number","array","number","array","array","number","number"])}function FB(r){let{backend:e,inputs:t,attrs:n}=r,{x:o}=t,{blockSize:s,dataFormat:i}=n,u=o.shape[0],l=i==="NHWC"?o.shape[1]:o.shape[2],a=i==="NHWC"?o.shape[2]:o.shape[3],c=i==="NHWC"?o.shape[3]:o.shape[1],p=l*s,m=a*s,d=c/(s*s),f=i==="NHWC"?[u,p,m,d]:[u,d,p,m],h=e.makeOutput(f,"float32"),x=e.dataIdMap.get(o.dataId).id,y=new Uint8Array(new Int32Array(b.computeStrides(o.shape)).buffer),w=new Uint8Array(new Int32Array(f).buffer),I=new Uint8Array(new Int32Array(b.computeStrides(f)).buffer),S=e.dataIdMap.get(h.dataId).id;return Y0(x,s,i==="NHWC"?1:0,y,o.shape.length-1,w,I,f.length,S),h}var Q0={kernelName:ta,backendName:"wasm",setupFunc:$B,kernelFunc:FB};var Z0;function DB(r){Z0=r.wasm.cwrap(wn,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function MB(r){let{inputs:e,attrs:t,backend:n}=r,{x:o,filter:s}=e,i=n.dataIdMap.get(o.dataId).id,u=n.dataIdMap.get(s.dataId).id,{strides:l,dilations:a,pad:c,dimRoundingMode:p}=t,m=a??[1,1],d=C.computeConv2DInfo(o.shape,s.shape,l,m,c,p,!0),f=d.filterHeight,h=d.filterWidth,g=d.padInfo.top,x=d.padInfo.right,y=d.padInfo.bottom,w=d.padInfo.left,I=d.dilationHeight,S=d.dilationWidth,k=d.strideHeight,R=d.strideWidth,A=d.inChannels,D=d.outChannels,P=d.padInfo.type==="SAME"?1:0;if(d.dataFormat!=="channelsLast")throw new Error(`wasm backend DepthwiseConv2dNative does not support dataFormat:'${d.dataFormat}'. Please use 'channelsLast'.`);let L=n.makeOutput(d.outShape,"float32"),V=n.dataIdMap.get(L.dataId).id;return Z0(i,o.shape[0],o.shape[1],o.shape[2],u,f,h,g,x,y,w,P,I,S,k,R,A,D,V),L}var J0={kernelName:wn,backendName:"wasm",setupFunc:DB,kernelFunc:MB};var ek;function PB(r){ek=r.wasm.cwrap("Diag",null,["number","number","number","number"])}function OB(r){let{inputs:e,backend:t}=r,{x:n}=e,o=b.sizeFromShape(n.shape),s=t.makeOutput([...n.shape,...n.shape],n.dtype);return ek(t.dataIdMap.get(n.dataId).id,q[n.dtype],o,t.dataIdMap.get(s.dataId).id),s}var tk={kernelName:Iu,backendName:"wasm",setupFunc:PB,kernelFunc:OB};var rk;function BB(r){rk=r.wasm.cwrap(ra,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function LB(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:i,pad:u,dilations:l}=n;if(o.dtype!==s.dtype)throw new Error(`Dilation2D error: x must have the same dtype as filter. Got ${o.dtype} and ${s.dtype}`);let a=C.computeDilation2DInfo(o.shape,s.shape,i,u,"NHWC",l),c=t.makeOutput(a.outShape,o.dtype);return rk(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(c.dataId).id,q[o.dtype],a.batchSize,a.inChannels,a.inHeight,a.inWidth,a.outHeight,a.outWidth,a.strideHeight,a.strideWidth,a.dilationHeight,a.dilationWidth,a.filterHeight,a.filterWidth,a.padInfo.top,a.padInfo.left),c}var nk={kernelName:ra,backendName:"wasm",setupFunc:BB,kernelFunc:LB};var ok;function UB(r){ok=r.wasm.cwrap(Af,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function WB(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s,dy:i}=e,{strides:u,pad:l,dilations:a}=n;if(o.dtype!==s.dtype||o.dtype!==i.dtype)throw new Error(`Dilation2DBackpropFilter error: x must have the same dtype as filter and dy. Got ${o.dtype}, ${s.dtype}, and ${i.dtype}`);let c=C.computeDilation2DInfo(o.shape,s.shape,u,l,"NHWC",a),p=t.makeOutput(s.shape,s.dtype);return ok(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(i.dataId).id,t.dataIdMap.get(p.dataId).id,q[o.dtype],c.batchSize,c.inChannels,c.inHeight,c.inWidth,c.outHeight,c.outWidth,c.strideHeight,c.strideWidth,c.dilationHeight,c.dilationWidth,c.filterHeight,c.filterWidth,c.padInfo.top,c.padInfo.left),p}var sk={kernelName:Af,backendName:"wasm",setupFunc:UB,kernelFunc:WB};var ak;function VB(r){ak=r.wasm.cwrap(Rf,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function GB(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s,dy:i}=e,{strides:u,pad:l,dilations:a}=n;if(o.dtype!==s.dtype||o.dtype!==i.dtype)throw new Error(`Dilation2DBackpropInput error: x must have the same dtype as filter and dy. Got ${o.dtype}, ${s.dtype}, and ${i.dtype}`);let c=C.computeDilation2DInfo(o.shape,s.shape,u,l,"NHWC",a),p=t.makeOutput(o.shape,o.dtype);return ak(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(i.dataId).id,t.dataIdMap.get(p.dataId).id,q[o.dtype],c.batchSize,c.inChannels,c.inHeight,c.inWidth,c.outHeight,c.outWidth,c.strideHeight,c.strideWidth,c.dilationHeight,c.dilationWidth,c.filterHeight,c.filterWidth,c.padInfo.top,c.padInfo.left),p}var ik={kernelName:Rf,backendName:"wasm",setupFunc:VB,kernelFunc:GB};var uk=z("Elu");var lk;function zB(r){lk=r.wasm.cwrap(na,null,["number","number","number"])}function HB(r){let{inputs:e,backend:t}=r,{dy:n,y:o}=e,s=t.makeOutput(o.shape,"float32"),i=u=>t.dataIdMap.get(u.dataId).id;return lk(i(o),i(n),i(s)),s}var ck={kernelName:na,backendName:"wasm",setupFunc:zB,kernelFunc:HB};var KB=!1,pk=le(Ro,KB,"bool");var mk=z("Erf");var dk=z("Exp","float32");function $p(r){let{inputs:e,attrs:t,backend:n}=r,{input:o}=e,{dim:s}=t,i=o.shape.length,u=o.shape.slice(),l=s;return s<0&&(b.assert(-(i+1)<=s,()=>`Axis must be in the interval [${-(i+1)}, ${i}]`),l=i+s+1),u.splice(l,0,1),Oe({inputs:{x:o},backend:n,attrs:{shape:u}})}var fk={kernelName:Ao,backendName:"wasm",kernelFunc:$p};var hk=z($o,"float32");function Vg(r){let{attrs:{shape:e,value:t},backend:n}=r,{attrs:{dtype:o}}=r;o=o||b.inferDtype(t);let s=n.makeOutput(e,o);return n.typedArrayFromHeap(s).fill(t),s}var gk={kernelName:Fo,backendName:"wasm",kernelFunc:Vg};var xk;function qB(r){xk=r.wasm.cwrap(In,null,["number","number","number","number","number","number"])}function jB(r){let{inputs:e,backend:t}=r,{image:n}=e,o=t.makeOutput(n.shape,n.dtype),s=t.dataIdMap.get(n.dataId).id,i=t.dataIdMap.get(o.dataId).id,[u,l,a,c]=n.shape;return xk(s,u,l,a,c,i),o}var bk={kernelName:In,backendName:"wasm",kernelFunc:jB,setupFunc:qB};var yk=z(Do);var XB=!1,Ck=le(Br,XB);var wk;function YB(r){wk=r.wasm.cwrap(oa,null,["number","number","number","number","number","number","number"])}function QB(r){let{backend:e,inputs:t,attrs:n}=r,{varianceEpsilon:o}=n,{x:s,mean:i,variance:u,offset:l,scale:a}=t,c=e.dataIdMap.get(s.dataId).id,p=e.dataIdMap.get(i.dataId).id,m=e.dataIdMap.get(u.dataId).id,d=l!=null?e.dataIdMap.get(l.dataId).id:0,f=a!=null?e.dataIdMap.get(a.dataId).id:0,h=e.makeOutput(s.shape,s.dtype);if(b.sizeFromShape(s.shape)===0)return h;let g=e.dataIdMap.get(h.dataId).id;return wk(c,p,m,d,f,o,g),h}var Ik={kernelName:oa,backendName:"wasm",setupFunc:YB,kernelFunc:QB};var vk;function ZB(r){vk=r.wasm.cwrap(Kr,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function JB(r){let{inputs:e,attrs:t,backend:n}=r,{x:o,filter:s,bias:i,preluActivationWeights:u}=e,{strides:l,pad:a,dilations:c,dataFormat:p,dimRoundingMode:m,activation:d,leakyreluAlpha:f}=t,h=C.computeConv2DInfo(o.shape,s.shape,l,c,a,m),g=sn[d];if(g==null)throw new Error(`${d} activation not yet supported for FusedConv2D in the wasm backend.`);let x=n.dataIdMap.get(o.dataId).id,y=n.dataIdMap.get(s.dataId).id,w=h.outChannels,I=0;if(i!=null){let Be=n.dataIdMap.get(i.dataId);if(Be.shape.length!==1)throw new Error(`FusedConv2D only supports rank-1 bias but got rank ${Be.shape.length}.`);if(Be.shape[0]!==w)throw new Error(`FusedConv2D bias shape (${Be.shape}) does not match the number of output channels (${w})`);I=Be.id}let S=h.filterHeight,k=h.filterWidth,R=h.padInfo.top,A=h.padInfo.right,D=h.padInfo.bottom,P=h.padInfo.left,L=h.dilationHeight,V=h.dilationWidth,Z=h.strideHeight,oe=h.strideWidth,ue=h.inChannels,he=h.padInfo.type==="SAME"?1:0,ne=h.batchSize,ge=h.inHeight,Fe=h.inWidth;if(p!=="NHWC")throw new Error(`wasm backend FusedConv2D does not support dataFormat:'${p}'. Please use 'NHWC'.`);let Ve=n.makeOutput(h.outShape,"float32"),st=n.dataIdMap.get(Ve.dataId).id,Me=u==null?0:n.dataIdMap.get(u.dataId).id;return vk(x,ne,ge,Fe,y,S,k,I,R,A,D,P,he,L,V,Z,oe,ue,w,g,Me,f||0,st),Ve}var Sk={kernelName:Kr,backendName:"wasm",setupFunc:ZB,kernelFunc:JB};var _k;function eL(r){_k=r.wasm.cwrap(qr,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function tL(r){let{inputs:e,attrs:t,backend:n}=r,{x:o,filter:s,bias:i,preluActivationWeights:u}=e,{strides:l,pad:a,dilations:c,dataFormat:p,dimRoundingMode:m,activation:d,leakyreluAlpha:f}=t,h=C.computeConv2DInfo(o.shape,s.shape,l,c,a,m,!0),g=sn[d];if(g==null)throw new Error(`${d} activation not yet supported for FusedDepthwiseConv2D in the wasm backend.`);let x=n.dataIdMap.get(o.dataId).id,y=n.dataIdMap.get(s.dataId).id,w=h.outChannels,I=0;if(i!=null){let Be=n.dataIdMap.get(i.dataId);if(Be.shape.length!==1)throw new Error(`FusedDepthwiseConv2D only supports rank-1 bias but got rank ${Be.shape.length}.`);if(Be.shape[0]!==w)throw new Error(`FusedDepthwiseConv2D bias shape (${Be.shape}) does not match the number of output channels (${w})`);I=Be.id}let S=h.filterHeight,k=h.filterWidth,R=h.padInfo.top,A=h.padInfo.right,D=h.padInfo.bottom,P=h.padInfo.left,L=h.dilationHeight,V=h.dilationWidth,Z=h.strideHeight,oe=h.strideWidth,ue=h.inChannels,he=h.padInfo.type==="SAME"?1:0,ne=h.batchSize,ge=h.inHeight,Fe=h.inWidth;if(p!=="NHWC")throw new Error(`wasm backend FusedDepthwiseConv2D does not support dataFormat:'${p}'. Please use 'NHWC'.`);let Ve=n.makeOutput(h.outShape,"float32"),st=n.dataIdMap.get(Ve.dataId).id,Me=u==null?0:n.dataIdMap.get(u.dataId).id;return _k(x,ne,ge,Fe,y,S,k,I,R,A,D,P,he,L,V,Z,oe,ue,w,g,Me,f||0,st),Ve}var kk={kernelName:qr,backendName:"wasm",setupFunc:eL,kernelFunc:tL};var Tk;function rL(r){Tk=r.wasm.cwrap(sa,null,["number","number","number","number","number","number","array","number"])}function nL(r){let{backend:e,inputs:t}=r,{params:n,indices:o}=t,[s,i,u,l]=Dl.prepareAndValidate(n,o),a=e.makeOutput(s,n.dtype);if(i===0)return a;let c=o.shape,p=c[c.length-1],d=e.dataIdMap.get(n.dataId).id,h=e.dataIdMap.get(o.dataId).id,g=new Uint8Array(new Int32Array(l).buffer),x=e.dataIdMap.get(a.dataId).id;return Tk(d,q[n.dtype],h,i,p,u,g,x),a}var Ek={kernelName:sa,backendName:"wasm",setupFunc:rL,kernelFunc:nL};var Nk;function oL(r){Nk=r.wasm.cwrap("Gather",null,["number","number","array","number","number","number","array","number"])}function sL(r){let{backend:e,inputs:t,attrs:n}=r,{x:o,indices:s}=t,{axis:i,batchDims:u}=n,l=b.parseAxisParam(i,o.shape)[0],a=e.readSync(s.dataId),c=o.shape[l];for(let D=0;D<a.length;++D){let P=a[D];b.assert(P<=c-1&&P>=0,()=>`GatherV2: the index value ${P} is not in [0, ${c-1}]`)}let p=C.segment_util.collectGatherOpShapeInfo(o,s,l,u),m=Oe({inputs:{x:o},attrs:{shape:[p.batchSize,p.outerSize,p.dimSize,p.sliceSize]},backend:e}),d=b.sizeFromShape(s.shape),f=Oe({inputs:{x:s},attrs:{shape:[p.batchSize,d/p.batchSize]},backend:e}),h=[p.batchSize,p.outerSize,d/p.batchSize,p.sliceSize],g=e.makeOutput(h,o.dtype);if(b.sizeFromShape(o.shape)===0)return g;let x=m.shape.length-1,w=e.dataIdMap.get(m.dataId).id,S=e.dataIdMap.get(f.dataId).id,k=e.dataIdMap.get(g.dataId).id,R=new Uint8Array(new Int32Array(b.computeStrides(m.shape)).buffer),A=new Uint8Array(new Int32Array(b.computeStrides(h)).buffer);return Nk(w,q[o.dtype],R,x,S,p.batchSize,A,k),e.disposeData(m.dataId),e.disposeData(f.dataId),g.shape=p.outputShape,g}var Rk={kernelName:Su,backendName:"wasm",setupFunc:oL,kernelFunc:sL};var aL=!1,Ak=le(Lr,aL,"bool");var iL=!1,$k=le(Mo,iL,"bool");var Fk=z(_u,"bool");var Dk=z(ku,"bool");var Mk=z(Tu,"bool");var Pk;function uL(r){Pk=r.wasm.cwrap(vn,null,["number","number","number","number"])}function lL(r){let{inputs:{x:e},attrs:{alpha:t},backend:n}=r,o=n.dataIdMap.get(e.dataId).id,s=n.makeOutput(e.shape,"float32");if(b.sizeFromShape(e.shape)!==0){let i=n.dataIdMap.get(s.dataId).id;Pk(o,q[e.dtype],t,i)}return s}var Ok={kernelName:vn,backendName:"wasm",setupFunc:uL,kernelFunc:lL};var cL=!1,Bk=le(Po,cL,"bool");var pL=!1,Lk=le(Ur,pL,"bool");var Uk;function mL(r){Uk=r.wasm.cwrap(aa,null,["number","number","number","number"])}function dL(r){let{attrs:e,backend:t}=r,{start:n,stop:o,num:s}=e,i=Math.floor(s),u=t.makeOutput([i],"float32");return Uk(t.dataIdMap.get(u.dataId).id,n,o,i),u}var Wk={kernelName:aa,backendName:"wasm",setupFunc:mL,kernelFunc:dL};var Vk=z("Log");var Gk=z(Eu);var fL=!1,zk=le(Nu,fL,"bool");var Hk=z(Ru);var hL=!1,Kk=le(Au,hL,"bool");var gL=!1,qk=le(Sx,gL,"bool");var jk;function xL(r){jk=r.wasm.cwrap("LRN",null,["number","number","number","number","number","number","number"])}function bL(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{depthRadius:s,bias:i,alpha:u,beta:l}=n;if(o.dtype!=="float32")throw new Error("LRN error: x must have dtype float32");let a=t.makeOutput(o.shape,o.dtype);return jk(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(a.dataId).id,o.shape[3],s,i,u,l),a}var Xk={kernelName:"LRN",backendName:"wasm",setupFunc:xL,kernelFunc:bL};var Yk;function yL(r){Yk=r.wasm.cwrap(ia,null,["number","number","number","number","number","number","number","number","number"])}function CL(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,y:s,dy:i}=e,{depthRadius:u,bias:l,alpha:a,beta:c}=n;if(o.dtype!=="float32"||s.dtype!=="float32"||i.dtype!=="float32")throw new Error("LRNGrad error: x, y, and dy must have dtype float32");let p=t.makeOutput(o.shape,o.dtype);return Yk(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(i.dataId).id,t.dataIdMap.get(p.dataId).id,i.shape[3],u,l,a,c),p}var Qk={kernelName:ia,backendName:"wasm",setupFunc:yL,kernelFunc:CL};var Zk;function wL(r){Zk=r.wasm.cwrap("Max",null,["number","number","number","number"])}function IL(r){let{backend:e,inputs:t,attrs:n}=r,{reductionIndices:o,keepDims:s}=n,{x:i}=t,l=e.dataIdMap.get(i.dataId).id,a=i,{transposed:c,axes:p,originalAxes:m,inputWasTransposed:d}=ut(i,o,e);if(d){let w=e.dataIdMap.get(c.dataId).id;a=c,l=w}let f=a.shape.length;C.assertAxesAreInnerMostDims("max",p,f);let[h,g]=C.computeOutAndReduceShapes(a.shape,p),x=b.sizeFromShape(g),y=e.makeOutput(h,i.dtype);if(b.sizeFromShape(a.shape)!==0){let w=e.dataIdMap.get(y.dataId).id;Zk(l,q[i.dtype],x,w)}if(d&&e.disposeData(c.dataId),s){let w=C.expandShapeToKeepDim(y.shape,m);y.shape=w}return y}var Jk={kernelName:"Max",backendName:"wasm",setupFunc:wL,kernelFunc:IL};var vL=!1,e1=le(Wr,vL);var t1;function SL(r){t1=r.wasm.cwrap(ua,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function _L(r){let{inputs:e,attrs:t,backend:n}=r,o=e.x,s=n.dataIdMap.get(o.dataId).id;b.assert(o.dtype==="float32",()=>`Error in MaxPool: only float32 input is supported. Got ${o.dtype}.`);let{filterSize:i,strides:u,pad:l,dimRoundingMode:a}=t,c=C.computePool2DInfo(o.shape,i,u,1,l,a),p=c.filterHeight,m=c.filterWidth,d=c.padInfo.top,f=c.padInfo.right,h=c.padInfo.bottom,g=c.padInfo.left,x=c.dilationHeight,y=c.dilationWidth,w=c.strideHeight,I=c.strideWidth,S=c.inChannels,k=c.outChannels;if(c.dataFormat!=="channelsLast")throw new Error(`wasm backend does not support dataFormat:'${c.dataFormat}'. Please use 'channelsLast'.`);let R=n.makeOutput(c.outShape,"float32"),A=n.dataIdMap.get(R.dataId).id;return t1(s,o.shape[0],o.shape[1],o.shape[2],p,m,d,f,h,g,x,y,w,I,S,k,A),R}var r1={kernelName:ua,backendName:"wasm",setupFunc:SL,kernelFunc:_L};var n1;function kL(r){n1=r.wasm.cwrap("MaxPool3D",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function TL(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:i,pad:u,dimRoundingMode:l,dataFormat:a}=n,c=C.computePool3DInfo(o.shape,s,i,1,u,l,a),p=t.makeOutput(c.outShape,o.dtype);return n1(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(p.dataId).id,c.batchSize,c.inChannels,c.inDepth,c.inHeight,c.inWidth,c.outDepth,c.outHeight,c.outWidth,c.strideDepth,c.strideHeight,c.strideWidth,c.dilationDepth,c.dilationHeight,c.dilationWidth,c.effectiveFilterDepth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.front,c.padInfo.top,c.padInfo.left),p}var o1={kernelName:Fu,backendName:"wasm",setupFunc:kL,kernelFunc:TL};var s1;function EL(r){s1=r.wasm.cwrap("MaxPool3DGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function NL(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,{filterSize:i,strides:u,pad:l,dimRoundingMode:a}=n,c=C.computePool3DInfo(s.shape,i,u,1,l,a),p=t.makeOutput(s.shape,s.dtype);return s1(t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(p.dataId).id,c.batchSize,c.inChannels,c.inDepth,c.inHeight,c.inWidth,c.outDepth,c.outHeight,c.outWidth,c.strideDepth,c.strideHeight,c.strideWidth,c.dilationDepth,c.dilationHeight,c.dilationWidth,c.effectiveFilterDepth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.front,c.padInfo.top,c.padInfo.left),p}var a1={kernelName:Du,backendName:"wasm",setupFunc:EL,kernelFunc:NL};var i1;function RL(r){i1=r.wasm.cwrap("MaxPoolGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function AL(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,{filterSize:i,strides:u,pad:l,dimRoundingMode:a}=n,c=C.computePool2DInfo(s.shape,i,u,1,l,a),p=t.makeOutput(s.shape,s.dtype);return i1(t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(p.dataId).id,c.batchSize,c.inChannels,c.inHeight,c.inWidth,c.outHeight,c.outWidth,c.strideHeight,c.strideWidth,c.dilationHeight,c.dilationWidth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.top,c.padInfo.left),p}var u1={kernelName:$u,backendName:"wasm",setupFunc:RL,kernelFunc:AL};var l1;function $L(r){l1=r.wasm.cwrap("MaxPoolWithArgmax",null,["number","number","number","number","boolean","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function FL(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:i,pad:u,includeBatchInIndex:l}=n;b.assert(o.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${o.shape.length}.`);let a=[1,1];b.assert(C.eitherStridesOrDilationsAreOne(i,a),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${a}'`);let c=C.computePool2DInfo(o.shape,s,i,[1,1],u),p=t.makeOutput(c.outShape,o.dtype),m=t.makeOutput(c.outShape,"int32");return l1(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(p.dataId).id,t.dataIdMap.get(m.dataId).id,q[o.dtype],l,c.batchSize,c.inChannels,c.inHeight,c.inWidth,c.outHeight,c.outWidth,c.strideHeight,c.strideWidth,c.dilationHeight,c.dilationWidth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.top,c.padInfo.left),[p,m]}var c1={kernelName:Mu,backendName:"wasm",setupFunc:$L,kernelFunc:FL};var p1;function DL(r){p1=r.wasm.cwrap(Sn,null,["number, number, number"])}function ML(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:i}=t,u=e.dataIdMap.get(i.dataId).id,l=u,a=i,{transposed:c,axes:p,originalAxes:m,inputWasTransposed:d}=ut(i,o,e),f=p;if(d){let I=e.dataIdMap.get(c.dataId).id;I!==u&&(a=c,l=I,f=C.getInnerMostAxes(f.length,a.shape.length))}C.assertAxesAreInnerMostDims("mean",f,a.shape.length);let[h,g]=C.computeOutAndReduceShapes(a.shape,f),x=b.sizeFromShape(g),y=a;a.dtype!=="float32"&&(y=xt({backend:e,inputs:{x:a},attrs:{dtype:"float32"}}),l=e.dataIdMap.get(y.dataId).id);let w=e.makeOutput(h,"float32");if(b.sizeFromShape(a.shape)!==0){let I=e.dataIdMap.get(w.dataId).id;p1(l,x,I)}if(d&&e.disposeData(c.dataId),s){let I=C.expandShapeToKeepDim(w.shape,m);w.shape=I}return a.dtype!=="float32"&&e.disposeData(y.dataId),w}var m1={kernelName:Sn,backendName:"wasm",setupFunc:DL,kernelFunc:ML};var d1;function PL(r){d1=r.wasm.cwrap("Min",null,["number","number","number","number"])}function OL(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:i}=t,u=e.dataIdMap.get(i.dataId).id,l=u,a=i,{transposed:c,axes:p,originalAxes:m,inputWasTransposed:d}=ut(i,o,e);if(d){let w=e.dataIdMap.get(c.dataId).id;w!==u&&(a=c,l=w)}let f=a.shape.length;C.assertAxesAreInnerMostDims("min",p,f);let[h,g]=C.computeOutAndReduceShapes(a.shape,p),x=b.sizeFromShape(g),y=e.makeOutput(h,a.dtype);if(b.sizeFromShape(a.shape)!==0){let w=e.dataIdMap.get(y.dataId).id;d1(l,q[i.dtype],x,w)}if(d&&e.disposeData(c.dataId),s){let w=C.expandShapeToKeepDim(y.shape,m);y.shape=w}return y}var f1={kernelName:"Min",backendName:"wasm",setupFunc:PL,kernelFunc:OL};var BL=!1,h1=le(Oo,BL);var Gg;(function(r){r[r.reflect=0]="reflect",r[r.symmetric=1]="symmetric"})(Gg||(Gg={}));var g1;function LL(r){g1=r.wasm.cwrap(la,null,["number","array","number","number","array","array","number","number"])}function UL(r){let{inputs:{x:e},backend:t,attrs:{paddings:n,mode:o}}=r,s=n.map((f,h)=>f[0]+e.shape[h]+f[1]),i=t.dataIdMap.get(e.dataId).id,u=t.makeOutput(s,e.dtype),l=t.dataIdMap.get(u.dataId).id,a=new Uint8Array(new Int32Array(e.shape).buffer),c=n.map(f=>f[0]),p=n.map(f=>f[1]),m=new Uint8Array(new Int32Array(c).buffer),d=new Uint8Array(new Int32Array(p).buffer);return g1(i,a,e.shape.length,q[e.dtype],m,d,Gg[o],l),u}var x1={kernelName:la,backendName:"wasm",kernelFunc:UL,setupFunc:LL};var b1;function WL(r){b1=r.wasm.cwrap($n,null,["number","number","number","number"])}function zg(r){let{backend:e,inputs:{logits:t},attrs:{dim:n}}=r,o=e.dataIdMap.get(t.dataId).id,s=e.makeOutput(t.shape,t.dtype),i=e.dataIdMap.get(s.dataId).id,u=t.shape[n],l=b.sizeFromShape(t.shape)/u;return b.sizeFromShape(s.shape)===0||b1(o,i,u,l),s}var y1={kernelName:$n,backendName:"wasm",setupFunc:WL,kernelFunc:zg};var C1;function VL(r){C1=r.wasm.cwrap(ca,null,["number","number","number","number","number","number"])}function GL(r){let{inputs:e,backend:t,attrs:n}=r,{logits:o}=e,{numSamples:s,seed:i,normalized:u}=n;if(o.dtype!=="float32")throw new Error(`Tensor logits must have dtype float32, got ${o.dtype}`);let l=u?o:zg({inputs:{logits:o},backend:t,attrs:{dim:o.shape.length-1}}),[a,c]=l.shape,p=t.makeOutput([a,s],"int32");return C1(t.dataIdMap.get(l.dataId).id,a,c,s,i,t.dataIdMap.get(p.dataId).id),u||t.disposeData(l.dataId),p}var w1={kernelName:ca,backendName:"wasm",setupFunc:VL,kernelFunc:GL};var I1=le("Mod",!0);var zL=!0,v1=le(Vr,zL);var S1=z("Neg");function Fs(r,e){let t=new Int32Array(r.wasm.HEAPU8.buffer,e,4),n=t[0],o=t[1],s=t[2],i=t[3];return r.wasm._free(e),{pSelectedIndices:n,selectedSize:o,pSelectedScores:s,pValidOutputs:i}}var _1;function HL(r){_1=r.wasm.cwrap(_n,"number",["number","number","number","number","number"])}function KL(r){let{backend:e,inputs:t,attrs:n}=r,{iouThreshold:o,maxOutputSize:s,scoreThreshold:i}=n,{boxes:u,scores:l}=t,a=e.dataIdMap.get(u.dataId).id,c=e.dataIdMap.get(l.dataId).id,p=_1(a,c,s,o,i),{pSelectedIndices:m,selectedSize:d,pSelectedScores:f,pValidOutputs:h}=Fs(e,p);return e.wasm._free(f),e.wasm._free(h),e.makeOutput([d],"int32",m)}var k1={kernelName:_n,backendName:"wasm",setupFunc:HL,kernelFunc:KL};var T1;function qL(r){T1=r.wasm.cwrap(kn,"number",["number","number","number","number","number","bool"])}function jL(r){let{backend:e,inputs:t,attrs:n}=r,{iouThreshold:o,maxOutputSize:s,scoreThreshold:i,padToMaxOutputSize:u}=n,{boxes:l,scores:a}=t,c=e.dataIdMap.get(l.dataId).id,p=e.dataIdMap.get(a.dataId).id,m=T1(c,p,s,o,i,u),{pSelectedIndices:d,selectedSize:f,pSelectedScores:h,pValidOutputs:g}=Fs(e,m);e.wasm._free(h);let x=e.makeOutput([f],"int32",d),y=e.makeOutput([],"int32",g);return[x,y]}var E1={kernelName:kn,backendName:"wasm",setupFunc:qL,kernelFunc:jL};var N1;function XL(r){N1=r.wasm.cwrap(Tn,"number",["number","number","number","number","number","number"])}function YL(r){let{backend:e,inputs:t,attrs:n}=r,{iouThreshold:o,maxOutputSize:s,scoreThreshold:i,softNmsSigma:u}=n,{boxes:l,scores:a}=t,c=e.dataIdMap.get(l.dataId).id,p=e.dataIdMap.get(a.dataId).id,m=N1(c,p,s,o,i,u),{pSelectedIndices:d,selectedSize:f,pSelectedScores:h,pValidOutputs:g}=Fs(e,m);e.wasm._free(g);let x=e.makeOutput([f],"int32",d),y=e.makeOutput([f],"float32",h);return[x,y]}var R1={kernelName:Tn,backendName:"wasm",setupFunc:XL,kernelFunc:YL};var QL=!1,A1=le(Bo,QL,"bool");var $1;function ZL(r){$1=r.wasm.cwrap(pa,null,["number","number","number","number","number"])}function JL(r){let{inputs:e,backend:t,attrs:n}=r,{indices:o}=e,{dtype:s,depth:i,onValue:u,offValue:l}=n,a=t.makeOutput([...o.shape,i],s),c=t.dataIdMap.get(a.dataId).id,m=t.dataIdMap.get(o.dataId).id;return $1(m,i,u,l,c),a}var F1={kernelName:pa,backendName:"wasm",setupFunc:ZL,kernelFunc:JL};function e3(r){let{inputs:{x:e},backend:t}=r,n=t.makeOutput(e.shape,e.dtype);return t.typedArrayFromHeap(n).fill(1),n}var D1={kernelName:Pu,backendName:"wasm",kernelFunc:e3};function t3(r){let{inputs:e,backend:t,attrs:n}=r,{axis:o}=n;if(e.length===1)return $p({inputs:{input:e[0]},backend:t,attrs:{dim:o}});let s=e[0].shape,i=e[0].dtype;e.forEach(c=>{b.assertShapesMatch(s,c.shape,"All tensors passed to stack must have matching shapes"),b.assert(i===c.dtype,()=>"All tensors passed to stack must have matching dtypes")});let u=[],l=e.map(c=>{let p=$p({inputs:{input:c},backend:t,attrs:{dim:o}});return u.push(p),p}),a=Ug({inputs:l,backend:t,attrs:{axis:o}});return u.forEach(c=>t.disposeData(c.dataId)),a}var M1={kernelName:Ou,backendName:"wasm",kernelFunc:t3};var P1;function r3(r){P1=r.wasm.cwrap(ma,null,["number","array","number","number","array","array","number","number"])}function n3(r){let{inputs:{x:e},backend:t,attrs:{paddings:n,constantValue:o}}=r,s=n.map((h,g)=>h[0]+e.shape[g]+h[1]);if(b.sizeFromShape(e.shape)===0)return Vg({backend:t,attrs:{shape:s,value:o,dtype:e.dtype}});let i=t.dataIdMap.get(e.dataId).id,u=t.makeOutput(s,e.dtype),a=t.dataIdMap.get(u.dataId).id,c=new Uint8Array(new Int32Array(e.shape).buffer),p=n.map(h=>h[0]),m=n.map(h=>h[1]),d=new Uint8Array(new Int32Array(p).buffer),f=new Uint8Array(new Int32Array(m).buffer);return P1(i,c,e.shape.length,q[e.dtype],d,f,o,a),u}var Fp={kernelName:ma,backendName:"wasm",kernelFunc:n3,setupFunc:r3};var o3=!1,O1=le("Pow",o3);var B1;function s3(r){B1=r.wasm.cwrap(En,null,["number","number","number"])}function a3(r){let{inputs:e,backend:t}=r,{x:n,alpha:o}=e,s=t.dataIdMap.get(n.dataId).id,i=t.dataIdMap.get(o.dataId).id,u=s,l=n,a=l;l.dtype!=="float32"&&(a=xt({backend:t,inputs:{x:n},attrs:{dtype:"float32"}}),u=t.dataIdMap.get(a.dataId).id);let c=t.makeOutput(n.shape,"float32"),p=t.dataIdMap.get(c.dataId).id;return B1(u,i,p),l.dtype!=="float32"&&t.disposeData(a.dataId),c}var L1={kernelName:En,backendName:"wasm",setupFunc:s3,kernelFunc:a3};var U1;function i3(r){U1=r.wasm.cwrap(Lo,null,["number","number","number","number"])}function u3(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:i}=t,u=e.dataIdMap.get(i.dataId).id,l=u,a=i,{transposed:c,axes:p,originalAxes:m,inputWasTransposed:d}=ut(i,o,e),f=p;if(d){let w=e.dataIdMap.get(c.dataId).id;w!==u&&(a=c,l=w,f=C.getInnerMostAxes(f.length,a.shape.length))}C.assertAxesAreInnerMostDims("prod",f,a.shape.length);let[h,g]=C.computeOutAndReduceShapes(a.shape,f),x=b.sizeFromShape(g),y=e.makeOutput(h,a.dtype);if(b.sizeFromShape(a.shape)!==0){let w=e.dataIdMap.get(y.dataId).id;U1(l,x,q[y.dtype],w)}if(d&&e.disposeData(c.dataId),s){let w=C.expandShapeToKeepDim(y.shape,m);y.shape=w}return y}var W1={kernelName:Lo,backendName:"wasm",setupFunc:i3,kernelFunc:u3};var l3=r=>{let{backend:e,attrs:t}=r,{start:n,stop:o,step:s,dtype:i}=t,u=Ya(n,o,s,i),l=e.makeOutput([u.length],i);return e.typedArrayFromHeap(l).set(u),l},V1={kernelName:Uo,backendName:"wasm",kernelFunc:l3};var c3=!0,G1=le(No,c3);var z1=z(Bu);var H1=z(Wo);var K1=z(Go);var q1;function p3(r){q1=r.wasm.cwrap(Rn,null,["number","number","number","number","number","number","number","number","number","number"])}function m3(r){let{backend:e,inputs:t,attrs:n}=r,{images:o}=t,{alignCorners:s,halfPixelCenters:i,size:u}=n,[l,a]=u,[c,p,m,d]=o.shape,f=[c,l,a,d],h=e.dataIdMap.get(o.dataId),g;h.dtype!=="float32"&&(g=xt({backend:e,inputs:{x:o},attrs:{dtype:"float32"}}),h=e.dataIdMap.get(g.dataId));let x=h.id,y=e.makeOutput(f,"float32");if(b.sizeFromShape(o.shape)===0)return y;let w=e.dataIdMap.get(y.dataId).id;return q1(x,c,p,m,d,l,a,s?1:0,i?1:0,w),g!=null&&e.disposeData(g.dataId),y}var j1={kernelName:Rn,backendName:"wasm",setupFunc:p3,kernelFunc:m3};var X1;function d3(r){X1=r.wasm.cwrap(fa,null,["number","number","number","array","array","boolean"])}function f3(r){let{inputs:e,backend:t,attrs:n}=r,{images:o,dy:s}=e,{alignCorners:i}=n,u=t.makeOutput(o.shape,"float32"),l=t.dataIdMap.get(o.dataId),a;return l.dtype!=="float32"&&(a=xt({backend:t,inputs:{x:o},attrs:{dtype:"float32"}}),l=t.dataIdMap.get(a.dataId)),X1(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(u.dataId).id,new Uint8Array(new Int32Array(o.shape).buffer),new Uint8Array(new Int32Array(s.shape).buffer),i),a!=null&&t.disposeData(a.dataId),u}var Y1={kernelName:fa,backendName:"wasm",setupFunc:d3,kernelFunc:f3};var Q1;function h3(r){Q1=r.wasm.cwrap(Nn,null,["number","number","number","number","number","number","number","number","number","number"])}function g3(r){let{backend:e,inputs:t,attrs:n}=r,{images:o}=t,{alignCorners:s,halfPixelCenters:i,size:u}=n,[l,a]=u,[c,p,m,d]=o.shape,f=[c,l,a,d],h=e.makeOutput(f,"float32");if(b.sizeFromShape(o.shape)===0)return h;let g=e.dataIdMap.get(o.dataId),x;g.dtype!=="float32"&&(x=xt({backend:e,inputs:{x:o},attrs:{dtype:"float32"}}),g=e.dataIdMap.get(x.dataId));let y=g.id,w=e.dataIdMap.get(h.dataId).id;return Q1(y,c,p,m,d,l,a,s?1:0,i?1:0,w),x!=null&&e.disposeData(x.dataId),h}var Z1={kernelName:Nn,backendName:"wasm",setupFunc:h3,kernelFunc:g3};var J1;function x3(r){J1=r.wasm.cwrap(da,null,["number","number","number","array","array","boolean"])}function b3(r){let{inputs:e,backend:t,attrs:n}=r,{images:o,dy:s}=e,{alignCorners:i}=n,u=t.makeOutput(o.shape,"float32"),l=t.dataIdMap.get(o.dataId),a;return l.dtype!=="float32"&&(a=xt({backend:t,inputs:{x:o},attrs:{dtype:"float32"}}),l=t.dataIdMap.get(a.dataId)),J1(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(u.dataId).id,new Uint8Array(new Int32Array(o.shape).buffer),new Uint8Array(new Int32Array(s.shape).buffer),i),a!=null&&t.disposeData(a.dataId),u}var eT={kernelName:da,backendName:"wasm",setupFunc:x3,kernelFunc:b3};var tT;function y3(r){tT=r.wasm.cwrap(ha,null,["number","array","number","array","number","number"])}function C3(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{dims:s}=n,i=b.parseAxisParam(s,o.shape);if(o.shape.length===0)return uo({inputs:{x:o},backend:t});let u=t.makeOutput(o.shape,o.dtype),l=t.dataIdMap.get(o.dataId).id,a=t.dataIdMap.get(u.dataId).id,c=new Uint8Array(new Int32Array(i).buffer),p=new Uint8Array(new Int32Array(o.shape).buffer);tT(l,c,i.length,p,o.shape.length,a);let m=Oe({inputs:{x:u},attrs:{shape:o.shape},backend:t});return t.disposeData(u.dataId),m}var rT={kernelName:ha,backendName:"wasm",kernelFunc:C3,setupFunc:y3};var nT;function w3(r){nT=r.wasm.cwrap(Mn,null,["number","number","number","number","number","number","number","number","array","number","number"])}function I3(r){let{inputs:e,backend:t,attrs:n}=r,{image:o}=e,{radians:s,fillValue:i,center:u}=n,l=t.makeOutput(o.shape,o.dtype),a=t.dataIdMap.get(o.dataId).id,c=t.dataIdMap.get(l.dataId).id,[p,m,d,f]=o.shape,[h,g]=C.getImageCenter(u,m,d),x=i===0,y=255,w=typeof i=="number"?[i,i,i,x?0:y]:[...i,y],I=new Uint8Array(new Int32Array(w).buffer);return nT(a,p,m,d,f,s,h,g,I,w.length,c),l}var oT={kernelName:Mn,backendName:"wasm",kernelFunc:I3,setupFunc:w3};var sT=z(zo);var aT=z(Ho);var iT;function v3(r){iT=r.wasm.cwrap(ga,null,["number","number","number","number","number","number","array","number","number"])}function S3(r){let{backend:e,inputs:t,attrs:n}=r,{indices:o,updates:s}=t,{shape:i}=n,u=e.makeOutput(i,s.dtype);if(b.sizeFromShape(i)===0)return u;let{sliceRank:l,numUpdates:a,sliceSize:c,strides:p,outputSize:m}=cs.calculateShapes(s,o,i),f=e.dataIdMap.get(o.dataId).id,g=e.dataIdMap.get(s.dataId).id,x=new Uint8Array(new Int32Array(p).buffer),y=e.dataIdMap.get(u.dataId).id;return iT(f,g,q[s.dtype],l,a,c,x,m,y),u}var uT={kernelName:ga,backendName:"wasm",setupFunc:v3,kernelFunc:S3};var lT;function _3(r){lT=r.wasm.cwrap(ba,null,["number","number","number","number","number","number","bool","number"])}function k3(r){let{inputs:e,backend:t,attrs:n}=r,{sortedSequence:o,values:s}=e,{side:i}=n;if(o.dtype!==s.dtype)throw new Error(`SearchSorted error: sorted_sequence must have the same dtype as values. Got ${o.dtype} and ${s.dtype}`);let u=t.makeOutput(s.shape,"int32");function l(a){return t.dataIdMap.get(a.dataId).id}return lT(l(o),l(s),o.shape[0],o.shape[1],s.shape[1],q[o.dtype],i==="left",l(u)),u}var cT={kernelName:ba,backendName:"wasm",setupFunc:_3,kernelFunc:k3};var pT;function T3(r){pT=r.wasm.cwrap("SelectV2",null,["number","number","number","number","number"])}function E3(r){let{inputs:e,backend:t}=r,{condition:n,t:o,e:s}=e,i=t.dataIdMap.get(n.dataId).id,u=t.dataIdMap.get(o.dataId).id,l=t.dataIdMap.get(s.dataId).id,a=t.makeOutput(o.shape,o.dtype),c=t.dataIdMap.get(a.dataId).id,p=n.shape.length,m=o.shape.length,d=p===0||p>1||m===1?1:b.sizeFromShape(o.shape.slice(1));return pT(i,u,l,d,c),a}var mT={kernelName:Ko,backendName:"wasm",kernelFunc:E3,setupFunc:T3};var dT=z(Lu);var fT;function N3(r){fT=r.wasm.cwrap(Gr,null,["number","number"])}function R3(r){let{backend:e,inputs:{x:t}}=r,n=e.dataIdMap.get(t.dataId).id,o=e.makeOutput(t.shape,t.dtype),s=e.dataIdMap.get(o.dataId).id;return b.sizeFromShape(o.shape)===0||fT(n,s),o}var hT={kernelName:"Sigmoid",backendName:"wasm",setupFunc:N3,kernelFunc:R3};var gT=z(Wu);var xT=z("Sin");var bT=z(Uu);var yT=z(Vu);function A3(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockShape:s,paddings:i}=n,u=b.sizeFromShape(s),l=[[0,0]];l.push(...i);for(let k=1+s.length;k<o.shape.length;++k)l.push([0,0]);let a=Fp.kernelFunc({inputs:{x:o},backend:t,attrs:{paddings:l,constantValue:0}}),c=C.getReshaped(a.shape,s,u,!1),p=C.getPermuted(c.length,s.length,!1),m=C.getReshapedPermuted(a.shape,s,u,!1),h=Oe({inputs:{x:a},backend:t,attrs:{shape:c}}),y=Mt({inputs:{x:h},backend:t,attrs:{perm:p}}),S=Oe({inputs:{x:y},backend:t,attrs:{shape:m}});return t.disposeData(a.dataId),t.disposeData(h.dataId),t.disposeData(y.dataId),S}var CT={kernelName:Gu,backendName:"wasm",kernelFunc:A3};var wT;function $3(r){wT=r.wasm.cwrap("SparseFillEmptyRows","number",["number","number","number","number","number","number","number","number","number","number","number","number"])}function F3(r){let{backend:e,inputs:t}=r,{indices:n,values:o,denseShape:s,defaultValue:i}=t,u=n.shape[0],l=n.shape[1],a=e.readSync(s.dataId)[0],c=[u+a,l],p=e.dataIdMap.get(n.dataId).id,m=e.dataIdMap.get(o.dataId).id,d=e.dataIdMap.get(i.dataId).id,f=e.makeOutput(c,n.dtype),h=e.dataIdMap.get(f.dataId).id,g=e.makeOutput(c.slice(0,1),o.dtype),x=e.dataIdMap.get(g.dataId).id,y=e.makeOutput([a],"bool"),w=e.dataIdMap.get(y.dataId).id,I=e.makeOutput([u],n.dtype),S=e.dataIdMap.get(I.dataId).id,k=e.makeOutput([4],"int32"),R=e.dataIdMap.get(k.dataId).id,A=wT(p,m,q[o.dtype],u,a,l,d,h,x,w,S,R),D=e.readSync(k.dataId),P;switch(D[0]){case 1:{P=C.getSparseFillEmptyRowsIndicesDenseShapeMismatch(D[1]);break}case 2:{P=C.getSparseFillEmptyRowsNegativeIndexErrorMessage(D[1],D[2]);break}case 3:P=C.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(D[1],D[2],D[3]);break;default:P=""}if(e.disposeData(k.dataId),P)throw e.disposeData(f.dataId),e.disposeData(g.dataId),e.disposeData(y.dataId),e.disposeData(I.dataId),new Error(P);let L=f,V=g;return A!==c[0]&&(L=zt({inputs:{x:f},attrs:{begin:0,size:[A,l]},backend:e}),V=zt({inputs:{x:g},attrs:{begin:0,size:A},backend:e}),e.disposeData(f.dataId),e.disposeData(g.dataId)),[L,V,y,I]}var IT={kernelName:zu,backendName:"wasm",setupFunc:$3,kernelFunc:F3};var vT;function D3(r){vT=r.wasm.cwrap(ya,null,["number","number","number","number","number","number","number"])}function M3(r){let{backend:e,inputs:t}=r,{inputIndices:n,inputShape:o,newShape:s}=t;if(n.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${n.shape}`);if(o.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${o.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let i=e.dataIdMap.get(n.dataId).id,u=e.dataIdMap.get(o.dataId).id,l=e.dataIdMap.get(s.dataId).id,a=n.shape[0],c=b.sizeFromShape(s.shape),p=e.makeOutput([a,c],n.dtype),m=e.dataIdMap.get(p.dataId).id,d=e.makeOutput([c],s.dtype),f=e.dataIdMap.get(d.dataId).id,h=e.makeOutput([3],"int32"),g=e.dataIdMap.get(h.dataId).id;vT(i,u,l,a,m,f,g);let x=e.readSync(h.dataId),y;switch(x[0]){case 0:{y=C.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(x[1],x[2]);break}case 1:{y=C.getSparseReshapeNegativeOutputDimErrorMessage(x[1],x[2]);break}case 2:y=C.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage();break;case 3:{let w=Array.from(e.readSync(o.dataId)),I=Array.from(e.readSync(d.dataId));y=C.getSparseReshapeInputOutputMultipleErrorMessage(w,I);break}case 4:{let w=Array.from(e.readSync(o.dataId)),I=Array.from(e.readSync(d.dataId));y=C.getSparseReshapeInputOutputMismatchErrorMessage(w,I);break}default:y=""}if(e.disposeData(h.dataId),y)throw e.disposeData(p.dataId),e.disposeData(d.dataId),new Error(y);return[p,d]}var ST={kernelName:ya,backendName:"wasm",setupFunc:D3,kernelFunc:M3};var _T;function Dp(r){_T=r.wasm.cwrap("SparseSegmentReduction",null,["number","number","number","number","number","number","number","number","number"])}function Mp(r,e){let{backend:t,inputs:n}=r,{data:o,indices:s,segmentIds:i}=n,u=s.shape[0],l=t.readSync(i.dataId,u-1,u)[0],c=u>0?l+1:0;if(c<0)throw new Error(C.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let p=o.shape.slice();p[0]=c;let m=t.dataIdMap.get(o.dataId).id,d=t.dataIdMap.get(s.dataId).id,f=t.dataIdMap.get(i.dataId).id,h=t.makeOutput(p,o.dtype),g=t.dataIdMap.get(h.dataId).id,x=t.makeOutput([4],"int32"),y=t.dataIdMap.get(x.dataId).id;_T(m,q[o.dtype],o.shape[0],d,f,g,y,e,0);let w=t.readSync(x.dataId),I;switch(w[0]){case 0:{I=C.getSparseSegmentReductionNegativeSegmentIdsErrorMessage();break}case 1:{I=C.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage();break}case 2:I=C.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(w[1],w[2]);break;case 3:I=C.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(w[1],w[2],w[3]);break;default:I=""}if(t.disposeData(x.dataId),I)throw t.disposeData(h.dataId),new Error(I);return h}function P3(r){return Mp(r,!0)}var kT={kernelName:Hu,backendName:"wasm",setupFunc:Dp,kernelFunc:P3};function O3(r){return Mp(r,!1)}var TT={kernelName:Ku,backendName:"wasm",setupFunc:Dp,kernelFunc:O3};var ET;function B3(r){ET=r.wasm.cwrap(Ca,null,["number","number","number","number","number","number","number","number","array","number","number"])}function L3(r){let{backend:e,inputs:t,attrs:n}=r,{sparseIndices:o,sparseValues:s,defaultValue:i}=t,{outputShape:u}=n,l=e.makeOutput(u,i.dtype);if(b.sizeFromShape(u)===0)return l;let{sliceRank:a,numUpdates:c,sliceSize:p,strides:m,outputSize:d}=C.calculateShapes(s,o,u),f=e.dataIdMap.get(o.dataId).id,h=e.dataIdMap.get(s.dataId).id,g=e.dataIdMap.get(i.dataId).id,x=new Uint8Array(new Int32Array(m).buffer),y=e.dataIdMap.get(l.dataId).id;return ET(f,h,s.shape.length,g,q[i.dtype],a,c,p,x,d,y),l}var NT={kernelName:Ca,backendName:"wasm",setupFunc:B3,kernelFunc:L3};function U3(r){let{inputs:e,attrs:t,backend:n}=r,{x:o}=e,{numOrSizeSplits:s,axis:i}=t,u=b.parseAxisParam(i,o.shape)[0],l=C.prepareSplitSize(o,s,u),a=new Array(o.shape.length).fill(0),c=o.shape.slice();return l.map(p=>{let m=[...c];m[u]=p;let d=zt({inputs:{x:o},attrs:{begin:a,size:m},backend:n});return a[u]+=p,d})}var RT={kernelName:qo,backendName:"wasm",kernelFunc:U3};var AT=z(zr);var $T=z(qu);var W3=!0,FT=le(jo,W3);var DT;function V3(r){DT=r.wasm.cwrap(Dn,null,["number","number","number","number"])}function G3(r){let{backend:e,inputs:t,attrs:n}=r,{alpha:o}=n,{x:s}=t,i=e.dataIdMap.get(s.dataId).id,u=e.makeOutput(s.shape,s.dtype),l=e.dataIdMap.get(u.dataId).id;return DT(i,o,q[s.dtype],l),u}var MT={kernelName:Dn,backendName:"wasm",setupFunc:V3,kernelFunc:G3};var PT;function z3(r){PT=r.wasm.cwrap(wa,null,["number","array","number","array","array","array","array","array","number","number"])}function H3(r){let{backend:e,inputs:t,attrs:n}=r,{x:o}=t,{begin:s,end:i,strides:u,beginMask:l,endMask:a,ellipsisMask:c,newAxisMask:p,shrinkAxisMask:m}=n,{finalShapeSparse:d,finalShape:f,isIdentity:h,sliceDim0:g,isSimpleSlice:x,begin:y,end:w,strides:I}=Le.sliceInfo(o.shape,s,i,u,l,a,c,p,m),S;if(h)S=Oe({inputs:{x:o},backend:e,attrs:{shape:f}});else if(g||x){b.assert(o.shape.length>=1,()=>`Input must have rank at least 1, got: ${o.shape.length}`);let k=Le.computeOutShape(y,w,I),R=zt({inputs:{x:o},backend:e,attrs:{begin:y,size:k}});S=Oe({inputs:{x:R},backend:e,attrs:{shape:f}}),e.disposeData(R.dataId)}else{let k=e.makeOutput(d,"float32"),R=e.dataIdMap.get(o.dataId).id,A=new Uint8Array(new Int32Array(b.computeStrides(o.shape)).buffer),D=new Uint8Array(new Int32Array(y).buffer),P=new Uint8Array(new Int32Array(w).buffer),L=new Uint8Array(new Int32Array(I).buffer),V=new Uint8Array(new Int32Array(d).buffer),Z=new Uint8Array(new Int32Array(b.computeStrides(d)).buffer),oe=e.dataIdMap.get(k.dataId).id;PT(R,A,o.shape.length,D,P,L,V,Z,d.length,oe),S=Oe({inputs:{x:k},backend:e,attrs:{shape:f}}),e.disposeData(k.dataId)}return S}var OT={kernelName:wa,backendName:"wasm",setupFunc:z3,kernelFunc:H3};function K3(r){let{backend:e,inputs:t,attrs:n}=r,{data:o,dataSplits:s}=t,{separator:i,nGramWidths:u,leftPad:l,rightPad:a,padWidth:c,preserveShortSequences:p}=n,m=e.readSync(o.dataId),d=e.readSync(s.dataId),[f,h]=Qa(m,d,i,u,l,a,c,p),g=e.makeOutput([f.length],"string"),x=e.dataIdMap.get(g.dataId);x.stringBytes=f;let y=e.makeOutput(s.shape,"int32");return e.typedArrayFromHeap(y).set(h),[g,y]}var BT={kernelName:Xu,backendName:"wasm",kernelFunc:K3};function q3(r){let{backend:e,inputs:t,attrs:n}=r,{input:o,delimiter:s}=t,{skipEmpty:i}=n,u=e.readSync(o.dataId),l=e.readSync(s.dataId),[a,c,p]=Za(u,l[0],i),m=c.length,d=e.makeOutput([m,2],"int32");e.typedArrayFromHeap(d).set(a);let h=e.makeOutput([m],"string"),g=e.dataIdMap.get(h.dataId);g.stringBytes=c;let x=e.makeOutput([2],"int32");return e.typedArrayFromHeap(x).set(p),[d,h,x]}var LT={kernelName:Yu,backendName:"wasm",kernelFunc:q3};function j3(r){let{backend:e,inputs:t,attrs:n}=r,{input:o}=t,{numBuckets:s}=n,i=e.readSync(o.dataId),u=Ja(i,s),l=e.makeOutput(o.shape,"int32");return e.typedArrayFromHeap(l).set(u),l}var UT={kernelName:Qu,backendName:"wasm",kernelFunc:j3};var X3=!0,WT=le("Sub",X3);var VT;function Y3(r){VT=r.wasm.cwrap("Sum",null,["number","number","number","number"])}function Q3(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:i}=t,u=e.dataIdMap.get(i.dataId).id,l=u,a=i,{transposed:c,axes:p,originalAxes:m,inputWasTransposed:d}=ut(i,o,e),f=p;if(d){let w=e.dataIdMap.get(c.dataId).id;w!==u&&(a=c,l=w,f=C.getInnerMostAxes(f.length,a.shape.length))}C.assertAxesAreInnerMostDims("sum",f,a.shape.length);let[h,g]=C.computeOutAndReduceShapes(a.shape,f),x=b.sizeFromShape(g),y=e.makeOutput(h,a.dtype);if(b.sizeFromShape(a.shape)!==0){let w=e.dataIdMap.get(y.dataId).id;VT(l,x,q[y.dtype],w)}if(d&&e.disposeData(c.dataId),s){let w=C.expandShapeToKeepDim(y.shape,m);y.shape=w}return y}var GT={kernelName:"Sum",backendName:"wasm",setupFunc:Y3,kernelFunc:Q3};var zT=z("Tan");var HT=z(Zu);var KT;function Z3(r){KT=r.wasm.cwrap(xa,null,["number","number","number","number","number","number","array","number","number","number"])}function J3(r){let{backend:e,inputs:t,attrs:n}=r,{tensor:o,indices:s,updates:i}=t,{}=n,u=e.makeOutput(o.shape,o.dtype);if(b.sizeFromShape(o.shape)===0)return u;let{sliceRank:l,numUpdates:a,sliceSize:c,strides:p,outputSize:m}=cs.calculateShapes(i,s,o.shape),f=e.dataIdMap.get(s.dataId).id,g=e.dataIdMap.get(i.dataId).id,y=e.dataIdMap.get(o.dataId).id,w=new Uint8Array(new Int32Array(p).buffer),I=e.dataIdMap.get(u.dataId).id;return KT(f,g,q[i.dtype],l,a,c,w,m,I,y),u}var qT={kernelName:xa,backendName:"wasm",setupFunc:Z3,kernelFunc:J3};var jT;function eU(r){jT=r.wasm.cwrap(yr,null,["number","array","number","array","number","number"])}function tU(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,s=t.dataIdMap.get(o.dataId).id,{reps:i}=n,u=new Array(o.shape.length);for(let m=0;m<u.length;m++)u[m]=o.shape[m]*i[m];let l=new Uint8Array(new Int32Array(o.shape).buffer),a=new Uint8Array(new Int32Array(u).buffer),c=t.makeOutput(u,o.dtype),p=t.dataIdMap.get(c.dataId).id;return jT(s,l,o.shape.length,a,u.length,q[c.dtype],p),c}var XT={kernelName:yr,backendName:"wasm",setupFunc:eU,kernelFunc:tU};var YT;function rU(r){YT=r.wasm.cwrap(Ia,null,["number","array","number","number","number","bool","number","number"])}var nU=({inputs:r,backend:e,attrs:t})=>{let{x:n}=r,{k:o,sorted:s}=t,i=e.dataIdMap.get(n.dataId).id,u=new Uint8Array(new Int32Array(n.shape).buffer),l=n.shape.slice();l[l.length-1]=o;let a=e.makeOutput(l,n.dtype),c=e.dataIdMap.get(a.dataId).id,p=e.makeOutput(l,"int32"),m=e.dataIdMap.get(p.dataId).id;return YT(i,u,n.shape.length,q[n.dtype],o,s,c,m),[a,p]},QT={kernelName:Ia,backendName:"wasm",setupFunc:rU,kernelFunc:nU};var ZT;function oU(r){ZT=r.wasm.cwrap(Fn,null,["number","number","bool","number","number","number","number","number","number","array","number","array","number","number","number","number","number"])}function sU(r){let{backend:e,inputs:t,attrs:n}=r,{image:o,transforms:s}=t,{interpolation:i,fillMode:u,fillValue:l,outputShape:a}=n,[c,p,m,d]=o.shape,[f,h]=a??[p,m],g=[c,f,h,d],x=new Uint8Array(new Int32Array(b.computeStrides(o.shape)).buffer),y=new Uint8Array(new Int32Array(b.computeStrides(g)).buffer),w=e.makeOutput(g,o.dtype),I=e.dataIdMap.get(w.dataId).id,k=e.dataIdMap.get(o.dataId).id,A=e.dataIdMap.get(s.dataId).id,D=i==="nearest"?1:2,P;switch(u){case"constant":P=1;break;case"reflect":P=2;break;case"wrap":P=3;break;case"nearest":P=4;break;default:P=1;break}return ZT(k,A,s.shape[0]>1,c,f,h,d,m,p,x,o.shape.length-1,y,g.length-1,D,P,l,I),w}var JT={kernelName:Fn,backendName:"wasm",setupFunc:oU,kernelFunc:sU};function aU(r){let{inputs:e,attrs:t,backend:n}=r,{axis:o}=t,{x:s}=e,{outputValues:i,outputShape:u,indices:l}=ti(n.readSync(s.dataId),o,s.shape,s.dtype);return[n.makeOutput(u,s.dtype,void 0,i),n.makeOutput([l.length],"int32",void 0,l)]}var eE={kernelName:Ju,backendName:"wasm",kernelFunc:aU};function iU(r){let{inputs:e,backend:t,attrs:n}=r,{value:o}=e,{axis:s}=n;s<0&&(s+=o.shape.length);let i=o.shape[s],u=o.shape.length,l=new Array(u-1),a=0;for(let d=0;d<u;d++)d!==s&&(l[a++]=o.shape[d]);let c=new Array(i),p=new Array(u).fill(0),m=o.shape.slice();m[s]=1;for(let d=0;d<c.length;d++)p[s]=d,c[d]=zt({inputs:{x:o},attrs:{begin:p,size:m},backend:t});return c.map(({dataId:d,dtype:f})=>({dataId:d,dtype:f,shape:l}))}var tE={kernelName:el,backendName:"wasm",kernelFunc:iU};function uU(r){let{inputs:{x:e},backend:t}=r,n=t.makeOutput(e.shape,e.dtype);return t.typedArrayFromHeap(n).fill(0),n}var rE={kernelName:Xo,backendName:"wasm",kernelFunc:uU};var lU=[W_,V_,G_,z_,H_,q_,Z_,e0,t0,r0,n0,o0,s0,a0,i0,l0,h0,p0,d0,b0,C0,I0,v0,S0,_0,k0,E0,N0,A0,F0,M0,O0,L0,U0,W0,G0,H0,q0,X0,Q0,J0,tk,nk,sk,ik,uk,ck,pk,mk,dk,fk,hk,gk,bk,yk,Ck,Ik,Sk,kk,Ek,Rk,Ak,$k,j_,Fk,Dk,Mk,Ok,Bk,Lk,Wk,Gk,Vk,zk,Hk,Kk,qk,Xk,Qk,Jk,e1,r1,o1,a1,u1,c1,m1,f1,h1,x1,w1,I1,v1,S1,k1,E1,R1,A1,F1,D1,M1,Fp,O1,L1,W1,V1,G1,z1,H1,K1,g0,j1,Y1,Z1,eT,rT,oT,sT,aT,uT,cT,mT,dT,hT,gT,xT,bT,y0,y1,yT,CT,IT,ST,kT,TT,NT,RT,AT,$T,FT,MT,OT,BT,LT,UT,WT,GT,zT,HT,qT,XT,QT,JT,Y_,eE,tE,rE];for(let r of lU)rl(r);var Hg=_();Hg.registerFlag("WASM_HAS_SIMD_SUPPORT",async()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,9,1,7,0,65,0,253,15,26,11]))}catch{return!1}});Hg.registerFlag("WASM_HAS_MULTITHREAD_SUPPORT",async()=>{if(Hg.get("IS_NODE"))return!1;try{return new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}});var Jg=Zi(aE()),mE=Zi(uE()),ex=Zi(lE());var cE=Jg.default||Jg,cU=ex.default||ex,pi=class extends gr{constructor(e){super(),this.wasm=e,this.dataIdNextNumber=1,this.wasm.tfjs.initWithThreadsCount(fU),hU=this.wasm.tfjs.getThreadsCount(),this.dataIdMap=new pn(this,Yt())}write(e,t,n){let o={id:this.dataIdNextNumber++};return this.move(o,e,t,n,1),o}numDataIds(){return this.dataIdMap.numDataIds()}async time(e){let t=b.now();return e(),{kernelMs:b.now()-t}}move(e,t,n,o,s){let i=this.dataIdNextNumber++;if(o==="string"){let c=t;this.dataIdMap.set(e,{id:i,stringBytes:c,shape:n,dtype:o,memoryOffset:null,refCount:s});return}let u=b.sizeFromShape(n),l=u*b.bytesPerElement(o),a=this.wasm._malloc(l)>>>0;this.dataIdMap.set(e,{id:i,memoryOffset:a,shape:n,dtype:o,refCount:s}),this.wasm.tfjs.registerTensor(i,u,a),t!=null&&this.wasm.HEAPU8.set(new Uint8Array(t.buffer,t.byteOffset,l),a)}async read(e){return this.readSync(e)}readSync(e,t,n){let{memoryOffset:o,dtype:s,shape:i,stringBytes:u}=this.dataIdMap.get(e);if(s==="string")return(t==null||t===0)&&(n==null||n>=u.length)?u:u.slice(t,n);t=t||0,n=n||b.sizeFromShape(i);let l=b.bytesPerElement(s),a=this.wasm.HEAPU8.slice(o+t*l,o+n*l);return mU(a.buffer,s)}disposeData(e,t=!1){if(this.dataIdMap.has(e)){let n=this.dataIdMap.get(e);if(n.refCount--,!t&&n.refCount>0)return!1;this.wasm._free(n.memoryOffset),this.wasm.tfjs.disposeData(n.id),this.dataIdMap.delete(e)}return!0}refCount(e){return this.dataIdMap.has(e)?this.dataIdMap.get(e).refCount:0}incRef(e){let t=this.dataIdMap.get(e);t!=null&&t.refCount++}floatPrecision(){return 32}getMemoryOffset(e){return this.dataIdMap.get(e).memoryOffset}dispose(){this.wasm.tfjs.dispose(),"PThread"in this.wasm&&this.wasm.PThread.terminateAllThreads(),this.wasm=null}memory(){return{unreliable:!1}}makeOutput(e,t,n,o){let s;if(n==null)s=this.write(o??null,e,t);else{let i=this.dataIdNextNumber++;s={id:i},this.dataIdMap.set(s,{id:i,memoryOffset:n,shape:e,dtype:t,refCount:1});let u=b.sizeFromShape(e);this.wasm.tfjs.registerTensor(i,u,n)}return{dataId:s,shape:e,dtype:t}}typedArrayFromHeap({shape:e,dtype:t,dataId:n}){let o=this.wasm.HEAPU8.buffer,{memoryOffset:s}=this.dataIdMap.get(n),i=b.sizeFromShape(e);switch(t){case"float32":return new Float32Array(o,s,i);case"int32":return new Int32Array(o,s,i);case"bool":return new Uint8Array(o,s,i);default:throw new Error(`Unknown dtype ${t}`)}}};function pU(r){return(e,t)=>(b.fetch(r,{credentials:"same-origin"}).then(n=>{n.ok||e.env.a(`failed to load wasm binary file at '${r}'`),n.arrayBuffer().then(o=>{WebAssembly.instantiate(o,e).then(s=>{t(s.instance,s.module)})})}),{})}function pE(r,e,t){if(Zg!=null)return Zg;let n="tfjs-backend-wasm.wasm";return r&&e?n="tfjs-backend-wasm-threaded-simd.wasm":r&&(n="tfjs-backend-wasm-simd.wasm"),ci!=null&&ci[n]!=null?ci[n]:t+n}async function dE(){let[r,e]=await Promise.all([_().getAsync("WASM_HAS_SIMD_SUPPORT"),_().getAsync("WASM_HAS_MULTITHREAD_SUPPORT")]);return new Promise((t,n)=>{let o={};o.locateFile=(u,l)=>{if(u.endsWith(".worker.js")){let a=mE.wasmWorkerContents.replace(/\n/g,"\\n"),c=new Blob([a],{type:"application/javascript"});return URL.createObjectURL(c)}return u.endsWith(".wasm")?pE(r,e,li??l):l+u},fE&&(o.instantiateWasm=pU(pE(r,e,li??"")));let s=!1;o.onAbort=()=>{if(s||Bp)return;Bp=!0,n({message:"Make sure the server can serve the `.wasm` file relative to the bundled js file. For more details see https://github.com/tensorflow/tfjs/blob/master/tfjs-backend-wasm/README.md#using-bundlers"})};let i;e&&r&&Zg==null?(o.mainScriptUrlOrBlob=new Blob(["var WasmBackendModuleThreadedSimd = "+cE.toString()],{type:"text/javascript"}),i=cE(o)):i=cU(o),i.then(u=>{s=!0,Bp=!1;let l=null;u.tfjs={init:u.cwrap("init",null,[]),initWithThreadsCount:u.cwrap("init_with_threads_count",null,["number"]),getThreadsCount:u.cwrap("get_threads_count","number",[]),registerTensor:u.cwrap("register_tensor",null,["number","number","number"]),disposeData:u.cwrap("dispose_data",l,["number"]),dispose:u.cwrap("dispose",l,[])},t({wasm:u})}).catch(n)})}function mU(r,e){switch(e){case"float32":return new Float32Array(r);case"int32":return new Int32Array(r);case"bool":return new Uint8Array(r);default:throw new Error(`Unknown dtype ${e}`)}}var dU=["tfjs-backend-wasm.wasm","tfjs-backend-wasm-simd.wasm","tfjs-backend-wasm-threaded-simd.wasm"],Zg=null,li=null,ci={},Bp=!1,fE=!1;function tx(r,e=!1){if(Bp)throw new Error("The WASM backend was already initialized. Make sure you call `setWasmPaths()` before you call `tf.setBackend()` or `tf.ready()`");if(typeof r=="string")li=r;else{ci=r;let t=dU.filter(n=>ci[n]==null);if(t.length>0)throw new Error(`There were no entries found for the following binaries: ${t.join(",")}. Please either call setWasmPaths with a map providing a path for each binary, or with a string indicating the directory where all the binaries can be found.`)}fE=e}var fU=-1,hU=-1;var gU=2;ml("wasm",async()=>{let{wasm:r}=await dE();return new pi(r)},gU);async function hE(r){let e=async l=>{let a=await fetch(r+l);if(!a.ok)throw new Error(l+" "+a.status);return a},[t,n]=await Promise.all([e("room.json").then(l=>l.json()),e("room.bin").then(l=>l.arrayBuffer())]),o={},s=()=>{for(let c in t.layers){let p=t.layers[c],[m,d,f,h]=p.k,g=m*d*f*h,x=p.g?f:h,y=new Int8Array(n,p.w,g),w=new Float32Array(n,p.t,x),I=new Float32Array(g);for(let S=0;S<g;S++)I[S]=y[S]*w[S%x];o[c]={...p,W:xh(I,p.k),B:qe(new Float32Array(n.slice(p.b,p.b+4*x)))}}let l=151,a=new Float32Array(l*t.groups.length);t.groups.forEach((c,p)=>c.forEach(m=>{a[m*t.groups.length+p]=1})),o.group=gh(a,[l,t.groups.length])},i=(l,a)=>{let c=o[l],p={x:a,filter:c.W,bias:c.B,strides:c.s,pad:"same",dilations:c.d,activation:c.a||"linear"};return c.g?Pa.depthwiseConv2d(p):Pa.conv2d(p)},u=new Set(t.add);return{make:s,drop(){for(let l in o){let a=o[l];a.W?(a.W.dispose(),a.B.dispose()):a.dispose(),delete o[l]}},async run(l,a,c){let p=xe(()=>{let f=pt(Pe(is(te(qe(new Float32Array(l)),[1,c,a,4]),[0,0,0,0],[1,c,a,3]),127.5),1),h;f=i("Conv",f);for(let k=0;k<17;k++){let R="e"+(k?"_"+k:""),A=f;o[R+"/expand"]&&(A=i(R+"/expand",A)),A=i(R+"/depthwise",A),k===2&&(h=A),A=i(R+"/project",A),f=u.has(k)?re(f,A):A}let[,g,x]=f.shape,y=Da(i("image_pooling",dh(f,[1,2],!0)),[1,g,x,1]);f=i("concat_projection",yl([y,i("aspp0",f)],3));let w=i("feature_projection0",h),[,I,S]=w.shape;f=yl([gy.resizeBilinear(f,[I,S],!0),w],3);for(let k of[0,1])f=i(`decoder_conv${k}_pointwise`,i(`decoder_conv${k}_depthwise`,f));return f=te(i("logits",f),[I*S,151]),[I,S,Ft(hh(f),o.group)]}),m=await p[2].data();p[2].dispose();let d=new Uint8ClampedArray(m.length);for(let f=0;f<m.length;f++)d[f]=m[f]*255+.5;return[p[0],p[1],d]}}}var Ar,rx=!1;async function xU(r,e){let[t]=await Promise.all([hE(r)]);Ar=t,tx(r);let n=null;for(let o of e?[e]:["webgl","wasm"])try{if(o==="webgl"&&typeof OffscreenCanvas>"u"||!await Zf(o))continue;await Jf(),o==="webgl"&&_().set("WEBGL_DELETE_TEXTURE_THRESHOLD",0),Ar.make();let s=new Uint8ClampedArray(257*145*4).fill(128);await Ar.run(s,257,145);let i=performance.now();await Ar.run(s,257,145);let u=performance.now()-i;if((!n||u<n.ms)&&(n={b:o,ms:u}),Ar.drop(),u<220)break}catch{try{Ar.drop()}catch{}}if(!n)throw new Error("no way to run the network");return await Zf(n.b),await Jf(),Ar.make(),n}onmessage=async({data:r})=>{if(r.start){try{let e=await xU(r.start,r.only);postMessage({ready:e.b,ms:e.ms})}catch(e){postMessage({failed:String(e&&e.message||e)})}return}if(!(rx||!Ar)){rx=!0;try{let e=performance.now(),[t,n,o]=await Ar.run(r.px,r.w,r.h);postMessage({id:r.id,w:n,h:t,p:o,ms:performance.now()-e},[o.buffer])}catch(e){postMessage({id:r.id,failed:String(e&&e.message||e)})}rx=!1}};})();
