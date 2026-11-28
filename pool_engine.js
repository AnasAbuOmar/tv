(function dartProgram(){function copyProperties(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
b[r]=a[r]}}function mixinPropertiesHard(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
if(!b.hasOwnProperty(r)){b[r]=a[r]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var t=function(){}
t.prototype={p:{}}
var s=new t()
if(!(Object.getPrototypeOf(s)&&Object.getPrototypeOf(s).p===t.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var r=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(r))return true}}catch(q){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var t=Object.create(b.prototype)
copyProperties(a.prototype,t)
a.prototype=t}}function inheritMany(a,b){for(var t=0;t<b.length;t++){inherit(b[t],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){var s=d()
if(a[b]!==t){A.h3(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.e(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.cN(b)
return new t(c,this)}:function(){if(t===null)t=A.cN(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.cN(a).prototype
return t}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var t=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var s=staticTearOffGetter(t)
a[b]=s}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var t=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var s=instanceTearOffGetter(c,t)
a[b]=s}function setOrUpdateInterceptorsByTag(a){var t=v.interceptorsByTag
if(!t){v.interceptorsByTag=a
return}copyProperties(a,t)}function setOrUpdateLeafTags(a){var t=v.leafTags
if(!t){v.leafTags=a
return}copyProperties(a,t)}function updateTypes(a){var t=v.types
var s=t.length
t.push.apply(t,a)
return s}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var t=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},s=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:t(0,0,null,["$0"],0),_instance_1u:t(0,1,null,["$1"],0),_instance_2u:t(0,2,null,["$2"],0),_instance_0i:t(1,0,null,["$0"],0),_instance_1i:t(1,1,null,["$1"],0),_instance_2i:t(1,2,null,["$2"],0),_static_0:s(0,null,["$0"],0),_static_1:s(1,null,["$1"],0),_static_2:s(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
cQ(a,b,c,d){return{i:a,p:b,e:c,x:d}},
cq(a){var t,s,r,q,p,o=a[v.dispatchPropertyName]
if(o==null)if($.cO==null){A.fS()
o=a[v.dispatchPropertyName]}if(o!=null){t=o.p
if(!1===t)return o.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return o.i
if(o.e===s)throw A.b(A.di("Return interceptor for "+A.m(t(a,o))))}r=a.constructor
if(r==null)q=null
else{p=$.cb
if(p==null)p=$.cb=v.getIsolateTag("_$dart_js")
q=r[p]}if(q!=null)return q
q=A.fY(a)
if(q!=null)return q
if(typeof a=="function")return B.R
t=Object.getPrototypeOf(a)
if(t==null)return B.x
if(t===Object.prototype)return B.x
if(typeof r=="function"){p=$.cb
if(p==null)p=$.cb=v.getIsolateTag("_$dart_js")
Object.defineProperty(r,p,{value:B.k,enumerable:false,writable:true,configurable:true})
return B.k}return B.k},
af(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.az.prototype
return J.bk.prototype}if(typeof a=="string")return J.ak.prototype
if(a==null)return J.aA.prototype
if(typeof a=="boolean")return J.bj.prototype
if(Array.isArray(a))return J.h.prototype
if(typeof a!="object"){if(typeof a=="function")return J.G.prototype
if(typeof a=="symbol")return J.am.prototype
if(typeof a=="bigint")return J.al.prototype
return a}if(a instanceof A.k)return a
return J.cq(a)},
dL(a){if(typeof a=="string")return J.ak.prototype
if(a==null)return a
if(Array.isArray(a))return J.h.prototype
if(typeof a!="object"){if(typeof a=="function")return J.G.prototype
if(typeof a=="symbol")return J.am.prototype
if(typeof a=="bigint")return J.al.prototype
return a}if(a instanceof A.k)return a
return J.cq(a)},
cp(a){if(a==null)return a
if(Array.isArray(a))return J.h.prototype
if(typeof a!="object"){if(typeof a=="function")return J.G.prototype
if(typeof a=="symbol")return J.am.prototype
if(typeof a=="bigint")return J.al.prototype
return a}if(a instanceof A.k)return a
return J.cq(a)},
dM(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.G.prototype
if(typeof a=="symbol")return J.am.prototype
if(typeof a=="bigint")return J.al.prototype
return a}if(a instanceof A.k)return a
return J.cq(a)},
b5(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.af(a).K(a,b)},
cw(a,b){return J.cp(a).j(a,b)},
e6(a,b){return J.cp(a).ah(a,b)},
e7(a,b,c){return J.dM(a).ai(a,b,c)},
e8(a){return J.dM(a).aj(a)},
b6(a){return J.af(a).gn(a)},
e9(a){return J.cp(a).gaq(a)},
cx(a){return J.cp(a).gt(a)},
cU(a){return J.dL(a).gl(a)},
ea(a){return J.af(a).gu(a)},
b7(a){return J.af(a).h(a)},
bh:function bh(){},
bj:function bj(){},
aA:function aA(){},
aC:function aC(){},
X:function X(){},
bt:function bt(){},
aS:function aS(){},
G:function G(){},
al:function al(){},
am:function am(){},
h:function h(a){this.$ti=a},
bi:function bi(){},
bN:function bN(a){this.$ti=a},
a0:function a0(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aB:function aB(){},
az:function az(){},
bk:function bk(){},
ak:function ak(){}},A={cA:function cA(){},
df(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
eH(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
cP(a){var t,s
for(t=$.z.length,s=0;s<t;++s)if(a===$.z[s])return!0
return!1},
d2(){return new A.aQ("No element")},
bo:function bo(a){this.a=a},
c0:function c0(){},
ay:function ay(){},
a6:function a6(){},
a7:function a7(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
E:function E(){},
dR(a){var t=v.mangledGlobalNames[a]
if(t!=null)return t
return"minified:"+a},
hp(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.p.b(a)},
m(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.b7(a)
return t},
bu(a){var t,s=$.db
if(s==null)s=$.db=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
bv(a){var t,s,r,q
if(a instanceof A.k)return A.y(A.b3(a),null)
t=J.af(a)
if(t===B.Q||t===B.S||u.B.b(a)){s=B.o(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.y(A.b3(a),null)},
ey(a){var t,s,r
if(typeof a=="number"||A.cM(a))return J.b7(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.S)return a.h(0)
t=$.e5()
for(s=0;s<1;++s){r=t[s].b4(a)
if(r!=null)return r}return"Instance of '"+A.bv(a)+"'"},
ez(a,b,c){var t,s,r,q
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(t=b,s="";t<c;t=r){r=t+500
q=r<c?r:c
s+=String.fromCharCode.apply(null,a.subarray(t,q))}return s},
r(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.b.R(t,10)|55296)>>>0,t&1023|56320)}throw A.b(A.I(a,0,1114111,null,null))},
a(a,b){if(a==null)J.cU(a)
throw A.b(A.dK(a,b))},
dK(a,b){var t,s="index"
if(!A.dD(b))return new A.C(!0,b,s,null)
t=A.M(J.cU(a))
if(b<0||b>=t)return A.d1(b,t,a,s)
return new A.ao(null,null,!0,b,s,"Value not in range")},
fL(a,b,c){if(a>c)return A.I(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.I(b,a,c,"end",null)
return new A.C(!0,b,"end",null)},
dI(a){return new A.C(!0,a,null,null)},
b(a){return A.t(a,new Error())},
t(a,b){var t
if(a==null)a=new A.aR()
b.dartException=a
t=A.h4
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
h4(){return J.b7(this.dartException)},
a_(a,b){throw A.t(a,b==null?new Error():b)},
q(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.a_(A.fe(a,b,c),t)},
fe(a,b,c){var t,s,r,q,p,o,n,m,l
if(typeof b=="string")t=b
else{s="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
r=s.length
q=b
if(q>r){c=q/r|0
q%=r}t=s[q]}p=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
o=u.j.b(a)?"list":"ByteData"
n=a.$flags|0
m="a "
if((n&4)!==0)l="constant "
else if((n&2)!==0){l="unmodifiable "
m="an "}else l=(n&1)!==0?"fixed-length ":""
return new A.aT("'"+t+"': Cannot "+p+" "+m+l+o)},
ai(a){throw A.b(A.U(a))},
J(a){var t,s,r,q,p,o
a=A.h0(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.e([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.c4(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
c5(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
dh(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
cB(a,b){var t=b==null,s=t?null:b.method
return new A.bl(a,s,t?null:b.receiver)},
dS(a){if(a==null)return new A.bV(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.ah(a,a.dartException)
return A.fI(a)},
ah(a,b){if(u.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
fI(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.b.R(s,16)&8191)===10)switch(r){case 438:return A.ah(a,A.cB(A.m(t)+" (Error "+r+")",null))
case 445:case 5007:A.m(t)
return A.ah(a,new A.aM())}}if(a instanceof TypeError){q=$.dT()
p=$.dU()
o=$.dV()
n=$.dW()
m=$.dZ()
l=$.e_()
k=$.dY()
$.dX()
j=$.e1()
i=$.e0()
h=q.A(t)
if(h!=null)return A.ah(a,A.cB(A.N(t),h))
else{h=p.A(t)
if(h!=null){h.method="call"
return A.ah(a,A.cB(A.N(t),h))}else if(o.A(t)!=null||n.A(t)!=null||m.A(t)!=null||l.A(t)!=null||k.A(t)!=null||n.A(t)!=null||j.A(t)!=null||i.A(t)!=null){A.N(t)
return A.ah(a,new A.aM())}}return A.ah(a,new A.bA(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.aP()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.ah(a,new A.C(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.aP()
return a},
dO(a){if(a==null)return J.b6(a)
if(typeof a=="object")return A.bu(a)
return J.b6(a)},
fM(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.v(0,a[t],a[s])}return b},
fN(a,b){var t,s=a.length
for(t=0;t<s;++t)b.j(0,a[t])
return b},
eh(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.bx().constructor.prototype):Object.create(new A.aj(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.d_(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.ed(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.d_(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
ed(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.b("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.eb)}throw A.b("Error in functionType of tearoff")},
ee(a,b,c,d){var t=A.cZ
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
d_(a,b,c,d){if(c)return A.eg(a,b,d)
return A.ee(b.length,d,a,b)},
ef(a,b,c,d){var t=A.cZ,s=A.ec
switch(b?-1:a){case 0:throw A.b(new A.bw("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
eg(a,b,c){var t,s
if($.cX==null)$.cX=A.cW("interceptor")
if($.cY==null)$.cY=A.cW("receiver")
t=b.length
s=A.ef(t,c,a,b)
return s},
cN(a){return A.eh(a)},
eb(a,b){return A.ch(v.typeUniverse,A.b3(a.a),b)},
cZ(a){return a.a},
ec(a){return a.b},
cW(a){var t,s,r,q=new A.aj("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.b(A.cy("Field name "+a+" not found."))},
fO(a){return v.getIsolateTag(a)},
ho(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
fY(a){var t,s,r,q,p,o=A.N($.dN.$1(a)),n=$.co[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.cu[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.O($.dH.$2(a,o))
if(r!=null){n=$.co[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.cu[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.cv(t)
$.co[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.cu[o]=t
return t}if(q==="-"){p=A.cv(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.dP(a,t)
if(q==="*")throw A.b(A.di(o))
if(v.leafTags[o]===true){p=A.cv(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.dP(a,t)},
dP(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.cQ(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
cv(a){return J.cQ(a,!1,null,!!a.$ia4)},
h_(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.cv(t)
else return J.cQ(t,c,null,null)},
fS(){if(!0===$.cO)return
$.cO=!0
A.fT()},
fT(){var t,s,r,q,p,o,n,m
$.co=Object.create(null)
$.cu=Object.create(null)
A.fR()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.dQ.$1(p)
if(o!=null){n=A.h_(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
fR(){var t,s,r,q,p,o,n=B.C()
n=A.au(B.D,A.au(B.E,A.au(B.p,A.au(B.p,A.au(B.F,A.au(B.G,A.au(B.H(B.o),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.dN=new A.cr(q)
$.dH=new A.cs(p)
$.dQ=new A.ct(o)},
au(a,b){return a(b)||b},
fK(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
h0(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
aN:function aN(){},
c4:function c4(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
aM:function aM(){},
bl:function bl(a,b,c){this.a=a
this.b=b
this.c=c},
bA:function bA(a){this.a=a},
bV:function bV(a){this.a=a},
S:function S(){},
ba:function ba(){},
bb:function bb(){},
by:function by(){},
bx:function bx(){},
aj:function aj(a,b){this.a=a
this.b=b},
bw:function bw(a){this.a=a},
aD:function aD(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
bQ:function bQ(a,b){this.a=a
this.b=b
this.c=null},
a5:function a5(a,b){this.a=a
this.$ti=b},
aF:function aF(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cr:function cr(a){this.a=a},
cs:function cs(a){this.a=a},
ct:function ct(a){this.a=a},
cm(a,b,c){},
ff(a){return a},
eq(a,b,c){var t
A.cm(a,b,c)
t=new DataView(a,b,c)
return t},
er(a){return new Uint8Array(a)},
es(a,b,c){var t
A.cm(a,b,c)
t=new Uint8Array(a,b)
return t},
fc(a,b,c){var t
if(!(a>>>0!==a))t=b>>>0!==b||a>b||b>c
else t=!0
if(t)throw A.b(A.fL(a,b,c))
return b},
a8:function a8(){},
aJ:function aJ(){},
ci:function ci(a){this.a=a},
aG:function aG(){},
an:function an(){},
aH:function aH(){},
aI:function aI(){},
bq:function bq(){},
br:function br(){},
aK:function aK(){},
aV:function aV(){},
aW:function aW(){},
aX:function aX(){},
aY:function aY(){},
cC(a,b){var t=b.c
return t==null?b.c=A.b1(a,"d0",[b.x]):t},
dd(a){var t=a.w
if(t===6||t===7)return A.dd(a.x)
return t===11||t===12},
eC(a){return a.as},
av(a){return A.cg(v.typeUniverse,a,!1)},
ad(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.ad(a0,t,a2,a3)
if(s===t)return a1
return A.dv(a0,s,!0)
case 7:t=a1.x
s=A.ad(a0,t,a2,a3)
if(s===t)return a1
return A.du(a0,s,!0)
case 8:r=a1.y
q=A.at(a0,r,a2,a3)
if(q===r)return a1
return A.b1(a0,a1.x,q)
case 9:p=a1.x
o=A.ad(a0,p,a2,a3)
n=a1.y
m=A.at(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.cH(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.at(a0,k,a2,a3)
if(j===k)return a1
return A.dw(a0,l,j)
case 11:i=a1.x
h=A.ad(a0,i,a2,a3)
g=a1.y
f=A.fE(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.dt(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.at(a0,e,a2,a3)
p=a1.x
o=A.ad(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.cI(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.b(A.b9("Attempted to substitute unexpected RTI kind "+a))}},
at(a,b,c,d){var t,s,r,q,p=b.length,o=A.ck(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.ad(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
fF(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.ck(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.ad(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
fE(a,b,c,d){var t,s=b.a,r=A.at(a,s,c,d),q=b.b,p=A.at(a,q,c,d),o=b.c,n=A.fF(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.bE()
t.a=r
t.b=p
t.c=n
return t},
e(a,b){a[v.arrayRti]=b
return a},
dJ(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.fQ(t)
return a.$S()}return null},
fU(a,b){var t
if(A.dd(b))if(a instanceof A.S){t=A.dJ(a)
if(t!=null)return t}return A.b3(a)},
b3(a){if(a instanceof A.k)return A.Z(a)
if(Array.isArray(a))return A.L(a)
return A.cL(J.af(a))},
L(a){var t=a[v.arrayRti],s=u.b
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
Z(a){var t=a.$ti
return t!=null?t:A.cL(a)},
cL(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.fm(a,t)},
fm(a,b){var t=a instanceof A.S?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.f2(v.typeUniverse,t.name)
b.$ccache=s
return s},
fQ(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.cg(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
fP(a){return A.ae(A.Z(a))},
fD(a){var t=a instanceof A.S?A.dJ(a):null
if(t!=null)return t
if(u.R.b(a))return J.ea(a).a
if(Array.isArray(a))return A.L(a)
return A.b3(a)},
ae(a){var t=a.r
return t==null?a.r=new A.cf(a):t},
b4(a){return A.ae(A.cg(v.typeUniverse,a,!1))},
fl(a){var t=this
t.b=A.fC(t)
return t.b(a)},
fC(a){var t,s,r,q,p
if(a===u.K)return A.fs
if(A.ag(a))return A.fw
t=a.w
if(t===6)return A.fj
if(t===1)return A.dF
if(t===7)return A.fn
s=A.fB(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.ag)){a.f="$i"+r
if(r==="n")return A.fq
if(a===u.m)return A.fp
return A.fv}}else if(t===10){q=A.fK(a.x,a.y)
p=q==null?A.dF:q
return p==null?A.dz(p):p}return A.fh},
fB(a){if(a.w===8){if(a===u.S)return A.dD
if(a===u.i||a===u.H)return A.fr
if(a===u.N)return A.fu
if(a===u.y)return A.cM}return null},
fk(a){var t=this,s=A.fg
if(A.ag(t))s=A.f9
else if(t===u.K)s=A.dz
else if(A.aw(t)){s=A.fi
if(t===u.G)s=A.f6
else if(t===u.x)s=A.O
else if(t===u.u)s=A.cl
else if(t===u.d)s=A.ac
else if(t===u.F)s=A.cJ
else if(t===u.E)s=A.f8}else if(t===u.S)s=A.M
else if(t===u.N)s=A.N
else if(t===u.y)s=A.f4
else if(t===u.H)s=A.cK
else if(t===u.i)s=A.f5
else if(t===u.m)s=A.f7
t.a=s
return t.a(a)},
fh(a){var t=this
if(a==null)return A.aw(t)
return A.fX(v.typeUniverse,A.fU(a,t),t)},
fj(a){if(a==null)return!0
return this.x.b(a)},
fv(a){var t,s=this
if(a==null)return A.aw(s)
t=s.f
if(a instanceof A.k)return!!a[t]
return!!J.af(a)[t]},
fq(a){var t,s=this
if(a==null)return A.aw(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.k)return!!a[t]
return!!J.af(a)[t]},
fp(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.k)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
dE(a){if(typeof a=="object"){if(a instanceof A.k)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
fg(a){var t=this
if(a==null){if(A.aw(t))return a}else if(t.b(a))return a
throw A.t(A.dA(a,t),new Error())},
fi(a){var t=this
if(a==null||t.b(a))return a
throw A.t(A.dA(a,t),new Error())},
dA(a,b){return new A.b_("TypeError: "+A.dl(a,A.y(b,null)))},
dl(a,b){return A.bf(a)+": type '"+A.y(A.fD(a),null)+"' is not a subtype of type '"+b+"'"},
A(a,b){return new A.b_("TypeError: "+A.dl(a,b))},
fn(a){var t=this
return t.x.b(a)||A.cC(v.typeUniverse,t).b(a)},
fs(a){return a!=null},
dz(a){if(a!=null)return a
throw A.t(A.A(a,"Object"),new Error())},
fw(a){return!0},
f9(a){return a},
dF(a){return!1},
cM(a){return!0===a||!1===a},
f4(a){if(!0===a)return!0
if(!1===a)return!1
throw A.t(A.A(a,"bool"),new Error())},
cl(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.t(A.A(a,"bool?"),new Error())},
f5(a){if(typeof a=="number")return a
throw A.t(A.A(a,"double"),new Error())},
cJ(a){if(typeof a=="number")return a
if(a==null)return a
throw A.t(A.A(a,"double?"),new Error())},
dD(a){return typeof a=="number"&&Math.floor(a)===a},
M(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.t(A.A(a,"int"),new Error())},
f6(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.t(A.A(a,"int?"),new Error())},
fr(a){return typeof a=="number"},
cK(a){if(typeof a=="number")return a
throw A.t(A.A(a,"num"),new Error())},
ac(a){if(typeof a=="number")return a
if(a==null)return a
throw A.t(A.A(a,"num?"),new Error())},
fu(a){return typeof a=="string"},
N(a){if(typeof a=="string")return a
throw A.t(A.A(a,"String"),new Error())},
O(a){if(typeof a=="string")return a
if(a==null)return a
throw A.t(A.A(a,"String?"),new Error())},
f7(a){if(A.dE(a))return a
throw A.t(A.A(a,"JSObject"),new Error())},
f8(a){if(a==null)return a
if(A.dE(a))return a
throw A.t(A.A(a,"JSObject?"),new Error())},
dG(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.y(a[r],b)
return t},
fz(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.dG(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.y(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
dB(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.e([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.a.j(a3,"T"+(s+r))
for(q=u.X,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.a(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.y(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.y(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.y(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.y(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.y(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
y(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.y(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.y(a.x,b)+">"
if(m===8){q=A.fH(a.x)
p=a.y
return p.length>0?q+("<"+A.dG(p,b)+">"):q}if(m===10)return A.fz(a,b)
if(m===11)return A.dB(a,b,null)
if(m===12)return A.dB(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.a(b,o)
return b[o]}return"?"},
fH(a){var t=v.mangledGlobalNames[a]
if(t!=null)return t
return"minified:"+a},
f3(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
f2(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.cg(a,b,!1)
else if(typeof n=="number"){t=n
s=A.b2(a,5,"#")
r=A.ck(t)
for(q=0;q<t;++q)r[q]=s
p=A.b1(a,b,r)
o[b]=p
return p}else return n},
f0(a,b){return A.dx(a.tR,b)},
f_(a,b){return A.dx(a.eT,b)},
cg(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.dq(A.dn(a,null,b,!1))
s.set(b,t)
return t},
ch(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.dq(A.dn(a,b,c,!0))
r.set(c,s)
return s},
f1(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.cH(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
Y(a,b){b.a=A.fk
b.b=A.fl
return b},
b2(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.B(null,null)
t.w=b
t.as=c
s=A.Y(a,t)
a.eC.set(c,s)
return s},
dv(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.eY(a,b,s,c)
a.eC.set(s,t)
return t},
eY(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.ag(b))if(!(b===u.P||b===u.T))if(t!==6)s=t===7&&A.aw(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.B(null,null)
r.w=6
r.x=b
r.as=c
return A.Y(a,r)},
du(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.eW(a,b,s,c)
a.eC.set(s,t)
return t},
eW(a,b,c,d){var t,s
if(d){t=b.w
if(A.ag(b)||b===u.K)return b
else if(t===1)return A.b1(a,"d0",[b])
else if(b===u.P||b===u.T)return u.c}s=new A.B(null,null)
s.w=7
s.x=b
s.as=c
return A.Y(a,s)},
eZ(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.B(null,null)
t.w=13
t.x=b
t.as=r
s=A.Y(a,t)
a.eC.set(r,s)
return s},
b0(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
eV(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
b1(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.b0(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.B(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.Y(a,s)
a.eC.set(q,r)
return r},
cH(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.b0(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.B(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.Y(a,p)
a.eC.set(r,o)
return o},
dw(a,b,c){var t,s,r="+"+(b+"("+A.b0(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.B(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.Y(a,t)
a.eC.set(r,s)
return s},
dt(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.b0(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.b0(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.eV(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.B(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.Y(a,q)
a.eC.set(s,p)
return p},
cI(a,b,c,d){var t,s=b.as+("<"+A.b0(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.eX(a,b,c,s,d)
a.eC.set(s,t)
return t},
eX(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.ck(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.ad(a,b,s,0)
n=A.at(a,c,s,0)
return A.cI(a,o,n,c!==n)}}m=new A.B(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.Y(a,m)},
dn(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
dq(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.eQ(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.dp(a,s,m,l,!1)
else if(r===46)s=A.dp(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.ab(a.u,a.e,l.pop()))
break
case 94:l.push(A.eZ(a.u,l.pop()))
break
case 35:l.push(A.b2(a.u,5,"#"))
break
case 64:l.push(A.b2(a.u,2,"@"))
break
case 126:l.push(A.b2(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.eS(a,l)
break
case 38:A.eR(a,l)
break
case 63:q=a.u
l.push(A.dv(q,A.ab(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.du(q,A.ab(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.eP(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.dr(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.eU(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-2)
break
case 43:o=m.indexOf("(",s)
l.push(m.substring(s,o))
l.push(-4)
l.push(a.p)
a.p=l.length
s=o+1
break
default:throw"Bad character "+r}}}n=l.pop()
return A.ab(a.u,a.e,n)},
eQ(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
dp(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.f3(t,p.x)[q]
if(o==null)A.a_('No "'+q+'" in "'+A.eC(p)+'"')
d.push(A.ch(t,p,o))}else d.push(q)
return n},
eS(a,b){var t,s=a.u,r=A.dm(a,b),q=b.pop()
if(typeof q=="string")b.push(A.b1(s,q,r))
else{t=A.ab(s,a.e,q)
switch(t.w){case 11:b.push(A.cI(s,t,r,a.n))
break
default:b.push(A.cH(s,t,r))
break}}},
eP(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.dm(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.ab(q,a.e,p)
r=new A.bE()
r.a=t
r.b=o
r.c=n
b.push(A.dt(q,s,r))
return
case-4:b.push(A.dw(q,b.pop(),t))
return
default:throw A.b(A.b9("Unexpected state under `()`: "+A.m(p)))}},
eR(a,b){var t=b.pop()
if(0===t){b.push(A.b2(a.u,1,"0&"))
return}if(1===t){b.push(A.b2(a.u,4,"1&"))
return}throw A.b(A.b9("Unexpected extended operation "+A.m(t)))},
dm(a,b){var t=b.splice(a.p)
A.dr(a.u,a.e,t)
a.p=b.pop()
return t},
ab(a,b,c){if(typeof c=="string")return A.b1(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.eT(a,b,c)}else return c},
dr(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.ab(a,b,c[t])},
eU(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.ab(a,b,c[t])},
eT(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.b(A.b9("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.b(A.b9("Bad index "+c+" for "+b.h(0)))},
fX(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.o(a,b,null,c,null)
s.set(c,t)}return t},
o(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.ag(d))return!0
t=b.w
if(t===4)return!0
if(A.ag(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.o(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.T){if(r===7)return A.o(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.o(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.o(a,b.x,c,d,e))return!1
return A.o(a,A.cC(a,b),c,d,e)}if(t===6)return A.o(a,q,c,d,e)&&A.o(a,b.x,c,d,e)
if(r===7){if(A.o(a,b,c,d.x,e))return!0
return A.o(a,b,c,A.cC(a,d),e)}if(r===6)return A.o(a,b,c,q,e)||A.o(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.Z)return!0
p=t===10
if(p&&d===u._)return!0
if(r===12){if(b===u.g)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.o(a,k,c,j,e)||!A.o(a,j,e,k,c))return!1}return A.dC(a,b.x,c,d.x,e)}if(r===11){if(b===u.g)return!0
if(q)return!1
return A.dC(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.fo(a,b,c,d,e)}if(p&&r===10)return A.ft(a,b,c,d,e)
return!1},
dC(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.o(a2,a3.x,a4,a5.x,a6))return!1
t=a3.y
s=a5.y
r=t.a
q=s.a
p=r.length
o=q.length
if(p>o)return!1
n=o-p
m=t.b
l=s.b
k=m.length
j=l.length
if(p+k<o+j)return!1
for(i=0;i<p;++i){h=r[i]
if(!A.o(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.o(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.o(a2,l[i],a6,h,a4))return!1}g=t.c
f=s.c
e=g.length
d=f.length
for(c=0,b=0;b<d;b+=3){a=f[b]
for(;;){if(c>=e)return!1
a0=g[c]
c+=3
if(a<a0)return!1
a1=g[c-2]
if(a0<a){if(a1)return!1
continue}h=f[b+1]
if(a1&&!h)return!1
h=g[c-1]
if(!A.o(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
fo(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.ch(a,b,s[p])
return A.dy(a,q,null,c,d.y,e)}return A.dy(a,b.y,null,c,d.y,e)},
dy(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.o(a,b[t],d,e[t],f))return!1
return!0},
ft(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.o(a,s[t],c,r[t],e))return!1
return!0},
aw(a){var t=a.w,s=!0
if(!(a===u.P||a===u.T))if(!A.ag(a))if(t!==6)s=t===7&&A.aw(a.x)
return s},
ag(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
dx(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
ck(a){return a>0?new Array(a):v.typeUniverse.sEA},
B:function B(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
bE:function bE(){this.c=this.b=this.a=null},
cf:function cf(a){this.a=a},
bD:function bD(){},
b_:function b_(a){this.a=a},
ds(a,b,c){return 0},
x:function x(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
as:function as(a,b){this.a=a
this.$ti=b},
bR(a,b,c){return b.i("@<0>").aa(c).i("d4<1,2>").a(A.fM(a,new A.aD(b.i("@<0>").aa(c).i("aD<1,2>"))))},
el(a){return new A.K(a.i("K<0>"))},
d6(a){return new A.K(a.i("K<0>"))},
em(a,b){return b.i("d5<0>").a(A.fN(a,new A.K(b.i("K<0>"))))},
cG(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
en(a,b){var t,s,r=A.el(b)
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.ai)(a),++s)r.j(0,b.a(a[s]))
return r},
d7(a){var t,s
if(A.cP(a))return"{...}"
t=new A.aq("")
try{s={}
B.a.j($.z,a)
t.a+="{"
s.a=!0
a.N(0,new A.bU(s,t))
t.a+="}"}finally{if(0>=$.z.length)return A.a($.z,-1)
$.z.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
K:function K(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
bH:function bH(a){this.a=a
this.b=null},
aU:function aU(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
w:function w(){},
v:function v(){},
bU:function bU(a,b){this.a=a
this.b=b},
ap:function ap(){},
aZ:function aZ(){},
fy(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.dS(s)
r=A.V(String(t),null,null)
throw A.b(r)}r=A.cn(q)
return r},
cn(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.bF(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.cn(a[t])
return a},
eM(a,b,c,d,e,f,g,h){var t,s,r,q,p,o,n,m,l,k,j=h>>>2,i=3-(h&3)
for(t=b.length,s=a.length,r=f.$flags|0,q=c,p=0;q<d;++q){if(!(q<t))return A.a(b,q)
o=b[q]
p|=o
j=(j<<8|o)&16777215;--i
if(i===0){n=g+1
m=j>>>18&63
if(!(m<s))return A.a(a,m)
r&2&&A.q(f)
l=f.length
if(!(g<l))return A.a(f,g)
f[g]=a.charCodeAt(m)
g=n+1
m=j>>>12&63
if(!(m<s))return A.a(a,m)
if(!(n<l))return A.a(f,n)
f[n]=a.charCodeAt(m)
n=g+1
m=j>>>6&63
if(!(m<s))return A.a(a,m)
if(!(g<l))return A.a(f,g)
f[g]=a.charCodeAt(m)
g=n+1
m=j&63
if(!(m<s))return A.a(a,m)
if(!(n<l))return A.a(f,n)
f[n]=a.charCodeAt(m)
j=0
i=3}}if(p>=0&&p<=255){if(i<3){n=g+1
k=n+1
if(3-i===1){t=j>>>2&63
if(!(t<s))return A.a(a,t)
r&2&&A.q(f)
r=f.length
if(!(g<r))return A.a(f,g)
f[g]=a.charCodeAt(t)
t=j<<4&63
if(!(t<s))return A.a(a,t)
if(!(n<r))return A.a(f,n)
f[n]=a.charCodeAt(t)
g=k+1
if(!(k<r))return A.a(f,k)
f[k]=61
if(!(g<r))return A.a(f,g)
f[g]=61}else{t=j>>>10&63
if(!(t<s))return A.a(a,t)
r&2&&A.q(f)
r=f.length
if(!(g<r))return A.a(f,g)
f[g]=a.charCodeAt(t)
t=j>>>4&63
if(!(t<s))return A.a(a,t)
if(!(n<r))return A.a(f,n)
f[n]=a.charCodeAt(t)
g=k+1
t=j<<2&63
if(!(t<s))return A.a(a,t)
if(!(k<r))return A.a(f,k)
f[k]=a.charCodeAt(t)
if(!(g<r))return A.a(f,g)
f[g]=61}return 0}return(j<<2|3-i)>>>0}for(q=c;q<d;){if(!(q<t))return A.a(b,q)
o=b[q]
if(o>255)break;++q}if(!(q<t))return A.a(b,q)
throw A.b(A.cV(b,"Not a byte value at index "+q+": 0x"+B.b.aw(b[q],16),null))},
eL(a,b,c,d,e,a0){var t,s,r,q,p,o,n,m,l,k,j="Invalid encoding before padding",i="Invalid character",h=B.b.R(a0,2),g=a0&3,f=$.e3()
for(t=a.length,s=f.length,r=d.$flags|0,q=b,p=0;q<c;++q){if(!(q<t))return A.a(a,q)
o=a.charCodeAt(q)
p|=o
n=o&127
if(!(n<s))return A.a(f,n)
m=f[n]
if(m>=0){h=(h<<6|m)&16777215
g=g+1&3
if(g===0){l=e+1
r&2&&A.q(d)
n=d.length
if(!(e<n))return A.a(d,e)
d[e]=h>>>16&255
e=l+1
if(!(l<n))return A.a(d,l)
d[l]=h>>>8&255
l=e+1
if(!(e<n))return A.a(d,e)
d[e]=h&255
e=l
h=0}continue}else if(m===-1&&g>1){if(p>127)break
if(g===3){if((h&3)!==0)throw A.b(A.V(j,a,q))
l=e+1
r&2&&A.q(d)
t=d.length
if(!(e<t))return A.a(d,e)
d[e]=h>>>10
if(!(l<t))return A.a(d,l)
d[l]=h>>>2}else{if((h&15)!==0)throw A.b(A.V(j,a,q))
r&2&&A.q(d)
if(!(e<d.length))return A.a(d,e)
d[e]=h>>>4}k=(3-g)*3
if(o===37)k+=2
return A.dk(a,q+1,c,-k-1)}throw A.b(A.V(i,a,q))}if(p>=0&&p<=127)return(h<<2|g)>>>0
for(q=b;q<c;++q){if(!(q<t))return A.a(a,q)
if(a.charCodeAt(q)>127)break}throw A.b(A.V(i,a,q))},
eJ(a,b,c,d){var t=A.eK(a,b,c),s=(d&3)+(t-b),r=B.b.R(s,2)*3,q=s&3
if(q!==0&&t<c)r+=q-1
if(r>0)return new Uint8Array(r)
return $.e2()},
eK(a,b,c){var t,s=a.length,r=c,q=r,p=0
for(;;){if(!(q>b&&p<2))break
A:{--q
if(!(q>=0&&q<s))return A.a(a,q)
t=a.charCodeAt(q)
if(t===61){++p
r=q
break A}if((t|32)===100){if(q===b)break;--q
if(!(q>=0&&q<s))return A.a(a,q)
t=a.charCodeAt(q)}if(t===51){if(q===b)break;--q
if(!(q>=0&&q<s))return A.a(a,q)
t=a.charCodeAt(q)}if(t===37){++p
r=q
break A}break}}return r},
dk(a,b,c,d){var t,s,r
if(b===c)return d
t=-d-1
for(s=a.length;t>0;){if(!(b<s))return A.a(a,b)
r=a.charCodeAt(b)
if(t===3){if(r===61){t-=3;++b
break}if(r===37){--t;++b
if(b===c)break
if(!(b<s))return A.a(a,b)
r=a.charCodeAt(b)}else break}if((t>3?t-3:t)===2){if(r!==51)break;++b;--t
if(b===c)break
if(!(b<s))return A.a(a,b)
r=a.charCodeAt(b)}if((r|32)!==100)break;++b;--t
if(b===c)break}if(b!==c)throw A.b(A.V("Invalid padding character",a,b))
return-t-1},
d3(a,b,c){return new A.aE(a,b)},
fd(a){return a.av()},
eN(a,b){return new A.cc(a,[],A.fJ())},
eO(a,b,c){var t,s=new A.aq(""),r=A.eN(s,b)
r.V(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
bF:function bF(a,b){this.a=a
this.b=b
this.c=null},
bG:function bG(a){this.a=a},
ax:function ax(){},
bK:function bK(){},
ca:function ca(a){this.a=0
this.b=a},
bJ:function bJ(){},
c9:function c9(){this.a=0},
T:function T(){},
bd:function bd(){},
aE:function aE(a,b){this.a=a
this.b=b},
bn:function bn(a,b){this.a=a
this.b=b},
bm:function bm(){},
bP:function bP(a){this.b=a},
bO:function bO(a){this.a=a},
cd:function cd(){},
ce:function ce(a,b){this.a=a
this.b=b},
cc:function cc(a,b,c){this.c=a
this.a=b
this.b=c},
c7:function c7(){},
cj:function cj(a){this.b=0
this.c=a},
bS(a,b,c){var t,s,r
if(a>4294967295)A.a_(A.I(a,0,4294967295,"length",null))
t=A.e(new Array(a),c.i("h<0>"))
t.$flags=1
s=t
if(a!==0&&b!=null)for(t=s.length,r=0;r<t;++r)s[r]=b
return s},
ep(a,b,c){var t,s,r=A.e([],c.i("h<0>"))
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.ai)(a),++s)B.a.j(r,c.a(a[s]))
r.$flags=1
return r},
eo(a,b){var t,s
if(Array.isArray(a))return A.e(a.slice(0),b.i("h<0>"))
t=A.e([],b.i("h<0>"))
for(s=J.cx(a);s.m();)B.a.j(t,s.gq())
return t},
bT(a,b){var t=A.ep(a,!1,b)
t.$flags=3
return t},
eF(a,b,c){var t,s
A.dc(b,"start")
if(c!=null){t=c-b
if(t<0)throw A.b(A.I(c,b,null,"end",null))
if(t===0)return""}s=A.eG(a,b,c)
return s},
eG(a,b,c){var t=a.length
if(b>=t)return""
return A.ez(a,b,c==null||c>t?t:c)},
de(a,b,c){var t=J.cx(b)
if(!t.m())return a
if(c.length===0){do a+=A.m(t.gq())
while(t.m())}else{a+=A.m(t.gq())
while(t.m())a=a+c+A.m(t.gq())}return a},
bL(a,b,c){var t,s,r
for(t=a.length,s=0;s<t;++s){r=a[s]
if(r.b===b)return r}throw A.b(A.cV(b,"name","No enum value with that name"))},
bf(a){if(typeof a=="number"||A.cM(a)||a==null)return J.b7(a)
if(typeof a=="string")return JSON.stringify(a)
return A.ey(a)},
b9(a){return new A.b8(a)},
cy(a){return new A.C(!1,null,null,a)},
cV(a,b,c){return new A.C(!0,a,b,c)},
eB(a){var t=null
return new A.ao(t,t,!1,t,t,a)},
I(a,b,c,d,e){return new A.ao(b,c,!0,a,d,"Invalid value")},
c_(a,b,c){if(0>a||a>c)throw A.b(A.I(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.b(A.I(b,a,c,"end",null))
return b}return c},
dc(a,b){if(a<0)throw A.b(A.I(a,0,null,b,null))
return a},
d1(a,b,c,d){return new A.bg(b,!0,a,d,"Index out of range")},
c6(a){return new A.aT(a)},
di(a){return new A.bz(a)},
eD(a){return new A.aQ(a)},
U(a){return new A.bc(a)},
V(a,b,c){return new A.a2(a,b,c)},
ek(a,b,c){var t,s
if(A.cP(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.e([],u.s)
B.a.j($.z,a)
try{A.fx(a,t)}finally{if(0>=$.z.length)return A.a($.z,-1)
$.z.pop()}s=A.de(b,u.U.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
cz(a,b,c){var t,s
if(A.cP(a))return b+"..."+c
t=new A.aq(b)
B.a.j($.z,a)
try{s=t
s.a=A.de(s.a,a,", ")}finally{if(0>=$.z.length)return A.a($.z,-1)
$.z.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
fx(a,b){var t,s,r,q,p,o,n,m=a.gt(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.m())return
t=A.m(m.gq())
B.a.j(b,t)
l+=t.length+2;++k}if(!m.m()){if(k<=5)return
if(0>=b.length)return A.a(b,-1)
s=b.pop()
if(0>=b.length)return A.a(b,-1)
r=b.pop()}else{q=m.gq();++k
if(!m.m()){if(k<=4){B.a.j(b,A.m(q))
return}s=A.m(q)
if(0>=b.length)return A.a(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gq();++k
for(;m.m();q=p,p=o){o=m.gq();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2;--k}B.a.j(b,"...")
return}}r=A.m(q)
s=A.m(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.a.j(b,n)
B.a.j(b,r)
B.a.j(b,s)},
et(a,b){var t=B.c.gn(a)
b=B.c.gn(b)
b=A.eH(A.df(A.df($.e4(),t),b))
return b},
bC:function bC(){},
l:function l(){},
b8:function b8(a){this.a=a},
aR:function aR(){},
C:function C(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ao:function ao(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
bg:function bg(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
aT:function aT(a){this.a=a},
bz:function bz(a){this.a=a},
aQ:function aQ(a){this.a=a},
bc:function bc(a){this.a=a},
bs:function bs(){},
aP:function aP(){},
a2:function a2(a,b,c){this.a=a
this.b=b
this.c=c},
i:function i(){},
aL:function aL(){},
k:function k(){},
aq:function aq(a){this.a=a},
bI:function bI(){this.b=this.a=0},
ei(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a2.b,d=1-e,c=a2.b_(e),b=a2.c,a=b==null,a0=!a&&a2.a6(e).length===0,a1=a3.f
if(B.a.H(a1,0))t=B.j
else{s=a3.e
if(s==null)t=B.q
else if(!c.H(0,s))t=B.r
else t=!a2.d&&a1.length===0&&!a3.r?B.t:f}r=a3.b
q=B.a.H(a1,8)
if(q&&!a2.d){for(a=a3.d,s=a.length,p=f,o=0;o<s;++o){n=a[o]
if(n.a===B.y&&n.c===8)p=n.d}a=a0&&t==null&&a4!=null&&p===a4?e:d
if(a0)s=a4==null?-1:a4
else s=f
return new A.a1(r,e,b,a2.d,a2.e,a,new A.aO(e,a1,t,!1,f,!1,p,s))}if(q)r=r.a8(8,r.b0(B.ag,8))
s=A.e([],u.t)
for(m=a1.length,o=0;o<a1.length;a1.length===m||(0,A.ai)(a1),++o){l=a1[o]
if(l!==0&&l!==8)s.push(l)}if(a&&!a2.d&&t==null&&s.length!==0){a=B.a.gaX(s)
k=a>=1&&a<=7?B.d:B.f
if(e===0)b=k
else b=k===B.d?B.f:B.d}else k=f
if(b==null)j=f
else if(e===0)j=b
else{a=b===B.d?B.f:B.d
j=a}a=t==null
if(a)i=j==null?s.length!==0:B.a.aP(s,j.gaS(j))
else i=!1
if(!a){h=a2.d&&t===B.j?B.h:B.n
a=h===B.h
if(a)g=B.l
else{s=r.a
if(0>=s.length)return A.a(s,0)
s=s[0]
g=s==null?B.l:s}r=r.a8(0,r.ar(g,a,0))}else h=B.m
a=i?e:d
return new A.a1(r,a,b,!1,h,f,new A.aO(e,a1,t,i,k,q,f,f))},
Q:function Q(a,b){this.a=a
this.b=b},
R:function R(a,b){this.a=a
this.b=b},
F:function F(a,b){this.a=a
this.b=b},
aO:function aO(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
a1:function a1(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
d8(a,b,c,d,e,f,g,h){var t,s,r
if(!(a<16))return A.a(e,a)
t=e[a]
s=f[a]
r=Math.sqrt(t*t+s*s)
B.a.v(d,a,!1)
e.$flags&2&&A.q(e)
e[a]=0
f.$flags&2&&A.q(f)
f[a]=0
B.a.j(g,a)
B.a.j(h,new A.a9(B.y,c,a,b,B.c.E(r/140,0,1)))},
eu(a,b){var t,s,r,q,p,o,n
for(t=0,s=1/0,r=0;r<6;++r){q=B.v[r].a
p=q.a-a
o=q.b-b
n=p*p+o*o
if(n<s){s=n
t=r}}return t},
c1:function c1(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
bW:function bW(){},
aa:function aa(a,b){this.a=a
this.b=b},
a9:function a9(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
c2:function c2(a,b,c,d,e,f,g){var _=this
_.b=a
_.c=b
_.d=c
_.e=d
_.f=e
_.r=f
_.w=g},
bX:function bX(){},
bZ:function bZ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
bY:function bY(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
H:function H(a,b){this.a=a
this.b=b},
fV(a){A.M(a)
return a>=1&&a<=7},
fW(a){A.M(a)
return a>=9&&a<=15},
dg(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=new A.bI()
c.aG(a)
t=u.t
s=A.e([],t)
for(r=1;r<16;++r)s.push(r)
B.a.a7(s,8)
B.a.aC(s,c)
q=B.a.am(s,A.h1())
p=B.a.am(s,A.h2())
B.a.a7(s,q)
B.a.a7(s,p)
o=c.b1()?A.e([q,p],t):A.e([p,q],t)
n=2.62*Math.sqrt(3)/2
t=u.W
m=A.bS(16,null,t)
for(l=0,k=0;k<5;++k)for(j=k===4,i=k===2,h=k/2,g=25-k*n,f=0;f<=k;++f){if(i&&f===1)e=8
else if(j&&f===0)e=o[0]
else if(j&&f===4)e=o[1]
else{d=l+1
if(!(l>=0&&l<s.length))return A.a(s,l)
e=s[l]
l=d}B.a.v(m,e,new A.c(25+(f-h)*2.62,g))}B.a.v(m,0,B.l)
return new A.ar(A.bT(m,t))},
ar:function ar(a){this.a=a},
c3:function c3(a,b,c){this.a=a
this.b=b
this.c=c},
c:function c(a,b){this.a=a
this.b=b},
cF(a){var t,s,r=a.length,q=new DataView(new ArrayBuffer(r*8))
for(t=0;t<a.length;++t){s=a[t]
r=t*8
if(isNaN(s)){q.setUint32(r,0,!0)
q.setUint32(r+4,2146959360,!0)}else q.setFloat64(r,s,!0)}r=u.o.i("T.S").a(J.e8(B.Z.gak(q)))
return B.z.ga4().M(r)},
cE(a){var t,s,r,q,p,o,n=B.A.M(a),m=n.length
if(B.b.C(m,8)!==0)throw A.b(A.V("not a whole number of doubles",a,null))
t=n.BYTES_PER_ELEMENT
s=A.c_(0,null,B.b.aF(n.byteLength,t))
r=J.e7(B.a_.gak(n),n.byteOffset+0*t,s*t)
m=m/8|0
q=new Float64Array(m)
for(p=0;p<m;++p){o=r.getFloat64(p*8,!0)
if(!(p<m))return A.a(q,p)
q[p]=o}return q},
eI(a1,a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0=A.O(a1.k(0,"pos"))
if(a0==null){if(a2==null)throw A.b(B.O)
t=A.dg(a2)}else{s=A.cE(a0)
r=s.length
if(r!==32)throw A.b(B.N)
q=A.e([],u.v)
for(p=0;p<16;++p){o=p*2
if(!(o<r))return A.a(s,o)
n=s[o]
if(isNaN(n))o=a
else{++o
if(!(o<r))return A.a(s,o)
o=new A.c(n,s[o])}q.push(o)}t=new A.ar(A.bT(q,u.W))}m=J.b5(a1.k(0,"foul"),"timeout")
r=A.ac(a1.k(0,"shooter_side"))
l=r==null?a:B.c.B(r)
r=A.ac(a1.k(0,"duration_ms"))
r=r==null?a:B.c.B(r)
if(r==null)r=0
q=B.c.B(A.cK(a1.k(0,"next_side")))
o=A.O(a1.k(0,"group0"))
o=o==null?a:A.bL(B.u,o,u.O)
n=A.cl(a1.k(0,"break"))
k=A.bL(B.Y,A.N(a1.k(0,"hand")),u.V)
j=A.ac(a1.k(0,"winner"))
j=j==null?a:B.c.B(j)
if(m||l==null)i=a
else{i=A.e([],u.t)
h=u.M.a(a1.k(0,"potted"))
if(h==null)h=B.X
g=h.length
f=0
for(;f<h.length;h.length===g||(0,A.ai)(h),++f)i.push(B.c.B(A.cK(h[f])))
h=A.O(a1.k(0,"foul"))
h=h==null||h==="timeout"?a:A.bL(B.W,h,u.A)
g=A.cl(a1.k(0,"keeps"))
e=A.O(a1.k(0,"assigned"))
e=e==null?a:A.bL(B.u,e,u.O)
d=A.cl(a1.k(0,"respotted"))
c=A.ac(a1.k(0,"eight_pocket"))
c=c==null?a:B.c.B(c)
b=A.ac(a1.k(0,"called"))
b=b==null?a:B.c.B(b)
b=new A.aO(l,i,h,g===!0,e,d===!0,c,b)
i=b}return new A.bB(new A.a1(t,q,o,n===!0,k,j,i),r,m)},
dj(a,b){var t,s,r,q
for(t=a.length,s=b,r=0;r<t;++r){s^=a[r]
q=s&65535
s=(((s>>>16)*403+q*256&65535)<<16>>>0)+q*403>>>0}return B.e.b3(B.b.aw(s,16),8,"0")},
c8:function c8(a,b,c){this.a=a
this.b=b
this.c=c},
bB:function bB(a,b,c){this.a=a
this.b=b
this.c=c},
h3(a){throw A.t(new A.bo("Field '"+a+"' has been assigned during initialization."),new Error())},
fa(a,b,c,d){u.Z.a(a)
A.M(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()},
fb(a,b,c,d,e){u.Z.a(a)
A.M(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
ex(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=1000
try{t=A.da(a,b)
q=u.Y
s=A.e([],q)
for(p=t.a.a,o=p.length,n=0;n<o;++n){r=p[n]
m=h
if(!(r==null)){l=r.a
if(!isNaN(l)){k=B.c.F(l*1000)
m=B.b.C(k,g)===0?B.b.p(k,g):k/1000}}l=h
if(!(r==null)){j=r.b
if(!isNaN(j)){k=B.c.F(j*1000)
l=B.b.C(k,g)===0?B.b.p(k,g):k/1000}}J.e6(s,A.e([m,l],q))}s=B.i.al(A.bR(["pos",s],u.N,u.J),h)
return s}catch(i){return h}},
ew(b1,b2,b3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0=1000
try{t=A.da(b1,b2)
s=A.d9(b3)
if(s==null)return a9
g=s
f=A.cE(A.N(g.k(0,"v")))
e=f.length
if(e!==5)A.a_(B.P)
d=A.O(g.k(0,"cue"))
c=d==null?a9:A.cE(d)
if(0>=e)return A.a(f,0)
b=f[0]
if(1>=e)return A.a(f,1)
a=f[1]
if(2>=e)return A.a(f,2)
a0=f[2]
if(3>=e)return A.a(f,3)
a1=f[3]
if(4>=e)return A.a(f,4)
e=f[4]
a2=Math.atan2(a,b)
if(c==null)a3=a9
else{a3=c.length
if(0>=a3)return A.a(c,0)
a4=c[0]
if(1>=a3)return A.a(c,1)
a4=new A.c(a4,c[1])
a3=a4}g=A.ac(g.k(0,"called"))
g=g==null?a9:B.c.B(g)
r=new A.c8(new A.c1(a2,a0,a1,e,new A.c(b,a)),a3,g)
q=t.a
if(r.b!=null)q=q.a8(0,r.b)
p=new A.a1(q,t.b,t.c,t.d,t.e,a9,a9)
o=B.K.aD(q,r.a)
n=A.ei(p,o,r.c)
m=A.e([],u.I)
for(g=o.c,e=g.length,b=u.Y,a5=0;a5<g.length;g.length===e||(0,A.ai)(g),++a5){l=g[a5]
k=A.e([],b)
for(a=l,a0=a.length,a6=0;a6<a.length;a.length===a0||(0,A.ai)(a),++a6){j=a[a6]
a1=j
if(isNaN(a1))a1=a9
else{a7=B.c.F(a1*1000)
a1=B.b.C(a7,b0)===0?B.b.p(a7,b0):a7/1000}J.cw(k,a1)}J.cw(m,k)}i=A.e([],u.h)
for(k=o.d,g=k.length,e=u.f,a5=0;a5<k.length;k.length===g||(0,A.ai)(k),++a5){h=k[a5]
b=h.a
a7=B.c.F(h.b*1000)
a=B.b.C(a7,b0)===0?B.b.p(a7,b0):a7/1000
a0=h.c
a1=h.d
a7=B.c.F(h.e*1000)
a2=B.b.C(a7,b0)===0?B.b.p(a7,b0):a7/1000
J.cw(i,A.e([b.b,a,a0,a1,a2],e))}m=B.i.al(A.bR(["frames",m,"events",i,"duration",A.ev(o.w),"hash",new A.bB(n,B.c.F(o.w*1000),!1).gan()],u.N,u.K),a9)
return m}catch(a8){return a9}},
d9(a){var t
if(a==null||a.length===0)return null
t=B.i.aT(a,null)
return u.a.b(t)?t:null},
da(a,b){var t=A.d9(a)
if(t==null){if(b==null)throw A.b(B.M)
return new A.a1(A.dg(b),0,null,!0,B.h,null,null)}return A.eI(t,b).a},
ev(a){var t=B.c.F(a*1000)
return B.b.C(t,1000)===0?B.b.p(t,1000):t/1000},
fZ(){var t,s,r="Attempting to rewrap a JS function.",q={}
q.version=1
if(typeof A.cS()=="function")A.a_(A.cy(r))
t=function(a,b){return function(c,d){return a(b,c,d,arguments.length)}}(A.fa,A.cS())
s=$.cT()
t[s]=A.cS()
q.table=t
if(typeof A.cR()=="function")A.a_(A.cy(r))
t=function(a,b){return function(c,d,e){return a(b,c,d,e,arguments.length)}}(A.fb,A.cR())
t[s]=A.cR()
q.replay=t
v.G.poolEngine=q},
fG(a,b){var t
A.O(a)
A.cJ(b)
t=a==null?null:a
t=A.ex(t,b==null?null:B.c.B(b))
return t==null?null:t},
fA(a,b,c){var t,s,r=null
A.O(a)
A.cJ(b)
A.O(c)
t=a==null?r:a
s=b==null?r:B.c.B(b)
t=A.ew(t,s,c==null?r:c)
return t==null?r:t}},B={}
var w=[A,J,B]
var $={}
A.cA.prototype={}
J.bh.prototype={
K(a,b){return a===b},
gn(a){return A.bu(a)},
h(a){return"Instance of '"+A.bv(a)+"'"},
gu(a){return A.ae(A.cL(this))}}
J.bj.prototype={
h(a){return String(a)},
gn(a){return a?519018:218159},
gu(a){return A.ae(u.y)},
$ip:1,
$iP:1}
J.aA.prototype={
K(a,b){return null==b},
h(a){return"null"},
gn(a){return 0},
$ip:1}
J.aC.prototype={$iu:1}
J.X.prototype={
gn(a){return 0},
h(a){return String(a)}}
J.bt.prototype={}
J.aS.prototype={}
J.G.prototype={
h(a){var t=a[$.cT()]
if(t==null)return this.aE(a)
return"JavaScript function for "+J.b7(t)},
$ia3:1}
J.al.prototype={
gn(a){return 0},
h(a){return String(a)}}
J.am.prototype={
gn(a){return 0},
h(a){return String(a)}}
J.h.prototype={
j(a,b){A.L(a).c.a(b)
a.$flags&1&&A.q(a,29)
a.push(b)},
a7(a,b){var t
a.$flags&1&&A.q(a,"remove",1)
for(t=0;t<a.length;++t)if(J.b5(a[t],b)){a.splice(t,1)
return!0}return!1},
ah(a,b){A.L(a).i("i<1>").a(b)
a.$flags&1&&A.q(a,"addAll",2)
this.aI(a,b)
return},
aI(a,b){var t,s
u.b.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.b(A.U(a))
for(s=0;s<t;++s)a.push(b[s])},
aZ(a,b){var t,s=A.bS(a.length,"",u.N)
for(t=0;t<a.length;++t)this.v(s,t,A.m(a[t]))
return s.join(b)},
am(a,b){var t,s,r
A.L(a).i("P(1)").a(b)
t=a.length
for(s=0;s<t;++s){r=a[s]
if(b.$1(r))return r
if(a.length!==t)throw A.b(A.U(a))}throw A.b(A.d2())},
gaX(a){if(a.length>0)return a[0]
throw A.b(A.d2())},
aP(a,b){var t,s
A.L(a).i("P(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.b(A.U(a))}return!1},
aC(a,b){var t,s,r,q
a.$flags&2&&A.q(a,"shuffle")
t=a.length
while(t>1){s=b.b2(t);--t
r=a.length
if(!(t<r))return A.a(a,t)
q=a[t]
if(!(s>=0&&s<r))return A.a(a,s)
a[t]=a[s]
a[s]=q}},
H(a,b){var t
for(t=0;t<a.length;++t)if(J.b5(a[t],b))return!0
return!1},
gaq(a){return a.length!==0},
h(a){return A.cz(a,"[","]")},
gt(a){return new J.a0(a,a.length,A.L(a).i("a0<1>"))},
gn(a){return A.bu(a)},
gl(a){return a.length},
v(a,b,c){A.L(a).c.a(c)
a.$flags&2&&A.q(a)
if(!(b>=0&&b<a.length))throw A.b(A.dK(a,b))
a[b]=c},
$ii:1,
$in:1}
J.bi.prototype={
b4(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.bv(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.bN.prototype={}
J.a0.prototype={
gq(){var t=this.d
return t==null?this.$ti.c.a(t):t},
m(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.ai(r)
throw A.b(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iW:1}
J.aB.prototype={
a3(a,b){var t
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=B.b.gT(b)
if(this.gT(a)===t)return 0
if(this.gT(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gT(a){return a===0?1/a<0:a<0},
B(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.b(A.c6(""+a+".toInt()"))},
F(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.b(A.c6(""+a+".round()"))},
E(a,b,c){if(B.b.a3(b,c)>0)throw A.b(A.dI(b))
if(this.a3(a,b)<0)return b
if(this.a3(a,c)>0)return c
return a},
U(a,b){var t
if(b>20)throw A.b(A.I(b,0,20,"fractionDigits",null))
t=a.toFixed(b)
if(a===0&&this.gT(a))return"-"+t
return t},
aw(a,b){var t,s,r,q,p
if(b<2||b>36)throw A.b(A.I(b,2,36,"radix",null))
t=a.toString(b)
s=t.length
r=s-1
if(!(r>=0))return A.a(t,r)
if(t.charCodeAt(r)!==41)return t
q=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(t)
if(q==null)A.a_(A.c6("Unexpected toString result: "+t))
s=q.length
if(1>=s)return A.a(q,1)
t=q[1]
if(3>=s)return A.a(q,3)
p=+q[3]
s=q[2]
if(s!=null){t+=s
p-=s.length}return t+B.e.W("0",p)},
h(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gn(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
C(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
return t+b},
aF(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.ag(a,b)},
p(a,b){return(a|0)===a?a/b|0:this.ag(a,b)},
ag(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.b(A.c6("Result of truncating division is "+A.m(t)+": "+A.m(a)+" ~/ "+b))},
aB(a,b){if(b<0)throw A.b(A.dI(b))
return b>31?0:a<<b>>>0},
R(a,b){var t
if(a>0)t=this.aN(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
aN(a,b){return b>31?0:a>>>b},
gu(a){return A.ae(u.H)},
$if:1,
$iD:1}
J.az.prototype={
gu(a){return A.ae(u.S)},
$ip:1,
$id:1}
J.bk.prototype={
gu(a){return A.ae(u.i)},
$ip:1}
J.ak.prototype={
G(a,b,c){return a.substring(b,A.c_(b,c,a.length))},
W(a,b){var t,s
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.b(B.I)
for(t=a,s="";;){if((b&1)===1)s=t+s
b=b>>>1
if(b===0)break
t+=t}return s},
b3(a,b,c){var t=b-a.length
if(t<=0)return a
return this.W(c,t)+a},
h(a){return a},
gn(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gu(a){return A.ae(u.N)},
gl(a){return a.length},
$ip:1,
$ij:1}
A.bo.prototype={
h(a){return"LateInitializationError: "+this.a}}
A.c0.prototype={}
A.ay.prototype={}
A.a6.prototype={
gt(a){var t=this
return new A.a7(t,t.gl(t),A.Z(t).i("a7<a6.E>"))},
gI(a){return this.gl(this)===0}}
A.a7.prototype={
gq(){var t=this.d
return t==null?this.$ti.c.a(t):t},
m(){var t,s=this,r=s.a,q=J.dL(r),p=q.gl(r)
if(s.b!==p)throw A.b(A.U(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.S(r,t);++s.c
return!0},
$iW:1}
A.E.prototype={}
A.aN.prototype={}
A.c4.prototype={
A(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
if(q==null)return null
t=Object.create(null)
s=r.b
if(s!==-1)t.arguments=q[s+1]
s=r.c
if(s!==-1)t.argumentsExpr=q[s+1]
s=r.d
if(s!==-1)t.expr=q[s+1]
s=r.e
if(s!==-1)t.method=q[s+1]
s=r.f
if(s!==-1)t.receiver=q[s+1]
return t}}
A.aM.prototype={
h(a){return"Null check operator used on a null value"}}
A.bl.prototype={
h(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.bA.prototype={
h(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.bV.prototype={
h(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.S.prototype={
h(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.dR(s==null?"unknown":s)+"'"},
$ia3:1,
gb7(){return this},
$C:"$1",
$R:1,
$D:null}
A.ba.prototype={$C:"$0",$R:0}
A.bb.prototype={$C:"$2",$R:2}
A.by.prototype={}
A.bx.prototype={
h(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.dR(t)+"'"}}
A.aj.prototype={
K(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.aj))return!1
return this.$_target===b.$_target&&this.a===b.a},
gn(a){return(A.dO(this.a)^A.bu(this.$_target))>>>0},
h(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.bv(this.a)+"'")}}
A.bw.prototype={
h(a){return"RuntimeError: "+this.a}}
A.aD.prototype={
gl(a){return this.a},
gI(a){return this.a===0},
gJ(){return new A.a5(this,this.$ti.i("a5<1>"))},
k(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.aY(b)},
aY(a){var t,s,r=this.d
if(r==null)return null
t=r[J.b6(a)&1073741823]
s=this.ap(t,a)
if(s<0)return null
return t[s].b},
v(a,b,c){var t,s,r,q,p,o,n=this,m=n.$ti
m.c.a(b)
m.y[1].a(c)
if(typeof b=="string"){t=n.b
n.a9(t==null?n.b=n.a0():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=n.c
n.a9(s==null?n.c=n.a0():s,b,c)}else{r=n.d
if(r==null)r=n.d=n.a0()
q=J.b6(b)&1073741823
p=r[q]
if(p==null)r[q]=[n.a1(b,c)]
else{o=n.ap(p,b)
if(o>=0)p[o].b=c
else p.push(n.a1(b,c))}}},
N(a,b){var t,s,r=this
r.$ti.i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.b(A.U(r))
t=t.c}},
a9(a,b,c){var t,s=this.$ti
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.a1(b,c)
else t.b=c},
a1(a,b){var t=this,s=t.$ti,r=new A.bQ(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else t.f=t.f.c=r;++t.a
t.r=t.r+1&1073741823
return r},
ap(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.b5(a[s].a,b))return s
return-1},
h(a){return A.d7(this)},
a0(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$id4:1}
A.bQ.prototype={}
A.a5.prototype={
gl(a){return this.a.a},
gI(a){return this.a.a===0},
gt(a){var t=this.a
return new A.aF(t,t.r,t.e,this.$ti.i("aF<1>"))}}
A.aF.prototype={
gq(){return this.d},
m(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.b(A.U(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iW:1}
A.cr.prototype={
$1(a){return this.a(a)},
$S:1}
A.cs.prototype={
$2(a,b){return this.a(a,b)},
$S:3}
A.ct.prototype={
$1(a){return this.a(A.N(a))},
$S:4}
A.a8.prototype={
gu(a){return B.a9},
aQ(a,b,c){var t
A.cm(a,b,c)
t=new Uint8Array(a,b)
return t},
aj(a){return this.aQ(a,0,null)},
ai(a,b,c){var t
A.cm(a,b,c)
t=new DataView(a,b,c)
return t},
$ip:1,
$ia8:1}
A.aJ.prototype={
gak(a){if(((a.$flags|0)&2)!==0)return new A.ci(a.buffer)
else return a.buffer}}
A.ci.prototype={
aj(a){var t=A.es(this.a,0,null)
t.$flags=3
return t},
ai(a,b,c){var t=A.eq(this.a,b,c)
t.$flags=3
return t}}
A.aG.prototype={
gu(a){return B.aa},
$ip:1}
A.an.prototype={
gl(a){return a.length},
$ia4:1}
A.aH.prototype={$ii:1,$in:1}
A.aI.prototype={$ii:1,$in:1}
A.bq.prototype={
gu(a){return B.ab},
$ip:1,
$ibM:1}
A.br.prototype={
gu(a){return B.ac},
$ip:1}
A.aK.prototype={
gu(a){return B.ae},
gl(a){return a.length},
$ip:1,
$icD:1}
A.aV.prototype={}
A.aW.prototype={}
A.aX.prototype={}
A.aY.prototype={}
A.B.prototype={
i(a){return A.ch(v.typeUniverse,this,a)},
aa(a){return A.f1(v.typeUniverse,this,a)}}
A.bE.prototype={}
A.cf.prototype={
h(a){return A.y(this.a,null)}}
A.bD.prototype={
h(a){return this.a}}
A.b_.prototype={}
A.x.prototype={
gq(){var t=this.b
return t==null?this.$ti.c.a(t):t},
aM(a,b){var t,s,r
a=A.M(a)
b=b
t=this.a
for(;;)try{s=t(this,a,b)
return s}catch(r){b=r
a=1}},
m(){var t,s,r,q,p=this,o=null,n=0
for(;;){t=p.d
if(t!=null)try{if(t.m()){p.b=t.gq()
return!0}else p.d=null}catch(s){o=s
n=1
p.d=null}r=p.aM(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.ds
return!1}if(0>=q.length)return A.a(q,-1)
p.a=q.pop()
n=0
o=null
continue}if(2===r){n=0
o=null
continue}if(3===r){o=p.c
p.c=null
q=p.e
if(q==null||q.length===0){p.b=null
p.a=A.ds
throw o
return!1}if(0>=q.length)return A.a(q,-1)
p.a=q.pop()
n=1
continue}throw A.b(A.eD("sync*"))}return!1},
b8(a){var t,s,r=this
if(a instanceof A.as){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.a.j(s,r.a)
r.a=t
return 2}else{r.d=J.cx(a)
return 2}},
$iW:1}
A.as.prototype={
gt(a){return new A.x(this.a(),this.$ti.i("x<1>"))}}
A.K.prototype={
gt(a){var t=this,s=new A.aU(t,t.r,A.Z(t).i("aU<1>"))
s.c=t.e
return s},
gl(a){return this.a},
H(a,b){var t
if(typeof b=="number"&&(b&1073741823)===b){t=this.c
if(t==null)return!1
return u.Q.a(t[b])!=null}else return this.aJ(b)},
aJ(a){var t=this.d
if(t==null)return!1
return this.ad(t[this.ac(a)],a)>=0},
j(a,b){var t,s,r=this
A.Z(r).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.ab(t==null?r.b=A.cG():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.ab(s==null?r.c=A.cG():s,b)}else return r.aH(b)},
aH(a){var t,s,r,q=this
A.Z(q).c.a(a)
t=q.d
if(t==null)t=q.d=A.cG()
s=q.ac(a)
r=t[s]
if(r==null)t[s]=[q.Y(a)]
else{if(q.ad(r,a)>=0)return!1
r.push(q.Y(a))}return!0},
ab(a,b){A.Z(this).c.a(b)
if(u.Q.a(a[b])!=null)return!1
a[b]=this.Y(b)
return!0},
Y(a){var t=this,s=new A.bH(A.Z(t).c.a(a))
if(t.e==null)t.e=t.f=s
else t.f=t.f.b=s;++t.a
t.r=t.r+1&1073741823
return s},
ac(a){return J.b6(a)&1073741823},
ad(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.b5(a[s].a,b))return s
return-1},
$id5:1}
A.bH.prototype={}
A.aU.prototype={
gq(){var t=this.d
return t==null?this.$ti.c.a(t):t},
m(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.b(A.U(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.i("1?").a(s.a)
t.c=s.b
return!0}},
$iW:1}
A.w.prototype={
gt(a){return new A.a7(a,a.length,A.b3(a).i("a7<w.E>"))},
S(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
gaq(a){return a.length!==0},
h(a){return A.cz(a,"[","]")}}
A.v.prototype={
N(a,b){var t,s,r,q=A.Z(this)
q.i("~(v.K,v.V)").a(b)
for(t=this.gJ(),t=t.gt(t),q=q.i("v.V");t.m();){s=t.gq()
r=this.k(0,s)
b.$2(s,r==null?q.a(r):r)}},
gl(a){var t=this.gJ()
return t.gl(t)},
gI(a){var t=this.gJ()
return t.gI(t)},
h(a){return A.d7(this)},
$ibp:1}
A.bU.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.m(a)
s.a=(s.a+=t)+": "
t=A.m(b)
s.a+=t},
$S:2}
A.ap.prototype={
h(a){return A.cz(this,"{","}")},
$ii:1}
A.aZ.prototype={}
A.bF.prototype={
k(a,b){var t,s=this.b
if(s==null)return this.c.k(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.aL(b):t}},
gl(a){return this.b==null?this.c.a:this.O().length},
gI(a){return this.gl(0)===0},
gJ(){if(this.b==null){var t=this.c
return new A.a5(t,t.$ti.i("a5<1>"))}return new A.bG(this)},
N(a,b){var t,s,r,q,p=this
u.e.a(b)
if(p.b==null)return p.c.N(0,b)
t=p.O()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.cn(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.b(A.U(p))}},
O(){var t=u.M.a(this.c)
if(t==null)t=this.c=A.e(Object.keys(this.a),u.s)
return t},
aL(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.cn(this.a[a])
return this.b[a]=t}}
A.bG.prototype={
gl(a){return this.a.gl(0)},
S(a,b){var t=this.a
if(t.b==null)t=t.gJ().S(0,b)
else{t=t.O()
if(!(b>=0&&b<t.length))return A.a(t,b)
t=t[b]}return t},
gt(a){var t=this.a
if(t.b==null){t=t.gJ()
t=t.gt(t)}else{t=t.O()
t=new J.a0(t,t.length,A.L(t).i("a0<1>"))}return t}}
A.ax.prototype={
ga4(){return B.B}}
A.bK.prototype={
M(a){var t
u.L.a(a)
t=a.length
if(t===0)return""
t=new A.ca("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/").aW(a,0,t,!0)
t.toString
return A.eF(t,0,null)}}
A.ca.prototype={
aW(a,b,c,d){var t,s,r,q,p
u.L.a(a)
t=this.a
s=(t&3)+(c-b)
r=B.b.p(s,3)
q=r*4
if(s-r*3>0)q+=4
p=new Uint8Array(q)
this.a=A.eM(this.b,a,b,c,!0,p,0,t)
if(q>0)return p
return null}}
A.bJ.prototype={
M(a){var t,s,r,q=A.c_(0,null,a.length)
if(0===q)return new Uint8Array(0)
t=new A.c9()
s=t.aU(a,0,q)
s.toString
r=t.a
if(r<-1)A.a_(A.V("Missing padding character",a,q))
if(r>0)A.a_(A.V("Invalid length, must be multiple of four",a,q))
t.a=-1
return s}}
A.c9.prototype={
aU(a,b,c){var t,s=this,r=s.a
if(r<0){s.a=A.dk(a,b,c,r)
return null}if(b===c)return new Uint8Array(0)
t=A.eJ(a,b,c,r)
s.a=A.eL(a,b,c,t,0,s.a)
return t}}
A.T.prototype={}
A.bd.prototype={}
A.aE.prototype={
h(a){var t=A.bf(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.bn.prototype={
h(a){return"Cyclic error in JSON stringify"}}
A.bm.prototype={
aT(a,b){var t=A.fy(a,this.gaV().a)
return t},
al(a,b){var t=A.eO(a,this.ga4().b,null)
return t},
ga4(){return B.U},
gaV(){return B.T}}
A.bP.prototype={}
A.bO.prototype={}
A.cd.prototype={
aA(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.e.G(a,s,r)
s=r+1
p=A.r(92)
t.a+=p
p=A.r(117)
t.a+=p
p=A.r(100)
t.a+=p
p=q>>>8&15
p=A.r(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.r(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.r(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.e.G(a,s,r)
s=r+1
p=A.r(92)
t.a+=p
switch(q){case 8:p=A.r(98)
t.a+=p
break
case 9:p=A.r(116)
t.a+=p
break
case 10:p=A.r(110)
t.a+=p
break
case 12:p=A.r(102)
t.a+=p
break
case 13:p=A.r(114)
t.a+=p
break
default:p=A.r(117)
t.a+=p
p=A.r(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.r(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.r(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.e.G(a,s,r)
s=r+1
p=A.r(92)
t.a+=p
p=A.r(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.e.G(a,s,n)},
X(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.b(new A.bn(a,null))}B.a.j(t,a)},
V(a){var t,s,r,q,p=this
if(p.az(a))return
p.X(a)
try{t=p.b.$1(a)
if(!p.az(t)){r=A.d3(a,null,p.gae())
throw A.b(r)}r=p.a
if(0>=r.length)return A.a(r,-1)
r.pop()}catch(q){s=A.dS(q)
r=A.d3(a,s,p.gae())
throw A.b(r)}},
az(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.c.h(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.aA(a)
t.a+='"'
return!0}else if(u.j.b(a)){r.X(a)
r.b5(a)
t=r.a
if(0>=t.length)return A.a(t,-1)
t.pop()
return!0}else if(a instanceof A.v){r.X(a)
s=r.b6(a)
t=r.a
if(0>=t.length)return A.a(t,-1)
t.pop()
return s}else return!1},
b5(a){var t,s=this.c
s.a+="["
if(J.e9(a)){if(0>=a.length)return A.a(a,0)
this.V(a[0])
for(t=1;t<a.length;++t){s.a+=","
this.V(a[t])}}s.a+="]"},
b6(a){var t,s,r,q,p,o,n=this,m={}
if(a.gI(a)){n.c.a+="{}"
return!0}t=a.gl(a)*2
s=A.bS(t,null,u.X)
r=m.a=0
m.b=!0
a.N(0,new A.ce(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.aA(A.N(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.a(s,o)
n.V(s[o])}q.a+="}"
return!0}}
A.ce.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.a.v(t,s.a++,a)
B.a.v(t,s.a++,b)},
$S:2}
A.cc.prototype={
gae(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.c7.prototype={
M(a){var t,s,r,q,p,o
A.N(a)
t=a.length
s=A.c_(0,null,t)
if(s===0)return new Uint8Array(0)
r=s*3
q=new Uint8Array(r)
p=new A.cj(q)
if(p.aK(a,0,s)!==s){o=s-1
if(!(o>=0&&o<t))return A.a(a,o)
p.a2()}return new Uint8Array(q.subarray(0,A.fc(0,p.b,r)))}}
A.cj.prototype={
a2(){var t,s=this,r=s.c,q=s.b,p=s.b=q+1
r.$flags&2&&A.q(r)
t=r.length
if(!(q<t))return A.a(r,q)
r[q]=239
q=s.b=p+1
if(!(p<t))return A.a(r,p)
r[p]=191
s.b=q+1
if(!(q<t))return A.a(r,q)
r[q]=189},
aO(a,b){var t,s,r,q,p,o=this
if((b&64512)===56320){t=65536+((a&1023)<<10)|b&1023
s=o.c
r=o.b
q=o.b=r+1
s.$flags&2&&A.q(s)
p=s.length
if(!(r<p))return A.a(s,r)
s[r]=t>>>18|240
r=o.b=q+1
if(!(q<p))return A.a(s,q)
s[q]=t>>>12&63|128
q=o.b=r+1
if(!(r<p))return A.a(s,r)
s[r]=t>>>6&63|128
o.b=q+1
if(!(q<p))return A.a(s,q)
s[q]=t&63|128
return!0}else{o.a2()
return!1}},
aK(a,b,c){var t,s,r,q,p,o,n,m,l=this
if(b!==c){t=c-1
if(!(t>=0&&t<a.length))return A.a(a,t)
t=(a.charCodeAt(t)&64512)===55296}else t=!1
if(t)--c
for(t=l.c,s=t.$flags|0,r=t.length,q=a.length,p=b;p<c;++p){if(!(p<q))return A.a(a,p)
o=a.charCodeAt(p)
if(o<=127){n=l.b
if(n>=r)break
l.b=n+1
s&2&&A.q(t)
t[n]=o}else{n=o&64512
if(n===55296){if(l.b+4>r)break
n=p+1
if(!(n<q))return A.a(a,n)
if(l.aO(o,a.charCodeAt(n)))p=n}else if(n===56320){if(l.b+3>r)break
l.a2()}else if(o<=2047){n=l.b
m=n+1
if(m>=r)break
l.b=m
s&2&&A.q(t)
if(!(n<r))return A.a(t,n)
t[n]=o>>>6|192
l.b=m+1
t[m]=o&63|128}else{n=l.b
if(n+2>=r)break
m=l.b=n+1
s&2&&A.q(t)
if(!(n<r))return A.a(t,n)
t[n]=o>>>12|224
n=l.b=m+1
if(!(m<r))return A.a(t,m)
t[m]=o>>>6&63|128
l.b=n+1
if(!(n<r))return A.a(t,n)
t[n]=o&63|128}}}return p}}
A.bC.prototype={
h(a){return this.P()},
$ibe:1}
A.l.prototype={}
A.b8.prototype={
h(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.bf(t)
return"Assertion failed"}}
A.aR.prototype={}
A.C.prototype={
ga_(){return"Invalid argument"+(!this.a?"(s)":"")},
gZ(){return""},
h(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+q,o=t.ga_()+r+p
if(!t.a)return o
return o+t.gZ()+": "+A.bf(t.ga5())},
ga5(){return this.b}}
A.ao.prototype={
ga5(){return A.ac(this.b)},
ga_(){return"RangeError"},
gZ(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.m(r):""
else if(r==null)t=": Not greater than or equal to "+A.m(s)
else if(r>s)t=": Not in inclusive range "+A.m(s)+".."+A.m(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.m(s)
return t}}
A.bg.prototype={
ga5(){return A.M(this.b)},
ga_(){return"RangeError"},
gZ(){if(A.M(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gl(a){return this.f}}
A.aT.prototype={
h(a){return"Unsupported operation: "+this.a}}
A.bz.prototype={
h(a){return"UnimplementedError: "+this.a}}
A.aQ.prototype={
h(a){return"Bad state: "+this.a}}
A.bc.prototype={
h(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.bf(t)+"."}}
A.bs.prototype={
h(a){return"Out of Memory"},
$il:1}
A.aP.prototype={
h(a){return"Stack Overflow"},
$il:1}
A.a2.prototype={
h(a){var t,s,r,q,p,o,n,m,l,k,j,i=this.a,h=""!==i?"FormatException: "+i:"FormatException",g=this.c,f=this.b
if(typeof f=="string"){if(g!=null)t=g<0||g>f.length
else t=!1
if(t)g=null
if(g==null){if(f.length>78)f=B.e.G(f,0,75)+"..."
return h+"\n"+f}for(s=f.length,r=1,q=0,p=!1,o=0;o<g;++o){if(!(o<s))return A.a(f,o)
n=f.charCodeAt(o)
if(n===10){if(q!==o||!p)++r
q=o+1
p=!1}else if(n===13){++r
q=o+1
p=!0}}h=r>1?h+(" (at line "+r+", character "+(g-q+1)+")\n"):h+(" (at character "+(g+1)+")\n")
for(o=g;o<s;++o){if(!(o>=0))return A.a(f,o)
n=f.charCodeAt(o)
if(n===10||n===13){s=o
break}}m=""
if(s-q>78){l="..."
if(g-q<75){k=q+75
j=q}else{if(s-g<75){j=s-75
k=s
l=""}else{j=g-36
k=g+36}m="..."}}else{k=s
j=q
l=""}return h+m+B.e.G(f,j,k)+l+"\n"+B.e.W(" ",g-j+m.length)+"^\n"}else return g!=null?h+(" (at offset "+A.m(g)+")"):h}}
A.i.prototype={
gl(a){var t,s=this.gt(this)
for(t=0;s.m();)++t
return t},
S(a,b){var t,s
A.dc(b,"index")
t=this.gt(this)
for(s=b;t.m();){if(s===0)return t.gq();--s}throw A.b(A.d1(b,b-s,this,"index"))},
h(a){return A.ek(this,"(",")")}}
A.aL.prototype={
gn(a){return A.k.prototype.gn.call(this,0)},
h(a){return"null"}}
A.k.prototype={$ik:1,
K(a,b){return this===b},
gn(a){return A.bu(this)},
h(a){return"Instance of '"+A.bv(this)+"'"},
gu(a){return A.fP(this)},
toString(){return this.h(this)}}
A.aq.prototype={
gl(a){return this.a.length},
h(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$ieE:1}
A.bI.prototype={
aG(a){var t,s,r,q,p,o,n,m=this,l=4294967296,k=a<0?-1:0
do{t=a>>>0
a=B.b.p(a-t,l)
s=a>>>0
a=B.b.p(a-s,l)
r=(~t>>>0)+(t<<21>>>0)
q=r>>>0
s=(~s>>>0)+((s<<21|t>>>11)>>>0)+B.b.p(r-q,l)>>>0
r=((q^(q>>>24|s<<8))>>>0)*265
t=r>>>0
s=((s^s>>>24)>>>0)*265+B.b.p(r-t,l)>>>0
r=((t^(t>>>14|s<<18))>>>0)*21
t=r>>>0
s=((s^s>>>14)>>>0)*21+B.b.p(r-t,l)>>>0
t=(t^(t>>>28|s<<4))>>>0
s=(s^s>>>28)>>>0
r=(t<<31>>>0)+t
q=r>>>0
p=B.b.p(r-q,l)
r=m.a*1037
o=m.a=r>>>0
n=m.b*1037+B.b.p(r-o,l)>>>0
m.b=n
o=(o^q)>>>0
m.a=o
p=(n^s+((s<<31|t>>>1)>>>0)+p>>>0)>>>0
m.b=p}while(a!==k)
if(p===0&&o===0)m.a=23063
m.D()
m.D()
m.D()
m.D()},
D(){var t=this,s=t.a,r=4294901760*s,q=r>>>0,p=55905*s,o=p>>>0,n=o+q+t.b
s=n>>>0
t.a=s
t.b=B.b.p(p-o+(r-q)+(n-s),4294967296)>>>0},
b2(a){var t,s,r,q=this
if(a<=0||a>4294967296)throw A.b(A.eB("max must be in range 0 < max \u2264 2^32, was "+a))
t=a-1
if((a&t)>>>0===0){q.D()
return(q.a&t)>>>0}do{q.D()
s=q.a
r=s%a}while(s-r+a>=4294967296)
return r},
b1(){this.D()
return(this.a&1)===0},
$ieA:1}
A.Q.prototype={
P(){return"BallGroup."+this.b},
H(a,b){var t
A.M(b)
if(this===B.d)t=b>=1&&b<=7
else t=b>=9&&b<=15
return t}}
A.R.prototype={
P(){return"BallInHand."+this.b}}
A.F.prototype={
P(){return"Foul."+this.b}}
A.aO.prototype={}
A.a1.prototype={
a6(a){var t,s,r,q,p,o,n=this.c
if(n==null)t=null
else if(a===0)t=n
else{n=n===B.d?B.f:B.d
t=n}if(t==null)return B.w
n=A.e([],u.t)
for(s=this.a.gL(),r=s.$ti,s=new A.x(s.a(),r.i("x<1>")),q=t===B.d,r=r.c;s.m();){p=s.b
if(p==null)p=r.a(p)
if(q)o=p>=1&&p<=7
else o=p>=9&&p<=15
if(o)n.push(p)}return n},
b_(a){var t,s,r,q,p=this
if(p.d){t=A.d6(u.S)
for(s=p.a.gL(),r=s.$ti,s=new A.x(s.a(),r.i("x<1>")),r=r.c;s.m();){q=s.b
if(q==null)q=r.a(q)
if(q!==0)t.j(0,q)}return t}if(p.c==null){t=A.d6(u.S)
for(s=p.a.gL(),r=s.$ti,s=new A.x(s.a(),r.i("x<1>")),r=r.c;s.m();){q=s.b
if(q==null)q=r.a(q)
if(q!==0&&q!==8)t.j(0,q)}return t}t=p.a6(a).length
if(t===0)return A.em([8],u.S)
t=p.a6(a)
return A.en(t,A.L(t).c)}}
A.c1.prototype={
gao(){return this.e},
h(a){var t=this
return"Shot(angle: "+B.c.U(t.a,3)+", power: "+B.c.U(t.b,2)+", side: "+A.m(t.c)+", follow: "+A.m(t.d)+")"}}
A.bW.prototype={}
A.aa.prototype={
P(){return"ShotEventKind."+this.b}}
A.a9.prototype={}
A.c2.prototype={}
A.bX.prototype={
aD(c0,c1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4={},b5=new Float64Array(16),b6=new Float64Array(16),b7=new Float64Array(16),b8=new Float64Array(16),b9=A.bS(16,!1,u.y)
for(t=c0.a,s=t.length,r=0;r<16;++r){if(!(r<s))return A.a(t,r)
q=t[r]
if(q!=null){p=q.a
if(!(r<16))return A.a(b5,r)
b5[r]=p
p=q.b
if(!(r<16))return A.a(b6,r)
b6[r]=p
B.a.v(b9,r,!0)}}o=A.e([],u.q)
n=A.e([],u.t)
m=A.e([],u.w)
b4.a=null
b4.b=!1
t=c1.b
l=140*B.c.E(t,0,1)
k=c1.gao()
if(b9[0]){if(0>=16)return A.a(b7,0)
b7[0]=k.a*l
if(0>=16)return A.a(b8,0)
b8[0]=k.b*l
B.a.j(o,new A.a9(B.a6,0,0,-1,t))}t=c1.d
j=k.a*l*0.55*B.c.E(t,-1,1)
i=k.b*l*0.55*B.c.E(t,-1,1)
b4.c=l*0.18*B.c.E(c1.c,-1,1)
h=new A.bZ(!0,b9,b5,b6,m)
g=new A.bY(b4,b7,b8,o,B.J)
h.$0()
for(f=0;f<12e3;){++f
e=f*0.0020833333333333333
for(d=!1,r=0;r<16;++r){if(!b9[r])continue
t=b7[r]
s=b8[r]
c=Math.sqrt(t*t+s*s)
if(c===0)continue
b=c-(8+0.12*c)*0.0020833333333333333
if(b<=0){if(!(r<16))return A.a(b7,r)
b7[r]=0
if(!(r<16))return A.a(b8,r)
b8[r]=0
continue}t=b7[r]
s=b/c
if(!(r<16))return A.a(b7,r)
b7[r]=t*s
t=b8[r]
if(!(r<16))return A.a(b8,r)
b8[r]=t*s
s=b5[r]
t=b7[r]
if(!(r<16))return A.a(b5,r)
b5[r]=s+t*0.0020833333333333333
t=b6[r]
s=b8[r]
if(!(r<16))return A.a(b6,r)
b6[r]=t+s*0.0020833333333333333
d=!0}j*=0.9977083333333333
i*=0.9977083333333333
b4.c*=0.9989583333333333
for(r=0;r<16;++r){if(!b9[r])continue
for(a=r+1,t=r===0;a<16;++a){if(!b9[a])continue
a0=b5[a]-b5[r]
a1=b6[a]-b6[r]
a2=a0*a0+a1*a1
if(a2>=6.760000000000001||a2===0)continue
a3=Math.sqrt(a2)
a4=a0/a3
a5=a1/a3
a6=2.6-a3
s=b5[r]
p=a4*a6/2
if(!(r<16))return A.a(b5,r)
b5[r]=s-p
s=b6[r]
a7=a5*a6/2
if(!(r<16))return A.a(b6,r)
b6[r]=s-a7
s=b5[a]
if(!(a<16))return A.a(b5,a)
b5[a]=s+p
p=b6[a]
if(!(a<16))return A.a(b6,a)
b6[a]=p+a7
a7=b7[r]
a8=(a7-b7[a])*a4+(b8[r]-b8[a])*a5
if(a8<=0)continue
a9=0.975*a8
s=a4*a9
if(!(r<16))return A.a(b7,r)
b7[r]=a7-s
a7=b8[r]
p=a5*a9
if(!(r<16))return A.a(b8,r)
b8[r]=a7-p
a7=b7[a]
if(!(a<16))return A.a(b7,a)
b7[a]=a7+s
s=b8[a]
if(!(a<16))return A.a(b8,a)
b8[a]=s+p
if(t)if(b4.a==null){b4.a=a
b7[0]=b7[0]+j
b8[0]=b8[0]+i
j=0
i=0}B.a.j(o,new A.a9(B.a7,e,r,a,B.c.E(a8/140,0,1)))
d=!0}}for(r=0;r<16;++r){if(!b9[r])continue
t=b5[r]
if(t<1.3){s=b6[r]
s=!(s<3.4||s>96.6||Math.abs(s-50)<2.7)}else s=!1
if(s){if(!(r<16))return A.a(b5,r)
b5[r]=1.3
g.$5(r,1,0,0.78,e)}else{if(t>48.7){t=b6[r]
t=!(t<3.4||t>96.6||Math.abs(t-50)<2.7)}else t=!1
if(t){if(!(r<16))return A.a(b5,r)
b5[r]=48.7
g.$5(r,-1,0,0.78,e)}}t=b6[r]
if(t<1.3){s=b5[r]
s=!(s<3.4||s>46.6)}else s=!1
if(s){if(!(r<16))return A.a(b6,r)
b6[r]=1.3
g.$5(r,0,1,0.78,e)}else{if(t>98.7){t=b5[r]
t=!(t<3.4||t>46.6)}else t=!1
if(t){if(!(r<16))return A.a(b6,r)
b6[r]=98.7
g.$5(r,0,-1,0.78,e)}}for(b0=0;b0<12;++b0){b1=B.V[b0]
t=b1.a
a0=b5[r]-t
s=b1.b
a1=b6[r]-s
a2=a0*a0+a1*a1
if(a2>=1.6900000000000002||a2===0)continue
a3=Math.sqrt(a2)
a4=a0/a3
a5=a1/a3
if(!(r<16))return A.a(b5,r)
b5[r]=t+a4*1.3
if(!(r<16))return A.a(b6,r)
b6[r]=s+a5*1.3
g.$5(r,a4,a5,0.6,e)}for(q=0;q<6;++q){b2=B.v[q]
t=b2.a
a0=b5[r]-t.a
a1=b6[r]-t.b
t=b2.b
if(a0*a0+a1*a1<t*t){A.d8(r,q,e,b9,b7,b8,n,o)
break}}if(b9[r]){t=b5[r]
s=!0
if(!(t<-1.3))if(!(t>51.3)){t=b6[r]
t=t<-1.3||t>101.3}else t=s
else t=s}else t=!1
if(t)A.d8(r,A.eu(b5[r],b6[r]),e,b9,b7,b8,n,o)}if(f%8===0)h.$0()
if(!d)break}h.$0()
b3=A.e(new Array(16),u.v)
for(r=0;r<16;++r)b3[r]=b9[r]?new A.c(b5[r],b6[r]):null
return new A.c2(new A.ar(A.bT(b3,u.W)),m,o,b4.a,n,b4.b,f*0.0020833333333333333)}}
A.bZ.prototype={
$0(){var t,s,r,q,p,o,n,m,l=this
if(!l.a)return
t=new Float64Array(32)
for(s=l.b,r=l.c,q=l.d,p=0;p<16;++p){o=p*2
n=s[p]
m=n?r[p]:0/0
if(!(o<32))return A.a(t,o)
t[o]=m;++o
n=n?q[p]:0/0
if(!(o<32))return A.a(t,o)
t[o]=n}B.a.j(l.e,t)},
$S:5}
A.bY.prototype={
$5(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k=this,j=k.b
if(!(a<16))return A.a(j,a)
t=j[a]
s=k.c
r=s[a]
q=t*b+r*c
if(q>=0)return
p=(1+d)*q
j.$flags&2&&A.q(j)
j[a]=t-p*b
o=s[a]
s.$flags&2&&A.q(s)
s[a]=o-p*c
if(a===0&&k.a.c!==0){n=new A.c(t,r).gl(0)
t=n===0?B.af:new A.c(t/n,r/n)
m=-c
l=-t.b*m+t.a*b
t=j[a]
r=k.a
p=r.c
j[a]=t+m*l*p
s[a]=s[a]+b*l*p
r.c=p*0.4}j=k.a
if(j.a!=null)j.b=!0
B.a.j(k.d,new A.a9(B.a8,e,a,-1,B.c.E(-q/140,0,1)))},
$S:6}
A.H.prototype={}
A.ar.prototype={
gL(){return new A.as(this.aR(),u.D)},
aR(){var t=this
return function(){var s=0,r=2,q=[],p,o,n
return function $async$gL(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:p=t.a,o=p.length,n=0
case 3:if(!(n<16)){s=5
break}if(!(n<o)){A.a(p,n)
s=1
break}s=p[n]!=null?6:7
break
case 6:s=8
return a.b=n,1
case 8:case 7:case 4:++n
s=3
break
case 5:case 1:return 0
case 2:return a.c=q.at(-1),3}}}},
a8(a,b){var t=u.W,s=A.eo(this.a,t)
B.a.v(s,a,b)
return new A.ar(A.bT(s,t))},
ar(a,b,c){var t,s,r,q,p,o,n=new A.c3(this,b,c)
if(n.$1(a))return a
for(t=a.a,s=a.b,r=0.5;r<100;r+=0.5)for(q=0;q<24;++q){p=q*3.141592653589793/12
o=new A.c(t+Math.cos(p)*r,s+Math.sin(p)*r)
if(n.$1(o))return o}return a},
b0(a,b){return this.ar(a,!1,b)}}
A.c3.prototype={
$1(a){var t,s,r,q,p,o,n,m=a.a,l=!1
if(m>=1.3)if(m<=48.7){l=a.b
l=l>=1.3&&l<=98.7}if(!l)return!1
if(this.b&&a.b<75)return!1
for(l=this.a.a,t=l.length,s=this.c,r=a.b,q=0;q<16;++q){if(q===s)continue
if(!(q<t))return A.a(l,q)
p=l[q]
if(p!=null){o=p.a-m
n=p.b-r
n=Math.sqrt(o*o+n*n)<2.65
o=n}else o=!1
if(o)return!1}return!0},
$S:7}
A.c.prototype={
gl(a){var t=this.a,s=this.b
return Math.sqrt(t*t+s*s)},
K(a,b){if(b==null)return!1
return b instanceof A.c&&b.a===this.a&&b.b===this.b},
gn(a){return A.et(this.a,this.b)},
h(a){return"Vec2("+B.c.U(this.a,2)+", "+B.c.U(this.b,2)+")"}}
A.c8.prototype={
av(){var t,s=this.a,r=s.gao(),q=u.n
s=A.cF(A.e([r.a,r.b,s.b,s.c,s.d],q))
t=this.b
q=t==null?null:A.cF(A.e([t.a,t.b],q))
return A.bR(["v",s,"cue",q,"called",this.c],u.N,u.z)}}
A.bB.prototype={
gau(){var t,s,r,q
for(t=this.a.a.gL(),s=t.$ti,t=new A.x(t.a(),s.i("x<1>")),s=s.c,r=0;t.m();){q=t.b
r=(r|B.b.aB(1,q==null?s.a(q):q))>>>0}return r},
gaf(){var t,s,r,q,p,o,n=u.n,m=A.e([],n)
for(t=this.a.a.a,s=t.length,r=0;r<s;++r){q=t[r]
p=q==null
o=p?null:q.a
if(o==null)o=0/0
p=p?null:q.b
B.a.ah(m,A.e([o,p==null?0/0:p],n))}return A.cF(m)},
gan(){var t,s,r,q=this.a,p=q.r,o=this.gaf(),n=this.gau(),m=q.c
m=m==null?null:m.b
if(m==null)m="-"
t=q.f
if(t==null)t="-"
if(p==null)s=null
else{s=p.c
s=s==null?null:s.b}if(s==null)s="-"
r=B.L.M(B.a.aZ(A.e([o,n,q.b,m,q.e.b,q.d,t,s],u.f),"|"))
return A.dj(r,2166136261)+A.dj(r,16777619)},
av(){var t,s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=j.r,h=l.gaf(),g=l.gau(),f=i==null,e=f?k:i.b
if(e==null)e=B.w
t=f?k:i.r
s=j.c
s=s==null?k:s.b
if(l.c)r="timeout"
else if(f)r=k
else{r=i.c
r=r==null?k:r.b}q=l.gan()
p=f?k:i.a
o=f?k:i.d
if(f)n=k
else{n=i.e
n=n==null?k:n.b}m=f?k:i.f
f=f?k:i.w
return A.bR(["pos",h,"on",g,"potted",e,"eight_pocket",t,"group0",s,"next_side",j.b,"hand",j.e.b,"foul",r,"winner",j.f,"break",j.d,"duration_ms",l.b,"hash",q,"shooter_side",p,"keeps",o===!0,"assigned",n,"respotted",m===!0,"called",f],u.N,u.z)}};(function aliases(){var t=J.X.prototype
t.aE=t.h})();(function installTearOffs(){var t=hunkHelpers._static_1,s=hunkHelpers._instance_1i,r=hunkHelpers._static_2,q=hunkHelpers.installStaticTearOff
t(A,"fJ","fd",1)
s(A.Q.prototype,"gaS","H",0)
t(A,"h1","fV",0)
t(A,"h2","fW",0)
r(A,"cS","fG",8)
q(A,"cR",3,null,["$3"],["fA"],9,0)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.k,null)
r(A.k,[A.cA,J.bh,A.aN,J.a0,A.l,A.c0,A.i,A.a7,A.E,A.c4,A.bV,A.S,A.v,A.bQ,A.aF,A.ci,A.B,A.bE,A.cf,A.x,A.ap,A.bH,A.aU,A.w,A.T,A.bd,A.ca,A.c9,A.cd,A.cj,A.bC,A.bs,A.aP,A.a2,A.aL,A.aq,A.bI,A.aO,A.a1,A.c1,A.bW,A.a9,A.c2,A.bX,A.H,A.ar,A.c,A.c8,A.bB])
r(J.bh,[J.bj,J.aA,J.aC,J.al,J.am,J.aB,J.ak])
r(J.aC,[J.X,J.h,A.a8,A.aJ])
r(J.X,[J.bt,J.aS,J.G])
s(J.bi,A.aN)
s(J.bN,J.h)
r(J.aB,[J.az,J.bk])
r(A.l,[A.bo,A.aR,A.bl,A.bA,A.bw,A.bD,A.aE,A.b8,A.C,A.aT,A.bz,A.aQ,A.bc])
r(A.i,[A.ay,A.as])
r(A.ay,[A.a6,A.a5])
s(A.aM,A.aR)
r(A.S,[A.ba,A.bb,A.by,A.cr,A.ct,A.bY,A.c3])
r(A.by,[A.bx,A.aj])
r(A.v,[A.aD,A.bF])
r(A.bb,[A.cs,A.bU,A.ce])
r(A.aJ,[A.aG,A.an])
r(A.an,[A.aV,A.aX])
s(A.aW,A.aV)
s(A.aH,A.aW)
s(A.aY,A.aX)
s(A.aI,A.aY)
s(A.bq,A.aH)
r(A.aI,[A.br,A.aK])
s(A.b_,A.bD)
s(A.aZ,A.ap)
s(A.K,A.aZ)
s(A.bG,A.a6)
r(A.T,[A.ax,A.bm])
r(A.bd,[A.bK,A.bJ,A.bP,A.bO,A.c7])
s(A.bn,A.aE)
s(A.cc,A.cd)
r(A.C,[A.ao,A.bg])
r(A.bC,[A.Q,A.R,A.F,A.aa])
s(A.bZ,A.ba)
t(A.aV,A.w)
t(A.aW,A.E)
t(A.aX,A.w)
t(A.aY,A.E)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{d:"int",f:"double",D:"num",j:"String",P:"bool",aL:"Null",n:"List",k:"Object",bp:"Map",u:"JSObject"},mangledNames:{},types:["P(d)","@(@)","~(k?,k?)","@(@,j)","@(j)","~()","~(d,f,f,f,f)","P(c)","j?(j?,f?)","j?(j?,f?,j?)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti")}
A.f0(v.typeUniverse,JSON.parse('{"bt":"X","aS":"X","G":"X","h8":"a8","bj":{"P":[],"p":[]},"aA":{"p":[]},"aC":{"u":[]},"X":{"u":[]},"h":{"n":["1"],"u":[],"i":["1"]},"bi":{"aN":[]},"bN":{"h":["1"],"n":["1"],"u":[],"i":["1"]},"a0":{"W":["1"]},"aB":{"f":[],"D":[]},"az":{"f":[],"d":[],"D":[],"p":[]},"bk":{"f":[],"D":[],"p":[]},"ak":{"j":[],"p":[]},"bo":{"l":[]},"ay":{"i":["1"]},"a6":{"i":["1"]},"a7":{"W":["1"]},"aM":{"l":[]},"bl":{"l":[]},"bA":{"l":[]},"S":{"a3":[]},"ba":{"a3":[]},"bb":{"a3":[]},"by":{"a3":[]},"bx":{"a3":[]},"aj":{"a3":[]},"bw":{"l":[]},"aD":{"v":["1","2"],"d4":["1","2"],"bp":["1","2"],"v.K":"1","v.V":"2"},"a5":{"i":["1"]},"aF":{"W":["1"]},"a8":{"u":[],"p":[]},"aJ":{"u":[]},"aG":{"u":[],"p":[]},"an":{"a4":["1"],"u":[]},"aH":{"w":["f"],"n":["f"],"a4":["f"],"u":[],"i":["f"],"E":["f"]},"aI":{"w":["d"],"n":["d"],"a4":["d"],"u":[],"i":["d"],"E":["d"]},"bq":{"bM":[],"w":["f"],"n":["f"],"a4":["f"],"u":[],"i":["f"],"E":["f"],"p":[],"w.E":"f"},"br":{"w":["d"],"n":["d"],"a4":["d"],"u":[],"i":["d"],"E":["d"],"p":[],"w.E":"d"},"aK":{"cD":[],"w":["d"],"n":["d"],"a4":["d"],"u":[],"i":["d"],"E":["d"],"p":[],"w.E":"d"},"bD":{"l":[]},"b_":{"l":[]},"x":{"W":["1"]},"as":{"i":["1"]},"K":{"ap":["1"],"d5":["1"],"i":["1"]},"aU":{"W":["1"]},"v":{"bp":["1","2"]},"ap":{"i":["1"]},"aZ":{"ap":["1"],"i":["1"]},"bF":{"v":["j","@"],"bp":["j","@"],"v.K":"j","v.V":"@"},"bG":{"a6":["j"],"i":["j"],"a6.E":"j"},"ax":{"T":["n<d>","j"],"T.S":"n<d>"},"aE":{"l":[]},"bn":{"l":[]},"bm":{"T":["k?","j"],"T.S":"k?"},"f":{"D":[]},"d":{"D":[]},"n":{"i":["1"]},"bC":{"be":[]},"b8":{"l":[]},"aR":{"l":[]},"C":{"l":[]},"ao":{"l":[]},"bg":{"l":[]},"aT":{"l":[]},"bz":{"l":[]},"aQ":{"l":[]},"bc":{"l":[]},"bs":{"l":[]},"aP":{"l":[]},"aq":{"eE":[]},"bI":{"eA":[]},"Q":{"be":[]},"R":{"be":[]},"F":{"be":[]},"aa":{"be":[]},"ej":{"n":["d"],"i":["d"]},"cD":{"n":["d"],"i":["d"]},"bM":{"n":["f"],"i":["f"]}}'))
A.f_(v.typeUniverse,JSON.parse('{"ay":1,"an":1,"aZ":1,"bd":2}'))
var u=(function rtii(){var t=A.av
return{O:t("Q"),V:t("R"),o:t("ax"),C:t("l"),A:t("F"),Z:t("a3"),U:t("i<@>"),w:t("h<bM>"),h:t("h<n<k>>"),I:t("h<n<D?>>"),f:t("h<k>"),q:t("h<a9>"),s:t("h<j>"),n:t("h<f>"),b:t("h<@>"),t:t("h<d>"),v:t("h<c?>"),Y:t("h<D?>"),T:t("aA"),m:t("u"),g:t("G"),p:t("a4<@>"),j:t("n<@>"),L:t("n<d>"),J:t("n<D?>"),a:t("bp<j,@>"),P:t("aL"),K:t("k"),_:t("h9"),N:t("j"),R:t("p"),B:t("aS"),D:t("as<d>"),y:t("P"),i:t("f"),z:t("@"),S:t("d"),c:t("d0<aL>?"),E:t("u?"),M:t("n<@>?"),X:t("k?"),x:t("j?"),W:t("c?"),Q:t("bH?"),u:t("P?"),F:t("f?"),G:t("d?"),d:t("D?"),H:t("D"),e:t("~(j,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.Q=J.bh.prototype
B.a=J.h.prototype
B.b=J.az.prototype
B.c=J.aB.prototype
B.e=J.ak.prototype
B.R=J.G.prototype
B.S=J.aC.prototype
B.Z=A.aG.prototype
B.a_=A.aK.prototype
B.x=J.bt.prototype
B.k=J.aS.prototype
B.d=new A.Q(0,"solids")
B.f=new A.Q(1,"stripes")
B.m=new A.R(0,"none")
B.h=new A.R(1,"kitchen")
B.n=new A.R(2,"anywhere")
B.B=new A.bK()
B.z=new A.ax()
B.A=new A.bJ()
B.o=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.C=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.H=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.D=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.G=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.F=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.E=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.p=function(hooks) { return hooks; }

B.i=new A.bm()
B.I=new A.bs()
B.J=new A.bW()
B.K=new A.bX()
B.az=new A.c0()
B.L=new A.c7()
B.M=new A.a2("no state and no seed",null,null)
B.N=new A.a2("a table is 32 doubles",null,null)
B.O=new A.a2("a state with no positions needs a seed",null,null)
B.P=new A.a2("a shot is five doubles",null,null)
B.j=new A.F(0,"scratch")
B.q=new A.F(1,"noContact")
B.r=new A.F(2,"wrongBallFirst")
B.t=new A.F(3,"noRail")
B.T=new A.bO(null)
B.U=new A.bP(null)
B.u=t([B.d,B.f],A.av("h<Q>"))
B.ak=new A.c(3.4,0)
B.al=new A.c(0,3.4)
B.ax=new A.c(46.6,0)
B.ap=new A.c(50,3.4)
B.aw=new A.c(0,96.6)
B.am=new A.c(3.4,100)
B.ay=new A.c(50,96.6)
B.ao=new A.c(46.6,100)
B.at=new A.c(0,47.3)
B.aq=new A.c(0,52.7)
B.aj=new A.c(50,47.3)
B.as=new A.c(50,52.7)
B.V=t([B.ak,B.al,B.ax,B.ap,B.aw,B.am,B.ay,B.ao,B.at,B.aq,B.aj,B.as],A.av("h<c>"))
B.W=t([B.j,B.q,B.r,B.t],A.av("h<F>"))
B.ar=new A.c(-0.6,-0.6)
B.a0=new A.H(B.ar,2.5)
B.ai=new A.c(50.6,-0.6)
B.a1=new A.H(B.ai,2.5)
B.an=new A.c(-1.2,50)
B.a5=new A.H(B.an,2.4)
B.ah=new A.c(51.2,50)
B.a4=new A.H(B.ah,2.4)
B.au=new A.c(-0.6,100.6)
B.a2=new A.H(B.au,2.5)
B.av=new A.c(50.6,100.6)
B.a3=new A.H(B.av,2.5)
B.v=t([B.a0,B.a1,B.a5,B.a4,B.a2,B.a3],A.av("h<H>"))
B.w=t([],u.t)
B.X=t([],u.b)
B.Y=t([B.m,B.h,B.n],A.av("h<R>"))
B.a6=new A.aa(0,"strike")
B.a7=new A.aa(1,"ballHit")
B.a8=new A.aa(2,"cushion")
B.y=new A.aa(3,"pocket")
B.a9=A.b4("h5")
B.aa=A.b4("h6")
B.ab=A.b4("bM")
B.ac=A.b4("ej")
B.ad=A.b4("k")
B.ae=A.b4("cD")
B.af=new A.c(0,0)
B.ag=new A.c(25,25)
B.l=new A.c(25,82)})();(function staticFields(){$.cb=null
$.z=A.e([],u.f)
$.db=null
$.cY=null
$.cX=null
$.dN=null
$.dH=null
$.dQ=null
$.co=null
$.cu=null
$.cO=null})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal,s=hunkHelpers.lazy
t($,"h7","cT",()=>A.fO("_$dart_dartClosure"))
t($,"hn","e5",()=>A.e([new J.bi()],A.av("h<aN>")))
t($,"ha","dT",()=>A.J(A.c5({
toString:function(){return"$receiver$"}})))
t($,"hb","dU",()=>A.J(A.c5({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"hc","dV",()=>A.J(A.c5(null)))
t($,"hd","dW",()=>A.J(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
t($,"hg","dZ",()=>A.J(A.c5(void 0)))
t($,"hh","e_",()=>A.J(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
t($,"hf","dY",()=>A.J(A.dh(null)))
t($,"he","dX",()=>A.J(function(){try{null.$method$}catch(r){return r.message}}()))
t($,"hj","e1",()=>A.J(A.dh(void 0)))
t($,"hi","e0",()=>A.J(function(){try{(void 0).$method$}catch(r){return r.message}}()))
t($,"hl","e3",()=>new Int8Array(A.ff(A.e([-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-2,-2,-2,-2,-2,62,-2,62,-2,63,52,53,54,55,56,57,58,59,60,61,-2,-2,-2,-1,-2,-2,-2,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-2,-2,-2,-2,63,-2,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,-2,-2,-2,-2,-2],u.t))))
s($,"hk","e2",()=>A.er(0))
t($,"hm","e4",()=>A.dO(B.ad))})();(function nativeSupport(){!function(){var t=function(a){var n={}
n[a]=1
return Object.keys(hunkHelpers.convertToFastObject(n))[0]}
v.getIsolateTag=function(a){return t("___dart_"+a+v.isolateTag)}
var s="___dart_isolate_tags_"
var r=Object[s]||(Object[s]=Object.create(null))
var q="_ZxYxX"
for(var p=0;;p++){var o=t(q+"_"+p+"_")
if(!(o in r)){r[o]=1
v.isolateTag=o
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.a8,SharedArrayBuffer:A.a8,ArrayBufferView:A.aJ,DataView:A.aG,Float64Array:A.bq,Int8Array:A.br,Uint8Array:A.aK})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float64Array:true,Int8Array:true,Uint8Array:false})
A.an.$nativeSuperclassTag="ArrayBufferView"
A.aV.$nativeSuperclassTag="ArrayBufferView"
A.aW.$nativeSuperclassTag="ArrayBufferView"
A.aH.$nativeSuperclassTag="ArrayBufferView"
A.aX.$nativeSuperclassTag="ArrayBufferView"
A.aY.$nativeSuperclassTag="ArrayBufferView"
A.aI.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$0=function(){return this()}
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.fZ
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
//# sourceMappingURL=pool_engine.js.map
