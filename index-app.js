(()=>{var Ax=Object.create;var Lf=Object.defineProperty;var Px=Object.getOwnPropertyDescriptor;var zx=Object.getOwnPropertyNames;var Fx=Object.getPrototypeOf,Bx=Object.prototype.hasOwnProperty;var qo=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var jx=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of zx(t))!Bx.call(e,i)&&i!==n&&Lf(e,i,{get:()=>t[i],enumerable:!(o=Px(t,i))||o.enumerable});return e};var Xa=(e,t,n)=>(n=e!=null?Ax(Fx(e)):{},jx(t||!e||!e.__esModule?Lf(n,"default",{value:e,enumerable:!0}):n,e));var Uf=qo(Te=>{"use strict";var Ni=Symbol.for("react.element"),Hx=Symbol.for("react.portal"),Ux=Symbol.for("react.fragment"),Wx=Symbol.for("react.strict_mode"),Kx=Symbol.for("react.profiler"),Yx=Symbol.for("react.provider"),Vx=Symbol.for("react.context"),Gx=Symbol.for("react.forward_ref"),Xx=Symbol.for("react.suspense"),Qx=Symbol.for("react.memo"),Jx=Symbol.for("react.lazy"),_f=Symbol.iterator;function Zx(e){return e===null||typeof e!="object"?null:(e=_f&&e[_f]||e["@@iterator"],typeof e=="function"?e:null)}var Of={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Af=Object.assign,Pf={};function Nr(e,t,n){this.props=e,this.context=t,this.refs=Pf,this.updater=n||Of}Nr.prototype.isReactComponent={};Nr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Nr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function zf(){}zf.prototype=Nr.prototype;function Ja(e,t,n){this.props=e,this.context=t,this.refs=Pf,this.updater=n||Of}var Za=Ja.prototype=new zf;Za.constructor=Ja;Af(Za,Nr.prototype);Za.isPureReactComponent=!0;var Df=Array.isArray,Ff=Object.prototype.hasOwnProperty,qa={current:null},Bf={key:!0,ref:!0,__self:!0,__source:!0};function jf(e,t,n){var o,i={},l=null,u=null;if(t!=null)for(o in t.ref!==void 0&&(u=t.ref),t.key!==void 0&&(l=""+t.key),t)Ff.call(t,o)&&!Bf.hasOwnProperty(o)&&(i[o]=t[o]);var d=arguments.length-2;if(d===1)i.children=n;else if(1<d){for(var f=Array(d),p=0;p<d;p++)f[p]=arguments[p+2];i.children=f}if(e&&e.defaultProps)for(o in d=e.defaultProps,d)i[o]===void 0&&(i[o]=d[o]);return{$$typeof:Ni,type:e,key:l,ref:u,props:i,_owner:qa.current}}function qx(e,t){return{$$typeof:Ni,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Ra(e){return typeof e=="object"&&e!==null&&e.$$typeof===Ni}function Rx(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var If=/\/+/g;function Qa(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Rx(""+e.key):t.toString(36)}function Ul(e,t,n,o,i){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var u=!1;if(e===null)u=!0;else switch(l){case"string":case"number":u=!0;break;case"object":switch(e.$$typeof){case Ni:case Hx:u=!0}}if(u)return u=e,i=i(u),e=o===""?"."+Qa(u,0):o,Df(i)?(n="",e!=null&&(n=e.replace(If,"$&/")+"/"),Ul(i,t,n,"",function(p){return p})):i!=null&&(Ra(i)&&(i=qx(i,n+(!i.key||u&&u.key===i.key?"":(""+i.key).replace(If,"$&/")+"/")+e)),t.push(i)),1;if(u=0,o=o===""?".":o+":",Df(e))for(var d=0;d<e.length;d++){l=e[d];var f=o+Qa(l,d);u+=Ul(l,t,n,f,i)}else if(f=Zx(e),typeof f=="function")for(e=f.call(e),d=0;!(l=e.next()).done;)l=l.value,f=o+Qa(l,d++),u+=Ul(l,t,n,f,i);else if(l==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return u}function Hl(e,t,n){if(e==null)return e;var o=[],i=0;return Ul(e,o,"","",function(l){return t.call(n,l,i++)}),o}function ey(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Bt={current:null},Wl={transition:null},ty={ReactCurrentDispatcher:Bt,ReactCurrentBatchConfig:Wl,ReactCurrentOwner:qa};function Hf(){throw Error("act(...) is not supported in production builds of React.")}Te.Children={map:Hl,forEach:function(e,t,n){Hl(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Hl(e,function(){t++}),t},toArray:function(e){return Hl(e,function(t){return t})||[]},only:function(e){if(!Ra(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Te.Component=Nr;Te.Fragment=Ux;Te.Profiler=Kx;Te.PureComponent=Ja;Te.StrictMode=Wx;Te.Suspense=Xx;Te.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ty;Te.act=Hf;Te.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var o=Af({},e.props),i=e.key,l=e.ref,u=e._owner;if(t!=null){if(t.ref!==void 0&&(l=t.ref,u=qa.current),t.key!==void 0&&(i=""+t.key),e.type&&e.type.defaultProps)var d=e.type.defaultProps;for(f in t)Ff.call(t,f)&&!Bf.hasOwnProperty(f)&&(o[f]=t[f]===void 0&&d!==void 0?d[f]:t[f])}var f=arguments.length-2;if(f===1)o.children=n;else if(1<f){d=Array(f);for(var p=0;p<f;p++)d[p]=arguments[p+2];o.children=d}return{$$typeof:Ni,type:e.type,key:i,ref:l,props:o,_owner:u}};Te.createContext=function(e){return e={$$typeof:Vx,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Yx,_context:e},e.Consumer=e};Te.createElement=jf;Te.createFactory=function(e){var t=jf.bind(null,e);return t.type=e,t};Te.createRef=function(){return{current:null}};Te.forwardRef=function(e){return{$$typeof:Gx,render:e}};Te.isValidElement=Ra;Te.lazy=function(e){return{$$typeof:Jx,_payload:{_status:-1,_result:e},_init:ey}};Te.memo=function(e,t){return{$$typeof:Qx,type:e,compare:t===void 0?null:t}};Te.startTransition=function(e){var t=Wl.transition;Wl.transition={};try{e()}finally{Wl.transition=t}};Te.unstable_act=Hf;Te.useCallback=function(e,t){return Bt.current.useCallback(e,t)};Te.useContext=function(e){return Bt.current.useContext(e)};Te.useDebugValue=function(){};Te.useDeferredValue=function(e){return Bt.current.useDeferredValue(e)};Te.useEffect=function(e,t){return Bt.current.useEffect(e,t)};Te.useId=function(){return Bt.current.useId()};Te.useImperativeHandle=function(e,t,n){return Bt.current.useImperativeHandle(e,t,n)};Te.useInsertionEffect=function(e,t){return Bt.current.useInsertionEffect(e,t)};Te.useLayoutEffect=function(e,t){return Bt.current.useLayoutEffect(e,t)};Te.useMemo=function(e,t){return Bt.current.useMemo(e,t)};Te.useReducer=function(e,t,n){return Bt.current.useReducer(e,t,n)};Te.useRef=function(e){return Bt.current.useRef(e)};Te.useState=function(e){return Bt.current.useState(e)};Te.useSyncExternalStore=function(e,t,n){return Bt.current.useSyncExternalStore(e,t,n)};Te.useTransition=function(){return Bt.current.useTransition()};Te.version="18.3.1"});var Kl=qo((d1,Wf)=>{"use strict";Wf.exports=Uf()});var Rf=qo(We=>{"use strict";function ou(e,t){var n=e.length;e.push(t);e:for(;0<n;){var o=n-1>>>1,i=e[o];if(0<Yl(i,t))e[o]=t,e[n]=i,n=o;else break e}}function $n(e){return e.length===0?null:e[0]}function Gl(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var o=0,i=e.length,l=i>>>1;o<l;){var u=2*(o+1)-1,d=e[u],f=u+1,p=e[f];if(0>Yl(d,n))f<i&&0>Yl(p,d)?(e[o]=p,e[f]=n,o=f):(e[o]=d,e[u]=n,o=u);else if(f<i&&0>Yl(p,n))e[o]=p,e[f]=n,o=f;else break e}}return t}function Yl(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(Kf=performance,We.unstable_now=function(){return Kf.now()}):(eu=Date,Yf=eu.now(),We.unstable_now=function(){return eu.now()-Yf});var Kf,eu,Yf,Kn=[],bo=[],ny=1,pn=null,Lt=3,Xl=!1,Ro=!1,$i=!1,Xf=typeof setTimeout=="function"?setTimeout:null,Qf=typeof clearTimeout=="function"?clearTimeout:null,Vf=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function ru(e){for(var t=$n(bo);t!==null;){if(t.callback===null)Gl(bo);else if(t.startTime<=e)Gl(bo),t.sortIndex=t.expirationTime,ou(Kn,t);else break;t=$n(bo)}}function iu(e){if($i=!1,ru(e),!Ro)if($n(Kn)!==null)Ro=!0,su(lu);else{var t=$n(bo);t!==null&&au(iu,t.startTime-e)}}function lu(e,t){Ro=!1,$i&&($i=!1,Qf(Ti),Ti=-1),Xl=!0;var n=Lt;try{for(ru(t),pn=$n(Kn);pn!==null&&(!(pn.expirationTime>t)||e&&!qf());){var o=pn.callback;if(typeof o=="function"){pn.callback=null,Lt=pn.priorityLevel;var i=o(pn.expirationTime<=t);t=We.unstable_now(),typeof i=="function"?pn.callback=i:pn===$n(Kn)&&Gl(Kn),ru(t)}else Gl(Kn);pn=$n(Kn)}if(pn!==null)var l=!0;else{var u=$n(bo);u!==null&&au(iu,u.startTime-t),l=!1}return l}finally{pn=null,Lt=n,Xl=!1}}var Ql=!1,Vl=null,Ti=-1,Jf=5,Zf=-1;function qf(){return!(We.unstable_now()-Zf<Jf)}function tu(){if(Vl!==null){var e=We.unstable_now();Zf=e;var t=!0;try{t=Vl(!0,e)}finally{t?Si():(Ql=!1,Vl=null)}}else Ql=!1}var Si;typeof Vf=="function"?Si=function(){Vf(tu)}:typeof MessageChannel<"u"?(nu=new MessageChannel,Gf=nu.port2,nu.port1.onmessage=tu,Si=function(){Gf.postMessage(null)}):Si=function(){Xf(tu,0)};var nu,Gf;function su(e){Vl=e,Ql||(Ql=!0,Si())}function au(e,t){Ti=Xf(function(){e(We.unstable_now())},t)}We.unstable_IdlePriority=5;We.unstable_ImmediatePriority=1;We.unstable_LowPriority=4;We.unstable_NormalPriority=3;We.unstable_Profiling=null;We.unstable_UserBlockingPriority=2;We.unstable_cancelCallback=function(e){e.callback=null};We.unstable_continueExecution=function(){Ro||Xl||(Ro=!0,su(lu))};We.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Jf=0<e?Math.floor(1e3/e):5};We.unstable_getCurrentPriorityLevel=function(){return Lt};We.unstable_getFirstCallbackNode=function(){return $n(Kn)};We.unstable_next=function(e){switch(Lt){case 1:case 2:case 3:var t=3;break;default:t=Lt}var n=Lt;Lt=t;try{return e()}finally{Lt=n}};We.unstable_pauseExecution=function(){};We.unstable_requestPaint=function(){};We.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Lt;Lt=e;try{return t()}finally{Lt=n}};We.unstable_scheduleCallback=function(e,t,n){var o=We.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?o+n:o):n=o,e){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=n+i,e={id:ny++,callback:t,priorityLevel:e,startTime:n,expirationTime:i,sortIndex:-1},n>o?(e.sortIndex=n,ou(bo,e),$n(Kn)===null&&e===$n(bo)&&($i?(Qf(Ti),Ti=-1):$i=!0,au(iu,n-o))):(e.sortIndex=i,ou(Kn,e),Ro||Xl||(Ro=!0,su(lu))),e};We.unstable_shouldYield=qf;We.unstable_wrapCallback=function(e){var t=Lt;return function(){var n=Lt;Lt=t;try{return e.apply(this,arguments)}finally{Lt=n}}}});var tp=qo((f1,ep)=>{"use strict";ep.exports=Rf()});var ig=qo(an=>{"use strict";var oy=Kl(),ln=tp();function J(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ah=new Set,Zi={};function fr(e,t){Gr(e,t),Gr(e+"Capture",t)}function Gr(e,t){for(Zi[e]=t,e=0;e<t.length;e++)ah.add(t[e])}var co=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),_u=Object.prototype.hasOwnProperty,ry=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,np={},op={};function iy(e){return _u.call(op,e)?!0:_u.call(np,e)?!1:ry.test(e)?op[e]=!0:(np[e]=!0,!1)}function ly(e,t,n,o){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return o?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function sy(e,t,n,o){if(t===null||typeof t>"u"||ly(e,t,n,o))return!0;if(o)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Ut(e,t,n,o,i,l,u){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=o,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=u}var $t={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){$t[e]=new Ut(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];$t[t]=new Ut(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){$t[e]=new Ut(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){$t[e]=new Ut(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){$t[e]=new Ut(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){$t[e]=new Ut(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){$t[e]=new Ut(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){$t[e]=new Ut(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){$t[e]=new Ut(e,5,!1,e.toLowerCase(),null,!1,!1)});var Ed=/[\-:]([a-z])/g;function Cd(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Ed,Cd);$t[t]=new Ut(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Ed,Cd);$t[t]=new Ut(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Ed,Cd);$t[t]=new Ut(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){$t[e]=new Ut(e,1,!1,e.toLowerCase(),null,!1,!1)});$t.xlinkHref=new Ut("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){$t[e]=new Ut(e,1,!1,e.toLowerCase(),null,!0,!0)});function Md(e,t,n,o){var i=$t.hasOwnProperty(t)?$t[t]:null;(i!==null?i.type!==0:o||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(sy(t,n,i,o)&&(n=null),o||i===null?iy(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type===3?!1:"":n:(t=i.attributeName,o=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,o?e.setAttributeNS(o,t,n):e.setAttribute(t,n))))}var mo=oy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Jl=Symbol.for("react.element"),Tr=Symbol.for("react.portal"),Lr=Symbol.for("react.fragment"),Nd=Symbol.for("react.strict_mode"),Du=Symbol.for("react.profiler"),uh=Symbol.for("react.provider"),dh=Symbol.for("react.context"),Sd=Symbol.for("react.forward_ref"),Iu=Symbol.for("react.suspense"),Ou=Symbol.for("react.suspense_list"),$d=Symbol.for("react.memo"),Co=Symbol.for("react.lazy"),ch=Symbol.for("react.offscreen"),rp=Symbol.iterator;function Li(e){return e===null||typeof e!="object"?null:(e=rp&&e[rp]||e["@@iterator"],typeof e=="function"?e:null)}var tt=Object.assign,uu;function Fi(e){if(uu===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);uu=t&&t[1]||""}return`
`+uu+e}var du=!1;function cu(e,t){if(!e||du)return"";du=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(p){var o=p}Reflect.construct(e,[],t)}else{try{t.call()}catch(p){o=p}e.call(t.prototype)}else{try{throw Error()}catch(p){o=p}e()}}catch(p){if(p&&o&&typeof p.stack=="string"){for(var i=p.stack.split(`
`),l=o.stack.split(`
`),u=i.length-1,d=l.length-1;1<=u&&0<=d&&i[u]!==l[d];)d--;for(;1<=u&&0<=d;u--,d--)if(i[u]!==l[d]){if(u!==1||d!==1)do if(u--,d--,0>d||i[u]!==l[d]){var f=`
`+i[u].replace(" at new "," at ");return e.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",e.displayName)),f}while(1<=u&&0<=d);break}}}finally{du=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Fi(e):""}function ay(e){switch(e.tag){case 5:return Fi(e.type);case 16:return Fi("Lazy");case 13:return Fi("Suspense");case 19:return Fi("SuspenseList");case 0:case 2:case 15:return e=cu(e.type,!1),e;case 11:return e=cu(e.type.render,!1),e;case 1:return e=cu(e.type,!0),e;default:return""}}function Au(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Lr:return"Fragment";case Tr:return"Portal";case Du:return"Profiler";case Nd:return"StrictMode";case Iu:return"Suspense";case Ou:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case dh:return(e.displayName||"Context")+".Consumer";case uh:return(e._context.displayName||"Context")+".Provider";case Sd:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case $d:return t=e.displayName||null,t!==null?t:Au(e.type)||"Memo";case Co:t=e._payload,e=e._init;try{return Au(e(t))}catch{}}return null}function uy(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Au(t);case 8:return t===Nd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Fo(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function fh(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function dy(e){var t=fh(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),o=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(u){o=""+u,l.call(this,u)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return o},setValue:function(u){o=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Zl(e){e._valueTracker||(e._valueTracker=dy(e))}function ph(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),o="";return e&&(o=fh(e)?e.checked?"true":"false":e.value),e=o,e!==n?(t.setValue(e),!0):!1}function Ms(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Pu(e,t){var n=t.checked;return tt({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function ip(e,t){var n=t.defaultValue==null?"":t.defaultValue,o=t.checked!=null?t.checked:t.defaultChecked;n=Fo(t.value!=null?t.value:n),e._wrapperState={initialChecked:o,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function hh(e,t){t=t.checked,t!=null&&Md(e,"checked",t,!1)}function zu(e,t){hh(e,t);var n=Fo(t.value),o=t.type;if(n!=null)o==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(o==="submit"||o==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Fu(e,t.type,n):t.hasOwnProperty("defaultValue")&&Fu(e,t.type,Fo(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function lp(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var o=t.type;if(!(o!=="submit"&&o!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Fu(e,t,n){(t!=="number"||Ms(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Bi=Array.isArray;function Hr(e,t,n,o){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&o&&(e[n].defaultSelected=!0)}else{for(n=""+Fo(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,o&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Bu(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(J(91));return tt({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function sp(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(J(92));if(Bi(n)){if(1<n.length)throw Error(J(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Fo(n)}}function mh(e,t){var n=Fo(t.value),o=Fo(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),o!=null&&(e.defaultValue=""+o)}function ap(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function gh(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ju(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?gh(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var ql,xh=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,o,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,o,i)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(ql=ql||document.createElement("div"),ql.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=ql.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function qi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Ui={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},cy=["Webkit","ms","Moz","O"];Object.keys(Ui).forEach(function(e){cy.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Ui[t]=Ui[e]})});function yh(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Ui.hasOwnProperty(e)&&Ui[e]?(""+t).trim():t+"px"}function vh(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var o=n.indexOf("--")===0,i=yh(n,t[n],o);n==="float"&&(n="cssFloat"),o?e.setProperty(n,i):e[n]=i}}var fy=tt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Hu(e,t){if(t){if(fy[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(J(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(J(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(J(61))}if(t.style!=null&&typeof t.style!="object")throw Error(J(62))}}function Uu(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Wu=null;function Td(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ku=null,Ur=null,Wr=null;function up(e){if(e=gl(e)){if(typeof Ku!="function")throw Error(J(280));var t=e.stateNode;t&&(t=Rs(t),Ku(e.stateNode,e.type,t))}}function kh(e){Ur?Wr?Wr.push(e):Wr=[e]:Ur=e}function wh(){if(Ur){var e=Ur,t=Wr;if(Wr=Ur=null,up(e),t)for(e=0;e<t.length;e++)up(t[e])}}function bh(e,t){return e(t)}function Eh(){}var fu=!1;function Ch(e,t,n){if(fu)return e(t,n);fu=!0;try{return bh(e,t,n)}finally{fu=!1,(Ur!==null||Wr!==null)&&(Eh(),wh())}}function Ri(e,t){var n=e.stateNode;if(n===null)return null;var o=Rs(n);if(o===null)return null;n=o[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(J(231,t,typeof n));return n}var Yu=!1;if(co)try{Sr={},Object.defineProperty(Sr,"passive",{get:function(){Yu=!0}}),window.addEventListener("test",Sr,Sr),window.removeEventListener("test",Sr,Sr)}catch{Yu=!1}var Sr;function py(e,t,n,o,i,l,u,d,f){var p=Array.prototype.slice.call(arguments,3);try{t.apply(n,p)}catch(y){this.onError(y)}}var Wi=!1,Ns=null,Ss=!1,Vu=null,hy={onError:function(e){Wi=!0,Ns=e}};function my(e,t,n,o,i,l,u,d,f){Wi=!1,Ns=null,py.apply(hy,arguments)}function gy(e,t,n,o,i,l,u,d,f){if(my.apply(this,arguments),Wi){if(Wi){var p=Ns;Wi=!1,Ns=null}else throw Error(J(198));Ss||(Ss=!0,Vu=p)}}function pr(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Mh(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function dp(e){if(pr(e)!==e)throw Error(J(188))}function xy(e){var t=e.alternate;if(!t){if(t=pr(e),t===null)throw Error(J(188));return t!==e?null:e}for(var n=e,o=t;;){var i=n.return;if(i===null)break;var l=i.alternate;if(l===null){if(o=i.return,o!==null){n=o;continue}break}if(i.child===l.child){for(l=i.child;l;){if(l===n)return dp(i),e;if(l===o)return dp(i),t;l=l.sibling}throw Error(J(188))}if(n.return!==o.return)n=i,o=l;else{for(var u=!1,d=i.child;d;){if(d===n){u=!0,n=i,o=l;break}if(d===o){u=!0,o=i,n=l;break}d=d.sibling}if(!u){for(d=l.child;d;){if(d===n){u=!0,n=l,o=i;break}if(d===o){u=!0,o=l,n=i;break}d=d.sibling}if(!u)throw Error(J(189))}}if(n.alternate!==o)throw Error(J(190))}if(n.tag!==3)throw Error(J(188));return n.stateNode.current===n?e:t}function Nh(e){return e=xy(e),e!==null?Sh(e):null}function Sh(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Sh(e);if(t!==null)return t;e=e.sibling}return null}var $h=ln.unstable_scheduleCallback,cp=ln.unstable_cancelCallback,yy=ln.unstable_shouldYield,vy=ln.unstable_requestPaint,at=ln.unstable_now,ky=ln.unstable_getCurrentPriorityLevel,Ld=ln.unstable_ImmediatePriority,Th=ln.unstable_UserBlockingPriority,$s=ln.unstable_NormalPriority,wy=ln.unstable_LowPriority,Lh=ln.unstable_IdlePriority,Qs=null,Xn=null;function by(e){if(Xn&&typeof Xn.onCommitFiberRoot=="function")try{Xn.onCommitFiberRoot(Qs,e,void 0,(e.current.flags&128)===128)}catch{}}var In=Math.clz32?Math.clz32:My,Ey=Math.log,Cy=Math.LN2;function My(e){return e>>>=0,e===0?32:31-(Ey(e)/Cy|0)|0}var Rl=64,es=4194304;function ji(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ts(e,t){var n=e.pendingLanes;if(n===0)return 0;var o=0,i=e.suspendedLanes,l=e.pingedLanes,u=n&268435455;if(u!==0){var d=u&~i;d!==0?o=ji(d):(l&=u,l!==0&&(o=ji(l)))}else u=n&~i,u!==0?o=ji(u):l!==0&&(o=ji(l));if(o===0)return 0;if(t!==0&&t!==o&&(t&i)===0&&(i=o&-o,l=t&-t,i>=l||i===16&&(l&4194240)!==0))return t;if((o&4)!==0&&(o|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=o;0<t;)n=31-In(t),i=1<<n,o|=e[n],t&=~i;return o}function Ny(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Sy(e,t){for(var n=e.suspendedLanes,o=e.pingedLanes,i=e.expirationTimes,l=e.pendingLanes;0<l;){var u=31-In(l),d=1<<u,f=i[u];f===-1?((d&n)===0||(d&o)!==0)&&(i[u]=Ny(d,t)):f<=t&&(e.expiredLanes|=d),l&=~d}}function Gu(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function _h(){var e=Rl;return Rl<<=1,(Rl&4194240)===0&&(Rl=64),e}function pu(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function hl(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-In(t),e[t]=n}function $y(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var o=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-In(n),l=1<<i;t[i]=0,o[i]=-1,e[i]=-1,n&=~l}}function _d(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var o=31-In(n),i=1<<o;i&t|e[o]&t&&(e[o]|=t),n&=~i}}var je=0;function Dh(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Ih,Dd,Oh,Ah,Ph,Xu=!1,ts=[],Lo=null,_o=null,Do=null,el=new Map,tl=new Map,No=[],Ty="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function fp(e,t){switch(e){case"focusin":case"focusout":Lo=null;break;case"dragenter":case"dragleave":_o=null;break;case"mouseover":case"mouseout":Do=null;break;case"pointerover":case"pointerout":el.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":tl.delete(t.pointerId)}}function _i(e,t,n,o,i,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:n,eventSystemFlags:o,nativeEvent:l,targetContainers:[i]},t!==null&&(t=gl(t),t!==null&&Dd(t)),e):(e.eventSystemFlags|=o,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ly(e,t,n,o,i){switch(t){case"focusin":return Lo=_i(Lo,e,t,n,o,i),!0;case"dragenter":return _o=_i(_o,e,t,n,o,i),!0;case"mouseover":return Do=_i(Do,e,t,n,o,i),!0;case"pointerover":var l=i.pointerId;return el.set(l,_i(el.get(l)||null,e,t,n,o,i)),!0;case"gotpointercapture":return l=i.pointerId,tl.set(l,_i(tl.get(l)||null,e,t,n,o,i)),!0}return!1}function zh(e){var t=nr(e.target);if(t!==null){var n=pr(t);if(n!==null){if(t=n.tag,t===13){if(t=Mh(n),t!==null){e.blockedOn=t,Ph(e.priority,function(){Oh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ms(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Qu(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var o=new n.constructor(n.type,n);Wu=o,n.target.dispatchEvent(o),Wu=null}else return t=gl(n),t!==null&&Dd(t),e.blockedOn=n,!1;t.shift()}return!0}function pp(e,t,n){ms(e)&&n.delete(t)}function _y(){Xu=!1,Lo!==null&&ms(Lo)&&(Lo=null),_o!==null&&ms(_o)&&(_o=null),Do!==null&&ms(Do)&&(Do=null),el.forEach(pp),tl.forEach(pp)}function Di(e,t){e.blockedOn===t&&(e.blockedOn=null,Xu||(Xu=!0,ln.unstable_scheduleCallback(ln.unstable_NormalPriority,_y)))}function nl(e){function t(i){return Di(i,e)}if(0<ts.length){Di(ts[0],e);for(var n=1;n<ts.length;n++){var o=ts[n];o.blockedOn===e&&(o.blockedOn=null)}}for(Lo!==null&&Di(Lo,e),_o!==null&&Di(_o,e),Do!==null&&Di(Do,e),el.forEach(t),tl.forEach(t),n=0;n<No.length;n++)o=No[n],o.blockedOn===e&&(o.blockedOn=null);for(;0<No.length&&(n=No[0],n.blockedOn===null);)zh(n),n.blockedOn===null&&No.shift()}var Kr=mo.ReactCurrentBatchConfig,Ls=!0;function Dy(e,t,n,o){var i=je,l=Kr.transition;Kr.transition=null;try{je=1,Id(e,t,n,o)}finally{je=i,Kr.transition=l}}function Iy(e,t,n,o){var i=je,l=Kr.transition;Kr.transition=null;try{je=4,Id(e,t,n,o)}finally{je=i,Kr.transition=l}}function Id(e,t,n,o){if(Ls){var i=Qu(e,t,n,o);if(i===null)ku(e,t,o,_s,n),fp(e,o);else if(Ly(i,e,t,n,o))o.stopPropagation();else if(fp(e,o),t&4&&-1<Ty.indexOf(e)){for(;i!==null;){var l=gl(i);if(l!==null&&Ih(l),l=Qu(e,t,n,o),l===null&&ku(e,t,o,_s,n),l===i)break;i=l}i!==null&&o.stopPropagation()}else ku(e,t,o,null,n)}}var _s=null;function Qu(e,t,n,o){if(_s=null,e=Td(o),e=nr(e),e!==null)if(t=pr(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Mh(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return _s=e,null}function Fh(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ky()){case Ld:return 1;case Th:return 4;case $s:case wy:return 16;case Lh:return 536870912;default:return 16}default:return 16}}var $o=null,Od=null,gs=null;function Bh(){if(gs)return gs;var e,t=Od,n=t.length,o,i="value"in $o?$o.value:$o.textContent,l=i.length;for(e=0;e<n&&t[e]===i[e];e++);var u=n-e;for(o=1;o<=u&&t[n-o]===i[l-o];o++);return gs=i.slice(e,1<o?1-o:void 0)}function xs(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ns(){return!0}function hp(){return!1}function sn(e){function t(n,o,i,l,u){this._reactName=n,this._targetInst=i,this.type=o,this.nativeEvent=l,this.target=u,this.currentTarget=null;for(var d in e)e.hasOwnProperty(d)&&(n=e[d],this[d]=n?n(l):l[d]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?ns:hp,this.isPropagationStopped=hp,this}return tt(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ns)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ns)},persist:function(){},isPersistent:ns}),t}var ei={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ad=sn(ei),ml=tt({},ei,{view:0,detail:0}),Oy=sn(ml),hu,mu,Ii,Js=tt({},ml,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Pd,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ii&&(Ii&&e.type==="mousemove"?(hu=e.screenX-Ii.screenX,mu=e.screenY-Ii.screenY):mu=hu=0,Ii=e),hu)},movementY:function(e){return"movementY"in e?e.movementY:mu}}),mp=sn(Js),Ay=tt({},Js,{dataTransfer:0}),Py=sn(Ay),zy=tt({},ml,{relatedTarget:0}),gu=sn(zy),Fy=tt({},ei,{animationName:0,elapsedTime:0,pseudoElement:0}),By=sn(Fy),jy=tt({},ei,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Hy=sn(jy),Uy=tt({},ei,{data:0}),gp=sn(Uy),Wy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ky={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Yy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Vy(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Yy[e])?!!t[e]:!1}function Pd(){return Vy}var Gy=tt({},ml,{key:function(e){if(e.key){var t=Wy[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=xs(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Ky[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Pd,charCode:function(e){return e.type==="keypress"?xs(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?xs(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Xy=sn(Gy),Qy=tt({},Js,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),xp=sn(Qy),Jy=tt({},ml,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Pd}),Zy=sn(Jy),qy=tt({},ei,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ry=sn(qy),ev=tt({},Js,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),tv=sn(ev),nv=[9,13,27,32],zd=co&&"CompositionEvent"in window,Ki=null;co&&"documentMode"in document&&(Ki=document.documentMode);var ov=co&&"TextEvent"in window&&!Ki,jh=co&&(!zd||Ki&&8<Ki&&11>=Ki),yp=" ",vp=!1;function Hh(e,t){switch(e){case"keyup":return nv.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Uh(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var _r=!1;function rv(e,t){switch(e){case"compositionend":return Uh(t);case"keypress":return t.which!==32?null:(vp=!0,yp);case"textInput":return e=t.data,e===yp&&vp?null:e;default:return null}}function iv(e,t){if(_r)return e==="compositionend"||!zd&&Hh(e,t)?(e=Bh(),gs=Od=$o=null,_r=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return jh&&t.locale!=="ko"?null:t.data;default:return null}}var lv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function kp(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!lv[e.type]:t==="textarea"}function Wh(e,t,n,o){kh(o),t=Ds(t,"onChange"),0<t.length&&(n=new Ad("onChange","change",null,n,o),e.push({event:n,listeners:t}))}var Yi=null,ol=null;function sv(e){em(e,0)}function Zs(e){var t=Or(e);if(ph(t))return e}function av(e,t){if(e==="change")return t}var Kh=!1;co&&(co?(rs="oninput"in document,rs||(xu=document.createElement("div"),xu.setAttribute("oninput","return;"),rs=typeof xu.oninput=="function"),os=rs):os=!1,Kh=os&&(!document.documentMode||9<document.documentMode));var os,rs,xu;function wp(){Yi&&(Yi.detachEvent("onpropertychange",Yh),ol=Yi=null)}function Yh(e){if(e.propertyName==="value"&&Zs(ol)){var t=[];Wh(t,ol,e,Td(e)),Ch(sv,t)}}function uv(e,t,n){e==="focusin"?(wp(),Yi=t,ol=n,Yi.attachEvent("onpropertychange",Yh)):e==="focusout"&&wp()}function dv(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Zs(ol)}function cv(e,t){if(e==="click")return Zs(t)}function fv(e,t){if(e==="input"||e==="change")return Zs(t)}function pv(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var An=typeof Object.is=="function"?Object.is:pv;function rl(e,t){if(An(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),o=Object.keys(t);if(n.length!==o.length)return!1;for(o=0;o<n.length;o++){var i=n[o];if(!_u.call(t,i)||!An(e[i],t[i]))return!1}return!0}function bp(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ep(e,t){var n=bp(e);e=0;for(var o;n;){if(n.nodeType===3){if(o=e+n.textContent.length,e<=t&&o>=t)return{node:n,offset:t-e};e=o}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=bp(n)}}function Vh(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Vh(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Gh(){for(var e=window,t=Ms();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ms(e.document)}return t}function Fd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function hv(e){var t=Gh(),n=e.focusedElem,o=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Vh(n.ownerDocument.documentElement,n)){if(o!==null&&Fd(n)){if(t=o.start,e=o.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=n.textContent.length,l=Math.min(o.start,i);o=o.end===void 0?l:Math.min(o.end,i),!e.extend&&l>o&&(i=o,o=l,l=i),i=Ep(n,l);var u=Ep(n,o);i&&u&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==u.node||e.focusOffset!==u.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),l>o?(e.addRange(t),e.extend(u.node,u.offset)):(t.setEnd(u.node,u.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var mv=co&&"documentMode"in document&&11>=document.documentMode,Dr=null,Ju=null,Vi=null,Zu=!1;function Cp(e,t,n){var o=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Zu||Dr==null||Dr!==Ms(o)||(o=Dr,"selectionStart"in o&&Fd(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Vi&&rl(Vi,o)||(Vi=o,o=Ds(Ju,"onSelect"),0<o.length&&(t=new Ad("onSelect","select",null,t,n),e.push({event:t,listeners:o}),t.target=Dr)))}function is(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Ir={animationend:is("Animation","AnimationEnd"),animationiteration:is("Animation","AnimationIteration"),animationstart:is("Animation","AnimationStart"),transitionend:is("Transition","TransitionEnd")},yu={},Xh={};co&&(Xh=document.createElement("div").style,"AnimationEvent"in window||(delete Ir.animationend.animation,delete Ir.animationiteration.animation,delete Ir.animationstart.animation),"TransitionEvent"in window||delete Ir.transitionend.transition);function qs(e){if(yu[e])return yu[e];if(!Ir[e])return e;var t=Ir[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Xh)return yu[e]=t[n];return e}var Qh=qs("animationend"),Jh=qs("animationiteration"),Zh=qs("animationstart"),qh=qs("transitionend"),Rh=new Map,Mp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function jo(e,t){Rh.set(e,t),fr(t,[e])}for(ls=0;ls<Mp.length;ls++)ss=Mp[ls],Np=ss.toLowerCase(),Sp=ss[0].toUpperCase()+ss.slice(1),jo(Np,"on"+Sp);var ss,Np,Sp,ls;jo(Qh,"onAnimationEnd");jo(Jh,"onAnimationIteration");jo(Zh,"onAnimationStart");jo("dblclick","onDoubleClick");jo("focusin","onFocus");jo("focusout","onBlur");jo(qh,"onTransitionEnd");Gr("onMouseEnter",["mouseout","mouseover"]);Gr("onMouseLeave",["mouseout","mouseover"]);Gr("onPointerEnter",["pointerout","pointerover"]);Gr("onPointerLeave",["pointerout","pointerover"]);fr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));fr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));fr("onBeforeInput",["compositionend","keypress","textInput","paste"]);fr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));fr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));fr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Hi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),gv=new Set("cancel close invalid load scroll toggle".split(" ").concat(Hi));function $p(e,t,n){var o=e.type||"unknown-event";e.currentTarget=n,gy(o,t,void 0,e),e.currentTarget=null}function em(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var o=e[n],i=o.event;o=o.listeners;e:{var l=void 0;if(t)for(var u=o.length-1;0<=u;u--){var d=o[u],f=d.instance,p=d.currentTarget;if(d=d.listener,f!==l&&i.isPropagationStopped())break e;$p(i,d,p),l=f}else for(u=0;u<o.length;u++){if(d=o[u],f=d.instance,p=d.currentTarget,d=d.listener,f!==l&&i.isPropagationStopped())break e;$p(i,d,p),l=f}}}if(Ss)throw e=Vu,Ss=!1,Vu=null,e}function Xe(e,t){var n=t[nd];n===void 0&&(n=t[nd]=new Set);var o=e+"__bubble";n.has(o)||(tm(t,e,2,!1),n.add(o))}function vu(e,t,n){var o=0;t&&(o|=4),tm(n,e,o,t)}var as="_reactListening"+Math.random().toString(36).slice(2);function il(e){if(!e[as]){e[as]=!0,ah.forEach(function(n){n!=="selectionchange"&&(gv.has(n)||vu(n,!1,e),vu(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[as]||(t[as]=!0,vu("selectionchange",!1,t))}}function tm(e,t,n,o){switch(Fh(t)){case 1:var i=Dy;break;case 4:i=Iy;break;default:i=Id}n=i.bind(null,t,n,e),i=void 0,!Yu||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),o?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function ku(e,t,n,o,i){var l=o;if((t&1)===0&&(t&2)===0&&o!==null)e:for(;;){if(o===null)return;var u=o.tag;if(u===3||u===4){var d=o.stateNode.containerInfo;if(d===i||d.nodeType===8&&d.parentNode===i)break;if(u===4)for(u=o.return;u!==null;){var f=u.tag;if((f===3||f===4)&&(f=u.stateNode.containerInfo,f===i||f.nodeType===8&&f.parentNode===i))return;u=u.return}for(;d!==null;){if(u=nr(d),u===null)return;if(f=u.tag,f===5||f===6){o=l=u;continue e}d=d.parentNode}}o=o.return}Ch(function(){var p=l,y=Td(n),w=[];e:{var g=Rh.get(e);if(g!==void 0){var x=Ad,E=e;switch(e){case"keypress":if(xs(n)===0)break e;case"keydown":case"keyup":x=Xy;break;case"focusin":E="focus",x=gu;break;case"focusout":E="blur",x=gu;break;case"beforeblur":case"afterblur":x=gu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":x=mp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":x=Py;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":x=Zy;break;case Qh:case Jh:case Zh:x=By;break;case qh:x=Ry;break;case"scroll":x=Oy;break;case"wheel":x=tv;break;case"copy":case"cut":case"paste":x=Hy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":x=xp}var L=(t&4)!==0,P=!L&&e==="scroll",C=L?g!==null?g+"Capture":null:g;L=[];for(var m=p,b;m!==null;){b=m;var v=b.stateNode;if(b.tag===5&&v!==null&&(b=v,C!==null&&(v=Ri(m,C),v!=null&&L.push(ll(m,v,b)))),P)break;m=m.return}0<L.length&&(g=new x(g,E,null,n,y),w.push({event:g,listeners:L}))}}if((t&7)===0){e:{if(g=e==="mouseover"||e==="pointerover",x=e==="mouseout"||e==="pointerout",g&&n!==Wu&&(E=n.relatedTarget||n.fromElement)&&(nr(E)||E[fo]))break e;if((x||g)&&(g=y.window===y?y:(g=y.ownerDocument)?g.defaultView||g.parentWindow:window,x?(E=n.relatedTarget||n.toElement,x=p,E=E?nr(E):null,E!==null&&(P=pr(E),E!==P||E.tag!==5&&E.tag!==6)&&(E=null)):(x=null,E=p),x!==E)){if(L=mp,v="onMouseLeave",C="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(L=xp,v="onPointerLeave",C="onPointerEnter",m="pointer"),P=x==null?g:Or(x),b=E==null?g:Or(E),g=new L(v,m+"leave",x,n,y),g.target=P,g.relatedTarget=b,v=null,nr(y)===p&&(L=new L(C,m+"enter",E,n,y),L.target=b,L.relatedTarget=P,v=L),P=v,x&&E)t:{for(L=x,C=E,m=0,b=L;b;b=$r(b))m++;for(b=0,v=C;v;v=$r(v))b++;for(;0<m-b;)L=$r(L),m--;for(;0<b-m;)C=$r(C),b--;for(;m--;){if(L===C||C!==null&&L===C.alternate)break t;L=$r(L),C=$r(C)}L=null}else L=null;x!==null&&Tp(w,g,x,L,!1),E!==null&&P!==null&&Tp(w,P,E,L,!0)}}e:{if(g=p?Or(p):window,x=g.nodeName&&g.nodeName.toLowerCase(),x==="select"||x==="input"&&g.type==="file")var O=av;else if(kp(g))if(Kh)O=fv;else{O=dv;var S=uv}else(x=g.nodeName)&&x.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(O=cv);if(O&&(O=O(e,p))){Wh(w,O,n,y);break e}S&&S(e,g,p),e==="focusout"&&(S=g._wrapperState)&&S.controlled&&g.type==="number"&&Fu(g,"number",g.value)}switch(S=p?Or(p):window,e){case"focusin":(kp(S)||S.contentEditable==="true")&&(Dr=S,Ju=p,Vi=null);break;case"focusout":Vi=Ju=Dr=null;break;case"mousedown":Zu=!0;break;case"contextmenu":case"mouseup":case"dragend":Zu=!1,Cp(w,n,y);break;case"selectionchange":if(mv)break;case"keydown":case"keyup":Cp(w,n,y)}var M;if(zd)e:{switch(e){case"compositionstart":var _="onCompositionStart";break e;case"compositionend":_="onCompositionEnd";break e;case"compositionupdate":_="onCompositionUpdate";break e}_=void 0}else _r?Hh(e,n)&&(_="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(_="onCompositionStart");_&&(jh&&n.locale!=="ko"&&(_r||_!=="onCompositionStart"?_==="onCompositionEnd"&&_r&&(M=Bh()):($o=y,Od="value"in $o?$o.value:$o.textContent,_r=!0)),S=Ds(p,_),0<S.length&&(_=new gp(_,e,null,n,y),w.push({event:_,listeners:S}),M?_.data=M:(M=Uh(n),M!==null&&(_.data=M)))),(M=ov?rv(e,n):iv(e,n))&&(p=Ds(p,"onBeforeInput"),0<p.length&&(y=new gp("onBeforeInput","beforeinput",null,n,y),w.push({event:y,listeners:p}),y.data=M))}em(w,t)})}function ll(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ds(e,t){for(var n=t+"Capture",o=[];e!==null;){var i=e,l=i.stateNode;i.tag===5&&l!==null&&(i=l,l=Ri(e,n),l!=null&&o.unshift(ll(e,l,i)),l=Ri(e,t),l!=null&&o.push(ll(e,l,i))),e=e.return}return o}function $r(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Tp(e,t,n,o,i){for(var l=t._reactName,u=[];n!==null&&n!==o;){var d=n,f=d.alternate,p=d.stateNode;if(f!==null&&f===o)break;d.tag===5&&p!==null&&(d=p,i?(f=Ri(n,l),f!=null&&u.unshift(ll(n,f,d))):i||(f=Ri(n,l),f!=null&&u.push(ll(n,f,d)))),n=n.return}u.length!==0&&e.push({event:t,listeners:u})}var xv=/\r\n?/g,yv=/\u0000|\uFFFD/g;function Lp(e){return(typeof e=="string"?e:""+e).replace(xv,`
`).replace(yv,"")}function us(e,t,n){if(t=Lp(t),Lp(e)!==t&&n)throw Error(J(425))}function Is(){}var qu=null,Ru=null;function ed(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var td=typeof setTimeout=="function"?setTimeout:void 0,vv=typeof clearTimeout=="function"?clearTimeout:void 0,_p=typeof Promise=="function"?Promise:void 0,kv=typeof queueMicrotask=="function"?queueMicrotask:typeof _p<"u"?function(e){return _p.resolve(null).then(e).catch(wv)}:td;function wv(e){setTimeout(function(){throw e})}function wu(e,t){var n=t,o=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(o===0){e.removeChild(i),nl(t);return}o--}else n!=="$"&&n!=="$?"&&n!=="$!"||o++;n=i}while(n);nl(t)}function Io(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Dp(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var ti=Math.random().toString(36).slice(2),Gn="__reactFiber$"+ti,sl="__reactProps$"+ti,fo="__reactContainer$"+ti,nd="__reactEvents$"+ti,bv="__reactListeners$"+ti,Ev="__reactHandles$"+ti;function nr(e){var t=e[Gn];if(t)return t;for(var n=e.parentNode;n;){if(t=n[fo]||n[Gn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Dp(e);e!==null;){if(n=e[Gn])return n;e=Dp(e)}return t}e=n,n=e.parentNode}return null}function gl(e){return e=e[Gn]||e[fo],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Or(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(J(33))}function Rs(e){return e[sl]||null}var od=[],Ar=-1;function Ho(e){return{current:e}}function Qe(e){0>Ar||(e.current=od[Ar],od[Ar]=null,Ar--)}function Ke(e,t){Ar++,od[Ar]=e.current,e.current=t}var Bo={},Ot=Ho(Bo),Qt=Ho(!1),sr=Bo;function Xr(e,t){var n=e.type.contextTypes;if(!n)return Bo;var o=e.stateNode;if(o&&o.__reactInternalMemoizedUnmaskedChildContext===t)return o.__reactInternalMemoizedMaskedChildContext;var i={},l;for(l in n)i[l]=t[l];return o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function Jt(e){return e=e.childContextTypes,e!=null}function Os(){Qe(Qt),Qe(Ot)}function Ip(e,t,n){if(Ot.current!==Bo)throw Error(J(168));Ke(Ot,t),Ke(Qt,n)}function nm(e,t,n){var o=e.stateNode;if(t=t.childContextTypes,typeof o.getChildContext!="function")return n;o=o.getChildContext();for(var i in o)if(!(i in t))throw Error(J(108,uy(e)||"Unknown",i));return tt({},n,o)}function As(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Bo,sr=Ot.current,Ke(Ot,e),Ke(Qt,Qt.current),!0}function Op(e,t,n){var o=e.stateNode;if(!o)throw Error(J(169));n?(e=nm(e,t,sr),o.__reactInternalMemoizedMergedChildContext=e,Qe(Qt),Qe(Ot),Ke(Ot,e)):Qe(Qt),Ke(Qt,n)}var lo=null,ea=!1,bu=!1;function om(e){lo===null?lo=[e]:lo.push(e)}function Cv(e){ea=!0,om(e)}function Uo(){if(!bu&&lo!==null){bu=!0;var e=0,t=je;try{var n=lo;for(je=1;e<n.length;e++){var o=n[e];do o=o(!0);while(o!==null)}lo=null,ea=!1}catch(i){throw lo!==null&&(lo=lo.slice(e+1)),$h(Ld,Uo),i}finally{je=t,bu=!1}}return null}var Pr=[],zr=0,Ps=null,zs=0,hn=[],mn=0,ar=null,so=1,ao="";function er(e,t){Pr[zr++]=zs,Pr[zr++]=Ps,Ps=e,zs=t}function rm(e,t,n){hn[mn++]=so,hn[mn++]=ao,hn[mn++]=ar,ar=e;var o=so;e=ao;var i=32-In(o)-1;o&=~(1<<i),n+=1;var l=32-In(t)+i;if(30<l){var u=i-i%5;l=(o&(1<<u)-1).toString(32),o>>=u,i-=u,so=1<<32-In(t)+i|n<<i|o,ao=l+e}else so=1<<l|n<<i|o,ao=e}function Bd(e){e.return!==null&&(er(e,1),rm(e,1,0))}function jd(e){for(;e===Ps;)Ps=Pr[--zr],Pr[zr]=null,zs=Pr[--zr],Pr[zr]=null;for(;e===ar;)ar=hn[--mn],hn[mn]=null,ao=hn[--mn],hn[mn]=null,so=hn[--mn],hn[mn]=null}var rn=null,on=null,qe=!1,Dn=null;function im(e,t){var n=gn(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Ap(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,rn=e,on=Io(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,rn=e,on=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=ar!==null?{id:so,overflow:ao}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=gn(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,rn=e,on=null,!0):!1;default:return!1}}function rd(e){return(e.mode&1)!==0&&(e.flags&128)===0}function id(e){if(qe){var t=on;if(t){var n=t;if(!Ap(e,t)){if(rd(e))throw Error(J(418));t=Io(n.nextSibling);var o=rn;t&&Ap(e,t)?im(o,n):(e.flags=e.flags&-4097|2,qe=!1,rn=e)}}else{if(rd(e))throw Error(J(418));e.flags=e.flags&-4097|2,qe=!1,rn=e}}}function Pp(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;rn=e}function ds(e){if(e!==rn)return!1;if(!qe)return Pp(e),qe=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!ed(e.type,e.memoizedProps)),t&&(t=on)){if(rd(e))throw lm(),Error(J(418));for(;t;)im(e,t),t=Io(t.nextSibling)}if(Pp(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(J(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){on=Io(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}on=null}}else on=rn?Io(e.stateNode.nextSibling):null;return!0}function lm(){for(var e=on;e;)e=Io(e.nextSibling)}function Qr(){on=rn=null,qe=!1}function Hd(e){Dn===null?Dn=[e]:Dn.push(e)}var Mv=mo.ReactCurrentBatchConfig;function Oi(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(J(309));var o=n.stateNode}if(!o)throw Error(J(147,e));var i=o,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(u){var d=i.refs;u===null?delete d[l]:d[l]=u},t._stringRef=l,t)}if(typeof e!="string")throw Error(J(284));if(!n._owner)throw Error(J(290,e))}return e}function cs(e,t){throw e=Object.prototype.toString.call(t),Error(J(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function zp(e){var t=e._init;return t(e._payload)}function sm(e){function t(C,m){if(e){var b=C.deletions;b===null?(C.deletions=[m],C.flags|=16):b.push(m)}}function n(C,m){if(!e)return null;for(;m!==null;)t(C,m),m=m.sibling;return null}function o(C,m){for(C=new Map;m!==null;)m.key!==null?C.set(m.key,m):C.set(m.index,m),m=m.sibling;return C}function i(C,m){return C=zo(C,m),C.index=0,C.sibling=null,C}function l(C,m,b){return C.index=b,e?(b=C.alternate,b!==null?(b=b.index,b<m?(C.flags|=2,m):b):(C.flags|=2,m)):(C.flags|=1048576,m)}function u(C){return e&&C.alternate===null&&(C.flags|=2),C}function d(C,m,b,v){return m===null||m.tag!==6?(m=Tu(b,C.mode,v),m.return=C,m):(m=i(m,b),m.return=C,m)}function f(C,m,b,v){var O=b.type;return O===Lr?y(C,m,b.props.children,v,b.key):m!==null&&(m.elementType===O||typeof O=="object"&&O!==null&&O.$$typeof===Co&&zp(O)===m.type)?(v=i(m,b.props),v.ref=Oi(C,m,b),v.return=C,v):(v=Cs(b.type,b.key,b.props,null,C.mode,v),v.ref=Oi(C,m,b),v.return=C,v)}function p(C,m,b,v){return m===null||m.tag!==4||m.stateNode.containerInfo!==b.containerInfo||m.stateNode.implementation!==b.implementation?(m=Lu(b,C.mode,v),m.return=C,m):(m=i(m,b.children||[]),m.return=C,m)}function y(C,m,b,v,O){return m===null||m.tag!==7?(m=lr(b,C.mode,v,O),m.return=C,m):(m=i(m,b),m.return=C,m)}function w(C,m,b){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Tu(""+m,C.mode,b),m.return=C,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Jl:return b=Cs(m.type,m.key,m.props,null,C.mode,b),b.ref=Oi(C,null,m),b.return=C,b;case Tr:return m=Lu(m,C.mode,b),m.return=C,m;case Co:var v=m._init;return w(C,v(m._payload),b)}if(Bi(m)||Li(m))return m=lr(m,C.mode,b,null),m.return=C,m;cs(C,m)}return null}function g(C,m,b,v){var O=m!==null?m.key:null;if(typeof b=="string"&&b!==""||typeof b=="number")return O!==null?null:d(C,m,""+b,v);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case Jl:return b.key===O?f(C,m,b,v):null;case Tr:return b.key===O?p(C,m,b,v):null;case Co:return O=b._init,g(C,m,O(b._payload),v)}if(Bi(b)||Li(b))return O!==null?null:y(C,m,b,v,null);cs(C,b)}return null}function x(C,m,b,v,O){if(typeof v=="string"&&v!==""||typeof v=="number")return C=C.get(b)||null,d(m,C,""+v,O);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Jl:return C=C.get(v.key===null?b:v.key)||null,f(m,C,v,O);case Tr:return C=C.get(v.key===null?b:v.key)||null,p(m,C,v,O);case Co:var S=v._init;return x(C,m,b,S(v._payload),O)}if(Bi(v)||Li(v))return C=C.get(b)||null,y(m,C,v,O,null);cs(m,v)}return null}function E(C,m,b,v){for(var O=null,S=null,M=m,_=m=0,T=null;M!==null&&_<b.length;_++){M.index>_?(T=M,M=null):T=M.sibling;var B=g(C,M,b[_],v);if(B===null){M===null&&(M=T);break}e&&M&&B.alternate===null&&t(C,M),m=l(B,m,_),S===null?O=B:S.sibling=B,S=B,M=T}if(_===b.length)return n(C,M),qe&&er(C,_),O;if(M===null){for(;_<b.length;_++)M=w(C,b[_],v),M!==null&&(m=l(M,m,_),S===null?O=M:S.sibling=M,S=M);return qe&&er(C,_),O}for(M=o(C,M);_<b.length;_++)T=x(M,C,_,b[_],v),T!==null&&(e&&T.alternate!==null&&M.delete(T.key===null?_:T.key),m=l(T,m,_),S===null?O=T:S.sibling=T,S=T);return e&&M.forEach(function($){return t(C,$)}),qe&&er(C,_),O}function L(C,m,b,v){var O=Li(b);if(typeof O!="function")throw Error(J(150));if(b=O.call(b),b==null)throw Error(J(151));for(var S=O=null,M=m,_=m=0,T=null,B=b.next();M!==null&&!B.done;_++,B=b.next()){M.index>_?(T=M,M=null):T=M.sibling;var $=g(C,M,B.value,v);if($===null){M===null&&(M=T);break}e&&M&&$.alternate===null&&t(C,M),m=l($,m,_),S===null?O=$:S.sibling=$,S=$,M=T}if(B.done)return n(C,M),qe&&er(C,_),O;if(M===null){for(;!B.done;_++,B=b.next())B=w(C,B.value,v),B!==null&&(m=l(B,m,_),S===null?O=B:S.sibling=B,S=B);return qe&&er(C,_),O}for(M=o(C,M);!B.done;_++,B=b.next())B=x(M,C,_,B.value,v),B!==null&&(e&&B.alternate!==null&&M.delete(B.key===null?_:B.key),m=l(B,m,_),S===null?O=B:S.sibling=B,S=B);return e&&M.forEach(function(H){return t(C,H)}),qe&&er(C,_),O}function P(C,m,b,v){if(typeof b=="object"&&b!==null&&b.type===Lr&&b.key===null&&(b=b.props.children),typeof b=="object"&&b!==null){switch(b.$$typeof){case Jl:e:{for(var O=b.key,S=m;S!==null;){if(S.key===O){if(O=b.type,O===Lr){if(S.tag===7){n(C,S.sibling),m=i(S,b.props.children),m.return=C,C=m;break e}}else if(S.elementType===O||typeof O=="object"&&O!==null&&O.$$typeof===Co&&zp(O)===S.type){n(C,S.sibling),m=i(S,b.props),m.ref=Oi(C,S,b),m.return=C,C=m;break e}n(C,S);break}else t(C,S);S=S.sibling}b.type===Lr?(m=lr(b.props.children,C.mode,v,b.key),m.return=C,C=m):(v=Cs(b.type,b.key,b.props,null,C.mode,v),v.ref=Oi(C,m,b),v.return=C,C=v)}return u(C);case Tr:e:{for(S=b.key;m!==null;){if(m.key===S)if(m.tag===4&&m.stateNode.containerInfo===b.containerInfo&&m.stateNode.implementation===b.implementation){n(C,m.sibling),m=i(m,b.children||[]),m.return=C,C=m;break e}else{n(C,m);break}else t(C,m);m=m.sibling}m=Lu(b,C.mode,v),m.return=C,C=m}return u(C);case Co:return S=b._init,P(C,m,S(b._payload),v)}if(Bi(b))return E(C,m,b,v);if(Li(b))return L(C,m,b,v);cs(C,b)}return typeof b=="string"&&b!==""||typeof b=="number"?(b=""+b,m!==null&&m.tag===6?(n(C,m.sibling),m=i(m,b),m.return=C,C=m):(n(C,m),m=Tu(b,C.mode,v),m.return=C,C=m),u(C)):n(C,m)}return P}var Jr=sm(!0),am=sm(!1),Fs=Ho(null),Bs=null,Fr=null,Ud=null;function Wd(){Ud=Fr=Bs=null}function Kd(e){var t=Fs.current;Qe(Fs),e._currentValue=t}function ld(e,t,n){for(;e!==null;){var o=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,o!==null&&(o.childLanes|=t)):o!==null&&(o.childLanes&t)!==t&&(o.childLanes|=t),e===n)break;e=e.return}}function Yr(e,t){Bs=e,Ud=Fr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Xt=!0),e.firstContext=null)}function yn(e){var t=e._currentValue;if(Ud!==e)if(e={context:e,memoizedValue:t,next:null},Fr===null){if(Bs===null)throw Error(J(308));Fr=e,Bs.dependencies={lanes:0,firstContext:e}}else Fr=Fr.next=e;return t}var or=null;function Yd(e){or===null?or=[e]:or.push(e)}function um(e,t,n,o){var i=t.interleaved;return i===null?(n.next=n,Yd(t)):(n.next=i.next,i.next=n),t.interleaved=n,po(e,o)}function po(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Mo=!1;function Vd(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function dm(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function uo(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Oo(e,t,n){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(Ae&2)!==0){var i=o.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),o.pending=t,po(e,n)}return i=o.interleaved,i===null?(t.next=t,Yd(o)):(t.next=i.next,i.next=t),o.interleaved=t,po(e,n)}function ys(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var o=t.lanes;o&=e.pendingLanes,n|=o,t.lanes=n,_d(e,n)}}function Fp(e,t){var n=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,n===o)){var i=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var u={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};l===null?i=l=u:l=l.next=u,n=n.next}while(n!==null);l===null?i=l=t:l=l.next=t}else i=l=t;n={baseState:o.baseState,firstBaseUpdate:i,lastBaseUpdate:l,shared:o.shared,effects:o.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function js(e,t,n,o){var i=e.updateQueue;Mo=!1;var l=i.firstBaseUpdate,u=i.lastBaseUpdate,d=i.shared.pending;if(d!==null){i.shared.pending=null;var f=d,p=f.next;f.next=null,u===null?l=p:u.next=p,u=f;var y=e.alternate;y!==null&&(y=y.updateQueue,d=y.lastBaseUpdate,d!==u&&(d===null?y.firstBaseUpdate=p:d.next=p,y.lastBaseUpdate=f))}if(l!==null){var w=i.baseState;u=0,y=p=f=null,d=l;do{var g=d.lane,x=d.eventTime;if((o&g)===g){y!==null&&(y=y.next={eventTime:x,lane:0,tag:d.tag,payload:d.payload,callback:d.callback,next:null});e:{var E=e,L=d;switch(g=t,x=n,L.tag){case 1:if(E=L.payload,typeof E=="function"){w=E.call(x,w,g);break e}w=E;break e;case 3:E.flags=E.flags&-65537|128;case 0:if(E=L.payload,g=typeof E=="function"?E.call(x,w,g):E,g==null)break e;w=tt({},w,g);break e;case 2:Mo=!0}}d.callback!==null&&d.lane!==0&&(e.flags|=64,g=i.effects,g===null?i.effects=[d]:g.push(d))}else x={eventTime:x,lane:g,tag:d.tag,payload:d.payload,callback:d.callback,next:null},y===null?(p=y=x,f=w):y=y.next=x,u|=g;if(d=d.next,d===null){if(d=i.shared.pending,d===null)break;g=d,d=g.next,g.next=null,i.lastBaseUpdate=g,i.shared.pending=null}}while(!0);if(y===null&&(f=w),i.baseState=f,i.firstBaseUpdate=p,i.lastBaseUpdate=y,t=i.shared.interleaved,t!==null){i=t;do u|=i.lane,i=i.next;while(i!==t)}else l===null&&(i.shared.lanes=0);dr|=u,e.lanes=u,e.memoizedState=w}}function Bp(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var o=e[t],i=o.callback;if(i!==null){if(o.callback=null,o=n,typeof i!="function")throw Error(J(191,i));i.call(o)}}}var xl={},Qn=Ho(xl),al=Ho(xl),ul=Ho(xl);function rr(e){if(e===xl)throw Error(J(174));return e}function Gd(e,t){switch(Ke(ul,t),Ke(al,e),Ke(Qn,xl),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ju(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ju(t,e)}Qe(Qn),Ke(Qn,t)}function Zr(){Qe(Qn),Qe(al),Qe(ul)}function cm(e){rr(ul.current);var t=rr(Qn.current),n=ju(t,e.type);t!==n&&(Ke(al,e),Ke(Qn,n))}function Xd(e){al.current===e&&(Qe(Qn),Qe(al))}var Re=Ho(0);function Hs(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Eu=[];function Qd(){for(var e=0;e<Eu.length;e++)Eu[e]._workInProgressVersionPrimary=null;Eu.length=0}var vs=mo.ReactCurrentDispatcher,Cu=mo.ReactCurrentBatchConfig,ur=0,et=null,mt=null,bt=null,Us=!1,Gi=!1,dl=0,Nv=0;function _t(){throw Error(J(321))}function Jd(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!An(e[n],t[n]))return!1;return!0}function Zd(e,t,n,o,i,l){if(ur=l,et=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,vs.current=e===null||e.memoizedState===null?Lv:_v,e=n(o,i),Gi){l=0;do{if(Gi=!1,dl=0,25<=l)throw Error(J(301));l+=1,bt=mt=null,t.updateQueue=null,vs.current=Dv,e=n(o,i)}while(Gi)}if(vs.current=Ws,t=mt!==null&&mt.next!==null,ur=0,bt=mt=et=null,Us=!1,t)throw Error(J(300));return e}function qd(){var e=dl!==0;return dl=0,e}function Vn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return bt===null?et.memoizedState=bt=e:bt=bt.next=e,bt}function vn(){if(mt===null){var e=et.alternate;e=e!==null?e.memoizedState:null}else e=mt.next;var t=bt===null?et.memoizedState:bt.next;if(t!==null)bt=t,mt=e;else{if(e===null)throw Error(J(310));mt=e,e={memoizedState:mt.memoizedState,baseState:mt.baseState,baseQueue:mt.baseQueue,queue:mt.queue,next:null},bt===null?et.memoizedState=bt=e:bt=bt.next=e}return bt}function cl(e,t){return typeof t=="function"?t(e):t}function Mu(e){var t=vn(),n=t.queue;if(n===null)throw Error(J(311));n.lastRenderedReducer=e;var o=mt,i=o.baseQueue,l=n.pending;if(l!==null){if(i!==null){var u=i.next;i.next=l.next,l.next=u}o.baseQueue=i=l,n.pending=null}if(i!==null){l=i.next,o=o.baseState;var d=u=null,f=null,p=l;do{var y=p.lane;if((ur&y)===y)f!==null&&(f=f.next={lane:0,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),o=p.hasEagerState?p.eagerState:e(o,p.action);else{var w={lane:y,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null};f===null?(d=f=w,u=o):f=f.next=w,et.lanes|=y,dr|=y}p=p.next}while(p!==null&&p!==l);f===null?u=o:f.next=d,An(o,t.memoizedState)||(Xt=!0),t.memoizedState=o,t.baseState=u,t.baseQueue=f,n.lastRenderedState=o}if(e=n.interleaved,e!==null){i=e;do l=i.lane,et.lanes|=l,dr|=l,i=i.next;while(i!==e)}else i===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Nu(e){var t=vn(),n=t.queue;if(n===null)throw Error(J(311));n.lastRenderedReducer=e;var o=n.dispatch,i=n.pending,l=t.memoizedState;if(i!==null){n.pending=null;var u=i=i.next;do l=e(l,u.action),u=u.next;while(u!==i);An(l,t.memoizedState)||(Xt=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),n.lastRenderedState=l}return[l,o]}function fm(){}function pm(e,t){var n=et,o=vn(),i=t(),l=!An(o.memoizedState,i);if(l&&(o.memoizedState=i,Xt=!0),o=o.queue,Rd(gm.bind(null,n,o,e),[e]),o.getSnapshot!==t||l||bt!==null&&bt.memoizedState.tag&1){if(n.flags|=2048,fl(9,mm.bind(null,n,o,i,t),void 0,null),Et===null)throw Error(J(349));(ur&30)!==0||hm(n,t,i)}return i}function hm(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=et.updateQueue,t===null?(t={lastEffect:null,stores:null},et.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function mm(e,t,n,o){t.value=n,t.getSnapshot=o,xm(t)&&ym(e)}function gm(e,t,n){return n(function(){xm(t)&&ym(e)})}function xm(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!An(e,n)}catch{return!0}}function ym(e){var t=po(e,1);t!==null&&On(t,e,1,-1)}function jp(e){var t=Vn();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:cl,lastRenderedState:e},t.queue=e,e=e.dispatch=Tv.bind(null,et,e),[t.memoizedState,e]}function fl(e,t,n,o){return e={tag:e,create:t,destroy:n,deps:o,next:null},t=et.updateQueue,t===null?(t={lastEffect:null,stores:null},et.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(o=n.next,n.next=e,e.next=o,t.lastEffect=e)),e}function vm(){return vn().memoizedState}function ks(e,t,n,o){var i=Vn();et.flags|=e,i.memoizedState=fl(1|t,n,void 0,o===void 0?null:o)}function ta(e,t,n,o){var i=vn();o=o===void 0?null:o;var l=void 0;if(mt!==null){var u=mt.memoizedState;if(l=u.destroy,o!==null&&Jd(o,u.deps)){i.memoizedState=fl(t,n,l,o);return}}et.flags|=e,i.memoizedState=fl(1|t,n,l,o)}function Hp(e,t){return ks(8390656,8,e,t)}function Rd(e,t){return ta(2048,8,e,t)}function km(e,t){return ta(4,2,e,t)}function wm(e,t){return ta(4,4,e,t)}function bm(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Em(e,t,n){return n=n!=null?n.concat([e]):null,ta(4,4,bm.bind(null,t,e),n)}function ec(){}function Cm(e,t){var n=vn();t=t===void 0?null:t;var o=n.memoizedState;return o!==null&&t!==null&&Jd(t,o[1])?o[0]:(n.memoizedState=[e,t],e)}function Mm(e,t){var n=vn();t=t===void 0?null:t;var o=n.memoizedState;return o!==null&&t!==null&&Jd(t,o[1])?o[0]:(e=e(),n.memoizedState=[e,t],e)}function Nm(e,t,n){return(ur&21)===0?(e.baseState&&(e.baseState=!1,Xt=!0),e.memoizedState=n):(An(n,t)||(n=_h(),et.lanes|=n,dr|=n,e.baseState=!0),t)}function Sv(e,t){var n=je;je=n!==0&&4>n?n:4,e(!0);var o=Cu.transition;Cu.transition={};try{e(!1),t()}finally{je=n,Cu.transition=o}}function Sm(){return vn().memoizedState}function $v(e,t,n){var o=Po(e);if(n={lane:o,action:n,hasEagerState:!1,eagerState:null,next:null},$m(e))Tm(t,n);else if(n=um(e,t,n,o),n!==null){var i=Ht();On(n,e,o,i),Lm(n,t,o)}}function Tv(e,t,n){var o=Po(e),i={lane:o,action:n,hasEagerState:!1,eagerState:null,next:null};if($m(e))Tm(t,i);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var u=t.lastRenderedState,d=l(u,n);if(i.hasEagerState=!0,i.eagerState=d,An(d,u)){var f=t.interleaved;f===null?(i.next=i,Yd(t)):(i.next=f.next,f.next=i),t.interleaved=i;return}}catch{}n=um(e,t,i,o),n!==null&&(i=Ht(),On(n,e,o,i),Lm(n,t,o))}}function $m(e){var t=e.alternate;return e===et||t!==null&&t===et}function Tm(e,t){Gi=Us=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Lm(e,t,n){if((n&4194240)!==0){var o=t.lanes;o&=e.pendingLanes,n|=o,t.lanes=n,_d(e,n)}}var Ws={readContext:yn,useCallback:_t,useContext:_t,useEffect:_t,useImperativeHandle:_t,useInsertionEffect:_t,useLayoutEffect:_t,useMemo:_t,useReducer:_t,useRef:_t,useState:_t,useDebugValue:_t,useDeferredValue:_t,useTransition:_t,useMutableSource:_t,useSyncExternalStore:_t,useId:_t,unstable_isNewReconciler:!1},Lv={readContext:yn,useCallback:function(e,t){return Vn().memoizedState=[e,t===void 0?null:t],e},useContext:yn,useEffect:Hp,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,ks(4194308,4,bm.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ks(4194308,4,e,t)},useInsertionEffect:function(e,t){return ks(4,2,e,t)},useMemo:function(e,t){var n=Vn();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var o=Vn();return t=n!==void 0?n(t):t,o.memoizedState=o.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},o.queue=e,e=e.dispatch=$v.bind(null,et,e),[o.memoizedState,e]},useRef:function(e){var t=Vn();return e={current:e},t.memoizedState=e},useState:jp,useDebugValue:ec,useDeferredValue:function(e){return Vn().memoizedState=e},useTransition:function(){var e=jp(!1),t=e[0];return e=Sv.bind(null,e[1]),Vn().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var o=et,i=Vn();if(qe){if(n===void 0)throw Error(J(407));n=n()}else{if(n=t(),Et===null)throw Error(J(349));(ur&30)!==0||hm(o,t,n)}i.memoizedState=n;var l={value:n,getSnapshot:t};return i.queue=l,Hp(gm.bind(null,o,l,e),[e]),o.flags|=2048,fl(9,mm.bind(null,o,l,n,t),void 0,null),n},useId:function(){var e=Vn(),t=Et.identifierPrefix;if(qe){var n=ao,o=so;n=(o&~(1<<32-In(o)-1)).toString(32)+n,t=":"+t+"R"+n,n=dl++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Nv++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},_v={readContext:yn,useCallback:Cm,useContext:yn,useEffect:Rd,useImperativeHandle:Em,useInsertionEffect:km,useLayoutEffect:wm,useMemo:Mm,useReducer:Mu,useRef:vm,useState:function(){return Mu(cl)},useDebugValue:ec,useDeferredValue:function(e){var t=vn();return Nm(t,mt.memoizedState,e)},useTransition:function(){var e=Mu(cl)[0],t=vn().memoizedState;return[e,t]},useMutableSource:fm,useSyncExternalStore:pm,useId:Sm,unstable_isNewReconciler:!1},Dv={readContext:yn,useCallback:Cm,useContext:yn,useEffect:Rd,useImperativeHandle:Em,useInsertionEffect:km,useLayoutEffect:wm,useMemo:Mm,useReducer:Nu,useRef:vm,useState:function(){return Nu(cl)},useDebugValue:ec,useDeferredValue:function(e){var t=vn();return mt===null?t.memoizedState=e:Nm(t,mt.memoizedState,e)},useTransition:function(){var e=Nu(cl)[0],t=vn().memoizedState;return[e,t]},useMutableSource:fm,useSyncExternalStore:pm,useId:Sm,unstable_isNewReconciler:!1};function Ln(e,t){if(e&&e.defaultProps){t=tt({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function sd(e,t,n,o){t=e.memoizedState,n=n(o,t),n=n==null?t:tt({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var na={isMounted:function(e){return(e=e._reactInternals)?pr(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var o=Ht(),i=Po(e),l=uo(o,i);l.payload=t,n!=null&&(l.callback=n),t=Oo(e,l,i),t!==null&&(On(t,e,i,o),ys(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var o=Ht(),i=Po(e),l=uo(o,i);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=Oo(e,l,i),t!==null&&(On(t,e,i,o),ys(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ht(),o=Po(e),i=uo(n,o);i.tag=2,t!=null&&(i.callback=t),t=Oo(e,i,o),t!==null&&(On(t,e,o,n),ys(t,e,o))}};function Up(e,t,n,o,i,l,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,l,u):t.prototype&&t.prototype.isPureReactComponent?!rl(n,o)||!rl(i,l):!0}function _m(e,t,n){var o=!1,i=Bo,l=t.contextType;return typeof l=="object"&&l!==null?l=yn(l):(i=Jt(t)?sr:Ot.current,o=t.contextTypes,l=(o=o!=null)?Xr(e,i):Bo),t=new t(n,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=na,e.stateNode=t,t._reactInternals=e,o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=l),t}function Wp(e,t,n,o){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,o),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,o),t.state!==e&&na.enqueueReplaceState(t,t.state,null)}function ad(e,t,n,o){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},Vd(e);var l=t.contextType;typeof l=="object"&&l!==null?i.context=yn(l):(l=Jt(t)?sr:Ot.current,i.context=Xr(e,l)),i.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(sd(e,t,l,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&na.enqueueReplaceState(i,i.state,null),js(e,n,i,o),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function qr(e,t){try{var n="",o=t;do n+=ay(o),o=o.return;while(o);var i=n}catch(l){i=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:i,digest:null}}function Su(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function ud(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Iv=typeof WeakMap=="function"?WeakMap:Map;function Dm(e,t,n){n=uo(-1,n),n.tag=3,n.payload={element:null};var o=t.value;return n.callback=function(){Ys||(Ys=!0,vd=o),ud(e,t)},n}function Im(e,t,n){n=uo(-1,n),n.tag=3;var o=e.type.getDerivedStateFromError;if(typeof o=="function"){var i=t.value;n.payload=function(){return o(i)},n.callback=function(){ud(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(n.callback=function(){ud(e,t),typeof o!="function"&&(Ao===null?Ao=new Set([this]):Ao.add(this));var u=t.stack;this.componentDidCatch(t.value,{componentStack:u!==null?u:""})}),n}function Kp(e,t,n){var o=e.pingCache;if(o===null){o=e.pingCache=new Iv;var i=new Set;o.set(t,i)}else i=o.get(t),i===void 0&&(i=new Set,o.set(t,i));i.has(n)||(i.add(n),e=Gv.bind(null,e,t,n),t.then(e,e))}function Yp(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Vp(e,t,n,o,i){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=uo(-1,1),t.tag=2,Oo(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=i,e)}var Ov=mo.ReactCurrentOwner,Xt=!1;function jt(e,t,n,o){t.child=e===null?am(t,null,n,o):Jr(t,e.child,n,o)}function Gp(e,t,n,o,i){n=n.render;var l=t.ref;return Yr(t,i),o=Zd(e,t,n,o,l,i),n=qd(),e!==null&&!Xt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,ho(e,t,i)):(qe&&n&&Bd(t),t.flags|=1,jt(e,t,o,i),t.child)}function Xp(e,t,n,o,i){if(e===null){var l=n.type;return typeof l=="function"&&!ac(l)&&l.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=l,Om(e,t,l,o,i)):(e=Cs(n.type,null,o,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,(e.lanes&i)===0){var u=l.memoizedProps;if(n=n.compare,n=n!==null?n:rl,n(u,o)&&e.ref===t.ref)return ho(e,t,i)}return t.flags|=1,e=zo(l,o),e.ref=t.ref,e.return=t,t.child=e}function Om(e,t,n,o,i){if(e!==null){var l=e.memoizedProps;if(rl(l,o)&&e.ref===t.ref)if(Xt=!1,t.pendingProps=o=l,(e.lanes&i)!==0)(e.flags&131072)!==0&&(Xt=!0);else return t.lanes=e.lanes,ho(e,t,i)}return dd(e,t,n,o,i)}function Am(e,t,n){var o=t.pendingProps,i=o.children,l=e!==null?e.memoizedState:null;if(o.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ke(jr,nn),nn|=n;else{if((n&1073741824)===0)return e=l!==null?l.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Ke(jr,nn),nn|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},o=l!==null?l.baseLanes:n,Ke(jr,nn),nn|=o}else l!==null?(o=l.baseLanes|n,t.memoizedState=null):o=n,Ke(jr,nn),nn|=o;return jt(e,t,i,n),t.child}function Pm(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function dd(e,t,n,o,i){var l=Jt(n)?sr:Ot.current;return l=Xr(t,l),Yr(t,i),n=Zd(e,t,n,o,l,i),o=qd(),e!==null&&!Xt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,ho(e,t,i)):(qe&&o&&Bd(t),t.flags|=1,jt(e,t,n,i),t.child)}function Qp(e,t,n,o,i){if(Jt(n)){var l=!0;As(t)}else l=!1;if(Yr(t,i),t.stateNode===null)ws(e,t),_m(t,n,o),ad(t,n,o,i),o=!0;else if(e===null){var u=t.stateNode,d=t.memoizedProps;u.props=d;var f=u.context,p=n.contextType;typeof p=="object"&&p!==null?p=yn(p):(p=Jt(n)?sr:Ot.current,p=Xr(t,p));var y=n.getDerivedStateFromProps,w=typeof y=="function"||typeof u.getSnapshotBeforeUpdate=="function";w||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(d!==o||f!==p)&&Wp(t,u,o,p),Mo=!1;var g=t.memoizedState;u.state=g,js(t,o,u,i),f=t.memoizedState,d!==o||g!==f||Qt.current||Mo?(typeof y=="function"&&(sd(t,n,y,o),f=t.memoizedState),(d=Mo||Up(t,n,d,o,g,f,p))?(w||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(t.flags|=4194308)):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=o,t.memoizedState=f),u.props=o,u.state=f,u.context=p,o=d):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),o=!1)}else{u=t.stateNode,dm(e,t),d=t.memoizedProps,p=t.type===t.elementType?d:Ln(t.type,d),u.props=p,w=t.pendingProps,g=u.context,f=n.contextType,typeof f=="object"&&f!==null?f=yn(f):(f=Jt(n)?sr:Ot.current,f=Xr(t,f));var x=n.getDerivedStateFromProps;(y=typeof x=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(d!==w||g!==f)&&Wp(t,u,o,f),Mo=!1,g=t.memoizedState,u.state=g,js(t,o,u,i);var E=t.memoizedState;d!==w||g!==E||Qt.current||Mo?(typeof x=="function"&&(sd(t,n,x,o),E=t.memoizedState),(p=Mo||Up(t,n,p,o,g,E,f)||!1)?(y||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(o,E,f),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(o,E,f)),typeof u.componentDidUpdate=="function"&&(t.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof u.componentDidUpdate!="function"||d===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=o,t.memoizedState=E),u.props=o,u.state=E,u.context=f,o=p):(typeof u.componentDidUpdate!="function"||d===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),o=!1)}return cd(e,t,n,o,l,i)}function cd(e,t,n,o,i,l){Pm(e,t);var u=(t.flags&128)!==0;if(!o&&!u)return i&&Op(t,n,!1),ho(e,t,l);o=t.stateNode,Ov.current=t;var d=u&&typeof n.getDerivedStateFromError!="function"?null:o.render();return t.flags|=1,e!==null&&u?(t.child=Jr(t,e.child,null,l),t.child=Jr(t,null,d,l)):jt(e,t,d,l),t.memoizedState=o.state,i&&Op(t,n,!0),t.child}function zm(e){var t=e.stateNode;t.pendingContext?Ip(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Ip(e,t.context,!1),Gd(e,t.containerInfo)}function Jp(e,t,n,o,i){return Qr(),Hd(i),t.flags|=256,jt(e,t,n,o),t.child}var fd={dehydrated:null,treeContext:null,retryLane:0};function pd(e){return{baseLanes:e,cachePool:null,transitions:null}}function Fm(e,t,n){var o=t.pendingProps,i=Re.current,l=!1,u=(t.flags&128)!==0,d;if((d=u)||(d=e!==null&&e.memoizedState===null?!1:(i&2)!==0),d?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),Ke(Re,i&1),e===null)return id(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(u=o.children,e=o.fallback,l?(o=t.mode,l=t.child,u={mode:"hidden",children:u},(o&1)===0&&l!==null?(l.childLanes=0,l.pendingProps=u):l=ia(u,o,0,null),e=lr(e,o,n,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=pd(n),t.memoizedState=fd,e):tc(t,u));if(i=e.memoizedState,i!==null&&(d=i.dehydrated,d!==null))return Av(e,t,u,o,d,i,n);if(l){l=o.fallback,u=t.mode,i=e.child,d=i.sibling;var f={mode:"hidden",children:o.children};return(u&1)===0&&t.child!==i?(o=t.child,o.childLanes=0,o.pendingProps=f,t.deletions=null):(o=zo(i,f),o.subtreeFlags=i.subtreeFlags&14680064),d!==null?l=zo(d,l):(l=lr(l,u,n,null),l.flags|=2),l.return=t,o.return=t,o.sibling=l,t.child=o,o=l,l=t.child,u=e.child.memoizedState,u=u===null?pd(n):{baseLanes:u.baseLanes|n,cachePool:null,transitions:u.transitions},l.memoizedState=u,l.childLanes=e.childLanes&~n,t.memoizedState=fd,o}return l=e.child,e=l.sibling,o=zo(l,{mode:"visible",children:o.children}),(t.mode&1)===0&&(o.lanes=n),o.return=t,o.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=o,t.memoizedState=null,o}function tc(e,t){return t=ia({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function fs(e,t,n,o){return o!==null&&Hd(o),Jr(t,e.child,null,n),e=tc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Av(e,t,n,o,i,l,u){if(n)return t.flags&256?(t.flags&=-257,o=Su(Error(J(422))),fs(e,t,u,o)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=o.fallback,i=t.mode,o=ia({mode:"visible",children:o.children},i,0,null),l=lr(l,i,u,null),l.flags|=2,o.return=t,l.return=t,o.sibling=l,t.child=o,(t.mode&1)!==0&&Jr(t,e.child,null,u),t.child.memoizedState=pd(u),t.memoizedState=fd,l);if((t.mode&1)===0)return fs(e,t,u,null);if(i.data==="$!"){if(o=i.nextSibling&&i.nextSibling.dataset,o)var d=o.dgst;return o=d,l=Error(J(419)),o=Su(l,o,void 0),fs(e,t,u,o)}if(d=(u&e.childLanes)!==0,Xt||d){if(o=Et,o!==null){switch(u&-u){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=(i&(o.suspendedLanes|u))!==0?0:i,i!==0&&i!==l.retryLane&&(l.retryLane=i,po(e,i),On(o,e,i,-1))}return sc(),o=Su(Error(J(421))),fs(e,t,u,o)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=Xv.bind(null,e),i._reactRetry=t,null):(e=l.treeContext,on=Io(i.nextSibling),rn=t,qe=!0,Dn=null,e!==null&&(hn[mn++]=so,hn[mn++]=ao,hn[mn++]=ar,so=e.id,ao=e.overflow,ar=t),t=tc(t,o.children),t.flags|=4096,t)}function Zp(e,t,n){e.lanes|=t;var o=e.alternate;o!==null&&(o.lanes|=t),ld(e.return,t,n)}function $u(e,t,n,o,i){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:o,tail:n,tailMode:i}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=o,l.tail=n,l.tailMode=i)}function Bm(e,t,n){var o=t.pendingProps,i=o.revealOrder,l=o.tail;if(jt(e,t,o.children,n),o=Re.current,(o&2)!==0)o=o&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Zp(e,n,t);else if(e.tag===19)Zp(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}o&=1}if(Ke(Re,o),(t.mode&1)===0)t.memoizedState=null;else switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&Hs(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),$u(t,!1,i,n,l);break;case"backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Hs(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}$u(t,!0,n,null,l);break;case"together":$u(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function ws(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function ho(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),dr|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(J(153));if(t.child!==null){for(e=t.child,n=zo(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=zo(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Pv(e,t,n){switch(t.tag){case 3:zm(t),Qr();break;case 5:cm(t);break;case 1:Jt(t.type)&&As(t);break;case 4:Gd(t,t.stateNode.containerInfo);break;case 10:var o=t.type._context,i=t.memoizedProps.value;Ke(Fs,o._currentValue),o._currentValue=i;break;case 13:if(o=t.memoizedState,o!==null)return o.dehydrated!==null?(Ke(Re,Re.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?Fm(e,t,n):(Ke(Re,Re.current&1),e=ho(e,t,n),e!==null?e.sibling:null);Ke(Re,Re.current&1);break;case 19:if(o=(n&t.childLanes)!==0,(e.flags&128)!==0){if(o)return Bm(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Ke(Re,Re.current),o)break;return null;case 22:case 23:return t.lanes=0,Am(e,t,n)}return ho(e,t,n)}var jm,hd,Hm,Um;jm=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};hd=function(){};Hm=function(e,t,n,o){var i=e.memoizedProps;if(i!==o){e=t.stateNode,rr(Qn.current);var l=null;switch(n){case"input":i=Pu(e,i),o=Pu(e,o),l=[];break;case"select":i=tt({},i,{value:void 0}),o=tt({},o,{value:void 0}),l=[];break;case"textarea":i=Bu(e,i),o=Bu(e,o),l=[];break;default:typeof i.onClick!="function"&&typeof o.onClick=="function"&&(e.onclick=Is)}Hu(n,o);var u;n=null;for(p in i)if(!o.hasOwnProperty(p)&&i.hasOwnProperty(p)&&i[p]!=null)if(p==="style"){var d=i[p];for(u in d)d.hasOwnProperty(u)&&(n||(n={}),n[u]="")}else p!=="dangerouslySetInnerHTML"&&p!=="children"&&p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(Zi.hasOwnProperty(p)?l||(l=[]):(l=l||[]).push(p,null));for(p in o){var f=o[p];if(d=i?.[p],o.hasOwnProperty(p)&&f!==d&&(f!=null||d!=null))if(p==="style")if(d){for(u in d)!d.hasOwnProperty(u)||f&&f.hasOwnProperty(u)||(n||(n={}),n[u]="");for(u in f)f.hasOwnProperty(u)&&d[u]!==f[u]&&(n||(n={}),n[u]=f[u])}else n||(l||(l=[]),l.push(p,n)),n=f;else p==="dangerouslySetInnerHTML"?(f=f?f.__html:void 0,d=d?d.__html:void 0,f!=null&&d!==f&&(l=l||[]).push(p,f)):p==="children"?typeof f!="string"&&typeof f!="number"||(l=l||[]).push(p,""+f):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&(Zi.hasOwnProperty(p)?(f!=null&&p==="onScroll"&&Xe("scroll",e),l||d===f||(l=[])):(l=l||[]).push(p,f))}n&&(l=l||[]).push("style",n);var p=l;(t.updateQueue=p)&&(t.flags|=4)}};Um=function(e,t,n,o){n!==o&&(t.flags|=4)};function Ai(e,t){if(!qe)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var o=null;n!==null;)n.alternate!==null&&(o=n),n=n.sibling;o===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function Dt(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,o=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,o|=i.subtreeFlags&14680064,o|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,o|=i.subtreeFlags,o|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=o,e.childLanes=n,t}function zv(e,t,n){var o=t.pendingProps;switch(jd(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Dt(t),null;case 1:return Jt(t.type)&&Os(),Dt(t),null;case 3:return o=t.stateNode,Zr(),Qe(Qt),Qe(Ot),Qd(),o.pendingContext&&(o.context=o.pendingContext,o.pendingContext=null),(e===null||e.child===null)&&(ds(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Dn!==null&&(bd(Dn),Dn=null))),hd(e,t),Dt(t),null;case 5:Xd(t);var i=rr(ul.current);if(n=t.type,e!==null&&t.stateNode!=null)Hm(e,t,n,o,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!o){if(t.stateNode===null)throw Error(J(166));return Dt(t),null}if(e=rr(Qn.current),ds(t)){o=t.stateNode,n=t.type;var l=t.memoizedProps;switch(o[Gn]=t,o[sl]=l,e=(t.mode&1)!==0,n){case"dialog":Xe("cancel",o),Xe("close",o);break;case"iframe":case"object":case"embed":Xe("load",o);break;case"video":case"audio":for(i=0;i<Hi.length;i++)Xe(Hi[i],o);break;case"source":Xe("error",o);break;case"img":case"image":case"link":Xe("error",o),Xe("load",o);break;case"details":Xe("toggle",o);break;case"input":ip(o,l),Xe("invalid",o);break;case"select":o._wrapperState={wasMultiple:!!l.multiple},Xe("invalid",o);break;case"textarea":sp(o,l),Xe("invalid",o)}Hu(n,l),i=null;for(var u in l)if(l.hasOwnProperty(u)){var d=l[u];u==="children"?typeof d=="string"?o.textContent!==d&&(l.suppressHydrationWarning!==!0&&us(o.textContent,d,e),i=["children",d]):typeof d=="number"&&o.textContent!==""+d&&(l.suppressHydrationWarning!==!0&&us(o.textContent,d,e),i=["children",""+d]):Zi.hasOwnProperty(u)&&d!=null&&u==="onScroll"&&Xe("scroll",o)}switch(n){case"input":Zl(o),lp(o,l,!0);break;case"textarea":Zl(o),ap(o);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(o.onclick=Is)}o=i,t.updateQueue=o,o!==null&&(t.flags|=4)}else{u=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=gh(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=u.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof o.is=="string"?e=u.createElement(n,{is:o.is}):(e=u.createElement(n),n==="select"&&(u=e,o.multiple?u.multiple=!0:o.size&&(u.size=o.size))):e=u.createElementNS(e,n),e[Gn]=t,e[sl]=o,jm(e,t,!1,!1),t.stateNode=e;e:{switch(u=Uu(n,o),n){case"dialog":Xe("cancel",e),Xe("close",e),i=o;break;case"iframe":case"object":case"embed":Xe("load",e),i=o;break;case"video":case"audio":for(i=0;i<Hi.length;i++)Xe(Hi[i],e);i=o;break;case"source":Xe("error",e),i=o;break;case"img":case"image":case"link":Xe("error",e),Xe("load",e),i=o;break;case"details":Xe("toggle",e),i=o;break;case"input":ip(e,o),i=Pu(e,o),Xe("invalid",e);break;case"option":i=o;break;case"select":e._wrapperState={wasMultiple:!!o.multiple},i=tt({},o,{value:void 0}),Xe("invalid",e);break;case"textarea":sp(e,o),i=Bu(e,o),Xe("invalid",e);break;default:i=o}Hu(n,i),d=i;for(l in d)if(d.hasOwnProperty(l)){var f=d[l];l==="style"?vh(e,f):l==="dangerouslySetInnerHTML"?(f=f?f.__html:void 0,f!=null&&xh(e,f)):l==="children"?typeof f=="string"?(n!=="textarea"||f!=="")&&qi(e,f):typeof f=="number"&&qi(e,""+f):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(Zi.hasOwnProperty(l)?f!=null&&l==="onScroll"&&Xe("scroll",e):f!=null&&Md(e,l,f,u))}switch(n){case"input":Zl(e),lp(e,o,!1);break;case"textarea":Zl(e),ap(e);break;case"option":o.value!=null&&e.setAttribute("value",""+Fo(o.value));break;case"select":e.multiple=!!o.multiple,l=o.value,l!=null?Hr(e,!!o.multiple,l,!1):o.defaultValue!=null&&Hr(e,!!o.multiple,o.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=Is)}switch(n){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}}o&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Dt(t),null;case 6:if(e&&t.stateNode!=null)Um(e,t,e.memoizedProps,o);else{if(typeof o!="string"&&t.stateNode===null)throw Error(J(166));if(n=rr(ul.current),rr(Qn.current),ds(t)){if(o=t.stateNode,n=t.memoizedProps,o[Gn]=t,(l=o.nodeValue!==n)&&(e=rn,e!==null))switch(e.tag){case 3:us(o.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&us(o.nodeValue,n,(e.mode&1)!==0)}l&&(t.flags|=4)}else o=(n.nodeType===9?n:n.ownerDocument).createTextNode(o),o[Gn]=t,t.stateNode=o}return Dt(t),null;case 13:if(Qe(Re),o=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(qe&&on!==null&&(t.mode&1)!==0&&(t.flags&128)===0)lm(),Qr(),t.flags|=98560,l=!1;else if(l=ds(t),o!==null&&o.dehydrated!==null){if(e===null){if(!l)throw Error(J(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(J(317));l[Gn]=t}else Qr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Dt(t),l=!1}else Dn!==null&&(bd(Dn),Dn=null),l=!0;if(!l)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(o=o!==null,o!==(e!==null&&e.memoizedState!==null)&&o&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Re.current&1)!==0?gt===0&&(gt=3):sc())),t.updateQueue!==null&&(t.flags|=4),Dt(t),null);case 4:return Zr(),hd(e,t),e===null&&il(t.stateNode.containerInfo),Dt(t),null;case 10:return Kd(t.type._context),Dt(t),null;case 17:return Jt(t.type)&&Os(),Dt(t),null;case 19:if(Qe(Re),l=t.memoizedState,l===null)return Dt(t),null;if(o=(t.flags&128)!==0,u=l.rendering,u===null)if(o)Ai(l,!1);else{if(gt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(u=Hs(e),u!==null){for(t.flags|=128,Ai(l,!1),o=u.updateQueue,o!==null&&(t.updateQueue=o,t.flags|=4),t.subtreeFlags=0,o=n,n=t.child;n!==null;)l=n,e=o,l.flags&=14680066,u=l.alternate,u===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=u.childLanes,l.lanes=u.lanes,l.child=u.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=u.memoizedProps,l.memoizedState=u.memoizedState,l.updateQueue=u.updateQueue,l.type=u.type,e=u.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return Ke(Re,Re.current&1|2),t.child}e=e.sibling}l.tail!==null&&at()>Rr&&(t.flags|=128,o=!0,Ai(l,!1),t.lanes=4194304)}else{if(!o)if(e=Hs(u),e!==null){if(t.flags|=128,o=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Ai(l,!0),l.tail===null&&l.tailMode==="hidden"&&!u.alternate&&!qe)return Dt(t),null}else 2*at()-l.renderingStartTime>Rr&&n!==1073741824&&(t.flags|=128,o=!0,Ai(l,!1),t.lanes=4194304);l.isBackwards?(u.sibling=t.child,t.child=u):(n=l.last,n!==null?n.sibling=u:t.child=u,l.last=u)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=at(),t.sibling=null,n=Re.current,Ke(Re,o?n&1|2:n&1),t):(Dt(t),null);case 22:case 23:return lc(),o=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==o&&(t.flags|=8192),o&&(t.mode&1)!==0?(nn&1073741824)!==0&&(Dt(t),t.subtreeFlags&6&&(t.flags|=8192)):Dt(t),null;case 24:return null;case 25:return null}throw Error(J(156,t.tag))}function Fv(e,t){switch(jd(t),t.tag){case 1:return Jt(t.type)&&Os(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Zr(),Qe(Qt),Qe(Ot),Qd(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Xd(t),null;case 13:if(Qe(Re),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(J(340));Qr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Qe(Re),null;case 4:return Zr(),null;case 10:return Kd(t.type._context),null;case 22:case 23:return lc(),null;case 24:return null;default:return null}}var ps=!1,It=!1,Bv=typeof WeakSet=="function"?WeakSet:Set,ce=null;function Br(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(o){it(e,t,o)}else n.current=null}function md(e,t,n){try{n()}catch(o){it(e,t,o)}}var qp=!1;function jv(e,t){if(qu=Ls,e=Gh(),Fd(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var o=n.getSelection&&n.getSelection();if(o&&o.rangeCount!==0){n=o.anchorNode;var i=o.anchorOffset,l=o.focusNode;o=o.focusOffset;try{n.nodeType,l.nodeType}catch{n=null;break e}var u=0,d=-1,f=-1,p=0,y=0,w=e,g=null;t:for(;;){for(var x;w!==n||i!==0&&w.nodeType!==3||(d=u+i),w!==l||o!==0&&w.nodeType!==3||(f=u+o),w.nodeType===3&&(u+=w.nodeValue.length),(x=w.firstChild)!==null;)g=w,w=x;for(;;){if(w===e)break t;if(g===n&&++p===i&&(d=u),g===l&&++y===o&&(f=u),(x=w.nextSibling)!==null)break;w=g,g=w.parentNode}w=x}n=d===-1||f===-1?null:{start:d,end:f}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ru={focusedElem:e,selectionRange:n},Ls=!1,ce=t;ce!==null;)if(t=ce,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,ce=e;else for(;ce!==null;){t=ce;try{var E=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(E!==null){var L=E.memoizedProps,P=E.memoizedState,C=t.stateNode,m=C.getSnapshotBeforeUpdate(t.elementType===t.type?L:Ln(t.type,L),P);C.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var b=t.stateNode.containerInfo;b.nodeType===1?b.textContent="":b.nodeType===9&&b.documentElement&&b.removeChild(b.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(J(163))}}catch(v){it(t,t.return,v)}if(e=t.sibling,e!==null){e.return=t.return,ce=e;break}ce=t.return}return E=qp,qp=!1,E}function Xi(e,t,n){var o=t.updateQueue;if(o=o!==null?o.lastEffect:null,o!==null){var i=o=o.next;do{if((i.tag&e)===e){var l=i.destroy;i.destroy=void 0,l!==void 0&&md(t,n,l)}i=i.next}while(i!==o)}}function oa(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var o=n.create;n.destroy=o()}n=n.next}while(n!==t)}}function gd(e){var t=e.ref;if(t!==null){var n=e.stateNode;e.tag,e=n,typeof t=="function"?t(e):t.current=e}}function Wm(e){var t=e.alternate;t!==null&&(e.alternate=null,Wm(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Gn],delete t[sl],delete t[nd],delete t[bv],delete t[Ev])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Km(e){return e.tag===5||e.tag===3||e.tag===4}function Rp(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Km(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function xd(e,t,n){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Is));else if(o!==4&&(e=e.child,e!==null))for(xd(e,t,n),e=e.sibling;e!==null;)xd(e,t,n),e=e.sibling}function yd(e,t,n){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(o!==4&&(e=e.child,e!==null))for(yd(e,t,n),e=e.sibling;e!==null;)yd(e,t,n),e=e.sibling}var Nt=null,_n=!1;function Eo(e,t,n){for(n=n.child;n!==null;)Ym(e,t,n),n=n.sibling}function Ym(e,t,n){if(Xn&&typeof Xn.onCommitFiberUnmount=="function")try{Xn.onCommitFiberUnmount(Qs,n)}catch{}switch(n.tag){case 5:It||Br(n,t);case 6:var o=Nt,i=_n;Nt=null,Eo(e,t,n),Nt=o,_n=i,Nt!==null&&(_n?(e=Nt,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Nt.removeChild(n.stateNode));break;case 18:Nt!==null&&(_n?(e=Nt,n=n.stateNode,e.nodeType===8?wu(e.parentNode,n):e.nodeType===1&&wu(e,n),nl(e)):wu(Nt,n.stateNode));break;case 4:o=Nt,i=_n,Nt=n.stateNode.containerInfo,_n=!0,Eo(e,t,n),Nt=o,_n=i;break;case 0:case 11:case 14:case 15:if(!It&&(o=n.updateQueue,o!==null&&(o=o.lastEffect,o!==null))){i=o=o.next;do{var l=i,u=l.destroy;l=l.tag,u!==void 0&&((l&2)!==0||(l&4)!==0)&&md(n,t,u),i=i.next}while(i!==o)}Eo(e,t,n);break;case 1:if(!It&&(Br(n,t),o=n.stateNode,typeof o.componentWillUnmount=="function"))try{o.props=n.memoizedProps,o.state=n.memoizedState,o.componentWillUnmount()}catch(d){it(n,t,d)}Eo(e,t,n);break;case 21:Eo(e,t,n);break;case 22:n.mode&1?(It=(o=It)||n.memoizedState!==null,Eo(e,t,n),It=o):Eo(e,t,n);break;default:Eo(e,t,n)}}function eh(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Bv),t.forEach(function(o){var i=Qv.bind(null,e,o);n.has(o)||(n.add(o),o.then(i,i))})}}function Tn(e,t){var n=t.deletions;if(n!==null)for(var o=0;o<n.length;o++){var i=n[o];try{var l=e,u=t,d=u;e:for(;d!==null;){switch(d.tag){case 5:Nt=d.stateNode,_n=!1;break e;case 3:Nt=d.stateNode.containerInfo,_n=!0;break e;case 4:Nt=d.stateNode.containerInfo,_n=!0;break e}d=d.return}if(Nt===null)throw Error(J(160));Ym(l,u,i),Nt=null,_n=!1;var f=i.alternate;f!==null&&(f.return=null),i.return=null}catch(p){it(i,t,p)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Vm(t,e),t=t.sibling}function Vm(e,t){var n=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Tn(t,e),Yn(e),o&4){try{Xi(3,e,e.return),oa(3,e)}catch(L){it(e,e.return,L)}try{Xi(5,e,e.return)}catch(L){it(e,e.return,L)}}break;case 1:Tn(t,e),Yn(e),o&512&&n!==null&&Br(n,n.return);break;case 5:if(Tn(t,e),Yn(e),o&512&&n!==null&&Br(n,n.return),e.flags&32){var i=e.stateNode;try{qi(i,"")}catch(L){it(e,e.return,L)}}if(o&4&&(i=e.stateNode,i!=null)){var l=e.memoizedProps,u=n!==null?n.memoizedProps:l,d=e.type,f=e.updateQueue;if(e.updateQueue=null,f!==null)try{d==="input"&&l.type==="radio"&&l.name!=null&&hh(i,l),Uu(d,u);var p=Uu(d,l);for(u=0;u<f.length;u+=2){var y=f[u],w=f[u+1];y==="style"?vh(i,w):y==="dangerouslySetInnerHTML"?xh(i,w):y==="children"?qi(i,w):Md(i,y,w,p)}switch(d){case"input":zu(i,l);break;case"textarea":mh(i,l);break;case"select":var g=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!l.multiple;var x=l.value;x!=null?Hr(i,!!l.multiple,x,!1):g!==!!l.multiple&&(l.defaultValue!=null?Hr(i,!!l.multiple,l.defaultValue,!0):Hr(i,!!l.multiple,l.multiple?[]:"",!1))}i[sl]=l}catch(L){it(e,e.return,L)}}break;case 6:if(Tn(t,e),Yn(e),o&4){if(e.stateNode===null)throw Error(J(162));i=e.stateNode,l=e.memoizedProps;try{i.nodeValue=l}catch(L){it(e,e.return,L)}}break;case 3:if(Tn(t,e),Yn(e),o&4&&n!==null&&n.memoizedState.isDehydrated)try{nl(t.containerInfo)}catch(L){it(e,e.return,L)}break;case 4:Tn(t,e),Yn(e);break;case 13:Tn(t,e),Yn(e),i=e.child,i.flags&8192&&(l=i.memoizedState!==null,i.stateNode.isHidden=l,!l||i.alternate!==null&&i.alternate.memoizedState!==null||(rc=at())),o&4&&eh(e);break;case 22:if(y=n!==null&&n.memoizedState!==null,e.mode&1?(It=(p=It)||y,Tn(t,e),It=p):Tn(t,e),Yn(e),o&8192){if(p=e.memoizedState!==null,(e.stateNode.isHidden=p)&&!y&&(e.mode&1)!==0)for(ce=e,y=e.child;y!==null;){for(w=ce=y;ce!==null;){switch(g=ce,x=g.child,g.tag){case 0:case 11:case 14:case 15:Xi(4,g,g.return);break;case 1:Br(g,g.return);var E=g.stateNode;if(typeof E.componentWillUnmount=="function"){o=g,n=g.return;try{t=o,E.props=t.memoizedProps,E.state=t.memoizedState,E.componentWillUnmount()}catch(L){it(o,n,L)}}break;case 5:Br(g,g.return);break;case 22:if(g.memoizedState!==null){nh(w);continue}}x!==null?(x.return=g,ce=x):nh(w)}y=y.sibling}e:for(y=null,w=e;;){if(w.tag===5){if(y===null){y=w;try{i=w.stateNode,p?(l=i.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(d=w.stateNode,f=w.memoizedProps.style,u=f!=null&&f.hasOwnProperty("display")?f.display:null,d.style.display=yh("display",u))}catch(L){it(e,e.return,L)}}}else if(w.tag===6){if(y===null)try{w.stateNode.nodeValue=p?"":w.memoizedProps}catch(L){it(e,e.return,L)}}else if((w.tag!==22&&w.tag!==23||w.memoizedState===null||w===e)&&w.child!==null){w.child.return=w,w=w.child;continue}if(w===e)break e;for(;w.sibling===null;){if(w.return===null||w.return===e)break e;y===w&&(y=null),w=w.return}y===w&&(y=null),w.sibling.return=w.return,w=w.sibling}}break;case 19:Tn(t,e),Yn(e),o&4&&eh(e);break;case 21:break;default:Tn(t,e),Yn(e)}}function Yn(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Km(n)){var o=n;break e}n=n.return}throw Error(J(160))}switch(o.tag){case 5:var i=o.stateNode;o.flags&32&&(qi(i,""),o.flags&=-33);var l=Rp(e);yd(e,l,i);break;case 3:case 4:var u=o.stateNode.containerInfo,d=Rp(e);xd(e,d,u);break;default:throw Error(J(161))}}catch(f){it(e,e.return,f)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Hv(e,t,n){ce=e,Gm(e,t,n)}function Gm(e,t,n){for(var o=(e.mode&1)!==0;ce!==null;){var i=ce,l=i.child;if(i.tag===22&&o){var u=i.memoizedState!==null||ps;if(!u){var d=i.alternate,f=d!==null&&d.memoizedState!==null||It;d=ps;var p=It;if(ps=u,(It=f)&&!p)for(ce=i;ce!==null;)u=ce,f=u.child,u.tag===22&&u.memoizedState!==null?oh(i):f!==null?(f.return=u,ce=f):oh(i);for(;l!==null;)ce=l,Gm(l,t,n),l=l.sibling;ce=i,ps=d,It=p}th(e,t,n)}else(i.subtreeFlags&8772)!==0&&l!==null?(l.return=i,ce=l):th(e,t,n)}}function th(e){for(;ce!==null;){var t=ce;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:It||oa(5,t);break;case 1:var o=t.stateNode;if(t.flags&4&&!It)if(n===null)o.componentDidMount();else{var i=t.elementType===t.type?n.memoizedProps:Ln(t.type,n.memoizedProps);o.componentDidUpdate(i,n.memoizedState,o.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&Bp(t,l,o);break;case 3:var u=t.updateQueue;if(u!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Bp(t,u,n)}break;case 5:var d=t.stateNode;if(n===null&&t.flags&4){n=d;var f=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":f.autoFocus&&n.focus();break;case"img":f.src&&(n.src=f.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var p=t.alternate;if(p!==null){var y=p.memoizedState;if(y!==null){var w=y.dehydrated;w!==null&&nl(w)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(J(163))}It||t.flags&512&&gd(t)}catch(g){it(t,t.return,g)}}if(t===e){ce=null;break}if(n=t.sibling,n!==null){n.return=t.return,ce=n;break}ce=t.return}}function nh(e){for(;ce!==null;){var t=ce;if(t===e){ce=null;break}var n=t.sibling;if(n!==null){n.return=t.return,ce=n;break}ce=t.return}}function oh(e){for(;ce!==null;){var t=ce;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{oa(4,t)}catch(f){it(t,n,f)}break;case 1:var o=t.stateNode;if(typeof o.componentDidMount=="function"){var i=t.return;try{o.componentDidMount()}catch(f){it(t,i,f)}}var l=t.return;try{gd(t)}catch(f){it(t,l,f)}break;case 5:var u=t.return;try{gd(t)}catch(f){it(t,u,f)}}}catch(f){it(t,t.return,f)}if(t===e){ce=null;break}var d=t.sibling;if(d!==null){d.return=t.return,ce=d;break}ce=t.return}}var Uv=Math.ceil,Ks=mo.ReactCurrentDispatcher,nc=mo.ReactCurrentOwner,xn=mo.ReactCurrentBatchConfig,Ae=0,Et=null,pt=null,St=0,nn=0,jr=Ho(0),gt=0,pl=null,dr=0,ra=0,oc=0,Qi=null,Gt=null,rc=0,Rr=1/0,io=null,Ys=!1,vd=null,Ao=null,hs=!1,To=null,Vs=0,Ji=0,kd=null,bs=-1,Es=0;function Ht(){return(Ae&6)!==0?at():bs!==-1?bs:bs=at()}function Po(e){return(e.mode&1)===0?1:(Ae&2)!==0&&St!==0?St&-St:Mv.transition!==null?(Es===0&&(Es=_h()),Es):(e=je,e!==0||(e=window.event,e=e===void 0?16:Fh(e.type)),e)}function On(e,t,n,o){if(50<Ji)throw Ji=0,kd=null,Error(J(185));hl(e,n,o),((Ae&2)===0||e!==Et)&&(e===Et&&((Ae&2)===0&&(ra|=n),gt===4&&So(e,St)),Zt(e,o),n===1&&Ae===0&&(t.mode&1)===0&&(Rr=at()+500,ea&&Uo()))}function Zt(e,t){var n=e.callbackNode;Sy(e,t);var o=Ts(e,e===Et?St:0);if(o===0)n!==null&&cp(n),e.callbackNode=null,e.callbackPriority=0;else if(t=o&-o,e.callbackPriority!==t){if(n!=null&&cp(n),t===1)e.tag===0?Cv(rh.bind(null,e)):om(rh.bind(null,e)),kv(function(){(Ae&6)===0&&Uo()}),n=null;else{switch(Dh(o)){case 1:n=Ld;break;case 4:n=Th;break;case 16:n=$s;break;case 536870912:n=Lh;break;default:n=$s}n=tg(n,Xm.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Xm(e,t){if(bs=-1,Es=0,(Ae&6)!==0)throw Error(J(327));var n=e.callbackNode;if(Vr()&&e.callbackNode!==n)return null;var o=Ts(e,e===Et?St:0);if(o===0)return null;if((o&30)!==0||(o&e.expiredLanes)!==0||t)t=Gs(e,o);else{t=o;var i=Ae;Ae|=2;var l=Jm();(Et!==e||St!==t)&&(io=null,Rr=at()+500,ir(e,t));do try{Yv();break}catch(d){Qm(e,d)}while(!0);Wd(),Ks.current=l,Ae=i,pt!==null?t=0:(Et=null,St=0,t=gt)}if(t!==0){if(t===2&&(i=Gu(e),i!==0&&(o=i,t=wd(e,i))),t===1)throw n=pl,ir(e,0),So(e,o),Zt(e,at()),n;if(t===6)So(e,o);else{if(i=e.current.alternate,(o&30)===0&&!Wv(i)&&(t=Gs(e,o),t===2&&(l=Gu(e),l!==0&&(o=l,t=wd(e,l))),t===1))throw n=pl,ir(e,0),So(e,o),Zt(e,at()),n;switch(e.finishedWork=i,e.finishedLanes=o,t){case 0:case 1:throw Error(J(345));case 2:tr(e,Gt,io);break;case 3:if(So(e,o),(o&130023424)===o&&(t=rc+500-at(),10<t)){if(Ts(e,0)!==0)break;if(i=e.suspendedLanes,(i&o)!==o){Ht(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=td(tr.bind(null,e,Gt,io),t);break}tr(e,Gt,io);break;case 4:if(So(e,o),(o&4194240)===o)break;for(t=e.eventTimes,i=-1;0<o;){var u=31-In(o);l=1<<u,u=t[u],u>i&&(i=u),o&=~l}if(o=i,o=at()-o,o=(120>o?120:480>o?480:1080>o?1080:1920>o?1920:3e3>o?3e3:4320>o?4320:1960*Uv(o/1960))-o,10<o){e.timeoutHandle=td(tr.bind(null,e,Gt,io),o);break}tr(e,Gt,io);break;case 5:tr(e,Gt,io);break;default:throw Error(J(329))}}}return Zt(e,at()),e.callbackNode===n?Xm.bind(null,e):null}function wd(e,t){var n=Qi;return e.current.memoizedState.isDehydrated&&(ir(e,t).flags|=256),e=Gs(e,t),e!==2&&(t=Gt,Gt=n,t!==null&&bd(t)),e}function bd(e){Gt===null?Gt=e:Gt.push.apply(Gt,e)}function Wv(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var o=0;o<n.length;o++){var i=n[o],l=i.getSnapshot;i=i.value;try{if(!An(l(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function So(e,t){for(t&=~oc,t&=~ra,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-In(t),o=1<<n;e[n]=-1,t&=~o}}function rh(e){if((Ae&6)!==0)throw Error(J(327));Vr();var t=Ts(e,0);if((t&1)===0)return Zt(e,at()),null;var n=Gs(e,t);if(e.tag!==0&&n===2){var o=Gu(e);o!==0&&(t=o,n=wd(e,o))}if(n===1)throw n=pl,ir(e,0),So(e,t),Zt(e,at()),n;if(n===6)throw Error(J(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,tr(e,Gt,io),Zt(e,at()),null}function ic(e,t){var n=Ae;Ae|=1;try{return e(t)}finally{Ae=n,Ae===0&&(Rr=at()+500,ea&&Uo())}}function cr(e){To!==null&&To.tag===0&&(Ae&6)===0&&Vr();var t=Ae;Ae|=1;var n=xn.transition,o=je;try{if(xn.transition=null,je=1,e)return e()}finally{je=o,xn.transition=n,Ae=t,(Ae&6)===0&&Uo()}}function lc(){nn=jr.current,Qe(jr)}function ir(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,vv(n)),pt!==null)for(n=pt.return;n!==null;){var o=n;switch(jd(o),o.tag){case 1:o=o.type.childContextTypes,o!=null&&Os();break;case 3:Zr(),Qe(Qt),Qe(Ot),Qd();break;case 5:Xd(o);break;case 4:Zr();break;case 13:Qe(Re);break;case 19:Qe(Re);break;case 10:Kd(o.type._context);break;case 22:case 23:lc()}n=n.return}if(Et=e,pt=e=zo(e.current,null),St=nn=t,gt=0,pl=null,oc=ra=dr=0,Gt=Qi=null,or!==null){for(t=0;t<or.length;t++)if(n=or[t],o=n.interleaved,o!==null){n.interleaved=null;var i=o.next,l=n.pending;if(l!==null){var u=l.next;l.next=i,o.next=u}n.pending=o}or=null}return e}function Qm(e,t){do{var n=pt;try{if(Wd(),vs.current=Ws,Us){for(var o=et.memoizedState;o!==null;){var i=o.queue;i!==null&&(i.pending=null),o=o.next}Us=!1}if(ur=0,bt=mt=et=null,Gi=!1,dl=0,nc.current=null,n===null||n.return===null){gt=1,pl=t,pt=null;break}e:{var l=e,u=n.return,d=n,f=t;if(t=St,d.flags|=32768,f!==null&&typeof f=="object"&&typeof f.then=="function"){var p=f,y=d,w=y.tag;if((y.mode&1)===0&&(w===0||w===11||w===15)){var g=y.alternate;g?(y.updateQueue=g.updateQueue,y.memoizedState=g.memoizedState,y.lanes=g.lanes):(y.updateQueue=null,y.memoizedState=null)}var x=Yp(u);if(x!==null){x.flags&=-257,Vp(x,u,d,l,t),x.mode&1&&Kp(l,p,t),t=x,f=p;var E=t.updateQueue;if(E===null){var L=new Set;L.add(f),t.updateQueue=L}else E.add(f);break e}else{if((t&1)===0){Kp(l,p,t),sc();break e}f=Error(J(426))}}else if(qe&&d.mode&1){var P=Yp(u);if(P!==null){(P.flags&65536)===0&&(P.flags|=256),Vp(P,u,d,l,t),Hd(qr(f,d));break e}}l=f=qr(f,d),gt!==4&&(gt=2),Qi===null?Qi=[l]:Qi.push(l),l=u;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var C=Dm(l,f,t);Fp(l,C);break e;case 1:d=f;var m=l.type,b=l.stateNode;if((l.flags&128)===0&&(typeof m.getDerivedStateFromError=="function"||b!==null&&typeof b.componentDidCatch=="function"&&(Ao===null||!Ao.has(b)))){l.flags|=65536,t&=-t,l.lanes|=t;var v=Im(l,d,t);Fp(l,v);break e}}l=l.return}while(l!==null)}qm(n)}catch(O){t=O,pt===n&&n!==null&&(pt=n=n.return);continue}break}while(!0)}function Jm(){var e=Ks.current;return Ks.current=Ws,e===null?Ws:e}function sc(){(gt===0||gt===3||gt===2)&&(gt=4),Et===null||(dr&268435455)===0&&(ra&268435455)===0||So(Et,St)}function Gs(e,t){var n=Ae;Ae|=2;var o=Jm();(Et!==e||St!==t)&&(io=null,ir(e,t));do try{Kv();break}catch(i){Qm(e,i)}while(!0);if(Wd(),Ae=n,Ks.current=o,pt!==null)throw Error(J(261));return Et=null,St=0,gt}function Kv(){for(;pt!==null;)Zm(pt)}function Yv(){for(;pt!==null&&!yy();)Zm(pt)}function Zm(e){var t=eg(e.alternate,e,nn);e.memoizedProps=e.pendingProps,t===null?qm(e):pt=t,nc.current=null}function qm(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=zv(n,t,nn),n!==null){pt=n;return}}else{if(n=Fv(n,t),n!==null){n.flags&=32767,pt=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{gt=6,pt=null;return}}if(t=t.sibling,t!==null){pt=t;return}pt=t=e}while(t!==null);gt===0&&(gt=5)}function tr(e,t,n){var o=je,i=xn.transition;try{xn.transition=null,je=1,Vv(e,t,n,o)}finally{xn.transition=i,je=o}return null}function Vv(e,t,n,o){do Vr();while(To!==null);if((Ae&6)!==0)throw Error(J(327));n=e.finishedWork;var i=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(J(177));e.callbackNode=null,e.callbackPriority=0;var l=n.lanes|n.childLanes;if($y(e,l),e===Et&&(pt=Et=null,St=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||hs||(hs=!0,tg($s,function(){return Vr(),null})),l=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||l){l=xn.transition,xn.transition=null;var u=je;je=1;var d=Ae;Ae|=4,nc.current=null,jv(e,n),Vm(n,e),hv(Ru),Ls=!!qu,Ru=qu=null,e.current=n,Hv(n,e,i),vy(),Ae=d,je=u,xn.transition=l}else e.current=n;if(hs&&(hs=!1,To=e,Vs=i),l=e.pendingLanes,l===0&&(Ao=null),by(n.stateNode,o),Zt(e,at()),t!==null)for(o=e.onRecoverableError,n=0;n<t.length;n++)i=t[n],o(i.value,{componentStack:i.stack,digest:i.digest});if(Ys)throw Ys=!1,e=vd,vd=null,e;return(Vs&1)!==0&&e.tag!==0&&Vr(),l=e.pendingLanes,(l&1)!==0?e===kd?Ji++:(Ji=0,kd=e):Ji=0,Uo(),null}function Vr(){if(To!==null){var e=Dh(Vs),t=xn.transition,n=je;try{if(xn.transition=null,je=16>e?16:e,To===null)var o=!1;else{if(e=To,To=null,Vs=0,(Ae&6)!==0)throw Error(J(331));var i=Ae;for(Ae|=4,ce=e.current;ce!==null;){var l=ce,u=l.child;if((ce.flags&16)!==0){var d=l.deletions;if(d!==null){for(var f=0;f<d.length;f++){var p=d[f];for(ce=p;ce!==null;){var y=ce;switch(y.tag){case 0:case 11:case 15:Xi(8,y,l)}var w=y.child;if(w!==null)w.return=y,ce=w;else for(;ce!==null;){y=ce;var g=y.sibling,x=y.return;if(Wm(y),y===p){ce=null;break}if(g!==null){g.return=x,ce=g;break}ce=x}}}var E=l.alternate;if(E!==null){var L=E.child;if(L!==null){E.child=null;do{var P=L.sibling;L.sibling=null,L=P}while(L!==null)}}ce=l}}if((l.subtreeFlags&2064)!==0&&u!==null)u.return=l,ce=u;else e:for(;ce!==null;){if(l=ce,(l.flags&2048)!==0)switch(l.tag){case 0:case 11:case 15:Xi(9,l,l.return)}var C=l.sibling;if(C!==null){C.return=l.return,ce=C;break e}ce=l.return}}var m=e.current;for(ce=m;ce!==null;){u=ce;var b=u.child;if((u.subtreeFlags&2064)!==0&&b!==null)b.return=u,ce=b;else e:for(u=m;ce!==null;){if(d=ce,(d.flags&2048)!==0)try{switch(d.tag){case 0:case 11:case 15:oa(9,d)}}catch(O){it(d,d.return,O)}if(d===u){ce=null;break e}var v=d.sibling;if(v!==null){v.return=d.return,ce=v;break e}ce=d.return}}if(Ae=i,Uo(),Xn&&typeof Xn.onPostCommitFiberRoot=="function")try{Xn.onPostCommitFiberRoot(Qs,e)}catch{}o=!0}return o}finally{je=n,xn.transition=t}}return!1}function ih(e,t,n){t=qr(n,t),t=Dm(e,t,1),e=Oo(e,t,1),t=Ht(),e!==null&&(hl(e,1,t),Zt(e,t))}function it(e,t,n){if(e.tag===3)ih(e,e,n);else for(;t!==null;){if(t.tag===3){ih(t,e,n);break}else if(t.tag===1){var o=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Ao===null||!Ao.has(o))){e=qr(n,e),e=Im(t,e,1),t=Oo(t,e,1),e=Ht(),t!==null&&(hl(t,1,e),Zt(t,e));break}}t=t.return}}function Gv(e,t,n){var o=e.pingCache;o!==null&&o.delete(t),t=Ht(),e.pingedLanes|=e.suspendedLanes&n,Et===e&&(St&n)===n&&(gt===4||gt===3&&(St&130023424)===St&&500>at()-rc?ir(e,0):oc|=n),Zt(e,t)}function Rm(e,t){t===0&&((e.mode&1)===0?t=1:(t=es,es<<=1,(es&130023424)===0&&(es=4194304)));var n=Ht();e=po(e,t),e!==null&&(hl(e,t,n),Zt(e,n))}function Xv(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Rm(e,n)}function Qv(e,t){var n=0;switch(e.tag){case 13:var o=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:o=e.stateNode;break;default:throw Error(J(314))}o!==null&&o.delete(t),Rm(e,n)}var eg;eg=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Qt.current)Xt=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Xt=!1,Pv(e,t,n);Xt=(e.flags&131072)!==0}else Xt=!1,qe&&(t.flags&1048576)!==0&&rm(t,zs,t.index);switch(t.lanes=0,t.tag){case 2:var o=t.type;ws(e,t),e=t.pendingProps;var i=Xr(t,Ot.current);Yr(t,n),i=Zd(null,t,o,e,i,n);var l=qd();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Jt(o)?(l=!0,As(t)):l=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Vd(t),i.updater=na,t.stateNode=i,i._reactInternals=t,ad(t,o,e,n),t=cd(null,t,o,!0,l,n)):(t.tag=0,qe&&l&&Bd(t),jt(null,t,i,n),t=t.child),t;case 16:o=t.elementType;e:{switch(ws(e,t),e=t.pendingProps,i=o._init,o=i(o._payload),t.type=o,i=t.tag=Zv(o),e=Ln(o,e),i){case 0:t=dd(null,t,o,e,n);break e;case 1:t=Qp(null,t,o,e,n);break e;case 11:t=Gp(null,t,o,e,n);break e;case 14:t=Xp(null,t,o,Ln(o.type,e),n);break e}throw Error(J(306,o,""))}return t;case 0:return o=t.type,i=t.pendingProps,i=t.elementType===o?i:Ln(o,i),dd(e,t,o,i,n);case 1:return o=t.type,i=t.pendingProps,i=t.elementType===o?i:Ln(o,i),Qp(e,t,o,i,n);case 3:e:{if(zm(t),e===null)throw Error(J(387));o=t.pendingProps,l=t.memoizedState,i=l.element,dm(e,t),js(t,o,null,n);var u=t.memoizedState;if(o=u.element,l.isDehydrated)if(l={element:o,isDehydrated:!1,cache:u.cache,pendingSuspenseBoundaries:u.pendingSuspenseBoundaries,transitions:u.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){i=qr(Error(J(423)),t),t=Jp(e,t,o,n,i);break e}else if(o!==i){i=qr(Error(J(424)),t),t=Jp(e,t,o,n,i);break e}else for(on=Io(t.stateNode.containerInfo.firstChild),rn=t,qe=!0,Dn=null,n=am(t,null,o,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Qr(),o===i){t=ho(e,t,n);break e}jt(e,t,o,n)}t=t.child}return t;case 5:return cm(t),e===null&&id(t),o=t.type,i=t.pendingProps,l=e!==null?e.memoizedProps:null,u=i.children,ed(o,i)?u=null:l!==null&&ed(o,l)&&(t.flags|=32),Pm(e,t),jt(e,t,u,n),t.child;case 6:return e===null&&id(t),null;case 13:return Fm(e,t,n);case 4:return Gd(t,t.stateNode.containerInfo),o=t.pendingProps,e===null?t.child=Jr(t,null,o,n):jt(e,t,o,n),t.child;case 11:return o=t.type,i=t.pendingProps,i=t.elementType===o?i:Ln(o,i),Gp(e,t,o,i,n);case 7:return jt(e,t,t.pendingProps,n),t.child;case 8:return jt(e,t,t.pendingProps.children,n),t.child;case 12:return jt(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(o=t.type._context,i=t.pendingProps,l=t.memoizedProps,u=i.value,Ke(Fs,o._currentValue),o._currentValue=u,l!==null)if(An(l.value,u)){if(l.children===i.children&&!Qt.current){t=ho(e,t,n);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var d=l.dependencies;if(d!==null){u=l.child;for(var f=d.firstContext;f!==null;){if(f.context===o){if(l.tag===1){f=uo(-1,n&-n),f.tag=2;var p=l.updateQueue;if(p!==null){p=p.shared;var y=p.pending;y===null?f.next=f:(f.next=y.next,y.next=f),p.pending=f}}l.lanes|=n,f=l.alternate,f!==null&&(f.lanes|=n),ld(l.return,n,t),d.lanes|=n;break}f=f.next}}else if(l.tag===10)u=l.type===t.type?null:l.child;else if(l.tag===18){if(u=l.return,u===null)throw Error(J(341));u.lanes|=n,d=u.alternate,d!==null&&(d.lanes|=n),ld(u,n,t),u=l.sibling}else u=l.child;if(u!==null)u.return=l;else for(u=l;u!==null;){if(u===t){u=null;break}if(l=u.sibling,l!==null){l.return=u.return,u=l;break}u=u.return}l=u}jt(e,t,i.children,n),t=t.child}return t;case 9:return i=t.type,o=t.pendingProps.children,Yr(t,n),i=yn(i),o=o(i),t.flags|=1,jt(e,t,o,n),t.child;case 14:return o=t.type,i=Ln(o,t.pendingProps),i=Ln(o.type,i),Xp(e,t,o,i,n);case 15:return Om(e,t,t.type,t.pendingProps,n);case 17:return o=t.type,i=t.pendingProps,i=t.elementType===o?i:Ln(o,i),ws(e,t),t.tag=1,Jt(o)?(e=!0,As(t)):e=!1,Yr(t,n),_m(t,o,i),ad(t,o,i,n),cd(null,t,o,!0,e,n);case 19:return Bm(e,t,n);case 22:return Am(e,t,n)}throw Error(J(156,t.tag))};function tg(e,t){return $h(e,t)}function Jv(e,t,n,o){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function gn(e,t,n,o){return new Jv(e,t,n,o)}function ac(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Zv(e){if(typeof e=="function")return ac(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Sd)return 11;if(e===$d)return 14}return 2}function zo(e,t){var n=e.alternate;return n===null?(n=gn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Cs(e,t,n,o,i,l){var u=2;if(o=e,typeof e=="function")ac(e)&&(u=1);else if(typeof e=="string")u=5;else e:switch(e){case Lr:return lr(n.children,i,l,t);case Nd:u=8,i|=8;break;case Du:return e=gn(12,n,t,i|2),e.elementType=Du,e.lanes=l,e;case Iu:return e=gn(13,n,t,i),e.elementType=Iu,e.lanes=l,e;case Ou:return e=gn(19,n,t,i),e.elementType=Ou,e.lanes=l,e;case ch:return ia(n,i,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case uh:u=10;break e;case dh:u=9;break e;case Sd:u=11;break e;case $d:u=14;break e;case Co:u=16,o=null;break e}throw Error(J(130,e==null?e:typeof e,""))}return t=gn(u,n,t,i),t.elementType=e,t.type=o,t.lanes=l,t}function lr(e,t,n,o){return e=gn(7,e,o,t),e.lanes=n,e}function ia(e,t,n,o){return e=gn(22,e,o,t),e.elementType=ch,e.lanes=n,e.stateNode={isHidden:!1},e}function Tu(e,t,n){return e=gn(6,e,null,t),e.lanes=n,e}function Lu(e,t,n){return t=gn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function qv(e,t,n,o,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=pu(0),this.expirationTimes=pu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=pu(0),this.identifierPrefix=o,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function uc(e,t,n,o,i,l,u,d,f){return e=new qv(e,t,n,d,f),t===1?(t=1,l===!0&&(t|=8)):t=0,l=gn(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:o,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Vd(l),e}function Rv(e,t,n){var o=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Tr,key:o==null?null:""+o,children:e,containerInfo:t,implementation:n}}function ng(e){if(!e)return Bo;e=e._reactInternals;e:{if(pr(e)!==e||e.tag!==1)throw Error(J(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Jt(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(J(171))}if(e.tag===1){var n=e.type;if(Jt(n))return nm(e,n,t)}return t}function og(e,t,n,o,i,l,u,d,f){return e=uc(n,o,!0,e,i,l,u,d,f),e.context=ng(null),n=e.current,o=Ht(),i=Po(n),l=uo(o,i),l.callback=t??null,Oo(n,l,i),e.current.lanes=i,hl(e,i,o),Zt(e,o),e}function la(e,t,n,o){var i=t.current,l=Ht(),u=Po(i);return n=ng(n),t.context===null?t.context=n:t.pendingContext=n,t=uo(l,u),t.payload={element:e},o=o===void 0?null:o,o!==null&&(t.callback=o),e=Oo(i,t,u),e!==null&&(On(e,i,u,l),ys(e,i,u)),u}function Xs(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function lh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function dc(e,t){lh(e,t),(e=e.alternate)&&lh(e,t)}function e0(){return null}var rg=typeof reportError=="function"?reportError:function(e){console.error(e)};function cc(e){this._internalRoot=e}sa.prototype.render=cc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(J(409));la(e,t,null,null)};sa.prototype.unmount=cc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;cr(function(){la(null,e,null,null)}),t[fo]=null}};function sa(e){this._internalRoot=e}sa.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ah();e={blockedOn:null,target:e,priority:t};for(var n=0;n<No.length&&t!==0&&t<No[n].priority;n++);No.splice(n,0,e),n===0&&zh(e)}};function fc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function aa(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function sh(){}function t0(e,t,n,o,i){if(i){if(typeof o=="function"){var l=o;o=function(){var p=Xs(u);l.call(p)}}var u=og(t,o,e,0,null,!1,!1,"",sh);return e._reactRootContainer=u,e[fo]=u.current,il(e.nodeType===8?e.parentNode:e),cr(),u}for(;i=e.lastChild;)e.removeChild(i);if(typeof o=="function"){var d=o;o=function(){var p=Xs(f);d.call(p)}}var f=uc(e,0,!1,null,null,!1,!1,"",sh);return e._reactRootContainer=f,e[fo]=f.current,il(e.nodeType===8?e.parentNode:e),cr(function(){la(t,f,n,o)}),f}function ua(e,t,n,o,i){var l=n._reactRootContainer;if(l){var u=l;if(typeof i=="function"){var d=i;i=function(){var f=Xs(u);d.call(f)}}la(t,u,e,i)}else u=t0(n,t,e,i,o);return Xs(u)}Ih=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=ji(t.pendingLanes);n!==0&&(_d(t,n|1),Zt(t,at()),(Ae&6)===0&&(Rr=at()+500,Uo()))}break;case 13:cr(function(){var o=po(e,1);if(o!==null){var i=Ht();On(o,e,1,i)}}),dc(e,1)}};Dd=function(e){if(e.tag===13){var t=po(e,134217728);if(t!==null){var n=Ht();On(t,e,134217728,n)}dc(e,134217728)}};Oh=function(e){if(e.tag===13){var t=Po(e),n=po(e,t);if(n!==null){var o=Ht();On(n,e,t,o)}dc(e,t)}};Ah=function(){return je};Ph=function(e,t){var n=je;try{return je=e,t()}finally{je=n}};Ku=function(e,t,n){switch(t){case"input":if(zu(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var o=n[t];if(o!==e&&o.form===e.form){var i=Rs(o);if(!i)throw Error(J(90));ph(o),zu(o,i)}}}break;case"textarea":mh(e,n);break;case"select":t=n.value,t!=null&&Hr(e,!!n.multiple,t,!1)}};bh=ic;Eh=cr;var n0={usingClientEntryPoint:!1,Events:[gl,Or,Rs,kh,wh,ic]},Pi={findFiberByHostInstance:nr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},o0={bundleType:Pi.bundleType,version:Pi.version,rendererPackageName:Pi.rendererPackageName,rendererConfig:Pi.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:mo.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Nh(e),e===null?null:e.stateNode},findFiberByHostInstance:Pi.findFiberByHostInstance||e0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(zi=__REACT_DEVTOOLS_GLOBAL_HOOK__,!zi.isDisabled&&zi.supportsFiber))try{Qs=zi.inject(o0),Xn=zi}catch{}var zi;an.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=n0;an.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!fc(t))throw Error(J(200));return Rv(e,t,null,n)};an.createRoot=function(e,t){if(!fc(e))throw Error(J(299));var n=!1,o="",i=rg;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=uc(e,1,!1,null,null,n,!1,o,i),e[fo]=t.current,il(e.nodeType===8?e.parentNode:e),new cc(t)};an.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(J(188)):(e=Object.keys(e).join(","),Error(J(268,e)));return e=Nh(t),e=e===null?null:e.stateNode,e};an.flushSync=function(e){return cr(e)};an.hydrate=function(e,t,n){if(!aa(t))throw Error(J(200));return ua(null,e,t,!0,n)};an.hydrateRoot=function(e,t,n){if(!fc(e))throw Error(J(405));var o=n!=null&&n.hydratedSources||null,i=!1,l="",u=rg;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onRecoverableError!==void 0&&(u=n.onRecoverableError)),t=og(t,null,e,1,n??null,i,!1,l,u),e[fo]=t.current,il(e),o)for(e=0;e<o.length;e++)n=o[e],i=n._getVersion,i=i(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,i]:t.mutableSourceEagerHydrationData.push(n,i);return new sa(t)};an.render=function(e,t,n){if(!aa(t))throw Error(J(200));return ua(null,e,t,!1,n)};an.unmountComponentAtNode=function(e){if(!aa(e))throw Error(J(40));return e._reactRootContainer?(cr(function(){ua(null,null,e,!1,function(){e._reactRootContainer=null,e[fo]=null})}),!0):!1};an.unstable_batchedUpdates=ic;an.unstable_renderSubtreeIntoContainer=function(e,t,n,o){if(!aa(n))throw Error(J(200));if(e==null||e._reactInternals===void 0)throw Error(J(38));return ua(e,t,n,!1,o)};an.version="18.3.1-next-f1338f8080-20240426"});var ag=qo((h1,sg)=>{"use strict";function lg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(lg)}catch(e){console.error(e)}}lg(),sg.exports=ig()});var dg=qo(pc=>{"use strict";var ug=ag();pc.createRoot=ug.createRoot,pc.hydrateRoot=ug.hydrateRoot;var m1});var Yg=Xa(Kl()),Vg=Xa(dg());var s=Xa(Kl());var Ct="hierarchy",qt="flow",yl={[Ct]:"考える・整理する図",[qt]:"仕事の流れを設計する図"},hg={[Ct]:"思考整理",[qt]:"プロセス"},mc={[Ct]:"何があるか / 何に分けられるか / 原因は何か を整理する図。線は「親子・分類」を表す。",[qt]:"次に何をするか / どこで判断するか / 誰が担当するか を設計する図。線は「処理の遷移」を表す。"},cg={PARENT_CHILD:"parent_child",TRANSITION:"transition",RELATION:"relation",DEPENDENCY:"dependency"},gc={parent_child:"親子・分類",transition:"処理の遷移",relation:"関連",dependency:"依存"},r0={[Ct]:cg.PARENT_CHILD,[qt]:cg.TRANSITION},i0={radial:"mindmap",right:"mindmap",bidir:"mindmap",logic:"logic",org:"org",fishbone:"fishbone",mandala:"mandala",flowchart:"flow",swimlaneH:"swimlane",swimlaneV:"swimlane"},hc={radial:Ct,right:Ct,bidir:Ct,logic:Ct,org:Ct,fishbone:Ct,mandala:Ct,flowchart:qt,swimlaneH:qt,swimlaneV:qt},Kt=e=>hc[e]||Ct,ni=e=>i0[e]||"mindmap",da=(e,t)=>Kt(e)===Kt(t);var xc=e=>r0[Kt(e)],yc=e=>Object.keys(hc).filter(t=>hc[t]===e),Wt={VIEW:"view",STRUCTURE:"structure",DRAFT:"draft",LINK:"link"},vc={view:"◎",structure:"○",draft:"△",link:"×"},l0={view:"表示形式の変更",structure:"再構成",draft:"下書き生成",link:"リンクのみ"},s0={view:"データ構造をそのまま維持して見せ方だけ変えます。",structure:"元データは保持したまま、配置と意味付けを組み替えます。",draft:"この図の作法に合わせて推定が入ります。生成後に内容を確認してください。",link:"線の意味が違うため自動変換しません。新しいマップを作り、元ノードからリンクします。"},fg={mindmap:{mindmap:"view",logic:"view",fishbone:"structure",mandala:"structure",org:"structure",flow:"link",swimlane:"link"},logic:{mindmap:"view",logic:"view",fishbone:"structure",mandala:"draft",org:"structure",flow:"link",swimlane:"link"},fishbone:{mindmap:"structure",logic:"structure",fishbone:"view",mandala:"draft",org:"draft",flow:"link",swimlane:"link"},mandala:{mindmap:"structure",logic:"draft",fishbone:"draft",mandala:"view",org:"draft",flow:"link",swimlane:"link"},org:{mindmap:"structure",logic:"structure",fishbone:"draft",mandala:"draft",org:"view",flow:"link",swimlane:"link"},flow:{mindmap:"link",logic:"link",fishbone:"link",mandala:"link",org:"link",flow:"view",swimlane:"structure"},swimlane:{mindmap:"link",logic:"link",fishbone:"link",mandala:"link",org:"link",flow:"view",swimlane:"view"}};function kc(e,t){let n=ni(e),o=ni(t);return fg[n]&&fg[n][o]||(n===o?Wt.VIEW:Wt.LINK)}var pg={radial:"マインドマップ",right:"マインドマップ",bidir:"マインドマップ",logic:"ロジックツリー",org:"組織図",fishbone:"フィッシュボーン",mandala:"マンダラチャート",flowchart:"フロー図",swimlaneH:"スイムレーン",swimlaneV:"スイムレーン"};function ca(e,t,n=pg){let o=kc(e,t),i=n[t]||pg[t]||t,l=o===Wt.VIEW?"表示形式を変更":o===Wt.STRUCTURE?`${i}として再構成`:o===Wt.DRAFT?`${i}の下書きを生成`:`${i}に送る`;return{level:o,mark:vc[o],label:l,levelName:l0[o],desc:s0[o],needsConfirm:o!==Wt.VIEW,createsNewMap:o===Wt.LINK,crossFamily:!da(e,t)}}var a0=0,R=()=>`n${Date.now().toString(36)}${(a0++).toString(36)}${Math.random().toString(36).slice(2,6)}`,ut=e=>typeof structuredClone=="function"?structuredClone(e):JSON.parse(JSON.stringify(e)),fa=["#6366f1","#f59e0b","#10b981","#ef4444","#3b82f6","#8b5cf6","#ec4899","#14b8a6"],wc=["","#6366f1","#3b82f6","#10b981","#f59e0b","#ef4444","#8b5cf6","#ec4899","#64748b"],Jn={high:"高",medium:"中",low:"低"},bc={high:"#ef4444",medium:"#f59e0b",low:"#3b82f6"},un={memo:"メモ",start:"開始",end:"終了",process:"処理・作業",decision:"判断",approval:"承認",document:"書類・記録",data:"データ・入力",wait:"待機・保留",return:"差戻し",check:"チェック項目",deliverable:"成果物",issue:"課題",cause:"原因",hypothesis:"仮説",action:"施策",todo:"TODO",kpi:"KPI",risk:"リスク"},Pn={none:"未設定",draft:"下書き",active:"実行中",review:"レビュー待ち",done:"完了",hold:"保留"},xa=["","はい","いいえ","OK","NG","承認","差戻し","緊急","通常","成功","失敗","継続","終了"],dt={radial:"放射状",right:"右展開",bidir:"両方向",logic:"ロジックツリー",org:"組織図",fishbone:"フィッシュボーン",mandala:"マンダラチャート",flowchart:"フロー図",swimlaneH:"スイムレーン横",swimlaneV:"スイムレーン縦"},Ec=Object.keys(dt),xg=["radial","right","bidir","flowchart","swimlaneH","swimlaneV"],Cc="mindmap-app-v2",Mc="mindmap-mytemplates-v1",Nc="mindmap-theme";function yg(e,t){return e.charCodeAt(0)>255?t:t*.62}var Sc="'Hiragino Sans','Yu Gothic UI','Yu Gothic',Meiryo,sans-serif",go;function vg(){if(go!==void 0)return go;try{let e=typeof document<"u"&&document.createElement?document.createElement("canvas"):null,t=e&&e.getContext?e.getContext("2d"):null;go=t&&typeof t.measureText=="function"?t:null,go&&(go.font=`14px ${Sc}`,go.measureText("あア12ab").width>0||(go=null))}catch{go=null}return go}var pa=new Map;function ma(e,t){let n=String(e||""),o=vg();if(o){let l=`${t}:${n}`,u=pa.get(l);return u===void 0&&(o.font=`${t}px ${Sc}`,u=o.measureText(n).width*1.04+2,pa.size>6e3&&pa.clear(),pa.set(l,u)),Math.max(u,t*2)}let i=0;for(let l of n)i+=yg(l,t);return Math.max(i,t*2)}var ha=new Map;function u0(e,t){let n=vg();if(!n)return yg(e,t);let o=`${t}:${e}`,i=ha.get(o);return i===void 0&&(n.font=`${t}px ${Sc}`,i=n.measureText(e).width*1.04,ha.size>4e3&&ha.clear(),ha.set(o,i)),i}function ri(e,t,n=240){let o=String(e||"");if(ma(o,t)<=n)return[o];let i=[],l="",u=0,d=-1;for(let f of o){let p=u0(f,t);if(u+p>n&&l&&/[、。，．）」』】〕〉》！？・：；]/.test(f)){l+=f,u+=p;continue}if(u+p>n&&l){if(d>0&&/[ -~]/.test(f)?(i.push(l.slice(0,d)),l=l.slice(d+1)+f,u=ma(l,t)):l.length>1&&/[（「『【〔〈《(]$/.test(l)?(i.push(l.slice(0,-1).trimEnd()),l=l.slice(-1)+f,u=ma(l,t)):(i.push(l),l=f,u=p),d=-1,i.length>=5)break}else l+=f,u+=p,f===" "&&(d=l.length-1)}return i.length>=5&&l?i.push(l.length>12?l.slice(0,11)+"…":l):l&&i.push(l),i}function lt(e,t,n=[]){return{id:e,text:t,children:n,memo:"",url:"",dueDate:"",priority:"medium",checked:!1,fontSize:14,kind:"memo",status:"none",assignee:"",kpiTarget:"",kpiCurrent:"",reviewCycle:"",tags:"",linkedMapId:"",linkedMapTitle:"",lane:0,color:"",collapsed:!1,x:0,y:0}}function kg(e="新しいマップ",t="中心テーマ",n="radial"){return{id:R(),title:e,layout:n,lineStyle:"curve",family:Kt(n),flowEdges:[],flowLanes:n==="radial"?["担当A","担当B","担当C"]:["未割当"],nodes:{root:lt("root",t)}}}function $c(e){let t={};function n(o,i){let l=(o.children||[]).map(()=>R());t[i]=lt(i,o.text,l),o.props&&(t[i]={...t[i],...o.props}),(o.children||[]).forEach((u,d)=>n(u,l[d]))}return n(e,"root"),t}var r=(e,...t)=>({text:e,children:t}),h=(e,t,...n)=>({text:e,props:t,children:n});function Le(e,t){return(e[t]?.children||[]).filter(n=>e[n])}function ke(e,t){return e[t]?.collapsed?[]:Le(e,t)}function ya(e,t){let n=0;for(let o of Le(e,t))n+=1+ya(e,o);return n}function vl(e){let t={};function n(o,i,l){t[o]={depth:i,branch:l},Le(e,o).forEach((u,d)=>n(u,i+1,i===0?d:l))}return n("root",0,-1),t}function kn(e,t){if(e.color)return e.color;let n=t[e.id];return!n||n.depth===0?"#4f46e5":fa[(n.branch%fa.length+fa.length)%fa.length]}function ct(e){let t=e.fontSize||14,n=!!(e.memo||e.url||e.dueDate||e.priority!=="medium"||e.checked||e.kind&&e.kind!=="memo"||e.status&&e.status!=="none"||e.assignee||e.kpiTarget||e.kpiCurrent||e.reviewCycle),o=ri(e.text,t),i=Math.max(...o.map(f=>ma(f,t))),l=Math.max(76,i+34),u=Math.round(t*1.45),d=Math.round(o.length*u+18+(n?16:0));return{w:l,h:d,hasMeta:n,lines:o,lineH:u,fs:t}}function Ye(e,t){for(let n in e)if(e[n].children.includes(t))return n;return null}function mg(e){return e?.kind==="decision"||/[?？]$|か$|判定|判断/.test(e?.text||"")}function gg(e,t,n="判断"){let o=e.nodes[t];if(!o)return t;if(mg(o))return t!=="root"&&(o.kind="decision"),t;let i=(o.children||[]).filter(p=>e.nodes[p]);if(!i.length&&t!=="root")return o.kind="decision",t;let l=t==="root"?null:Ye(e.nodes,t),u=l?e.nodes[l]:null;if(u&&!mg(u)){u.children.splice(u.children.indexOf(t)+1,0,...i),o.children=o.children.filter(p=>!i.includes(p)),o.kind="decision";for(let p of e.flowEdges||[])p.returnToTrunk&&p.to===t&&i.includes(p.trunkTo)&&(p.to=l);return t}let d=R(),f=lt(d,n);return f.kind="decision",f.lane=o.lane||0,e.nodes[d]=f,o.children=[d,...o.children],o.collapsed=!1,d}function kl(e,t,n){for(let o of Le(e,t))if(o===n||kl(e,o,n))return!0;return!1}function Tc(e,t="root",n=0){let o="  ".repeat(n)+e[t].text+`
`;for(let i of Le(e,t))o+=Tc(e,i,n+1);return o}function Lc(e,t="root",n=0){let o="  ".repeat(n)+"- "+e[t].text+`
`;for(let i of Le(e,t))o+=Lc(e,i,n+1);return o}function wg(e){let t="";return(function n(o,i){i===0?t+="# "+e[o].text+`
`:i===1?t+=`
## `+e[o].text+`
`:t+="  ".repeat(i-2)+"- "+e[o].text+`
`,Le(e,o).forEach(l=>n(l,i+1))})("root",0),t}function bg(e){let t=e.split(/\r?\n/).filter(u=>u.trim()).map(u=>({indent:u.match(/^[\t ]*/)[0].replace(/\t/g,"  ").length,text:u.trim().replace(/^[-*+・○●◦▪]\s*/,"")}));if(!t.length)return null;let n={},o=Math.min(...t.map(u=>u.indent)),i=t.filter(u=>u.indent===o).length>1,l=[];i&&(n.root=lt("root","インポート"),l.push({indent:-1,id:"root"}));for(let u=0;u<t.length;u++){let{indent:d,text:f}=t[u],p=!i&&u===0?"root":R();for(n[p]=lt(p,f);l.length&&l[l.length-1].indent>=d;)l.pop();l.length&&n[l[l.length-1].id].children.push(p),l.push({indent:d,id:p})}return n.root?n:null}function d0(e){let t=[],n=0;for(let o of e.split(/\r?\n/)){if(!o.trim())continue;let i=o.match(/^(#{1,6})\s+(.*)/);if(i){n=i[1].length,t.push("  ".repeat(n-1)+i[2].trim());continue}let l=o.match(/^([\t ]*)[-*+]\s+(.*)/);if(l){let u=Math.floor(l[1].replace(/\t/g,"  ").length/2);t.push("  ".repeat(n+u)+l[2].trim());continue}t.push("  ".repeat(n)+o.trim())}return t.length?bg(t.join(`
`)):null}function Eg(e,t){return e==="markdown"?d0(t):bg(t)}function va(e,t){let n={};return(function o(i){n[i]=ut(e[i]),Le(e,i).forEach(o)})(t),{rootId:t,nodes:n}}function _c(e){let t={};for(let o in e.nodes)t[o]=R();let n={};for(let o in e.nodes){let i=ut(e.nodes[o]);i.id=t[o],i.children=i.children.filter(l=>t[l]).map(l=>t[l]),delete i.mx,delete i.my,n[i.id]=i}return{rootId:t[e.rootId],nodes:n}}function ka(e){return JSON.stringify({title:e.title,layout:e.layout,family:Kt(e.layout),lineStyle:e.lineStyle,flowEdges:e.flowEdges||[],flowLanes:e.flowLanes||["担当A","担当B","担当C"],nodes:e.nodes},null,2)}var c0={treeH:"right",treeV:"org"};function oi(e){return c0[e]||(Ec.includes(e)?e:"radial")}function Cg(e){let t=JSON.parse(e);if(!t.nodes||!t.nodes.root)throw new Error("不正なファイル形式です");for(let n in t.nodes)t.nodes[n]={...lt(n,""),...t.nodes[n]};return{title:t.title||"無題のマップ",layout:oi(t.layout),family:Kt(oi(t.layout)),lineStyle:t.lineStyle==="straight"?"straight":"curve",flowEdges:Array.isArray(t.flowEdges)?t.flowEdges:[],flowLanes:Array.isArray(t.flowLanes)&&t.flowLanes.length?t.flowLanes:["担当A","担当B","担当C"],nodes:t.nodes}}var hr="未割当";function f0(e,t){let n=0,o=t,i=new Set;for(;o&&o!=="root"&&!i.has(o);)i.add(o),o=Ye(e,o),n++;return n}function p0(e){let t=ut(e),n=[],o=i=>{let l=Le(t,i).slice();if(l.length>8){let u=l.slice(0,7),d=l.slice(7),f=R();t[f]=lt(f,"その他"),t[f].children=d,t[i].children=[...u,f],n.push("「"+t[i].text+"」の子 "+l.length+" 個のうち "+d.length+" 個を「その他」にまとめました (8枠制約)")}else l.length&&l.length<8&&n.push("「"+t[i].text+"」の子は "+l.length+" 個です (8枠のうち "+(8-l.length)+" 枠が空きます)")};o("root");for(let i of Le(t,"root"))o(i);return Object.keys(t).some(i=>f0(t,i)>=3)&&n.push("第4階層以降はマンダラでは表示されません (データは保持されます)"),{nodes:t,notes:n}}function h0(e){let t=ut(e),n=[];(!t.root.kind||t.root.kind==="memo")&&(t.root.kind="issue");let o=0;return(function i(l){for(let u of Le(t,l))(!t[u].kind||t[u].kind==="memo")&&(t[u].kind="cause",o++),i(u)})("root"),n.push("中心テーマを「結果・問題」、第1階層を「要因カテゴリ」、以降を「原因」として扱います"),o&&n.push(o+" 件のノード種別を「原因」に設定しました"),n.push("親子関係が因果関係になっているか確認してください (分類のままだと意味が合いません)"),{nodes:t,notes:n}}function m0(e){return{nodes:ut(e),notes:["親子関係を「組織上の上下関係」として表示します。担当者欄に役職・氏名を入れると読みやすくなります"]}}function Dc(e,t){switch(ni(t)){case"mandala":return p0(e);case"fishbone":return h0(e);case"org":return m0(e);default:return{nodes:ut(e),notes:[]}}}function Ic(e){let t=ut(e),n=[],o=Object.keys(t),i=[...new Set(o.map(d=>(t[d].assignee||"").trim()).filter(Boolean))];if(!i.length){for(let d of o)t[d].lane=0;return n.push("担当が未設定のため、すべて「"+hr+"」レーンに配置しました (ノード詳細の担当者を設定してください)"),{nodes:t,lanes:[hr],notes:n}}let l=i.slice(0,8),u=0;for(let d of o){let f=(t[d].assignee||"").trim(),p=l.indexOf(f);p>=0?t[d].lane=p:(t[d].lane=l.length,u++)}return u&&l.push(hr),n.push("担当者からレーンを作成しました: "+l.join(" / ")),u&&n.push("担当が未設定の "+u+" 件は「"+hr+"」レーンに置きました"),{nodes:t,lanes:l,notes:n}}function Oc(e,t){if(Object.values(e).some(o=>(+o.lane||0)>0)){let o=Array.isArray(t)&&t.length?t.slice():[hr];return{nodes:ut(e),lanes:o,notes:["既存のレーン割当をそのまま使います"]}}return Ic(e)}function g0(e,t,n="flowchart"){let o=[];(function w(g,x){x>0&&o.push(g);for(let E of Le(e,g))w(E,x+1)})(t,0);let i={},l=e[t];i.root=lt("root",l.text||"プロセス"),i.root.kind="start",i.root.memo=l.memo||"",i.root.assignee=l.assignee||"";let u="root";for(let w of o){let g=R(),x=lt(g,e[w].text);x.kind="process",x.memo=e[w].memo||"",x.assignee=e[w].assignee||"",x.dueDate=e[w].dueDate||"",x.priority=e[w].priority||"medium",x.tags=e[w].tags||"",i[g]=x,i[u].children=[g],u=g}let d=R();i[d]=lt(d,"完了"),i[d].kind="end",i[u].children=[d];let f=["親子(分類)は時間順ではないため、出現順に並べた直線フローの下書きです","判断・分岐・戻りは自動生成していません。必要な箇所を追加してください"],p=[hr],y=i;if(ni(n)==="swimlane"){let w=Ic(i);y=w.nodes,p=w.lanes,f.push(...w.notes)}else for(let w in i)i[w].lane=0;return{nodes:y,flowEdges:[],flowLanes:p,notes:f}}function x0(e,t){let n=_c(va(e,t)),o={};for(let i in n.nodes){let l=i===n.rootId?"root":i;o[l]=n.nodes[i],o[l].id=l}for(let i in o)o[i].children=(o[i].children||[]).map(l=>l===n.rootId?"root":l).filter(l=>o[l]),o[i].lane=0,o[i].kind=o[i].kind==="start"||o[i].kind==="end"?"memo":o[i].kind;return{nodes:o,notes:["処理の遷移(→)は親子関係とは意味が違うため引き継いでいません","分岐・戻り・合流は失われます。流れの管理は元のフロー図で続けてください"]}}function Ac(e,t,n,o){let i=e.nodes[t]||e.nodes.root,l=o||(i.text||e.title)+"（"+(dt[n]||n)+"）",u=Kt(e.layout),d=Kt(n),f;if(u===Ct&&d===qt)f=g0(e.nodes,t,n);else if(u===qt&&d===Ct)f=x0(e.nodes,t);else{let p=_c(va(e.nodes,t)),y={};for(let w in p.nodes){let g=w===p.rootId?"root":w;y[g]=p.nodes[w],y[g].id=g}for(let w in y)y[w].children=(y[w].children||[]).map(g=>g===p.rootId?"root":g).filter(g=>y[g]);f={nodes:y,notes:[]}}return{map:{id:R(),title:l,layout:n,family:d,lineStyle:e.lineStyle||"curve",flowEdges:f.flowEdges||[],flowLanes:f.flowLanes||(d===qt?[hr]:["担当A","担当B","担当C"]),nodes:f.nodes,sourceMapId:e.id,sourceNodeId:t},notes:f.notes||[]}}function Mg(){try{let t=window.localStorage.getItem(Cc)||window.localStorage.getItem("mindmap-app-v1");if(t){let n=JSON.parse(t);if(n.maps&&n.order&&n.order.length&&n.maps[n.current]){for(let o of n.order){let i=n.maps[o];i.layout=oi(i.layout),i.family=Kt(i.layout),i.lineStyle||(i.lineStyle="curve"),Array.isArray(i.flowEdges)||(i.flowEdges=[]),(!Array.isArray(i.flowLanes)||!i.flowLanes.length)&&(i.flowLanes=["担当A","担当B","担当C"]);for(let l in i.nodes)i.nodes[l]={...lt(l,""),...i.nodes[l]}}return{maps:n.maps,order:n.order,current:n.current,history:{}}}}}catch{}let e=kg("マイマインドマップ","中心テーマ");return{maps:{[e.id]:e},order:[e.id],current:e.id,history:{}}}var ga=e=>e.length>100?e.slice(e.length-100):e;function ze(e){let t=e.maps[e.current],n=e.history[e.current]||{past:[],future:[]};return{...e,history:{...e.history,[e.current]:{past:ga([...n.past,ut(t)]),future:[]}}}}function Ee(e,t){let n=t(ut(e.maps[e.current]));return{...e,maps:{...e.maps,[e.current]:n}}}function Ng(e,t){let r=Ng0(e,t);if(r!==e&&!t.sync&&r&&r.maps&&e&&r.maps!==e.maps){let w=Date.now();for(let k in r.maps)r.maps[k]&&r.maps[k]!==(e.maps||{})[k]&&(r.maps[k]={...r.maps[k],updatedAt:w})}return r}function Ng0(e,t){switch(t.type){case"ADD_CHILD":{let n=ze(e);return Ee(n,o=>__mmNodeOps.addChild(o,t,lt))}case"ADD_SIBLING":{let n=ze(e);return Ee(n,o=>__mmNodeOps.addSibling(o,t,lt))}case"DELETE_NODE":{if(t.id==="root")return e;let n=ze(e);return Ee(n,o=>{let i=new Set;(function f(p){i.add(p),Le(o.nodes,p).forEach(f)})(t.id);let l=Ye(o.nodes,t.id),u=l?o.nodes[l].children:[],d=u.slice(u.indexOf(t.id)+1).find(f=>!i.has(f));for(let f in o.nodes)i.has(f)?delete o.nodes[f]:o.nodes[f].children=o.nodes[f].children.filter(p=>!i.has(p));return o.flowEdges=(o.flowEdges||[]).filter(f=>!i.has(f.from)&&!i.has(f.to)),o.flowEdges=o.flowEdges.flatMap(f=>!f.returnToTrunk||!f.trunkTo||!i.has(f.trunkTo)?[f]:d&&o.nodes[d]?[{...f,trunkTo:d}]:(o.nodes[f.from]&&(delete o.nodes[f.from].mx,delete o.nodes[f.from].my),[])),o})}case"UPDATE_NODE":{let n=t.snapshot?ze(e):e;return Ee(n,o=>(o.nodes[t.id]&&(o.nodes[t.id]={...o.nodes[t.id],...t.patch}),o))}case"BULK_UPDATE_NODES":{let n=Array.isArray(t.ids)?[...new Set(t.ids)]:[];if(!n.length)return e;let o=ze(e);return Ee(o,i=>(n.forEach(l=>{i.nodes[l]&&(i.nodes[l]={...i.nodes[l],...t.patch})}),i))}case"MOVE_NODE":return Ee(e,n=>(n.nodes[t.id]&&(n.nodes[t.id].mx=t.x,n.nodes[t.id].my=t.y),n));case"AUTO_ARRANGE":{let n=ze(e);return Ee(n,o=>{let i=new Set((o.flowEdges||[]).filter(l=>l.returnToTrunk).map(l=>l.from));for(let l in o.nodes)i.has(l)||!o.nodes[l]||(delete o.nodes[l].mx,delete o.nodes[l].my);return o})}case"ADD_FLOW_EDGE":{if(!t.from||!t.to||t.from===t.to)return e;let n=ze(e);return Ee(n,o=>__mmNodeOps.addFlowEdge(o,t,R))}case"ADD_FLOW_STEP":{let n=ze(e);return Ee(n,o=>__mmNodeOps.addFlowStep(o,t,lt,R))}case"ADD_FLOW_BRANCHES":{let n=ze(e);return Ee(n,o=>{if(!o.nodes[t.parentId])return o;Array.isArray(o.flowEdges)||(o.flowEdges=[]);let i=gg(o,t.parentId),l=o.nodes[i];l.collapsed=!1;for(let u of t.branches||[]){let d=u.id||R(),f=lt(d,u.text||u.label||"分岐");f.kind=u.kind||"process",f.lane=Number.isFinite(+u.lane)?+u.lane:l.lane||0,o.nodes[d]=f,l.children.push(d),u.label&&(o.flowEdges=o.flowEdges.filter(p=>!(p.from===i&&p.to===d)),o.flowEdges.push({id:R(),from:i,to:d,label:u.label}))}return o})}case"ADD_FLOW_SUBFLOW":{let n=ze(e);return Ee(n,o=>{let i=o.nodes[t.parentId];if(!i)return o;i.collapsed=!1,Array.isArray(o.flowEdges)||(o.flowEdges=[]);let l=t.parentId,u=null;for(let d of t.steps||[]){let f=d.id||R(),p=lt(f,d.text||"工程");p.kind=d.kind||"process",p.lane=Number.isFinite(+d.lane)?+d.lane:i.lane||0,p.status=d.status||p.status,p.priority=d.priority||p.priority,o.nodes[f]=p,o.nodes[l].children.push(f),o.nodes[l].collapsed=!1,d.label&&(o.flowEdges=o.flowEdges.filter(y=>!(y.from===l&&y.to===f)),o.flowEdges.push({id:R(),from:l,to:f,label:d.label})),u||(u=f),l=f}return o})}case"ADD_FLOW_GRAPH":{let n=ze(e);return Ee(n,o=>{let i=o.nodes[t.parentId];if(!i)return o;i.collapsed=!1,Array.isArray(o.flowEdges)||(o.flowEdges=[]);for(let l of t.nodes||[]){let u=l.id||R(),d=lt(u,l.text||"工程");d.kind=l.kind||"process",d.lane=Number.isFinite(+l.lane)?+l.lane:i.lane||0,d.status=l.status||d.status,d.priority=l.priority||d.priority,d.assignee=l.assignee||d.assignee,d.memo=l.memo||d.memo,o.nodes[u]=d}for(let l of t.nodes||[]){let u=l.parentId||t.parentId;!o.nodes[l.id]||!o.nodes[u]||(o.nodes[u].children.includes(l.id)||o.nodes[u].children.push(l.id),o.nodes[u].collapsed=!1)}for(let l of t.edges||[])!o.nodes[l.from]||!o.nodes[l.to]||l.from===l.to||!l.label&&o.nodes[l.from].children.includes(l.to)||(o.flowEdges=o.flowEdges.filter(u=>!(u.from===l.from&&u.to===l.to)),o.flowEdges.push({id:l.id||R(),from:l.from,to:l.to,label:l.label||""}));return o})}case"UPDATE_FLOW_EDGE":{let n=ze(e);return Ee(n,o=>{let i=(o.flowEdges||[]).find(p=>p.id===t.id);if(!i)return o;let l={...t.patch||{}};i.returnToTrunk&&Object.prototype.hasOwnProperty.call(l,"to")&&l.to!==i.to&&(l.manualReturnTarget=!0);let u={...i,...l};if(!o.nodes[u.from]||!o.nodes[u.to]||u.from===u.to)return o;let d=u.returnToTrunk?(o.flowEdges||[]).filter(p=>p.id===t.id||!(p.from===u.from&&p.to===u.to&&!p.returnToTrunk)):o.flowEdges||[];return d.some(p=>p.id!==t.id&&p.from===u.from&&p.to===u.to)||(o.flowEdges=d.map(p=>p.id===t.id?u:p)),o})}case"DELETE_FLOW_EDGE":{let n=ze(e);return Ee(n,o=>(o.flowEdges=(o.flowEdges||[]).filter(i=>i.id!==t.id),o))}case"INSERT_FLOW_STEP_ON_EDGE":{let n=ze(e);return Ee(n,o=>{let i=o.nodes[t.from],l=o.nodes[t.to];if(!i||!l||t.from===t.to)return o;Array.isArray(o.flowEdges)||(o.flowEdges=[]);let u=t.id||R(),d=lt(u,t.text||"追加工程");d.kind=t.kind||"process",d.lane=Number.isFinite(+t.lane)?+t.lane:Number.isFinite(+i.lane)?+i.lane:Number.isFinite(+l.lane)?+l.lane:0,Number.isFinite(+t.x)&&Number.isFinite(+t.y)&&(d.mx=+t.x,d.my=+t.y),o.nodes[u]=d;let f=(w,g,x)=>{let E=o.nodes[w];if(!E)return!1;Array.isArray(E.children)||(E.children=[]);let L=E.children.indexOf(g);return L<0?!1:(E.children.splice(L,1,x),E.collapsed=!1,!0)},p=f(t.from,t.to,u);if(p)d.children=[t.to];else if(t.tree){let w=Ye(o.nodes,t.to);w&&f(w,t.to,u)?d.children=[t.to]:(Array.isArray(i.children)||(i.children=[]),i.children.push(u),i.collapsed=!1)}else d.children=[];let y=t.label||"";return t.edgeId&&(o.flowEdges=o.flowEdges.filter(w=>w.id!==t.edgeId)),o.flowEdges=o.flowEdges.filter(w=>!(w.from===t.from&&w.to===u)&&!(w.from===u&&w.to===t.to)),o.flowEdges.push({id:R(),from:t.from,to:u,label:y}),(!p||!t.tree)&&o.flowEdges.push({id:R(),from:u,to:t.to,label:""}),o})}case"REPAIR_FLOW_EDGE_INTERMEDIATE":{let n=ze(e);return Ee(n,o=>{let i=o.nodes[t.id],l=o.nodes[t.parentId],u=o.nodes[t.nextId];if(!i||!l||!u||t.id==="root")return o;Array.isArray(l.children)||(l.children=[]),Array.isArray(i.children)||(i.children=[]);let d=l.children.indexOf(t.id);if(d<0)return o;if(i.children.includes(t.nextId))l.children.splice(d,1,t.nextId),i.children=i.children.filter(p=>p!==t.nextId);else if(l.children[d+1]===t.nextId)l.children.splice(d,1);else return o;i.collapsed=!1,Number.isFinite(+t.x)&&Number.isFinite(+t.y)&&(i.mx=+t.x,i.my=+t.y),Array.isArray(o.flowEdges)||(o.flowEdges=[]);let f=t.returnTargetId||t.parentId;return t.incomingEdgeId?o.flowEdges=o.flowEdges.map(p=>p.id===t.incomingEdgeId?{...p,to:t.id}:p):t.incomingFrom&&o.nodes[t.incomingFrom]&&(o.flowEdges.some(y=>y.from===t.incomingFrom&&y.to===t.id)||o.flowEdges.push({id:R(),from:t.incomingFrom,to:t.id,label:""})),o.flowEdges=o.flowEdges.filter(p=>!(p.from===t.id&&p.to===t.nextId)&&!(p.from===t.id&&p.to===f)),o.nodes[f]&&o.flowEdges.push({id:R(),from:t.id,to:f,label:"",returnToTrunk:!0,trunkTo:t.nextId}),o})}case"POSITION_FLOW_RETURN_NODE":return Ee(e,n=>{let o=n.nodes[t.id],i=n.nodes[t.returnTargetId],l=n.nodes[t.nextId];return!o||!i||!l||(Number.isFinite(+t.x)&&Number.isFinite(+t.y)&&(o.mx=+t.x,o.my=+t.y),Array.isArray(n.flowEdges)||(n.flowEdges=[]),n.flowEdges=n.flowEdges.map(u=>u.id===t.edgeId?{...u,returnToTrunk:!0,trunkTo:t.nextId}:u)),n});case"CONFIGURE_FLOW_RETURN_BRANCH":return Ee(e,n=>{let o=n.nodes[t.id],i=n.nodes[t.sourceId],l=n.nodes[t.nextId];if(!o||!i||!l||t.id===t.sourceId)return n;let u=(n.flowEdges||[]).find(g=>g.id===t.edgeId||g.from===t.id&&g.returnToTrunk),f=!!u?.manualReturnTarget&&!!n.nodes[u.to]?u.to:t.returnTargetId;if(!n.nodes[f])return n;let y=Ye(n.nodes,t.id);y&&y!==t.sourceId&&(n.nodes[y].children=n.nodes[y].children.filter(g=>g!==t.id)),Array.isArray(i.children)||(i.children=[]),i.children.includes(t.id)||i.children.push(t.id),i.collapsed=!1,Number.isFinite(+t.x)&&Number.isFinite(+t.y)&&(o.mx=+t.x,o.my=+t.y),Array.isArray(n.flowEdges)||(n.flowEdges=[]);let w=!1;return n.flowEdges=n.flowEdges.filter(g=>!(g.from===t.id&&g.returnToTrunk&&g.id!==t.edgeId)).map(g=>{if(g.id===t.edgeId||g.from===t.id&&g.returnToTrunk){w=!0;let{relayout:x,...E}=g;return{...E,from:t.id,to:g.manualReturnTarget&&n.nodes[g.to]?g.to:f,label:"",returnToTrunk:!0,trunkTo:t.nextId}}return g}),w||n.flowEdges.push({id:R(),from:t.id,to:f,label:"",returnToTrunk:!0,trunkTo:t.nextId}),n});case"ADD_FLOW_RETURN_BRANCH":{let n=ze(e);return Ee(n,o=>{if(!o.nodes[t.sourceId]||!o.nodes[t.nextId]||!o.nodes[t.containerId]||t.sourceId===t.nextId)return o;Array.isArray(o.flowEdges)||(o.flowEdges=[]),Array.isArray(o.nodes[t.sourceId].children)||(o.nodes[t.sourceId].children=[]);let i=t.makeDecision?gg(o,t.sourceId):t.sourceId,l=o.nodes[i],u=new Set(o.flowEdges.filter(w=>w.returnToTrunk).map(w=>w.from));if(!l.children.some(w=>o.nodes[w]&&!u.has(w))&&t.forward&&t.forward.id){let w=lt(t.forward.id,t.forward.text||"次の工程");w.kind="process",w.lane=l.lane||0,o.nodes[w.id]=w,l.children.push(w.id),t.forward.label&&o.flowEdges.push({id:R(),from:i,to:w.id,label:t.forward.label})}let f=t.id||R(),p=lt(f,t.text||"差戻し対応");p.kind="return",p.lane=l.lane||0,Number.isFinite(+t.x)&&Number.isFinite(+t.y)&&(p.mx=+t.x,p.my=+t.y),o.nodes[f]=p,l.children.push(f),l.collapsed=!1,t.label&&o.flowEdges.push({id:R(),from:i,to:f,label:t.label});let y=o.nodes[t.containerId]?.children?.includes(t.nextId)?t.containerId:Ye(o.nodes,t.nextId)||t.containerId;return o.flowEdges.push({id:R(),from:f,to:y,label:"",returnToTrunk:!0,trunkTo:t.nextId,manualReturnTarget:!0}),o})}case"SET_FLOW_RETURN_TARGET":{let n=ze(e);return Ee(n,o=>(!o.nodes[t.nextId]||!o.nodes[t.containerId]||(o.flowEdges=(o.flowEdges||[]).map(i=>i.id===t.edgeId&&i.returnToTrunk?{...i,to:t.containerId,trunkTo:t.nextId,manualReturnTarget:!0}:i)),o))}case"REMOVE_FLOW_RETURN_BRANCH":{let n=ze(e);return Ee(n,o=>{let i=(o.flowEdges||[]).find(l=>l.id===t.edgeId&&l.returnToTrunk);return i&&(o.flowEdges=o.flowEdges.filter(l=>l.id!==i.id),o.nodes[i.from]&&(delete o.nodes[i.from].mx,delete o.nodes[i.from].my)),o})}case"CLEAR_FLOW_RETURN_RELAYOUT":return Ee(e,n=>(n.flowEdges=(n.flowEdges||[]).map(o=>{if(o.id!==t.edgeId)return o;let{relayout:i,...l}=o;return l}),n));case"CLEAR_FLOW_RETURN_ROUTE":return Ee(e,n=>{if(!Array.isArray(n.flowEdges))return n;let o=[];n.flowEdges=n.flowEdges.filter(i=>i.returnToTrunk&&(t.edgeId&&i.id===t.edgeId||t.id&&i.from===t.id)?(o.push(i.from),!1):!0);for(let i of o)n.nodes[i]&&(delete n.nodes[i].mx,delete n.nodes[i].my);return n});case"CLEAR_FLOW_RETURN_ROUTES":return Ee(e,n=>{if(!Array.isArray(n.flowEdges)||!n.flowEdges.some(i=>i.returnToTrunk))return n;let o=new Set(n.flowEdges.filter(i=>i.returnToTrunk).map(i=>i.from));return n.flowEdges=n.flowEdges.filter(i=>!i.returnToTrunk),o.forEach(i=>{n.nodes[i]&&(delete n.nodes[i].mx,delete n.nodes[i].my)}),n});case"ADD_FLOW_LANE":{let n=ze(e);return Ee(n,o=>{(!Array.isArray(o.flowLanes)||!o.flowLanes.length)&&(o.flowLanes=["担当A","担当B","担当C"]);let i=t.name||`担当${o.flowLanes.length+1}`;return o.flowLanes.push(i),o})}case"DELETE_FLOW_LANE":{let n=ze(e);return Ee(n,o=>{(!Array.isArray(o.flowLanes)||!o.flowLanes.length)&&(o.flowLanes=["担当A"]);let i=Math.max(0,Math.min(o.flowLanes.length-1,+t.index||0));if(o.flowLanes.length<=1)return o;o.flowLanes.splice(i,1);for(let l in o.nodes){let u=Number.isFinite(+o.nodes[l].lane)?+o.nodes[l].lane:0;o.nodes[l].lane=u===i?Math.max(0,i-1):u>i?u-1:u}return o})}case"AUTO_ASSIGN_FLOW_LANES":{let n=ze(e);return Ee(n,o=>{let i=Ic(o.nodes);return o.nodes=i.nodes,o.flowLanes=i.lanes,o})}case"INFER_FLOW_LANES":{let n=ze(e);return Ee(n,o=>{let i=Object.keys(o.nodes).filter(f=>f!=="root"),l=[],u=f=>{let p=l.indexOf(f);return p<0&&(l.push(f),p=l.length-1),p},d=f=>{let p=`${f.text||""} ${f.memo||""}`,y=f.kind||"process";return/顧客|お客様|依頼|問い合わせ|確認/.test(p)?"顧客":y==="approval"||/承認|決裁|責任者|管理者|店長|本部/.test(p)?"管理者":y==="data"||/システム|登録|入力|データ|連携|自動/.test(p)?"システム":y==="document"||/記録|報告|書類|日報/.test(p)?"事務・記録":"担当者"};return i.forEach(f=>{o.nodes[f].lane=u(d(o.nodes[f]))}),o.flowLanes=l.length?l:["担当者"],o})}case"SET_FLOW_LANES":{let n=ze(e);return Ee(n,o=>{o.flowLanes=t.lanes.length?t.lanes:["担当A"];for(let i in o.nodes){let l=Number.isFinite(+o.nodes[i].lane)?+o.nodes[i].lane:0;o.nodes[i].lane=Math.min(Math.max(0,l),o.flowLanes.length-1)}return o})}case"REPARENT":{let n=ze(e);return Ee(n,o=>__mmNodeOps.reparent(o,t,kl))}case"REORDER_CHILD":{let n=e.maps[e.current];if(!n||!n.nodes[t.id]||t.id==="root")return e;let o=Ye(n.nodes,t.id);if(!o)return e;let i=n.nodes[o].children,l;if(Array.isArray(t.order)){if(t.order.length!==i.length||!i.every(d=>t.order.includes(d)))return e;l=[...t.order]}else{let d=i.filter(p=>p!==t.id),f=Math.max(0,Math.min(d.length,Math.round(+t.index||0)));l=[...d.slice(0,f),t.id,...d.slice(f)]}if(l.join("|")===i.join("|"))return e;let u=ze(e);return Ee(u,d=>(d.nodes[o].children=l,d))}case"TOGGLE_COLLAPSE":{let n=ze(e);return Ee(n,o=>(o.nodes[t.id]&&(o.nodes[t.id].collapsed=!o.nodes[t.id].collapsed),o))}case"COLLAPSE_ALL":{let n=ze(e);return Ee(n,o=>{for(let i in o.nodes)i!=="root"&&o.nodes[i].children.length&&(o.nodes[i].collapsed=t.value),i==="root"&&(o.nodes[i].collapsed=!1);return o})}case"EXPAND_TO":return Ee(e,n=>{let o=t.id;for(;o;){let i=Ye(n.nodes,o);i&&n.nodes[i]&&(n.nodes[i].collapsed=!1),o=i}return n});case"SNAPSHOT":return ze(e);case"SET_LAYOUT":{let n=e.maps[e.current];if(n&&!da(n.layout,t.layout))return e;let o=ze(e);return Ee(o,i=>{i.layout!==t.layout&&(i.flowEdges=(i.flowEdges||[]).map(u=>u.returnToTrunk&&!u.returnLoop?{...u,relayout:!0}:u)),i.layout=t.layout,i.family=Kt(t.layout);let l=new Set((i.flowEdges||[]).filter(u=>u.returnToTrunk).map(u=>u.from));for(let u in i.nodes)l.has(u)||(delete i.nodes[u].mx,delete i.nodes[u].my);return(!Array.isArray(i.flowLanes)||!i.flowLanes.length)&&(i.flowLanes=["担当A","担当B","担当C"]),Array.isArray(i.flowEdges)||(i.flowEdges=[]),i})}case"RESTRUCTURE_LAYOUT":{let n=e.maps[e.current];if(n&&!da(n.layout,t.layout))return e;let o=ze(e);return Ee(o,i=>{let l=Dc(i.nodes,t.layout);if(i.nodes=l.nodes,ni(t.layout)==="swimlane"){let d=Oc(i.nodes,i.flowLanes);i.nodes=d.nodes,i.flowLanes=d.lanes}i.layout!==t.layout&&(i.flowEdges=(i.flowEdges||[]).map(d=>d.returnToTrunk&&!d.returnLoop?{...d,relayout:!0}:d)),i.layout=t.layout,i.family=Kt(t.layout);let u=new Set((i.flowEdges||[]).filter(d=>d.returnToTrunk).map(d=>d.from));for(let d in i.nodes)u.has(d)||(delete i.nodes[d].mx,delete i.nodes[d].my);return i})}case"SEND_TO_DIAGRAM":{let n=e.maps[e.current];if(!n)return e;let o=n.nodes[t.nodeId]?t.nodeId:"root",i=Ac(n,o,t.layout,t.title),l=ut(n);l.nodes[o].linkedMapId=i.map.id,l.nodes[o].linkedMapTitle=i.map.title;let u=e.history[e.current]||{past:[],future:[]};return{...e,maps:{...e.maps,[e.current]:l,[i.map.id]:i.map},order:[...e.order,i.map.id],history:{...e.history,[e.current]:{past:ga([...u.past,ut(n)]),future:[]}},current:t.stay?e.current:i.map.id}}case"LINK_NODE_TO_MAP":{let n=ze(e);return Ee(n,o=>{let i=o.nodes[t.id];return i&&(i.linkedMapId=t.mapId||"",i.linkedMapTitle=t.mapId&&e.maps[t.mapId]?.title||""),o})}case"SET_LINESTYLE":return Ee(e,n=>(n.lineStyle=t.lineStyle,n));case"SET_MAP_FIELD":return Ee(ze(e),n=>(n[t.key]=t.value,n));case"SET_STAGE":return Ee(e,n=>(n.stage=t.stage,n));case"SET_TITLE":return Ee(e,n=>(n.title=t.title,n));case"PASTE":{let n=ze(e);return Ee(n,o=>{if(!o.nodes[t.parentId])return o;let i=_c(t.sub);return Object.assign(o.nodes,i.nodes),o.nodes[t.parentId].children.push(i.rootId),o.nodes[t.parentId].collapsed=!1,o})}case"UNDO":{let n=e.history[e.current];if(!n||!n.past.length)return e;let o=e.maps[e.current];return{...e,maps:{...e.maps,[e.current]:n.past[n.past.length-1]},history:{...e.history,[e.current]:{past:n.past.slice(0,-1),future:ga([ut(o),...n.future])}}}}case"REDO":{let n=e.history[e.current];if(!n||!n.future.length)return e;let o=e.maps[e.current];return{...e,maps:{...e.maps,[e.current]:n.future[0]},history:{...e.history,[e.current]:{past:ga([...n.past,ut(o)]),future:n.future.slice(1)}}}}case"NEW_MAP":{let n=t.map||kg(t.title||"新しいマップ",t.rootText||"中心テーマ",oi(t.layout||"radial"));return{...e,maps:{...e.maps,[n.id]:n},order:[...e.order,n.id],current:n.id}}case"SWITCH_MAP":return e.maps[t.id]?{...e,current:t.id}:e;case"DELETE_MAP":{if(e.order.length<=1)return e;let n={...e.maps};delete n[t.id];let o=e.order.filter(l=>l!==t.id),i={...e.history};return delete i[t.id],{...e,maps:n,order:o,history:i,current:e.current===t.id?o[0]:e.current}}case"REPLACE_CURRENT":{let n={id:R(),title:t.title,layout:oi(t.layout||"radial"),family:Kt(oi(t.layout||"radial")),lineStyle:t.lineStyle||"curve",flowEdges:Array.isArray(t.flowEdges)?t.flowEdges:[],flowLanes:Array.isArray(t.flowLanes)&&t.flowLanes.length?t.flowLanes:["担当A","担当B","担当C"],nodes:t.nodes};return{...e,maps:{...e.maps,[n.id]:n},order:[...e.order,n.id],current:n.id}}case"RESTORE_STATE":return!t.maps||!t.order||!t.current||!t.maps[t.current]?e:{...e,maps:t.maps,order:t.order,current:t.current,history:{}};default:return e}}var ii=.72;function y0(e){let t={root:{x:0,y:0}},n=30,o=ke(e,"root");if(!o.length)return t;let i={},l={};(function S(M,_){let{w:T,h:B}=ct(e[M]);i[_]=Math.max(i[_]||0,B),l[_]=Math.max(l[_]||0,T),ke(e,M).forEach($=>S($,_+1))})("root",0);let u=Math.max(...Object.keys(i).map(Number)),d={0:0};for(let S=1;S<=u;S++){let M=((i[S-1]||60)/2+(i[S]||60)/2+52)/ii;d[S]=Math.max(d[S-1]+M,S===1?190:0)}let f=(S,M)=>{let{w:_,h:T}=ct(e[S]);return(Math.max(_*.9,T*2.1)+n)/Math.max(1,d[M]*ii)},p={},y=(S,M)=>{let _=`${S}:${M}`;if(p[_]!=null)return p[_];let T=ke(e,S),B=f(S,M),$=T.reduce((H,I)=>H+y(I,M+1),0);return p[_]=Math.max(B,$),p[_]},w=o.reduce((S,M)=>S+y(M,1),0);if(w>Math.PI*2){let S=w/(Math.PI*2)*1.04;for(let M=1;M<=u;M++)d[M]*=S;Object.keys(p).forEach(M=>delete p[M]),w=o.reduce((M,_)=>M+y(_,1),0)}function g(S,M,_,T){let B=ke(e,S);if(!B.length)return;if(T>=2&&_-M>Math.PI*.9){let W=(M+_)/2;M=W-Math.PI*.45,_=W+Math.PI*.45}let $=B.reduce((W,Y)=>W+y(Y,T),0)||1,H=Math.min(1,(_-M)/$),I=M+Math.max(0,_-M-$*H)/2;for(let W of B){let Y=y(W,T)*H,oe=I+Y/2;t[W]={x:Math.cos(oe)*d[T],y:Math.sin(oe)*d[T]*ii},g(W,I,I+Y,T+1),I+=Y}}g("root",-Math.PI/2,-Math.PI/2+Math.max(w,Math.PI*2),1);let x=S=>{let{w:M,h:_}=ct(e[S]),T=(e[S].children||[]).length?24:0,B=S==="root"||t[S].x>=0?1:-1;return{l:M/2+(B<0?T:0),r:M/2+(B>0?T:0),t:_/2,b:_/2}},E=["root"],L=(S,M)=>{let _=x(S);for(let T of E){let B=x(T),$=t[T];if(M.x-_.l<$.x+B.r+10&&M.x+_.r>$.x-B.l-10&&M.y-_.t<$.y+B.b+10&&M.y+_.b>$.y-B.t-10)return!0}return!1},P=(S,M,_,T)=>Math.abs(S.x-M.x)<_.w/2+T&&Math.abs(S.y-M.y)<_.h/2+T,C=(S,M,_)=>{let T={...t[S],...ct(e[S])},B={..._,...ct(e[M])},$=[];for(let H of["straight","curve"]){let I=Ca("radial",H,T,B).match(/-?\d+(?:\.\d+)?(?:e[-+]?\d+)?/g).map(Number);for(let W=0;W<=20;W++){let Y=W/20;if(I.length>=8){let oe=(1-Y)**3,ne=3*(1-Y)**2*Y,V=3*(1-Y)*Y*Y,pe=Y**3;$.push({x:oe*I[0]+ne*I[2]+V*I[4]+pe*I[6],y:oe*I[1]+ne*I[3]+V*I[5]+pe*I[7]})}else $.push({x:I[0]+(I[2]-I[0])*Y,y:I[1]+(I[3]-I[1])*Y})}}return $},m=[],b=(S,M,_)=>{let T=C(M,S,_);for(let $ of E){if($===M)continue;let H=ct(e[$]);if(T.some(I=>P(I,t[$],H,6)))return!0}let B=ct(e[S]);return m.some($=>$.pid!==S&&$.pts.some(H=>P(H,_,B,6)))},v={root:0},O=o.map(S=>[S,"root"]);for(;O.length;){let[S,M]=O.shift();if(!t[S])continue;let _=Math.atan2(t[S].y/ii,t[S].x),T=Math.hypot(t[S].x,t[S].y/ii),B=T+(v[M]||0),$=(Y,oe)=>({x:Math.cos(oe)*Y,y:Math.sin(oe)*Y*ii}),H=Y=>!L(S,Y)&&!b(S,M,Y),I=null;for(let Y=0;Y<24&&!I;Y++)H($(B+Y*8,_))&&(I={r:B+Y*8,a:_});for(let Y=0;Y<200&&!I;Y++)for(let oe of[0,.05,-.05,.1,-.1,.15,-.15,.2,-.2,.25,-.25])if(H($(B+Y*8,_+oe))){I={r:B+Y*8,a:_+oe};break}for(let Y=0;Y<600&&!I;Y++)L(S,$(B+Y*8,_))||(I={r:B+Y*8,a:_});I||(I={r:B+600*8,a:_});let W=$(I.r,I.a);t[S]=W,v[S]=I.r-T,E.push(S),m.push({id:S,pid:M,pts:C(M,S,W)}),O.push(...ke(e,S).map(Y=>[Y,S]))}return t}function wa(e,{horizontal:t,gapMain:n,gapCross:o,rootId:i="root",sign:l=1,minMain:u=0,minCross:d=0,siblingPad:f=20,drawSize:p=null}){let y={},w=M=>p?p(M):ct(e[M]),g=M=>t?w(M).w:w(M).h,x={},E={},L=M=>{let{w:_,h:T}=ct(e[M]);return t?{main:Math.max(u,_),cross:Math.max(d,T)}:{main:Math.max(u,T),cross:Math.max(d,_)}},P=M=>L(M).main,C=M=>L(M).cross;function m(M,_){E[_]=Math.max(E[_]||0,P(M));let T=ke(e,M),B=C(M)+f;if(!T.length)return x[M]=B,x[M];let $=T.reduce((H,I)=>H+m(I,_+1),0)+Math.max(0,T.length-1)*o;return x[M]=Math.max(B,$),x[M]}m(i,0);let b=Object.keys(E).map(Number).sort((M,_)=>M-_),v={};b.forEach((M,_)=>{if(_===0){v[M]=0;return}let T=b[_-1],B=E[T]/2,$=E[M]/2;v[M]=v[T]+B+Math.max(n,72)+$});function O(M,_,T){let B=T+x[M]/2,$=v[_]-E[_]/2+Math.min(P(M),g(M))/2;y[M]=t?{x:l*$,y:B}:{x:B,y:l*$};let H=ke(e,M);if(!H.length)return;let I=H.reduce((Y,oe)=>Y+x[oe],0)+Math.max(0,H.length-1)*o,W=T+(x[M]-I)/2;H.forEach(Y=>{O(Y,_+1,W),W+=x[Y]+o})}O(i,0,0);let S=t?y[i].y:y[i].x;for(let M in y)t?y[M].y-=S:y[M].x-=S;return y}function xo(e){return e?.kind==="decision"||/[?？]$|か$|判定|判断/.test(e?.text||"")}function v0(e){let t=ke(e,"root"),n=t.filter((u,d)=>d%2===0),o=t.filter((u,d)=>d%2===1),i={root:{x:0,y:0}};function l(u,d){if(!u.length)return;let f={...e,root:{...e.root,children:[...u],collapsed:!1}},p=wa(f,{horizontal:!0,sign:d,gapMain:132,gapCross:46,minMain:118,minCross:42,siblingPad:18});for(let y in p)y!=="root"&&(i[y]=p[y])}return l(n,1),l(o,-1),i}var ht={MIN_W:150,MIN_H:54,DECISION_W:180,DECISION_H:76,SEQ_GAP:58,BRANCH_GAP_X:74,BRANCH_GAP_Y:76,BRANCH_MIN_SPAN:230};function mr(e,t){let{w:n,h:o}=ct(e[t]),i=xo(e[t]);return{w:Math.max(i?ht.DECISION_W:ht.MIN_W,n),h:Math.max(i?ht.DECISION_H:ht.MIN_H,o)}}function k0_orig(e){let t={},n={},o=f=>typeof e[f]?.mx=="number"&&typeof e[f]?.my=="number"&&!ke(e,f).length,i=f=>ke(e,f).filter(p=>!o(p));function l(f){if(n[f])return n[f];let p=ke(e,f),y=mr(e,f).w+34;if(!p.length)return n[f]=y,y;if(xo(e[f])){let w=i(f).map(L=>Math.max(ht.BRANCH_MIN_SPAN,l(L))),g=f!=="root"&&e[f].kind==="decision";if(g)for(let L of p)o(L)&&w.push(ht.BRANCH_MIN_SPAN);let E=(w.reduce((L,P)=>L+P,0)+Math.max(0,w.length-1)*ht.BRANCH_GAP_X)/2;return g&&w.length>=2&&(E=Math.max(E,mr(e,f).w/2+16+30+Math.max(...w)/2)),n[f]=Math.max(y,E*2),n[f]}return n[f]=Math.max(y,...p.map(l)),n[f]}function u(f,p,y=ht.SEQ_GAP){return mr(e,f).h/2+mr(e,p).h/2+y}function d(f,p,y){t[f]={x:p,y};let w=ke(e,f);if(!w.length)return y;if(xo(e[f])){let E=i(f),L=f!=="root"&&e[f].kind==="decision",P=typeof e[f].mx=="number"?e[f].mx:p,C=L?w.filter(o):[],m=C.filter(T=>e[T].mx<P).length,b=[...Array(m).fill(null),...E,...Array(C.length-m).fill(null)].map(T=>({k:T,span:T?Math.max(ht.BRANCH_MIN_SPAN,l(T)):ht.BRANCH_MIN_SPAN})),v=b.reduce((T,B)=>T+B.span,0)+Math.max(0,b.length-1)*ht.BRANCH_GAP_X,O=p-v/2,S=b.map(T=>{let B=O+T.span/2;return O+=T.span+ht.BRANCH_GAP_X,B});if(L&&b.length>=2){let T=mr(e,f).w/2+16+30,B=S[0],$=S[S.length-1];if(B>p-T)for(let H=0;H<S.length;H++)S[H]<p-.5&&(S[H]+=p-T-B);if($<p+T)for(let H=0;H<S.length;H++)S[H]>p+.5&&(S[H]+=p+T-$)}let M=y+mr(e,f).h/2+Math.max(...w.map(T=>mr(e,T).h/2))+ht.BRANCH_GAP_Y,_=M;b.forEach((T,B)=>{T.k&&(_=Math.max(_,d(T.k,S[B],M)))});for(let T of w.filter(o)){let B=Math.max(ht.BRANCH_MIN_SPAN,l(T));_=Math.max(_,d(T,O+B/2,M)),O+=B+ht.BRANCH_GAP_X}return _}let g=y,x=f;return w.forEach(E=>{let L=g+u(x,E,ht.SEQ_GAP);g=d(E,p,L),x=E}),g}return d("root",0,0),t}function w0_orig(e){let t={root:0},n=(i,l)=>(t[i]=Math.max(t[i]??0,l),t[i]);function o(i,l){let u=ke(e,i);if(!u.length)return l;if(xo(e[i])){let f=l;return u.forEach(p=>{let y=n(p,l+1);f=Math.max(f,o(p,y))}),f}let d=l;return u.forEach(f=>{let p=n(f,d+1);d=o(f,p)}),d}return o("root",0),t}function Tg(e,t,n=!1){let o=Je(e,t,n),i=t?.kind==="decision"||xo(t);return{w:o.w+(i?32:0),h:o.h+(i?20:0)}}function Pc_orig(e,t=!1,n=null){let o={},i=t?"swimlaneV":"swimlaneH",l=w0(e),u=Object.keys(l).filter(U=>e[U]),d=U=>Je(i,e[U],U==="root"),f=U=>Tg(i,e[U],U==="root"),p=Math.max(130,...u.map(U=>d(U).w)),y=Math.max(66,...u.map(U=>d(U).h)),w=Math.max(130,...u.map(U=>f(U).w)),g=Math.max(66,...u.map(U=>f(U).h)),x=t?Math.max(120,g+60):Math.max(210,w+64),E=U=>U==="root"?0:Math.max(0,Number.isFinite(+e[U].lane)?+e[U].lane:0),L=U=>typeof e[U]?.mx=="number"&&typeof e[U]?.my=="number",P={},C={},m=0;(function U(G){C[G]=m++;let Z=ke(e,G);Z.forEach((A,X)=>{P[A]=xo(e[G])||X===0?G:Z[X-1],U(A)})})("root");let b=30,v=U=>t?f(U).w:f(U).h,O=U=>v(U)/2,S={},M={};for(let U of u.slice().sort((G,Z)=>C[G]-C[Z])){if(L(U))continue;let G=P[U];G&&l[G]!==void 0&&!L(G)&&E(G)===E(U)?(S[G]=S[G]||[]).push(U):(M[E(U)]=M[E(U)]||[]).push(U)}let _=(U,G)=>{let Z=new Map;for(let[A,[X,me]]of U)Z.set(A,[X+G,me+G]);return Z},T=(U,G)=>{let Z=new Map(U);for(let[A,[X,me]]of G){let ue=Z.get(A);Z.set(A,ue?[Math.min(ue[0],X),Math.max(ue[1],me)]:[X,me])}return Z},B=(U,G)=>{let Z=null;for(let[A,[X]]of G){let me=U.get(A);me&&(Z=Z===null?me[1]+b-X:Math.max(Z,me[1]+b-X))}return Z},$=(U,G)=>{let Z=null;for(let[A,[,X]]of G){let me=U.get(A);me&&(Z=Z===null?me[0]-b-X:Math.min(Z,me[0]-b-X))}return Z},H=(U,G,Z)=>{for(let[A,[X,me]]of G){let ue=U.get(A);if(ue&&X+Z<ue[1]+b&&me+Z>ue[0]-b)return!0}return!1},I={},W=6;function Y(U,G=null){let Z=U!=="root"&&e[U].kind==="decision"&&ke(e,U).length>=2?20:0,A=new Map([[l[U],[-O(U)-Z,O(U)+Z]]]),X=S[U]||[],me=new Set(e[U].children||[]),ue=xo(e[U])?X.filter(be=>me.has(be)):[],Se=X.filter(be=>!ue.includes(be)),Ne=[{x:0,step:l[U]}],fe=0,xt=0;if(U!=="root"&&e[U].kind==="decision")for(let be of ke(e,U)){if(ue.includes(be)||l[be]===void 0)continue;let He=E(be)!==E(U)?Math.sign(E(be)-E(U)):n&&n[be]||0;He<0?fe++:He>0&&xt++}if(ue.length){let be=Se.length?Math.min(...Se.map(re=>l[re])):G,He=ue.map(re=>Y(re,be)),yt=He.map(re=>{let xe=re.c;if(be!==null)for(let se of re.exits)for(let ve=se.step+1;ve<be;ve++)xe=T(xe,new Map([[ve,[se.x-W,se.x+W]]]));return xe}),vt=t?75:33,At=new Map([[l[U]+1,[-vt,vt]]]),Ze=[...Array(fe).fill(null),...yt,...Array(xt).fill(null)],De=re=>Ze[re]||At,j=re=>Ze[re]?O(ue[re-fe]):vt,K=[0],q=De(0);for(let re=1;re<Ze.length;re++){let xe=B(q,De(re)),se=xe===null?K[re-1]+j(re-1)+b+j(re):xe;K.push(se),q=T(q,_(De(re),se))}let le=Ze.length%2?K[(Ze.length-1)/2]:(K[0]+K[Ze.length-1])/2;for(let re=0;re<K.length;re++)K[re]-=le;if(Ze.length>=2){let re=O(U)+24,xe=K.filter(ve=>ve<-.5),se=K.filter(ve=>ve>.5);if(xe.length){let ve=Math.max(...xe);if(ve>-re)for(let Pe=0;Pe<K.length;Pe++)K[Pe]<-.5&&(K[Pe]+=-re-ve)}if(se.length){let ve=Math.min(...se);if(ve<re)for(let Pe=0;Pe<K.length;Pe++)K[Pe]>.5&&(K[Pe]+=re-ve)}}Ne=[],ue.forEach((re,xe)=>{let se=K[xe+fe];I[re]=se,A=T(A,_(yt[xe],se));for(let ve of He[xe].exits)Ne.push({x:ve.x+se,step:ve.step})})}let Ce=Se.slice().sort((be,He)=>l[be]-l[He]);for(let be=0;be<Ce.length;be++){let He=Ce[be],yt=Y(He,be+1<Ce.length?l[Ce[be+1]]:G),vt=12,At=O(He)+14,Ze=K=>Ne.every(q=>{let le=Math.abs(q.x-K);return le<=vt||le>=At}),De=[0];for(let K of Ne)De.push(K.x,K.x+At,K.x-At);De.sort((K,q)=>Math.abs(K)-Math.abs(q));let j=null;for(let K of De)if(Ze(K)&&!H(A,yt.c,K)){j=K;break}if(j===null&&(j=0,H(A,yt.c,0))){let K=B(A,yt.c),q=$(A,yt.c);j=q!==null&&Math.abs(q)<Math.abs(K)?q:K}I[He]=j,A=T(A,_(yt.c,j)),Ne=yt.exits.map(K=>({x:K.x+j,step:K.step}))}return{c:A,exits:Ne}}let oe={},ne=(U,G)=>{oe[U]=G;for(let Z of S[U]||[])ne(Z,G+I[Z])},V=t?Math.max(240,p+90):Math.max(150,y+84),pe=U=>{let G=P[U];return G&&L(G)&&E(G)===E(U)?(t?e[G].mx:e[G].my)-E(U)*V:0};for(let U of Object.keys(M)){let G=new Map;for(let Z of M[U]){let A=Y(Z).c,X=pe(Z);if(H(G,A,X)){let me=B(G,A),ue=$(G,A);X=ue!==null&&Math.abs(ue-X)<Math.abs(me-X)?ue:me}G=T(G,_(A,X)),ne(Z,X)}}let he=t?70:64,ae=t?Math.max(240,p+90):Math.max(150,y+84),we=Math.max(1,...u.map(U=>E(U)+1)),_e=Array(we).fill(0),te=Array(we).fill(0);for(let U of u){if(oe[U]===void 0)continue;let G=E(U),Z=v(U)/2;_e[G]=Math.min(_e[G],oe[U]-Z),te[G]=Math.max(te[G],oe[U]+Z)}let ee=[0];for(let U=1;U<we;U++)ee[U]=ee[U-1]+Math.max(ae,te[U-1]+he-_e[U]);if(u.forEach(U=>{let G=E(U),Z=ee[G]+(oe[U]??0);o[U]=t?{x:Z,y:l[U]*x}:{x:l[U]*x,y:Z}}),!n){let U={},G=!1;for(let Z of u)if(!(Z==="root"||e[Z].kind!=="decision"||L(Z)||!o[Z]))for(let A of ke(e,Z))!L(A)||E(A)!==E(Z)||(U[A]=(t?e[A].mx:e[A].my)<(t?o[Z].x:o[Z].y)?-1:1,G=!0);if(G)return Pc(e,t,U)}return o}var Wo={BONE_DX:130,CAT_H:210,GAP:320,REACH:150,DIAG:.7,HRUN:36};function b0(e){let{BONE_DX:t,CAT_H:n,GAP:o,REACH:i,DIAG:l,HRUN:u}=Wo,d={},f=ke(e,"root"),p=H=>{let I=ke(e,H);return 1+(I.length?Math.max(...I.map(y)):0)},y=H=>{let I=1;for(let W of ke(e,H))I+=p(W);return I},w=H=>ke(e,H).map(p),g=Math.max(1,...f.map(H=>w(H).reduce((I,W)=>I+W,0))),x=Math.max(48,...Object.keys(e).map(H=>ct(e[H]).h)),E=Math.max(78,x+24),L=Math.max(0,...Object.keys(e).filter(H=>H!=="root").map(H=>ct(e[H]).h)),P=Math.max(n,g*E+70,g*(L+12)/.68+70),C={};f.forEach(H=>{let I=w(H).reduce((W,Y)=>W+Y,0)||1;C[H]=P*.68/I});let m=(H,I)=>{let W=ct(e[H]);return Math.max(0,W.w/2+l*W.h/2-l*I*y(H))},b=(H,I)=>Math.max(26,m(H,I)+14),v=(H,I)=>ke(e,H).reduce((W,Y)=>W+S(Y,I)+b(Y,I),0),O=(H,I)=>{let W=ke(e,H);if(!W.length)return u;let Y=ct(e[W[W.length-1]]);return v(H,I)+Math.max(u+10,Y.w/2+l*Y.h/2+6)};function S(H,I){let W=y(H),Y=l*I*W+ct(e[H]).w/2,oe=W;for(let ne of ke(e,H))oe-=p(ne),Y=Math.max(Y,l*I*oe+O(ne,I)+ct(e[ne]).w);return Y}let M=(H,I)=>ct(e[H]).w+O(H,I),_=0;f.forEach(H=>{for(let I of ke(e,H))_=Math.max(_,M(I,C[H]))});let T=Math.max(o,_+100);function B(H,I,W,Y,oe){let ne=I;for(let V of ke(e,H)){let pe=y(V),he=ne+S(V,oe);d[V]={x:he-l*oe*pe,y:W+Y*oe*pe};let ae=pe;for(let we of ke(e,V)){ae-=p(we);let _e=W+Y*oe*ae,te=he-l*oe*ae,ee=ct(e[we]).w;d[we]={x:te-O(we,oe)-ee/2,y:_e},B(we,d[we].x+ee/2+6,_e,Y,oe)}ne=he+b(V,oe)}}let $=T;return f.forEach((H,I)=>{let W=I%2===0?-1:1,oe=Math.floor(I/2)*T+(W===1?T/2:0);$=Math.max($,oe),d[H]={x:oe-t,y:W*P};let ne=ke(e,H),V=w(H),pe=V.reduce((we,_e)=>we+_e,0)||1,he=C[H],ae=0;ne.forEach((we,_e)=>{ae+=V[_e];let te=(ae-.5)/pe,ee=W*P*(.9-.68*te),U=d[H].x+t*(1-ee/(W*P)),G=ct(e[we]).w,Z=Math.max(i,M(we,he)-G/2);d[we]={x:U-Z,y:ee},B(we,d[we].x+G/2+6,ee,W,he)})}),d.root={x:$+240,y:0},d}var ai=[[0,1],[-1,0],[0,-1],[1,0],[-1,1],[-1,-1],[1,-1],[1,1]],Ve={CW:150,CH:92};function E0(e){let{CW:t,CH:n}=Ve,o={root:{x:0,y:0}};return ke(e,"root").slice(0,8).forEach((l,u)=>{let[d,f]=ai[u],p=d*3*t,y=f*3*n;o[l]={x:p,y},ke(e,l).slice(0,8).forEach((g,x)=>{let[E,L]=ai[x];o[g]={x:p+E*t,y:y+L*n}})}),o}function zc(e,t){let{CW:n,CH:o}=Ve,i=ke(e,"root"),l={};i.slice(0,8).forEach((p,y)=>{l[ai[y].join()]=kn(e[p],t)});let u=[];for(let p=-4;p<=4;p++)for(let y=-4;y<=4;y++){let w=Math.floor((y+4)/3)-1,g=Math.floor((p+4)/3)-1,x=w===0&&g===0?null:l[[w,g].join()]||null;u.push({x:y*n-n/2,y:p*o-o/2,w:n,h:o,fill:x})}let d=[];for(let p=-1;p<=1;p++)for(let y=-1;y<=1;y++)d.push({x:(y*3-1.5)*n,y:(p*3-1.5)*o,w:3*n,h:3*o});let f=i.slice(0,8).map((p,y)=>{let[w,g]=ai[y];return{x:w*n,y:g*o,text:e[p].text,fill:kn(e[p],t)}});return{cells:u,blocks:d,echoes:f}}function Fc(e){let t=Math.min(e.fontSize||13,14);return{lines:ri(e.text,t,Ve.CW-22).slice(0,5),fs:t,lineH:Math.round(t*1.3)}}function Je(e,t,n=!1){let o=ct(t);if(e==="logic")return{...o,w:Math.max(o.w,n?112:132),h:Math.max(o.h,34)};if(e==="org")return{...o,w:Math.max(o.w,n?118:132),h:Math.max(o.h,38)};if(e==="flowchart"||e==="swimlaneH"||e==="swimlaneV"){let i=xo(t);return{...o,w:Math.max(o.w,i?ht.DECISION_W:ht.MIN_W),h:Math.max(o.h,i?ht.DECISION_H:ht.MIN_H)}}return o}function ba(e,t,n){return Math.max(t,Math.min(n,e))}function Bc(e,t,n,o=0,i=0){let l=n||(d=>Je("logic",e[d],d==="root")),u=[];for(let d of Object.keys(t)){if(!e[d]||!t[d])continue;let f=ke(e,d).filter(T=>e[T]&&t[T]);if(!f.length)continue;let p=l(d),y=f.map(T=>{let B=l(T);return{id:T,x:t[T].x,y:t[T].y,w:B.w,h:B.h}}),g=y.reduce((T,B)=>T+B.x,0)/y.length>=t[d].x?1:-1,x=t[d].x+g*p.w/2,E=t[d].y,L=y.map(T=>({id:T.id,x:T.x-g*T.w/2,y:T.y})),P=g>0?Math.min(...L.map(T=>T.x)):Math.max(...L.map(T=>T.x)),C=Math.max(1,Math.abs(P-x)),m=ba(C*.36,34,92),b=x+g*m,v=Math.min(22,C*.28);g>0?(b=Math.min(b,P-v),b<=x&&(b=(x+P)/2)):(b=Math.max(b,P+v),b>=x&&(b=(x+P)/2));let O=[E,...L.map(T=>T.y)],S=Math.min(...O),M=Math.max(...O),_=[`M ${x+o} ${E+i} L ${b+o} ${E+i}`];Math.abs(M-S)>.1&&_.push(`M ${b+o} ${S+i} L ${b+o} ${M+i}`),L.forEach(T=>{_.push(`M ${b+o} ${T.y+i} L ${T.x+o} ${T.y+i}`)}),u.push({id:d,d:_.join(" "),childIds:f})}return u}function jc(e,t,n,o=0,i=0){let l=n||(d=>Je("org",e[d],d==="root")),u=[];for(let d of Object.keys(t)){if(!e[d]||!t[d])continue;let f=ke(e,d).filter(T=>e[T]&&t[T]);if(!f.length)continue;let p=l(d),y=f.map(T=>{let B=l(T);return{id:T,x:t[T].x,y:t[T].y,w:B.w,h:B.h}}),g=y.reduce((T,B)=>T+B.y,0)/y.length>=t[d].y?1:-1,x=t[d].x,E=t[d].y+g*p.h/2,L=y.map(T=>({id:T.id,x:T.x,y:T.y-g*T.h/2})),P=g>0?Math.min(...L.map(T=>T.y)):Math.max(...L.map(T=>T.y)),C=Math.max(1,Math.abs(P-E)),m=ba(C*.46,28,86),b=E+g*m,v=Math.min(18,C*.25);g>0?(b=Math.min(b,P-v),b<=E&&(b=(E+P)/2)):(b=Math.max(b,P+v),b>=E&&(b=(E+P)/2));let O=[x,...L.map(T=>T.x)],S=Math.min(...O),M=Math.max(...O),_=[`M ${x+o} ${E+i} L ${x+o} ${b+i}`];Math.abs(M-S)>.1&&_.push(`M ${S+o} ${b+i} L ${M+o} ${b+i}`),L.forEach(T=>{_.push(`M ${T.x+o} ${b+i} L ${T.x+o} ${T.y+i}`)}),u.push({id:d,d:_.join(" "),childIds:f})}return u}function si(e,t,n,o,i=0,l=0,u=!1,d=null){let f=o||(p=>Je("flowchart",e[p],p==="root"));if(u){let p={};for(let g in t)p[g]={x:t[g].y,y:t[g].x};let y=g=>{let x=f(g);return{w:x.h,h:x.w}},w=g=>g.replace(/([ML])\s*([-\d.e]+)\s+([-\d.e]+)/g,(x,E,L,P)=>`${E} ${P} ${L}`);return Sg(e,p,n,y,l,i,16,10,d).map(g=>({...g,trunkD:w(g.trunkD),branches:g.branches.map(x=>({...x,d:w(x.d),labelX:x.labelY,labelY:x.labelX}))}))}return Sg(e,t,n,f,i,l,10,16,d)}function Sg(e,t,n,o,i,l,u,d,f=null){let p=[],y=new Map;for(let $ of n||[])!e[$.from]||!e[$.to]||!t[$.from]||!t[$.to]||(y.has($.from)||y.set($.from,[]),y.get($.from).push($));let w=new Map,g=$=>{let H=w.get($);if(!H){let I=o($),W=Ko(e,$);H={x:t[$].x,y:t[$].y,hw:I.w/2+(W?d:0),hh:I.h/2+(W?u:0)},w.set($,H)}return H},x=Object.keys(t).filter($=>e[$]).map($=>({id:$,b:g($)})),E=($,H,I,W)=>{let Y=Math.min(H,I),oe=Math.max(H,I);for(let{id:ne,b:V}of x)if($>V.y-V.hh-4&&$<V.y+V.hh+4&&oe>V.x-V.hw-4&&Y<V.x+V.hw+4&&!W.includes(ne))return!0;return!1},L=($,H,I,W)=>{let Y=Math.min(H,I),oe=Math.max(H,I);for(let{id:ne,b:V}of x)if($>V.x-V.hw-4&&$<V.x+V.hw+4&&oe>V.y-V.hh-4&&Y<V.y+V.hh+4&&!W.includes(ne))return!0;return!1},P=f?f.faceUse:{},C=($,H)=>Math.abs(H.y-($.y-$.hh))<1.5&&Math.abs(H.x-$.x)<1.5?"M-":Math.abs(H.y-($.y+$.hh))<1.5&&Math.abs(H.x-$.x)<1.5?"M+":H.x<$.x?"C-":"C+",m=$=>(e[$]?.children||[]).some(H=>e[H]&&t[H]),b=($,H,I,W,Y)=>{let oe=C(H,Y[0]),ne=C(W,Y[Y.length-1]);if(oe==="M-"&&$!=="root")return!1;if(Ko(e,I)){if(ne!=="M-")return!1}else if(ne==="M+"&&m(I))return!1;return!((oe==="C-"||oe==="C+")&&P[$+oe]==="in"||(ne==="C-"||ne==="C+")&&P[I+ne]==="out")},v=($,H,I,W,Y)=>{P[$+C(H,Y[0])]="out",P[I+C(W,Y[Y.length-1])]="in"},O=f?f.drawn:[],S=($,H,I)=>{for(let W=0;W+1<I.length;W++)O.push({a:I[W],b:I[W+1],from:$,to:H,start:I[0]})},M=($,H,I,W,Y=6,oe=null)=>{let ne=Math.abs(I.y-W.y)<.5;for(let V of O){if(V.to===H||V.from===$&&(!oe||!V.start||Math.abs(V.start.x-oe.x)<1&&Math.abs(V.start.y-oe.y)<1))continue;let pe=Math.abs(V.a.y-V.b.y)<.5;if(ne===pe)if(ne){if(Math.abs(I.y-V.a.y)>=6)continue;if(Math.min(Math.max(I.x,W.x),Math.max(V.a.x,V.b.x))-Math.max(Math.min(I.x,W.x),Math.min(V.a.x,V.b.x))>Y)return!0}else{if(Math.abs(I.x-V.a.x)>=6)continue;if(Math.min(Math.max(I.y,W.y),Math.max(V.a.y,V.b.y))-Math.max(Math.min(I.y,W.y),Math.min(V.a.y,V.b.y))>Y)return!0}}return!1},_=($,H,I,W,Y=null)=>{let oe={"M-":j=>({p:{x:j.x,y:j.y-j.hh},d:3}),"M+":j=>({p:{x:j.x,y:j.y+j.hh},d:2}),"C-":j=>({p:{x:j.x-j.hw,y:j.y},d:1}),"C+":j=>({p:{x:j.x+j.hw,y:j.y},d:0})},ne=[[1,0],[-1,0],[0,1],[0,-1]],V=[1,0,3,2],pe=["M+","C-","C+",...$==="root"?["M-"]:[]].filter(j=>!Y||j===Y).filter(j=>!(j[0]==="C"&&P[$+j]==="in")).map(j=>oe[j](H)),he=(Ko(e,I)?["M-"]:["M-","C-","C+",...m(I)?[]:["M+"]]).filter(j=>!(j[0]==="C"&&P[I+j]==="out")).map(j=>oe[j](W));if(!pe.length||!he.length)return null;let ae=new Set,we=new Set;for(let{b:j}of x)ae.add(j.x-j.hw-16),ae.add(j.x+j.hw+16),ae.add(j.x),we.add(j.y-j.hh-16),we.add(j.y+j.hh+16),we.add(j.y);for(let j of[...pe,...he]){ae.add(j.p.x),we.add(j.p.y);for(let K of[8,16])j.d<2?ae.add(j.p.x+(j.d===0?K:-K)):we.add(j.p.y+(j.d===2?K:-K))}let _e=[...ae].sort((j,K)=>j-K),te=[...we].sort((j,K)=>j-K),ee=_e.length,U=te.length,G=j=>_e.findIndex(K=>Math.abs(K-j)<.01),Z=j=>te.findIndex(K=>Math.abs(K-j)<.01),A=(j,K,q)=>{let[le,re]=ne[j.d];return le===0?Math.abs(K.x-j.p.x)<.5&&Math.abs(q.x-j.p.x)<.5&&re*(K.y-j.p.y)>=-.5&&re*(q.y-j.p.y)>=-.5:Math.abs(K.y-j.p.y)<.5&&Math.abs(q.y-j.p.y)<.5&&le*(K.x-j.p.x)>=-.5&&le*(q.x-j.p.x)>=-.5},X=(j,K)=>{let q=Math.min(j.x,K.x),le=Math.max(j.x,K.x),re=Math.min(j.y,K.y),xe=Math.max(j.y,K.y);for(let{id:se,b:ve}of x)if(le>ve.x-ve.hw-4&&q<ve.x+ve.hw+4&&xe>ve.y-ve.hh-4&&re<ve.y+ve.hh+4&&!(se===$&&pe.some(Pe=>A(Pe,j,K)))&&!(se===I&&he.some(Pe=>A(Pe,j,K))))return!0;return M($,I,j,K,.5,pe.length===1?pe[0].p:null)},me=new Map,ue=(j,K,q)=>{let le=j+ne[q][0],re=K+ne[q][1],xe=q<2?`h${Math.min(j,le)},${K}`:`v${j},${Math.min(K,re)}`;return me.has(xe)||me.set(xe,X({x:_e[j],y:te[K]},{x:_e[le],y:te[re]})),me.get(xe)},Se=300,Ne=new Map;for(let j of he){let K=G(j.p.x),q=Z(j.p.y);K>=0&&q>=0&&Ne.set((K*U+q)*4+V[j.d],!0)}let fe=new Map,xt=new Map,Ce=[],be=(j,K)=>{Ce.push([j,K]);let q=Ce.length-1;for(;q>0;){let le=q-1>>1;if(Ce[le][0]<=Ce[q][0])break;[Ce[le],Ce[q]]=[Ce[q],Ce[le]],q=le}},He=()=>{let j=Ce[0],K=Ce.pop();if(Ce.length){Ce[0]=K;let q=0;for(;;){let le=2*q+1,re=le+1,xe=q;if(le<Ce.length&&Ce[le][0]<Ce[xe][0]&&(xe=le),re<Ce.length&&Ce[re][0]<Ce[xe][0]&&(xe=re),xe===q)break;[Ce[xe],Ce[q]]=[Ce[q],Ce[xe]],q=xe}}return j},yt=new Set;for(let j of pe){let K=G(j.p.x),q=Z(j.p.y);if(K<0||q<0)continue;let le=(K*U+q)*4+j.d;yt.add(le),fe.set(le,0),be(0,le)}let vt=null,At=0;for(;Ce.length&&At++<2e5;){let[j,K]=He();if(j>(fe.get(K)??1/0))continue;if(Ne.has(K)){vt=K;break}let q=K%4,le=(K-q)/4,re=Math.floor(le/U),xe=le%U;for(let se=0;se<4;se++){if(se===V[q]||yt.has(K)&&se!==q)continue;let ve=re+ne[se][0],Pe=xe+ne[se][1];if(ve<0||Pe<0||ve>=ee||Pe>=U||ue(re,xe,se))continue;let ci=j+Math.abs(_e[ve]-_e[re])+Math.abs(te[Pe]-te[xe])+(se!==q?Se:0),Xo=(ve*U+Pe)*4+se;ci<(fe.get(Xo)??1/0)&&(fe.set(Xo,ci),xt.set(Xo,K),be(ci,Xo))}}if(vt===null)return null;let Ze=[];for(let j=vt;j!==void 0;j=xt.get(j)){let K=(j-j%4)/4;Ze.unshift({x:_e[Math.floor(K/U)],y:te[K%U]})}let De=[];for(let j of Ze){if(De.length>=2){let K=De[De.length-2],q=De[De.length-1];(Math.abs(K.x-q.x)<.5&&Math.abs(q.x-j.x)<.5||Math.abs(K.y-q.y)<.5&&Math.abs(q.y-j.y)<.5)&&De.pop()}De.push(j)}return De.length>=2?De:null},T=f&&f.exitPlan||{},B={};for(let $ of n||[])!e[$.from]||!e[$.to]||!t[$.from]||!t[$.to]||(B[$.to]=(B[$.to]||0)+1);for(let[$,H]of y.entries()){let I=g($),W=_g(e[$]),Y=H.map(te=>({ed:te,id:te.to,...g(te.to)})),ne=Y.reduce((te,ee)=>te+ee.y,0)/Y.length>=I.y?1:-1,V=I.x,pe=I.y+ne*I.hh,he=Y.map(te=>({ed:te.ed,id:te.id,x:te.x,y:te.y-ne*te.hh,yFar:te.y+ne*te.hh,t:te})),ae=[],we=[];for(let te of he){let ee=te.t,U=te.x-V,G=U<0?-1:1,Z=ee.y>=I.y-8?1:-1,A=I.y+Z*I.hh,X=ee.y-Z*ee.hh,me=ee.y+Z*ee.hh,ue=ee.y,Se=ee.x-G*ee.hw,Ne=I.x+G*I.hw,fe=(j,K)=>({x:j,y:K}),xt=j=>j.slice(1).reduce((K,q,le)=>K+Math.abs(q.x-j[le].x)+Math.abs(q.y-j[le].y),0),Ce=j=>{let K=j.length-2;for(let q=0;q+1<j.length;q++){let le=j[q],re=j[q+1],xe=[...q===0?[$]:[],...q===K?[te.id]:[]];if(Math.abs(le.y-re.y)<.5){if(E(le.y,le.x,re.x,xe))return!1}else if(L(le.x,le.y,re.y,xe))return!1;if(M($,te.id,le,re,6,j[0]))return!1}return!0},be=[],He=(j,K,q,le)=>{b($,I,te.id,ee,j)&&Ce(j)&&be.push({pts:j,pref:K,len:xt(j),labelX:q+i,labelY:le+l})},yt=Z<0&&$!=="root";if(!yt&&Math.abs(U)<.5&&Z*(X-A)>=8&&He([fe(V,A),fe(te.x,X)],0,V+34,A+Z*18),Math.abs(U)>I.hw+12&&Z*(X-I.y)>=12&&He([fe(Ne,I.y),fe(te.x,I.y),fe(te.x,X)],1,Ne+G*Math.max(34,Math.min(48,Math.abs(te.x-Ne)*.22)),I.y-14),!yt&&Math.abs(U)>ee.hw+12&&Z*(ue-A)>=12&&He([fe(V,A),fe(V,ue),fe(Se,ue)],2,V+G*34,A+Z*18),G*(Se-Ne)>=24){let j=(Ne+Se)/2;He([fe(Ne,I.y),fe(j,I.y),fe(j,ue),fe(Se,ue)],3,Ne+G*34,I.y-14)}if(!yt&&Math.abs(U)>=.5&&Z*(X-A)>=16){let j=Math.abs(X-A),K=j>=40?A+Z*ba(j*.44,30,90):(A+X)/2,q=Math.min(8,j/2),le=A+Z*q,re=X-Z*q,xe=[K];for(let se=6;se<=j;se+=6)xe.push(K+se,K-se);for(let se of xe){if(Z*(se-le)<0||Z*(re-se)<0)continue;let ve=be.length;if(He([fe(V,A),fe(V,se),fe(te.x,se),fe(te.x,X)],3.5,V+G*34,A+Z*18),be.length>ve)break}}for(let j of[G,-G]){let K=j>0?Math.max(I.x+I.hw,ee.x+ee.hw)+28:Math.min(I.x-I.hw,ee.x-ee.hw)-28;He([fe(I.x+j*I.hw,I.y),fe(K,I.y),fe(K,ue),fe(ee.x+j*ee.hw,ue)],4,I.x+j*(I.hw+34),I.y-14)}if(!be.length)for(let j of[G,-G]){let K=I.x+j*I.hw,q=be.length;for(let le=20;le<=1600;le+=12){let re=K+j*le;if(Math.abs(re-ee.x)<=ee.hw+8)continue;let xe=ee.x+(re<ee.x?-1:1)*ee.hw;if(He([fe(K,I.y),fe(re,I.y),fe(re,ue),fe(xe,ue)],4,K+j*34,I.y-14),be.length>q)break}}let vt=T[te.ed.id]==="M+mid",At=vt?"M+":T[te.ed.id],Ze=be;if(At){let j=K=>C(I,K.pts[0])===At;if(!be.some(j)&&At!=="M+"){let K=At==="C-"?-1:1,q=I.x+K*I.hw;for(let le=20;le<=1600;le+=12){let re=q+K*le;if(Math.abs(re-ee.x)<=ee.hw+8)continue;let xe=ee.x+(re<ee.x?-1:1)*ee.hw,se=be.length;if(He([fe(q,I.y),fe(re,I.y),fe(re,ue),fe(xe,ue)],4,q+K*34,I.y-14),be.length>se)break}}if(Ze=be.filter(j),!Ze.length){let K=_($,I,te.id,ee,At);if(K){v($,I,te.id,ee,K),S($,te.id,K);let q=Math.abs(K[0].x-K[1].x)<.5,le=Math.sign(q?K[1].y-K[0].y:K[1].x-K[0].x);ae.push({ed:te.ed,d:K.map((re,xe)=>`${xe?"L":"M"} ${re.x+i} ${re.y+l}`).join(" "),labelX:(q?K[0].x+G*34:K[0].x+le*34)+i,labelY:(q?K[0].y+le*18:K[0].y-14)+l});continue}Ze=be}}if(Ze.length){let j=(B[te.id]||0)>=2,K=se=>j&&se.pref===2?.5:se.pref,q=se=>P[$+C(I,se.pts[0])]==="out"?1:0,le=se=>C(ee,se.pts[se.pts.length-1])==="M-"?0:1,re=vt&&!j&&Z>0;Ze.sort((se,ve)=>(re?le(se)-le(ve):0)||se.pts.length-ve.pts.length||q(se)-q(ve)||se.len-ve.len||K(se)-K(ve));let xe=Ze[0];xe.pts=xe.pts.filter((se,ve,Pe)=>ve===0||Math.abs(se.x-Pe[ve-1].x)>.01||Math.abs(se.y-Pe[ve-1].y)>.01).filter((se,ve,Pe)=>ve===0||ve===Pe.length-1||!(Math.abs(Pe[ve-1].x-se.x)<.01&&Math.abs(se.x-Pe[ve+1].x)<.01||Math.abs(Pe[ve-1].y-se.y)<.01&&Math.abs(se.y-Pe[ve+1].y)<.01)),v($,I,te.id,ee,xe.pts),S($,te.id,xe.pts),ae.push({ed:te.ed,d:xe.pts.map((se,ve)=>`${ve?"L":"M"} ${se.x+i} ${se.y+l}`).join(" "),labelX:xe.labelX,labelY:xe.labelY});continue}let De=_($,I,te.id,ee);if(De){v($,I,te.id,ee,De),S($,te.id,De);let j=Math.abs(De[0].x-De[1].x)<.5,K=Math.sign(j?De[1].y-De[0].y:De[1].x-De[0].x);ae.push({ed:te.ed,d:De.map((q,le)=>`${le?"L":"M"} ${q.x+i} ${q.y+l}`).join(" "),labelX:(j?De[0].x+G*34:De[0].x+K*34)+i,labelY:(j?De[0].y+K*18:De[0].y-14)+l});continue}if(Z!==ne||Z*(X-A)<16){let j=Z>0?Math.max(A,me)+22:Math.min(A,me)-22;S($,te.id,[{x:V,y:A},{x:V,y:j},{x:te.x,y:j},{x:te.x,y:me}]),ae.push({ed:te.ed,d:`M ${V+i} ${A+l} L ${V+i} ${j+l} L ${te.x+i} ${j+l} L ${te.x+i} ${me+l}`,labelX:V+G*34+i,labelY:A+Z*14+l});continue}we.push(te)}let _e="";if(we.length){let te=ne>0?Math.min(...we.map(A=>A.y)):Math.max(...we.map(A=>A.y)),ee=Math.max(1,Math.abs(te-pe)),U=pe+ne*ba(ee*.44,30,90),G=Math.min(20,ee*.25);ne>0?(U=Math.min(U,te-G),U<=pe&&(U=(pe+te)/2)):(U=Math.max(U,te+G),U>=pe&&(U=(pe+te)/2));let Z=A=>{if(L(V,pe,A,[$]))return!1;for(let X of we)if(E(A,V,X.x,[$,X.id])||L(X.x,A,X.y,[$,X.id]))return!1;return!0};if(!Z(U)){let A=pe+ne*8,X=te-ne*8,me=Math.max(1,Math.floor(Math.abs(X-A)/6));for(let ue=0;ue<=me;ue++){let Se=X+(A-X)*(ue/me);if(Z(Se)){U=Se;break}}}for(let A of we){let X=A.x<V?-1:1;S($,A.id,[{x:V,y:pe},{x:V,y:U},{x:A.x,y:U},{x:A.x,y:A.y}]),ae.push({ed:A.ed,d:Math.abs(A.x-V)<.5?`M ${V+i} ${pe+l} L ${A.x+i} ${A.y+l}`:`M ${V+i} ${pe+l} L ${V+i} ${U+l} L ${A.x+i} ${U+l} L ${A.x+i} ${A.y+l}`,labelX:V+X*34+i,labelY:pe+ne*18+l})}}ae.sort((te,ee)=>H.indexOf(te.ed)-H.indexOf(ee.ed)),p.push({from:$,trunkD:_e,branches:ae})}return p}function Ko(e,t){return t!=="root"&&e[t]?.kind==="decision"}function Lg(e,t,n,o="x"){let i={},l=new Map;for(let d of n||[])!d||d.returnToTrunk||!Ko(e,d.from)||!e[d.to]||!t[d.from]||!t[d.to]||(e[d.from].children||[]).includes(d.to)&&(l.has(d.from)||l.set(d.from,[]),l.get(d.from).push(d));let u=o==="x"?"y":"x";for(let[d,f]of l){let p=f.map((g,x)=>({ed:g,c:t[g.to][o]-t[d][o],i:x,up:t[g.to][u]<t[d][u]-8})).sort((g,x)=>g.c-x.c||g.i-x.i),y=[...p.filter(g=>g.up&&g.c<0),...p.filter(g=>!g.up),...p.filter(g=>g.up&&g.c>=0)],w=y.length;y.forEach((g,x)=>{i[g.ed.id]=g.up?g.c<0?"C-":"C+":w===1?"M+":x===0?"C-":x===w-1?"C+":"M+mid"})}return i}function _g(e){return e?.kind==="decision"||String(e?.text||"").includes("?")}function Dg(e,t,n,o=!1){return n.tree?!0:!e[n.from]||!e[n.to]||!t[n.from]||!t[n.to]||!_g(e[n.from])?!1:o?t[n.to].x>=t[n.from].x-8:t[n.to].y>=t[n.from].y-8}function Ea(e,t,n={}){let o;switch(t){case"right":o=wa(e,{horizontal:!0,gapMain:132,gapCross:46,minMain:118,minCross:42,siblingPad:18});break;case"logic":o=wa(e,{horizontal:!0,gapMain:126,gapCross:38,minMain:138,minCross:46,siblingPad:18,drawSize:l=>Je("logic",e[l],l==="root")});break;case"org":o=wa(e,{horizontal:!1,gapMain:82,gapCross:68,minMain:52,minCross:138,siblingPad:20,drawSize:l=>Je("org",e[l],l==="root")});break;case"bidir":o=v0(e);break;case"fishbone":o=b0(e);break;case"mandala":o=E0(e);break;case"flowchart":o=k0(e);break;case"swimlaneH":o=Pc(e,!1);break;case"swimlaneV":o=Pc(e,!0);break;default:o=y0(e)}if(t!=="flowchart"&&t!=="swimlaneH"&&t!=="swimlaneV")return o;for(let l in o){let u=e[l];u&&typeof u.mx=="number"&&typeof u.my=="number"&&(o[l]={x:u.mx,y:u.my})}let i=new Set;(function l(u){if(!(!e[u]||i.has(u))){i.add(u);for(let d of ke(e,u))l(d)}})("root");for(let l in e){let u=e[l];!o[l]&&i.has(l)&&u&&typeof u.mx=="number"&&typeof u.my=="number"&&(o[l]={x:u.mx,y:u.my})}if(t==="flowchart"||t==="swimlaneV"||t==="swimlaneH"){let l=new Set((n.flowEdges||[]).filter(u=>u?.returnToTrunk&&!u.returnLoop).map(u=>u.from));$g(e,o,t,l),C0(e,o,t==="swimlaneH"),$g(e,o,t,l)}return o}function $g(e,t,n,o=new Set){let u=x=>Tg(n,e[x],x==="root"),d=Object.keys(t).filter(x=>e[x]),f=d.filter(x=>typeof e[x].mx=="number"&&typeof e[x].my=="number"&&!o.has(x)).sort(),p=n==="swimlaneH"?"y":"x",y={};for(let x of Vc(e,[]))(y[x.from]=y[x.from]||[]).push(x.to),(y[x.to]=y[x.to]||[]).push(x.from);let w=(x,E)=>{for(let L of y[x]||[]){if(!t[L])continue;let P=E[p]-t[L][p];if(Math.abs(P)>.5&&Math.abs(P)<=24)return{...E,[p]:t[L][p]}}return E},g=(x,E,L)=>{let P=u(x);for(let C of d){if(C===x||!t[C])continue;let m=u(C);if(Math.abs(E-t[C].x)<(P.w+m.w)/2+32&&Math.abs(L-t[C].y)<(P.h+m.h)/2+32)return!0}return!1};for(let x of f){let E=t[x];if(!g(x,E.x,E.y))continue;let L=null;for(let P=12;P<=720&&!L;P+=12){let C=[];for(let m=-P;m<=P;m+=12)C.push([m,-P],[m,P],[-P,m],[P,m]);C.sort((m,b)=>Math.hypot(m[0],m[1])-Math.hypot(b[0],b[1]));for(let[m,b]of C){let v=w(x,{x:E.x+m,y:E.y+b});if(!g(x,v.x,v.y)){L=v;break}}}L&&(t[x]=L)}}function C0(e,t,n){let i=n?"y":"x",l=n?"x":"y";for(let u of Vc(e,[])){let d=t[u.from],f=t[u.to];if(!d||!f||f[l]<=d[l])continue;let p=f[i]-d[i];p!==0&&Math.abs(p)<=24&&(t[u.to]={...f,[i]:d[i]})}}function Hc(e,t,n,o,i,l){let u=i?192:320,d=Array.from({length:Math.max(1,o)},(p,y)=>{let w=n.filter(E=>!t[E]||!e[E]?!1:(E==="root"?0:Math.max(0,Math.min(o-1,+e[E].lane||0)))===y);if(!w.length)return null;let g=1/0,x=-1/0;for(let E of w){let L=l(E),P=Ko(e,E),C=i?L.h/2+(P?10:0):L.w/2+(P?16:0),m=t[E][i?"y":"x"];g=Math.min(g,m-C),x=Math.max(x,m+C)}return{lo:g-40,hi:x+40}}),f=null;d.forEach((p,y)=>{if(!p){let g=f?f.hi:0;d[y]={lo:g,hi:g+u}}let w=d[y];if(w.hi-w.lo<u){let g=(w.lo+w.hi)/2;w.lo=g-u/2,w.hi=g+u/2}f=w});for(let p=0;p+1<d.length;p++)if(d[p].hi>d[p+1].lo){let y=(d[p].hi+d[p+1].lo)/2;d[p].hi=y,d[p+1].lo=y}return d}function Zn(e){return[...String(e||"").matchAll(/[ML]\s*([-\d.e]+)\s+([-\d.e]+)/g)].map(t=>({x:+t[1],y:+t[2]}))}function Ig(e,t){for(let n=e.length-1;n>0;n--){let o=e[n-1],i=e[n];if(t?Math.abs(o.y-i.y)<.5&&Math.abs(o.x-i.x)>1:Math.abs(o.x-i.x)<.5&&Math.abs(o.y-i.y)>1)return{x:(o.x+i.x)/2,y:(o.y+i.y)/2}}return null}function Og(e,t,n,o,i,l){if(!e[l]||!n[l])return null;let u=t==="swimlaneH",d=u?"x":"y",f=(o||[]).filter(C=>Dg(e,n,C,u)),p={drawn:[],faceUse:{},exitPlan:Lg(e,n,o,u?"y":"x")},y=si(e,n,f,i,0,0,u,p),w=[];for(let C of y)for(let m of C.branches)m.ed.to===l&&w.push(Zn(m.d));let g=w.filter(C=>C.length>=2),x=g.find(C=>C.length===2),E=g.filter(C=>C[0][d]<n[l][d]).sort((C,m)=>m[0][d]-C[0][d])[0],L=x||E||g[0];if(!L)return null;let P=Ig(L,u);return P?{...P,route:L}:null}function Uc(e,t,n,o,i,l=0,u=0){let d=t==="swimlaneH",f=(o||[]).filter(v=>Dg(e,n,v,d)),p=new Set(f.map(v=>v.id)),y={drawn:[],faceUse:{},exitPlan:Lg(e,n,o,d?"y":"x")},w=si(e,n,f,i,l,u,d,y),g=[];for(let v of w)for(let O of v.branches)g.push({from:O.ed.from,to:O.ed.to,pts:Zn(O.d)});let x=v=>({...n[v],...i(v),kind:v==="root"?"":e[v]?.kind,text:e[v]?.text}),E=d?"x":"y",L=(v,O,S)=>{let M=Zn(S).map(_=>d?{x:_.y-u,y:_.x-l}:{x:_.x-l,y:_.y-u});for(let _=0;_+1<M.length;_++)y.drawn.push({a:M[_],b:M[_+1],from:v,to:O})},P=(v,O)=>{let S=Zn(v);for(let M=0;M+1<S.length;M++){let _=S[M],T=S[M+1];for(let B in n){if(B===O||!e[B])continue;let $=i(B),H=Ko(e,B),I=$.w/2+(H?16:0),W=$.h/2+(H?10:0),Y=n[B].x+l,oe=n[B].y+u;if(Math.max(_.x,T.x)>Y-I-2&&Math.min(_.x,T.x)<Y+I+2&&Math.max(_.y,T.y)>oe-W-2&&Math.min(_.y,T.y)<oe+W+2)return!0}}return!1},C=[],m=[],b=(o||[]).filter(v=>!p.has(v.id)&&n[v.from]&&n[v.to]&&e[v.from]&&e[v.to]&&!(v.returnToTrunk&&!v.returnLoop&&(!v.trunkTo||!n[v.trunkTo]||!e[v.trunkTo])));b.sort((v,O)=>(v.returnToTrunk?0:1)-(O.returnToTrunk?0:1));for(let v of b){if(v.returnToTrunk&&v.returnLoop){let M=S0(x(v.from),x(v.to),v.returnSide||1,l,u);L(v.from,v.to,M),C.push({ed:v,d:M,isReturn:!0,loop:!0});continue}if(v.returnToTrunk&&v.trunkTo&&n[v.trunkTo]&&e[v.trunkTo]){let M=g.filter(W=>W.to===v.trunkTo&&W.pts.length>=2),_=M.find(W=>W.pts.length===2),T=M.filter(W=>W.pts[0][E]<n[v.trunkTo][E]+(E==="x"?l:u)).sort((W,Y)=>Y.pts[0][E]-W.pts[0][E])[0],B=_||T||M[0],$=B?Ig(B.pts,d):null;if($&&B){let W=d?"y":"x",Y=(()=>{for(let ee=B.pts.length-1;ee>0;ee--){let U=B.pts[ee-1],G=B.pts[ee];if(Math.abs(U[W]-G[W])<.5&&Math.abs(U[E]-G[E])>1)return[Math.min(U[E],G[E]),Math.max(U[E],G[E])]}return null})(),oe=x(v.from),ne=oe[W]+(W==="x"?l:u),V=(ee,U,G,Z)=>{let A=Math.min(G,Z),X=Math.max(G,Z);for(let me in n){if(me===v.from||!e[me])continue;let ue=i(me),Se=Ko(e,me),Ne=n[me][E]+(E==="x"?l:u),fe=n[me][W]+(W==="x"?l:u),xt=E==="y"?ue.h/2+(Se?10:0):ue.w/2+(Se?16:0),Ce=W==="x"?ue.w/2+(Se?16:0):ue.h/2+(Se?10:0);if(ee?Math.abs(U-fe)<Ce+4&&X>Ne-xt-4&&A<Ne+xt+4:Math.abs(U-Ne)<xt+4&&X>fe-Ce-4&&A<fe+Ce+4)return!0}return!1},pe=oe[E]+(E==="x"?l:u),he=ee=>!V(!1,ee,ne,$[W])&&!V(!0,ne,pe,ee),ae=ee=>m.some(U=>Math.abs(U[W]-$[W])<1&&Math.abs(U[E]-ee)<14),we=Math.min(ne,$[W]),_e=Math.max(ne,$[W]),te=ee=>[...g,...C.map(U=>({pts:Zn(U.d)}))].some(U=>U.pts.some((G,Z)=>{let A=U.pts[Z+1];return!A||Math.abs(G[E]-A[E])>.5||Math.abs(G[E]-ee)>=6?!1:Math.min(_e,Math.max(G[W],A[W]))-Math.max(we,Math.min(G[W],A[W]))>6}));if(Y&&(!he($[E])||ae($[E])||te($[E])))for(let ee=4;ee<=Y[1]-Y[0];ee+=4){let U=[$[E]-ee,$[E]+ee].find(G=>G>=Y[0]+8&&G<=Y[1]-8&&he(G)&&!ae(G)&&!te(G));if(U!==void 0){$={...$,[E]:U};break}}}$&&m.push($);let H=$?{x:$.x-l,y:$.y-u}:null,I=N0(x(v.from),x(v.to),x(v.trunkTo),Yc(e,n,t,o,v.trunkTo),l,u,d,H);if(H&&P(I,v.from)){let W="__return_junction__",Y=si({...e,[W]:{id:W,text:"",children:[],kind:"process"}},{...n,[W]:{x:H.x,y:H.y}},[{id:"__return__"+v.id,from:v.from,to:W}],ne=>ne===W?{w:2,h:2}:i(ne),l,u,d,y)[0],oe=Y&&Y.branches[0]&&Zn(Y.branches[0].d);if(oe&&oe.length>=2){let ne=oe[oe.length-1],V=oe[oe.length-2],pe=H.x+l,he=H.y+u;Math.abs(V.y-ne.y)<.5?(ne.x=pe,ne.y=he,V.y=he):(ne.x=pe,ne.y=he,V.x=pe);let ae=oe.map((we,_e)=>`${_e?"L":"M"} ${we.x} ${we.y}`).join(" ");P(ae,v.from)||(I=ae)}}L(v.from,"return:"+v.from,I),C.push({ed:v,d:I,isReturn:!0});continue}let O=si(e,n,[v],i,l,u,d,y)[0],S=O&&O.branches[0];S&&C.push({ed:v,d:[O.trunkD,S.d].filter(Boolean).join(" "),labelX:S.labelX,labelY:S.labelY})}return M0(e,n,i,l,u,w,C),{groups:w,others:C}}function M0(e,t,n,o,i,l,u){let p=Object.keys(t).filter(m=>e[m]).map(m=>{let b=n(m),v=Ko(e,m);return{x:t[m].x+o,y:t[m].y+i,hw:b.w/2+(v?16:0),hh:b.h/2+(v?10:0),dec:v}}),y=(m,b,v)=>{let O=Math.max(0,Math.abs(b-m.x)-26-2),S=Math.max(0,Math.abs(v-m.y)-22/2-2);return m.dec?O/m.hw+S/m.hh<1:O<m.hw&&S<m.hh},w=[];for(let m of l)for(let b of m.branches)w.push({obj:b,ed:b.ed,pts:Zn(b.d)});for(let m of u)w.push({obj:m,ed:m.ed,pts:Zn(m.d)});let g=(m,b,v,O)=>{for(let S=0;S+1<m.length;S++){let M=m[S],_=m[S+1];if(Math.max(M.x,_.x)>b-52/2-O&&Math.min(M.x,_.x)<b+52/2+O&&Math.max(M.y,_.y)>v-22/2-O&&Math.min(M.y,_.y)<v+22/2+O)return!0}return!1},x=(m,b)=>{for(let v=0;v+1<m.length;v++){let O=m[v],S=m[v+1];if(b.x>=Math.min(O.x,S.x)-.5&&b.x<=Math.max(O.x,S.x)+.5&&b.y>=Math.min(O.y,S.y)-.5&&b.y<=Math.max(O.y,S.y)+.5)return!0}return!1},E=(m,b)=>{let v=b;for(let O=0;O+1<m.length;O++){let S=m[O],M=m[O+1],_=Math.abs(S.x-M.x)+Math.abs(S.y-M.y);if(v<=_||O+2===m.length){let T=Math.min(v,_),B=Math.sign(M.x-S.x),$=Math.sign(M.y-S.y);return{x:S.x+B*T,y:S.y+$*T,horiz:Math.abs(S.y-M.y)<.5}}v-=_}return null},L=m=>m.slice(1).reduce((b,v,O)=>b+Math.abs(v.x-m[O].x)+Math.abs(v.y-m[O].y),0),P=[],C=(m,b,v)=>{let O=0;for(let S of p)y(S,b,v)&&(O+=100);for(let S of P)Math.abs(b-S.x)<56&&Math.abs(v-S.y)<26&&(O+=50);for(let S of w)S!==m&&S.pts.length&&g(S.pts,b,v,2)&&(O+=10);return g(m.pts,b,v,1)&&(O+=10),O};for(let m of w){if(!m.ed?.label||m.pts.length<2)continue;let b=m.pts[0],v=w.filter($=>$!==m&&$.pts.length&&Math.abs($.pts[0].x-b.x)<1&&Math.abs($.pts[0].y-b.y)<1),O=L(m.pts),S=0;if(v.length)for(;S+4<O;){let $=E(m.pts,S+4);if(!$||!v.some(H=>x(H.pts,$)))break;S+=4}let M=[];!v.length&&m.obj.labelX!==void 0&&M.push({x:m.obj.labelX,y:m.obj.labelY});{let $=E(m.pts,Math.min(S+14,O/2));$&&($.horiz?M.push({x:$.x+Math.sign(m.pts[1].x-m.pts[0].x)*(52/2-8),y:$.y-(22/2+5)},{x:$.x+Math.sign(m.pts[1].x-m.pts[0].x)*(52/2-8),y:$.y+(22/2+5)}):M.push({x:$.x+(52/2+6),y:$.y+Math.sign(m.pts[1].y-m.pts[0].y)*(22/2-6)},{x:$.x-(52/2+6),y:$.y+Math.sign(m.pts[1].y-m.pts[0].y)*(22/2-6)}))}let _=[24,34,46,60,78,100,126,156];for(let $=180;S+$<O-12;$+=24)_.push($);for(let $ of _){let H=Math.min(S+$,Math.max(S+8,O-12)),I=E(m.pts,H);I&&(I.horiz?M.push({x:I.x,y:I.y-(22/2+5)},{x:I.x,y:I.y+(22/2+5)}):M.push({x:I.x+(52/2+6),y:I.y},{x:I.x-(52/2+6),y:I.y}))}for(let $ of[30,46,60]){let H=E(m.pts,Math.min(S+$,Math.max(S+8,O-12)));H&&M.push({x:H.x,y:H.y,onLine:!0})}let T=null,B=1/0;for(let $ of M){let H=C(m,$.x,$.y);if(H<B&&(T=$,B=H),H===0)break}T&&(m.obj.labelX=T.x,m.obj.labelY=T.y,P.push(T))}}function Ca(e,t,n,o,i=0,l=0,u=0){let d=n.x+i,f=n.y+l,p=o.x+i,y=o.y+l,w=(x,E)=>{if(!x.w||!x.h)return{x:x.x+i,y:x.y+l};let L=E.x-x.x,P=E.y-x.y;if(!L&&!P)return{x:x.x+i,y:x.y+l};let C=Math.abs(L)/Math.max(1,x.w/2),m=Math.abs(P)/Math.max(1,x.h/2),b=Math.max(C,m);return{x:x.x+L/b+i,y:x.y+P/b+l}};if((e==="right"||e==="bidir")&&n.w&&o.w){let x=o.x>=n.x?1:-1;if(d=n.x+x*n.w/2+i,f=n.y+l,p=o.x-x*o.w/2+i,y=o.y+l,t==="straight")return`M ${d} ${f} L ${p} ${y}`;let E=(d+p)/2;return`M ${d} ${f} C ${E} ${f}, ${E} ${y}, ${p} ${y}`}if(e!=="fishbone"&&e!=="mandala"){let x=w(n,o),E=w(o,n);d=x.x,f=x.y,p=E.x,y=E.y}if(e==="fishbone"){if(u===1)return`M ${p} ${y} L ${p+Wo.BONE_DX} ${l}`;if(u===2){let x=f-l,E=y-l,L=x?d+Wo.BONE_DX*(1-E/x):d;return`M ${p} ${y} L ${L} ${y}`}return u>=3&&u%2===1?`M ${p} ${y} L ${p+Wo.DIAG*Math.abs(f-y)} ${f}`:u>=4?`M ${p} ${y} L ${d+Wo.DIAG*Math.abs(y-f)} ${y}`:`M ${d} ${f} L ${p} ${y}`}if(e==="logic"){let x=p>=d?1:-1,E=Math.abs(p-d),L=d+x*Math.min(92,Math.max(38,E*.38));return`M ${d} ${f} L ${L} ${f} L ${L} ${y} L ${p} ${y}`}if(e==="org"){let x=y>=f?1:-1,E=Math.abs(y-f),L=f+x*Math.min(86,Math.max(30,E*.46));return`M ${d} ${f} L ${d} ${L} L ${p} ${L} L ${p} ${y}`}if(e==="flowchart"||e==="swimlaneH"||e==="swimlaneV"){let x=n.kind==="decision",E=o.kind==="decision",L={x:n.x+i,y:n.y+l,hw:(n.w||0)/2+(x?16:0),hh:(n.h||0)/2+(x?10:0)},P={x:o.x+i,y:o.y+l,hw:(o.w||0)/2+(E?16:0),hh:(o.h||0)/2+(E?10:0)},C=P.y>=L.y-8?1:-1,m=P.x-L.x,b=m<0?-1:1,v=L.y+C*L.hh,O=P.y-C*P.hh;if(Math.abs(m)<=12&&C*(O-v)>=8)return`M ${L.x} ${v} L ${P.x} ${O}`;let S=[];if(Math.abs(m)>L.hw+12&&C*(O-L.y)>=12){let $=L.x+b*L.hw;S.push({len:Math.abs(P.x-$)+Math.abs(O-L.y),d:`M ${$} ${L.y} L ${P.x} ${L.y} L ${P.x} ${O}`})}if(Math.abs(m)>P.hw+12&&C*(P.y-v)>=12){let $=P.x-b*P.hw;S.push({len:Math.abs(P.y-v)+Math.abs($-L.x),d:`M ${L.x} ${v} L ${L.x} ${P.y} L ${$} ${P.y}`})}if(S.length)return S.sort(($,H)=>$.len-H.len)[0].d;let M=L.x+b*L.hw,_=P.x-b*P.hw;if(b*(_-M)>=24){let $=(M+_)/2;return`M ${M} ${L.y} L ${$} ${L.y} L ${$} ${P.y} L ${_} ${P.y}`}let T=P.y+C*P.hh,B=C>0?Math.max(v,T)+22:Math.min(v,T)-22;return`M ${L.x} ${v} L ${L.x} ${B} L ${P.x} ${B} L ${P.x} ${T}`}if(e==="mandala"||t==="straight")return`M ${d} ${f} L ${p} ${y}`;if(Math.abs(y-f)>Math.abs(p-d)){let x=(f+y)/2;return`M ${d} ${f} C ${d} ${x}, ${p} ${x}, ${p} ${y}`}let g=(d+p)/2;return`M ${d} ${f} C ${g} ${f}, ${g} ${y}, ${p} ${y}`}function Wc(e,t,n=0,o=0){if(t.y>=e.y-8){let u=e.x+n,d=e.y+(e.h||0)/2+o,f=t.x+n,p=f<u?-1:1;return Math.abs(f-u)<1?{x:u+28,y:d+18}:{x:u+p*36,y:d+18}}let l=t.x<e.x?-1:1;return e.kind==="decision"?{x:e.x+l*((e.w||0)/2+16)+n+l*40,y:e.y+o-14}:{x:e.x+n+34,y:e.y-(e.h||0)/2+o-18}}function Kc(e,t=null,n=!1){if(n){let l=e.x-(e.w||0)/2-(e.kind==="decision"?16:0),u=t?t.x+(t.w||0)/2+(t.kind==="decision"?16:0):l-56;if(l-u<24&&(u=l-56),t&&Math.abs(t.y-e.y)>1){let d=Math.max(1,l-u),f=u+Math.max(30,Math.min(90,d*.44));return f=Math.min(f,l-Math.min(20,d*.25)),f<=u&&(f=(u+l)/2),{x:(f+l)/2,y:e.y}}return{x:(u+l)/2,y:e.y}}let o=e.y-(e.h||0)/2-(e.kind==="decision"?10:0),i=t?t.y+(t.h||0)/2+(t.kind==="decision"?10:0):o-56;if(o-i<24&&(i=o-56),t&&Math.abs(t.x-e.x)>1){let l=Math.max(1,o-i),u=i+Math.max(30,Math.min(90,l*.44));return u=Math.min(u,o-Math.min(20,l*.25)),u<=i&&(u=(i+o)/2),{x:e.x,y:(u+o)/2}}return{x:e.x,y:(i+o)/2}}function N0(e,t,n,o=null,i=0,l=0,u=!1,d=null){let f=d||Kc(n,o,u),p=f.x+i,y=f.y+l;if(u){let P=e.y>=f.y?1:-1,C=e.x+i;if(Math.abs(C-p)<6){let O=e.y-P*((e.h||0)/2)+l;return`M ${C} ${O} L ${p} ${y}`}let m=(e.w||0)/2+(e.kind==="decision"?16:0);if(Math.abs(C-p)>m+12){let O=C+(p<C?-1:1)*m,S=e.y+l;return`M ${O} ${S} L ${p} ${S} L ${p} ${y}`}let b=e.y-P*((e.h||0)/2+(e.kind==="decision"?10:0))+l,v=b-P*28;return`M ${C} ${b} L ${C} ${v} L ${p} ${v} L ${p} ${y}`}let w=e.x>=f.x?1:-1,g=e.y+l;if(Math.abs(g-y)<6)return`M ${e.x-w*((e.w||0)/2)+i} ${g} L ${p} ${y}`;let x=g>y,E=g+(x?-1:1)*((e.h||0)/2+(e.kind==="decision"?10:0)),L=e.x+i;return`M ${L} ${E} L ${L} ${y} L ${p} ${y}`}function Yc(e,t,n,o,i){if(!e[i]||!t[i])return null;let l=n==="swimlaneH",u=n==="swimlaneH"||n==="swimlaneV"?1/0:76,d=null;for(let f of o||[]){if(!f?.tree||f.to!==i||f.returnToTrunk)continue;let p=f.from;if(!(!e[p]||!t[p]))if(l){if(Math.abs(t[p].y-t[i].y)>u||t[p].x>=t[i].x)continue;(!d||t[p].x>t[d].x)&&(d=p)}else{if(Math.abs(t[p].x-t[i].x)>u||t[p].y>=t[i].y)continue;(!d||t[p].y>t[d].y)&&(d=p)}}return d?{...t[d],...Je(n||"flowchart",e[d],d==="root"),kind:d==="root"?"":e[d]?.kind}:null}function S0(e,t,n=0,o=0,i=0){let l=n<0?-1:1,u=e.kind==="decision"?16:0,d=e.x+l*((e.w||0)/2+u)+o,f=e.y+i,p=t.x+l*((t.w||0)/2)+o,y=t.y+i,w=96,g=l>0?Math.max(e.x+(e.w||0)/2+u+w,t.x+(t.w||0)/2+w)+o:Math.min(e.x-(e.w||0)/2-u-w,t.x-(t.w||0)/2-w)+o;return`M ${d} ${f} L ${g} ${f} L ${g} ${y} L ${p} ${y}`}function $0(e,t,n=0,o=0,i=0){let l=n<0?-1:1;return{x:t.x+l*((t.w||0)/2+38)+o,y:t.y-14+i}}function li(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function T0(e,t,n,o,i,l,u){return e==="decision"?`<polygon points="${t},${n-i/2-10} ${t+o/2+16},${n} ${t},${n+i/2+10} ${t-o/2-16},${n}" fill="${l}" stroke="${u}" stroke-width="2"/>`:e==="start"||e==="end"?`<rect x="${t-o/2}" y="${n-i/2}" width="${o}" height="${i}" rx="${i/2}" fill="${l}" stroke="${u}" stroke-width="2"/>`:e==="document"?`<path d="M${t-o/2},${n-i/2} H${t+o/2} V${n+i/2-10} Q${t+o/4},${n+i/2+8} ${t},${n+i/2-2} Q${t-o/4},${n+i/2-12} ${t-o/2},${n+i/2-2} Z" fill="${l}" stroke="${u}" stroke-width="2"/>`:e==="data"?`<polygon points="${t-o/2+16},${n-i/2} ${t+o/2},${n-i/2} ${t+o/2-16},${n+i/2} ${t-o/2},${n+i/2}" fill="${l}" stroke="${u}" stroke-width="2"/>`:e==="wait"?`<polygon points="${t-o/2+18},${n-i/2} ${t+o/2-18},${n-i/2} ${t+o/2},${n} ${t+o/2-18},${n+i/2} ${t-o/2+18},${n+i/2} ${t-o/2},${n}" fill="${l}" stroke="${u}" stroke-width="2"/>`:e==="return"?`<polygon points="${t-o/2},${n} ${t-o/2+24},${n-i/2} ${t+o/2},${n-i/2} ${t+o/2},${n+i/2} ${t-o/2+24},${n+i/2}" fill="${l}" stroke="${u}" stroke-width="2"/>`:e==="approval"?`<rect x="${t-o/2}" y="${n-i/2}" width="${o}" height="${i}" rx="6" fill="${l}" stroke="${u}" stroke-width="2"/><line x1="${t-o/2+10}" y1="${n-i/2+8}" x2="${t+o/2-10}" y2="${n-i/2+8}" stroke="${u}" stroke-width="1.5" opacity="0.45"/>`:e==="deliverable"?`<rect x="${t-o/2}" y="${n-i/2}" width="${o}" height="${i}" rx="4" fill="${l}" stroke="${u}" stroke-width="2"/><path d="M${t+o/2-16},${n-i/2} V${n-i/2+16} H${t+o/2}" fill="none" stroke="${u}" stroke-width="1.5" opacity="0.55"/>`:`<rect x="${t-o/2}" y="${n-i/2}" width="${o}" height="${i}" rx="${e==="check"?4:8}" fill="${l}" stroke="${u}" stroke-width="2"/>`}function Vc_orig(e,t=[]){let n=[],o=new Set;function i(d){if(!e[d.from]||!e[d.to]||d.from===d.to)return;let f=`${d.from}->${d.to}`;o.has(f)||(o.add(f),n.push(d))}(t||[]).forEach(d=>i(d));let l=new Set((t||[]).filter(d=>d?.returnToTrunk).map(d=>d.from));function u(d){let f=ke(e,d);if(!f.length)return[d];if(!xo(e[d])){let y=[d];return f.forEach(w=>{y.forEach(g=>i({id:`tree:${g}:${w}`,from:g,to:w,label:"",tree:!0})),y=u(w)}),y}let p=[];return f.forEach(y=>{i({id:`tree:${d}:${y}`,from:d,to:y,label:"",tree:!0}),p=p.concat(u(y).filter(w=>!l.has(w)))}),p.length?p:[d]}return u("root"),n}function Gc(e,t,n){let o=Object.keys(t).filter(b=>e.nodes[b]),i=1/0,l=1/0,u=-1/0,d=-1/0;for(let b of o){let{w:v,h:O}=Je(e.layout,e.nodes[b],b==="root");i=Math.min(i,t[b].x-v/2),u=Math.max(u,t[b].x+v/2),l=Math.min(l,t[b].y-O/2),d=Math.max(d,t[b].y+O/2)}let f=e.layout==="mandala";f&&(i=Math.min(i,-4.5*Ve.CW),u=Math.max(u,4.5*Ve.CW),l=Math.min(l,-4.5*Ve.CH),d=Math.max(d,4.5*Ve.CH));let p=60,y=Math.ceil(u-i+p*2),w=Math.ceil(d-l+p*2),g=-i+p,x=-l+p,E=e.layout==="fishbone",L=e.layout==="flowchart"||e.layout==="swimlaneH"||e.layout==="swimlaneV",P="",C="";if(f){let b=zc(e.nodes,n);for(let v of b.cells)P+=`<rect x="${v.x+g}" y="${v.y+x}" width="${v.w}" height="${v.h}" fill="${v.fill||"#ffffff"}" fill-opacity="${v.fill?.14:1}" stroke="#cbd5e1" stroke-width="1"/>`;for(let v of b.blocks)P+=`<rect x="${v.x+g}" y="${v.y+x}" width="${v.w}" height="${v.h}" fill="none" stroke="#64748b" stroke-width="2"/>`;for(let v of b.echoes){P+=`<rect x="${v.x-Ve.CW/2+4+g}" y="${v.y-Ve.CH/2+4+x}" width="${Ve.CW-8}" height="${Ve.CH-8}" rx="3" fill="${v.fill}" fill-opacity="0.25"/>`;let O=ri(v.text,12,Ve.CW-22).slice(0,3);O.forEach((S,M)=>{P+=`<text x="${v.x+g}" y="${v.y+x+(M-(O.length-1)/2)*15}" text-anchor="middle" dominant-baseline="middle" font-family="'Hiragino Sans','Yu Gothic',Meiryo,sans-serif" font-size="12" fill="#1e293b">${li(S)}</text>`})}}if(E&&t.root){let b=ke(e.nodes,"root").filter(M=>t[M]).map(M=>t[M].x+Wo.BONE_DX),v=t.root.y+x,O=(b.length?Math.min(...b):t.root.x-400)-90+g,S=t.root.x-Je(e.layout,e.nodes.root,!0).w/2+g-2;P+=`<line x1="${O}" y1="${v}" x2="${S-12}" y2="${v}" stroke="#475569" stroke-width="5"/><polygon points="${S},${v} ${S-16},${v-8} ${S-16},${v+8}" fill="#475569"/>`}if((e.layout==="swimlaneH"||e.layout==="swimlaneV")&&o.length){let b=e.flowLanes&&e.flowLanes.length?e.flowLanes:["担当A","担当B","担当C"],v=o.map($=>t[$].x+g),O=o.map($=>t[$].y+x),S=Math.min(...v)-180,M=Math.max(...v)+180,_=Math.min(...O)-130,T=Math.max(...O)+130,B=Hc(e.nodes,t,o,b.length,e.layout==="swimlaneH",$=>Je(e.layout,e.nodes[$],$==="root"));b.forEach(($,H)=>{let I=H%2?"#e0f2fe":"#f1f5f9",W=B[H];e.layout==="swimlaneH"?P+=`<rect x="${S}" y="${W.lo+x}" width="${Math.max(900,M-S)}" height="${W.hi-W.lo}" fill="${I}" opacity="0.72" stroke="#cbd5e1"/><text x="${S+16}" y="${W.lo+x+28}" font-family="sans-serif" font-size="12" font-weight="700" fill="#64748b">${li($)}</text>`:P+=`<rect x="${W.lo+g}" y="${_}" width="${W.hi-W.lo}" height="${Math.max(720,T-_)}" fill="${I}" opacity="0.72" stroke="#cbd5e1"/><text x="${W.lo+g+24}" y="${_+28}" font-family="sans-serif" font-size="12" font-weight="700" fill="#64748b">${li($)}</text>`})}if(L){let b=Vc(e.nodes,e.flowEdges||[]),v=M=>Je(e.layout,e.nodes[M],M==="root"),O=Uc(e.nodes,e.layout,t,b,v,g,x),S=(M,_,T)=>`<g><rect x="${M-26}" y="${_-11}" width="52" height="22" rx="6" fill="#ffffff" stroke="#cbd5e1"/><text x="${M}" y="${_}" text-anchor="middle" dominant-baseline="central" font-family="sans-serif" font-size="11" fill="#1e293b">${li(T)}</text></g>`;for(let M of O.groups){M.trunkD&&(P+=`<path d="${M.trunkD}" fill="none" stroke="#334155" stroke-width="2" opacity="0.58" stroke-linecap="butt" stroke-linejoin="miter" shape-rendering="crispEdges"/>`);for(let _ of M.branches){let T=kn(e.nodes[_.ed.to],n);P+=`<path d="${_.d}" fill="none" stroke="${T}" stroke-width="2" opacity="0.58" stroke-linecap="butt" stroke-linejoin="miter" shape-rendering="crispEdges" marker-end="url(#flow-arrow)"/>`,_.ed.label&&(P+=S(_.labelX,_.labelY,_.ed.label))}}for(let M of O.others){let _=M.ed,T=M.isReturn||t[_.to][e.layout==="swimlaneH"?"x":"y"]<t[_.from][e.layout==="swimlaneH"?"x":"y"]-4;if(P+=`<path d="${M.d}" fill="none" stroke="#334155" stroke-width="2.6" opacity="0.82"${T?' stroke-dasharray="9 5"':""} marker-end="url(#flow-arrow)"/>`,_.label){let B={...t[_.from],...v(_.from),kind:_.from==="root"?"":e.nodes[_.from]?.kind},$={...t[_.to],...v(_.to),kind:_.to==="root"?"":e.nodes[_.to]?.kind},H=M.labelX!==void 0?{x:M.labelX,y:M.labelY}:M.loop?$0(B,$,_.returnSide||1,g,x):Wc(B,$,g,x);P+=S(H.x,H.y,_.label)}}}if(e.layout==="logic")for(let b of Bc(e.nodes,t,void 0,g,x))P+=`<path d="${b.d}" fill="none" stroke="#334155" stroke-width="1.45" opacity="0.92" stroke-linecap="butt" stroke-linejoin="miter" shape-rendering="crispEdges"/>`;if(e.layout==="org")for(let b of jc(e.nodes,t,void 0,g,x))P+=`<path d="${b.d}" fill="none" stroke="#334155" stroke-width="1.45" opacity="0.82" stroke-linecap="butt" stroke-linejoin="miter" shape-rendering="crispEdges"/>`;for(let b of o){let v=e.nodes[b];if(!f&&!L&&e.layout!=="logic"&&e.layout!=="org")for(let ae of ke(e.nodes,b)){if(!t[ae])continue;let we=e.layout==="logic"?"#334155":kn(e.nodes[ae],n),_e=n[ae]?n[ae].depth:0,te=Ca(e.layout,e.lineStyle,{...t[b],...Je(e.layout,e.nodes[b],b==="root")},{...t[ae],...Je(e.layout,e.nodes[ae],ae==="root")},g,x,_e),ee=E?' marker-end="url(#fb-arrow)"':e.layout==="flowchart"||e.layout==="swimlaneH"||e.layout==="swimlaneV"?' marker-end="url(#flow-arrow)"':"";P+=`<path d="${te}" fill="none" stroke="${we}" stroke-width="${e.layout==="logic"?1.4:E&&_e===1?3:2}" opacity="${e.layout==="logic"||E?.9:.55}"${ee}/>`}let{w:O,h:S,hasMeta:M,lines:_,lineH:T,fs:B}=Je(e.layout,v,b==="root");f&&(O=Ve.CW-8,S=Ve.CH-8,{lines:_,fs:B,lineH:T}=Fc(v));let $=kn(v,n),H=t[b].x+g,I=t[b].y+x,W=b==="root",Y=["flowchart","swimlaneH","swimlaneV"].includes(e.layout)&&!W?v.kind||"process":"",oe=W?$:"#ffffff",ne=W?"#ffffff":"#1e293b",V=I-(_.length-1)*T/2+(M?-6:0),pe="";_.forEach((ae,we)=>{pe+=`<text x="${H}" y="${V+we*T}" text-anchor="middle" dominant-baseline="middle" font-family="'Hiragino Sans','Yu Gothic',Meiryo,sans-serif" font-size="${B}" fill="${e.layout==="logic"?ne:W?"#fff":"#1e293b"}"${e.layout==="logic"?` font-weight="${W?700:600}"`:""}${v.checked?' text-decoration="line-through" opacity="0.6"':""}>${li(ae)}</text>`});let he=Y?T0(Y,H,I,O,S,"#ffffff",$):`<rect x="${H-O/2}" y="${I-S/2}" width="${O}" height="${S}" rx="${e.layout==="logic"||f?3:10}" fill="${e.layout==="logic"?oe:W||f?$:"#ffffff"}"${!W&&f?' fill-opacity="0.15"':""} stroke="${$}" stroke-width="${e.layout==="logic"?1.8:2}"/>`;if(C+=`<g>
${he}${pe}`,M){let ae=[];v.kind&&v.kind!=="memo"&&ae.push(un[v.kind]||v.kind),v.status&&v.status!=="none"&&v.status!=="done"&&ae.push(Pn[v.status]||v.status),v.checked&&ae.push("✓"),v.priority!=="medium"&&ae.push(Jn[v.priority]),v.dueDate&&ae.push(v.dueDate.slice(5).replace("-","/")),v.assignee&&ae.push(`担当:${v.assignee}`),(v.kpiTarget||v.kpiCurrent)&&ae.push("KPI"),v.memo&&ae.push("メモ"),v.url&&ae.push("URL"),C+=`<text x="${H}" y="${I+S/2-10}" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#64748b">${li(ae.join(" · "))}</text>`}C+="</g>"}let m=E?'<defs><marker id="fb-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#475569"/></marker></defs>':e.layout==="flowchart"||e.layout==="swimlaneH"||e.layout==="swimlaneV"?'<defs><marker id="flow-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#64748b"/></marker></defs>':"";return`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${y}" height="${w}" viewBox="0 0 ${y} ${w}">
${m}<rect width="${y}" height="${w}" fill="#f8fafc"/>
${P}
${C}
</svg>`}function Be(e,...t){for(let n=t.length-2;n>=0;n--)t[n].children=[...t[n].children||[],t[n+1]];return h(e,{kind:"memo"},t[0])}var Xc=["会議・対話","計画・推進","課題・原因分析","数字・評価","調査・情報整理","発想・企画","顧客・市場理解","業務・運用改善","学習・知識整理","目標・成長"],Qc=["会議前","会議記録","意思決定","計画立案","タスク分解","問題発見","原因分析","リスク管理","数値管理","振り返り","情報整理","比較検討","アイデア発散","企画立案","顧客理解","業務改善","学習計画","目標達成","習慣化","チェックリスト"],Yo=[{name:"会議メモ",cat:"会議・対話",layout:"radial",desc:"議題・決定事項・宿題を3階層で整理する汎用会議記録",tags:["会議記録","情報整理","タスク分解"],def:r("会議メモ",r("会議情報",r("日時"),r("参加者"),r("目的")),r("議題",r("議題: 何を決めるか"),r("議題: 何を共有するか")),r("決定事項",r("決定事項: 誰が何をいつまでに")),r("宿題 (TODO)",r("担当・期限")))},{name:"議題整理",cat:"会議・対話",layout:"right",desc:"会議の目的・議題・優先順位・着地点を構造化",tags:["会議前","意思決定","情報整理"],def:r("議題整理",r("会議の目的"),r("議題リスト",r("必須の議題"),r("時間があれば")),r("優先順位",r("最重要"),r("次点")),r("目指す着地点",r("決めること"),r("持ち帰ること")))},{name:"意思決定メモ",cat:"会議・対話",layout:"right",desc:"判断テーマ・選択肢・基準・結論・フォローを整理",tags:["意思決定","比較検討","会議記録"],def:r("意思決定メモ",r("判断テーマ"),r("選択肢",r("候補A: 何を選ぶか"),r("候補B: 何を選ぶか"),r("候補C: 何を選ぶか")),r("判断基準",r("コスト"),r("スピード"),r("リスク")),r("結論"),r("フォローアップ"))},{name:"1on1メモ",cat:"会議・対話",layout:"radial",desc:"本人状況・良かった点・課題・支援・約束を記録",tags:["会議記録","振り返り","目標達成"],def:r("1on1メモ",r("最近の状況",r("仕事"),r("コンディション")),r("良かった点"),r("課題・悩み"),r("必要な支援"),r("次回までの約束"))},{name:"面談記録",cat:"会議・対話",layout:"radial",desc:"面談概要・ヒアリング内容・評価・対応方針・次アクション",tags:["会議記録","顧客理解","情報整理"],def:r("面談記録",r("面談概要",r("日時・相手"),r("目的")),r("ヒアリング内容",r("事実"),r("本人の意向")),r("所感・評価"),r("対応方針"),r("次のアクション"))},{name:"プロジェクト計画",cat:"計画・推進",layout:"right",desc:"スコープ・体制・マイルストーン・リスク管理を定義",tags:["計画立案","タスク分解","リスク管理"],def:r("プロジェクト計画",r("目的・ゴール",r("背景"),r("成功基準")),r("スコープ",r("含む"),r("含まない")),r("マイルストーン",r("フェーズ1"),r("フェーズ2"),r("フェーズ3")),r("体制",r("役割分担"),r("意思決定者")),r("リスク管理",r("想定リスク"),r("対応策")))},{name:"週間計画",cat:"計画・推進",layout:"radial",desc:"今週の目標と曜日ごとのタスクを一望",tags:["計画立案","タスク分解","習慣化"],def:r("今週の計画",r("今週の目標"),r("月曜日"),r("火曜日"),r("水曜日"),r("木曜日"),r("金曜日"),r("週末"))},{name:"ロードマップ",cat:"計画・推進",layout:"logic",desc:"短期・中期・長期の施策を時間軸で整理",tags:["計画立案","目標達成","業務改善"],def:r("ロードマップ",r("短期 (〜3ヶ月)",r("短期施策: 何を実行するか"),r("短期施策: 何を検証するか")),r("中期 (〜1年)",r("中期施策: 何を育てるか"),r("中期施策: 何を仕組み化するか")),r("長期 (1年〜)",r("構想"),r("投資テーマ")))},{name:"タスク分解 (WBS)",cat:"計画・推進",layout:"org",desc:"成果物から作業を階層分解して抜け漏れ防止",tags:["タスク分解","計画立案","業務改善"],def:r("プロジェクト",r("成果物A",r("作業A-1"),r("作業A-2")),r("成果物B",r("作業B-1"),r("作業B-2")),r("成果物C",r("作業C-1")))},{name:"イベント企画",cat:"計画・推進",layout:"radial",desc:"コンセプトから会場・集客・当日運営までを網羅",tags:["企画立案","計画立案","タスク分解"],def:r("イベント企画",r("コンセプト",r("目的"),r("ターゲット")),r("コンテンツ",r("プログラム"),r("登壇者")),r("会場・日程"),r("集客",r("告知チャネル"),r("目標人数")),r("当日運営",r("役割分担"),r("タイムライン")),r("予算"))},{name:"問題解決",cat:"課題・原因分析",layout:"right",desc:"問題定義→原因→解決策→実行計画の王道フレーム",tags:["問題発見","原因分析","業務改善"],def:r("問題解決",r("問題の定義",r("現状"),r("あるべき姿"),r("ギャップ")),r("原因分析",r("直接原因"),r("根本原因")),r("解決策",r("短期案: すぐ試せること"),r("本命案: 効果が大きいこと")),r("実行計画",r("担当"),r("期限")),r("効果測定"))},{name:"なぜなぜ分析",cat:"課題・原因分析",layout:"logic",desc:"事実ベースでなぜを5回掘り下げ、根本原因と再発防止策に到達する",tags:["原因分析","問題発見","業務改善"],def:r("問題事象 (いつ・どこで・何が起きたか)",r("なぜ1: 直接の原因 (事実で書く)",r("なぜ2: なぜ1が起きた原因",r("なぜ3: なぜ2が起きた原因",r("なぜ4: なぜ3が起きた原因 (人でなく仕組みに目を向ける)",r("なぜ5: 根本原因",r("暫定対策 (すぐ止める処置)"),r("再発防止策 (仕組みで防ぐ)")))))),r("なぜ1: 別の直接原因 (要因が複数あれば並記)"))},{name:"なぜなぜ分析サンプル (測定待ち)",cat:"課題・原因分析",layout:"logic",desc:"店舗の測定待ちを例に、原因候補を3本に分岐→事実で枝を絞る→残った枝を真因まで深掘り→対策と検証までを示す記入例 (数値は架空)",tags:["原因分析","問題発見","業務改善"],def:h("土曜14〜16時、測定待ち15分超が3件 (目標10分以内)",{kind:"issue",memo:`【分岐をつくる3つのルール】
① 親の事象を具体的に説明する原因を並べる (最初は2〜3本で十分)。「接客が悪い」ではなく、いつ・何が・どれくらい・目標との差まで具体化する
② 同じ段には、親を直接説明する原因を置く (「育成が進んでいない」は「測定できる人が少ない」の先につながる枝)
③ 仮説と確認済みの原因を分け、各枝に確認方法を付ける。確認できないものは仮説として残す
【そのまま使える問いかけ】
何が・いつ・どれくらい起きたか / 直接の理由は？ほかにもあるか / それは確認できた事実か推測か / その理由が起きたのはなぜか / どこを変えれば次回の発生を減らせそうか
【深掘りを止めてよい基準】
原因を裏づける事実がある / 店舗またはSVが変えられる具体的な条件になっている / 担当・実施日・効果の確認日を決められる
【最初の30分】
事象の特定5分 → 原因候補10分 → 事実確認10分 → 打ち手と確認日5分。確認しきれない枝は、調べる担当と期限を残す
※数値・確認結果は架空のサンプル`},h("A: 測定依頼が短時間に集中した",{kind:"hypothesis",memo:"確かめる事実: 15分ごとの測定受付件数"},h("事実: 受付は毎時8件程度。比較日と同程度で、短時間への集中なし",{kind:"data"},h("✕ 今回の主因から外す",{color:"#64748b",memo:"閉じた枝も消さずに残すと「検討済み」の記録になる"}))),h("B: 測定に入る人数が少なかった",{kind:"cause",memo:`確かめる事実: 当該時間の出勤者・習得状況・担当配置
「人数が足りない」と「測定に入る人数が足りない」は違う`},h("事実: 測定可能者3名のうち、測定していたのは1名。他2名は加工・調整を担当",{kind:"data",memo:"毎時8件の依頼に対し、1人で1件10分なら処理できるのは毎時6件。待ちが増える状況"}),h("なぜ? 他の測定可能者が応援に入らなかった",{kind:"cause",memo:`事実: 待ちが増えたことを知らなかった人と、知っていても加工を続けた人がいた
「応援に入らなかった」は途中の原因。把握・判断・行動するための条件まで掘る`},h("なぜ? 待ちの増加が担当間で共有されなかった",{kind:"cause",memo:"事実: 待ちを確認・共有する担当が決まっていなかった"},h("★真因1: 待ちを確認・共有する担当とタイミングが未設定",{kind:"cause",color:"#ef4444",memo:"通常時の担当配置は決めていたが、混雑時に配置を切り替える運用を決めていなかった"},h("対策: 測定待ちが2組になった時点で、フロア責任者が待ち組数と最長待ち時間を共有",{kind:"action",assignee:"当日のフロア責任者",memo:`完了条件: 待ち組数と最長待ち時間を共有する
※「2組」は試行用の仮設定。店舗の設備・人数・納期に合わせて調整`}))),h("なぜ? 待ちを知っていても加工・調整を優先した",{kind:"cause",memo:"事実: 当日中でよい加工を中断して測定へ入ってよいか判断できなかった"},h("★真因2: 応援に切り替える条件と業務の優先順位が未設定",{kind:"cause",color:"#ef4444",memo:"店舗の役割表には通常の担当だけがあり、混雑時の確認・応援・優先順位が定められていなかった"},h("対策: 待ちの共有時に、事前に指定した応援担当が目安3分以内に測定へ入る",{kind:"action",assignee:"事前に指定した応援担当",memo:"※「3分」は試行用の仮設定"}),h("対策: 中断できる業務 (納期に余裕のある加工など) と引継ぎ方法を役割表に記載",{kind:"action",assignee:"店長",memo:"期限: 次の土曜日まで"}))))),h("C: 1件の測定時間が長かった",{kind:"hypothesis",memo:"確かめる事実: 測定所要時間・再測定の件数と理由"},h("事実: 平均10分程度で比較日と同程度。再測定の増加もなし",{kind:"data"},h("✕ 今回の主因から外す",{color:"#64748b"}))),h("検証: 次の土日2回で効果を確認",{kind:"kpi",assignee:"店長",color:"#3b82f6",memo:`確認すること: 15分超の件数 / 応援開始までの時間 / 加工納期の遅れ
翌週のエリアMTGでSVへ報告。改善しなければ原因の見立てを再確認する`}))},{name:"なぜなぜ分析サンプル (売上未達)",cat:"課題・原因分析",layout:"logic",desc:"メガネ店の売上未達を例に、発生原因 (客数・客単価) と流出原因 (なぜ気づけなかったか) に分けて、真因と対策まで掘る記入例 (数値は架空)",tags:["原因分析","数値管理","振り返り"],def:h("A店 9月売上が目標比88%",{kind:"issue",memo:`【分岐のコツ】
・観点を決めて漏れを防ぐ: 4M (人・設備・方法・材料)＋環境、または「発生原因 (なぜ起きた)」と「流出原因 (なぜ防げなかった・気づけなかった)」の2系統に最初から分ける
・1つの箱に1つの原因 (「AとBができていない」は2つの枝に分ける)
・事実で枝を残す: 推測の枝は「要確認」として置き、データや現場確認で裏づけが取れた枝だけ深掘りする
・各段で「他に原因はないか？」を問う。全部を同じ深さで掘らず、影響の大きい枝から掘る
・逆読みで確認: 下から「だから〜」と読み上げて、上の事象に論理的につながるか
【止めどころ】
具体的な対策が打てるレベル。「本人の意識が低い」「新人のスキル不足」で止まったら、「なぜその状態を仕組みで防げなかったか」まで掘る
【真因が複数あるとき】
売上への影響の大きさと、すぐ着手できるかで2〜3個に絞る。複数の枝が同じ根っこ (例: 基準や情報を共有する仕組みがない) に行き着いたら、そこが最優先
※数値は架空のサンプル`},h("① 客数が減った (前年比95%)",{kind:"cause"},h("検査予約の取りこぼしが増えた",{kind:"cause"},h("土日の待ち時間が60分を超え、来店客が帰ってしまった",{kind:"cause"},h("土日に検査できるスタッフが2名から1名に減った",{kind:"cause"},h("★真因A: シフト作成時に検査可能者数を確認するルールがない",{kind:"cause",color:"#ef4444"},h("対策: シフト表に「検査可能者数」の欄を追加し、土日は最低2名をルール化",{kind:"action"}))),h("1件あたりの検査時間が長くなった (要確認)",{kind:"hypothesis",memo:"確認: 検査所要時間の推移。確認できるまでは仮説として残し、調べる担当と期限を決める"})),h("電話予約に出られず取りこぼした (要確認)",{kind:"hypothesis",memo:"確認: 不在着信の件数と時間帯"})),h("リピート来店が減った (要確認)",{kind:"hypothesis",memo:"確認: 既存顧客の来店件数・定期点検の案内状況"}),h("新規来店が減った？",{kind:"hypothesis"},h("✕ 確認すると前年並み → この枝は閉じる",{color:"#64748b",memo:"閉じた枝も✕を付けて残すと「検討済み」の記録になる"}))),h("② 客単価が下がった (前年比93%)",{kind:"cause"},h("高単価レンズ (遠近・薄型) の販売比率が32%から24%に低下",{kind:"cause"},h("提案率が低い (入社1年未満のスタッフで特に低い)",{kind:"cause"},h("提案するかどうかが個人の判断に任されている",{kind:"cause"},h("検査結果から提案につなげる基準や標準トークがない",{kind:"cause"},h("★真因B: ベテランのやり方が言語化・共有されていない",{kind:"cause",color:"#ef4444",memo:"逆読み: やり方が共有されていない → だから基準がない → だから個人判断になる → だから提案率が下がる → だから単価が下がる → だから売上未達"},h("対策: ベテランの提案トークを聞き取ってマニュアル化し、ロープレで定着させる",{kind:"action"}))))))),h("③ 流出原因: なぜ月末まで気づけなかった？",{kind:"cause"},h("月次の売上しか見ておらず、途中で異変に気づけなかった",{kind:"cause"},h("★真因C: 客単価・提案率を週次で確認する仕組みがない",{kind:"cause",color:"#ef4444"},h("対策: 週次レビューに客単価と提案率を追加する",{kind:"action"}))),h("店舗から異変を報告する基準がない (要確認)",{kind:"hypothesis",memo:"エリア側の確認の仕組みと、店舗からの報告の仕組みの2方向から掘る"})))},{name:"なぜなぜ分析サンプル・フィッシュボーン (測定待ち)",cat:"課題・原因分析",layout:"fishbone",desc:"測定待ちの事例をフィッシュボーンで。大骨に原因候補3本、骨をたどって「なぜ」を掘り、事実で外した枝は✕、真因 (赤) の横に対策を置く記入例 (数値は架空)",tags:["原因分析","問題発見","業務改善"],def:h("測定待ち15分超が3件 (土曜14〜16時・目標10分以内)",{kind:"issue",memo:`【フィッシュボーン版の読み方】
頭 (右端) = 結果。大骨 = 最初の原因候補 (依頼量・対応人数・対応時間)、中骨 → 小骨 → 横骨 = 一段ずつの「なぜ」
【書き方のルール】
① 結果は、いつ・何が・どれくらい・目標との差まで具体的に書く
② 同じ骨に並べるのは、親の骨を直接説明する原因だけ (原因の原因は、その先の骨へ)
③ 仮説 (要確認) と、事実で確かめた原因を分ける。事実で外した枝は ✕ を付けて残す (検討済みの記録)
④ 真因 (赤) の横に対策・検証を並べる (編集パネルの「真因セット」と同じ形)
【深掘りを止めてよい基準】
原因を裏づける事実がある / 店舗またはSVが変えられる具体的な条件になっている / 担当・実施日・効果の確認日を決められる
※数値・確認結果は架空のサンプル。同じ事例のロジックツリー版は「なぜなぜ分析サンプル (測定待ち)」`},h("A: 測定依頼の集中",{kind:"hypothesis",memo:"確かめる事実: 15分ごとの測定受付件数"},h("事実: 受付は毎時8件程度で比較日と同程度",{kind:"data"},h("✕ 今回の主因から外す",{color:"#64748b"}))),h("B: 測定に入る人数が少ない",{kind:"cause",memo:`確かめる事実: 当該時間の出勤者・習得状況・担当配置
「人数が足りない」と「測定に入る人数が足りない」は違う`},h("事実: 測定可能者3名のうち測定は1名",{kind:"data",memo:"他2名は加工・調整を担当。毎時8件の依頼に対し、1人で1件10分なら処理できるのは毎時6件"}),h("なぜ? 他の測定可能者が応援に入らなかった",{kind:"cause",memo:"事実: 待ちが増えたことを知らなかった人と、知っていても加工を続けた人がいた"},h("なぜ? 待ちの増加が共有されなかった",{kind:"cause",memo:"事実: 待ちを確認・共有する担当が決まっていなかった"},h("★真因1: 待ちを確認・共有する担当とタイミングが未設定",{kind:"cause",color:"#ef4444"}),h("対策: 待ち2組でフロア責任者が待ち組数と最長待ち時間を共有",{kind:"action",assignee:"当日のフロア責任者",memo:"※「2組」は試行用の仮設定"})),h("なぜ? 待ちを知っていても加工を優先した",{kind:"cause",memo:"事実: 当日中でよい加工を中断して測定へ入ってよいか判断できなかった"},h("★真因2: 応援に切り替える条件と業務の優先順位が未設定",{kind:"cause",color:"#ef4444"}),h("対策: 応援担当が目安3分以内に測定へ入る",{kind:"action",assignee:"事前に指定した応援担当",memo:"※「3分」は試行用の仮設定"}),h("対策: 中断できる業務と引継ぎ方法を役割表に記載",{kind:"action",assignee:"店長",memo:"期限: 次の土曜日まで"}))),h("検証: 次の土日2回で15分超の件数を確認",{kind:"kpi",assignee:"店長",color:"#3b82f6",memo:"応援開始までの時間・加工納期の遅れも確認し、翌週のエリアMTGでSVへ報告。改善しなければ原因の見立てを再確認する"})),h("C: 1件の測定時間が長い",{kind:"hypothesis",memo:"確かめる事実: 測定所要時間・再測定の件数と理由"},h("事実: 平均10分程度で比較日と同程度、再測定の増加なし",{kind:"data"},h("✕ 今回の主因から外す",{color:"#64748b"}))))},{name:"なぜなぜ分析サンプル・フィッシュボーン (売上未達)",cat:"課題・原因分析",layout:"fishbone",desc:"売上未達の事例をフィッシュボーンで。大骨を発生原因 (客数・客単価) と流出原因 (なぜ気づけなかったか) に分け、真因 (赤) と対策まで掘る記入例 (数値は架空)",tags:["原因分析","数値管理","振り返り"],def:h("A店 9月売上が目標比88%",{kind:"issue",memo:`【フィッシュボーン版の読み方】
頭 (右端) = 結果。大骨 = 観点 (ここでは発生原因の「客数」「客単価」と、流出原因「なぜ月末まで気づけなかったか」)、骨をたどると「なぜ」が一段ずつ深くなる
【分岐のコツ】
・観点を決めて漏れを防ぐ: 4M (人・設備・方法・材料)＋環境、または発生原因と流出原因の2系統で大骨を立てる
・1つの骨に1つの原因 (「AとBができていない」は2本に分ける)
・推測の骨は「要確認」として置き、裏づけが取れた骨だけ深掘りする。確認して否定された骨は ✕ を付けて残す
・逆読みで確認: 真因から頭へ「だから〜」と読み、結果まで論理がつながるか
【止めどころ】
具体的な対策が打てるレベル。「意識が低い」「スキル不足」で止まったら、「なぜ仕組みで防げなかったか」まで掘る
※数値は架空のサンプル。同じ事例のロジックツリー版は「なぜなぜ分析サンプル (売上未達)」`},h("① 客数が減った (前年比95%)",{kind:"cause"},h("検査予約の取りこぼしが増えた",{kind:"cause"},h("土日に検査できる人が2名→1名 (待ち60分超で来店客が帰った)",{kind:"cause"},h("★真因A: シフト作成時に検査可能者数を確認するルールがない",{kind:"cause",color:"#ef4444"}),h("対策: シフト表に検査可能者数の欄、土日は最低2名",{kind:"action"})),h("電話予約に出られなかった (要確認)",{kind:"hypothesis",memo:"確認: 不在着信の件数と時間帯。調べる担当と期限を決める"})),h("リピート来店が減った (要確認)",{kind:"hypothesis",memo:"確認: 既存顧客の来店件数・定期点検の案内状況"}),h("新規来店が減った？",{kind:"hypothesis"},h("✕ 確認すると前年並み → 閉じる",{color:"#64748b",memo:"閉じた骨も ✕ を付けて残すと「検討済み」の記録になる"}))),h("② 客単価が下がった (前年比93%)",{kind:"cause"},h("高単価レンズの比率が32%→24% (提案率が低い)",{kind:"cause",memo:"遠近・薄型レンズ。入社1年未満のスタッフで提案率が特に低い"},h("提案が個人判断 (基準・標準トークがない)",{kind:"cause"},h("★真因B: ベテランのやり方が言語化・共有されていない",{kind:"cause",color:"#ef4444",memo:"逆読み: やり方が共有されていない → だから基準がない → だから個人判断になる → だから提案率が下がる → だから単価が下がる → だから売上未達"}),h("対策: ベテランの提案トークをマニュアル化しロープレで定着",{kind:"action"})))),h("③ 流出: なぜ月末まで気づけなかった？",{kind:"cause"},h("月次の売上しか見ていなかった",{kind:"cause"},h("★真因C: 客単価・提案率を週次で確認する仕組みがない",{kind:"cause",color:"#ef4444"}),h("対策: 週次レビューに客単価と提案率を追加",{kind:"action"})),h("店舗から異変を報告する基準がない (要確認)",{kind:"hypothesis",memo:"エリア側の確認の仕組みと、店舗からの報告の仕組みの2方向から掘る"})))},{name:"特性要因図",cat:"課題・原因分析",layout:"fishbone",desc:"4M(人・機械・方法・材料)で要因を洗い出すフィッシュボーン",tags:["問題発見","原因分析","業務改善"],def:r("解決したい問題 (結果)",r("人 (Man)",r("習熟・教育に問題はあるか",r("具体的な事実")),r("作業負荷に偏りはあるか")),r("機械・設備 (Machine)",r("設備・ツールに問題はあるか")),r("方法 (Method)",r("手順に曖昧さはあるか"),r("確認方法に抜けはあるか")),r("材料・入力 (Material)",r("入力情報や材料にばらつきはあるか")))},{name:"リスク分析",cat:"課題・原因分析",layout:"right",desc:"リスクを影響度×発生確率で評価し対策を決める",tags:["リスク管理","意思決定","計画立案"],def:r("リスク分析",r("高影響×高確率",r("リスクA",r("予防策"),r("発生時対応"))),r("高影響×低確率",r("リスクB")),r("低影響×高確率",r("リスクC")),r("低影響×低確率",r("許容する")))},{name:"課題整理",cat:"課題・原因分析",layout:"radial",desc:"散らばった課題を種類別に棚卸しして優先度付け",tags:["問題発見","情報整理","業務改善"],def:r("課題整理",r("緊急かつ重要",r("課題: 何が止めているか")),r("重要だが緊急でない",r("課題: 放置すると困ること")),r("緊急だが重要でない",r("課題: すぐ処理できること")),r("その他",r("課題: 後で確認すること")))},{name:"KPIツリー",cat:"数字・評価",layout:"logic",desc:"KGIを構成要素に分解して打ち手を紐づける",tags:["数値管理","目標達成","業務改善"],def:r("KGI (最終目標)",r("主要KPI: 何を測るか",r("先行指標: 何が兆しになるか"),r("打ち手: 何を実行するか")),r("補助KPI: どの分解要素を見るか",r("サブ指標: どこを深掘るか"),r("打ち手: 何を改善するか")),r("ガードレールKPI: 悪化させない指標",r("確認頻度")))},{name:"売上分析",cat:"数字・評価",layout:"logic",desc:"売上=客数×単価の分解で伸びしろを特定",tags:["数値管理","問題発見","原因分析"],def:r("売上",r("客数",r("新規",r("流入"),r("転換率")),r("既存",r("リピート率"))),r("客単価",r("購入点数"),r("平均単価")))},{name:"予算計画",cat:"数字・評価",layout:"right",desc:"収入・支出・投資枠を科目別に見える化",tags:["数値管理","計画立案","リスク管理"],def:r("予算計画",r("収入見込み",r("主要収入"),r("その他")),r("固定費",r("人件費"),r("設備・ツール")),r("変動費",r("広告"),r("外注")),r("投資枠"),r("予備費"))},{name:"効果測定",cat:"数字・評価",layout:"right",desc:"施策の目標値・実績・差異・学びを整理",tags:["数値管理","振り返り","業務改善"],def:r("効果測定",r("施策概要"),r("目標値",r("KPI"),r("目標水準")),r("実績",r("結果数値")),r("差異分析",r("良かった要因"),r("悪かった要因")),r("学びと次回への反映"))},{name:"ふりかえり (KPT)",cat:"数字・評価",layout:"radial",desc:"Keep・Problem・Tryでチームの改善を回す",tags:["振り返り","問題発見","業務改善"],def:r("ふりかえり (KPT)",r("Keep (続けること)",r("良かった点1"),r("良かった点2")),r("Problem (問題)",r("問題1"),r("問題2")),r("Try (次に試すこと)",r("改善案1"),r("改善案2")))},{name:"リサーチまとめ",cat:"調査・情報整理",layout:"right",desc:"調査目的・情報源・発見・示唆をひとまとめに",tags:["情報整理","顧客理解","意思決定"],def:r("リサーチまとめ",r("調査目的"),r("情報源",r("一次情報"),r("二次情報")),r("主な発見",r("発見: 何がわかったか"),r("発見: 意外だったこと"),r("発見: 判断に効くこと")),r("示唆・結論"),r("残る疑問"))},{name:"読書ノート",cat:"調査・情報整理",layout:"radial",desc:"要点・引用・自分の考え・行動への落とし込み",tags:["情報整理","学習計画","振り返り"],def:r("書名",r("基本情報",r("著者"),r("読了日")),r("要点",r("要点1"),r("要点2"),r("要点3")),r("印象的な引用"),r("自分の考え"),r("明日からやること"))},{name:"比較検討",cat:"調査・情報整理",layout:"right",desc:"候補を評価軸ごとに比較して選定理由を残す",tags:["比較検討","意思決定","情報整理"],def:r("比較検討",r("候補A: 何を選ぶか",r("長所"),r("短所"),r("コスト")),r("候補B: 何を選ぶか",r("長所"),r("短所"),r("コスト")),r("候補C: 何を選ぶか",r("長所"),r("短所")),r("評価軸",r("必須条件"),r("加点条件")),r("結論と理由"))},{name:"情報収集計画",cat:"調査・情報整理",layout:"right",desc:"知りたいこと→調べ方→期限の段取りを設計",tags:["情報整理","計画立案","顧客理解"],def:r("情報収集計画",r("知りたいこと",r("問い1"),r("問い2")),r("調査方法",r("デスクリサーチ"),r("ヒアリング"),r("アンケート")),r("スケジュール"),r("まとめ方"))},{name:"議事録整理",cat:"調査・情報整理",layout:"org",desc:"長い議事録を論点別ツリーに再構成",tags:["会議記録","情報整理","意思決定"],def:r("議事録整理",r("論点: 何を議論したか",r("意見"),r("結論")),r("論点: 何が残ったか",r("意見"),r("結論")),r("保留事項",r("持ち越し理由")),r("決定事項まとめ"))},{name:"ブレインストーミング",cat:"発想・企画",layout:"radial",desc:"自由発想→整理→評価→アクションの発散収束",tags:["アイデア発散","企画立案","会議前"],def:r("ブレインストーミング",r("アイデア出し",r("自由発想"),r("連想"),r("逆転の発想")),r("整理",r("グループ化"),r("優先順位")),r("評価",r("実現可能性"),r("インパクト")),r("アクション",r("次の一歩")))},{name:"マンダラ目標 (大谷式)",cat:"発想・企画",layout:"mandala",desc:"中心目標×8要素×8行動の目標達成シート",tags:["目標達成","習慣化","計画立案"],def:r("中心目標",r("身体づくり",r("毎日続ける行動"),r("測る指標")),r("技術",r("磨くスキル"),r("練習方法")),r("メンタル",r("整える習慣"),r("崩れた時の対策")),r("学習",r("学ぶテーマ"),r("教材・師匠")),r("環境",r("整える場所"),r("減らす誘惑")),r("仲間",r("協力者"),r("報告相手")),r("行動量",r("週の回数"),r("最低ライン")),r("振り返り",r("確認頻度"),r("改善メモ")))},{name:"企画書構成",cat:"発想・企画",layout:"right",desc:"背景→課題→提案→効果→体制→予算の構成案",tags:["企画立案","意思決定","情報整理"],def:r("企画書構成",r("背景・現状"),r("課題設定"),r("提案内容",r("コンセプト"),r("具体策")),r("期待効果",r("定量"),r("定性")),r("実行体制・スケジュール"),r("予算"))},{name:"アイデア評価",cat:"発想・企画",layout:"right",desc:"出したアイデアをインパクト×実現性で仕分け",tags:["比較検討","意思決定","企画立案"],def:r("アイデア評価",r("今すぐやる (高インパクト×易)",r("候補: すぐ試せるアイデア")),r("計画してやる (高インパクト×難)",r("候補: 計画して試すアイデア")),r("スキマでやる (低インパクト×易)",r("候補: 小さく試すアイデア")),r("やらない (低インパクト×難)"))},{name:"オズボーンのチェックリスト",cat:"発想・企画",layout:"radial",desc:"転用・応用・変更など9つの視点で発想を広げる",tags:["アイデア発散","企画立案","問題発見"],def:r("発想テーマ",r("転用できないか"),r("応用できないか"),r("変更したら"),r("拡大したら"),r("縮小したら"),r("代用したら"),r("再配置したら"),r("逆転したら"),r("結合したら"))},{name:"SWOT分析",cat:"顧客・市場理解",layout:"radial",desc:"強み・弱み・機会・脅威で戦略の土台を作る",tags:["顧客理解","比較検討","意思決定"],def:r("SWOT分析",r("強み (S)",r("独自技術"),r("ブランド")),r("弱み (W)",r("リソース不足")),r("機会 (O)",r("市場成長"),r("規制緩和")),r("脅威 (T)",r("競合"),r("市場変化")))},{name:"3C分析",cat:"顧客・市場理解",layout:"radial",desc:"顧客・競合・自社の3視点で市場を捉える",tags:["顧客理解","比較検討","企画立案"],def:r("3C分析",r("顧客 (Customer)",r("ニーズ"),r("市場規模"),r("購買行動")),r("競合 (Competitor)",r("主要プレイヤー"),r("強み・弱み")),r("自社 (Company)",r("強み"),r("経営資源")))},{name:"ペルソナ設計",cat:"顧客・市場理解",layout:"radial",desc:"ターゲット像を人物として具体化する",tags:["顧客理解","情報整理","企画立案"],def:r("ペルソナ",r("基本属性",r("年齢・職業"),r("家族構成")),r("価値観・性格"),r("課題・悩み",r("表面的な悩み"),r("本質的な欲求")),r("情報行動",r("よく使う媒体")),r("購買の決め手"))},{name:"カスタマージャーニー",cat:"顧客・市場理解",layout:"logic",desc:"認知→検討→購入→活用→推奨の体験を設計",tags:["顧客理解","業務改善","企画立案"],def:r("カスタマージャーニー",r("認知",r("接点"),r("感情"),r("施策")),r("興味・検討",r("接点"),r("感情"),r("施策")),r("購入",r("障壁"),r("後押し")),r("活用・定着",r("サポート")),r("推奨",r("口コミ促進")))},{name:"4P分析",cat:"顧客・市場理解",layout:"radial",desc:"製品・価格・流通・販促のマーケミックス整理",tags:["顧客理解","比較検討","企画立案"],def:r("4P分析",r("Product (製品)",r("特徴"),r("差別化")),r("Price (価格)",r("価格帯"),r("価格戦略")),r("Place (流通)",r("販売チャネル")),r("Promotion (販促)",r("広告"),r("キャンペーン")))},{name:"業務フロー整理",cat:"業務・運用改善",layout:"logic",desc:"工程ごとの担当・ツール・課題を棚卸し",tags:["業務改善","問題発見","情報整理"],def:r("業務フロー",r("工程1: 受付",r("担当"),r("ツール"),r("課題")),r("工程2: 処理",r("担当"),r("課題")),r("工程3: 確認",r("担当")),r("工程4: 完了報告",r("成果物")))},{name:"改善提案 (ECRS)",cat:"業務・運用改善",layout:"radial",desc:"排除・結合・交換・簡素化の4原則で業務改善",tags:["業務改善","問題発見","アイデア発散"],def:r("改善対象業務",r("Eliminate (排除)",r("やめられる作業")),r("Combine (結合)",r("まとめられる作業")),r("Rearrange (交換)",r("順序・担当の変更")),r("Simplify (簡素化)",r("自動化・簡略化")))},{name:"マニュアル構成",cat:"業務・運用改善",layout:"org",desc:"手順書の章立てを先に設計して抜けを防ぐ",tags:["業務改善","情報整理","タスク分解"],def:r("マニュアル",r("概要",r("目的"),r("対象者")),r("事前準備",r("必要なもの"),r("権限")),r("基本手順",r("手順: 最初に行うこと"),r("手順: 判断が必要なこと"),r("手順: 完了条件")),r("例外対応",r("よくあるエラー")),r("FAQ"))},{name:"引き継ぎ整理",cat:"業務・運用改善",layout:"right",desc:"業務・関係者・ノウハウ・期限を漏れなく引き継ぐ",tags:["情報整理","業務改善","タスク分解"],def:r("引き継ぎ整理",r("担当業務一覧",r("日次"),r("週次"),r("月次")),r("関係者",r("社内"),r("社外")),r("ノウハウ・注意点"),r("アカウント・資料の場所"),r("引き継ぎ期限"))},{name:"トラブル対応手順",cat:"業務・運用改善",layout:"logic",desc:"検知→切り分け→対応→報告→再発防止の型",tags:["問題発見","リスク管理","業務改善"],def:r("トラブル対応",r("検知",r("アラート"),r("問い合わせ")),r("切り分け",r("影響範囲"),r("緊急度判定")),r("応急対応",r("一次対応"),r("エスカレーション")),r("報告",r("報告先"),r("報告フォーマット")),r("再発防止",r("原因分析"),r("恒久対策")))},{name:"学習計画",cat:"学習・知識整理",layout:"right",desc:"目標から教材・スケジュール・確認方法を設計",tags:["学習計画","目標達成","習慣化"],def:r("学習計画",r("学習目標",r("到達レベル"),r("期限")),r("教材",r("メイン教材"),r("補助教材")),r("スケジュール",r("平日"),r("週末")),r("理解度確認",r("小テスト"),r("アウトプット")),r("継続の工夫"))},{name:"講義ノート",cat:"学習・知識整理",layout:"right",desc:"講義の要点・疑問・宿題を構造化して記録",tags:["学習計画","情報整理","振り返り"],def:r("講義ノート",r("講義情報",r("日付"),r("テーマ")),r("要点",r("要点: 何が重要か"),r("要点: 理由は何か"),r("要点: 使いどころ")),r("具体例"),r("疑問点",r("後で調べる")),r("課題・宿題"))},{name:"資格試験対策",cat:"学習・知識整理",layout:"radial",desc:"出題範囲×得意不得意で学習配分を最適化",tags:["学習計画","目標達成","タスク分解"],def:r("資格試験対策",r("試験情報",r("日程"),r("合格基準")),r("出題範囲",r("分野A"),r("分野B"),r("分野C")),r("弱点分野",r("重点対策")),r("学習スケジュール",r("インプット期"),r("問題演習期"),r("直前期")),r("模試・過去問計画"))},{name:"用語マップ",cat:"学習・知識整理",layout:"radial",desc:"新しい分野の用語を関連づけて体系化",tags:["情報整理","学習計画"],def:r("分野名",r("基本概念",r("重要用語: 何を指すか",r("定義")),r("関連用語: 何とつながるか",r("定義"))),r("応用概念",r("応用用語: どこで使うか")),r("関連ツール"),r("キーパーソン・文献"))},{name:"スキルマップ",cat:"学習・知識整理",layout:"org",desc:"保有スキルを棚卸しして伸ばす領域を決める",tags:["学習計画","目標達成","情報整理"],def:r("スキルマップ",r("専門スキル",r("中核スキル: 現在レベル"),r("補助スキル: 現在レベル")),r("ポータブルスキル",r("コミュニケーション"),r("マネジメント")),r("これから伸ばす",r("優先スキル",r("学習手段"))))},{name:"年間目標",cat:"目標・成長",layout:"radial",desc:"仕事・学び・健康・お金・人間関係の5領域設計",tags:["目標達成","計画立案","振り返り"],def:r("今年の目標",r("仕事",r("目標"),r("行動")),r("学び",r("目標"),r("行動")),r("健康",r("目標"),r("行動")),r("お金",r("目標")),r("人間関係・家族",r("目標")))},{name:"OKR",cat:"目標・成長",layout:"logic",desc:"Objectiveと3つのKRを、施策・責任者・リスク・確認頻度まで分解",tags:["目標達成","数値管理","計画立案"],def:r("Objective: 何を達成したいか (定性・野心的に)",r("KR1: 何をどこまで改善するか (数値)",r("イニシアチブ: 主要な打ち手"),r("オーナー: 誰が責任を持つか"),r("リスク: 何が達成を妨げるか"),r("チェック頻度: いつ確認するか"),r("今週の確認事項: 何を見るか")),r("KR2: 何をどこまで改善するか (数値)",r("イニシアチブ: 主要な打ち手"),r("オーナー: 誰が責任を持つか"),r("リスク: 何が達成を妨げるか"),r("チェック頻度: いつ確認するか"),r("今週の確認事項: 何を見るか")),r("KR3: 何をどこまで改善するか (数値)",r("イニシアチブ: 主要な打ち手"),r("オーナー: 誰が責任を持つか"),r("リスク: 何が達成を妨げるか"),r("チェック頻度: いつ確認するか"),r("今週の確認事項: 何を見るか")))},{name:"キャリアプラン",cat:"目標・成長",layout:"right",desc:"現在地→3年後→ありたい姿への道筋を描く",tags:["目標達成","計画立案","学習計画"],def:r("キャリアプラン",r("現在地",r("できること"),r("実績")),r("ありたい姿 (3〜5年)",r("役割"),r("働き方")),r("ギャップ",r("足りないスキル"),r("足りない経験")),r("行動計画",r("今年やること"),r("半年以内")))},{name:"習慣化計画",cat:"目標・成長",layout:"right",desc:"身につけたい習慣をトリガーと報酬で設計",tags:["習慣化","目標達成","計画立案"],def:r("習慣化計画",r("身につけたい習慣"),r("トリガー (きっかけ)",r("いつ"),r("どこで")),r("最小の一歩",r("2分でできること")),r("報酬・記録",r("記録方法")),r("障害と対策",r("想定される言い訳")))},{name:"自己分析",cat:"目標・成長",layout:"radial",desc:"強み・価値観・経験・他者評価から自分を知る",tags:["振り返り","目標達成","情報整理"],def:r("自己分析",r("強み",r("得意なこと"),r("褒められること")),r("弱み",r("苦手なこと")),r("価値観",r("大切にしたいこと")),r("印象的な経験",r("成功体験"),r("挫折経験")),r("他者からの評価"))},{name:"品質不良の原因分析",cat:"課題・原因分析",layout:"fishbone",desc:"6Mで品質不良の原因を洗い出し、再発防止につなげる",tags:["問題発見","原因分析","業務改善"],def:r("品質不良 (結果)",r("人 (Man)",r("作業手順の理解不足"),r("教育・訓練の不足")),r("機械・設備 (Machine)",r("設備劣化・調整不良"),r("治具・工具の問題")),r("方法 (Method)",r("標準手順の不備"),r("確認ポイントの不足")),r("材料 (Material)",r("材料ロット差"),r("保管条件の問題")),r("測定 (Measurement)",r("検査基準の曖昧さ"),r("測定器の校正")),r("環境 (Environment)",r("温湿度・照明"),r("作業場所の混雑")))},{name:"売上低下の原因分析",cat:"数字・評価",layout:"fishbone",desc:"市場・顧客・商品・価格・販路・営業活動から売上低下を分解",tags:["問題発見","原因分析","数値管理"],def:r("売上低下 (結果)",r("市場",r("需要変化"),r("季節性・外部環境")),r("顧客",r("ターゲットずれ"),r("リピート低下")),r("商品",r("価値訴求不足"),r("競合との差別化不足")),r("価格",r("価格帯の不一致"),r("値引き依存")),r("販路",r("接点不足"),r("導線の摩擦")),r("営業活動",r("提案量不足"),r("フォロー不足")))},{name:"納期遅延の原因分析",cat:"業務・運用改善",layout:"fishbone",desc:"要件・体制・工程・承認・外部依存・品質から遅延要因を洗い出す",tags:["問題発見","原因分析","業務改善","リスク管理"],def:r("納期遅延 (結果)",r("要件",r("要件の曖昧さ"),r("変更管理の不足")),r("体制",r("担当不足"),r("役割分担の不明確さ")),r("工程",r("見積もりの甘さ"),r("依存タスクの遅れ")),r("承認",r("承認者の不在"),r("判断基準の不一致")),r("外部依存",r("取引先・顧客待ち"),r("外部サービス障害")),r("品質",r("手戻り"),r("検証不足")))},{name:"商品企画マンダラ",cat:"発想・企画",layout:"mandala",desc:"新商品コンセプトを8視点で広げ、検証行動まで落とし込む",tags:["企画立案","アイデア発散","比較検討"],def:r("新商品コンセプト",r("顧客",r("誰の課題か"),r("利用場面")),r("提供価値",r("解決する痛み"),r("得られる嬉しさ")),r("主要機能",r("必須機能"),r("削る機能")),r("価格",r("支払い意思"),r("価格帯")),r("販路",r("販売チャネル"),r("初回接点")),r("差別化",r("競合との差"),r("真似されにくさ")),r("検証",r("試作品"),r("ヒアリング")),r("リスク",r("失敗条件"),r("事前対策")))},{name:"習慣化マンダラ",cat:"目標・成長",layout:"mandala",desc:"続けたい習慣をトリガー・環境・報酬・見直しで設計",tags:["習慣化","目標達成","計画立案"],def:r("続けたい習慣",r("トリガー",r("いつ始めるか"),r("何の後にやるか")),r("最小行動",r("2分でできる形"),r("最低ライン")),r("環境",r("置くもの"),r("遠ざけるもの")),r("記録",r("記録方法"),r("見える化")),r("報酬",r("小さなごほうび"),r("達成感の作り方")),r("妨害対策",r("言い訳リスト"),r("失敗時の再開条件")),r("仲間",r("報告相手"),r("一緒にやる人")),r("見直し",r("週次確認"),r("調整する条件")))},{name:"学習達成マンダラ",cat:"学習・知識整理",layout:"mandala",desc:"学習目標を教材・時間・演習・復習・アウトプットに分解",tags:["学習計画","目標達成","情報整理"],def:r("学習達成目標",r("到達目標",r("できるようになること"),r("合格・成果基準")),r("教材",r("主教材"),r("補助教材")),r("学習時間",r("平日の枠"),r("週末の枠")),r("演習",r("問題数"),r("実践課題")),r("復習",r("復習間隔"),r("間違いノート")),r("弱点対策",r("苦手分野"),r("質問先")),r("アウトプット",r("説明する"),r("成果物を作る")),r("確認",r("小テスト"),r("進捗レビュー")))},{name:"成果達成マンダラ",cat:"数字・評価",layout:"mandala",desc:"成果を数値・顧客・商品・人材・組織まで8視点で達成計画に分解",tags:["目標達成","数値管理","業務改善"],def:r("成果達成",r("数値",r("目標値"),r("現在値")),r("顧客",r("誰に価値を届けるか"),r("満足度・継続率")),r("商品・サービス",r("強化する価値"),r("改善する体験")),r("業務プロセス",r("短縮する工程"),r("標準化する作業")),r("人材・スキル",r("必要スキル"),r("育成計画")),r("チーム・組織",r("役割分担"),r("連携ルール")),r("情報・分析",r("見るデータ"),r("判断基準")),r("マネジメント",r("確認頻度"),r("意思決定方法")))},{name:"KPI分解マンダラ",cat:"数字・評価",layout:"mandala",desc:"KPIを母数・実行率・成功率・単価・ロスなど改善レバーに分解",tags:["数値管理","目標達成","業務改善"],def:r("KPI分解",r("母数を増やす",r("新規接点"),r("流入経路")),r("実行率を上げる",r("実行条件"),r("未実行理由")),r("成功率を上げる",r("成功パターン"),r("失敗パターン")),r("単価を上げる",r("追加提案"),r("高付加価値化")),r("ロスを減らす",r("廃棄・返品"),r("手戻り")),r("店舗差を減らす",r("標準化"),r("横展開")),r("継続率を上げる",r("再来店・再利用"),r("離脱要因")),r("管理精度を上げる",r("記録方法"),r("確認頻度")))},{name:"人材育成マンダラ",cat:"目標・成長",layout:"mandala",desc:"人材育成を知識・技術・判断力・行動習慣・経験に分解",tags:["学習計画","目標達成","業務改善"],def:r("育成したい人材像",r("知識",r("覚えること"),r("確認方法")),r("技術",r("練習する動作"),r("到達基準")),r("判断力",r("判断場面"),r("判断基準")),r("行動習慣",r("毎日やること"),r("やめること")),r("コミュニケーション",r("報告・相談"),r("傾聴・伝達")),r("マネジメント",r("任せる範囲"),r("確認頻度")),r("経験",r("任せる案件"),r("失敗から学ぶ場")),r("振り返り",r("週次レビュー"),r("次の改善")))},{name:"店長育成マンダラ",cat:"業務・運用改善",layout:"mandala",desc:"小売店の店長育成を数値理解・課題発見・店舗運営・スタッフ育成で設計",tags:["業務改善","学習計画","目標達成"],def:r("自走できる店長になる",r("数値理解",r("売上・利益"),r("KPI確認")),r("課題発見",r("現場観察"),r("原因仮説")),r("計画立案",r("週次計画"),r("優先順位")),r("スタッフ育成",r("個別指導"),r("任せ方")),r("店舗運営",r("売場管理"),r("在庫・発注")),r("コミュニケーション",r("朝礼・共有"),r("相談しやすさ")),r("実行管理",r("進捗確認"),r("やり切る仕組み")),r("振り返り",r("結果確認"),r("次週改善")))},{name:"プロジェクト設計マンダラ",cat:"計画・推進",layout:"mandala",desc:"プロジェクトの目的・成果物・対象者・担当・評価指標を8項目で設計",tags:["計画立案","タスク分解","数値管理"],def:r("プロジェクト設計",r("目的",r("なぜやるか"),r("解決したい課題")),r("成果物",r("完成物"),r("品質基準")),r("対象者",r("利用者"),r("関係者")),r("実行方法",r("進め方"),r("使用ツール")),r("担当",r("責任者"),r("協力者")),r("スケジュール",r("期限"),r("マイルストーン")),r("評価指標",r("KPI"),r("確認方法")),r("継続運用",r("運用担当"),r("改善サイクル")))},{name:"人生計画8項目",cat:"目標・成長",layout:"mandala",desc:"人生計画を仕事・お金・健康・家庭・社会・人格など8領域で見渡す",tags:["目標達成","計画立案","振り返り"],def:r("人生計画8項目",r("仕事・キャリア",r("ありたい役割"),r("今年の挑戦")),r("お金・資産",r("収入・支出"),r("貯蓄・投資")),r("健康・心身",r("体力・身体"),r("睡眠・食事・心")),r("家族・家庭",r("大切にしたい関係"),r("一緒に過ごす時間")),r("社会・人とのつながり",r("大切にしたい人・コミュニティ"),r("役に立ちたい相手")),r("人格・あり方",r("どんな人でありたいか"),r("身につけたい姿勢・習慣")),r("学び・成長",r("学ぶテーマ"),r("アウトプット")),r("趣味・楽しみ",r("続けたいこと"),r("やりたいこと・行きたい場所")))},{name:"店舗運営改善マンダラ",cat:"業務・運用改善",layout:"mandala",desc:"店舗運営を売場・接客・在庫・人員・数値・改善活動で点検",tags:["業務改善","問題発見","数値管理"],def:r("店舗運営改善",r("売場",r("見やすさ"),r("欠品・鮮度")),r("接客",r("声かけ"),r("提案品質")),r("在庫",r("発注精度"),r("過不足")),r("人員",r("シフト"),r("役割分担")),r("作業",r("標準手順"),r("時間短縮")),r("数値",r("日次KPI"),r("前年差")),r("顧客",r("常連化"),r("不満の声")),r("改善活動",r("試す施策"),r("振り返り")))},{name:"営業力強化マンダラ",cat:"顧客・市場理解",layout:"mandala",desc:"営業活動をリード・提案・関係構築・単価・継続率で強化",tags:["顧客理解","数値管理","業務改善"],def:r("営業力強化",r("ターゲット",r("狙う顧客"),r("優先順位")),r("接点",r("新規接点"),r("紹介")),r("ヒアリング",r("課題把握"),r("意思決定者")),r("提案",r("価値訴求"),r("比較優位")),r("クロージング",r("懸念解消"),r("次の約束")),r("単価",r("追加提案"),r("上位プラン")),r("継続",r("フォロー"),r("再提案")),r("学習",r("成功事例"),r("ロープレ")))},{name:"顧客体験改善マンダラ",cat:"顧客・市場理解",layout:"mandala",desc:"顧客体験を認知から購入後フォローまで8接点で改善",tags:["顧客理解","業務改善","企画立案"],def:r("顧客体験改善",r("認知",r("第一印象"),r("入口のわかりやすさ")),r("比較",r("選びやすさ"),r("不安の解消")),r("購入",r("手続き"),r("待ち時間")),r("利用",r("使いやすさ"),r("つまずき")),r("問い合わせ",r("応答速度"),r("解決率")),r("再利用",r("思い出す仕組み"),r("特典")),r("紹介",r("紹介理由"),r("共有しやすさ")),r("測定",r("NPS・満足度"),r("改善ログ")))},{name:"新規事業検証マンダラ",cat:"発想・企画",layout:"mandala",desc:"新規事業アイデアを課題・顧客・価値・収益・検証で整理",tags:["企画立案","アイデア発散","比較検討"],def:r("新規事業検証",r("課題",r("強い痛み"),r("既存代替")),r("顧客",r("初期顧客"),r("利用場面")),r("提供価値",r("約束する成果"),r("差別化")),r("商品",r("MVP"),r("削る機能")),r("収益",r("価格"),r("粗利")),r("販路",r("獲得経路"),r("協業先")),r("検証",r("仮説"),r("実験方法")),r("リスク",r("失敗条件"),r("撤退基準")))},{name:"リスク対策マンダラ",cat:"課題・原因分析",layout:"mandala",desc:"重要リスクを予防・検知・対応・復旧・責任者まで分解",tags:["リスク管理","問題発見","計画立案"],def:r("リスク対策",r("人",r("属人化"),r("教育不足")),r("業務",r("手順不備"),r("承認漏れ")),r("品質",r("検査基準"),r("手戻り")),r("情報",r("共有漏れ"),r("データ誤り")),r("外部",r("取引先"),r("法規制")),r("予防",r("事前チェック"),r("標準化")),r("検知",r("警告指標"),r("報告ルート")),r("復旧",r("代替案"),r("責任者")))},{name:"会議改善マンダラ",cat:"会議・対話",layout:"mandala",desc:"会議を目的・参加者・論点・決定・実行まで改善する",tags:["会議前","会議記録","業務改善"],def:r("会議改善",r("目的",r("何を決めるか"),r("何を共有するか")),r("参加者",r("必要な人"),r("役割")),r("事前準備",r("資料"),r("論点")),r("進行",r("時間配分"),r("脱線対策")),r("発言",r("意見の偏り"),r("質問")),r("決定",r("決定事項"),r("判断理由")),r("実行",r("担当"),r("期限")),r("振り返り",r("良かった点"),r("次回改善")))},{name:"問題分析フィッシュボーン",cat:"課題・原因分析",layout:"fishbone",desc:"人・接客・業務プロセス・環境・商品・管理から問題原因を整理",tags:["問題発見","原因分析","業務改善"],def:r("分析したい問題 (結果)",r("人",r("知識・スキル"),r("役割理解")),r("接客・行動",r("行動量"),r("行動品質")),r("業務プロセス",r("手順"),r("引き継ぎ")),r("環境・設備",r("設備"),r("作業環境")),r("商品・顧客",r("商品力"),r("顧客ニーズ")),r("管理・マネジメント",r("確認頻度"),r("指示の明確さ")))},{name:"実行されない原因分析",cat:"業務・運用改善",layout:"fishbone",desc:"決めたことが実行されない原因を理解・納得・能力・時間・仕組み・管理で分析",tags:["問題発見","原因分析","業務改善"],def:r("決めたことが実行されない (結果)",r("理解",r("目的が伝わっていない"),r("手順が曖昧")),r("納得",r("必要性が腹落ちしていない"),r("優先順位が低い")),r("能力",r("スキル不足"),r("練習機会不足")),r("時間",r("業務量過多"),r("時間帯が合わない")),r("仕組み",r("やる場がない"),r("記録しにくい")),r("管理",r("確認されない"),r("フィードバック不足")))},{name:"数値悪化の原因分析",cat:"数字・評価",layout:"fishbone",desc:"数値悪化を母数・行動量・行動品質・成功率・構成・外部要因で分解",tags:["数値管理","問題発見","原因分析"],def:r("数値悪化 (結果)",r("母数",r("来店・流入減"),r("対象者不足")),r("行動量",r("提案回数"),r("接触頻度")),r("行動品質",r("提案内容"),r("接客品質")),r("成功率",r("成約率"),r("転換率")),r("構成",r("商品構成"),r("顧客構成")),r("外部要因",r("季節性"),r("競合・市場")))},{name:"接客品質低下の原因分析",cat:"顧客・市場理解",layout:"fishbone",desc:"接客品質低下を人・教育・混雑・ルール・商品知識・管理で洗い出す",tags:["顧客理解","原因分析","業務改善"],def:r("接客品質低下 (結果)",r("人",r("経験差"),r("モチベーション")),r("教育",r("ロープレ不足"),r("基準の共有不足")),r("混雑",r("待ち時間"),r("人員配置")),r("ルール",r("接客手順"),r("例外対応")),r("商品知識",r("説明不足"),r("比較情報不足")),r("管理",r("観察不足"),r("フィードバック不足")))},{name:"クレーム増加の原因分析",cat:"顧客・市場理解",layout:"fishbone",desc:"クレーム増加を期待値・品質・説明・対応速度・仕組み・記録から分析",tags:["顧客理解","問題発見","原因分析"],def:r("クレーム増加 (結果)",r("期待値",r("事前説明"),r("広告表現")),r("品質",r("商品不良"),r("サービスばらつき")),r("説明",r("条件説明"),r("注意点共有")),r("対応速度",r("初動遅れ"),r("たらい回し")),r("仕組み",r("受付導線"),r("エスカレーション")),r("記録",r("再発傾向"),r("共有漏れ")))},{name:"離職増加の原因分析",cat:"業務・運用改善",layout:"fishbone",desc:"離職増加を業務負荷・人間関係・成長実感・評価・働き方・採用で分解",tags:["問題発見","原因分析","リスク管理"],def:r("離職増加 (結果)",r("業務負荷",r("人員不足"),r("残業・負担")),r("人間関係",r("相談しづらい"),r("衝突")),r("成長実感",r("学ぶ機会不足"),r("任されない")),r("評価",r("基準不明確"),r("承認不足")),r("働き方",r("シフト"),r("柔軟性")),r("採用",r("期待値ずれ"),r("適性確認不足")))},{name:"教育が定着しない原因分析",cat:"学習・知識整理",layout:"fishbone",desc:"教育内容が現場で定着しない理由を内容・練習・現場・上司・記録・評価で分析",tags:["学習計画","原因分析","業務改善"],def:r("教育が定着しない (結果)",r("内容",r("難しすぎる"),r("現場とずれる")),r("練習",r("反復不足"),r("実践場面不足")),r("現場",r("使う機会がない"),r("忙しくて戻る")),r("上司",r("確認不足"),r("教え方の差")),r("記録",r("進捗が見えない"),r("振り返り不足")),r("評価",r("到達基準なし"),r("称賛不足")))},{name:"会議が進まない原因分析",cat:"会議・対話",layout:"fishbone",desc:"会議が進まない原因を目的・参加者・資料・進行・意思決定・実行管理で整理",tags:["会議前","問題発見","業務改善"],def:r("会議が進まない (結果)",r("目的",r("決めることが曖昧"),r("共有だけで終わる")),r("参加者",r("決定者不在"),r("人数が多い")),r("資料",r("情報不足"),r("論点が見えない")),r("進行",r("時間配分"),r("脱線")),r("意思決定",r("基準なし"),r("反対意見未整理")),r("実行管理",r("担当不明"),r("期限なし")))},{name:"集客不振の原因分析",cat:"顧客・市場理解",layout:"fishbone",desc:"集客不振を認知・媒体・訴求・立地・競合・リピートで分析",tags:["顧客理解","数値管理","原因分析"],def:r("集客不振 (結果)",r("認知",r("知られていない"),r("想起されない")),r("媒体",r("媒体選定"),r("投稿頻度")),r("訴求",r("魅力が伝わらない"),r("対象者ずれ")),r("立地・導線",r("入りづらさ"),r("アクセス")),r("競合",r("価格・品揃え"),r("差別化不足")),r("リピート",r("再来店理由不足"),r("フォロー不足")))},{name:"在庫過多の原因分析",cat:"業務・運用改善",layout:"fishbone",desc:"在庫過多を需要予測・発注・販売・棚卸・商品構成・責任分担で分析",tags:["数値管理","問題発見","業務改善"],def:r("在庫過多 (結果)",r("需要予測",r("販売予測ずれ"),r("季節変動")),r("発注",r("発注単位"),r("安全在庫過大")),r("販売",r("販促不足"),r("売場露出不足")),r("棚卸",r("実在庫差異"),r("記録遅れ")),r("商品構成",r("死に筋"),r("類似品過多")),r("責任分担",r("判断者不明"),r("見直し頻度不足")))},{name:"作業ミス再発の原因分析",cat:"課題・原因分析",layout:"fishbone",desc:"同じ作業ミスが再発する理由を手順・確認・教育・環境・システム・管理で分析",tags:["原因分析","リスク管理","業務改善"],def:r("作業ミス再発 (結果)",r("手順",r("手順が長い"),r("例外が多い")),r("確認",r("ダブルチェック不足"),r("チェック項目曖昧")),r("教育",r("初期教育不足"),r("更新共有不足")),r("環境",r("中断が多い"),r("表示が見にくい")),r("システム",r("入力制御なし"),r("アラート不足")),r("管理",r("再発分析不足"),r("改善が定着しない")))},{name:"シフト運用不安定の原因分析",cat:"業務・運用改善",layout:"fishbone",desc:"シフト運用の不安定さを需要予測・人員・スキル・希望・急な欠勤・管理で分析",tags:["問題発見","業務改善","リスク管理"],def:r("シフト運用不安定 (結果)",r("需要予測",r("繁閑差"),r("イベント影響")),r("人員",r("人数不足"),r("時間帯偏り")),r("スキル",r("できる業務の偏り"),r("教育不足")),r("希望",r("希望集中"),r("調整ルールなし")),r("急な欠勤",r("代替要員なし"),r("連絡遅れ")),r("管理",r("作成遅れ"),r("見直し不足")))},{name:"基本業務フロー",cat:"業務・運用改善",layout:"flowchart",desc:"受付から完了報告までの標準業務手順をフロー図で整理",tags:["業務改善","タスク分解","情報整理"],def:h("基本業務フロー",{kind:"memo"},h("受付",{kind:"todo",status:"active"}),h("内容確認",{kind:"todo"},h("情報は足りているか",{kind:"decision"},h("不足情報を確認",{kind:"todo"}),h("次工程へ進む",{kind:"todo"}))),h("処理・作業",{kind:"todo"}),h("品質確認",{kind:"todo"}),h("完了報告",{kind:"todo",status:"review"}))},{name:"承認フロー",cat:"業務・運用改善",layout:"flowchart",desc:"申請・確認・差戻し・承認・実行までを整理する承認フロー",tags:["意思決定","業務改善","リスク管理"],def:h("承認フロー",{kind:"memo"},h("申請作成",{kind:"todo"}),h("必要情報チェック",{kind:"todo"},h("条件を満たすか",{kind:"decision"},h("差戻し・修正依頼",{kind:"todo"}),h("承認者へ提出",{kind:"todo"}))),h("承認判断",{kind:"decision"},h("却下理由を記録",{kind:"decision"}),h("実行許可",{kind:"decision"})),h("実行・記録",{kind:"todo"}))},{name:"問い合わせ対応フロー",cat:"顧客・市場理解",layout:"flowchart",desc:"問い合わせ受付から一次回答・調査・解決・再発防止までを設計",tags:["顧客理解","業務改善","リスク管理"],def:h("問い合わせ対応フロー",{kind:"memo"},h("問い合わせ受付",{kind:"todo"}),h("緊急度判定",{kind:"decision"},h("緊急対応へエスカレーション",{kind:"risk",priority:"high"}),h("通常対応",{kind:"todo"})),h("一次回答",{kind:"todo"}),h("原因・回答調査",{kind:"cause"}),h("解決連絡",{kind:"todo"}),h("再発防止メモ",{kind:"action",status:"review"}))},{name:"トラブル対応フロー",cat:"業務・運用改善",layout:"flowchart",desc:"検知・切り分け・暫定対応・恒久対策・報告までを実行順に整理",tags:["問題発見","リスク管理","業務改善"],def:h("トラブル対応フロー",{kind:"memo"},h("検知",{kind:"issue",priority:"high"}),h("影響範囲を確認",{kind:"todo",priority:"high"}),h("サービス停止が必要か",{kind:"decision"},h("停止・告知",{kind:"risk",priority:"high"}),h("監視継続",{kind:"todo"})),h("暫定対応",{kind:"action",status:"active"}),h("原因分析",{kind:"cause"}),h("恒久対策",{kind:"action"}),h("報告・振り返り",{kind:"todo",status:"review"}))},{name:"会議後アクションフロー",cat:"会議・対話",layout:"flowchart",desc:"会議後の決定事項から担当・期限・実行・レビューまでを流れで整理",tags:["会議記録","タスク分解","業務改善"],def:h("会議後アクションフロー",{kind:"memo"},h("決定事項を確認",{kind:"decision"}),h("担当者を決める",{kind:"todo"}),h("期限を決める",{kind:"todo"}),h("実行条件を確認",{kind:"decision"},h("不足条件を解消",{kind:"todo"}),h("実行開始",{kind:"todo",status:"active"})),h("進捗確認",{kind:"todo",reviewCycle:"週次"}),h("完了レビュー",{kind:"todo",status:"review"}))},{name:"改善施策実行フロー",cat:"計画・推進",layout:"flowchart",desc:"改善案を仮説・小さな実験・測定・展開判断へつなげる実行フロー",tags:["業務改善","計画立案","数値管理"],def:h("改善施策実行フロー",{kind:"memo"},h("課題を定義",{kind:"issue"}),h("改善仮説を立てる",{kind:"hypothesis"}),h("小さく試す",{kind:"action",status:"active"}),h("KPIを測定",{kind:"kpi",reviewCycle:"週次"}),h("効果ありか",{kind:"decision"},h("改善して再実験",{kind:"action"}),h("標準化・横展開",{kind:"action"})),h("振り返り",{kind:"todo",status:"review"}))},{name:"KPIレビュー運用フロー",cat:"数字・評価",layout:"flowchart",desc:"KPI確認から差異分析・対策決定・次回確認までの運用フロー",tags:["数値管理","振り返り","目標達成"],def:h("KPIレビュー運用フロー",{kind:"memo"},h("KPIを確認",{kind:"kpi",reviewCycle:"週次"}),h("目標との差異を確認",{kind:"kpi"}),h("差異は大きいか",{kind:"decision"},h("通常監視",{kind:"todo"}),h("原因分析",{kind:"cause"})),h("対策を決める",{kind:"action"}),h("担当・期限を設定",{kind:"todo"}),h("次回レビュー",{kind:"todo",status:"review"}))},{name:"採用選考フロー",cat:"業務・運用改善",layout:"flowchart",desc:"応募受付から面接・評価・内定・辞退対応までを整理",tags:["業務改善","意思決定","情報整理"],def:h("採用選考フロー",{kind:"memo"},h("応募受付",{kind:"todo"}),h("書類確認",{kind:"todo"}),h("面接へ進めるか",{kind:"decision"},h("見送り連絡",{kind:"todo"}),h("面接設定",{kind:"todo"})),h("面接・評価",{kind:"todo"}),h("採用判断",{kind:"decision"},h("不採用連絡",{kind:"todo"}),h("内定提示",{kind:"decision"})),h("入社準備",{kind:"todo"}))},{name:"教育オンボーディングフロー",cat:"学習・知識整理",layout:"flowchart",desc:"新人・異動者の初期教育を準備・実践・確認・独り立ちまで整理",tags:["学習計画","業務改善","目標達成"],def:h("教育オンボーディングフロー",{kind:"memo"},h("事前準備",{kind:"todo"}),h("初日説明",{kind:"todo"}),h("基本作業の練習",{kind:"todo"}),h("理解度確認",{kind:"decision"},h("再説明・追加練習",{kind:"todo"}),h("実務へ移行",{kind:"todo"})),h("1週間レビュー",{kind:"todo",status:"review"}),h("独り立ち判断",{kind:"decision"}))},{name:"習慣化実行フロー",cat:"目標・成長",layout:"flowchart",desc:"習慣化をトリガー・最小行動・記録・失敗時再開まで実行順に設計",tags:["習慣化","目標達成","振り返り"],def:h("習慣化実行フロー",{kind:"memo"},h("トリガーを決める",{kind:"todo"}),h("最小行動を決める",{kind:"todo"}),h("実行する",{kind:"todo",status:"active"}),h("記録する",{kind:"todo"}),h("続いたか",{kind:"decision"},h("失敗時の再開条件",{kind:"risk"}),h("報酬を設定",{kind:"action"})),h("週次見直し",{kind:"todo",reviewCycle:"週次"}))},{name:"店舗開店前チェックフロー",cat:"業務・運用改善",layout:"flowchart",desc:"開店前の人員・売場・設備・連絡事項をチェックして営業開始へつなげる",tags:["業務改善","チェックリスト","問題発見"],def:Be("店舗開店前チェックフロー",h("開始: 出勤・鍵開け",{kind:"start"}),h("前日引き継ぎを確認",{kind:"document"}),h("人員・シフト確認",{kind:"check"}),h("売場・清掃状態確認",{kind:"check"}),h("設備・レジ起動確認",{kind:"data"}),h("異常はあるか",{kind:"decision"},h("責任者へ報告",{kind:"risk",priority:"high"})),h("朝礼・重点共有",{kind:"process"}),h("営業開始",{kind:"end"}))},{name:"店舗閉店・レジ締めフロー",cat:"業務・運用改善",layout:"flowchart",desc:"閉店作業・現金照合・日報作成・施錠までの抜け漏れを防ぐ",tags:["業務改善","数値管理","チェックリスト"],def:Be("店舗閉店・レジ締めフロー",h("開始: 閉店時刻確認",{kind:"start"}),h("売場片付け・清掃",{kind:"process"}),h("レジ売上を集計",{kind:"data",kpiTarget:"差異ゼロ"}),h("現金・売上差異はあるか",{kind:"decision"},h("差異原因を記録",{kind:"document"})),h("日報を作成",{kind:"document"}),h("翌日引き継ぎを記入",{kind:"document"}),h("施錠・退店",{kind:"end"}))},{name:"在庫発注フロー",cat:"業務・運用改善",layout:"flowchart",desc:"在庫確認から発注判断・承認・納品確認までを標準化",tags:["業務改善","数値管理","リスク管理"],def:Be("在庫発注フロー",h("開始: 在庫データ確認",{kind:"start"}),h("欠品・過剰在庫を確認",{kind:"data"}),h("発注が必要か",{kind:"decision"},h("発注見送り理由を記録",{kind:"document"})),h("発注数量を計算",{kind:"kpi"}),h("承認者へ申請",{kind:"approval"}),h("発注登録",{kind:"data"}),h("納品・検品",{kind:"check"}),h("在庫反映完了",{kind:"end"}))},{name:"返品・交換対応フロー",cat:"顧客・市場理解",layout:"flowchart",desc:"返品交換の条件確認・判断・記録・再発防止までの顧客対応フロー",tags:["顧客理解","業務改善","リスク管理"],def:Be("返品・交換対応フロー",h("開始: 申し出受付",{kind:"start"}),h("購入情報・商品状態確認",{kind:"check"}),h("条件を満たすか",{kind:"decision"},h("対応不可理由を説明",{kind:"return"})),h("返品または交換方法を案内",{kind:"process"}),h("処理をシステム登録",{kind:"data"}),h("返金・交換品手配",{kind:"process"}),h("発生理由を記録",{kind:"document"}),h("対応完了",{kind:"end"}))},{name:"クレーム一次対応フロー",cat:"顧客・市場理解",layout:"flowchart",desc:"初期受け止め・事実確認・エスカレーション・一次回答を整理",tags:["顧客理解","問題発見","リスク管理"],def:Be("クレーム一次対応フロー",h("開始: クレーム受付",{kind:"start"}),h("内容を傾聴・要約",{kind:"process"}),h("事実情報を記録",{kind:"document"}),h("重大リスクか",{kind:"decision"},h("責任者へ即時エスカレーション",{kind:"risk",priority:"high"})),h("一次回答方針を決める",{kind:"approval"}),h("顧客へ回答",{kind:"process"}),h("再発防止メモを残す",{kind:"document"}),h("一次対応完了",{kind:"end"}))},{name:"顧客フォローアップフロー",cat:"顧客・市場理解",layout:"flowchart",desc:"購入後・商談後のフォローを担当・期限・次提案まで運用する",tags:["顧客理解","タスク分解","目標達成"],def:Be("顧客フォローアップフロー",h("開始: フォロー対象抽出",{kind:"start"}),h("顧客状況を確認",{kind:"data"}),h("連絡目的を決める",{kind:"process"}),h("連絡実施",{kind:"todo",status:"active"}),h("反応は良好か",{kind:"decision"},h("不安・不満を記録",{kind:"risk"})),h("次回提案・次アクション設定",{kind:"action"}),h("CRMへ記録",{kind:"data"}),h("フォロー完了",{kind:"end"}))},{name:"新規商談フロー",cat:"顧客・市場理解",layout:"flowchart",desc:"リード獲得からヒアリング・提案・クロージングまでを管理",tags:["顧客理解","計画立案","数値管理"],def:Be("新規商談フロー",h("開始: リード獲得",{kind:"start"}),h("初回接触",{kind:"process"}),h("課題ヒアリング",{kind:"document"}),h("提案価値を整理",{kind:"deliverable"}),h("提案実施",{kind:"process"}),h("受注見込みは高いか",{kind:"decision"},h("失注理由を記録",{kind:"document"})),h("条件調整・クロージング",{kind:"approval"}),h("受注・引き継ぎ",{kind:"end"}))},{name:"見積提出フロー",cat:"業務・運用改善",layout:"flowchart",desc:"要件確認・見積作成・承認・提出・フォローを標準化",tags:["業務改善","意思決定","顧客理解"],def:Be("見積提出フロー",h("開始: 見積依頼受付",{kind:"start"}),h("要件・条件確認",{kind:"document"}),h("不明点はあるか",{kind:"decision"},h("顧客へ確認",{kind:"return"})),h("見積作成",{kind:"document"}),h("社内承認",{kind:"approval"}),h("顧客へ提出",{kind:"deliverable"}),h("回答期限を設定",{kind:"todo"}),h("提出完了",{kind:"end"}))},{name:"契約レビュー・締結フロー",cat:"業務・運用改善",layout:"flowchart",desc:"契約書確認・リスク判断・修正・締結・保管までの流れ",tags:["リスク管理","意思決定","業務改善"],def:Be("契約レビュー・締結フロー",h("開始: 契約書受領",{kind:"start"}),h("契約条件を確認",{kind:"document"}),h("リスク条項はあるか",{kind:"decision"},h("法務・責任者へ相談",{kind:"risk",priority:"high"})),h("修正案を作成",{kind:"document"}),h("相手先と合意",{kind:"approval"}),h("締結処理",{kind:"process"}),h("保管・関係者共有",{kind:"data"}),h("締結完了",{kind:"end"}))},{name:"請求・入金確認フロー",cat:"数字・評価",layout:"flowchart",desc:"請求書発行・送付・入金確認・未入金対応を管理",tags:["数値管理","業務改善","リスク管理"],def:Be("請求・入金確認フロー",h("開始: 請求対象確認",{kind:"start"}),h("請求書作成",{kind:"document"}),h("内容チェック",{kind:"check"}),h("請求書送付",{kind:"deliverable"}),h("入金予定日を登録",{kind:"data"}),h("入金済みか",{kind:"decision"},h("督促・確認連絡",{kind:"risk",priority:"high"})),h("消込処理",{kind:"data"}),h("完了",{kind:"end"}))},{name:"経費精算フロー",cat:"業務・運用改善",layout:"flowchart",desc:"領収書回収・申請・承認・支払い・差戻しを整理",tags:["業務改善","意思決定","情報整理"],def:Be("経費精算フロー",h("開始: 領収書を回収",{kind:"start"}),h("申請内容を入力",{kind:"data"}),h("証憑を添付",{kind:"document"}),h("規程に合うか",{kind:"decision"},h("差戻し・修正",{kind:"return"})),h("上長承認",{kind:"approval"}),h("経理確認",{kind:"check"}),h("支払い・精算反映",{kind:"data"}),h("精算完了",{kind:"end"}))},{name:"稟議作成フロー",cat:"業務・運用改善",layout:"flowchart",desc:"目的・費用対効果・リスクを整理して承認まで進める",tags:["意思決定","計画立案","リスク管理"],def:Be("稟議作成フロー",h("開始: 起案テーマ決定",{kind:"start"}),h("目的・背景を整理",{kind:"document"}),h("費用対効果を試算",{kind:"kpi"}),h("リスクと代替案を記載",{kind:"risk"}),h("関係者レビュー",{kind:"approval"}),h("承認されたか",{kind:"decision"},h("差戻し対応",{kind:"return"})),h("実行準備へ移行",{kind:"action"}),h("稟議完了",{kind:"end"}))},{name:"プロジェクト立ち上げフロー",cat:"計画・推進",layout:"flowchart",desc:"目的定義・体制・キックオフ・初回タスク化までの立ち上げ手順",tags:["計画立案","タスク分解","会議前"],def:Be("プロジェクト立ち上げフロー",h("開始: 目的を定義",{kind:"start"}),h("成果物と完了条件を決める",{kind:"deliverable"}),h("関係者・体制を決める",{kind:"process"}),h("リスクを洗い出す",{kind:"risk"}),h("キックオフ会議",{kind:"process"}),h("初回タスクを割り当てる",{kind:"todo"}),h("進捗確認サイクルを設定",{kind:"check",reviewCycle:"週次"}),h("立ち上げ完了",{kind:"end"}))},{name:"変更管理フロー",cat:"計画・推進",layout:"flowchart",desc:"仕様変更・業務変更の影響確認から承認・反映までを整理",tags:["リスク管理","意思決定","業務改善"],def:Be("変更管理フロー",h("開始: 変更依頼受付",{kind:"start"}),h("変更内容を記録",{kind:"document"}),h("影響範囲を確認",{kind:"risk"}),h("対応可否を判断",{kind:"decision"},h("見送り理由を返信",{kind:"return"})),h("工数・期限を見積もる",{kind:"kpi"}),h("承認を得る",{kind:"approval"}),h("変更を反映",{kind:"action"}),h("関係者へ共有",{kind:"end"}))},{name:"リスクエスカレーションフロー",cat:"課題・原因分析",layout:"flowchart",desc:"リスク検知から一次判断・報告・暫定対応・再確認までを明確化",tags:["リスク管理","問題発見","業務改善"],def:Be("リスクエスカレーションフロー",h("開始: リスク検知",{kind:"start"}),h("事実と影響を記録",{kind:"document"}),h("重大度を判定",{kind:"decision"},h("即時エスカレーション",{kind:"risk",priority:"high"})),h("暫定対応を決める",{kind:"action"}),h("責任者承認",{kind:"approval"}),h("対応実施",{kind:"process"}),h("再発防止策を登録",{kind:"document"}),h("クローズ",{kind:"end"}))},{name:"品質チェックフロー",cat:"業務・運用改善",layout:"flowchart",desc:"成果物・商品・作業結果の品質確認と差戻しを標準化",tags:["業務改善","問題発見","チェックリスト"],def:Be("品質チェックフロー",h("開始: チェック対象受領",{kind:"start"}),h("チェック基準を確認",{kind:"document"}),h("一次チェック",{kind:"check"}),h("基準を満たすか",{kind:"decision"},h("修正依頼・差戻し",{kind:"return"})),h("二次チェック",{kind:"check"}),h("承認",{kind:"approval"}),h("成果物として納品",{kind:"deliverable"}),h("完了",{kind:"end"}))},{name:"マニュアル更新フロー",cat:"業務・運用改善",layout:"flowchart",desc:"変更点の収集・改訂・レビュー・周知・定着確認を回す",tags:["業務改善","情報整理","学習計画"],def:Be("マニュアル更新フロー",h("開始: 更新要望を収集",{kind:"start"}),h("現行手順との差分確認",{kind:"document"}),h("改訂案を作成",{kind:"document"}),h("現場レビュー",{kind:"approval"}),h("分かりにくい点はあるか",{kind:"decision"},h("追記・修正",{kind:"return"})),h("最新版を公開",{kind:"deliverable"}),h("周知・教育",{kind:"process"}),h("定着確認",{kind:"end"}))},{name:"データ集計・報告フロー",cat:"数字・評価",layout:"flowchart",desc:"データ取得・集計・異常値確認・報告・次アクション化までを整理",tags:["数値管理","情報整理","意思決定"],def:Be("データ集計・報告フロー",h("開始: 集計目的確認",{kind:"start"}),h("データを取得",{kind:"data"}),h("集計・加工",{kind:"process"}),h("異常値はあるか",{kind:"decision"},h("原因を確認",{kind:"cause"})),h("示唆をまとめる",{kind:"document"}),h("報告資料を作成",{kind:"deliverable"}),h("次アクションを決める",{kind:"action"}),h("報告完了",{kind:"end"}))},{name:"キャンペーン実施フロー",cat:"発想・企画",layout:"flowchart",desc:"企画・承認・準備・実施・効果測定までの販促実行フロー",tags:["企画立案","計画立案","数値管理"],def:Be("キャンペーン実施フロー",h("開始: 目的とKPI設定",{kind:"start"}),h("対象顧客・訴求を決める",{kind:"process"}),h("施策案を作成",{kind:"document"}),h("予算・リスク確認",{kind:"risk"}),h("実施承認",{kind:"approval"}),h("告知・実施",{kind:"action",status:"active"}),h("効果測定",{kind:"kpi"}),h("振り返り完了",{kind:"end"}))},{name:"会議準備フロー",cat:"会議・対話",layout:"flowchart",desc:"目的・参加者・資料・論点・決定事項を会議前に整える",tags:["会議前","情報整理","意思決定"],def:Be("会議準備フロー",h("開始: 会議目的確認",{kind:"start"}),h("決めたいことを明確化",{kind:"decision"}),h("参加者を決める",{kind:"process"}),h("資料・データを準備",{kind:"document"}),h("論点と時間配分を決める",{kind:"process"}),h("事前共有",{kind:"deliverable"}),h("不足情報はあるか",{kind:"decision"},h("追加確認",{kind:"return"})),h("準備完了",{kind:"end"}))},{name:"会議運営フロー",cat:"会議・対話",layout:"flowchart",desc:"開始・論点確認・議論・決定・アクション確認までを進行する",tags:["会議記録","意思決定","タスク分解"],def:Be("会議運営フロー",h("開始: 目的共有",{kind:"start"}),h("議題と時間を確認",{kind:"document"}),h("論点ごとに議論",{kind:"process"}),h("決定できたか",{kind:"decision"},h("持ち帰り事項化",{kind:"return"})),h("担当・期限を決める",{kind:"todo"}),h("決定事項を記録",{kind:"document"}),h("次回確認日を設定",{kind:"check"}),h("終了",{kind:"end"}))},{name:"入社手続きフロー",cat:"業務・運用改善",layout:"flowchart",desc:"内定承諾後の書類・アカウント・初日準備・受け入れを管理",tags:["業務改善","学習計画","情報整理"],def:Be("入社手続きフロー",h("開始: 入社日確定",{kind:"start"}),h("必要書類を案内",{kind:"document"}),h("書類回収済みか",{kind:"decision"},h("提出依頼",{kind:"return"})),h("アカウント・備品準備",{kind:"data"}),h("初日スケジュール作成",{kind:"document"}),h("受け入れ担当へ共有",{kind:"deliverable"}),h("初日フォロー",{kind:"process"}),h("受け入れ完了",{kind:"end"}))},{name:"退職手続きフロー",cat:"業務・運用改善",layout:"flowchart",desc:"退職申出から引き継ぎ・貸与物返却・権限停止までを整理",tags:["業務改善","リスク管理","情報整理"],def:Be("退職手続きフロー",h("開始: 退職申出受付",{kind:"start"}),h("退職日・手続きを確認",{kind:"document"}),h("引き継ぎ計画を作成",{kind:"document"}),h("未完了タスクはあるか",{kind:"decision"},h("担当変更・期限設定",{kind:"return"})),h("貸与物返却確認",{kind:"check"}),h("権限停止・データ保全",{kind:"risk"}),h("最終確認",{kind:"approval"}),h("手続き完了",{kind:"end"}))},{name:"学習復習サイクルフロー",cat:"学習・知識整理",layout:"flowchart",desc:"学習・演習・復習・アウトプット・弱点補強を行動サイクル化",tags:["学習計画","習慣化","目標達成"],def:Be("学習復習サイクルフロー",h("開始: 学習テーマ決定",{kind:"start"}),h("教材を読む・見る",{kind:"process"}),h("演習する",{kind:"todo",status:"active"}),h("理解できたか",{kind:"decision"},h("弱点をメモ",{kind:"document"})),h("アウトプットする",{kind:"deliverable"}),h("復習日を設定",{kind:"check",reviewCycle:"翌日・1週間後"}),h("進捗を記録",{kind:"data"}),h("1サイクル完了",{kind:"end"}))},{name:"習慣リカバリーフロー",cat:"目標・成長",layout:"flowchart",desc:"習慣が途切れた時に責めずに原因確認・最小再開へ戻す",tags:["習慣化","振り返り","目標達成"],def:Be("習慣リカバリーフロー",h("開始: 途切れたことに気づく",{kind:"start"}),h("原因を1つだけ確認",{kind:"cause"}),h("今日できる最小行動を選ぶ",{kind:"decision"}),h("5分だけ実行",{kind:"todo",status:"active"}),h("記録する",{kind:"data"}),h("妨害要因を減らす",{kind:"risk"}),h("次のトリガーを設定",{kind:"check"}),h("再開完了",{kind:"end"}))},{name:"意思決定レビュー・実行フロー",cat:"会議・対話",layout:"flowchart",desc:"決定事項を根拠・担当・実行・確認まで落とし込む",tags:["意思決定","会議記録","タスク分解"],def:Be("意思決定レビュー・実行フロー",h("開始: 決定事項を確認",{kind:"start"}),h("判断根拠を記録",{kind:"document"}),h("未解決リスクはあるか",{kind:"decision"},h("追加検討へ差戻し",{kind:"return"})),h("担当・期限を決める",{kind:"todo"}),h("実行開始",{kind:"action",status:"active"}),h("確認指標を設定",{kind:"kpi"}),h("レビュー日を設定",{kind:"check",reviewCycle:"週次"}),h("実行管理へ移行",{kind:"end"}))},{name:"顧客対応スイムレーン",cat:"顧客・市場理解",layout:"swimlaneH",desc:"顧客・担当者・責任者で問い合わせ対応の受け渡しを見える化",tags:["顧客理解","業務改善","リスク管理"],flowLanes:["顧客","担当者","責任者"],def:Be("顧客対応スイムレーン",h("開始: 問い合わせ発生",{kind:"start",lane:0}),h("受付・要件確認",{kind:"process",lane:1}),h("一次回答可能か",{kind:"decision",lane:1}),h("責任者判断",{kind:"approval",lane:2}),h("回答・対応実施",{kind:"process",lane:1}),h("顧客確認",{kind:"check",lane:0}),h("記録・再発防止",{kind:"document",lane:1}),h("完了",{kind:"end",lane:1}))},{name:"承認スイムレーン",cat:"業務・運用改善",layout:"swimlaneH",desc:"申請者・確認者・承認者の差戻しを含む承認業務フロー",tags:["意思決定","業務改善","リスク管理"],flowLanes:["申請者","確認者","承認者"],def:Be("承認スイムレーン",h("開始: 申請作成",{kind:"start",lane:0}),h("申請提出",{kind:"document",lane:0}),h("内容確認",{kind:"check",lane:1}),h("不備はあるか",{kind:"decision",lane:1}),h("承認判断",{kind:"approval",lane:2}),h("結果通知",{kind:"deliverable",lane:1}),h("実行・保管",{kind:"process",lane:0}),h("完了",{kind:"end",lane:0}))},{name:"店舗オペレーションスイムレーン",cat:"業務・運用改善",layout:"swimlaneV",desc:"店長・スタッフ・本部の店舗運用を縦スイムレーンで整理",tags:["業務改善","チェックリスト","数値管理"],flowLanes:["店長","スタッフ","本部"],def:Be("店舗オペレーションスイムレーン",h("開始: 本日の重点確認",{kind:"start",lane:0}),h("売場・在庫チェック",{kind:"check",lane:1}),h("数値状況を確認",{kind:"kpi",lane:0}),h("支援が必要か",{kind:"decision",lane:0}),h("本部へ相談",{kind:"approval",lane:2}),h("改善アクション実施",{kind:"action",lane:1}),h("日報共有",{kind:"document",lane:0}),h("完了",{kind:"end",lane:0}))},{name:"システム連携スイムレーン",cat:"業務・運用改善",layout:"swimlaneV",desc:"人・業務システム・外部サービスのデータ受け渡しを整理",tags:["業務改善","情報整理","リスク管理"],flowLanes:["人","業務システム","外部サービス"],def:Be("システム連携スイムレーン",h("開始: 入力依頼",{kind:"start",lane:0}),h("データ入力",{kind:"data",lane:0}),h("システム登録",{kind:"data",lane:1}),h("外部連携",{kind:"process",lane:2}),h("連携成功か",{kind:"decision",lane:1}),h("エラー確認・再送",{kind:"risk",lane:1}),h("結果通知",{kind:"deliverable",lane:0}),h("完了",{kind:"end",lane:0}))},{name:"なぜなぜ分析フィッシュボーン",cat:"課題・原因分析",layout:"fishbone",desc:"5つのなぜ視点それぞれを深掘り1〜5で掘り下げる原因分析フィッシュボーン",tags:["問題発見","原因分析","業務改善"],def:r("問題事象 (結果)",r("なぜ1",r("深掘り1"),r("深掘り2"),r("深掘り3"),r("深掘り4"),r("深掘り5")),r("なぜ2",r("深掘り1"),r("深掘り2"),r("深掘り3"),r("深掘り4"),r("深掘り5")),r("なぜ3",r("深掘り1"),r("深掘り2"),r("深掘り3"),r("深掘り4"),r("深掘り5")),r("なぜ4",r("深掘り1"),r("深掘り2"),r("深掘り3"),r("深掘り4"),r("深掘り5")),r("なぜ5",r("深掘り1"),r("深掘り2"),r("深掘り3"),r("深掘り4"),r("深掘り5")))},{name:"業務停滞の原因分析",cat:"業務・運用改善",layout:"fishbone",desc:"業務が前に進まない原因を目的・権限・情報・負荷・優先順位・仕組みで整理",tags:["問題発見","原因分析","業務改善"],def:r("業務停滞 (結果)",r("目的",r("目的が曖昧"),r("成果基準がない")),r("権限",r("判断者不明"),r("承認待ち")),r("情報",r("必要情報不足"),r("共有遅れ")),r("負荷",r("人手不足"),r("割込み多い")),r("優先順位",r("重要度不明"),r("期限不明")),r("仕組み",r("進捗確認なし"),r("標準手順なし")))},{name:"顧客満足低下の原因分析",cat:"顧客・市場理解",layout:"fishbone",desc:"顧客満足低下を期待値・接点・品質・速度・説明・フォローで分析",tags:["顧客理解","問題発見","原因分析"],def:r("顧客満足低下 (結果)",r("期待値",r("事前説明不足"),r("期待とのズレ")),r("接点",r("対応ばらつき"),r("態度・言葉遣い")),r("品質",r("不良・ミス"),r("安定しない")),r("速度",r("待ち時間"),r("返信遅れ")),r("説明",r("分かりにくい"),r("根拠不足")),r("フォロー",r("後追いなし"),r("記録不足")))},{name:"教育効果不足の原因分析",cat:"学習・知識整理",layout:"fishbone",desc:"研修や教育が成果につながらない原因を設計から現場定着まで分解",tags:["学習計画","原因分析","業務改善"],def:r("教育効果不足 (結果)",r("目的",r("期待行動が曖昧"),r("評価指標なし")),r("教材",r("難易度不一致"),r("現場例不足")),r("練習",r("反復不足"),r("実践機会なし")),r("上司",r("観察不足"),r("フィードバック不足")),r("現場",r("使う場面なし"),r("時間がない")),r("記録",r("成長が見えない"),r("振り返りなし")))},{name:"会議成果不足の原因分析",cat:"会議・対話",layout:"fishbone",desc:"会議が決定や実行につながらない原因を構造的に洗い出す",tags:["会議前","会議記録","原因分析"],def:r("会議成果不足 (結果)",r("目的",r("何を決めるか不明"),r("共有だけで終わる")),r("参加者",r("決定者不在"),r("関係者不足")),r("資料",r("論点不明"),r("データ不足")),r("進行",r("脱線"),r("時間配分なし")),r("決定",r("結論曖昧"),r("判断基準なし")),r("実行",r("担当・期限なし"),r("確認日なし")))},{name:"改善が続かない原因分析",cat:"業務・運用改善",layout:"fishbone",desc:"改善活動が一過性で終わる理由を運用・動機・測定・管理から分析",tags:["業務改善","習慣化","原因分析"],def:r("改善が続かない (結果)",r("目的",r("なぜやるか弱い"),r("成果が見えない")),r("負荷",r("手間が多い"),r("通常業務と衝突")),r("測定",r("効果指標なし"),r("変化が見えない")),r("役割",r("責任者不明"),r("巻き込み不足")),r("仕組み",r("定例確認なし"),r("標準化なし")),r("動機",r("称賛なし"),r("納得不足")))},{name:"目標未達の原因分析",cat:"目標・成長",layout:"fishbone",desc:"目標未達を目標設計・行動量・行動品質・環境・支援・レビューで分析",tags:["目標達成","問題発見","原因分析"],def:r("目標未達 (結果)",r("目標設計",r("高すぎる"),r("指標が曖昧")),r("行動量",r("実行回数不足"),r("時間不足")),r("行動品質",r("やり方が違う"),r("改善なし")),r("環境",r("集中できない"),r("障害が多い")),r("支援",r("相談先なし"),r("情報不足")),r("レビュー",r("確認頻度不足"),r("軌道修正なし")))},{name:"習慣が続かない原因分析",cat:"目標・成長",layout:"fishbone",desc:"習慣が途切れる原因をトリガー・負荷・環境・報酬・記録・再開で整理",tags:["習慣化","原因分析","振り返り"],def:r("習慣が続かない (結果)",r("トリガー",r("開始合図なし"),r("時間が固定されない")),r("負荷",r("大きすぎる"),r("準備が面倒")),r("環境",r("邪魔が多い"),r("道具が遠い")),r("報酬",r("達成感なし"),r("変化が見えない")),r("記録",r("見える化なし"),r("振り返りなし")),r("再開",r("失敗時ルールなし"),r("責めて止まる")))},{name:"売場不振の原因分析",cat:"業務・運用改善",layout:"fishbone",desc:"売場の不振を商品・陳列・接客・在庫・販促・数値管理で分析",tags:["業務改善","数値管理","原因分析"],def:r("売場不振 (結果)",r("商品",r("魅力不足"),r("品揃えズレ")),r("陳列",r("見つけにくい"),r("訴求不足")),r("接客",r("声かけ不足"),r("提案不足")),r("在庫",r("欠品"),r("過剰在庫")),r("販促",r("告知不足"),r("価格訴求弱い")),r("数値管理",r("確認不足"),r("改善遅れ")))},{name:"チーム連携不足の原因分析",cat:"業務・運用改善",layout:"fishbone",desc:"チーム連携の悪化を役割・情報共有・信頼・会議・ツール・管理で分析",tags:["業務改善","会議記録","原因分析"],def:r("チーム連携不足 (結果)",r("役割",r("責任範囲曖昧"),r("重複・抜け")),r("情報共有",r("共有タイミング遅い"),r("記録場所不明")),r("信頼",r("相談しづらい"),r("心理的安全性不足")),r("会議",r("決定不足"),r("確認不足")),r("ツール",r("使い分け不明"),r("通知過多")),r("管理",r("進捗不透明"),r("優先順位不一致")))},{name:"実行力強化マンダラ",cat:"目標・成長",layout:"mandala",desc:"実行力を目的・分解・時間・集中・記録・支援など8視点で鍛える",tags:["目標達成","習慣化","タスク分解"],def:r("実行力を高める",r("目的",r("なぜやるか"),r("得たい成果")),r("分解",r("最小タスク"),r("順番")),r("時間",r("固定枠"),r("締切")),r("集中",r("邪魔を減らす"),r("一つに絞る")),r("記録",r("進捗"),r("学び")),r("支援",r("相談相手"),r("巻き込み")),r("改善",r("障害除去"),r("やり方更新")),r("継続",r("報酬"),r("再開ルール")))},{name:"問題解決マンダラ",cat:"課題・原因分析",layout:"mandala",desc:"問題解決を事実・原因・打ち手・検証・再発防止まで8視点で整理",tags:["問題発見","原因分析","業務改善"],def:r("問題解決",r("事実",r("何が起きたか"),r("影響範囲")),r("あるべき姿",r("基準"),r("期待値")),r("ギャップ",r("差分"),r("優先度")),r("原因",r("直接原因"),r("根本原因")),r("打ち手",r("短期策"),r("恒久策")),r("検証",r("指標"),r("期限")),r("役割",r("担当"),r("承認者")),r("再発防止",r("標準化"),r("教育")))},{name:"店舗売上改善マンダラ",cat:"数字・評価",layout:"mandala",desc:"店舗売上改善を客数・単価・接客・売場・在庫・販促などで設計",tags:["数値管理","業務改善","目標達成"],def:r("店舗売上改善",r("客数",r("新規"),r("リピート")),r("単価",r("買上点数"),r("提案商品")),r("接客",r("声かけ"),r("提案力")),r("売場",r("陳列"),r("導線")),r("在庫",r("欠品防止"),r("重点商品")),r("販促",r("告知"),r("キャンペーン")),r("数値管理",r("日次確認"),r("差異分析")),r("育成",r("ロープレ"),r("振り返り")))},{name:"会議成果最大化マンダラ",cat:"会議・対話",layout:"mandala",desc:"会議を準備・進行・決定・実行確認まで成果につなげる",tags:["会議前","会議記録","意思決定"],def:r("会議成果最大化",r("目的",r("決めること"),r("共有すること")),r("参加者",r("決定者"),r("関係者")),r("資料",r("事実"),r("選択肢")),r("論点",r("問い"),r("優先順位")),r("進行",r("時間配分"),r("脱線防止")),r("決定",r("結論"),r("理由")),r("実行",r("担当"),r("期限")),r("確認",r("次回"),r("進捗")))},{name:"リーダー育成マンダラ",cat:"目標・成長",layout:"mandala",desc:"リーダー育成を視座・判断・育成・巻き込み・改善で整理",tags:["学習計画","目標達成","業務改善"],def:r("リーダー育成",r("視座",r("全体最適"),r("先読み")),r("判断",r("基準"),r("優先順位")),r("育成",r("任せ方"),r("フィードバック")),r("巻き込み",r("目的共有"),r("合意形成")),r("改善",r("課題発見"),r("仕組み化")),r("数値",r("KPI理解"),r("差異分析")),r("対話",r("傾聴"),r("問い")),r("自己管理",r("時間"),r("振り返り")))},{name:"業務標準化マンダラ",cat:"業務・運用改善",layout:"mandala",desc:"業務標準化を手順・品質・教育・例外対応・改善で設計",tags:["業務改善","情報整理","チェックリスト"],def:r("業務標準化",r("目的",r("標準化する理由"),r("対象範囲")),r("手順",r("工程"),r("順番")),r("品質",r("基準"),r("チェック")),r("教育",r("教材"),r("練習")),r("例外",r("判断基準"),r("相談先")),r("記録",r("ログ"),r("更新履歴")),r("改善",r("現場の声"),r("見直し")),r("定着",r("確認頻度"),r("責任者")))},{name:"顧客理解深掘りマンダラ",cat:"顧客・市場理解",layout:"mandala",desc:"顧客理解を状況・悩み・期待・行動・障害・価値で深める",tags:["顧客理解","情報整理","企画立案"],def:r("顧客理解",r("状況",r("属性"),r("利用場面")),r("悩み",r("困りごと"),r("不満")),r("期待",r("得たい成果"),r("理想")),r("行動",r("選び方"),r("比較先")),r("障害",r("不安"),r("面倒")),r("価値",r("機能価値"),r("感情価値")),r("接点",r("認知"),r("購入後")),r("仮説検証",r("質問"),r("観察")))},{name:"個人KPI改善マンダラ",cat:"数字・評価",layout:"mandala",desc:"個人目標を行動量・品質・時間・学習・支援まで分解する",tags:["数値管理","目標達成","習慣化"],def:r("個人KPI改善",r("目標",r("KGI"),r("期限")),r("先行指標",r("行動量"),r("接触数")),r("品質",r("成功率"),r("改善点")),r("時間",r("集中枠"),r("締切")),r("学習",r("知識"),r("練習")),r("支援",r("相談"),r("同行")),r("記録",r("日次"),r("週次")),r("改善",r("仮説"),r("次の一手")))},{name:"健康習慣マンダラ",cat:"目標・成長",layout:"mandala",desc:"健康習慣を睡眠・食事・運動・ストレス・記録・環境で整える",tags:["習慣化","目標達成","振り返り"],def:r("健康習慣",r("睡眠",r("就寝時刻"),r("起床時刻")),r("食事",r("量"),r("栄養")),r("運動",r("歩数"),r("筋力")),r("ストレス",r("休憩"),r("相談")),r("環境",r("道具"),r("片付け")),r("記録",r("体調"),r("実行")),r("報酬",r("楽しみ"),r("達成感")),r("見直し",r("週次"),r("妨害対策")))},{name:"学習アウトプットマンダラ",cat:"学習・知識整理",layout:"mandala",desc:"学習を読むだけで終わらせず、演習・説明・制作・発信まで展開する",tags:["学習計画","情報整理","目標達成"],def:r("学習アウトプット",r("目的",r("何のため"),r("到達点")),r("入力",r("教材"),r("講義")),r("整理",r("ノート"),r("用語")),r("演習",r("問題"),r("実践")),r("説明",r("人に話す"),r("要約")),r("制作",r("成果物"),r("サンプル")),r("発信",r("共有"),r("投稿")),r("確認",r("テスト"),r("レビュー")))}];var Mt=typeof window<"u"&&typeof window.electron<"u",L0="1.77.0",Vo=["flowchart","swimlaneH","swimlaneV"],_0=["radial","right","bidir","logic","org","fishbone","mandala","flowchart","swimlaneH","swimlaneV"],Ag="mindmap-template-favorites-v1",Pg="mindmap-template-recents-v1",Wg="mindmap-backups-v1",D0=typeof window<"u"&&window.matchMedia?window.matchMedia("(max-width: 768px)").matches:!1;function wn(e,t){let n=document.createElement("a");n.href=URL.createObjectURL(e),n.download=t,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),5e3)}function I0(e,t=2){return new Promise((n,o)=>{let i=new Image;i.onload=()=>{let l=e.match(/width="(\d+)" height="(\d+)"/),u=l?+l[1]:i.width,d=l?+l[2]:i.height,f=document.createElement("canvas");f.width=u*t,f.height=d*t;let p=f.getContext("2d");p.fillStyle="#f8fafc",p.fillRect(0,0,f.width,f.height),p.scale(t,t),p.drawImage(i,0,0),f.toBlob(y=>y?n(y):o(new Error("PNG生成失敗")),"image/png")},i.onerror=()=>o(new Error("SVG読み込み失敗")),i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(e)})}var O0=e=>new Promise((t,n)=>{let o=new FileReader;o.onload=()=>t(String(o.result).split(",")[1]),o.onerror=n,o.readAsDataURL(e)});function A0(){try{return JSON.parse(window.localStorage.getItem(Mc))||[]}catch{return[]}}function zg(e){try{let t=JSON.parse(window.localStorage.getItem(e))||[];return Array.isArray(t)?t.filter(n=>typeof n=="string"):[]}catch{return[]}}function Jc(){if(window.__mmSafe)return window.__mmSafe.backups().filter(t=>t&&t.id&&t.data).slice(0,8);try{let e=JSON.parse(window.localStorage.getItem(Wg))||[];return Array.isArray(e)?e.filter(t=>t&&t.id&&t.data).slice(0,8):[]}catch{return[]}}function ui(e){return e.id?`mine:${e.id}`:`builtin:${e.name}`}function Ma(e){let t=e.layout||"radial",n=e.tags||[],o=e.name||"",i=e.cat||"",l=[o,e.desc,i,...n].filter(Boolean).join(" "),u="テーマを分解し、論点・行動・確認事項を一枚で整理したいとき。";t==="fishbone"?u="問題の原因を観点別に洗い出し、優先原因を見つけたいとき。":t==="mandala"?u="中心テーマを8領域に広げ、目標や企画を行動へ落としたいとき。":Vo.includes(t)?u="手順・判断・担当・戻り線を含む業務の流れを見える化したいとき。":t==="logic"?u="結論・原因・施策を階層で分け、抜け漏れを確認したいとき。":t==="org"?u="役割・責任・構成要素を上下関係で整理したいとき。":t==="right"?u="会議メモや計画を、上から順に読みやすく整理したいとき。":t==="bidir"&&(u="賛否・現状と理想・比較対象など、左右に分けて考えたいとき。"),n.includes("会議前")&&(u="会議前に論点・確認事項・決めたいことを整理したいとき。"),n.includes("比較検討")&&(u="複数案を同じ観点で比べ、判断材料をそろえたいとき。"),n.includes("習慣化")&&(u="続けたい行動を小さく設計し、記録と見直しまで決めたいとき。"),(n.includes("問題発見")||n.includes("原因分析"))&&(u=t==="fishbone"?"問題の背景を観点別に深掘りし、真因候補を整理したいとき。":"違和感や未達の原因を分解し、次に調べる点を明確にしたいとき。"),l.includes("OKR")&&(u="ObjectiveとKRを行動・リスク・確認頻度まで接続したいとき。"),l.includes("なぜなぜ")&&(u="5つのなぜを並行して深掘りし、原因の枝を比較したいとき。");let d="空欄を問いとして埋め、重要ノードに担当・期限・優先度を付けます。";return t==="fishbone"?d="各骨に事実を入れ、濃い原因に対策・担当・期限ノードを追加します。":t==="mandala"?d="8項目を埋め、最重要セルから今日やる行動を3つ追加します。":Vo.includes(t)?d="開始・終了・判断分岐・担当・戻り線を確認し、改善点を生成します。":t==="logic"?d="上位結論から下位要素へ、重複と抜けを直して実行案を残します。":t==="org"?d="各役割の責任範囲を補い、未決の担当をタスク化します。":t==="bidir"&&(d="左右の観点をそろえ、差分・リスク・判断基準を追記します。"),n.includes("会議記録")&&(d="決定事項・未決事項・宿題に担当と期限を付けます。"),n.includes("比較検討")&&(d="評価基準を固定し、各候補の差分と採用条件を書きます。"),n.includes("習慣化")&&(d="最小行動・トリガー・記録方法を決め、最初の7日を予定化します。"),l.includes("OKR")&&(d="KRごとにイニシアチブ、オーナー、リスク、チェック頻度を確認します。"),l.includes("なぜなぜ")&&(d="各なぜの深掘りを事実で埋め、共通原因を対策候補にします。"),{use:u,next:d}}function Zc(e){let t=e.nodes||null,n=t?.root,o={nodeCount:0,depth:0,topNodes:[],leafCount:0,flowEdgeCount:(e.flowEdges||[]).length,laneCount:(e.flowLanes||[]).length};if(t&&n){let i=function(l,u){if(!t[l])return;let f=Le(t,l);o.nodeCount+=1,o.depth=Math.max(o.depth,u),f.length||(o.leafCount+=1),f.forEach(p=>i(p,u+1))};return i("root",1),o.topNodes=Le(t,"root").map(l=>t[l]?.text).filter(Boolean).slice(0,8),o}if(e.def){let i=function(l,u){let d=l.children||[];o.nodeCount+=1,o.depth=Math.max(o.depth,u),d.length||(o.leafCount+=1),d.forEach(f=>i(f,u+1))};i(e.def,1),o.topNodes=(e.def.children||[]).map(l=>l.text).filter(Boolean).slice(0,8)}return o}function P0(e){let t=e.layout||"radial",n=e.tags||[],o=[e.name,e.desc,e.cat,...n].filter(Boolean).join(" "),i=Zc(e).topNodes.slice(0,4),l=["中心テーマを自分の案件名・課題名に置き換える"];return t==="fishbone"?(l.push("結果ノードを「いつ・どこで・何が起きたか」の事実で書く"),l.push("各骨に推測ではなく観察事実・数値・具体例を入れる"),l.push("濃い原因候補に対策ノードを追加し、担当・期限を決める")):t==="mandala"?(l.push("8項目を一通り埋め、空欄を残した場所を仮説として扱う"),l.push("重要度が高いセルを3つ選び、具体行動を追加する"),l.push("最初の1週間で確認する指標・記録方法を決める")):Vo.includes(t)?(l.push("開始・終了・判断分岐・戻り線が足りているか確認する"),l.push("各工程に担当・期限・必要な入力物を入れる"),l.push("品質チェックの指摘を直し、改善点を生成する")):t==="logic"?(l.push("上位テーマと下位要素の因果・包含関係を確認する"),l.push("重複・抜け・粒度違いを直し、実行案を末端に追加する")):t==="org"?(l.push("役割・成果物・責任範囲が上下関係で自然か確認する"),l.push("担当未定の作業に担当者と期限を付ける")):(l.push("主要ノードを上から埋め、不要な枝は削除する"),l.push("重要ノードに担当・期限・優先度を付ける")),i.length&&l.push(`まず確認する枝: ${i.join(" / ")}`),n.includes("会議前")&&l.push("会議で決めること・持ち帰ることを明確にする"),n.includes("会議記録")&&l.push("決定事項・宿題・未決事項を分け、宿題に期限を付ける"),n.includes("比較検討")&&l.push("評価軸を固定し、各候補を同じ基準で比べる"),n.includes("習慣化")&&l.push("最小行動・トリガー・記録方法を決める"),o.includes("OKR")&&l.push("KRごとにイニシアチブ・オーナー・リスク・チェック頻度を確認する"),o.includes("なぜなぜ")&&l.push("各なぜを事実で埋め、共通原因を再発防止策へつなげる"),[...new Set(l)].slice(0,7)}function z0(e){let t=e.layout||"radial",n=e.tags||[],o=[e.name,e.desc,e.cat,...n].filter(Boolean).join(" "),i=["枝を増やすだけで、判断・行動・期限に落ちていない","似た内容のノードが重複し、優先順位が見えない"],l=["重要ノードに担当・期限・優先度が入っている","次に確認する日付またはレビュー頻度が決まっている"];return t==="fishbone"?(i=["原因が推測や感想だけで、事実・数値・発生条件がない","原因候補を並べたまま、真因候補と対策が分かれていない"],l=["各骨に具体例が入り、濃い原因候補が3つ以内に絞られている","真因候補ごとに対策・担当・期限・検証方法がある"]):t==="mandala"?(i=["8項目を埋めただけで、具体行動へ落ちていない","すべてを同じ重要度で扱い、最初にやることが決まっていない"],l=["8項目のうち最重要3つが選ばれている","各重要項目に、今日または今週やる最小行動がある"]):Vo.includes(t)?(i=["判断分岐の戻り線・終了条件・例外処理が抜けている","担当や入力物がないため、実際の運用に移せない"],l=["開始・終了・判断・戻り線が揃っている","各工程に担当・期限・必要な入力物がある"]):t==="logic"&&(i=["同じ階層に原因・施策・結果が混ざっている","MECEにこだわりすぎて、実行案が弱くなる"],l=["上位と下位の関係が説明できる","末端ノードに実行案または確認項目がある"]),n.includes("比較検討")&&(i.push("候補ごとに評価軸が違い、比較になっていない"),l.push("すべての候補を同じ評価軸で見ている")),n.includes("会議前")&&(i.push("議題はあるが、決めることが明確でない"),l.push("会議で決めること・持ち帰ることが分かれている")),o.includes("OKR")&&(i=["Objectiveが曖昧で、KRが行動リストになっている","KRにオーナー・リスク・確認頻度がない"],l=["ObjectiveとKR1〜3が対応している","各KRにイニシアチブ・オーナー・リスク・チェック頻度がある"]),o.includes("なぜなぜ")&&(i=["人の責任追及になり、仕組みの原因まで届いていない","なぜの深掘りが事実でなく推測になっている"],l=["各なぜが事実で説明されている","共通原因が再発防止策に接続されている"]),{pitfalls:[...new Set(i)].slice(0,4),done:[...new Set(l)].slice(0,4)}}function di(e){let t=[],n=new Set(["process","decision","approval","document","data","wait","return","check","deliverable","todo","action","kpi","risk"]);function o(l,u){let d=e[l];if(!d)return;let f=l==="root"?[d.text]:[...u,d.text];l!=="root"&&(n.has(d.kind||"memo")||d.dueDate||d.assignee||d.status&&d.status!=="none"||d.priority==="high"||d.checked)&&t.push({id:l,text:d.text,kind:d.kind||"memo",status:d.checked?"done":d.status||"none",priority:d.priority||"medium",dueDate:d.dueDate||"",assignee:d.assignee||"",kpi:[d.kpiCurrent,d.kpiTarget].filter(Boolean).join(" / "),reviewCycle:d.reviewCycle||"",path:f.slice(0,-1).join(" > ")}),Le(e,l).forEach(y=>o(y,f))}o("root",[]);let i={high:0,medium:1,low:2};return t.sort((l,u)=>(l.status==="done"==(u.status==="done")?0:l.status==="done"?1:-1)||(l.dueDate||"9999-99-99").localeCompare(u.dueDate||"9999-99-99")||(i[l.priority]??1)-(i[u.priority]??1))}function F0(e){let t=di(e.nodes),n=t.filter(f=>f.status!=="done"),o=[],i={noAssignee:0,noDue:0,noStatus:0,noReview:0,candidates:0};n.forEach(f=>{f.assignee||(i.noAssignee+=1,o.push({type:"noAssignee",id:f.id,title:"担当未設定",detail:f.text,action:"担当を入れる"})),f.dueDate||(i.noDue+=1,o.push({type:"noDue",id:f.id,title:"期限未設定",detail:f.text,action:"7日後"})),(!f.status||f.status==="none")&&(i.noStatus+=1,o.push({type:"noStatus",id:f.id,title:"状態未設定",detail:f.text,action:"未着手"})),(f.kind==="kpi"||f.kind==="risk"||f.kind==="check")&&!f.reviewCycle&&(i.noReview+=1,o.push({type:"noReview",id:f.id,title:"確認頻度未設定",detail:f.text,action:"毎週"}))});function l(f,p,y){let w=e.nodes[f];if(!w)return;let g=Le(e.nodes,f),x=f==="root"?[w.text]:[...y,w.text],E=w.kind!=="memo"||w.dueDate||w.assignee||w.status&&w.status!=="none"||w.checked;f!=="root"&&p>=2&&!g.length&&!E&&String(w.text||"").trim()&&(i.candidates+=1,o.push({type:"candidate",id:f,title:"行動化候補",detail:w.text,path:x.slice(0,-1).join(" > "),action:"TODO化"})),g.forEach(L=>l(L,p+1,x))}l("root",0,[]);let u={noAssignee:0,noDue:1,noStatus:2,noReview:3,candidate:4},d=o.sort((f,p)=>(u[f.type]??9)-(u[p.type]??9)).slice(0,10);return{counts:i,total:Object.values(i).reduce((f,p)=>f+p,0),actionCount:t.length,activeCount:n.length,issues:d}}function B0(e,t,n,o,i){let l=Object.keys(e.nodes||{}).length,u=t.actionCount||0,d=n.stats.active||0,f=n.stats.done||0,p=t.total||0,y="情報整理段階",w="まずは重要な枝を選び、行動化候補をTODOへ変換しましょう。",g="行動化チェックを見る",x="check",E="info";return l<=3?(y="作り始め",w="中心テーマの下に、主要な観点を3〜5個追加すると整理しやすくなります。",g="ノードを追加",x="detail"):u?p>u?(y="行動化不足",w="行動はありますが、担当・期限・状態の不足が多めです。先に補完すると実行に移しやすくなります。",g="不足を補完",x="check",E="warn"):n.stats.overdue>0?(y="再計画が必要",w="期限切れがあります。週次レビューで持ち越しと改善アクションに変換しましょう。",g="レビューする",x="review",E="danger"):d>0?(y="実行中",w="実行できる状態です。今日・今週の集中ビューから進めましょう。",g="実行ビュー",x="execute",E="good"):f>0&&(y="レビュー可能",w="完了が増えています。学びと再利用できる型をレビューに残しましょう。",g="週次レビュー",x="review",E="good"):(y="情報整理段階",w="内容は増えていますが、まだ実行項目がありません。末端ノードをTODO化しましょう。",g="行動化チェック",x="check",E="warn"),i?.total>0&&Vo.includes(e.layout)&&(y="フロー確認中",w="フローの分岐・接続・担当に確認点があります。品質チェックから直しましょう。",g="品質チェック",x="check",E="warn"),{stage:y,message:w,next:g,targetTab:x,tone:E,metrics:[["ノード",l],["行動",u],["未完了",d],["不足",p],["期限切れ",n.stats.overdue||0],["完了",f]],suggestions:[t.counts.candidates?`行動化候補 ${t.counts.candidates}件をTODO化`:"",t.counts.noDue?`期限未設定 ${t.counts.noDue}件に期限を設定`:"",t.counts.noAssignee?`担当未設定 ${t.counts.noAssignee}件を補完`:"",o.counts.overdue?`期限切れ ${o.counts.overdue}件を再計画`:"",i?.total?`フロー品質 ${i.total}件を確認`:""].filter(Boolean).slice(0,4)}}function Rt(e=new Date){let t=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),o=String(e.getDate()).padStart(2,"0");return`${t}-${n}-${o}`}function zn(e,t){let[n,o,i]=e.split("-").map(Number),l=new Date(n,o-1,i+t);return Rt(l)}function wl(e,t=Rt()){return e.status==="done"?"done":e.dueDate?e.dueDate<t?"overdue":e.dueDate===t?"today":e.dueDate<=zn(t,7)?"week":"later":"noDue"}function j0(e,t){let n=Rt(),o=e.filter(m=>m.status!=="done"),i=o.map(m=>({...m,dueBucket:wl(m,n)})),l=e.map(m=>({...m,dueBucket:wl(m,n)})),u={active:o.length,total:e.length,done:e.filter(m=>m.status==="done").length,overdue:i.filter(m=>m.dueBucket==="overdue").length,today:i.filter(m=>m.dueBucket==="today").length,week:i.filter(m=>m.dueBucket==="week"||m.dueBucket==="today").length,noDue:i.filter(m=>m.dueBucket==="noDue").length,unassigned:i.filter(m=>!m.assignee||!m.dueDate).length},d=t==="overdue"?i.filter(m=>m.dueBucket==="overdue"):t==="today"?i.filter(m=>m.dueBucket==="today"):t==="week"?i.filter(m=>m.dueBucket==="week"||m.dueBucket==="today"):t==="unset"?i.filter(m=>!m.assignee||!m.dueDate):i,f=m=>{let b=new Map;return m.forEach(v=>{let O=(v.assignee||"").trim()||"未設定";b.has(O)||b.set(O,[]),b.get(O).push(v)}),[...b.entries()].sort(([v],[O])=>v==="未設定"?1:O==="未設定"?-1:v.localeCompare(O,"ja")).map(([v,O])=>({label:v,items:O.slice(0,80)}))},y=[{key:"todo",label:"未着手",statuses:["none","draft"]},{key:"active",label:"進行中",statuses:["active"]},{key:"review",label:"レビュー待ち",statuses:["review"]},{key:"hold",label:"保留",statuses:["hold"]},{key:"done",label:"完了",statuses:["done"]}].map(m=>({...m,items:l.filter(b=>m.statuses.includes(b.status||"none")).slice(0,60)})),w=zn(n,1),g=zn(n,7),x=zn(n,14),E={high:0,medium:1,low:2},L=m=>[...m].sort((b,v)=>(b.dueDate||"9999-99-99").localeCompare(v.dueDate||"9999-99-99")||(E[b.priority]??1)-(E[v.priority]??1)||b.text.localeCompare(v.text,"ja")),C=[{key:"overdue",label:"期限切れ",match:m=>m.dueBucket==="overdue"},{key:"today",label:"今日",match:m=>m.dueDate===n},{key:"tomorrow",label:"明日",match:m=>m.dueDate===w},{key:"week",label:"今週",match:m=>m.dueDate>w&&m.dueDate<=g},{key:"nextWeek",label:"来週",match:m=>m.dueDate>g&&m.dueDate<=x},{key:"later",label:"それ以降",match:m=>m.dueDate>x},{key:"noDue",label:"期限なし",match:m=>!m.dueDate}].map(m=>({...m,items:L(i.filter(m.match)).slice(0,80)}));return{stats:u,completion:u.total?Math.round(u.done/u.total*100):0,visibleIds:(t==="calendar"?i:t==="kanban"?l:t==="assignee"?i:d).map(m=>m.id),kanbanColumns:y,dueColumns:C,groups:t==="assignee"?f(i):[{label:"",items:d.slice(0,80)}]}}function H0(e){let t=Rt(),n=e.filter(p=>p.status!=="done").map(p=>({...p,dueBucket:wl(p,t)})),o={overdue:0,today:1,week:2,noDue:3,later:4},i={high:0,medium:1,low:2},l=[...n].sort((p,y)=>(o[p.dueBucket]??9)-(o[y.dueBucket]??9)||(p.dueDate||"9999-99-99").localeCompare(y.dueDate||"9999-99-99")||(i[p.priority]??1)-(i[y.priority]??1)),u=l.filter(p=>["overdue","today","week"].includes(p.dueBucket)).slice(0,4),d=l.filter(p=>p.dueBucket==="noDue").slice(0,3);return{counts:{overdue:n.filter(p=>p.dueBucket==="overdue").length,today:n.filter(p=>p.dueBucket==="today").length,week:n.filter(p=>p.dueBucket==="week"||p.dueBucket==="today").length,noDue:n.filter(p=>p.dueBucket==="noDue").length},urgent:u,noDue:d,primary:u[0]||d[0]||l[0]||null}}function Fg(e){let t=Rt(),n=zn(t,-7),o=e.map(E=>({...E,dueBucket:wl(E,t)})),i=o.filter(E=>E.status==="done"),l=o.filter(E=>E.status!=="done"),u=l.filter(E=>E.dueDate&&E.dueDate>=n&&E.dueDate<=zn(t,7)),d=l.filter(E=>E.dueBucket==="overdue"),f=l.filter(E=>E.dueBucket==="noDue"),p=l.filter(E=>E.priority==="high"),y=l.filter(E=>!E.assignee),w=i.filter(E=>!E.dueDate||E.dueDate>=n).slice(0,4),g=[...d,...p,...f].filter((E,L,P)=>P.findIndex(C=>C.id===E.id)===L).slice(0,5),x=["今週いちばん前進したことは何か","止まった理由は能力・時間・仕組みのどれか","来週やめること・減らすことは何か","来週の最重要タスクを3つに絞る"];return{counts:{done:i.length,active:l.length,dueThisWeek:u.length,overdue:d.length,noDue:f.length,high:p.length,noAssignee:y.length},doneRecent:w,overdue:d.slice(0,5),noDue:f.slice(0,5),high:p.slice(0,5),noAssignee:y.slice(0,5),carry:g,prompts:x}}function U0({kind:e,w:t,h:n,fill:o,stroke:i,strokeWidth:l,strokeDasharray:u}){let d={fill:o,stroke:i,strokeWidth:l,strokeDasharray:u};return e==="decision"?s.default.createElement("polygon",{points:`0,${-n/2-10} ${t/2+16},0 0,${n/2+10} ${-t/2-16},0`,...d}):e==="start"||e==="end"?s.default.createElement("rect",{x:-t/2,y:-n/2,width:t,height:n,rx:n/2,...d}):e==="document"?s.default.createElement("path",{d:`M${-t/2},${-n/2} H${t/2} V${n/2-10} Q${t/4},${n/2+8} 0,${n/2-2} Q${-t/4},${n/2-12} ${-t/2},${n/2-2} Z`,...d}):e==="data"?s.default.createElement("polygon",{points:`${-t/2+16},${-n/2} ${t/2},${-n/2} ${t/2-16},${n/2} ${-t/2},${n/2}`,...d}):e==="wait"?s.default.createElement("polygon",{points:`${-t/2+18},${-n/2} ${t/2-18},${-n/2} ${t/2},0 ${t/2-18},${n/2} ${-t/2+18},${n/2} ${-t/2},0`,...d}):e==="return"?s.default.createElement("polygon",{points:`${-t/2},0 ${-t/2+24},${-n/2} ${t/2},${-n/2} ${t/2},${n/2} ${-t/2+24},${n/2}`,...d}):e==="approval"?s.default.createElement("g",null,s.default.createElement("rect",{x:-t/2,y:-n/2,width:t,height:n,rx:6,...d}),s.default.createElement("line",{x1:-t/2+10,y1:-n/2+8,x2:t/2-10,y2:-n/2+8,stroke:i,strokeWidth:"1.5",opacity:"0.45"})):e==="deliverable"?s.default.createElement("g",null,s.default.createElement("rect",{x:-t/2,y:-n/2,width:t,height:n,rx:4,...d}),s.default.createElement("path",{d:`M${t/2-16},${-n/2} V${-n/2+16} H${t/2}`,fill:"none",stroke:i,strokeWidth:"1.5",opacity:"0.55"})):s.default.createElement("rect",{x:-t/2,y:-n/2,width:t,height:n,rx:e==="check"?4:8,...d})}function Go_orig(e,t=[],n={}){let o=[],i=new Set,l=p=>p?.kind==="decision"||/[?？]$|か$|判定|判断/.test(p?.text||"");function u(p){if(!e[p.from]||!e[p.to]||p.from===p.to)return;let y=`${p.from}->${p.to}`;i.has(y)||(i.add(y),o.push(p))}(t||[]).forEach(p=>u(p));let d=new Set((t||[]).filter(p=>p?.returnToTrunk).map(p=>p.from));function f(p){let y=n.visibleOnly?ke(e,p):Le(e,p);if(!y.length)return[p];if(!l(e[p])){let g=[p];return y.forEach(x=>{g.forEach(E=>u({id:`tree:${E}:${x}`,from:E,to:x,label:"",tree:!0})),g=f(x)}),g}let w=[];return y.forEach(g=>{u({id:`tree:${p}:${g}`,from:p,to:g,label:"",tree:!0}),w=w.concat(f(g).filter(x=>!d.has(x)))}),w.length?w:[p]}return f("root"),o}function qn(e){return e?.kind==="decision"||String(e?.text||"").includes("?")}function W0(e,t,n,o=!1){return n.tree?!0:!e[n.from]||!e[n.to]||!t[n.from]||!t[n.to]||!qn(e[n.from])?!1:o?t[n.to].x>=t[n.from].x-8:t[n.to].y>=t[n.from].y-8}var K0=(e,t,n)=>Math.min(n,Math.max(t,e));function Bg(e,t,n,o,i){if(!i||!e[i]||!t[i]){let y=t[o];return y?{x:y.x,y:y.y}:null}let l={...t[i],...Je(n||"flowchart",e[i],i==="root"),kind:e[i]?.kind},u=Go(e,[],{visibleOnly:!0}),f=Og(e,n,t,u,y=>Je(n||"flowchart",e[y],y==="root"),i);if(f)return{x:f.x,y:f.y};let p=Yc(e,t,n,u,i);return Kc(l,p,n==="swimlaneH")}function qc(e,t){let n=[];for(let o of t||[]){if(!o?.returnToTrunk||!e[o.from])continue;let i=Ye(e,o.from);n.push({id:o.from,fromId:i,parentId:o.to,nextId:o.trunkTo})}return n}function jg(e,t,n,o,i,l,u,d=0,f={}){let p=t[i],y=Bg(e,t,n,l,u);if(!p||!y)return null;let w=n==="swimlaneH",g=A=>w?A.x:A.y,x=A=>w?A.y:A.x,E=A=>Je(n||"flowchart",e[A],A==="root"),L=A=>w?E(A).w/2+(e[A]?.kind==="decision"?16:0):E(A).h/2+(e[A]?.kind==="decision"?10:0),P=A=>w?E(A).h/2+(e[A]?.kind==="decision"?10:0):E(A).w/2+(e[A]?.kind==="decision"?16:0),C=w?{m:E(o).w/2,c:E(o).h/2}:{m:E(o).h/2,c:E(o).w/2},m=(f.routes||[]).filter(A=>A.id!==o&&e[A.id]),b=new Set(m.map(A=>A.id)),v=A=>A===o||b.has(A)||!e[A],O=t[o],S=x(p)-x(y),M=Math.abs(S)>P(i)?Math.sign(S):d||(O&&x(O)<x(p)?-1:1),_=Math.min(g(y),g(p)),T=Math.max(g(y),g(p)),B=M>0?x(y)+(w?150:190):x(y)-(w?150:190);for(let[A,X]of Object.entries(t))v(A)||g(X)+L(A)<_-40||g(X)-L(A)>T+40||(B=M>0?Math.max(B,x(X)+P(A)):Math.min(B,x(X)-P(A)));B=M>0?Math.max(B,x(y)+40):Math.min(B,x(y)-40);let $=T-_,H=[],I=0;for(let A of m){let X=t[A.fromId],me=Bg(e,t,n,A.parentId,A.nextId);if(!X||!me||!t[A.id]||(x(t[A.id])<x(X)?-1:1)!==M)continue;let Se=Math.min(g(me),g(X)),Ne=Math.max(g(me),g(X));if(Ne<_||Se>T)continue;let fe=Ne-Se;fe<$||fe===$&&A.id<o?I++:H.push(g(me))}let W=w?64:74,Y=B+M*(C.c+W+I*(C.c*2+40)),oe=g(y)<g(p)?-1:1,ne=oe<0?Math.min((g(p)+g(y))/2,g(p)-96):Math.max((g(p)+g(y))/2,g(p)+96),V=[];for(let[A,X]of Object.entries(t))v(A)||V.push([g(X)-L(A)-10,g(X)+L(A)+10]);let pe=A=>V.every(([X,me])=>A+12<=X||A-12>=me)&&H.every(X=>Math.abs(A-X)>=C.m+10),he=ne;if(!pe(ne)){let A=[];for(let[ue,Se]of V)A.push(ue-13,Se+13);let X=ue=>oe<0?ue<=g(p)-80&&ue-C.m>=g(y)+12:ue>=g(p)+80&&ue+C.m<=g(y)-12,me=null;for(let ue of A)!X(ue)||!pe(ue)||(me===null||Math.abs(ue-ne)<Math.abs(me-ne))&&(me=ue);me!==null&&(ne=me)}if(f.noSearch)return w?{x:ne,y:Y}:{x:Y,y:ne};let ae=A=>w?{x:A,y:Y}:{x:Y,y:A},we=Object.entries(t).filter(([A])=>A!==o&&e[A]).map(([A,X])=>({m:g(X),c:x(X),hm:L(A),hc:P(A)})),_e=(A,X,me,ue)=>{let Se=Math.min(me,ue),Ne=Math.max(me,ue);return we.every(fe=>A?!(Math.abs(X-fe.c)<fe.hc+4&&Ne>fe.m-fe.hm-4&&Se<fe.m+fe.hm+4):!(Math.abs(X-fe.m)<fe.hm+4&&Ne>fe.c-fe.hc-4&&Se<fe.c+fe.hc+4))},te=A=>Je(n||"flowchart",e[A],A==="root"),ee=A=>{let X=ae(A),me=g(X)<g(p)-8,ue=i!=="root"&&e[i]?.kind==="decision"&&me?{drawn:[],faceUse:{},exitPlan:{probe:x(X)<x(p)?"C-":"C+"}}:null,Se=si(e,{...t,[o]:X},[{id:"probe",from:i,to:o,tree:!0}],te,0,0,w,ue)[0];if(!Se||Se.trunkD||!Se.branches[0]||Zn(Se.branches[0].d).length>4)return!1;let Ne=A+(g(y)<A?-C.m:C.m);return _e(!0,Y,Ne,g(y))&&_e(!1,g(y),Y,x(y))};if(pe(ne)&&ee(ne))return ae(ne);let U=[he];for(let[A,X]of V)U.push(A-13,X+13,A-C.m-1,X+C.m+1);for(let A of H)U.push(A-C.m-11,A+C.m+11);for(let A=0;A<V.length;A++)for(let X=0;X<V.length;X++)V[X][0]>V[A][1]&&U.push((V[A][1]+V[X][0])/2);let G=A=>oe<0?A<=g(p)-80&&A-C.m>=g(y)+12:A>=g(p)+80&&A+C.m<=g(y)-12,Z=[...new Set(U.map(A=>Math.round(A)))].filter(A=>G(A)&&pe(A)).sort((A,X)=>Math.abs(A-he)-Math.abs(X-he));for(let A of Z)if(ee(A))return ae(A);return f.requireFeasible?null:ae(ne)}function Rc(e,t,n,o,i,l,u,d=0,f={}){let p={...f,requireFeasible:!0},y=d?[d,-d]:[0,1,-1];for(let w of y){let g=jg(e,t,n,o,i,l,u,w,p);if(g)return g}return jg(e,t,n,o,i,l,u,d,f)}function Y0(e,t){let n={};for(let[o,i]of Object.entries(e||{}))n[o]={...i},delete n[o].mx,delete n[o].my;return Ea(n,t||"flowchart")}function Na(e,t,n){let o=e.nodes||{};if(!o[n]||!t[n])return[];let i=e.layout==="swimlaneH",l=p=>i?p.x:p.y,u=Go(o,e.flowEdges||[],{visibleOnly:!0}),d=[],f=new Set;for(let p of u){if(!p?.tree||p.returnToTrunk)continue;let{from:y,to:w}=p;if(!o[y]||!o[w]||!t[y]||!t[w]||y===n||w===n)continue;let g=Ye(o,w);!g||qn(o[g])||Le(o,g).includes(w)&&(Math.max(l(t[y]),l(t[w]))>=l(t[n])-24||kl(o,n,w)||f.has(w)||(f.add(w),d.push({containerId:g,nextId:w,prevId:y,label:`「${o[y].text}」→「${o[w].text}」の間`,m:l(t[w])})))}return d.sort((p,y)=>p.m-y.m)}var V0={NG:["NGの場合","OK","OKの場合"],差戻し:["差戻し対応","承認","承認後の工程"],いいえ:["いいえの場合","はい","はいの場合"],再確認:["再確認","OK","OKの場合"]};function G0(e,t,n,o,i,l=[]){let u=t[o],d=t[i];if(!u||!d)return null;let f=n==="swimlaneH",p=g=>f?g.x:g.y,y=g=>f?g.y:g.x,w=null;for(let g of l){if(!g?.tree||g.returnToTrunk)continue;let x=g.from,E=g.to;if(!e[x]||!e[E]||x===i||E===i||x===o||!t[x]||!t[E])continue;let L=Ye(e,E),P=L?e[L]:null;if(!P||qn(P)||!Le(e,L).includes(E))continue;let C=t[x],m=t[E];if(Math.max(p(C),p(m))>=p(u)-24)continue;let b=n==="swimlaneH"||n==="swimlaneV"?1/0:76;if(Math.abs(y(C)-y(m))>b)continue;let v=Je(n||"flowchart",e[x],x==="root"),O=Je(n||"flowchart",e[E],E==="root"),S=f?16:10,M=p(C)+(f?v.w:v.h)/2+(qn(e[x])?S:0),_=p(m)-(f?O.w:O.h)/2-(qn(e[E])?S:0),T=Math.min(M,_),B=Math.max(M,_),$=K0(p(d),T,B),H=(T+B)/2,I=Math.abs(p(d)-$)*1.6+Math.abs(p(d)-H)*.22+Math.abs(y(d)-y(m))*.32+Math.abs(y(C)-y(u))*.08;(!w||I<w.score)&&(w={containerId:L,beforeId:E,prevId:x,parentId:L,nextId:E,targetY:f?m.y:H,score:I})}return w}function Hg(e,t,n={}){let o=!!n.reselect,i=e.nodes||{},l=Y0(i,e.layout),u=e.flowEdges||[],d=Go(i,u,{visibleOnly:!0}),f=w=>w?.kind==="decision"||String(w?.text||"").includes("?"),p=w=>Number.isFinite(+w?.mx)&&Number.isFinite(+w?.my),y=(w,g="")=>/(?:OK|NG|No|Yes|\u306f\u3044|\u3044\u3044\u3048|\u5834\u5408)/i.test(`${g} ${w?.text||""}`);for(let[w,g]of Object.entries(i)){if(!g||!f(g)||!t[w])continue;let x=Le(i,w),E=d.filter(P=>P.from===w&&!P.returnToTrunk&&i[P.to]),L=[...new Set([...x,...E.map(P=>P.to)])];if(!(L.length<2&&E.length<2))for(let P of L){let C=i[P];if(!C||!t[P]||!l[P])continue;let m=E.find(he=>he.to===P);if(!m||ke(i,P).length)continue;let b=x.includes(P),v=u.find(he=>he.returnToTrunk&&!he.returnLoop&&he.from===P);if(!v&&!p(C)&&(b||!y(C,m.label)))continue;let O=e.layout==="swimlaneH",S=he=>O?he.x:he.y,M=he=>O?he.y:he.x,_=S(t[P])<S(l[P])-72,T=S(t[P])<S(t[w])-72;if(!v&&(!T||b&&!_))continue;let B=M(t[P])-M(t[w]),$=M(l[P])-M(t[w]),H=`${String(m.label||"")} ${String(C.text||"")}`,I=Math.abs(B)>=42?Math.sign(B):/(?:NG|No|\u3044\u3044\u3048)/i.test(H)?1:/(?:OK|Yes|\u306f\u3044)/i.test(H)?-1:Math.abs($)>=24?Math.sign($):v?1:0;if(!I)continue;let W=u.find(he=>he.returnToTrunk&&(he.returnLoop&&he.from===w&&he.to===P||!he.returnLoop&&he.from===P)),Y=null;if(!o&&W?.trunkTo&&i[W.trunkTo]&&t[W.trunkTo]){let he=W.trunkTo,ae=Ye(i,he);ae&&i[ae]&&!qn(i[ae])&&Le(i,ae).includes(he)&&(Y={containerId:ae,beforeId:he,parentId:ae,nextId:he})}if(Y||(Y=G0(i,t,e.layout,w,P,d)),!Y||!i[Y.containerId]||!i[Y.beforeId]){if(v?.relayout)return{clearRelayout:v.id};continue}let oe=Y.containerId,ne=Rc(i,t,e.layout,P,w,Y.containerId,Y.beforeId,I,{routes:qc(i,u)});if(!ne){if(v?.relayout)return{clearRelayout:v.id};continue}let V=Math.abs(t[P].x-ne.x)>6||Math.abs(t[P].y-ne.y)>6,pe=!W||!!W.relayout||W.returnLoop||W.from!==P||W.trunkTo!==Y.beforeId;if(!(!V&&!pe))return{id:P,sourceId:w,containerId:Y.containerId,beforeId:Y.beforeId,returnTargetId:oe,nextId:Y.beforeId,edgeId:W?.id||"",label:m.label||W?.label||"",side:I,x:ne.x,y:ne.y}}}return null}function X0(e,t){let n=e.nodes||{},o=e.flowEdges||[],i=u=>{for(let d=Ye(n,u);d;d=Ye(n,d))if(n[d]?.collapsed)return!0;return!1},l=u=>u?.kind==="decision"||String(u?.text||"").includes("?");for(let u of o){if(!u?.returnToTrunk||u.relayout)continue;let d=n[u.from],f=n[u.to],p=n[u.trunkTo];if(!d||!f||!p)return{edgeId:u.id,id:u.from};if([u.from,u.to,u.trunkTo].some(E=>!t[E]&&i(E)))continue;if(!t[u.from]||!t[u.to]||!t[u.trunkTo])return{edgeId:u.id,id:u.from};if(ke(n,u.from).length)return{edgeId:u.id,id:u.from};let y=Ye(n,u.from),w=y?n[y]:null,g=o.find(E=>!E.returnToTrunk&&E.to===u.from&&n[E.from]&&l(n[E.from])),x=w&&l(w)?y:g?.from;if(!x||!n[x]||!t[x])return{edgeId:u.id,id:u.from}}return null}function Sa(e){return Ea(e.nodes,e.layout,{flowEdges:e.flowEdges})}function Q0(e,t,n){let o=String(e||"");return t===0||/^開始[:：]?/.test(o)?"start":t===n-1||/^終了[:：]?|完了$/.test(o)?"end":/[?？]$|か$|判定|判断|確認/.test(o)?"decision":/承認|決裁/.test(o)?"approval":/記録|書類|資料|日報|報告/.test(o)?"document":/入力|登録|データ|システム/.test(o)?"data":/待機|保留|待ち/.test(o)?"wait":/チェック|確認/.test(o)?"check":"process"}function J0(e){let t=String(e||"").split(/\r?\n/).map(o=>o.replace(/^\s*(?:[-*・]|\d+[.)、．]|#+)\s*/,"").trim()).filter(Boolean);if(!t.length)return null;let n=t.map((o,i)=>({text:o,props:{kind:Q0(o,i,t.length)},children:[]}));for(let o=n.length-2;o>=0;o--)n[o].children=[n[o+1]];return{title:t[0].replace(/^開始[:：]?/,"")||"フロー",nodes:$c({text:t[0],props:{kind:"memo"},children:n.length>1?[n[1]]:[]})}}function Z0(e){let t=["種別","内容","状態","優先度","期限","担当","KPI","確認頻度","親パス"],n=i=>`"${String(i??"").replace(/"/g,'""')}"`,o=e.map(i=>[un[i.kind]||i.kind,i.text,Pn[i.status]||i.status,Jn[i.priority]||i.priority,i.dueDate,i.assignee,i.kpi,i.reviewCycle,i.path]);return[t,...o].map(i=>i.map(n).join(",")).join(`
`)}function q0(e,t="実行リスト"){let n=e.filter(l=>l.status!=="done"),o=e.filter(l=>l.status==="done"),i=l=>{let u=[un[l.kind]||l.kind,Pn[l.status]||l.status,`優先度:${Jn[l.priority]||l.priority}`,l.dueDate?`期限:${l.dueDate}`:"",l.assignee?`担当:${l.assignee}`:"",l.reviewCycle?`確認:${l.reviewCycle}`:""].filter(Boolean).join(" / ");return`- [${l.status==="done"?"x":" "}] ${l.text}${u?` (${u})`:""}${l.path?`
  - 親: ${l.path}`:""}`};return[`# ${t}`,"",`- 未完了: ${n.length}`,`- 完了: ${o.length}`,"","## 未完了",...n.length?n.map(i):["- なし"],"","## 完了",...o.length?o.map(i):["- なし"]].join(`
`)}function R0(e,t="週次レビュー"){let n=o=>`- [ ] ${o.text}${o.assignee?` / 担当:${o.assignee}`:""}${o.dueDate?` / 期限:${o.dueDate}`:""}`;return[`# ${t}`,"","## サマリー",`- 完了: ${e.counts.done}`,`- 期限切れ: ${e.counts.overdue}`,`- 今週対象: ${e.counts.dueThisWeek}`,`- 期限未設定: ${e.counts.noDue}`,`- 担当未設定: ${e.counts.noAssignee}`,`- 高優先: ${e.counts.high}`,"","## 振り返り質問",...e.prompts.map(o=>`- ${o}`),"","## 持ち越し候補",...e.carry.length?e.carry.map(n):["- なし"],"","## 期限切れ",...e.overdue.length?e.overdue.map(n):["- なし"],"","## 期限未設定",...e.noDue.length?e.noDue.map(n):["- なし"]].join(`
`)}function Ug(e){let t=di(e),n=new Set,o=[];return t.forEach(i=>{(i.kind==="check"||i.kind==="todo"||i.kind==="action"||i.status!=="none"||i.dueDate||i.assignee)&&!n.has(i.id)&&(n.add(i.id),o.push(i))}),o}function e1(e,t="チェックリスト"){return[`# ${t}`,"",...e.length?e.map(n=>`- [${n.status==="done"?"x":" "}] ${n.text}${n.assignee?` / 担当:${n.assignee}`:""}${n.dueDate?` / 期限:${n.dueDate}`:""}`):["- なし"]].join(`
`)}function t1(e){let t=i=>`"${String(i??"").replace(/"/g,'""')}"`,n=["完了","内容","種別","状態","優先度","期限","担当","親パス"],o=e.map(i=>[i.status==="done"?"1":"0",i.text,un[i.kind]||i.kind,Pn[i.status]||i.status,Jn[i.priority]||i.priority,i.dueDate,i.assignee,i.path]);return[n,...o].map(i=>i.map(t).join(",")).join(`
`)}function Kg(e){let t=vl(e.nodes),n=Go(e.nodes,e.flowEdges||[]),o=new Map,i=new Map;n.forEach(x=>{o.has(x.from)||o.set(x.from,[]),i.has(x.to)||i.set(x.to,[]),o.get(x.from).push(x),i.get(x.to).push(x)});let l={"":0,承認:1,OK:1,はい:1,通常:1,継続:1,いいえ:2,NG:2,差戻し:2,緊急:2,失敗:2},u=(x,E)=>{let P=Le(e.nodes,x).indexOf(E);return P<0?999:P},d=x=>[...o.get(x)||[]].sort((E,L)=>(l[E.label||""]??5)-(l[L.label||""]??5)||u(x,E.to)-u(x,L.to)||(e.nodes[E.to]?.text||"").localeCompare(e.nodes[L.to]?.text||"","ja")),f=Object.values(e.nodes).filter(x=>x.id!=="root"&&x.kind==="start").map(x=>x.id),p=f.length?f:Le(e.nodes,"root"),y=[],w=new Set;function g(x){!e.nodes[x]||x==="root"||w.has(x)||(w.add(x),y.push(x),d(x).forEach(E=>g(E.to)))}return p.forEach(g),Object.keys(e.nodes).filter(x=>x!=="root"&&!w.has(x)).sort((x,E)=>(t[x]?.depth||0)-(t[E]?.depth||0)||e.nodes[x].text.localeCompare(e.nodes[E].text,"ja")).forEach(g),y.map(x=>e.nodes[x]).filter(Boolean).map((x,E)=>({node:x,index:E+1,depth:t[x.id]?.depth||0,kind:un[x.kind]||x.kind||"メモ",fromLabel:(i.get(x.id)||[]).map(L=>L.label).filter(Boolean).join(" / "),lane:(e.flowLanes||[])[x.lane||0]||x.assignee||"未設定",assignee:x.assignee||"",due:x.dueDate||""}))}function n1(e,t){let n=Kg(e),o=e.title||e.nodes.root?.text||"フロー";if(t==="improvement")return o1(e,n,o);if(t==="manual")return[`# ${o} 手順書`,"",...n.map((i,l)=>`${l+1}. ${i.node.text}（${[i.kind,i.fromLabel?`分岐:${i.fromLabel}`:"",i.lane!=="未設定"?i.lane:""].filter(Boolean).join(" / ")}）${i.node.memo?`
   - 補足: ${i.node.memo}`:""}`)].join(`
`);if(t==="checklist")return[`# ${o} チェックリスト`,"",...n.filter(i=>["check","process","approval","document","data","deliverable"].includes(i.node.kind||"")).map(i=>`- [ ] ${i.node.text}${i.lane!=="未設定"?`（${i.lane}）`:""}`)].join(`
`);if(t==="todo")return[`# ${o} TODO`,"",...n.filter(i=>["process","approval","todo","action","check","document","data"].includes(i.node.kind||"")).map(i=>`- [ ] ${i.node.text}${i.assignee?` / 担当:${i.assignee}`:""}${i.due?` / 期限:${i.due}`:""}`)].join(`
`);if(t==="risk"){let i=n.filter(l=>["risk","return","wait"].includes(l.node.kind||"")||l.node.priority==="high"||/NG|差戻し|リスク|エラー|不備|緊急/.test(l.node.text));return[`# ${o} リスク一覧`,"",...(i.length?i:n.filter(l=>l.node.kind==="decision")).map(l=>`- ${l.node.text}（${l.kind}${l.lane!=="未設定"?` / ${l.lane}`:""}）`)].join(`
`)}if(t==="assignee"){let i=new Map;return n.forEach(l=>{let u=l.assignee||l.lane||"未設定";i.has(u)||i.set(u,[]),i.get(u).push(l)}),[`# ${o} 担当者別タスク`,"",...[...i.entries()].flatMap(([l,u])=>[`## ${l}`,...u.map(d=>`- [ ] ${d.node.text}${d.due?` / 期限:${d.due}`:""}`),""])].join(`
`)}return""}function o1(e,t,n){let o=e.nodes||{},i=e.flowEdges||[],l=Go(o,i),u=new Map,d=new Map;l.forEach(v=>{u.has(v.from)||u.set(v.from,[]),d.has(v.to)||d.set(v.to,[]),u.get(v.from).push(v),d.get(v.to).push(v)});let f=(v,O,S)=>[`## ${v}`,...O.length?[...new Set(O)].map(M=>`- [ ] ${M}`):[`- ${S}`],""],p=[],y=[],w=[],g=[],x=[],E=[],L=t.filter(v=>v.node.kind==="start"),P=t.filter(v=>v.node.kind==="end");L.length||p.push("開始ノードがありません。入口条件を明確にすると、手順化しやすくなります。"),P.length||p.push("終了ノードがありません。完了条件・成果物・記録先を追加してください。"),t.filter(v=>v.node.kind==="decision"||/か$|[?？]$/.test(v.node.text)).forEach(v=>{(u.get(v.node.id)||[]).map(S=>S.label).filter(Boolean).length<2&&p.push(`「${v.node.text}」は分岐ラベルが不足しています。はい/いいえ、OK/NGなどを2本以上にしてください。`)}),t.filter(v=>["process","approval","document","data","check"].includes(v.node.kind||"")&&!(u.get(v.node.id)||[]).length).slice(0,8).forEach(v=>p.push(`「${v.node.text}」の次工程がありません。完了後に何へ進むかを追加してください。`)),t.filter(v=>!v.assignee&&(v.lane==="未設定"||/^担当[A-ZＡ-Ｚ]?$/.test(v.lane))).slice(0,6).forEach(v=>w.push(`「${v.node.text}」の責任者が曖昧です。担当者、承認者、代行者のどれかを決めてください。`)),t.filter(v=>["risk","wait","return"].includes(v.node.kind||"")||/リスク|不備|差戻し|エラー|遅延|NG/.test(v.node.text)).slice(0,8).forEach(v=>x.push(`「${v.node.text}」は手戻り・滞留が起きやすい工程です。判断基準、期限、エスカレーション先をメモに残すと安全です。`));let C=new Map;t.forEach(v=>C.set(v.lane,(C.get(v.lane)||0)+1)),[...C.entries()].filter(([v,O])=>v!=="未設定"&&O>=7).forEach(([v,O])=>y.push(`「${v}」レーンに${O}工程が集中しています。分担・自動化・確認工程の分離を検討してください。`)),t.filter(v=>(d.get(v.node.id)||[]).length>=2||(u.get(v.node.id)||[]).length>=3).slice(0,8).forEach(v=>y.push(`「${v.node.text}」に接続が集中しています。待ち時間、承認待ち、情報待ちの発生条件を確認してください。`)),t.filter(v=>v.node.kind==="approval"||/承認|確認|判断|店長|責任者|本部/.test(v.node.text)).filter(v=>(u.get(v.node.id)||[]).length<=1).slice(0,6).forEach(v=>g.push(`「${v.node.text}」は判断結果の分岐が弱い可能性があります。承認/差戻し、OK/NG、例外時の戻り先を明示してください。`)),t.some(v=>v.node.kind==="check")||g.push("チェック工程がありません。重要な処理の後に確認・検収・記録確認を追加してください。"),t.some(v=>v.node.kind==="document"||/記録|保存|ログ|日報|報告/.test(v.node.text))||g.push("記録工程が見当たりません。誰が、何を、どこへ残すかを追加してください。"),l.filter(v=>/戻|再|NG|差戻し|失敗/.test(v.label||"")).slice(0,8).forEach(v=>x.push(`「${o[v.from]?.text||"?"}」から「${o[v.to]?.text||"?"}」へ戻る線があります。戻る条件と再実行回数の上限を決めてください。`)),t.filter(v=>v.node.kind==="data"||/入力|登録|転記|集計|通知|メール|連携|CSV|データ/.test(v.node.text)).slice(0,8).forEach(v=>E.push(`「${v.node.text}」は自動化・テンプレート化候補です。入力元、出力先、例外処理を整理してください。`));let m=t.filter(v=>!(d.get(v.node.id)||[]).length&&!(u.get(v.node.id)||[]).length);m.length&&p.push(`孤立した工程があります: ${m.slice(0,5).map(v=>`「${v.node.text}」`).join("、")}。前後の接続を確認してください。`);let b=p.length+y.length+w.length+g.length+x.length+E.length;return[`# ${n} 改善ポイント`,"",`診断件数: ${b}`,"",...f("優先して直すこと",p,"大きな構造漏れは見つかりませんでした。"),...f("ボトルネック候補",y,"工程やレーンの集中は目立ちません。運用後は待ち時間を見てください。"),...f("属人化・責任不明",w,"担当・責任の大きな曖昧さは見つかりませんでした。"),...f("確認不足",g,"確認・記録の大きな不足は見つかりませんでした。"),...f("戻り・手戻り",x,"戻り線や差戻し工程は目立ちません。"),...f("自動化候補",E,"自動化候補は目立ちません。繰り返し作業が増えたら再確認してください。"),"","## 補足チェック","- 分岐には判断基準と戻り先がありますか","- 担当、期限、確認頻度が曖昧な工程はありませんか","- リスク工程の代替手順とエスカレーション先は決まっていますか"].join(`
`)}function r1(e){let t=e.nodes||{},n=Go(t,e.flowEdges||[]),o=new Map,i=new Map;n.forEach(g=>{o.has(g.from)||o.set(g.from,[]),i.has(g.to)||i.set(g.to,[]),o.get(g.from).push(g),i.get(g.to).push(g)});let l=Kg(e),u={branch:0,deadEnd:0,isolated:0,owner:0,risk:0},d=[],f=(g,x,E,L,P="対処")=>{u[g]+=1,d.length<10&&d.push({type:g,id:x,title:E,detail:L,action:P})},p=l.filter(g=>g.node.kind==="start"),y=l.filter(g=>g.node.kind==="end");return p.length||f("deadEnd","root","開始ノードなし","入口条件を明確にしてください","開始を追加"),y.length||f("deadEnd","root","終了ノードなし","完了条件を追加してください","終了を追加"),l.forEach(g=>{let x=g.node,E=o.get(x.id)||[],L=i.get(x.id)||[],P=E.map(v=>v.label).filter(Boolean);(x.kind==="decision"||/か$|[?？]$|判断|判定|確認/.test(x.text||""))&&P.length<2&&f("branch",x.id,x.text,"分岐ラベルが不足しています","分岐補完"),!E.length&&x.kind!=="end"&&(["process","approval","document","data","check","decision"].includes(x.kind||"")||x.kind==="memo"&&__mmBroot(t,x.id))&&f("deadEnd",x.id,x.text,...__mmDe(e,x.id)),!L.length&&!E.length&&f("isolated",x.id,x.text,"前後の接続がありません","次へ追加");let m=(e.flowLanes||[])[x.lane||0]||"",b=!["swimlaneH","swimlaneV"].includes(e.layout)||/^担当[A-ZＡ-Ｚ0-9０-９]*$/.test(m);!x.assignee&&b&&["process","approval","check","todo","action","risk"].includes(x.kind||"")&&f("owner",x.id,x.text,"担当が未設定です","担当確認"),(["risk","wait","return"].includes(x.kind||"")||x.priority==="high"||/リスク|不備|差戻し|エラー|遅延|NG/.test(x.text||""))&&f("risk",x.id,x.text,"滞留・手戻り候補です","チェック追加")}),{total:Object.values(u).reduce((g,x)=>g+x,0),counts:u,issues:d}}// フロー図・スイムレーンの「中核の計算」(元のアプリの Go / Vc / w0 を読みやすく書き直したもの)
//
// - deriveEdges(nodes, explicitEdges, { visibleOnly })
//     ノードの親子関係と、手で引いた接続線から、描画する矢印の一覧を作る
// - computeColumns(nodes)
//     スイムレーンで各ノードを左から何列目に置くか (列番号) を決める
//
// フロー図での親子関係の意味:
// - 判断ノード (「〜か？」「判定」など) の子は「分岐」。どれも親から矢印が出る
// - それ以外のノードの子は「順番に続く工程」。2番目の子は、1番目の子の流れの末尾から続く
// - flowBranch の付いた子は例外で、「途中の工程からの分岐」として親から直接矢印が出る
//   (分岐の末尾は本線の続きにはつながらない。合流は手で引く接続線 mergeBack で表す)
//
// この部品はアプリ本体の他の部分に頼らないので、tests/unit.test.js で単体テストできる。
var __mmFlowGraph = (function () {
  "use strict";

  // 判断ノードか (種類が「判断」、または文字が「?」「か」で終わる・「判定」「判断」を含む)
  function isDecision(node) {
    return !!node && (node.kind === "decision" || /[?？]$|か$|判定|判断/.test(node.text || ""));
  }

  // 子ノードの一覧。visibleOnly なら折りたたまれたノードの子は含めない
  function childrenOf(nodes, id, visibleOnly) {
    var n = nodes[id];
    if (!n || (visibleOnly && n.collapsed)) return [];
    return (n.children || []).filter(function (c) { return !!nodes[c]; });
  }

  function parentOf(nodes, id) {
    for (var k in nodes) if (nodes[k] && (nodes[k].children || []).indexOf(id) >= 0) return k;
    return null;
  }

  // 矢印の一覧を作る
  function deriveEdges(nodes, explicitEdges, opts) {
    var visibleOnly = !!(opts && opts.visibleOnly);
    var out = [], seen = new Set();
    function add(edge) {
      if (!nodes[edge.from] || !nodes[edge.to] || edge.from === edge.to) return;
      var key = edge.from + "->" + edge.to;
      if (seen.has(key)) return;
      seen.add(key);
      out.push(edge);
    }
    function treeEdge(from, to) { add({ id: "tree:" + from + ":" + to, from: from, to: to, label: "", tree: true }); }

    // 1) 手で引いた接続線を先に入れる
    (explicitEdges || []).forEach(add);
    // 「差戻し」などで本線へ戻る線の起点は、流れの末尾として扱わない
    var returnSources = new Set((explicitEdges || []).filter(function (e) { return e && e.returnToTrunk; }).map(function (e) { return e.from; }));

    // 2) 親子関係から矢印を作る。戻り値はその枝の「流れの末尾」(次の工程へつながるノード) の一覧
    function walk(id) {
      var kids = childrenOf(nodes, id, visibleOnly);
      if (!kids.length) return [id];

      if (!isDecision(nodes[id])) {
        // 順番に続く工程: 前の流れの末尾から次の子へつなぐ
        var tails = [id];
        kids.forEach(function (k) {
          if (nodes[k].flowBranch) { treeEdge(id, k); walk(k); return; } // 途中からの分岐
          tails.forEach(function (t) { treeEdge(t, k); });
          tails = walk(k);
        });
        return tails;
      }

      // 判断ノード: 子はすべて分岐。各分岐の末尾がこの判断の末尾になる
      var ends = [];
      kids.forEach(function (k) {
        treeEdge(id, k);
        ends = ends.concat(walk(k).filter(function (x) { return !returnSources.has(x); }));
      });
      return ends.length ? ends : [id];
    }
    walk("root");
    return out;
  }

  // 列番号を決める (スイムレーン用)
  function computeColumns(nodes) {
    var col = { root: 0 };
    function place(id, c) { col[id] = Math.max(col[id] == null ? 0 : col[id], c); return col[id]; }

    // id を列 c に置いたとき、その枝の最後の列を返す
    function walk(id, c) {
      var kids = childrenOf(nodes, id, true);
      if (!kids.length) return c;
      if (isDecision(nodes[id])) {
        var last = c;
        kids.forEach(function (k) { last = Math.max(last, walk(k, place(k, c + 1))); });
        return last;
      }
      var cur = c;
      kids.forEach(function (k) {
        if (nodes[k].flowBranch) { walk(k, place(k, c + 1)); return; } // 分岐は親のすぐ次の列から。本線の列は進めない
        cur = walk(k, place(k, cur + 1));
      });
      return cur;
    }
    walk("root", 0);
    shiftAfterBranches(nodes, col);
    return col;
  }

  // 分岐が長いときは、合流先 (並行する本線の工程の次) 以降の列を後ろへずらし、重ならないようにする
  function shiftAfterBranches(nodes, col) {
    for (var b in nodes) {
      if (!nodes[b] || !nodes[b].flowBranch || col[b] == null) continue;
      var p = parentOf(nodes, b);
      if (!p || col[p] == null) continue;
      var branch = new Set();
      (function collect(k) { branch.add(k); childrenOf(nodes, k, true).forEach(function (c) { if (!branch.has(c)) collect(c); }); })(b);
      var branchLast = Math.max.apply(null, Array.from(branch).filter(function (k) { return col[k] != null; }).map(function (k) { return col[k]; }));
      var edges = deriveEdges(nodes, [], { visibleOnly: true });
      var next = function (k) {
        return edges.filter(function (e) { return e.from === k && !branch.has(e.to) && !(nodes[e.to] && nodes[e.to].flowBranch); }).map(function (e) { return e.to; });
      };
      var parallel = next(p)[0];
      if (!parallel || isDecision(nodes[parallel])) continue;
      var mergeTo = next(parallel)[0];
      if (!mergeTo || col[mergeTo] == null) continue;
      var gap = branchLast + 1 - col[mergeTo];
      if (gap <= 0) continue;
      var from = col[mergeTo];
      for (var z in col) if (!branch.has(z) && col[z] >= from) col[z] += gap;
    }
  }

  return { isDecision: isDecision, childrenOf: childrenOf, parentOf: parentOf, deriveEdges: deriveEdges, computeColumns: computeColumns };
})();

// 元のアプリの関数名で呼ばれるので、同じ名前で書き直し版を使う (元の関数は src/hooks.json で *_orig に改名済み)
function Go(nodes, edges, opts) { return __mmFlowGraph.deriveEdges(nodes, edges || [], { visibleOnly: !!(opts && opts.visibleOnly) }); }
function Vc(nodes, edges) { return __mmFlowGraph.deriveEdges(nodes, edges || [], { visibleOnly: true }); }
function w0(nodes) { return __mmFlowGraph.computeColumns(nodes); }
// ノードを追加する処理と、フロー図の分岐・合流の補助 (元のアプリの ADD_CHILD / ADD_SIBLING / ADD_FLOW_STEP を書き直したもの)
//
// 追加の処理は「マップのコピー (map) を受け取り、書き換えて返す」形。元に戻す (Undo) 用の記録や
// コピーの作成はアプリ本体 (reducer の ze / Ee) が行う。新しいノードの形は makeNode(id, text) で作る。
//
// フロー図での追加のルール:
// - 画面操作 (Tab・＋・Shift+Enter) で追加したノードは「処理・作業」にする
// - 後ろに続きがある工程に追加したら「途中からの分岐」(flowBranch) にする (shouldBranch)
// - 分岐の続きを追加したときは、合流の線 (mergeBack) を新しい末尾へ付け替える
//
// この部品はアプリ本体に頼らない (flow-graph.js の __mmFlowGraph だけを使う) ので、単体テストできる。
var __mmNodeOps = (function () {
  "use strict";
  var G = __mmFlowGraph;
  var FLOW_LAYOUTS = ["flowchart", "swimlaneH", "swimlaneV"];

  function isFlow(map) { return FLOW_LAYOUTS.indexOf(map.layout) >= 0; }
  function laneOf(node) { return node && Number.isFinite(+node.lane) ? +node.lane : 0; }
  function hasChildren(nodes, id) { return (nodes[id].children || []).some(function (c) { return !!nodes[c]; }); }

  // 追加するノードを「分岐」にすべきか: 後ろに続きがある工程への追加なら分岐
  function shouldBranch(map, parentId) {
    var nodes = map.nodes, p = nodes[parentId];
    if (!p || G.isDecision(p)) return false;         // 判断ノードの子はもともと分岐
    if (hasChildren(nodes, parentId)) return true;   // すでに次の工程がある
    if (p.flowBranch) return false;                  // 分岐の末尾に続けるのは普通の工程
    // 子はないが、同じ親の下で後ろに兄弟 (=次の工程) がある
    var q = G.parentOf(nodes, parentId);
    if (!q || G.isDecision(nodes[q])) return false;
    var seq = (nodes[q].children || []).filter(function (c) { return nodes[c] && !nodes[c].flowBranch; });
    var i = seq.indexOf(parentId);
    return i > -1 && i < seq.length - 1;
  }

  // 合流の線の起点を、分岐の新しい末尾へ付け替える
  function moveMergeEdges(map, fromId, toId) {
    (map.flowEdges || []).forEach(function (e) { if (e.mergeBack && e.from === fromId) e.from = toId; });
  }

  // 子として追加 (Tab・＋)。action: { parentId, id, text, ui }
  function addChild(map, action, makeNode) {
    var parent = map.nodes[action.parentId];
    if (!parent) return map;
    var node = makeNode(action.id, action.text != null ? action.text : "新しいノード");
    node.lane = laneOf(parent);
    if (action.ui && isFlow(map)) {
      node.kind = "process";
      if (shouldBranch(map, action.parentId)) node.flowBranch = true;
    }
    map.nodes[action.id] = node;
    parent.children.push(action.id);
    parent.collapsed = false;
    if (action.ui && !node.flowBranch) moveMergeEdges(map, action.parentId, action.id);
    return map;
  }

  // 兄弟として追加 (Shift+Enter)。action: { afterId, id, text }
  function addSibling(map, action, makeNode) {
    if (action.afterId === "root") return map;
    var parentId = G.parentOf(map.nodes, action.afterId) || "root";
    var node = makeNode(action.id, action.text != null ? action.text : "新しいノード");
    node.lane = laneOf(map.nodes[action.afterId]);
    if (isFlow(map)) node.kind = "process";
    map.nodes[action.id] = node;
    var list = map.nodes[parentId].children;
    list.splice(list.indexOf(action.afterId) + 1, 0, action.id);
    return map;
  }

  // フロー図の「次へ」などで工程を追加。action: { parentId, id, text, kind, lane, label }
  // newId は ID を作る関数 (action.id がないときと、ラベル付きの接続線に使う)
  function addFlowStep(map, action, makeNode, newId) {
    var parent = map.nodes[action.parentId];
    if (!parent) return map;
    var id = action.id || newId();
    var node = makeNode(id, action.text || "次の工程");
    node.kind = action.kind || "process";
    node.lane = Number.isFinite(+action.lane) ? +action.lane : parent.lane || 0;
    if (isFlow(map) && shouldBranch(map, action.parentId)) node.flowBranch = true;
    map.nodes[id] = node;
    parent.children.push(id);
    parent.collapsed = false;
    if (!node.flowBranch) moveMergeEdges(map, action.parentId, id);
    if (action.label) {
      // 分岐ラベル (「はい」など) 付きの接続線を引き直す
      map.flowEdges = (Array.isArray(map.flowEdges) ? map.flowEdges : []).filter(function (e) {
        return !(e.from === action.parentId && e.to === id);
      });
      map.flowEdges.push({ id: newId(), from: action.parentId, to: id, label: action.label });
    }
    return map;
  }

  // ノードを別のノードの下へ移す (ドラッグ)。action: { id, parentId }
  // isDescendant(nodes, id, target) … target が id の子孫か (自分の子孫の下へは移せない)
  // フロー図では、移した先に後ろへ続く工程があれば「途中からの分岐」にする (追加と同じルール)
  function reparent(map, action, isDescendant) {
    var id = action.id, to = action.parentId, nodes = map.nodes;
    if (id === "root" || !nodes[id] || !nodes[to] || id === to || isDescendant(nodes, id, to)) return map;
    var from = G.parentOf(nodes, id);
    if (from) {
      nodes[from].children = nodes[from].children.filter(function (c) { return c !== id; });
      // 元の親からの線は外す (差戻しの戻り線は残す)
      map.flowEdges = (map.flowEdges || []).filter(function (e) { return e.returnToTrunk || !(e.from === from && e.to === id); });
    }
    if (isFlow(map)) {
      if (shouldBranch(map, to)) nodes[id].flowBranch = true;
      else delete nodes[id].flowBranch;
    }
    nodes[to].children.push(id);
    nodes[to].collapsed = false;
    delete nodes[id].mx;
    delete nodes[id].my;
    return map;
  }

  // 接続線を引く (→印のドラッグなど)。action: { from, to, id, label, mergeBack }
  // - 「差戻し」の戻り線を持つノードからなら、その戻り先を付け替える (元のアプリの動き)
  // - 合流線 (mergeBack) を持つノードから、ラベルなしで引いたら、合流先を付け替える
  // - それ以外は、同じ向きの線がなければ新しく引く
  function addFlowEdge(map, action, newId) {
    if (!map.nodes[action.from] || !map.nodes[action.to]) return map;
    if (!Array.isArray(map.flowEdges)) map.flowEdges = [];
    var from = action.from, to = action.to;
    var dropSame = function (keepId) {
      return map.flowEdges.filter(function (e) { return e.id === keepId || !(e.from === from && e.to === to); });
    };
    var ret = map.flowEdges.find(function (e) { return e.from === from && e.returnToTrunk; });
    if (ret) {
      map.flowEdges = dropSame(ret.id).map(function (e) {
        return e.id === ret.id ? Object.assign({}, e, { to: to, label: action.label || e.label || "", manualReturnTarget: true }) : e;
      });
      return map;
    }
    var merge = !action.mergeBack && !action.label && map.flowEdges.find(function (e) { return e.from === from && e.mergeBack; });
    if (merge) {
      map.flowEdges = dropSame(merge.id).map(function (e) { return e.id === merge.id ? Object.assign({}, e, { to: to }) : e; });
      return map;
    }
    if (!map.flowEdges.some(function (e) { return e.from === from && e.to === to; })) {
      var edge = { id: action.id || newId(), from: from, to: to, label: action.label || "" };
      if (action.mergeBack) edge.mergeBack = true;
      map.flowEdges.push(edge);
    }
    return map;
  }

  // 合流線を付け替えることになるか (画面の案内文に使う)
  function retargetsMerge(map, from, label) {
    return !label && !(map.flowEdges || []).some(function (e) { return e.from === from && e.returnToTrunk; }) &&
      (map.flowEdges || []).some(function (e) { return e.from === from && e.mergeBack; });
  }

  // ノードが属する分岐の起点 (flowBranch の付いた祖先。自分も含む)。分岐の中でなければ null
  function branchRoot(nodes, id) {
    var b = id;
    while (b && b !== "root" && !(nodes[b] && nodes[b].flowBranch)) b = G.parentOf(nodes, b);
    return b && b !== "root" ? b : null;
  }

  // 分岐の合流先: 分岐元と並行する本線の工程の「次」。見つからなければ null
  function mergeTarget(map, id) {
    var nodes = map.nodes, b = branchRoot(nodes, id);
    if (!b) return null;
    var p = G.parentOf(nodes, b);
    if (!p) return null;
    var inBranch = new Set();
    (function collect(k) {
      inBranch.add(k);
      ((nodes[k] && nodes[k].children) || []).forEach(function (c) { if (nodes[c] && !inBranch.has(c)) collect(c); });
    })(b);
    var edges = G.deriveEdges(nodes, map.flowEdges || [], { visibleOnly: false });
    var next = function (k) {
      return edges.filter(function (e) {
        return e.from === k && !inBranch.has(e.to) && !(nodes[e.to] && nodes[e.to].flowBranch) && !e.returnToTrunk;
      }).map(function (e) { return e.to; });
    };
    var parallel = next(p)[0];
    if (!parallel) return null;
    if (G.isDecision(nodes[parallel])) return parallel;
    var after = next(parallel)[0];
    return after || (nodes[parallel].kind === "end" ? parallel : null);
  }

  // 行き止まりの診断文と、診断ボタンの文言 [説明, ボタン]
  function deadEndAdvice(map, id) {
    if (!branchRoot(map.nodes, id)) return ["次工程がありません", "次へ追加"];
    return mergeTarget(map, id) ? ["分岐の合流先がありません", "本線へ合流"] : ["分岐の終わりがありません", "終了を追加"];
  }

  return {
    isFlow: isFlow, shouldBranch: shouldBranch, addChild: addChild, addSibling: addSibling, addFlowStep: addFlowStep,
    addFlowEdge: addFlowEdge, retargetsMerge: retargetsMerge, reparent: reparent,
    branchRoot: branchRoot, mergeTarget: mergeTarget, deadEndAdvice: deadEndAdvice,
  };
})();

// 他の差し込みから使われている名前 (以前の名前のまま呼べるようにする)
function __mmBr(m, id) { return __mmNodeOps.shouldBranch(m, id); }
function __mmBroot(N, id) { return __mmNodeOps.branchRoot(N, id); }
function __mmMt(m, id) { return __mmNodeOps.mergeTarget(m, id); }
function __mmDe(m, id) { return __mmNodeOps.deadEndAdvice(m, id); }
// スイムレーンの配置 (元のアプリの Pc を読みやすく書き直したもの)
//
// layout(nodes, vertical, size, sideHints) → { ノードID: { x, y } }
//   vertical  … true ならスイムレーン縦 (レーンが列、工程は上から下へ)。false なら横 (レーンが行、工程は左から右へ)
//   size      … { box(id): 見た目の大きさ {w,h}, padded(id): 判断ノードの余白込みの大きさ {w,h} }
//   sideHints … 判断ノードの分岐を左右どちらに置くかの指定 (手で動かしたノードから決める。内部で使う)
//
// 考え方:
// - 「進む方向」(横なら左→右) の位置は列番号 (flow-graph.js の computeColumns) で決まる
// - 「横切る方向」(横なら上下) の位置は、レーンの中で重ならないように決める
//   - 同じレーンで前の工程に続くノードは、その工程の「連なり」(chain) として一緒に並べる
//   - 各連なりの占める範囲を「輪郭」(列番号 → [上端, 下端]) で表し、輪郭が重ならない位置を探す
//   - 判断ノードの分岐は、判断ノードを中心に左右 (上下) に振り分ける
// - 最後に各レーンの幅を、中のノードが収まるように決めて、レーンの位置を足す
//
// この部品はアプリ本体に頼らない (flow-graph.js の __mmFlowGraph と、渡された size だけを使う) ので、単体テストできる。
var __mmSwimlane = (function () {
  "use strict";
  var G = __mmFlowGraph;
  var GAP = 30;          // 連なりどうしの最小のすき間
  var EXIT_HALF = 6;     // 分岐から次の工程へ向かう線の太さ (半分)

  // ---- 輪郭 (Map: 列番号 → [lo, hi]) の操作 ----
  function shift(contour, d) {
    var out = new Map();
    contour.forEach(function (r, col) { out.set(col, [r[0] + d, r[1] + d]); });
    return out;
  }
  function union(a, b) {
    var out = new Map(a);
    b.forEach(function (r, col) {
      var cur = out.get(col);
      out.set(col, cur ? [Math.min(cur[0], r[0]), Math.max(cur[1], r[1])] : [r[0], r[1]]);
    });
    return out;
  }
  // b を a の「下 (右)」側に置くのに必要な最小のずらし量 (共通の列がなければ null)
  function offsetBelow(a, b) {
    var best = null;
    b.forEach(function (r, col) {
      var cur = a.get(col);
      if (cur) best = best === null ? cur[1] + GAP - r[0] : Math.max(best, cur[1] + GAP - r[0]);
    });
    return best;
  }
  // b を a の「上 (左)」側に置くのに必要なずらし量 (共通の列がなければ null)
  function offsetAbove(a, b) {
    var best = null;
    b.forEach(function (r, col) {
      var cur = a.get(col);
      if (cur) best = best === null ? cur[0] - GAP - r[1] : Math.min(best, cur[0] - GAP - r[1]);
    });
    return best;
  }
  // b を d だけずらして置いたとき a と重なるか
  function overlaps(a, b, d) {
    var hit = false;
    b.forEach(function (r, col) {
      var cur = a.get(col);
      if (cur && r[0] + d < cur[1] + GAP && r[1] + d > cur[0] - GAP) hit = true;
    });
    return hit;
  }

  function layout(nodes, vertical, size, sideHints) {
    var mode = vertical ? "swimlaneV" : "swimlaneH";
    var col = G.computeColumns(nodes);
    var ids = Object.keys(col).filter(function (k) { return !!nodes[k]; });
    var box = function (k) { return size.box(mode, nodes[k], k === "root"); };
    var padded = function (k) { return size.padded(mode, nodes[k], k === "root"); };

    var maxBoxW = Math.max.apply(null, [130].concat(ids.map(function (k) { return box(k).w; })));
    var maxBoxH = Math.max.apply(null, [66].concat(ids.map(function (k) { return box(k).h; })));
    var maxPadW = Math.max.apply(null, [130].concat(ids.map(function (k) { return padded(k).w; })));
    var maxPadH = Math.max.apply(null, [66].concat(ids.map(function (k) { return padded(k).h; })));
    var colStep = vertical ? Math.max(120, maxPadH + 60) : Math.max(210, maxPadW + 64); // 1列ぶんの長さ
    var laneOf = function (k) { return k === "root" ? 0 : Math.max(0, Number.isFinite(+nodes[k].lane) ? +nodes[k].lane : 0); };
    var isManual = function (k) { return !!nodes[k] && typeof nodes[k].mx === "number" && typeof nodes[k].my === "number"; };
    var isDecisionKind = function (k) { return k !== "root" && nodes[k].kind === "decision"; };
    var kids = function (k) { return G.childrenOf(nodes, k, true); };
    var cross = function (k) { return vertical ? padded(k).w : padded(k).h; }; // 横切る方向の大きさ
    var half = function (k) { return cross(k) / 2; };

    // 1) 各ノードの「直前のノード」と、たどった順番
    //    判断ノードの子・途中からの分岐は親が直前。それ以外は、前にある (分岐でない) 兄弟が直前
    var prev = {}, order = {}, counter = 0;
    (function walk(k) {
      order[k] = counter++;
      var ch = kids(k);
      ch.forEach(function (c, i) {
        var before = ch.slice(0, i).filter(function (q) { return !(nodes[q] && nodes[q].flowBranch); }).pop();
        prev[c] = G.isDecision(nodes[k]) || (nodes[c] && nodes[c].flowBranch) ? k : before || k;
        walk(c);
      });
    })("root");

    // 2) 連なりに分ける: 同じレーンで直前のノードに続くものは、その下につなげる。残りはレーンごとの先頭
    var chained = {}, laneHeads = {};
    ids.slice().sort(function (a, b) { return order[a] - order[b]; }).forEach(function (k) {
      if (isManual(k)) return;
      var p = prev[k];
      if (p && col[p] !== undefined && !isManual(p) && laneOf(p) === laneOf(k)) (chained[p] = chained[p] || []).push(k);
      else (laneHeads[laneOf(k)] = laneHeads[laneOf(k)] || []).push(k);
    });

    // 3) 連なりごとに、輪郭と「ずらし量」(親からの相対位置) を決める
    var offset = {};
    // place(k, stopCol) → { c: 輪郭, exits: 次の工程へ出ていく線の位置 [{x, step}] }
    function place(k, stopCol) {
      if (stopCol === undefined) stopCol = null;
      var widen = isDecisionKind(k) && kids(k).length >= 2 ? 20 : 0;
      var contour = new Map([[col[k], [-half(k) - widen, half(k) + widen]]]);
      var followers = chained[k] || [];
      var childSet = new Set(nodes[k].children || []);
      var branches = G.isDecision(nodes[k]) ? followers.filter(function (c) { return childSet.has(c); }) : [];
      var sequence = followers.filter(function (c) { return branches.indexOf(c) < 0; });
      var exits = [{ x: 0, step: col[k] }];

      // 別レーンや手で動かした分岐を、判断ノードの左右どちらに置くか数える
      var leftCount = 0, rightCount = 0;
      if (isDecisionKind(k)) {
        kids(k).forEach(function (c) {
          if (branches.indexOf(c) >= 0 || col[c] === undefined) return;
          var side = laneOf(c) !== laneOf(k) ? Math.sign(laneOf(c) - laneOf(k)) : (sideHints && sideHints[c]) || 0;
          if (side < 0) leftCount++; else if (side > 0) rightCount++;
        });
      }

      // 判断ノードの分岐 (同じレーンのもの) を左右に並べる
      if (branches.length) {
        var nextCol = sequence.length ? Math.min.apply(null, sequence.map(function (c) { return col[c]; })) : stopCol;
        var placed = branches.map(function (c) { return place(c, nextCol); });
        var contours = placed.map(function (pl) {
          var c2 = pl.c;
          // 分岐の末尾から次の工程までの線も、場所を取るものとして輪郭に入れる
          if (nextCol !== null) pl.exits.forEach(function (ex) {
            for (var s = ex.step + 1; s < nextCol; s++) c2 = union(c2, new Map([[s, [ex.x - EXIT_HALF, ex.x + EXIT_HALF]]]));
          });
          return c2;
        });
        var slotHalf = vertical ? 75 : 33;
        var emptySlot = new Map([[col[k] + 1, [-slotHalf, slotHalf]]]);
        var slots = [].concat(new Array(leftCount).fill(null), contours, new Array(rightCount).fill(null));
        var slotContour = function (i) { return slots[i] || emptySlot; };
        var slotHalfOf = function (i) { return slots[i] ? half(branches[i - leftCount]) : slotHalf; };
        var pos = [0], acc = slotContour(0);
        for (var i = 1; i < slots.length; i++) {
          var o = offsetBelow(acc, slotContour(i));
          var p = o === null ? pos[i - 1] + slotHalfOf(i - 1) + GAP + slotHalfOf(i) : o;
          pos.push(p);
          acc = union(acc, shift(slotContour(i), p));
        }
        // 判断ノードを中心にそろえる
        var center = slots.length % 2 ? pos[(slots.length - 1) / 2] : (pos[0] + pos[slots.length - 1]) / 2;
        for (var j = 0; j < pos.length; j++) pos[j] -= center;
        // 中央の判断ノードにかぶらないよう、左右の分岐を外へ押し出す
        if (slots.length >= 2) {
          var clearance = half(k) + 24;
          var lefts = pos.filter(function (v) { return v < -0.5; }), rights = pos.filter(function (v) { return v > 0.5; });
          if (lefts.length) {
            var nearL = Math.max.apply(null, lefts);
            if (nearL > -clearance) for (var a = 0; a < pos.length; a++) if (pos[a] < -0.5) pos[a] += -clearance - nearL;
          }
          if (rights.length) {
            var nearR = Math.min.apply(null, rights);
            if (nearR < clearance) for (var b = 0; b < pos.length; b++) if (pos[b] > 0.5) pos[b] += clearance - nearR;
          }
        }
        exits = [];
        branches.forEach(function (c, i) {
          var at = pos[i + leftCount];
          offset[c] = at;
          contour = union(contour, shift(contours[i], at));
          placed[i].exits.forEach(function (ex) { exits.push({ x: ex.x + at, step: ex.step }); });
        });
      }

      // 続く工程を列の順に置く。前の線 (exits) をまたがず、すでにある輪郭と重ならない位置を探す
      var seq = sequence.slice().sort(function (a, b) { return col[a] - col[b]; });
      seq.forEach(function (c, i) {
        var sub = place(c, i + 1 < seq.length ? col[seq[i + 1]] : stopCol);
        var near = 12, far = half(c) + 14;
        var clearOfLines = function (x) { return exits.every(function (ex) { var d = Math.abs(ex.x - x); return d <= near || d >= far; }); };
        var candidates = [0];
        exits.forEach(function (ex) { candidates.push(ex.x, ex.x + far, ex.x - far); });
        candidates.sort(function (a, b) { return Math.abs(a) - Math.abs(b); });
        var chosen = null;
        for (var n = 0; n < candidates.length; n++) {
          if (clearOfLines(candidates[n]) && !overlaps(contour, sub.c, candidates[n])) { chosen = candidates[n]; break; }
        }
        if (chosen === null) {
          chosen = 0;
          if (overlaps(contour, sub.c, 0)) {
            var down = offsetBelow(contour, sub.c), up = offsetAbove(contour, sub.c);
            chosen = up !== null && Math.abs(up) < Math.abs(down) ? up : down;
          }
        }
        offset[c] = chosen;
        contour = union(contour, shift(sub.c, chosen));
        exits = sub.exits.map(function (ex) { return { x: ex.x + chosen, step: ex.step }; });
      });
      return { c: contour, exits: exits };
    }

    // 4) レーンごとに、先頭の連なりを重ならないように積み、各ノードのレーン内の位置を決める
    var inLane = {};
    function assign(k, at) {
      inLane[k] = at;
      (chained[k] || []).forEach(function (c) { assign(c, at + offset[c]); });
    }
    var laneSize = vertical ? Math.max(240, maxBoxW + 90) : Math.max(150, maxBoxH + 84);
    // 直前のノードを手で動かしていたら、その位置に合わせる
    var anchor = function (k) {
      var p = prev[k];
      return p && isManual(p) && laneOf(p) === laneOf(k) ? (vertical ? nodes[p].mx : nodes[p].my) - laneOf(k) * laneSize : 0;
    };
    Object.keys(laneHeads).forEach(function (lane) {
      var acc = new Map();
      laneHeads[lane].forEach(function (k) {
        var c = place(k).c, at = anchor(k);
        if (overlaps(acc, c, at)) {
          var down = offsetBelow(acc, c), up = offsetAbove(acc, c);
          at = up !== null && Math.abs(up - at) < Math.abs(down - at) ? up : down;
        }
        acc = union(acc, shift(c, at));
        assign(k, at);
      });
    });

    // 5) レーンの位置: 各レーンに中のノードが収まる幅を取って順に並べる
    var laneGap = vertical ? 70 : 64;
    var laneCount = Math.max.apply(null, [1].concat(ids.map(function (k) { return laneOf(k) + 1; })));
    var lo = new Array(laneCount).fill(0), hi = new Array(laneCount).fill(0);
    ids.forEach(function (k) {
      if (inLane[k] === undefined) return;
      var L = laneOf(k), h = cross(k) / 2;
      lo[L] = Math.min(lo[L], inLane[k] - h);
      hi[L] = Math.max(hi[L], inLane[k] + h);
    });
    var laneStart = [0];
    for (var L = 1; L < laneCount; L++) laneStart[L] = laneStart[L - 1] + Math.max(laneSize, hi[L - 1] + laneGap - lo[L]);

    var out = {};
    ids.forEach(function (k) {
      var c = laneStart[laneOf(k)] + (inLane[k] != null ? inLane[k] : 0);
      out[k] = vertical ? { x: c, y: col[k] * colStep } : { x: col[k] * colStep, y: c };
    });

    // 6) 判断ノードの分岐を手で動かしていたら、その左右に合わせて配置し直す (1回だけ)
    if (!sideHints) {
      var hints = {}, any = false;
      ids.forEach(function (k) {
        if (k === "root" || nodes[k].kind !== "decision" || isManual(k) || !out[k]) return;
        kids(k).forEach(function (c) {
          if (!isManual(c) || laneOf(c) !== laneOf(k)) return;
          hints[c] = (vertical ? nodes[c].mx : nodes[c].my) < (vertical ? out[k].x : out[k].y) ? -1 : 1;
          any = true;
        });
      });
      if (any) return layout(nodes, vertical, size, hints);
    }
    return out;
  }

  return { layout: layout };
})();

// 元のアプリの関数名で呼ばれるので、同じ名前で書き直し版を使う (元の関数は src/hooks.json で Pc_orig に改名)
function Pc(nodes, vertical, sideHints) {
  return __mmSwimlane.layout(nodes, !!vertical, { box: Je, padded: Tg }, sideHints || null);
}
// フロー図 (縦) の配置 (元のアプリの k0 を読みやすく書き直したもの)
//
// layout(nodes, size, C) → { ノードID: { x, y } }
//   size(id) … ノードの大きさ {w, h} (元のアプリの mr)
//   C        … 間隔の定数 (元のアプリの ht): SEQ_GAP, BRANCH_GAP_X, BRANCH_GAP_Y, BRANCH_MIN_SPAN
//
// 考え方:
// - 工程は上から下へ並べる。順番に続く工程は親の真下に、前の工程の下へ続けて置く
// - 判断ノードの分岐は、判断ノードの下に横一列に並べ、全体の中心を判断ノードにそろえる
// - 途中からの分岐 (flowBranch) は、本線の右横に置く (本線の下には続けない)
// - 手で動かした末端のノード (mx, my があり子がない) は、判断ノードの分岐の並びで左右の場所だけ取っておく
//
// この部品はアプリ本体に頼らない (flow-graph.js の __mmFlowGraph と、渡された size・C だけを使う) ので、単体テストできる。
var __mmFlowchart = (function () {
  "use strict";
  var G = __mmFlowGraph;

  function layout(nodes, size, C) {
    var pos = {}, widthMemo = {};
    var kids = function (k) { return G.childrenOf(nodes, k, true); };
    // 手で動かした末端のノード
    var isManualLeaf = function (k) {
      return !!nodes[k] && typeof nodes[k].mx === "number" && typeof nodes[k].my === "number" && !kids(k).length;
    };
    var autoKids = function (k) { return kids(k).filter(function (c) { return !isManualLeaf(c); }); };
    var isBranchChild = function (k) { return !!(nodes[k] && nodes[k].flowBranch); };
    var isDecisionKind = function (k) { return k !== "root" && nodes[k].kind === "decision"; };
    // 判断ノードの横に、分岐の線を出すための余白
    var decisionClearance = function (k) { return size(k).w / 2 + 16 + 30; };

    // 枝全体の横幅
    function width(k) {
      if (widthMemo[k]) return widthMemo[k];
      var ch = kids(k), own = size(k).w + 34;
      if (!ch.length) return (widthMemo[k] = own);
      if (G.isDecision(nodes[k])) {
        // 分岐を横一列に並べた幅
        var spans = autoKids(k).map(function (c) { return Math.max(C.BRANCH_MIN_SPAN, width(c)); });
        var dec = isDecisionKind(k);
        if (dec) ch.forEach(function (c) { if (isManualLeaf(c)) spans.push(C.BRANCH_MIN_SPAN); });
        var halfW = (spans.reduce(function (a, b) { return a + b; }, 0) + Math.max(0, spans.length - 1) * C.BRANCH_GAP_X) / 2;
        if (dec && spans.length >= 2) halfW = Math.max(halfW, decisionClearance(k) + Math.max.apply(null, spans) / 2);
        return (widthMemo[k] = Math.max(own, halfW * 2));
      }
      // 本線は一番広い子の幅、途中からの分岐はその右に足す (左右対称に見積もるため2倍する)
      var main = Math.max.apply(null, [own].concat(ch.filter(function (c) { return !isBranchChild(c); }).map(width)));
      var side = ch.filter(isBranchChild).reduce(function (a, c) { return a + C.BRANCH_GAP_X + width(c); }, 0);
      return (widthMemo[k] = main + 2 * side);
    }
    // 上下に並ぶ2つのノードの中心間の距離
    function stepDown(upper, lower, gap) {
      return size(upper).h / 2 + size(lower).h / 2 + (gap === undefined ? C.SEQ_GAP : gap);
    }

    // k を (x, y) に置き、その枝の一番下の y を返す
    function place(k, x, y) {
      pos[k] = { x: x, y: y };
      var ch = kids(k);
      if (!ch.length) return y;

      if (G.isDecision(nodes[k])) {
        var auto = autoKids(k), dec = isDecisionKind(k);
        // 手で動かした分岐は、判断ノードより左にあるか右にあるかで、並びの端に場所だけ取る
        var centerX = typeof nodes[k].mx === "number" ? nodes[k].mx : x;
        var manual = dec ? ch.filter(isManualLeaf) : [];
        var leftCount = manual.filter(function (c) { return nodes[c].mx < centerX; }).length;
        var slots = [].concat(new Array(leftCount).fill(null), auto, new Array(manual.length - leftCount).fill(null))
          .map(function (c) { return { k: c, span: c ? Math.max(C.BRANCH_MIN_SPAN, width(c)) : C.BRANCH_MIN_SPAN }; });
        var total = slots.reduce(function (a, s) { return a + s.span; }, 0) + Math.max(0, slots.length - 1) * C.BRANCH_GAP_X;
        var cursor = x - total / 2;
        var xs = slots.map(function (s) { var cx = cursor + s.span / 2; cursor += s.span + C.BRANCH_GAP_X; return cx; });
        // 判断ノードの真横に分岐が来ないよう、左右へ押し出す
        if (dec && slots.length >= 2) {
          var clear = decisionClearance(k), first = xs[0], last = xs[xs.length - 1];
          if (first > x - clear) for (var a = 0; a < xs.length; a++) if (xs[a] < x - 0.5) xs[a] += x - clear - first;
          if (last < x + clear) for (var b = 0; b < xs.length; b++) if (xs[b] > x + 0.5) xs[b] += x + clear - last;
        }
        var rowY = y + size(k).h / 2 + Math.max.apply(null, ch.map(function (c) { return size(c).h / 2; })) + C.BRANCH_GAP_Y;
        var bottom = rowY;
        slots.forEach(function (s, i) { if (s.k) bottom = Math.max(bottom, place(s.k, xs[i], rowY)); });
        // 手で動かした分岐も、並びの右端の続きに仮の位置を入れておく (実際の表示は手で動かした位置)
        ch.filter(isManualLeaf).forEach(function (c) {
          var span = Math.max(C.BRANCH_MIN_SPAN, width(c));
          bottom = Math.max(bottom, place(c, cursor + span / 2, rowY));
          cursor += span + C.BRANCH_GAP_X;
        });
        return bottom;
      }

      // 順番に続く工程: 真下に続ける。途中からの分岐は本線の右横へ
      var y2 = y, prev = k;
      var sideX = x + Math.max.apply(null, [size(k).w + 34].concat(ch.filter(function (c) { return !isBranchChild(c); }).map(width))) / 2 + C.BRANCH_GAP_X;
      var sideBottom = y;
      ch.forEach(function (c) {
        if (isBranchChild(c)) {
          var w = width(c);
          sideBottom = Math.max(sideBottom, place(c, sideX + w / 2, y + stepDown(k, c, C.SEQ_GAP)));
          sideX += w + C.BRANCH_GAP_X;
          return;
        }
        y2 = place(c, x, y2 + stepDown(prev, c, C.SEQ_GAP));
        prev = c;
      });
      return Math.max(y2, sideBottom);
    }

    place("root", 0, 0);
    return pos;
  }

  return { layout: layout };
})();

// 元のアプリの関数名で呼ばれるので、同じ名前で書き直し版を使う (元の関数は src/hooks.json で k0_orig に改名)
function k0(nodes) {
  return __mmFlowchart.layout(nodes, function (id) { return mr(nodes, id); }, ht);
}
// 思考ステップと「確かさ」
// - __mmEpi: 確かさの種類 (事実・仮説・意見・決定・問い) の表示名・色・説明
// - __mmStages: 思考ステップ (発散→整理→決定→実行→振り返り) の目的と問いかけ
// - __mmThink: 確認タブの先頭に出す「思考ステップ」「確かさ」「論理チェック」の欄
//
// 元のアプリの名前 (圧縮後の名前) をそのまま使っている箇所があります。主なもの:
//   s = React / Ye(nodes, id) = 親のID / R() = 新しいID を作る
var __mmEpi = {
  fact: ["事実", "#059669", "確認済みの事実"],
  hypo: ["仮説", "#d97706", "まだ確かめていない考え"],
  opinion: ["意見", "#64748b", "解釈・好み・評価"],
  decision: ["決定", "#4f46e5", "決めたこと"],
  question: ["問い", "#0284c7", "答えを探していること"],
};
var __mmStages = [
  [
    "diverge",
    "発散",
    "まず量を出す。良し悪しはまだ判断しない",
    ["他には何がある？", "逆の立場から見ると？", "数字や具体例で言うと？"],
  ],
  [
    "organize",
    "整理",
    "まとめて構造にし、事実と仮説を分ける",
    ["同じ仲間はどれ？", "漏れや重複はない？", "それは事実？それとも仮説？"],
  ],
  [
    "decide",
    "決定",
    "基準を決めて選び、選ばないものも決める",
    ["判断の基準は何？", "選ばないものはどれ？", "いつ見直す？"],
  ],
  [
    "act",
    "実行",
    "決めたことを、誰が・いつ・何をに落とす",
    ["最初の一歩は？", "誰が・いつまでに？", "終わったと言える状態は？"],
  ],
  [
    "review",
    "振り返り",
    "予想と結果を比べて、次に活かす",
    ["予想と結果の差は？", "続けることは？", "やめること・変えることは？"],
  ],
];
// 確認タブの先頭の欄 (思考ステップ・確かさ・論理チェック)
function __mmThink({
  map: n,
  sel: o,
  dispatch: t,
  onTab: T,
  onAdd: A,
  onExec: X,
  onSelect: S,
  onEdit: ED,
  onToast: TS,
  epiFilter: EF,
  onEpiFilter: SEF,
}) {
  let h = s.default.createElement,
    N = n.nodes || {},
    stg = n.stage || "diverge",
    cur = __mmStages.find((x) => x[0] === stg) || __mmStages[0];
  let cnt = { fact: 0, hypo: 0, opinion: 0, decision: 0, question: 0 },
    warn = [],
    kids = (k) => (N[k]?.children || []).filter((c) => N[c]);
  for (let k in N) {
    let x = N[k],
      v = x && x.epi;
    if (!v || cnt[v] === void 0) continue;
    cnt[v]++;
    let p = Ye(N, k),
      pe = p && N[p]?.epi;
    if (v === "hypo" && ["todo", "action"].includes(x.kind))
      warn.push([k, x.text, "仮説のまま行動にしています。先に確かめる方法を決めましょう"]);
    if (v === "decision" && pe === "hypo") warn.push([k, x.text, "確かめていない仮説の上で決定しています"]);
    if (v === "decision" && !x.assignee && !x.dueDate && !kids(k).length)
      warn.push([k, x.text, "決定に担当・期限・次の行動がありません"]);
    if (v === "question" && !kids(k).length) warn.push([k, x.text, "問いへの答え(子ノード)がまだありません"]);
    if (v === "hypo" && !kids(k).some((c) => N[c].epi === "fact"))
      warn.push([k, x.text, "仮説を裏づける事実がまだありません"]);
  }
  let total = Object.values(cnt).reduce((a, b) => a + b, 0),
    sn = o && N[o];
  let act =
    stg === "diverge"
      ? h("button", { onClick: () => A(o || "root") }, "＋ アイデアを追加")
      : stg === "organize"
        ? h(
            "button",
            { disabled: !sn, onClick: () => T("detail") },
            sn ? "選択中の確かさを設定" : "ノードを選ぶと確かさを設定できます",
          )
        : stg === "decide"
          ? h(
              "button",
              {
                disabled: !sn,
                onClick: () => t({ type: "UPDATE_NODE", id: o, patch: { epi: "decision" }, snapshot: !0 }),
              },
              sn ? `「${sn.text.slice(0, 12)}」を決定にする` : "ノードを選ぶと決定にできます",
            )
          : stg === "act"
            ? h("button", { onClick: X }, "実行ビューを開く")
            : h("button", { onClick: () => T("review") }, "レビューを開く");
  return h(
    "div",
    { className: "think-panel" },
    h("div", { className: "panel-title" }, "思考ステップ"),
    h(
      "div",
      { className: "think-stages", role: "tablist" },
      __mmStages.map((x, i) =>
        h(
          "button",
          {
            key: x[0],
            role: "tab",
            "aria-selected": x[0] === stg,
            className: x[0] === stg ? "active" : "",
            onClick: () => t({ type: "SET_STAGE", stage: x[0] }),
          },
          h("span", null, i + 1),
          x[1],
        ),
      ),
    ),
    h("p", { className: "think-purpose" }, cur[2]),
    h(
      "ul",
      { className: "think-prompts" },
      cur[3].map((q) => h("li", { key: q }, q)),
    ),
    h("div", { className: "think-action" }, act),
    h("div", { className: "panel-title think-sub" }, "確かさ"),
    total
      ? h(
          "div",
          { className: "think-counts epi-toggles" },
          Object.keys(__mmEpi).map((k) =>
            h(
              "button",
              {
                key: k,
                type: "button",
                disabled: !cnt[k] && EF !== k,
                "aria-pressed": EF === k,
                className: EF === k ? "active" : "",
                title: EF === k ? "絞り込みを解除" : `${__mmEpi[k][0]}だけを強調表示`,
                style: { "--c": __mmEpi[k][1] },
                onClick: () => SEF && SEF(EF === k ? "" : k),
              },
              __mmEpi[k][0],
              " ",
              cnt[k],
            ),
          ),
        )
      : h(
          "p",
          { className: "think-hint" },
          "ノード詳細の「確かさ」で事実・仮説・意見・決定・問いを区別すると、思い込みや未検証のまま進んでいる所をここで確認できます。",
        ),
    warn.length
      ? h(
          "div",
          { className: "think-warns" },
          warn
            .slice(0, 6)
            .map((w, i) =>
              h(
                "button",
                { key: w[0] + i, onClick: () => S(w[0]) },
                h("b", null, w[1]),
                h("span", null, w[2]),
              ),
            ),
        )
      : total
        ? h("p", { className: "think-hint" }, "大きな指摘はありません")
        : null,
    (() => {
      let lg = __mmLogic(n);
      if (!lg) return null;
      return h(
        s.default.Fragment,
        null,
        h("div", { className: "panel-title think-sub" }, "論理チェック (漏れ・重複)"),
        lg.length
          ? h(
              "div",
              { className: "think-warns logic" },
              lg.slice(0, 6).map((w, i) => {
                let fx =
                  w[3] === "miss" && w[4]
                    ? h(
                        "button",
                        {
                          type: "button",
                          className: "lg-fix",
                          onClick: () => {
                            w[4].forEach((nm) => t({ type: "ADD_CHILD", parentId: w[0], id: R(), text: nm })),
                              TS && TS(`「${w[4].join("・")}」を追加しました`);
                          },
                        },
                        "＋ 追加",
                      )
                    : w[3] === "dup" && w[4] === "leaf"
                      ? h(
                          "button",
                          {
                            type: "button",
                            className: "lg-fix",
                            onClick: () => {
                              t({ type: "DELETE_NODE", id: w[0] }),
                                TS && TS("重複を削除しました (元に戻すで復元できます)");
                            },
                          },
                          "削除",
                        )
                      : w[3] === "sowhat" && ED
                        ? h(
                            "button",
                            {
                              type: "button",
                              className: "lg-fix",
                              onClick: () => {
                                S(w[0]), setTimeout(() => ED(w[0]), 80);
                              },
                            },
                            "書き直す",
                          )
                        : null;
                return h(
                  "div",
                  { key: w[0] + w[3] + i, className: "lg-row" },
                  h(
                    "button",
                    { className: "lg-" + w[3], onClick: () => S(w[0]) },
                    h("b", null, w[1]),
                    h("span", null, w[2]),
                  ),
                  fx,
                );
              }),
            )
          : h("p", { className: "think-hint" }, "分け方の漏れ・重複は見つかりませんでした。"),
        lg.length > 6 ? h("p", { className: "think-hint" }, `ほか${lg.length - 6}件`) : null,
        h(
          "p",
          { className: "think-hint" },
          "分け方に迷ったら 3C・4P・4M・QCD・内部/外部・短期/長期 などの観点を当てはめると、漏れに気づけます。",
        ),
      );
    })(),
  );
}
// 判断の記録と答え合わせ
// - 確かさを「決定」にしたノードに、予想・答え合わせの日・実際の結果・評価・学びを記録する
// - 答え合わせの時期を図の札とレビュータブで知らせる
// 日付を YYYY-MM-DD の文字列にする
function __mmYmd(d) {
  let p = (x) => String(x).padStart(2, "0");
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
}
// 今日の日付 (YYYY-MM-DD)
function __mmToday() {
  return __mmYmd(new Date());
}
// 今日から n 日後の日付
function __mmAddDays(n) {
  let d = new Date();
  return d.setDate(d.getDate() + n), __mmYmd(d);
}
// 答え合わせの評価の種類
var __mmGrades = {
  hit: ["予想どおり", "#059669"],
  better: ["予想より良い", "#0284c7"],
  worse: ["予想より悪い", "#dc2626"],
  unclear: ["判断できない", "#64748b"],
};
// 答え合わせの時期になった決定ノードのID一覧
function __mmDue(n) {
  let N = (n && n.nodes) || {},
    t = __mmToday();
  return Object.keys(N).filter(
    (k) => N[k] && N[k].epi === "decision" && N[k].decCheck && N[k].decCheck <= t && !N[k].decGrade,
  );
}
// 図のノードに付ける札 [文字, 色] (札がなければ null)
function __mmBadge(c) {
  if (!c || !c.epi || !__mmEpi[c.epi]) return null;
  if (c.epi === "decision") {
    if (c.decGrade) return ["決定✓", (__mmGrades[c.decGrade] || [])[1] || "#4f46e5"];
    if (c.decCheck && c.decCheck <= __mmToday()) return ["答合せ", "#dc2626"];
  }
  return [__mmEpi[c.epi][0], __mmEpi[c.epi][1]];
}
// ノード詳細の「判断の記録」欄
function __mmDec({ node: x, id: o, dispatch: t }) {
  let h = s.default.createElement,
    up = (k, v, sn) => t({ type: "UPDATE_NODE", id: o, patch: { [k]: v }, snapshot: !!sn }),
    snap = () => t({ type: "SNAPSHOT" }),
    today = __mmToday(),
    due = !!x.decCheck && x.decCheck <= today,
    open = due || !!x.decActual || !!x.decGrade;
  return h(
    "div",
    { className: "dec-box" },
    h(
      "div",
      { className: "dec-head" },
      h("b", null, "判断の記録"),
      due && !x.decGrade
        ? h("span", { className: "dec-due" }, "答え合わせの時期です")
        : x.decGrade
          ? h(
              "span",
              { className: "dec-done", style: { "--c": (__mmGrades[x.decGrade] || [])[1] } },
              (__mmGrades[x.decGrade] || [])[0],
            )
          : null,
    ),
    h("label", null, "予想する結果 (どうなれば成功?)"),
    h("textarea", {
      rows: 2,
      value: x.decExpect || "",
      placeholder: "例: 3か月で新規客が月20人増える",
      onChange: (a) => up("decExpect", a.target.value),
      onBlur: snap,
    }),
    h("label", null, "答え合わせの日"),
    h(
      "div",
      { className: "dec-dates" },
      h("input", {
        type: "date",
        value: x.decCheck || "",
        onChange: (a) => up("decCheck", a.target.value, 1),
      }),
      [
        ["1週間後", 7],
        ["1か月後", 30],
        ["3か月後", 91],
      ].map(([l, d]) =>
        h("button", { key: l, type: "button", onClick: () => up("decCheck", __mmAddDays(d), 1) }, l),
      ),
    ),
    open
      ? h(
          s.default.Fragment,
          null,
          h("label", null, "実際の結果"),
          h("textarea", {
            rows: 2,
            value: x.decActual || "",
            placeholder: "例: 2か月で月8人増。想定より広告単価が高かった",
            onChange: (a) => up("decActual", a.target.value),
            onBlur: snap,
          }),
          h("label", null, "評価"),
          h(
            "div",
            { className: "dec-grades" },
            Object.entries(__mmGrades).map(([k, [l, c]]) =>
              h(
                "button",
                {
                  key: k,
                  type: "button",
                  className: x.decGrade === k ? "active" : "",
                  style: { "--c": c },
                  onClick: () => up("decGrade", x.decGrade === k ? "" : k, 1),
                },
                l,
              ),
            ),
          ),
          h("label", null, "学び (次の判断に活かすこと)"),
          h("textarea", {
            rows: 2,
            value: x.decLesson || "",
            placeholder: "例: 広告は小さく試してから増やす",
            onChange: (a) => up("decLesson", a.target.value),
            onBlur: snap,
          }),
        )
      : h(
          "div",
          { className: "dec-later" },
          x.decCheck
            ? h("span", null, `${x.decCheck} になると、結果と評価の欄が開きます。`)
            : h("span", null, "答え合わせの日を決めておくと、その日にレビュータブでお知らせします。"),
          h("button", { type: "button", onClick: () => up("decCheck", today, 1) }, "今すぐ答え合わせ"),
        ),
  );
}
// レビュータブの「判断の答え合わせ」欄
function __mmJudge({ map: n, onSelect: S }) {
  let h = s.default.createElement,
    N = n.nodes || {},
    today = __mmToday(),
    dec = Object.keys(N).filter((k) => N[k] && N[k].epi === "decision");
  if (!dec.length)
    return h(
      "div",
      { className: "judge-panel" },
      h("div", { className: "panel-title" }, "判断の答え合わせ"),
      h(
        "p",
        { className: "think-hint" },
        "ノードの確かさを「決定」にすると、予想と答え合わせの日を記録できます。あとで実際の結果と比べることで、判断の精度が上がっていきます。",
      ),
    );
  let due = dec.filter((k) => N[k].decCheck && N[k].decCheck <= today && !N[k].decGrade),
    noExp = dec.filter((k) => !N[k].decExpect && !N[k].decGrade && !due.includes(k)),
    noDate = dec.filter((k) => N[k].decExpect && !N[k].decCheck && !N[k].decGrade),
    upcoming = dec
      .filter((k) => N[k].decCheck && N[k].decCheck > today && !N[k].decGrade)
      .sort((a, b) => N[a].decCheck.localeCompare(N[b].decCheck)),
    graded = dec.filter((k) => N[k].decGrade),
    good = graded.filter((k) => N[k].decGrade === "hit" || N[k].decGrade === "better").length,
    lessons = graded.filter((k) => N[k].decLesson).slice(-3),
    row = (k, sub, cls) =>
      h(
        "button",
        { key: k + cls, className: "judge-row " + cls, onClick: () => S(k) },
        h("b", null, N[k].text),
        h("span", null, sub),
      );
  return h(
    "div",
    { className: "judge-panel" },
    h("div", { className: "panel-title" }, "判断の答え合わせ"),
    h(
      "div",
      { className: "think-counts" },
      h("span", { style: { "--c": due.length ? "#dc2626" : "#64748b" } }, "答え合わせ待ち ", due.length),
      h("span", { style: { "--c": "#4f46e5" } }, "記録した決定 ", dec.length),
      graded.length
        ? h("span", { style: { "--c": "#059669" } }, `予想どおり以上 ${good}/${graded.length}`)
        : null,
    ),
    due.length || noExp.length || noDate.length
      ? h(
          "div",
          { className: "think-warns" },
          due.map((k) => row(k, `${N[k].decCheck} 予想: ${N[k].decExpect || "(予想の記録なし)"}`, "due")),
          noExp
            .slice(0, 4)
            .map((k) => row(k, "予想する結果が未記入です。決めた今のうちに書いておきましょう", "noexp")),
          noDate.slice(0, 3).map((k) => row(k, "答え合わせの日が未設定です", "nodate")),
        )
      : null,
    upcoming.length
      ? h(
          "p",
          { className: "think-hint" },
          "次の答え合わせ: ",
          upcoming
            .slice(0, 3)
            .map((k) => `${N[k].decCheck.slice(5).replace("-", "/")} ${N[k].text}`)
            .join(" / "),
        )
      : null,
    lessons.length
      ? h(
          "div",
          { className: "judge-lessons" },
          h("b", null, "最近の学び"),
          lessons.map((k) => h("p", { key: k }, N[k].decLesson)),
        )
      : null,
  );
}
// 「なぜ」の道筋: ノードから中心 (目的) までの親をたどって表示する。タップでそのノードへ移動
function __mmWhy({ map: n, id: e, onSelect: S, label: L }) {
  let h = s.default.createElement,
    N = n.nodes || {},
    path = [];
  for (let p = Ye(N, e), g = 0; p && N[p] && g < 60; p = Ye(N, p), g++) path.unshift(p);
  if (!path.length) return null;
  return h(
    "div",
    { className: "why-trail", onClick: (a) => a.stopPropagation() },
    h("span", { className: "why-label" }, L || "なぜ:"),
    path.map((k, i) =>
      h(
        s.default.Fragment,
        { key: k },
        i ? h("span", { className: "why-sep" }, "›") : null,
        h(
          "button",
          {
            type: "button",
            className: "why-crumb" + (N[k].epi === "hypo" ? " hypo" : ""),
            title: N[k].epi === "hypo" ? "確かめていない仮説です" : N[k].text,
            onClick: (a) => {
              a.stopPropagation(), S(k);
            },
          },
          N[k].epi === "hypo" ? "⚠ " : "",
          N[k].text,
        ),
      ),
    ),
  );
}
// 初回の案内: 中心テーマだけのマップに「何から始めますか？」を表示し、目的別のテンプレートへ案内する
function __mmStart({ onPurpose: P, onAll: A, onFree: F }) {
  let h = s.default.createElement,
    items = [
      ["💬", "会議の整理", "会議記録"],
      ["🔍", "原因を探る", "原因分析"],
      ["🗓", "計画を立てる", "計画立案"],
      ["⚖️", "比べて決める", "意思決定"],
      ["💡", "アイデア出し", "アイデア発散"],
      ["🔁", "振り返り", "振り返り"],
    ];
  return h(
    "div",
    {
      className: "start-card",
      onPointerDown: (a) => a.stopPropagation(),
      onWheel: (a) => a.stopPropagation(),
    },
    h("div", { className: "start-title" }, "何から始めますか？"),
    h(
      "div",
      { className: "start-grid" },
      items.map(([i, l, t]) =>
        h(
          "button",
          { key: t, type: "button", onClick: () => P(t) },
          h("span", { "aria-hidden": "true" }, i),
          l,
        ),
      ),
    ),
    h(
      "div",
      { className: "start-foot" },
      h("button", { type: "button", onClick: A }, "テンプレート一覧"),
      h("button", { type: "button", className: "primary", onClick: F }, "白紙から書く"),
    ),
  );
}
// 論理チェック (漏れ・重複)
// - __mmFrames: よく使う分け方 (3C・4P・4M・QCD など) と、各観点に当てはまる言葉 (正規表現)
// - __mmGeneric: まとめの言葉として抽象的すぎる語 (So what? の指摘に使う)
// - __mmLogic: マップを調べて指摘の一覧を返す [ノードID, 表示名, 指摘文, 種類, 追加情報]
var __mmFrames = [
  [
    "3C",
    [
      ["顧客", "顧客|市場|ユーザー|お客"],
      ["競合", "競合|ライバル|他社"],
      ["自社", "自社|当社|自分たち|社内"],
    ],
  ],
  [
    "4P",
    [
      ["製品", "製品|商品|サービス内容|プロダクト"],
      ["価格", "価格|値段|料金"],
      ["流通", "流通|チャネル|販路|立地"],
      ["販促", "販促|プロモーション|広告|宣伝"],
    ],
  ],
  [
    "4M",
    [
      ["人", "作業者|人員|スタッフ|担当者|^人"],
      ["機械", "機械|設備|道具|装置"],
      ["方法", "方法|手順|やり方|ルール|作業方法"],
      ["材料", "材料|部品|原料|資材"],
    ],
  ],
  [
    "QCD",
    [
      ["品質", "品質|クオリティ"],
      ["コスト", "コスト|費用|原価"],
      ["納期", "納期|スピード|リードタイム"],
    ],
  ],
  [
    "SWOT",
    [
      ["強み", "強み"],
      ["弱み", "弱み"],
      ["機会", "機会"],
      ["脅威", "脅威"],
    ],
  ],
  [
    "ヒト・モノ・カネ・情報",
    [
      ["ヒト", "ヒト|人材"],
      ["モノ", "モノ|物資"],
      ["カネ", "カネ|資金|予算"],
      ["情報", "情報"],
    ],
  ],
  [
    "内部/外部",
    [
      ["内部", "内部|社内"],
      ["外部", "外部|社外"],
    ],
  ],
  [
    "短期/中期/長期",
    [
      ["短期", "短期"],
      ["中期", "中期"],
      ["長期", "長期"],
    ],
  ],
  [
    "売上=客数×客単価",
    [
      ["客数", "客数|顧客数|来店数|件数"],
      ["客単価", "客単価|単価"],
    ],
  ],
];
var __mmGeneric = /^(その他|そのほか|いろいろ|色々|課題|問題|ポイント|メモ|項目|まとめ|事項|内容|検討事項)$/;
// 論理チェックの指摘一覧 (フロー図・マンダラは対象外で null)
function __mmLogic(n) {
  let L = n.layout || "radial";
  if (["flowchart", "swimlaneH", "swimlaneV", "mandala"].includes(L)) return null;
  let N = n.nodes || {},
    out = [],
    strict = ["logic", "right", "org"].includes(L),
    norm = (t) =>
      String(t || "")
        .replace(/[\s　・、。,.\-－ー:：()（）「」]/g, "")
        .toLowerCase();
  for (let k in N) {
    let x = N[k];
    if (!x) continue;
    let ch = (x.children || []).filter((c) => N[c]);
    if (strict && ch.length === 1 && k !== "root")
      out.push([k, x.text, "子が1つだけです。2つ以上に分けるか、言い換えなら親にまとめましょう", "one"]);
    if (ch.length > 7)
      out.push([
        k,
        x.text,
        `子が${ch.length}個あります。似たものをグループにまとめると見通しがよくなります`,
        "many",
      ]);
    if (strict && ch.length >= 2 && __mmGeneric.test(norm(x.text)))
      out.push([k, x.text, "まとめの言葉が抽象的です。子をまとめると結局何が言える？(So what?)", "sowhat"]);
    if (ch.length < 2) continue;
    let ts = ch.map((c) => norm(N[c].text)),
      seen = new Set();
    for (let i = 0; i < ts.length; i++)
      for (let j = i + 1; j < ts.length; j++) {
        let a = ts[i],
          b = ts[j];
        if (!a || !b) continue;
        let key = ch[i] + ch[j];
        if (seen.has(key)) continue;
        if (a === b) {
          seen.add(key);
          out.push([
            ch[j],
            N[ch[j]].text,
            `「${N[ch[i]].text}」と同じ内容が並んでいます(重複)`,
            "dup",
            (N[ch[j]].children || []).some((c) => N[c]) ? null : "leaf",
          ]);
        } else if (Math.min(a.length, b.length) >= 3 && (a.includes(b) || b.includes(a))) {
          seen.add(key);
          out.push([ch[j], N[ch[j]].text, `「${N[ch[i]].text}」と重なっている可能性があります`, "dup"]);
        }
      }
    for (let [fn, items] of __mmFrames) {
      let hit = new Set(),
        hitKids = 0;
      for (let c of ch) {
        let t = String(N[c].text || ""),
          m = items.findIndex(([, re]) => new RegExp(re).test(t));
        m >= 0 && (hit.add(m), hitKids++);
      }
      if (hit.size >= 2 && hit.size < items.length && hitKids * 2 >= ch.length) {
        let miss = items.filter((_, i) => !hit.has(i)).map((i) => i[0]);
        out.push([k, x.text, `${fn}の観点で「${miss.join("・")}」が抜けていませんか?(漏れ)`, "miss", miss]);
        break;
      }
    }
  }
  return out;
}
// テキスト書き出し用: ノード文字の先頭に [仮説] などを付け、決定には予想・結果・評価・学びを併記したコピーを作る
function __mmEpiNodes(N) {
  let o = {};
  for (let k in N) {
    let x = N[k];
    if (!x) {
      o[k] = x;
      continue;
    }
    let t = x.text || "";
    if (x.epi && __mmEpi[x.epi]) t = `[${__mmEpi[x.epi][0]}] ` + t;
    if (x.epi === "decision") {
      let d = [
        x.decExpect && `予想: ${x.decExpect}`,
        x.decActual && `結果: ${x.decActual}`,
        x.decGrade && __mmGrades[x.decGrade] && `評価: ${__mmGrades[x.decGrade][0]}`,
        x.decLesson && `学び: ${x.decLesson}`,
      ].filter(Boolean);
      d.length && (t += ` (${d.join(" / ")})`);
    }
    o[k] = { ...x, text: t };
  }
  return o;
}
// フォーカス表示 (選んだ枝だけを表示)
// - __mmInF: ノードが、フォーカス中の枝 (そのノードと子孫) に含まれるか
// - __mmFitIds: フォーカス中の枝が画面いっぱいに入るよう拡大・移動する
function __mmInF(N, f, a) {
  for (let g = 0; a && g < 80; g++) {
    if (a === f) return !0;
    a = Ye(N, a);
  }
  return !1;
}
function __mmFitIds(f, pos, map, el, setV) {
  if (!el || !map || !map.nodes[f]) return;
  let N = 1 / 0,
    D = 1 / 0,
    z = -1 / 0,
    F = -1 / 0;
  for (let k in pos) {
    if (!map.nodes[k] || !__mmInF(map.nodes, f, k)) continue;
    let { w, h } = Je(map.layout, map.nodes[k], k === "root");
    (N = Math.min(N, pos[k].x - w / 2)),
      (z = Math.max(z, pos[k].x + w / 2)),
      (D = Math.min(D, pos[k].y - h / 2)),
      (F = Math.max(F, pos[k].y + h / 2));
  }
  if (!isFinite(N)) return;
  let Q = el.clientWidth,
    ie = el.clientHeight,
    ge = Math.max(z - N, 50),
    de = Math.max(F - D, 50),
    k = Math.max(0.2, Math.min(Q / (ge + 60), (ie - 70) / (de + 90), 1.6));
  setV({ k, x: Q / 2 - ((N + z) / 2) * k, y: (ie + 60) / 2 - ((D + F) / 2) * k });
}
// 週次の振り返り (振り返りモード)
// - __mmReviewData: 答え合わせ待ち・期限切れ/今週/期限なしの行動・確かめていない仮説などを集める
// - __mmReview: 4ステップ (答え合わせ → 実行の確認 → 確かめる → 学びと次の一手) の画面
function __mmReviewData(n) {
  let N = (n && n.nodes) || {},
    today = __mmToday(),
    wk = __mmAddDays(7),
    acts = [],
    over = [],
    week = [],
    nodue = [];
  for (let k in N) {
    let x = N[k];
    if (!x || k === "root" || x.checked || x.status === "done") continue;
    let isAct = ["todo", "action"].includes(x.kind);
    if (!isAct && !x.dueDate) continue;
    acts.push(k);
    if (x.dueDate && x.dueDate < today) over.push(k);
    else if (x.dueDate && x.dueDate <= wk) week.push(k);
    else if (!x.dueDate && isAct) nodue.push(k);
  }
  let due = __mmDue(n),
    hypo = Object.keys(N).filter(
      (k) => N[k] && N[k].epi === "hypo" && !(N[k].children || []).some((c) => N[c] && N[c].epi === "fact"),
    ),
    ques = Object.keys(N).filter(
      (k) => N[k] && N[k].epi === "question" && !(N[k].children || []).some((c) => N[c]),
    ),
    noexp = Object.keys(N).filter(
      (k) => N[k] && N[k].epi === "decision" && !N[k].decExpect && !N[k].decGrade,
    );
  let last = (n && n.lastReview) || "",
    days = last ? Math.floor((new Date(today) - new Date(last)) / 864e5) : null;
  return {
    due,
    over,
    week,
    nodue,
    hypo,
    ques,
    noexp,
    acts,
    last,
    days,
    need:
      due.length > 0 ||
      (days === null
        ? acts.length >= 3 || Object.keys(N).some((k) => N[k] && N[k].epi === "decision")
        : days >= 7 &&
          acts.length + Object.keys(N).filter((k) => N[k] && N[k].epi === "decision").length > 0),
  };
}
function __mmReview({ map: n, dispatch: t, onClose: C, onSelect: S, onToast: TS }) {
  let h = s.default.createElement,
    [st, setSt] = s.useState(1),
    [les, setLes] = s.useState(""),
    [nx, setNx] = s.useState(""),
    [asTodo, setAsTodo] = s.useState(!["flowchart", "swimlaneH", "swimlaneV"].includes(n.layout)),
    [dueIds] = s.useState(() => __mmDue(n)),
    [actIds] = s.useState(() => {
      let x = __mmReviewData(n);
      return [x.over, x.week, x.nodue];
    });
  let N = n.nodes || {},
    d = __mmReviewData(n),
    today = __mmToday(),
    steps = ["答え合わせ", "実行の確認", "確かめる", "学びと次の一手"];
  let go = (k) => {
      S(k);
    },
    row = (k, sub, btns) =>
      h(
        "div",
        { key: k, className: "rv-row" },
        h(
          "button",
          { type: "button", className: "rv-main", onClick: () => go(k) },
          h("b", null, N[k].text),
          sub ? h("span", null, sub) : null,
        ),
        btns,
      );
  let done = (k) => t({ type: "UPDATE_NODE", id: k, patch: { checked: !0, status: "done" }, snapshot: !0 }),
    later = (k) => t({ type: "UPDATE_NODE", id: k, patch: { dueDate: __mmAddDays(7) }, snapshot: !0 });
  let addFact = (k) => {
    let id = R();
    t({ type: "ADD_CHILD", parentId: k, id, text: "確かめた事実" }),
      t({ type: "UPDATE_NODE", id, patch: { epi: "fact" } }),
      TS && TS("事実の欄を追加しました。内容を書き換えてください");
  };
  let body;
  if (st === 1)
    body = h(
      "div",
      null,
      h("p", { className: "rv-lead" }, "決めたことの結果を、予想と比べます。"),
      dueIds.filter((k) => N[k]).length
        ? dueIds
            .filter((k) => N[k])
            .map((k) =>
              h(
                "div",
                { key: k, className: "rv-dec" },
                h("button", { type: "button", className: "rv-dec-title", onClick: () => go(k) }, N[k].text),
                h(__mmDec, { node: N[k], id: k, dispatch: t }),
              ),
            )
        : h("p", { className: "think-hint" }, "答え合わせの時期になった決定はありません。"),
      d.noexp.length
        ? h(
            "div",
            { className: "rv-sub" },
            h("b", null, "予想が未記入の決定"),
            d.noexp
              .slice(0, 5)
              .map((k) => row(k, "決めた今のうちに、予想する結果を書いておきましょう", null)),
          )
        : null,
    );
  else if (st === 2) {
    let btn = (k) =>
      N[k].checked || N[k].status === "done"
        ? h("span", { className: "rv-ok" }, "完了済み")
        : h(
            "div",
            { className: "rv-btns" },
            h("button", { type: "button", onClick: () => done(k) }, "✓ 完了"),
            h("button", { type: "button", onClick: () => later(k) }, "来週へ"),
          );
    let [o0, w0, n0] = actIds.map((a) => a.filter((k) => N[k]));
    body = h(
      "div",
      null,
      h("p", { className: "rv-lead" }, "止まっている行動を、完了・来週へ・見直しに振り分けます。"),
      o0.length
        ? h(
            "div",
            { className: "rv-sub" },
            h("b", { className: "danger" }, `期限切れ ${o0.length}`),
            o0.map((k) =>
              row(k, `期限 ${N[k].dueDate}${N[k].assignee ? " / " + N[k].assignee : ""}`, btn(k)),
            ),
          )
        : null,
      w0.length
        ? h(
            "div",
            { className: "rv-sub" },
            h("b", null, `今週 ${w0.length}`),
            w0.map((k) =>
              row(k, `期限 ${N[k].dueDate}${N[k].assignee ? " / " + N[k].assignee : ""}`, btn(k)),
            ),
          )
        : null,
      n0.length
        ? h(
            "div",
            { className: "rv-sub" },
            h("b", null, `期限なし ${n0.length}`),
            n0.slice(0, 6).map((k) => row(k, "期限を決めるか、やめるかを決めましょう", btn(k))),
          )
        : null,
      !o0.length && !w0.length && !n0.length
        ? h("p", { className: "think-hint" }, "確認が必要な行動はありません。")
        : null,
    );
  } else if (st === 3)
    body = h(
      "div",
      null,
      h("p", { className: "rv-lead" }, "思い込みのまま進んでいる所を確かめます。"),
      d.hypo.length
        ? h(
            "div",
            { className: "rv-sub" },
            h("b", null, `確かめていない仮説 ${d.hypo.length}`),
            d.hypo
              .slice(0, 6)
              .map((k) =>
                row(
                  k,
                  "裏づける事実はありますか？",
                  h(
                    "div",
                    { className: "rv-btns" },
                    h("button", { type: "button", onClick: () => addFact(k) }, "事実を書く"),
                  ),
                ),
              ),
          )
        : null,
      d.ques.length
        ? h(
            "div",
            { className: "rv-sub" },
            h("b", null, `答えのない問い ${d.ques.length}`),
            d.ques.slice(0, 6).map((k) => row(k, "今わかっていることを1つ書いてみましょう", null)),
          )
        : null,
      !d.hypo.length && !d.ques.length
        ? h(
            "p",
            { className: "think-hint" },
            "確かめが必要な仮説や問いはありません。ノード詳細の「確かさ」で仮説・問いを付けると、ここに出てきます。",
          )
        : null,
    );
  else {
    let log = (n.reviewLog || []).slice(-3).reverse(),
      lessons = Object.keys(N)
        .filter((k) => N[k] && N[k].decLesson)
        .slice(-3);
    body = h(
      "div",
      null,
      h("p", { className: "rv-lead" }, "今週の学びと、来週いちばん大事なことを1つずつ。"),
      lessons.length
        ? h(
            "div",
            { className: "judge-lessons" },
            h("b", null, "判断からの学び"),
            lessons.map((k) => h("p", { key: k }, N[k].decLesson)),
          )
        : null,
      h("label", null, "今週の学び"),
      h("textarea", {
        rows: 2,
        value: les,
        placeholder: "例: 広告は小さく試してから増やす",
        onChange: (a) => setLes(a.target.value),
      }),
      h("label", null, "来週いちばん大事なこと"),
      h("textarea", {
        rows: 2,
        value: nx,
        placeholder: "例: 常連向け特典の案を3つ作る",
        onChange: (a) => setNx(a.target.value),
      }),
      h(
        "label",
        { className: "rv-check" },
        h("input", { type: "checkbox", checked: asTodo, onChange: (a) => setAsTodo(a.target.checked) }),
        "「来週いちばん大事なこと」を図にTODOとして追加 (期限: 1週間後)",
      ),
      log.length
        ? h(
            "div",
            { className: "judge-lessons" },
            h("b", null, "これまでの振り返り"),
            log.map((r, i) =>
              h("p", { key: i }, `${r.date} 学び: ${r.lesson || "-"} / 次: ${r.next || "-"}`),
            ),
          )
        : null,
    );
  }
  let save = () => {
    let log = [...(n.reviewLog || []), { date: today, lesson: les.trim(), next: nx.trim() }].slice(-52);
    if (asTodo && nx.trim()) {
      let id = R();
      t({ type: "ADD_CHILD", parentId: "root", id, text: nx.trim() }),
        t({ type: "UPDATE_NODE", id, patch: { kind: "todo", dueDate: __mmAddDays(7), status: "active" } });
    }
    t({ type: "SET_MAP_FIELD", key: "reviewLog", value: log }),
      t({ type: "SET_MAP_FIELD", key: "lastReview", value: today }),
      TS && TS("今週の振り返りを記録しました"),
      C();
  };
  let cnt = [d.due.length, d.over.length + d.week.length + d.nodue.length, d.hypo.length + d.ques.length, 0];
  return h(
    "div",
    { className: "modal-bg", onPointerDown: (a) => a.target === a.currentTarget && C() },
    h(
      "div",
      { className: "modal rv-modal", role: "dialog", "aria-label": "今週の振り返り" },
      h(
        "div",
        { className: "rv-head" },
        h("b", null, "🔁 今週の振り返り"),
        h("button", { type: "button", className: "rv-close", onClick: C, "aria-label": "閉じる" }, "✕"),
      ),
      h(
        "div",
        { className: "rv-steps" },
        steps.map((x, i) =>
          h(
            "button",
            { key: x, type: "button", className: st === i + 1 ? "active" : "", onClick: () => setSt(i + 1) },
            h("span", null, i + 1),
            x,
            cnt[i] ? h("em", null, cnt[i]) : null,
          ),
        ),
      ),
      h("div", { className: "rv-body" }, body),
      h(
        "div",
        { className: "rv-foot" },
        st > 1 ? h("button", { type: "button", onClick: () => setSt(st - 1) }, "戻る") : h("span", null),
        st < 4
          ? h("button", { type: "button", className: "primary", onClick: () => setSt(st + 1) }, "次へ")
          : h("button", { type: "button", className: "primary", onClick: save }, "振り返りを記録"),
      ),
    ),
  );
}
// 図の上に重ねて表示する部品
// - __mmCanvasOverlays: 図の上部の案内 (週次の振り返りの画面とお知らせ・フォーカス表示中・確かさの強調中・初回の案内)
// - __mmFocusButton: 選択中のノードの下に出す「◎ この枝だけ表示」ボタン
// - __mmEpiBadge: ノードの左上に付ける確かさの札 (事実・仮説・決定 など)
//
// どれも表示するだけの部品で、状態はアプリ本体 (App) が持ち、props で受け取る。
// 案内の並び順は CSS (.focus-chip ~ .epi-filter-chip など) で重なりを避けているので変えないこと。

// 図の上部の案内。props:
//   map, dispatch, onSelect(id), toast(text)
//   review / setReview         … 振り返りの画面を開いているか
//   reviewHidden / setReviewHidden … 振り返りのお知らせを閉じたか
//   focus / setFocus, onFitAll … フォーカス表示中のノードID / 解除したら全体を表示
//   epiFilter / setEpiFilter   … 強調表示中の確かさ
//   startHidden / setStartHidden … 初回の案内を閉じたマップ { マップID: 1 }
//   openTemplates(purpose)     … 目的で絞ったテンプレート画面を開く ("all" ならすべて)
function __mmCanvasOverlays(p) {
  let h = s.default.createElement,
    n = p.map,
    nodeCount = Object.keys(n.nodes || {}).length,
    out = [];

  // 週次の振り返りの画面
  if (p.review)
    out.push(h(__mmReview, { key: "review", map: n, dispatch: p.dispatch, onClose: () => p.setReview(false),
      onSelect: (id) => { p.setReview(false); p.onSelect(id); }, onToast: p.toast }));

  // 振り返りのお知らせ (ほかの案内が出ていないときだけ)
  if (!p.review && !p.reviewHidden && !p.focus && !p.epiFilter && nodeCount > 1) {
    let d = __mmReviewData(n);
    if (d.need)
      out.push(h("div", { key: "rv-chip", className: "rv-chip", onPointerDown: (e) => e.stopPropagation() },
        h("button", { type: "button", className: "rv-chip-go", onClick: () => p.setReview(true) },
          d.due.length ? `🔁 答え合わせ ${d.due.length}件・今週の振り返り` : "🔁 今週の振り返りをしましょう"),
        h("button", { type: "button", className: "rv-chip-x", "aria-label": "あとで", onClick: () => p.setReviewHidden(true) }, "✕")));
  }

  // フォーカス表示中
  if (p.focus && n.nodes[p.focus])
    out.push(h("button", { key: "focus", type: "button", className: "focus-chip", onClick: () => { p.setFocus(""); setTimeout(p.onFitAll, 60); } },
      `「${String(n.nodes[p.focus].text || "").slice(0, 14)}」の枝だけ表示中`,
      h("span", { "aria-hidden": "true" }, " ✕ 全体に戻る")));

  // 確かさの強調中
  if (p.epiFilter && __mmEpi[p.epiFilter])
    out.push(h("button", { key: "epi", type: "button", className: "epi-filter-chip", style: { "--c": __mmEpi[p.epiFilter][1] }, onClick: () => p.setEpiFilter("") },
      `${__mmEpi[p.epiFilter][0]}だけ強調中`,
      h("span", { "aria-hidden": "true" }, " ✕")));

  // 初回の案内 (中心テーマだけのマップ)
  if (nodeCount === 1 && !p.startHidden[n.id])
    out.push(h(__mmStart, { key: "start", onPurpose: (a) => p.openTemplates(a), onAll: () => p.openTemplates("all"),
      onFree: () => p.setStartHidden((x) => ({ ...x, [n.id]: 1 })) }));

  return h(s.default.Fragment, null, out);
}

// 「◎ この枝だけ表示」ボタン (子がある、中心以外のノードで表示)。y はノードの下端からの位置
function __mmFocusButton({ nodeId, y, onFocus }) {
  let h = s.default.createElement;
  return h("g", { className: "focus-action", transform: `translate(57,${y})`, style: { cursor: "pointer" },
      onPointerDown: (e) => e.stopPropagation(),
      onClick: (e) => { e.stopPropagation(); onFocus(nodeId); } },
    h("title", null, "この枝だけ表示"),
    h("circle", { r: 14, fill: "var(--node-fill)", stroke: "#0ea5e9", strokeWidth: 1.5 }),
    h("text", { textAnchor: "middle", dominantBaseline: "central", fontSize: 15, fill: "#0ea5e9", style: { userSelect: "none", pointerEvents: "none" } }, "◎"));
}

// 確かさの札。w, h はノードの大きさ。マンダラでは表示しない
function __mmEpiBadge({ node, w, h: hh, mandala }) {
  let badge = !mandala && __mmBadge(node);
  if (!badge) return null;
  let h = s.default.createElement, width = badge[0].length * 10 + 10;
  return h("g", { className: "epi-badge", transform: `translate(${-w / 2 + 6},${-hh / 2 - 8})`, style: { pointerEvents: "none" } },
    h("rect", { x: 0, y: -8, width, height: 16, rx: 8, fill: badge[1] }),
    h("text", { x: width / 2, y: 0, textAnchor: "middle", dominantBaseline: "middle", fontSize: 10, fontWeight: 700, fill: "#fff", style: { userSelect: "none" } }, badge[0]));
}
// 画面の欄と操作 (差し込みから呼び出す)
// - __mmCertaintyField: ノード詳細の「確かさ」欄と、決定のときの「判断の記録」欄
// - __mmImportFullBackup: 開いたファイルが「全データ (バックアップ用)」なら、確認してすべてのマップを復元する
// - __mmFixDeadEnd: 品質チェックの「本線へ合流」「終了を追加」ボタンの処理

// ノード詳細の「確かさ」欄 (+ 決定なら判断の記録)
function __mmCertaintyField({ node, id, dispatch }) {
  let h = s.default.createElement;
  return h(s.default.Fragment, null,
    h("label", null, "確かさ"),
    h("select", { className: "epi-select", value: node.epi || "",
        onChange: (e) => dispatch({ type: "UPDATE_NODE", id, patch: { epi: e.target.value }, snapshot: true }) },
      h("option", { value: "" }, "未設定"),
      Object.entries(__mmEpi).map(([k, v]) => h("option", { key: k, value: k }, `${v[0]} (${v[2]})`))),
    node.epi === "decision" && h(__mmDec, { node, id, dispatch }));
}

// 全データのファイルなら復元して true を返す (それ以外のファイルは false。元のアプリの読み込みに任せる)
// opts: { dispatch, toast(text), onDone() }
function __mmImportFullBackup(text, opts) {
  let data = JSON.parse(text);
  if (!data || data.kind !== "mindmap-full-backup" || !data.maps || !data.order) return false;
  if (!data.maps[data.current]) data.current = data.order[0];
  let ok = window.confirm(`全データのバックアップ (${data.order.length}件のマップ) を読み込み、今のすべてのマップと置き換えます。今の状態は自動バックアップに残ります。よろしいですか?`);
  if (!ok) return true;
  opts.dispatch({ type: "RESTORE_STATE", maps: data.maps, order: data.order, current: data.current });
  opts.onDone();
  opts.toast("全データを復元しました");
  return true;
}

// 行き止まりの診断ボタン。処理したら true を返す
// opts: { map, dispatch, select(id), toast(text), addStep(parentId, text, kind), newId() }
function __mmFixDeadEnd(issue, opts) {
  if (issue.type !== "deadEnd") return false;
  if (issue.action === "本線へ合流") {
    let to = __mmMt(opts.map, issue.id);
    if (!to) { opts.addStep(issue.id, "終了", "end"); return true; } // 合流先がなければ終了を足す
    opts.dispatch({ type: "ADD_FLOW_EDGE", id: opts.newId(), from: issue.id, to, label: "", mergeBack: true });
    opts.select(issue.id);
    opts.toast(`「${opts.map.nodes[to].text}」へ合流させました (合流先は、このノードの→印を合流させたい工程へドラッグすると変えられます)`);
    return true;
  }
  if (issue.action === "終了を追加" && issue.id !== "root") { opts.addStep(issue.id, "終了", "end"); return true; }
  return false;
}
// 画面の小さな部品
// - __mmMoreButton: スマホのツールバーの「⋯ (その他)」ボタン。押すとツールバー全体を広げる/たたむ
//   (広げた状態は .toolbar の more-open クラスで表し、見た目は src/ext.css のスマホ用の指定で切り替える)
// - __mmReviewStart: レビュータブの先頭の「今週の振り返りを始める」ボタン (前回の日付つき)

function __mmMoreButton() {
  let h = s.default.createElement;
  return h("button", {
    className: "tb-more", title: "その他の操作", "aria-label": "その他の操作", "aria-expanded": "false",
    onClick: (e) => {
      let btn = e.currentTarget, open = btn.closest(".toolbar").classList.toggle("more-open");
      btn.textContent = open ? "✕" : "⋯";
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    },
  }, "⋯");
}

function __mmReviewStart({ map, onStart }) {
  let h = s.default.createElement;
  return h("button", { type: "button", className: "rv-start", onClick: onStart },
    "🔁 今週の振り返りを始める",
    map.lastReview ? h("span", null, `前回 ${map.lastReview}`) : null);
}
function ef({id:e,depth:t,map:n,meta:o,sel:i,onSelect:l,onToggle:u,onAdd:d,onDelete:f,query:p}){let y=n.nodes[e];if(!y)return null;let w=Le(n.nodes,e),g=p&&y.text.toLowerCase().includes(p);return p&&!g?s.default.createElement(s.default.Fragment,null,w.map(x=>s.default.createElement(ef,{key:x,id:x,depth:t,map:n,meta:o,sel:i,onSelect:l,onToggle:u,onAdd:d,onDelete:f,query:p}))):s.default.createElement(s.default.Fragment,null,s.default.createElement("div",{className:`ol-row ${i===e?"sel":""}`,style:{paddingLeft:8+t*14},onClick:()=>l(e)},w.length>0?s.default.createElement("span",{className:"ol-arrow",onClick:x=>{x.stopPropagation(),u(e)}},y.collapsed?"▸":"▾"):s.default.createElement("span",{className:"ol-arrow-empty"}),s.default.createElement("span",{className:"ol-dot",style:{background:kn(y,o)}}),s.default.createElement("span",{className:`ol-text ${y.checked?"done":""}`},y.text),s.default.createElement("span",{className:"ol-actions"},s.default.createElement("button",{title:"子ノードを追加",onClick:x=>{x.stopPropagation(),d(e)}},"＋"),e!=="root"&&s.default.createElement("button",{title:"削除",className:"danger",onClick:x=>{x.stopPropagation(),f(e)}},"🗑"))),!y.collapsed&&w.map(x=>s.default.createElement(ef,{key:x,id:x,depth:t+1,map:n,meta:o,sel:i,onSelect:l,onToggle:u,onAdd:d,onDelete:f,query:p})))}function tf(){let[e,t]=(0,s.useReducer)(Ng,void 0,Mg),n=e.maps[e.current],[o,i]=(0,s.useState)("root"),[l,u]=(0,s.useState)(null),[d,f]=(0,s.useState)(""),[p,y]=(0,s.useState)({x:0,y:0,k:1}),[w,g]=(0,s.useState)(!1),[x,E]=(0,s.useState)(""),[L,P]=(0,s.useState)("all"),[C,m]=(0,s.useState)("all"),[b,v]=(0,s.useState)("all"),[O,S]=(0,s.useState)("all"),[M,_]=(0,s.useState)("all"),[T,B]=(0,s.useState)(null),[$,H]=(0,s.useState)(!1),[I,W]=(0,s.useState)("indent"),[Y,oe]=(0,s.useState)(""),[ne,V]=(0,s.useState)(!1),[pe,he]=(0,s.useState)("all"),[ae,we]=(0,s.useState)("all"),[mmSH,mmSSH]=(0,s.useState)({}),[mmEF,mmSEF]=(0,s.useState)(""),[mmFo,mmSFo]=(0,s.useState)(""),[mmRV,mmSRV]=(0,s.useState)(!1),[mmRVH,mmSRVH]=(0,s.useState)(!1),[_e,te]=(0,s.useState)(""),[ee,U]=(0,s.useState)([]),[G,Z]=(0,s.useState)(""),[A,X]=(0,s.useState)(null),[me,ue]=(0,s.useState)(!0),[Se,Ne]=(0,s.useState)("execute"),[fe,xt]=(0,s.useState)("all"),[Ce,be]=(0,s.useState)(""),[He,yt]=(0,s.useState)(""),[vt,At]=(0,s.useState)("keep"),[Ze,De]=(0,s.useState)("keep"),[j,K]=(0,s.useState)(A0),[q,le]=(0,s.useState)(null),[re,xe]=(0,s.useState)(()=>zg(Ag)),[se,ve]=(0,s.useState)(()=>zg(Pg)),[Pe,ci]=(0,s.useState)(!1),[Xo,fi]=(0,s.useState)(!D0),[nf,Rn]=(0,s.useState)(!1),[Gg,dn]=(0,s.useState)(!0),[of,Xg]=(0,s.useState)(""),[bl,rf]=(0,s.useState)(()=>{try{return window.localStorage.getItem(Nc)==="dark"}catch{return!1}}),[$a,El]=(0,s.useState)(null),[bn,Fn]=(0,s.useState)(null),[lf,sf]=(0,s.useState)(null),[af,Qg]=(0,s.useState)(null),[Jg,Cl]=(0,s.useState)(!1),[gr,uf]=(0,s.useState)(Jc),[xr,pi]=(0,s.useState)(null),[eo,to]=(0,s.useState)(null),[Ta,Zg]=(0,s.useState)(""),[hi,qg]=(0,s.useState)(""),[En,yr]=(0,s.useState)(""),[vr,Ml]=(0,s.useState)(null),[yo,La]=(0,s.useState)(null),_a=(0,s.useRef)(null),Yt=(0,s.useRef)(null),Nl=(0,s.useRef)(null),df=(0,s.useRef)(null),Pt=(0,s.useRef)(null),cf=(0,s.useRef)(!1),Sl=(0,s.useRef)(null),kr=(0,s.useRef)(""),Da=(0,s.useRef)(0),ff=e.history[e.current]||{past:[],future:[]},Ia=`${e.current}:${ff.past.length}:${ff.future.length}`,pf=(0,s.useRef)(Ia);pf.current!==Ia&&(pf.current=Ia,kr.current="",Da.current=0);let Ge=(0,s.useRef)({});Ge.current={state:e,map:n,sel:o,view:p,editing:l};let ft=(0,s.useMemo)(()=>Sa(n),[n]),zt=(0,s.useMemo)(()=>vl(n.nodes),[n.nodes]),Bn=(0,s.useRef)(ft);Bn.current=ft;let Me=Vo.includes(n.layout),$l=Kt(n.layout),Cn=n.layout==="logic",hf=n.layout==="org",cn=(0,s.useCallback)(a=>Je(n.layout,n.nodes[a],a==="root"),[n.layout,n.nodes]),wr=(0,s.useMemo)(()=>Go(n.nodes,n.flowEdges||[],{visibleOnly:!0}),[n.nodes,n.flowEdges]),en=(0,s.useMemo)(()=>Me?r1(n):null,[Me,n]),Mn=(0,s.useMemo)(()=>F0(n),[n]),nt=(0,s.useMemo)(()=>(n.flowEdges||[]).find(a=>a.id===En)||null,[n.flowEdges,En]),jn=(0,s.useMemo)(()=>wr.find(a=>a.id===En)||null,[wr,En]),[$e,mi]=(0,s.useState)(ft),Oa=(0,s.useRef)($e);Oa.current=$e;let Tl=(0,s.useRef)(0),mf=(0,s.useMemo)(()=>Me?Uc(n.nodes,n.layout,$e,wr,cn):{groups:[],others:[]},[Me,n.nodes,n.layout,$e,wr,cn]),gf=(0,s.useMemo)(()=>Me?wr.filter(a=>W0(n.nodes,$e,a,n.layout==="swimlaneH")):[],[$e,wr,Me,n.nodes]),l1=(0,s.useMemo)(()=>new Set(gf.map(a=>a.id)),[gf]);(0,s.useEffect)(()=>{if(!Me||Pt.current?.mode==="node")return;let a=Da.current<12?Hg(n,ft):null;if(a&&Da.current++,a?.clearRelayout){t({type:"CLEAR_FLOW_RETURN_RELAYOUT",edgeId:a.clearRelayout});return}if(a){let k=[e.current,"manual-return",a.id,a.returnTargetId,a.nextId,Math.round(a.x),Math.round(a.y),Math.round(ft[a.id]?.x??0),Math.round(ft[a.id]?.y??0)].join(":");if(kr.current===k)return;kr.current=k,t({type:"CONFIGURE_FLOW_RETURN_BRANCH",...a});return}let c=X0(n,ft);if(c){let k=[e.current,"clear-invalid-return",c.edgeId||"",c.id||"",(n.flowEdges||[]).length].join(":");if(kr.current===k)return;kr.current=k,t({type:"CLEAR_FLOW_RETURN_ROUTE",...c})}},[Me,n,ft,e.current]),(0,s.useEffect)(()=>{if(cancelAnimationFrame(Tl.current),Pt.current?.mode==="node"){mi(ft);return}let a=Oa.current,c=ft;if(Object.keys(c).some(z=>!a[z])||Object.keys(a).some(z=>!c[z])){let z={};for(let F in c)z[F]=a[F]||c[F];a=z,Oa.current=z,mi(z)}let k=performance.now(),N=320;function D(z){let F=Math.min(1,(z-k)/N),Q=1-Math.pow(1-F,3),ie={};for(let ge in c){let de=a[ge]||c[ge];ie[ge]={x:de.x+(c[ge].x-de.x)*Q,y:de.y+(c[ge].y-de.y)*Q}}mi(ie),F<1&&(Tl.current=requestAnimationFrame(D))}return Tl.current=requestAnimationFrame(D),()=>cancelAnimationFrame(Tl.current)},[ft]);let gi=(0,s.useMemo)(()=>Object.keys(ft),[ft]),Ll=(0,s.useMemo)(()=>{let a=[];return(function c(k){ft[k]&&(a.push(k),ke(n.nodes,k).forEach(c))})("root"),a},[ft,n.nodes]),xf=(0,s.useMemo)(()=>{let a=[...Ll];return Object.keys(n.nodes).forEach(c=>{a.includes(c)||a.push(c)}),a.filter(c=>n.nodes[c]).map(c=>({id:c,label:c==="root"?`中心: ${n.nodes[c].text}`:n.nodes[c].text}))},[Ll,n.nodes]),yf=e.history[e.current]||{past:[],future:[]},vo=(0,s.useMemo)(()=>di(n.nodes),[n.nodes]),Rg=(0,s.useMemo)(()=>vo.filter(a=>a.status!=="done").slice(0,80),[vo]),Tt=(0,s.useMemo)(()=>j0(vo,fe),[vo,fe]),Nn=(0,s.useMemo)(()=>H0(vo),[vo]),Oe=(0,s.useMemo)(()=>Fg(vo),[vo]),Hn=(0,s.useMemo)(()=>B0(n,Mn,Tt,Oe,en),[n,Mn,Tt,Oe,en]),ex=(0,s.useMemo)(()=>{let a=Object.values(n.nodes).map(c=>(c.assignee||"").trim()).filter(Boolean);return[...new Set(a)].sort((c,k)=>c.localeCompare(k,"ja"))},[n.nodes]),br=[L,C,b,O,M].filter(a=>a!=="all").length,_l=(0,s.useMemo)(()=>{let a=x.trim().toLowerCase();if(!w||!a&&!br)return new Set;let c=Rt();return new Set(Object.keys(n.nodes).filter(k=>{let N=n.nodes[k];if(!(!a||N.text.toLowerCase().includes(a)||(N.memo||"").toLowerCase().includes(a)||(N.assignee||"").toLowerCase().includes(a))||L!=="all"&&(N.kind||"memo")!==L)return!1;let z=N.checked?"done":N.status||"none";if(C!=="all"&&z!==C||b!=="all"&&(N.priority||"medium")!==b)return!1;if(M!=="all"){let F=(N.assignee||"").trim();if(M==="none"?F:F!==M)return!1}if(O!=="all"){let F=wl({status:z,dueDate:N.dueDate||""},c);if(O==="unset"){if(F!=="noDue")return!1}else if(F!==O)return!1}return!0}))},[w,x,br,L,C,b,O,M,n.nodes]),Dl=(0,s.useCallback)(a=>{sf(a),setTimeout(()=>sf(null),2200)},[]),ye=(0,s.useRef)(()=>{});ye.current=Dl;let ot=(0,s.useCallback)(()=>{let a=Yt.current,c=Bn.current,k=Ge.current.map;if(!a)return;let N=1/0,D=1/0,z=-1/0,F=-1/0;for(let Vt in c){if(!k.nodes[Vt])continue;let{w:Bl,h:jl}=Je(k.layout,k.nodes[Vt],Vt==="root");N=Math.min(N,c[Vt].x-Bl/2),z=Math.max(z,c[Vt].x+Bl/2),D=Math.min(D,c[Vt].y-jl/2),F=Math.max(F,c[Vt].y+jl/2)}let Q=a.clientWidth,ie=a.clientHeight;if(Q<40||ie<40)return;let ge=Math.max(z-N,50),de=Math.max(F-D,50),Ue=k.layout==="logic"&&Q<=980,kt=Ue?32:120,Sn=Ue?44:120,wt=Math.min(Q/(ge+kt),ie/(de+Sn),1.4),Ft=Math.max(.06,Ue?Math.min(1.12,Math.max(wt,.92)):wt);y({k:Ft,x:Ue?22-N*Ft:Q/2-(N+z)/2*Ft,y:Ue?54-D*Ft:ie/2-(D+F)/2*Ft})},[]),vf=(0,s.useCallback)(a=>{let c=Yt.current,k=Bn.current[a];!c||!k||y(N=>({...N,x:c.clientWidth/2-k.x*N.k,y:c.clientHeight/2-k.y*N.k}))},[]),xi=(0,s.useCallback)(a=>{let c=Yt.current;c&&y(k=>{let N=Math.min(3,Math.max(.15,k.k*a)),D=c.clientWidth/2,z=c.clientHeight/2;return{k:N,x:D-(D-k.x)*N/k.k,y:z-(z-k.y)*N/k.k}})},[]),tx=(0,s.useCallback)(()=>{let a=Yt.current;a&&y(c=>{let k=Math.max(.01,c.k),N=a.clientWidth/2,D=a.clientHeight/2;return{k:1,x:N-(N-c.x)*1/k,y:D-(D-c.y)*1/k}})},[]),nx=(0,s.useCallback)(()=>{t({type:"AUTO_ARRANGE"}),ye.current("レイアウトに合わせて整列しました (Ctrl+Zで戻せます)"),setTimeout(ot,90)},[ot]),kf=(0,s.useCallback)(a=>{let c=Ge.current.map;if(!a||!c||a===c.layout)return;if(ca(c.layout,a,dt).level===Wt.VIEW){t({type:"SET_LAYOUT",layout:a}),ye.current(`${dt[a]}で表示しました`),setTimeout(ot,90);return}Fn(a)},[ot]),Aa=(0,s.useRef)(()=>{});Aa.current=kf;let ox=(0,s.useCallback)((a,c)=>{t({type:"RESTRUCTURE_LAYOUT",layout:a}),Fn(null),ye.current((c&&c.length?c[0]:`${dt[a]}として再構成しました`)+" (Ctrl+Zで戻せます)"),setTimeout(ot,90)},[ot]),rx=(0,s.useCallback)((a,c)=>{let k=Ge.current.map,N=k&&k.nodes[c]?c:"root";t({type:"SEND_TO_DIAGRAM",nodeId:N,layout:a}),Fn(null),i("root"),ye.current(`「${k.nodes[N].text}」を${dt[a]}に送りました (元のマップにはリンクが残ります)`),setTimeout(ot,120)},[ot]);(0,s.useEffect)(()=>{cf.current||(cf.current=!0,setTimeout(ot,50))},[ot]),(0,s.useEffect)(()=>{i("root"),u(null),setTimeout(ot,30)},[e.current,ot]),(0,s.useEffect)(()=>{if(Sl.current===null){Sl.current=n.layout;return}Sl.current!==n.layout&&(Sl.current=n.layout,setTimeout(ot,60))},[n.layout,ot]),(0,s.useEffect)(()=>{window.__mmApply=a=>t({type:"RESTORE_STATE",sync:!0,maps:a.maps,order:a.order,current:a.maps[e.current]?e.current:a.current})},[e.current]),(0,s.useEffect)(()=>{let a=setTimeout(()=>{let J=JSON.stringify({maps:e.maps,order:e.order,current:e.current});try{window.localStorage.setItem(Cc,J),Qg(new Date),window.__mmSafe?.ok(J)}catch(E){window.__mmSafe?.fail(J,E)}},400);return()=>clearTimeout(a)},[e.maps,e.order,e.current]),(0,s.useEffect)(()=>{let a=setTimeout(()=>{try{let c=JSON.stringify({maps:e.maps,order:e.order,current:e.current}),k=Jc();if(k[0]?.data===c)return;let D=[{id:R(),at:new Date().toISOString(),title:n.title||"マインドマップ",count:Object.keys(n.nodes||{}).length,data:c},...k].slice(0,8);window.__mmSafe?window.__mmSafe.saveBackups(D):window.localStorage.setItem(Wg,JSON.stringify(D)),uf(D)}catch{}},1200);return()=>clearTimeout(a)},[e.maps,e.order,e.current,n.title,n.nodes]),(0,s.useEffect)(()=>{try{window.localStorage.setItem(Nc,bl?"dark":"light")}catch{}},[bl]),(0,s.useEffect)(()=>{try{window.localStorage.setItem(Mc,JSON.stringify(j))}catch{}},[j]),(0,s.useEffect)(()=>{try{window.localStorage.setItem(Ag,JSON.stringify(re))}catch{}},[re]),(0,s.useEffect)(()=>{try{window.localStorage.setItem(Pg,JSON.stringify(se))}catch{}},[se]);let Er=(0,s.useRef)(null);(0,s.useEffect)(()=>{Mt&&window.electron.setTitle(n.title)},[n.title]),(0,s.useEffect)(()=>{if(!Mt)return;let a=ka(n);if(Er.current===null){Er.current=a;return}window.electron.markDirty(a!==Er.current)},[n]);let Il=(0,s.useCallback)(a=>{let c=Ge.current.map;if(!c||c.layout!=="mandala"||!c.nodes[a])return!0;let k=0;for(let N=a;N&&N!=="root";N=Ye(c.nodes,N))k++;return k>=2?(ye.current("マンダラは3段目のマスまでです (それより下は作れません)"),!1):(c.nodes[a].children||[]).length>=8?(ye.current("マンダラの各ブロックは8マスまでです"),!1):!0},[]),Qo=(0,s.useCallback)(a=>{if(!Il(a))return;let c=R(),M2=Ge.current.map,BR=M2&&["flowchart","swimlaneH","swimlaneV"].includes(M2.layout)&&__mmBr(M2,a);t({type:"ADD_CHILD",parentId:a,id:c,ui:!0}),i(c),u(c),f("新しいノード"),BR&&ye.current(`「${M2.nodes[a].text}」から分岐させました。合流先は品質チェックの「本線へ合流」で設定できます`)},[]),ix=(0,s.useCallback)(()=>{let a=R(),c=Rt();t({type:"ADD_CHILD",parentId:"root",id:a,text:`週次レビュー ${c}`}),[`完了: ${Oe.counts.done}件`,`期限切れ: ${Oe.counts.overdue}件`,`来週へ持ち越し: ${Oe.carry.length}件`,"学び: 何が効いたか","改善: 何を減らすか","来週の最重要3つ"].forEach(N=>{t({type:"ADD_CHILD",parentId:a,id:R(),text:N})}),i(a),Rn(!0),dn(!1),ye.current("週次レビューを追加しました")},[Oe]),lx=(0,s.useCallback)(()=>{let a=R(),c=Rt(),k=zn(c,7);t({type:"ADD_CHILD",parentId:"root",id:a,text:`改善アクション ${c}`});let N=(F,Q=[])=>{let ie=R();t({type:"ADD_CHILD",parentId:a,id:ie,text:F.text}),t({type:"UPDATE_NODE",id:ie,patch:{kind:F.kind,status:"active",dueDate:k,priority:F.priority},snapshot:!1}),Q.forEach(ge=>{let de=R();t({type:"ADD_CHILD",parentId:ie,id:de,text:ge})})},D=F=>F.slice(0,3).map(Q=>`${Q.text}${Q.assignee?` / ${Q.assignee}`:""}`);[{text:`期限切れを再計画: ${Oe.counts.overdue}件`,kind:"todo",priority:Oe.counts.overdue?"high":"medium",children:["期限を過ぎた理由を能力・時間・仕組みに分ける","今日やる処置と来週やる再発防止を分ける",...D(Oe.overdue).map(F=>`対象: ${F}`)]},{text:`期限未設定に期限を付ける: ${Oe.counts.noDue}件`,kind:"todo",priority:Oe.counts.noDue?"high":"medium",children:["期限なしで残すものと今週進めるものを分ける","今週中に終えるものは日付を決める",...D(Oe.noDue).map(F=>`対象: ${F}`)]},{text:`担当未設定をなくす: ${Oe.counts.noAssignee}件`,kind:"todo",priority:Oe.counts.noAssignee?"high":"medium",children:["仮担当を置き、確認相手を決める","担当が決められない理由をエスカレーションする",...D(Oe.noAssignee).map(F=>`対象: ${F}`)]},{text:"来週の最重要3つを決める",kind:"todo",priority:"high",children:[...D(Oe.high).map(F=>`候補: ${F}`),"成果に直結する順に3つだけ残す"]},{text:"完了タスクから再利用できる型を残す",kind:"memo",priority:"medium",children:Oe.doneRecent.length?D(Oe.doneRecent).map(F=>`完了例: ${F}`):["今週の完了から、次回使える手順・チェック項目を残す"]}].forEach(F=>{N(F,F.children)}),Oe.carry.slice(0,5).forEach(F=>{N({text:`持ち越し整理: ${F.text}`,kind:"todo",priority:F.priority||"medium"},["持ち越す理由を書く","次の一手を1つに絞る",`元期限: ${F.dueDate||"未設定"}`])}),Oe.noDue.slice(0,5).forEach(F=>{t({type:"UPDATE_NODE",id:F.id,patch:{dueDate:k,status:F.status==="none"?"active":F.status},snapshot:!1})}),i(a),Rn(!0),dn(!1),Ne("review"),ye.current("改善アクションを生成しました")},[Oe]),sx=(0,s.useCallback)(a=>{!a?.id||!n.nodes[a.id]||(t({type:"UPDATE_NODE",id:a.id,patch:{dueDate:zn(Rt(),7),status:a.status==="none"?"active":a.status},snapshot:!0}),xt("week"),i(a.id),ye.current("来週へ持ち越しました"))},[n.nodes]),Ol=(0,s.useCallback)((a,c,k=Ta)=>{!a||!c||a===c||((()=>{let M=Ge.current.map,mv=M&&__mmNodeOps.retargetsMerge(M,a,k);t({type:"ADD_FLOW_EDGE",id:R(),from:a,to:c,label:k}),ye.current(mv?`合流先を「${M.nodes[c]?.text||""}」に変更しました`:k?`「${k}」で接続しました`:"フロー接続を追加しました")})())},[Ta]),wf=(0,s.useCallback)((a=jn)=>{if(!Me||!a||!n.nodes[a.from]||!n.nodes[a.to])return;let c=R(),k="追加工程",N=$e[a.from]||Bn.current[a.from]||{x:0,y:0},D=$e[a.to]||Bn.current[a.to]||{x:0,y:0},z=D.y<N.y-8,F=D.x<N.x?-1:1,Q=z?F<0?Math.min(N.x,D.x)-170:Math.max(N.x,D.x)+170:a.tree?D.x:(N.x+D.x)/2,ie=(N.y+D.y)/2;t({type:"INSERT_FLOW_STEP_ON_EDGE",id:c,edgeId:a.tree?"":a.id,from:a.from,to:a.to,label:a.label||"",tree:!!a.tree,text:k,kind:"process",lane:n.nodes[a.from]?.lane||n.nodes[a.to]?.lane||0,x:Q,y:ie}),yr(""),i(c),u(c),f(k),ye.current("枝の途中に工程を挿入しました")},[$e,Me,n.nodes,jn]),yi=(0,s.useCallback)((a=o,c="次の工程",k="",N="process")=>{if(!a||!n.nodes[a])return;let D=R();let BR=["flowchart","swimlaneH","swimlaneV"].includes(n.layout)&&__mmBr(n,a);t({type:"ADD_FLOW_STEP",parentId:a,id:D,text:c,label:k,kind:N,lane:n.nodes[a].lane||0}),i(D),u(D),f(c),BR&&ye.current(`「${n.nodes[a].text}」から分岐させました。合流先は品質チェックの「本線へ合流」で設定できます`)},[n.nodes,o]),ko=(0,s.useCallback)((a,c,k="")=>{yi(o,c,k,a),ye.current(`「${c}」を追加しました`)},[yi,o]),no=(0,s.useCallback)((a=o,c=["はい","いいえ"])=>{if(!a||!n.nodes[a])return;let k=c.map(N=>({id:R(),label:N,text:N==="差戻し"?"差戻し対応":`${N}の場合`,kind:N==="差戻し"?"return":"process",lane:n.nodes[a].lane||0}));t({type:"ADD_FLOW_BRANCHES",parentId:a,branches:k}),i(k[0].id),ye.current(`${c.join(" / ")} 分岐を追加しました`)},[n.nodes,o]),Al=(0,s.useCallback)((a,c="NG",k="")=>{let N=Ge.current.map;if(!N||!Vo.includes(N.layout)||!N.nodes[a]||a==="root")return;let D=Sa(N),z=Na(N,D,a);if(!z.length){ye.current("戻り先にできる工程がありません (この工程より前に2つ以上の工程が必要です)");return}let F=z.find(kt=>kt.nextId===k)||z[z.length-1],[Q,ie,ge]=V0[c]||[`${c}の場合`,"",""],de=R(),Fe={...N.nodes,[de]:{...lt(de,Q),kind:"return"}},Ue=Rc(Fe,D,N.layout,de,a,F.containerId,F.nextId,1,{routes:qc(N.nodes,N.flowEdges)});Ue&&(t({type:"ADD_FLOW_RETURN_BRANCH",sourceId:a,id:de,text:Q,label:c,containerId:F.containerId,nextId:F.nextId,x:Ue.x,y:Ue.y,makeDecision:!qn(N.nodes[a]),forward:ie?{id:R(),text:ge,label:ie}:null}),i(de),ye.current(`「${Q}」から${F.label}へ戻る分岐を追加しました (戻り先は右パネルで変更できます)`))},[]),ax=(0,s.useCallback)((a,c="")=>{let k=Ge.current.map;if(!k||!k.nodes[a])return;let N=Ye(k.nodes,a);if(!N||!qn(k.nodes[N])){ye.current("判断ノードの分岐だけを戻りにできます");return}let D=Sa(k),z=Na(k,D,N);if(!z.length){ye.current("戻り先にできる工程がありません");return}let F=z.find(ie=>ie.nextId===c)||z[z.length-1],Q=Rc(k.nodes,D,k.layout,a,N,F.containerId,F.nextId,1,{routes:qc(k.nodes,k.flowEdges)});Q&&(t({type:"SNAPSHOT"}),t({type:"CONFIGURE_FLOW_RETURN_BRANCH",id:a,sourceId:N,containerId:F.containerId,beforeId:F.nextId,returnTargetId:F.containerId,nextId:F.nextId,edgeId:"",x:Q.x,y:Q.y}),ye.current(`「${k.nodes[a].text}」を${F.label}へ戻る分岐にしました`))},[]),Cr=(0,s.useCallback)((a=o,c=["はい","いいえ"])=>{if(!a||!n.nodes[a])return;let k=Go(n.nodes,n.flowEdges||[]).filter(D=>D.from===a).map(D=>D.label).filter(Boolean),N=c.filter(D=>!k.includes(D));if(!N.length){ye.current(`${c.join(" / ")} 分岐は揃っています`);return}no(a,N)},[no,n.nodes,n.flowEdges,o]),ux=(0,s.useCallback)(a=>{if(!a||!n.nodes[a.id])return;let c=n.nodes[a.id],k=(N,D,z="process")=>{let F=R();t({type:"ADD_FLOW_STEP",parentId:N,id:F,text:D,kind:z,lane:n.nodes[N]?.lane||0}),i(F),ye.current(`「${D}」を追加しました`)};if(a.type==="branch"){let N=c.text||"",D=c.kind==="approval"||/承認|決裁/.test(N)?["承認","差戻し"]:c.kind==="check"||/確認|チェック|判定/.test(N)?["OK","NG"]:["はい","いいえ"];Cr(a.id,D);return}if(__mmFixDeadEnd(a,{map:n,dispatch:t,select:i,toast:b=>ye.current(b),addStep:k,newId:R}))return;if(a.type==="deadEnd"||a.type==="isolated"){a.id==="root"&&/開始/.test(a.title)?k("root","開始","start"):a.id==="root"&&/終了/.test(a.title)?k("root","終了","end"):k(a.id,a.type==="isolated"?"次の接続先":"次の工程","process");return}if(a.type==="owner"){k(a.id,"担当・期限を決める","todo");return}a.type==="risk"&&k(a.id,"確認・エスカレーション","check")},[Cr,n.nodes]),dx=(0,s.useCallback)(a=>{if(!a||!n.nodes[a.id])return;let c={};a.type==="noAssignee"&&(c.assignee="担当未定"),a.type==="noDue"&&(c.dueDate=zn(Rt(),7)),a.type==="noStatus"&&(c.status="active"),a.type==="noReview"&&(c.reviewCycle="毎週"),a.type==="candidate"&&(c.kind="todo",c.status="active",c.dueDate=zn(Rt(),7)),Object.keys(c).length&&(t({type:"UPDATE_NODE",id:a.id,patch:c,snapshot:!0}),i(a.id),ye.current(`${a.title}を補完しました`))},[n.nodes]),oo=(0,s.useCallback)((a,c=o)=>{if(!c||!n.nodes[c])return;let k=n.nodes[c].lane||0,N={approval:()=>{let z=R(),F=R(),Q=R(),ie=R(),ge=R();return{focus:F,nodes:[{id:z,text:"承認依頼",kind:"document",lane:k,parentId:c},{id:F,text:"承認判断",kind:"approval",lane:k,parentId:z},{id:Q,text:"差戻し対応",kind:"return",lane:k,parentId:F},{id:ie,text:"承認後に実行",kind:"process",lane:k,parentId:F},{id:ge,text:"承認結果を記録",kind:"document",lane:k,parentId:ie}],edges:[{from:c,to:z},{from:z,to:F},{from:F,to:ie,label:"承認"},{from:F,to:Q,label:"差戻し"},{from:Q,to:z,label:"再申請"},{from:ie,to:ge}]}},check:()=>{let z=R(),F=R(),Q=R(),ie=R(),ge=R();return{focus:F,nodes:[{id:z,text:"チェック基準を確認",kind:"document",lane:k,parentId:c},{id:F,text:"チェック実施",kind:"check",lane:k,parentId:z},{id:Q,text:"不備対応",kind:"return",lane:k,parentId:F},{id:ie,text:"次工程へ進む",kind:"process",lane:k,parentId:F},{id:ge,text:"チェック結果を記録",kind:"document",lane:k,parentId:ie}],edges:[{from:c,to:z},{from:z,to:F},{from:F,to:ie,label:"OK"},{from:F,to:Q,label:"NG"},{from:Q,to:F,label:"再チェック"},{from:ie,to:ge}]}},report:()=>{let z=R(),F=R(),Q=R(),ie=R();return{focus:F,nodes:[{id:z,text:"結果を記録",kind:"document",lane:k,parentId:c},{id:F,text:"関係者へ報告",kind:"deliverable",lane:k,parentId:z},{id:Q,text:"次アクション確認",kind:"check",lane:k,parentId:F},{id:ie,text:"必要対応を実行",kind:"process",lane:k,parentId:Q}],edges:[{from:c,to:z},{from:z,to:F},{from:F,to:Q},{from:Q,to:ie,label:"必要"}]}},incident:()=>{let z=R(),F=R(),Q=R(),ie=R(),ge=R(),de=R();return{focus:F,nodes:[{id:z,text:"影響範囲を確認",kind:"risk",lane:k,priority:"high",parentId:c},{id:F,text:"緊急対応が必要か",kind:"decision",lane:k,parentId:z},{id:Q,text:"暫定対応",kind:"process",lane:k,parentId:F},{id:ie,text:"通常対応へ切替",kind:"process",lane:k,parentId:F},{id:ge,text:"原因分析",kind:"cause",lane:k,parentId:z},{id:de,text:"再発防止策",kind:"action",lane:k,parentId:ge}],edges:[{from:F,to:Q,label:"緊急"},{from:F,to:ie,label:"通常"}]}},parallel:()=>{let z=R(),F=R(),Q=R(),ie=R(),ge=R(),de=n.nodes[c],Fe=de?.kind==="decision"||/[?？]$|か$|判定|判断/.test(de?.text||""),Ue=Fe?R():c;return{focus:z,nodes:[...Fe?[{id:Ue,text:"並列処理",kind:"process",lane:k,parentId:c}]:[],{id:z,text:"並列開始",kind:"decision",lane:k,parentId:Ue},{id:F,text:"並列作業A",kind:"process",lane:k,parentId:z},{id:Q,text:"並列作業B",kind:"process",lane:k,parentId:z},{id:ie,text:"合流確認",kind:"check",lane:k,parentId:Ue},{id:ge,text:"合流後の次工程",kind:"process",lane:k,parentId:ie}],edges:[{from:z,to:F,label:"A"},{from:z,to:Q,label:"B"}]}},merge:()=>{let z=R(),F=R(),Q=R();return{focus:F,nodes:[{id:z,text:"前工程の完了待ち",kind:"wait",lane:k,parentId:c},{id:F,text:"合流・整合確認",kind:"check",lane:k,parentId:z},{id:Q,text:"次工程へ進む",kind:"process",lane:k,parentId:F}],edges:[{from:c,to:z},{from:z,to:F},{from:F,to:Q,label:"OK"}]}}},D=(N[a]||N.check)();t({type:"ADD_FLOW_GRAPH",parentId:c,nodes:D.nodes,edges:D.edges}),D.focus&&i(D.focus),ye.current("部分フローを挿入しました")},[n.nodes,o]),ro=(0,s.useCallback)(a=>{Ml({title:{manual:"手順書",checklist:"チェックリスト",todo:"TODO一覧",risk:"リスク一覧",assignee:"担当者別タスク",improvement:"改善ポイント"}[a]||"出力",text:n1(n,a)})},[n]),Pa=(0,s.useCallback)(a=>{if(!a||a==="root")return;let c=Ye(Ge.current.map.nodes,a);if(c&&!Il(c))return;let k=R();t({type:"ADD_SIBLING",afterId:a,id:k}),i(k),u(k),f("新しいノード")},[]),vi=(0,s.useCallback)(a=>{if(a==="root")return;let c=Ge.current.map,k=Ye(c.nodes,a);t({type:"DELETE_NODE",id:a}),i(k||"root"),u(null)},[]),Pl=(0,s.useCallback)(a=>{if(!a||a==="root")return;let c=Ge.current.map;if(!c.nodes[a])return;let k=ya(c.nodes,a);k>0&&!window.confirm(`「${c.nodes[a].text}」と子孫 ${k} 個のノードを削除します。よろしいですか?`)||(vi(a),ye.current("削除しました (元に戻す: Ctrl+Z / ↩ボタン)"))},[vi]),ki=(0,s.useCallback)(a=>{let c=Ge.current.map;c.nodes[a]&&(u(a),f(c.nodes[a].text))},[]),bf=(0,s.useRef)("");bf.current=d;let Ef=(0,s.useCallback)(()=>{let a=Ge.current.editing;a&&(u(null),t({type:"UPDATE_NODE",id:a,patch:{text:bf.current||"無題"},snapshot:!0}))},[]),wi=(0,s.useCallback)(a=>{let c=Ge.current.map;c.nodes[a]&&(Nl.current=va(c.nodes,a),ye.current("サブツリーをコピーしました"))},[]),bi=(0,s.useCallback)(a=>{Nl.current&&Il(a)&&(t({type:"PASTE",parentId:a,sub:Nl.current}),ye.current("貼り付けました"))},[]),za=(0,s.useCallback)(a=>{t({type:"TOGGLE_COLLAPSE",id:a})},[]),st=(0,s.useCallback)(a=>{t({type:"EXPAND_TO",id:a}),i(a),setTimeout(()=>vf(a),60),window.matchMedia&&window.matchMedia("(max-width: 768px)").matches&&fi(!1)},[vf]),Jo=(0,s.useCallback)(async(a=!1)=>{let c=Ge.current.map,k=ka(c);Mt?(a?await window.electron.saveFileAs(k):await window.electron.saveFile(k))&&(Er.current=k,window.electron.markDirty(!1),ye.current("保存しました")):(wn(new Blob([k],{type:"application/json"}),`${c.title||"マインドマップ"}.mindmap`),ye.current("ダウンロードしました (.mindmap)"))},[]),Fa=(0,s.useCallback)(a=>{try{if(__mmImportFullBackup(a,{dispatch:t,toast:b=>ye.current(b),onDone:()=>{Er.current=null}}))return}catch{}try{let c=Cg(a);t({type:"REPLACE_CURRENT",title:c.title,layout:c.layout,lineStyle:c.lineStyle,nodes:c.nodes}),Er.current=null,ye.current(`開きました: ${c.title}`)}catch(c){ye.current(`エラー: ${c.message}`)}},[]),cx=(0,s.useCallback)(a=>{if(a?.data&&window.confirm(`バックアップ「${a.title}」を復元します。現在の状態は自動バックアップに残ります。よろしいですか?`))try{let c=JSON.parse(a.data);t({type:"RESTORE_STATE",maps:c.maps,order:c.order,current:c.current}),Cl(!1),Er.current=null,ye.current("バックアップから復元しました")}catch(c){ye.current(`復元失敗: ${c.message}`)}},[]),fx=(0,s.useCallback)(()=>{let a=JSON.stringify({exportedAt:new Date().toISOString(),backups:gr},null,2);wn(new Blob([a],{type:"application/json"}),"mindmap-backups.json"),ye.current("バックアップ履歴を書き出しました")},[gr]),Ba=(0,s.useCallback)(async a=>{let c=Ge.current.map,k=Sa(c),N=vl(c.nodes),D=c.title||"マインドマップ";try{if(a==="json"){let z=ka(c);Mt?await window.electron.exportNative("json",z,`${D}.json`):wn(new Blob([z],{type:"application/json"}),`${D}.json`)}else if(a==="text"||a==="textBullet"||a==="textMd"){let z=a==="textMd"?wg(__mmEpiNodes(c.nodes)):a==="textBullet"?Lc(__mmEpiNodes(c.nodes)):Tc(__mmEpiNodes(c.nodes)),F=a==="textMd";Mt?await window.electron.exportNative(F?"md":"text",z,`${D}.${F?"md":"txt"}`):wn(new Blob([z],{type:F?"text/markdown":"text/plain"}),`${D}.${F?"md":"txt"}`)}else if(a==="actionsCsv"){let z="\uFEFF"+Z0(di(c.nodes));Mt?await window.electron.exportNative("csv",z,`${D}-actions.csv`):wn(new Blob([z],{type:"text/csv;charset=utf-8"}),`${D}-actions.csv`)}else if(a==="actionsMd"){let z=q0(di(c.nodes),`${D} 実行リスト`);Mt?await window.electron.exportNative("md",z,`${D}-actions.md`):wn(new Blob([z],{type:"text/markdown;charset=utf-8"}),`${D}-actions.md`)}else if(a==="weeklyMd"){let z=R0(Fg(di(c.nodes)),`${D} 週次レビュー`);Mt?await window.electron.exportNative("md",z,`${D}-weekly-review.md`):wn(new Blob([z],{type:"text/markdown;charset=utf-8"}),`${D}-weekly-review.md`)}else if(a==="checklistMd"){let z=e1(Ug(c.nodes),`${D} チェックリスト`);Mt?await window.electron.exportNative("md",z,`${D}-checklist.md`):wn(new Blob([z],{type:"text/markdown;charset=utf-8"}),`${D}-checklist.md`)}else if(a==="checklistCsv"){let z="\uFEFF"+t1(Ug(c.nodes));Mt?await window.electron.exportNative("csv",z,`${D}-checklist.csv`):wn(new Blob([z],{type:"text/csv;charset=utf-8"}),`${D}-checklist.csv`)}else if(a==="svg"){let z=Gc(c,k,N);Mt?await window.electron.exportNative("svg",z,`${D}.svg`):wn(new Blob([z],{type:"image/svg+xml"}),`${D}.svg`)}else if(a==="png"){let z=Gc(c,k,N),F=await I0(z,2);if(Mt){let Q=await O0(F);await window.electron.exportNative("png",Q,`${D}.png`)}else wn(F,`${D}.png`)}ye.current("エクスポートしました")}catch(z){ye.current(`エクスポート失敗: ${z.message}`)}},[]);(0,s.useEffect)(()=>{if(!Mt)return;let a=[window.electron.on("menu:new",()=>t({type:"NEW_MAP",title:"新しいマップ"})),window.electron.on("menu:save",()=>Jo(!1)),window.electron.on("menu:saveAs",()=>Jo(!0)),window.electron.on("menu:export",c=>Ba(c)),window.electron.on("menu:undo",()=>t({type:"UNDO"})),window.electron.on("menu:redo",()=>t({type:"REDO"})),window.electron.on("menu:copy",()=>wi(Ge.current.sel)),window.electron.on("menu:paste",()=>bi(Ge.current.sel)),window.electron.on("menu:search",()=>g(!0)),window.electron.on("menu:zoomIn",()=>xi(1.2)),window.electron.on("menu:zoomOut",()=>xi(1/1.2)),window.electron.on("menu:fit",()=>ot()),window.electron.on("menu:layout",c=>Aa.current(c)),window.electron.on("menu:outline",()=>fi(c=>!c)),window.electron.on("menu:dark",()=>rf(c=>!c)),window.electron.on("file:opened",({content:c})=>Fa(c))];return()=>a.forEach(c=>c&&c())},[Jo,Ba,wi,bi,xi,ot,Fa]),(0,s.useEffect)(()=>{function a(c){if(c.isComposing||c.keyCode===229)return;let k=(c.target.tagName||"").toLowerCase(),N=k==="input"||k==="textarea"||k==="select",{sel:D,editing:z}=Ge.current,F=c.ctrlKey||c.metaKey;if(c.key==="Escape"){B(null),g(!1),H(!1),V(!1),z&&u(null);return}if(!N){if(F&&!Mt){let Q=c.key.toLowerCase();if(Q==="s"){c.preventDefault(),Jo(c.shiftKey);return}if(Q==="f"){c.preventDefault(),g(ge=>!ge);return}if(c.key==="0"){c.preventDefault(),ot();return}let ie=["1","2","3","4","5","6","7","8"].indexOf(c.key);if(ie>=0){c.preventDefault(),Aa.current(Ec[ie]);return}}if(F){let Q=c.key.toLowerCase();if(Q==="z"&&!c.shiftKey){c.preventDefault(),t({type:"UNDO"});return}if(Q==="y"||Q==="z"&&c.shiftKey){c.preventDefault(),t({type:"REDO"});return}if(Q==="c"){c.preventDefault(),wi(D);return}if(Q==="v"){c.preventDefault(),bi(D);return}return}if(c.key==="Tab"){c.preventDefault(),D&&Qo(D);return}if(c.key==="Enter"&&c.shiftKey){c.preventDefault(),Pa(D);return}if((c.key==="Delete"||c.key==="Backspace")&&D){c.preventDefault(),vi(D);return}if((c.key==="F2"||c.key==="Enter")&&D){c.preventDefault(),ki(D);return}if(c.key.startsWith("Arrow")&&D){c.preventDefault();let Q=Ge.current.map;if(c.key==="ArrowLeft"){let ie=Ye(Q.nodes,D);ie&&i(ie)}else if(c.key==="ArrowRight"){let ie=ke(Q.nodes,D);ie.length?i(ie[0]):Q.nodes[D].collapsed&&t({type:"TOGGLE_COLLAPSE",id:D})}else{let ie=Cf.current,ge=ie.indexOf(D);if(ge>=0){let de=c.key==="ArrowUp"?ge-1:ge+1;de>=0&&de<ie.length&&i(ie[de])}}return}}}return window.addEventListener("keydown",a),()=>window.removeEventListener("keydown",a)},[Qo,Pa,vi,ki,Jo,ot,wi,bi]);let Cf=(0,s.useRef)(Ll);Cf.current=Ll,(0,s.useEffect)(()=>{let a=Yt.current;if(!a)return;function c(k){k.preventDefault();let N=a.getBoundingClientRect(),D=k.clientX-N.left,z=k.clientY-N.top;y(F=>{let Q=Math.min(3,Math.max(.15,F.k*Math.exp(-k.deltaY*.0015)));return{k:Q,x:D-(D-F.x)*Q/F.k,y:z-(z-F.y)*Q/F.k}})}return a.addEventListener("wheel",c,{passive:!1}),()=>a.removeEventListener("wheel",c)},[]);let Ei=(0,s.useCallback)((a,c)=>{let k=Yt.current.getBoundingClientRect(),N=Ge.current.view;return{x:(a-k.left-N.x)/N.k,y:(c-k.top-N.y)/N.k}},[]),Un=(0,s.useRef)(new Map),ja=(0,s.useRef)(null),Zo=(0,s.useRef)(null),Mf=()=>{clearTimeout(Zo.current);let a=[...Un.current.values()];if(a.length<2||!Yt.current)return;let c=Yt.current.getBoundingClientRect();Pt.current={mode:"pinch",d0:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,mid0:{x:(a[0].x+a[1].x)/2-c.left,y:(a[0].y+a[1].y)/2-c.top},v0:Ge.current.view}},px=a=>{if(!(a.pointerType==="mouse"&&a.button!==0)){if(B(null),Un.current.set(a.pointerId,{x:a.clientX,y:a.clientY}),a.currentTarget.setPointerCapture(a.pointerId),Un.current.size>=2){Mf();return}Pt.current={mode:"pan",sx:a.clientX,sy:a.clientY,vx:p.x,vy:p.y}}},hx=(a,c)=>{if(a.pointerType==="mouse"&&a.button!==0)return;if(a.stopPropagation(),B(null),i(c),Me&&eo&&eo!==c){Ol(eo,c),to(null),clearTimeout(Zo.current);return}if(Un.current.set(a.pointerId,{x:a.clientX,y:a.clientY}),_a.current.setPointerCapture(a.pointerId),Un.current.size>=2){Mf();return}if(a.pointerType==="touch"){let N=ja.current;if(N&&N.id===c&&Date.now()-N.t<350){ja.current=null,Pt.current=null,ki(c);return}ja.current={id:c,t:Date.now()};let D=a.clientX,z=a.clientY;clearTimeout(Zo.current),Zo.current=setTimeout(()=>{let F=Pt.current;if(F&&F.mode==="node"&&F.id===c&&!F.moved&&Yt.current){Pt.current=null;let Q=Yt.current.getBoundingClientRect();B({x:D-Q.left,y:z-Q.top,nodeId:c})}},550)}let k=ft[c];Pt.current={mode:"node",id:c,sx:a.clientX,sy:a.clientY,nx:k.x,ny:k.y,moved:!1}},mx=(0,s.useCallback)((a,c)=>{if(!Me||!n.nodes[c]||a.pointerType==="mouse"&&a.button!==0)return;a.stopPropagation(),clearTimeout(Zo.current);let k=Bn.current[c],N=Ei(a.clientX,a.clientY);Pt.current={mode:"flowConnect",from:c,pointerId:a.pointerId},i(c),to(c),La({from:c,x1:k.x,y1:k.y,x2:N.x,y2:N.y,target:null}),_a.current?.setPointerCapture(a.pointerId)},[Me,n.nodes,Ei]),Ha=(0,s.useCallback)((a,c,k,N={})=>{let D=Ge.current.map,z=Bn.current;for(let F in z){if(F===k||!D.nodes[F]||N.blockDescendants!==!1&&kl(D.nodes,k,F))continue;let{w:Q,h:ie}=Je(D.layout,D.nodes[F],F==="root");if(Math.abs(a-z[F].x)<=Q/2+6&&Math.abs(c-z[F].y)<=ie/2+6)return F}return null},[]),gx=(0,s.useCallback)((a,c,k)=>{let N=Ge.current.map;if(!N||!Vo.includes(N.layout)||a==="root"||!N.nodes?.[a])return!1;let D={...N.nodes,[a]:{...N.nodes[a],mx:c,my:k}},z={...N,nodes:D},F=Ea(D,N.layout,{flowEdges:N.flowEdges}),Q=(N.flowEdges||[]).find(Fe=>Fe.returnToTrunk&&!Fe.returnLoop&&Fe.from===a),ie=Q?Ye(N.nodes,a):null;if(Q&&ie&&F[ie]){let Fe=N.layout==="swimlaneH",Ue=Fe?c:k,kt=Fe?F[ie].x:F[ie].y;if(Ue>=kt-72)return t({type:"REMOVE_FLOW_RETURN_BRANCH",edgeId:Q.id}),!1}let ge=Hg(z,F,{reselect:!0});if(!ge||ge.id!==a)return!1;let de=[Ge.current.state?.current,"manual-return-up",ge.id,ge.returnTargetId,ge.nextId,Math.round(ge.x),Math.round(ge.y)].join(":");return kr.current=de,t({type:"CONFIGURE_FLOW_RETURN_BRANCH",...ge}),!0},[]),xx=a=>{Un.current.has(a.pointerId)&&Un.current.set(a.pointerId,{x:a.clientX,y:a.clientY});let c=Pt.current;if(c){if(c.mode==="pinch"){let k=[...Un.current.values()];if(k.length<2||!Yt.current)return;let N=Yt.current.getBoundingClientRect(),D=Math.hypot(k[0].x-k[1].x,k[0].y-k[1].y)||1,z={x:(k[0].x+k[1].x)/2-N.left,y:(k[0].y+k[1].y)/2-N.top},F=Math.min(3,Math.max(.15,c.v0.k*(D/c.d0)));y({k:F,x:z.x-(c.mid0.x-c.v0.x)*F/c.v0.k,y:z.y-(c.mid0.y-c.v0.y)*F/c.v0.k});return}if(c.mode==="pan")y(k=>({...k,x:c.vx+(a.clientX-c.sx),y:c.vy+(a.clientY-c.sy)}));else if(c.mode==="flowConnect"){let k=Ei(a.clientX,a.clientY),N=Ha(k.x,k.y,c.from,{blockDescendants:!1}),D=Bn.current[c.from]||k;pi(N),La({from:c.from,x1:D.x,y1:D.y,x2:k.x,y2:k.y,target:N})}else if(c.mode==="node"){let k=(a.clientX-c.sx)/p.k,N=(a.clientY-c.sy)/p.k;if(!c.moved&&Math.hypot(k,N)>3&&(c.moved=!0,clearTimeout(Zo.current),Me&&t({type:"SNAPSHOT"})),c.moved&&(Me?t({type:"MOVE_NODE",id:c.id,x:c.nx+k,y:c.ny+N}):mi(D=>({...D,[c.id]:{x:c.nx+k,y:c.ny+N}})),c.id!=="root")){let D=Ei(a.clientX,a.clientY);pi(Ha(D.x,D.y,c.id))}}}},Nf=a=>{a&&Un.current.delete(a.pointerId),clearTimeout(Zo.current);let c=Pt.current;if(c&&c.mode==="pinch"){Un.current.size<2&&(Pt.current=null);return}if(c&&c.mode==="flowConnect"){let k=Ei(a.clientX,a.clientY),N=Ha(k.x,k.y,c.from,{blockDescendants:!1});N?Ol(c.from,N):ye.current("接続先ノードの上で離してください"),La(null),to(null),pi(null),Pt.current=null;return}if(c&&c.mode==="node"&&c.moved){let k=a?(a.clientX-c.sx)/p.k:0,N=a?(a.clientY-c.sy)/p.k:0,D={x:c.nx+k,y:c.ny+N},z=Pe?{x:Math.round(D.x/20)*20,y:Math.round(D.y/20)*20}:D;if(!Me){if(xr&&c.id!=="root")Il(xr)&&(t({type:"REPARENT",id:c.id,parentId:xr}),ye.current("ノードを移動しました"));else if(c.id!=="root"){let Q=yx(c.id,D);Q&&t({type:"REORDER_CHILD",id:c.id,...Q})}mi(Bn.current),pi(null),Pt.current=null;return}let F=gx(c.id,z.x,z.y);!F&&xr&&c.id!=="root"?(t({type:"REPARENT",id:c.id,parentId:xr}),ye.current("ノードを移動しました")):F||t({type:"MOVE_NODE",id:c.id,x:z.x,y:z.y})}pi(null),Pt.current=null},yx=(a,c)=>{let k=n.nodes,N=Ye(k,a);if(!N)return null;let D=Bn.current,z=zt[a]?.depth||1,F=D.root||{x:0,y:0},Q=ke(k,N),ie=Q.filter(de=>de!==a&&D[de]),ge=de=>ie.filter(Fe=>de(D[Fe])<de(c)).length;switch(n.layout){case"fishbone":return{index:ge(de=>z===1||z%2===1?de.x:-Math.abs(de.y-F.y))};case"org":return{index:ge(de=>de.x)};case"radial":return{index:ge(Fe=>((Math.atan2((Fe.y-F.y)/.72,Fe.x-F.x)+Math.PI/2)%(Math.PI*2)+Math.PI*2)%(Math.PI*2))};case"bidir":{if(N!=="root")return{index:ge(wt=>wt.y)};let de=Q.indexOf(a)%2,Fe=Q.filter((wt,Ft)=>Ft%2===de&&wt!==a&&D[wt]),Ue=Fe.filter(wt=>D[wt].y<c.y).length;Fe.splice(Ue,0,a);let kt=Q.filter((wt,Ft)=>Ft%2!==de),Sn=[];for(let wt=0,Ft=0,Vt=0;wt<Q.length;wt++)Sn.push(wt%2===de?Fe[Ft++]:kt[Vt++]);return Sn.every(Boolean)?{order:Sn}:null}case"mandala":{let de=N==="root"?F:D[N];if(!de)return null;let Fe={x:(c.x-de.x)/Ve.CW,y:(c.y-de.y)/Ve.CH},Ue=0,kt=1/0;return ai.forEach(([Sn,wt],Ft)=>{let Vt=Math.hypot(Fe.x/(N==="root"?3:1)-Sn,Fe.y/(N==="root"?3:1)-wt);Vt<kt&&(kt=Vt,Ue=Ft)}),{index:Math.min(Ue,ie.length)}}default:return{index:ge(de=>de.y)}}},vx=(a,c)=>{a.preventDefault(),a.stopPropagation(),i(c);let k=Yt.current.getBoundingClientRect();B({x:a.clientX-k.left,y:a.clientY-k.top,nodeId:c})},Sf=(0,s.useCallback)(a=>{let c=ui(a),k=Ma(a),N=z0(a),D=Zc(a);t({type:"REPLACE_CURRENT",title:a.name,layout:a.layout||"radial",flowEdges:a.flowEdges?ut(a.flowEdges):[],flowLanes:a.flowLanes?ut(a.flowLanes):void 0,nodes:a.nodes?ut(a.nodes):$c(a.def)}),i("root"),to(null),V(!1),ve(z=>[c,...z.filter(F=>F!==c)].slice(0,12)),X({name:a.name,layout:a.layout||"radial",use:k.use,next:k.next,nodeCount:D.nodeCount,steps:P0(a),pitfalls:N.pitfalls,done:N.done}),setTimeout(ot,80),Rn(!0),dn(!1),Ne("check"),ye.current(`テンプレート「${a.name}」から作成しました`)},[]),kx=(0,s.useCallback)(()=>{let a=Ge.current.map;K(c=>[...c,{id:R(),name:a.title||"無題テンプレート",layout:a.layout,flowEdges:ut(a.flowEdges||[]),flowLanes:ut(a.flowLanes||["担当A","担当B","担当C"]),nodes:ut(a.nodes),cat:"マイテンプレート",tags:[],desc:`ノード ${Object.keys(a.nodes).length} 個`}]),ye.current("マイテンプレートに保存しました")},[]),wx=(0,s.useCallback)(a=>{if(!a?.id)return;let c=(a.name||"").trim()||"無題テンプレート",k=(a.desc||"").trim()||"マイテンプレート";K(N=>N.map(D=>D.id===a.id?{...D,name:c,desc:k,cat:a.cat||"マイテンプレート",tags:a.tags||[]}:D)),le(null),ye.current("マイテンプレートを更新しました")},[]),$f=(0,s.useCallback)((a,c)=>{K(k=>{let N=k.findIndex(F=>F.id===a),D=N+c;if(N<0||D<0||D>=k.length)return k;let z=[...k];return[z[N],z[D]]=[z[D],z[N]],z})},[]),bx=(0,s.useCallback)(a=>{a?.id&&window.confirm(`マイテンプレート「${a.name}」を削除します。よろしいですか?`)&&(K(c=>c.filter(k=>k.id!==a.id)),ye.current("マイテンプレートを削除しました"))},[]),Ie=n.nodes[o],Ci=(0,s.useMemo)(()=>Me&&o&&o!=="root"?Na(n,ft,o):[],[Me,n,ft,o]),Ex=(0,s.useMemo)(()=>{if(!Me||!o||!n.nodes[o])return[];let a=new Set(Le(n.nodes,o));return(n.flowEdges||[]).filter(c=>c.returnToTrunk&&(c.from===o||a.has(c.from))).map(c=>{let k=c.from===o?Ye(n.nodes,o):o;return{edge:c,options:k?Na(n,ft,k):[]}})},[Me,n,ft,o]),Tf=(0,s.useMemo)(()=>{if(!Me||!o||!n.nodes[o]||!qn(n.nodes[o]))return[];let a=Le(n.nodes,o);if(a.length<2)return[];let c=new Set((n.flowEdges||[]).filter(k=>k.returnToTrunk).map(k=>k.from));return a.filter(k=>!c.has(k)&&!Le(n.nodes,k).length)},[Me,n,o]),fn=(0,s.useMemo)(()=>{if(!bn)return null;let a=ca(n.layout,bn,dt),c=[],k="";if(a.level===Wt.STRUCTURE||a.level===Wt.DRAFT){let N=Dc(n.nodes,bn);c=N.notes.slice(),["swimlaneH","swimlaneV"].includes(bn)&&c.push(...Oc(N.nodes,n.flowLanes).notes)}else if(a.level===Wt.LINK){let N=Ac(n,n.nodes[o]?o:"root",bn);c=N.notes.slice(),k=N.map.title,c.push(`新しいマップ「${k}」を作成し、元のノードにはリンクを残します`),c.push(`元の${dt[n.layout]}はそのまま残ります`)}return{act:a,notes:c,title:k}},[bn,n,o]),Ua=n.layout==="mandala",Wa=n.layout==="fishbone",Mi=(0,s.useMemo)(()=>{if(!Ua)return[];let a=Le(n.nodes,"root").slice(0,8).map(c=>({id:c,node:n.nodes[c],cells:Le(n.nodes,c).slice(0,8).map(k=>({id:k,node:n.nodes[k]}))}));for(;a.length<8;)a.push({id:"",node:null,cells:[]});return a.map(c=>{let k=[...c.cells];for(;k.length<8;)k.push({id:"",node:null});return{...c,cells:k}})},[Ua,n.nodes]),Cx=(0,s.useCallback)(()=>{let a=Le(n.nodes,"root").slice(0,8);for(let c=a.length;c<8;c++)t({type:"ADD_CHILD",parentId:"root",id:R(),text:`項目${c+1}`});ye.current("マンダラの8項目を補完しました")},[n.nodes]),Mx=(0,s.useCallback)((a,c)=>{let k=c.trim(),N=Mi[a];if(N?.id)return k&&k!==N.node.text&&t({type:"UPDATE_NODE",id:N.id,patch:{text:k},snapshot:!0}),N.id;if(!k)return"";let D=R();return t({type:"ADD_CHILD",parentId:"root",id:D,text:k}),D},[Mi]),Nx=(0,s.useCallback)((a,c,k)=>{let N=k.trim();if(!N)return;let D=Mi[a],z=D?.id||"";z||(z=R(),t({type:"ADD_CHILD",parentId:"root",id:z,text:`項目${a+1}`}));let F=D?.cells?.[c];if(F?.id){N!==F.node.text&&t({type:"UPDATE_NODE",id:F.id,patch:{text:N},snapshot:!0});return}t({type:"ADD_CHILD",parentId:z,id:R(),text:N})},[Mi]),zl=(0,s.useMemo)(()=>Wa?Le(n.nodes,"root").map(a=>({id:a,node:n.nodes[a],causes:Le(n.nodes,a).map(c=>({id:c,node:n.nodes[c],details:Le(n.nodes,c).map(k=>({id:k,node:n.nodes[k]}))}))})):[],[Wa,n.nodes]),Sx=(0,s.useCallback)(()=>{let a=R();t({type:"ADD_CHILD",parentId:"root",id:a,text:`カテゴリ${zl.length+1}`}),i(a),ye.current("カテゴリを追加しました")},[zl.length]),$x=(0,s.useCallback)((a,c="原因を入力")=>{if(!a)return;let k=R();t({type:"ADD_CHILD",parentId:a,id:k,text:c}),t({type:"UPDATE_NODE",id:k,patch:{kind:"cause"},snapshot:!1}),i(k),ye.current("原因を追加しました")},[]),Tx=(0,s.useCallback)((a,c)=>{if(!a)return;let k=R();t({type:"ADD_CHILD",parentId:a,id:k,text:c}),i(k)},[]),Lx=(0,s.useCallback)(a=>{a&&(["真因候補: ","対策: ","検証: "].forEach(c=>{t({type:"ADD_CHILD",parentId:a,id:R(),text:c})}),ye.current("真因・対策・検証を追加しました"))},[]),_x=xg.includes(n.layout),Ka=(0,s.useMemo)(()=>w&&(x.trim()||br)?[..._l].slice(0,50):[],[_l,w,x,br]),Mr=(0,s.useMemo)(()=>{let a=_e.trim().toLowerCase(),c=[...Yo,...j],k=z=>{if(!a)return!0;let F=Ma(z);return[z.name,z.desc,z.cat,dt[z.layout],z.layout,F.use,F.next,...z.tags||[]].filter(Boolean).join(" ").toLowerCase().includes(a)},N=z=>!ee.length||ee.includes(z.layout||"radial"),D=z=>N(z)&&k(z);if(pe==="mine")return j.filter(D);if(pe==="favorites"){let z=new Set(re);return c.filter(F=>z.has(ui(F))).filter(D)}if(pe==="recent"){let z=new Map(c.map(F=>[ui(F),F]));return se.map(F=>z.get(F)).filter(Boolean).filter(D)}return Yo.filter(z=>(pe==="all"||z.cat===pe)&&(ae==="all"||(z.tags||[]).includes(ae))&&D(z))},[pe,ae,_e,ee,j,re,se]),tn=(0,s.useMemo)(()=>Mr.length?Mr.find(a=>ui(a)===G)||Mr[0]:null,[Mr,G]),Ya=tn?Ma(tn):null,Wn=tn?Zc(tn):null,Dx=1+(A?1:0)+Mn.total+(en?.total||0),Ix=Oe.counts.overdue+Oe.counts.noDue+Oe.carry.length+__mmDue(n).length,Va=!!(me||A||Mn.total>0||Me&&en||Ie&&nf)&&!Gg,Fl=(0,s.useCallback)(()=>{dn(!0),ue(!1),Rn(!1)},[]),Ox=of.trim().toLowerCase();return s.default.createElement("div",{className:`app ${bl?"dark":""}`,"data-epi-filter":mmEF||void 0,"data-focus":mmFo&&n.nodes[mmFo]?"1":void 0},s.default.createElement("style",null,i1),s.default.createElement("div",{className:"toolbar"},s.default.createElement("button",{className:"tb-pri",onClick:()=>fi(a=>!a),title:"アウトラインの表示切替"},"☰"),s.default.createElement(__mmMoreButton),s.default.createElement("select",{className:"map-select tb-pri",value:e.current,onChange:a=>t({type:"SWITCH_MAP",id:a.target.value}),title:"マップを切り替え"},e.order.map(a=>s.default.createElement("option",{key:a,value:a},e.maps[a].title))),s.default.createElement("input",{className:"title-input",value:n.title,onChange:a=>t({type:"SET_TITLE",title:a.target.value}),title:"マップ名"}),s.default.createElement("button",{onClick:()=>t({type:"NEW_MAP"}),title:"新規マップ"},"＋"),s.default.createElement("button",{onClick:()=>El({message:`マップ「${n.title}」を削除しますか?`,onOk:()=>t({type:"DELETE_MAP",id:e.current})}),disabled:e.order.length<=1,title:"このマップを削除"},"🗑"),s.default.createElement("span",{className:"sep"}),s.default.createElement("button",{onClick:()=>Qo(o||"root"),title:"子ノードを追加 (Tab)"},"＋ノード"),s.default.createElement("button",{onClick:()=>Pl(o),disabled:!o||o==="root",title:"ノードを削除 (Delete)"},"−ノード"),s.default.createElement("button",{className:"tb-pri",onClick:()=>t({type:"UNDO"}),disabled:!yf.past.length,title:"元に戻す (Ctrl+Z)"},"↩"),s.default.createElement("button",{onClick:()=>t({type:"REDO"}),disabled:!yf.future.length,title:"やり直す (Ctrl+Y)"},"↪"),s.default.createElement("span",{className:"sep"}),s.default.createElement("select",{value:n.layout,onChange:a=>kf(a.target.value),title:`レイアウト・表示形式 (現在: ${yl[$l]})`},[Ct,qt].map(a=>s.default.createElement("optgroup",{key:a,label:yl[a]},yc(a).map(c=>{let k=kc(n.layout,c);return s.default.createElement("option",{key:c,value:c},c===n.layout||k===Wt.VIEW?"":vc[k]+" ",dt[c])})))),s.default.createElement("button",{onClick:()=>Fn(""),title:"他の図に再構成する / 送る (図の意味に応じて扱いを変えます)"},"🔀 変換・連携"),_x&&s.default.createElement("span",{className:"linestyle"},s.default.createElement("button",{className:n.lineStyle!=="straight"?"active":"",onClick:()=>t({type:"SET_LINESTYLE",lineStyle:"curve"}),title:Me?"接続線: 自動":"接続線: 曲線"},Me?"自動":"曲線"),s.default.createElement("button",{className:n.lineStyle==="straight"?"active":"",onClick:()=>t({type:"SET_LINESTYLE",lineStyle:"straight"}),title:"接続線: 直線"},"直線")),s.default.createElement("button",{onClick:()=>V(!0),title:`テンプレートから作成 (${Yo.length}種+マイテンプレート)`},"📚 テンプレート"),s.default.createElement("button",{onClick:()=>H(!0),title:"テキストから生成 (字下げ/箇条書き/Markdown)"},"📥 生成"),s.default.createElement("button",{className:me?"active":"",onClick:()=>{ue(a=>{let c=!a;return dn(!c),c}),Ne("execute")},title:"実行ビューの表示切替"},"✅ 実行 ",Rg.length),s.default.createElement("span",{className:"sep"}),s.default.createElement("button",{onClick:()=>Jo(!1),title:"保存 (Ctrl+S)"},"💾"),s.default.createElement("button",{onClick:()=>{Mt?Jo(!0):df.current?.click()},title:Mt?"名前を付けて保存 (Ctrl+Shift+S)":"ファイルを開く"},Mt?"別名保存":"📂"),s.default.createElement("button",{onClick:()=>{uf(Jc()),Cl(!0)},title:"バックアップ復元"},"復元"),s.default.createElement("select",{value:"",onChange:a=>{a.target.value==="__all"?window.__mmSafe?.exportAll():a.target.value==="__merge"?window.__mmSync?.importMerge():a.target.value==="__sync"?window.__mmSync?.openSettings():a.target.value&&Ba(a.target.value),a.target.value=""},title:"エクスポート"},s.default.createElement("option",{value:""},"出力…"),s.default.createElement("option",{value:"__all"},"全データ (バックアップ用)"),s.default.createElement("option",{value:"__merge"},"全データを統合して読み込む…"),s.default.createElement("option",{value:"__sync"},"☁ 同期の設定…"),s.default.createElement("option",{value:"png"},"PNG 画像"),s.default.createElement("option",{value:"svg"},"SVG 画像"),s.default.createElement("option",{value:"json"},"JSON"),s.default.createElement("option",{value:"text"},"テキスト (字下げ)"),s.default.createElement("option",{value:"textBullet"},"テキスト (箇条書き)"),s.default.createElement("option",{value:"textMd"},"テキスト (Markdown)"),s.default.createElement("option",{value:"actionsCsv"},"アクションCSV"),s.default.createElement("option",{value:"actionsMd"},"アクションMarkdown"),s.default.createElement("option",{value:"weeklyMd"},"週次レビューMarkdown"),s.default.createElement("option",{value:"checklistMd"},"チェックリストMarkdown"),s.default.createElement("option",{value:"checklistCsv"},"チェックリストCSV")),s.default.createElement("span",{className:"sep"}),s.default.createElement("button",{onClick:()=>g(a=>!a),title:"検索 (Ctrl+F)"},"🔍"),s.default.createElement("button",{onClick:()=>xi(1.2),title:"拡大"},"＋🔎"),s.default.createElement("button",{onClick:()=>xi(1/1.2),title:"縮小"},"−🔎"),s.default.createElement("button",{className:"tb-pri tb-fit",onClick:ot,title:"全体を俯瞰 (Ctrl+0)","aria-label":"全体図"},"⛶ 全体図"),s.default.createElement("button",{onClick:tx,title:"拡大率を100%に戻す"},"100%"),s.default.createElement("button",{onClick:nx,title:"レイアウトに合わせてノード配置を整える (手動配置をリセット)"},"自動整列"),s.default.createElement("button",{className:Pe?"active":"",onClick:()=>ci(a=>!a),title:"グリッド吸着"},"⌗"),s.default.createElement("button",{onClick:()=>rf(a=>!a),title:"ダークモード切替"},bl?"☀️":"🌙"),s.default.createElement("button",{type:"button",id:"mm-sync-badge",className:"sync-badge tb-pri",title:"同期の状態 (タップで同期の設定)",onClick:()=>window.__mmSync?.openSettings()}),af&&s.default.createElement("span",{className:"saved-at",title:"ローカルに自動保存済み"},"✓ ",af.toTimeString().slice(0,5)),s.default.createElement("span",{className:"app-version",title:"アプリのバージョン"},"v",L0)),s.default.createElement("div",{className:"main"},Xo&&s.default.createElement("div",{className:"outline"},s.default.createElement("div",{className:"ol-head"},s.default.createElement("span",{className:"panel-title"},"アウトライン"),s.default.createElement("button",{title:"すべて折りたたむ",onClick:()=>t({type:"COLLAPSE_ALL",value:!0})},"⊟"),s.default.createElement("button",{title:"すべて展開",onClick:()=>t({type:"COLLAPSE_ALL",value:!1})},"⊞"),s.default.createElement("button",{className:"mobile-only",title:"閉じる",onClick:()=>fi(!1)},"✕")),s.default.createElement("input",{className:"ol-search",placeholder:"アウトラインを検索…",value:of,onChange:a=>Xg(a.target.value)}),s.default.createElement("div",{className:"ol-body"},s.default.createElement(ef,{id:"root",depth:0,map:n,meta:zt,sel:o,onSelect:st,onToggle:za,onAdd:Qo,onDelete:Pl,query:Ox})),s.default.createElement("div",{className:"ol-foot"},"ノード数 ",s.default.createElement("b",null,Object.keys(n.nodes).length),gi.length<Object.keys(n.nodes).length&&` (表示 ${gi.length})`)),s.default.createElement("div",{className:"canvas",ref:Yt},s.default.createElement(__mmCanvasOverlays,{map:n,dispatch:t,onSelect:st,toast:a=>ye.current(a),review:mmRV,setReview:mmSRV,reviewHidden:mmRVH,setReviewHidden:mmSRVH,focus:mmFo,setFocus:mmSFo,onFitAll:ot,epiFilter:mmEF,setEpiFilter:mmSEF,startHidden:mmSH,setStartHidden:mmSSH,openTemplates:a=>{te(""),he("all"),we(a),V(!0)}}),s.default.createElement("svg",{ref:_a,className:"board",onPointerDown:px,onPointerMove:xx,onPointerUp:Nf,onPointerCancel:Nf,onContextMenu:a=>a.preventDefault()},Pe&&s.default.createElement("defs",null,s.default.createElement("pattern",{id:"grid",width:20*p.k,height:20*p.k,patternUnits:"userSpaceOnUse",x:p.x%(20*p.k),y:p.y%(20*p.k)},s.default.createElement("circle",{cx:"1",cy:"1",r:"1",fill:"var(--grid-dot)"}))),Pe&&s.default.createElement("rect",{width:"100%",height:"100%",fill:"url(#grid)"}),n.layout==="fishbone"&&s.default.createElement("defs",null,s.default.createElement("marker",{id:"fb-arrow",viewBox:"0 0 10 10",refX:"9",refY:"5",markerWidth:"6.5",markerHeight:"6.5",orient:"auto"},s.default.createElement("path",{d:"M0,0 L10,5 L0,10 z",fill:"context-stroke"}))),Me&&s.default.createElement("defs",null,s.default.createElement("marker",{id:"flow-arrow",viewBox:"0 0 10 10",refX:"9",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto"},s.default.createElement("path",{d:"M0,0 L10,5 L0,10 z",fill:"context-stroke"}))),s.default.createElement("g",{transform:`translate(${p.x},${p.y}) scale(${p.k})`},(n.layout==="swimlaneH"||n.layout==="swimlaneV")&&(()=>{let a=n.flowLanes&&n.flowLanes.length?n.flowLanes:["担当A","担当B","担当C"],c=Object.values($e),k=c.length?Math.min(...c.map(ie=>ie.x))-180:-200,N=c.length?Math.max(...c.map(ie=>ie.x))+180:700,D=c.length?Math.min(...c.map(ie=>ie.y))-130:-120,z=c.length?Math.max(...c.map(ie=>ie.y))+130:600,F=n.layout==="swimlaneH",Q=Hc(n.nodes,$e,gi.filter(ie=>$e[ie]),a.length,F,cn);return s.default.createElement("g",{className:"swimlanes",style:{pointerEvents:"none"}},a.map((ie,ge)=>{let de=Q[ge];return F?s.default.createElement("g",{key:ge},s.default.createElement("rect",{x:k,y:de.lo,width:Math.max(900,N-k),height:de.hi-de.lo,fill:ge%2?"var(--lane-alt)":"var(--lane-fill)",stroke:"var(--border)"}),s.default.createElement("text",{x:k+16,y:de.lo+28,fontSize:12,fontWeight:700,fill:"var(--muted)"},ie)):s.default.createElement("g",{key:ge},s.default.createElement("rect",{x:de.lo,y:D,width:de.hi-de.lo,height:Math.max(720,z-D),fill:ge%2?"var(--lane-alt)":"var(--lane-fill)",stroke:"var(--border)"}),s.default.createElement("text",{x:de.lo+24,y:D+28,fontSize:12,fontWeight:700,fill:"var(--muted)"},ie))}))})(),n.layout==="mandala"&&(()=>{let a=zc(n.nodes,zt);return s.default.createElement("g",{style:{pointerEvents:"none"}},a.cells.map((c,k)=>s.default.createElement("rect",{key:`mc${k}`,x:c.x,y:c.y,width:c.w,height:c.h,fill:c.fill||"var(--node-fill)",fillOpacity:c.fill?.14:1,stroke:"var(--border)",strokeWidth:1})),a.blocks.map((c,k)=>s.default.createElement("rect",{key:`mb${k}`,x:c.x,y:c.y,width:c.w,height:c.h,fill:"none",stroke:"var(--muted)",strokeWidth:2})),a.echoes.map((c,k)=>{let N=ri(c.text,12,Ve.CW-22).slice(0,3);return s.default.createElement("g",{key:`me${k}`},s.default.createElement("rect",{x:c.x-Ve.CW/2+4,y:c.y-Ve.CH/2+4,width:Ve.CW-8,height:Ve.CH-8,rx:3,fill:c.fill,fillOpacity:.25}),N.map((D,z)=>s.default.createElement("text",{key:z,x:c.x,y:c.y+(z-(N.length-1)/2)*15,textAnchor:"middle",dominantBaseline:"middle",fontSize:12,fill:"var(--node-text)",style:{userSelect:"none"}},D)))}))})(),n.layout==="fishbone"&&$e.root&&(()=>{let a=ke(n.nodes,"root").filter(D=>$e[D]).map(D=>$e[D].x+Wo.BONE_DX),c=$e.root.y,k=(a.length?Math.min(...a):$e.root.x-400)-90,N=$e.root.x-cn("root").w/2-2;return s.default.createElement("g",{className:"fb-spine"},s.default.createElement("line",{x1:k,y1:c,x2:N-12,y2:c,stroke:"var(--fb-spine)",strokeWidth:5}),s.default.createElement("polygon",{points:`${N},${c} ${N-16},${c-8} ${N-16},${c+8}`,fill:"var(--fb-spine)"}))})(),Cn&&Bc(n.nodes,$e,cn).map(a=>s.default.createElement("path",{key:`logic-${a.id}`,className:"tree-conn","data-from":a.id,"data-kids":a.childIds.join(","),d:a.d,fill:"none",stroke:"#334155",strokeWidth:1.45,opacity:.92,strokeLinecap:"butt",strokeLinejoin:"miter",shapeRendering:"crispEdges"})),hf&&jc(n.nodes,$e,cn).map(a=>s.default.createElement("path",{key:`org-${a.id}`,className:"tree-conn","data-from":a.id,"data-kids":a.childIds.join(","),d:a.d,fill:"none",stroke:"#334155",strokeWidth:1.45,opacity:.82,strokeLinecap:"butt",strokeLinejoin:"miter",shapeRendering:"crispEdges"})),n.layout!=="mandala"&&!Me&&!Cn&&!hf&&gi.map(a=>ke(n.nodes,a).map(c=>$e[c]&&$e[a]?s.default.createElement("path",{key:`${a}-${c}`,className:"tree-edge","data-from":a,"data-to":c,"data-in-focus":mmFo&&__mmInF(n.nodes,mmFo,a)?"1":void 0,"data-depth":zt[c]?zt[c].depth:0,d:Ca(n.layout,n.lineStyle,{...$e[a],...cn(a)},{...$e[c],...cn(c)},0,0,zt[c]?zt[c].depth:0),fill:"none",stroke:Cn?"#334155":kn(n.nodes[c],zt),strokeWidth:Cn?1.45:n.layout==="fishbone"&&zt[c]&&zt[c].depth===1?3:2,opacity:Cn?.92:n.layout==="fishbone"?.9:.5,markerEnd:n.layout==="fishbone"?"url(#fb-arrow)":n.layout==="flowchart"?"url(#flow-arrow)":void 0}):null)),Me&&mf.groups.map(a=>s.default.createElement("g",{key:`flow-tree-${a.from}`},a.trunkD&&s.default.createElement("path",{className:"edge-path",d:a.trunkD,fill:"none",stroke:"#334155",strokeWidth:2,opacity:.58,strokeLinecap:"butt",strokeLinejoin:"miter",shapeRendering:"crispEdges"}),a.branches.map(c=>s.default.createElement("g",{key:c.ed.id||`${c.ed.from}-${c.ed.to}`},s.default.createElement("path",{className:En===c.ed.id?"edge-path selected":"edge-path","data-from":c.ed.from,"data-to":c.ed.to,"data-branch":(n.nodes[c.ed.from]?.children||[]).includes(c.ed.to)?"1":void 0,d:c.d,fill:"none",stroke:kn(n.nodes[c.ed.to],zt),strokeWidth:En===c.ed.id?4:2,opacity:En===c.ed.id?.82:.58,strokeLinecap:"butt",strokeLinejoin:"miter",shapeRendering:"crispEdges",markerEnd:"url(#flow-arrow)",onPointerDown:k=>k.stopPropagation(),onClick:k=>{k.stopPropagation(),yr(c.ed.id),i(c.ed.to),Rn(!0),dn(!1)}}),c.ed.label&&s.default.createElement("g",{className:"edge-label",transform:`translate(${c.labelX},${c.labelY})`},s.default.createElement("rect",{x:-26,y:-11,width:52,height:22,rx:6}),s.default.createElement("text",{textAnchor:"middle",dominantBaseline:"central",fontSize:11},c.ed.label)))))),Me&&mf.others.map(a=>{let c=a.ed;if(!$e[c.from]||!$e[c.to])return null;let k=$e[c.from],N=$e[c.to],D=c.tree?kn(n.nodes[c.to],zt):c.mergeBack?"#0d9488":"#334155",z=a.d,F=a.labelX!==void 0?{x:a.labelX,y:a.labelY}:Wc({...k,...cn(c.from),kind:c.from==="root"?"":n.nodes[c.from]?.kind},{...N,...cn(c.to),kind:c.to==="root"?"":n.nodes[c.to]?.kind});return s.default.createElement("g",{key:c.id||`${c.from}-${c.to}`},s.default.createElement("path",{className:En===c.id?"edge-path selected":"edge-path","data-from":c.from,"data-to":c.to,"data-branch":!c.returnToTrunk&&(n.nodes[c.from]?.children||[]).includes(c.to)?"1":void 0,d:z,fill:"none",stroke:D,"data-merge":c.mergeBack?"1":void 0,strokeWidth:En===c.id?4:c.tree?2:c.mergeBack?3:2.6,opacity:c.tree?.48:.82,strokeDasharray:c.tree||c.mergeBack?void 0:c.returnToTrunk||(n.layout==="swimlaneH"?N.x<k.x-4:N.y<k.y-4)?"9 5":"none",markerEnd:"url(#flow-arrow)",onPointerDown:Q=>Q.stopPropagation(),onClick:Q=>{Q.stopPropagation(),c.tree||(yr(c.id),i(c.to),Rn(!0),dn(!1))}}),(c.label||c.mergeBack)&&s.default.createElement("g",{className:c.mergeBack&&!c.label?"edge-label merge":"edge-label",transform:`translate(${F.x},${F.y})`},s.default.createElement("rect",{x:-26,y:-11,width:52,height:22,rx:6}),s.default.createElement("text",{textAnchor:"middle",dominantBaseline:"central",fontSize:11},c.label||"合流")))}),Me&&yo&&s.default.createElement("g",{className:"flow-drag-preview"},s.default.createElement("path",{d:`M ${yo.x1} ${yo.y1} L ${yo.x2} ${yo.y2}`,fill:"none",stroke:"#0ea5e9",strokeWidth:"3",strokeDasharray:"7 5",markerEnd:"url(#flow-arrow)"}),yo.target&&s.default.createElement("text",{x:yo.x2+10,y:yo.y2-10,fontSize:12,fill:"#0ea5e9",fontWeight:700},"接続")),gi.map(a=>{let c=n.nodes[a];if(!c||!$e[a])return null;let k=n.layout==="mandala",{w:N,h:D,hasMeta:z,lines:F,lineH:Q,fs:ie}=cn(a);k&&(N=Ve.CW-8,D=Ve.CH-8,{lines:F,fs:ie,lineH:Q}=Fc(c));let ge=kn(c,zt),de=a==="root",Fe=o===a,Ue=_l.has(a),kt=xr===a,Sn=Me&&!de?c.kind||"process":"",wt=Le(n.nodes,a).length,Ft=-((F.length-1)*Q)/2+(z?-7:1),Vt=kt?"#22c55e":Ue?"#f59e0b":Fe?"#0ea5e9":ge,Bl=de?ge:"var(--node-fill)",jl=de?"#fff":"var(--node-text)";return s.default.createElement("g",{key:a,transform:`translate(${$e[a].x},${$e[a].y})`,className:"node","data-id":a,"data-epi":c.epi||void 0,"data-in-focus":mmFo&&__mmInF(n.nodes,mmFo,a)?"1":void 0,"data-w":N,"data-h":D,"data-kind":Sn||void 0,onPointerDown:rt=>hx(rt,a),onDoubleClick:rt=>{rt.stopPropagation(),ki(a)},onContextMenu:rt=>vx(rt,a)},Sn?s.default.createElement(U0,{kind:Sn,w:N,h:D,fill:"var(--node-fill)",stroke:kt?"#22c55e":Ue?"#f59e0b":Fe?"#0ea5e9":ge,strokeWidth:kt||Fe||Ue?3:2,strokeDasharray:kt?"6 3":"none"}):s.default.createElement("rect",{x:-N/2,y:-D/2,width:N,height:D,rx:Cn||k?3:10,fill:Cn?Bl:de||k?ge:"var(--node-fill)",fillOpacity:!de&&k?.15:1,stroke:Vt,strokeWidth:Cn?kt||Fe||Ue?2.4:1.8:kt||Fe||Ue?3:2,strokeDasharray:kt?"6 3":"none"}),l===a?s.default.createElement("foreignObject",{x:-Math.max(N,170)/2,y:-16,width:Math.max(N,170),height:32},s.default.createElement("input",{className:"node-edit",autoFocus:!0,value:d,onChange:rt=>f(rt.target.value),onBlur:Ef,onKeyDown:rt=>{rt.stopPropagation(),rt.key==="Enter"&&!rt.nativeEvent.isComposing&&rt.keyCode!==229&&Ef(),rt.key==="Escape"&&u(null)},onPointerDown:rt=>rt.stopPropagation()})):F.map((rt,wo)=>s.default.createElement("text",{key:wo,y:Ft+wo*Q,textAnchor:"middle",dominantBaseline:"middle",fontSize:ie,fill:Cn?jl:de?"#fff":"var(--node-text)",style:{textDecoration:c.checked?"line-through":"none",opacity:c.checked?.6:1,fontWeight:Cn?de?700:600:void 0,userSelect:"none",pointerEvents:"none"}},rt)),s.default.createElement(__mmEpiBadge,{node:c,w:N,h:D,mandala:k}),z&&l!==a&&s.default.createElement("text",{y:D/2-10,textAnchor:"middle",fontSize:10,fill:"var(--muted)",style:{userSelect:"none",pointerEvents:"none"}},[c.kind&&c.kind!=="memo"?un[c.kind]:null,c.status&&c.status!=="none"&&c.status!=="done"?Pn[c.status]:null,c.checked?"✓":null,c.priority!=="medium"?`優先度:${Jn[c.priority]}`:null,c.dueDate?`📅${c.dueDate.slice(5).replace("-","/")}`:null,c.assignee?`担当:${c.assignee}`:null,c.kpiTarget||c.kpiCurrent?"KPI":null,c.memo?"📝":null,c.url?"🔗":null].filter(Boolean).join(" ")),Me&&l!==a&&s.default.createElement("g",{className:"flow-connect-handle",transform:n.nodes[a]?.kind==="decision"?`translate(${(N/2+16)/2+4},${-(D/2+10)/2-4})`:`translate(${N/2-12},${-D/2+12})`,onPointerDown:rt=>mx(rt,a)},s.default.createElement("title",null,"ドラッグして接続"),s.default.createElement("circle",{r:9}),s.default.createElement("path",{d:"M-3,0 H4 M1,-3 L4,0 L1,3"})),wt>0&&(!Cn||c.collapsed)&&(()=>{let rt=k&&zt[a]&&zt[a].depth>=2,wo=c.collapsed||rt;return s.default.createElement("g",{className:"collapse-badge",transform:k?`translate(${N/2-10},${-D/2+10})`:Me&&n.nodes[a]?.kind==="decision"?`translate(${-(N/2+16)/2-6},${(D/2+10)/2+6})`:Me?`translate(${-N/2+12},${D/2-12})`:n.layout==="fishbone"&&!de?`translate(${-N/2-12},0)`:(n.layout==="radial"||n.layout==="bidir")&&!de&&$e.root&&$e[a].x<$e.root.x?`translate(${-N/2-12},0)`:`translate(${N/2+12},0)`,onPointerDown:Ga=>Ga.stopPropagation(),onClick:Ga=>{Ga.stopPropagation(),rt||za(a)}},s.default.createElement("circle",{r:wo?10:8,fill:wo?ge:"var(--node-fill)",stroke:ge,strokeWidth:1.5}),s.default.createElement("text",{textAnchor:"middle",dominantBaseline:"central",fontSize:wo?9:11,fill:wo?"#fff":"var(--muted)",style:{userSelect:"none",pointerEvents:"none"}},wo?ya(n.nodes,a):"−"))})())}),o&&n.nodes[o]&&$e[o]&&l!==o&&(()=>{let{w:a,h:c}=cn(o);n.layout==="mandala"&&(a=Ve.CW-8,c=Ve.CH-8);let k=c/2+22,N=o!=="root";return s.default.createElement("g",{className:"node-actions",transform:`translate(${$e[o].x},${$e[o].y})`},N&&ke(n.nodes,o).length>0&&mmFo!==o&&s.default.createElement(__mmFocusButton,{nodeId:o,y:k,onFocus:a=>{mmSFo(a),setTimeout(()=>__mmFitIds(a,Bn.current,Ge.current.map,Yt.current,y),80)}}),s.default.createElement("g",{transform:`translate(${N?-19:0},${k})`,style:{cursor:"pointer"},onPointerDown:D=>D.stopPropagation(),onClick:D=>{D.stopPropagation(),Qo(o)}},s.default.createElement("title",null,"子ノードを追加 (Tab)"),s.default.createElement("circle",{r:14,fill:"#6366f1",stroke:"var(--node-fill)",strokeWidth:2}),s.default.createElement("text",{textAnchor:"middle",dominantBaseline:"central",fontSize:17,fill:"#fff",style:{userSelect:"none",pointerEvents:"none"}},"＋")),N&&s.default.createElement("g",{transform:`translate(19,${k})`,style:{cursor:"pointer"},onPointerDown:D=>D.stopPropagation(),onClick:D=>{D.stopPropagation(),Pl(o)}},s.default.createElement("title",null,"削除 (Delete)"),s.default.createElement("circle",{r:14,fill:"var(--node-fill)",stroke:"#ef4444",strokeWidth:1.5}),s.default.createElement("text",{textAnchor:"middle",dominantBaseline:"central",fontSize:13,style:{userSelect:"none",pointerEvents:"none"}},"🗑")))})())),s.default.createElement("div",{className:"fabs"},s.default.createElement("button",{className:`fab ${Xo?"active":""}`,title:"アウトライン",onClick:()=>fi(a=>!a)},"☰"),s.default.createElement("button",{className:`fab ${Va?"active":""}`,title:"ノード詳細",onClick:()=>{Va?Fl():(dn(!1),Rn(!0),Ne("detail"))}},"ℹ️")),Me&&Ie&&s.default.createElement("div",{className:"flow-mobile-bar"},s.default.createElement("button",{onClick:()=>yi(o)},"次へ"),s.default.createElement("button",{onClick:()=>no(o,["はい","いいえ"])},"はい/いいえ"),s.default.createElement("button",{onClick:()=>no(o,["OK","NG"])},"OK/NG"),s.default.createElement("button",{onClick:()=>oo("check",o)},"チェック"),o!=="root"&&s.default.createElement("button",{onClick:()=>Al(o,"NG",hi)},"↩ 戻り"),jn&&s.default.createElement("button",{onClick:()=>wf(jn)},"枝に挿入"),s.default.createElement("button",{onClick:()=>ro("improvement")},"改善"),s.default.createElement("button",{onClick:()=>{to(o),ye.current("接続先ノードを選んでください")}},"接続")),T&&s.default.createElement("div",{className:"ctx-menu",style:{left:T.x,top:T.y},onPointerDown:a=>a.stopPropagation()},s.default.createElement("button",{onClick:()=>{Qo(T.nodeId),B(null)}},"＋ 子ノードを追加"),s.default.createElement("button",{disabled:T.nodeId==="root",onClick:()=>{Pa(T.nodeId),B(null)}},"＋ 兄弟ノードを追加"),Me&&s.default.createElement(s.default.Fragment,null,s.default.createElement("button",{onClick:()=>{yi(T.nodeId),B(null)}},"→ 次工程を追加"),s.default.createElement("button",{onClick:()=>{no(T.nodeId,["はい","いいえ"]),B(null)}},"◇ はい/いいえ分岐"),s.default.createElement("button",{onClick:()=>{Cr(T.nodeId,["はい","いいえ"]),B(null)}},"◇ 不足分 はい/いいえ"),s.default.createElement("button",{onClick:()=>{Cr(T.nodeId,["OK","NG"]),B(null)}},"◇ 不足分 OK/NG"),s.default.createElement("button",{onClick:()=>{no(T.nodeId,["承認","差戻し"]),B(null)}},"◇ 承認/差戻し分岐"),s.default.createElement("button",{disabled:T.nodeId==="root",onClick:()=>{Al(T.nodeId,"NG"),B(null)}},"↩ 戻り分岐を追加 (NG)"),s.default.createElement("button",{disabled:T.nodeId==="root",onClick:()=>{Al(T.nodeId,"差戻し"),B(null)}},"↩ 差戻しで戻す"),s.default.createElement("button",{onClick:()=>{oo("check",T.nodeId),B(null)}},"☑ チェック工程挿入"),s.default.createElement("button",{onClick:()=>{oo("approval",T.nodeId),B(null)}},"承認プロセス挿入"),s.default.createElement("button",{onClick:()=>{ro("improvement"),B(null)}},"📄 改善点を生成"),s.default.createElement("button",{onClick:()=>{to(T.nodeId),B(null),ye.current("接続先ノードを選んでください")}},"↗ 接続元にする")),s.default.createElement("button",{onClick:()=>{ki(T.nodeId),B(null)}},"✎ テキストを編集"),s.default.createElement("button",{disabled:!Le(n.nodes,T.nodeId).length,onClick:()=>{za(T.nodeId),B(null)}},n.nodes[T.nodeId]?.collapsed?"⊞ 展開":"⊟ 折りたたむ"),s.default.createElement("button",{onClick:()=>{wi(T.nodeId),B(null)}},"⧉ コピー (サブツリー)"),s.default.createElement("button",{disabled:!Nl.current,onClick:()=>{bi(T.nodeId),B(null)}},"📋 貼り付け"),s.default.createElement("button",{disabled:T.nodeId==="root",onClick:()=>{Pl(T.nodeId),B(null)}},"🗑 削除"),s.default.createElement("div",{className:"ctx-colors"},wc.map(a=>s.default.createElement("span",{key:a||"auto",className:"swatch",style:{background:a||"linear-gradient(135deg,#6366f1,#ec4899)"},title:a||"自動",onClick:()=>{t({type:"UPDATE_NODE",id:T.nodeId,patch:{color:a},snapshot:!0}),B(null)}})))),w&&s.default.createElement("div",{className:"search-panel"},s.default.createElement("input",{autoFocus:!0,placeholder:"ノードを検索… (Esc で閉じる)",value:x,onChange:a=>E(a.target.value),onKeyDown:a=>{a.key==="Enter"&&!a.nativeEvent.isComposing&&Ka.length&&st(Ka[0])}}),s.default.createElement("div",{className:"search-info"},x.trim()||br?`${_l.size} 件ヒット`:"キーワードを入力"),s.default.createElement("div",{className:"search-filters","aria-label":"検索フィルタ"},s.default.createElement("select",{value:L,onChange:a=>P(a.target.value)},s.default.createElement("option",{value:"all"},"種別すべて"),Object.entries(un).map(([a,c])=>s.default.createElement("option",{key:a,value:a},c))),s.default.createElement("select",{value:C,onChange:a=>m(a.target.value)},s.default.createElement("option",{value:"all"},"状態すべて"),Object.entries(Pn).map(([a,c])=>s.default.createElement("option",{key:a,value:a},c))),s.default.createElement("select",{value:b,onChange:a=>v(a.target.value)},s.default.createElement("option",{value:"all"},"優先度すべて"),Object.entries(Jn).map(([a,c])=>s.default.createElement("option",{key:a,value:a},c))),s.default.createElement("select",{value:O,onChange:a=>S(a.target.value)},s.default.createElement("option",{value:"all"},"期限すべて"),s.default.createElement("option",{value:"overdue"},"期限切れ"),s.default.createElement("option",{value:"today"},"今日"),s.default.createElement("option",{value:"week"},"今週"),s.default.createElement("option",{value:"noDue"},"期限なし")),s.default.createElement("select",{value:M,onChange:a=>_(a.target.value)},s.default.createElement("option",{value:"all"},"担当すべて"),s.default.createElement("option",{value:"none"},"担当なし"),ex.map(a=>s.default.createElement("option",{key:a,value:a},a))),s.default.createElement("button",{disabled:!br&&!x.trim(),onClick:()=>{E(""),P("all"),m("all"),v("all"),S("all"),_("all")}},"クリア")),s.default.createElement("div",{className:"search-results"},Ka.map(a=>s.default.createElement("div",{key:a,className:"search-hit",onClick:()=>st(a)},n.nodes[a].text)))),lf&&s.default.createElement("div",{className:"toast"},lf)),Va&&s.default.createElement("div",{className:"right-stack"},s.default.createElement("button",{className:"sheet-grip",title:"パネルの高さを切り替え","aria-label":"パネルの高さを切り替え",onClick:a=>a.currentTarget.closest(".right-stack").classList.toggle("expanded")}),s.default.createElement("div",{className:"right-tabs","aria-label":"右パネル切替"},[["execute","実行",Tt.stats.active],["check","確認",Dx],["review","レビュー",Ix],["detail","詳細",Ie?1:0]].map(([a,c,k])=>s.default.createElement("button",{key:a,className:Se===a?"active":"",onClick:()=>{Ne(a),dn(!1),a==="execute"&&ue(!0),a==="detail"&&Rn(!0)}},c,!!k&&s.default.createElement("span",null,k))),s.default.createElement("button",{className:"right-tabs-close",title:"右パネルを閉じる",onClick:Fl},"✕")),Se==="execute"&&me&&s.default.createElement("div",{className:"exec-panel"},s.default.createElement("div",{className:"panel-title"},"実行ビュー",s.default.createElement("button",{title:"閉じる",onClick:Fl},"✕")),s.default.createElement("div",{className:"exec-summary"},s.default.createElement("span",null,"未完了 ",Tt.stats.active),s.default.createElement("span",null,"期限切れ ",Tt.stats.overdue),s.default.createElement("span",null,"今日 ",Tt.stats.today),s.default.createElement("span",null,"今週 ",Tt.stats.week),s.default.createElement("span",null,"未設定 ",Tt.stats.unassigned),s.default.createElement("span",null,"完了率 ",Tt.completion,"%")),s.default.createElement("div",{className:"exec-focus"},s.default.createElement("div",{className:"exec-focus-head"},s.default.createElement("b",null,"集中ビュー"),Nn.primary?s.default.createElement("button",{onClick:()=>st(Nn.primary.id)},"最優先へ"):s.default.createElement("span",null,"未完了なし")),s.default.createElement("div",{className:"exec-focus-chips"},s.default.createElement("button",{className:Nn.counts.overdue?"danger":"",onClick:()=>xt("overdue")},"期限切れ ",Nn.counts.overdue),s.default.createElement("button",{className:Nn.counts.today?"today":"",onClick:()=>xt("today")},"今日 ",Nn.counts.today),s.default.createElement("button",{onClick:()=>xt("week")},"今週 ",Nn.counts.week)),s.default.createElement("div",{className:"exec-focus-list"},(Nn.urgent.length?Nn.urgent:Nn.noDue).slice(0,3).map(a=>s.default.createElement("div",{key:a.id,className:`exec-focus-item ${a.dueBucket}`,onClick:()=>st(a.id)},s.default.createElement("span",null,a.dueBucket==="overdue"?"期限切れ":a.dueBucket==="today"?"今日":a.dueBucket==="week"?"今週":"未設定"),s.default.createElement("b",null,a.text),a.dueBucket==="noDue"&&s.default.createElement("button",{onClick:c=>{c.stopPropagation(),t({type:"UPDATE_NODE",id:a.id,patch:{dueDate:Rt(),status:a.status==="none"?"active":a.status},snapshot:!0}),xt("today"),ye.current("今日のタスクにしました")}},"今日にする"))),!Nn.primary&&s.default.createElement("div",{className:"exec-focus-empty"},"今日進めるタスクはありません"))),s.default.createElement("div",{className:"exec-tabs"},[["all","全て"],["overdue","期限切れ"],["today","今日"],["week","今週"],["unset","未設定"],["assignee","担当別"],["calendar","期限"],["kanban","カンバン"]].map(([a,c])=>s.default.createElement("button",{key:a,className:fe===a?"active":"",onClick:()=>xt(a)},c))),s.default.createElement("div",{className:"exec-bulk"},s.default.createElement("input",{value:Ce,placeholder:"担当を一括設定",onChange:a=>be(a.target.value)}),s.default.createElement("input",{type:"date",value:He,onChange:a=>yt(a.target.value)}),s.default.createElement("select",{value:vt,onChange:a=>At(a.target.value),title:"状態を一括設定"},s.default.createElement("option",{value:"keep"},"状態そのまま"),Object.entries(Pn).map(([a,c])=>s.default.createElement("option",{key:a,value:a},c))),s.default.createElement("select",{value:Ze,onChange:a=>De(a.target.value),title:"優先度を一括設定"},s.default.createElement("option",{value:"keep"},"優先度そのまま"),Object.entries(Jn).map(([a,c])=>s.default.createElement("option",{key:a,value:a},`優先度 ${c}`))),s.default.createElement("button",{disabled:!Tt.visibleIds.length||!Ce.trim()&&!He&&vt==="keep"&&Ze==="keep",onClick:()=>{let a={};Ce.trim()&&(a.assignee=Ce.trim()),He&&(a.dueDate=He),vt!=="keep"&&(a.status=vt,a.checked=vt==="done"),Ze!=="keep"&&(a.priority=Ze),t({type:"BULK_UPDATE_NODES",ids:Tt.visibleIds,patch:a}),ye.current(`表示中の${Tt.visibleIds.length}件を更新しました`)}},"表示中に反映")),fe==="calendar"?s.default.createElement("div",{className:"due-board"},Tt.dueColumns.map(a=>s.default.createElement("div",{key:a.key,className:`due-column ${a.key}`},s.default.createElement("div",{className:"due-column-head"},s.default.createElement("b",null,a.label),s.default.createElement("span",null,a.items.length)),s.default.createElement("div",{className:"due-column-body"},a.items.map(c=>s.default.createElement("div",{key:c.id,className:`due-card ${c.priority} ${c.dueBucket||""}`,onClick:()=>st(c.id)},s.default.createElement("div",{className:"due-card-title"},s.default.createElement("span",null,un[c.kind]||c.kind),s.default.createElement("b",null,c.text)),s.default.createElement("div",{className:"exec-meta"},c.dueBucket==="overdue"&&s.default.createElement("span",{className:"danger"},"期限切れ"),c.dueBucket==="today"&&s.default.createElement("span",{className:"today"},"今日"),c.dueBucket==="week"&&s.default.createElement("span",null,"今週"),c.dueDate&&s.default.createElement("span",null,"期限 ",c.dueDate),c.assignee&&s.default.createElement("span",null,"担当 ",c.assignee)),s.default.createElement("div",{className:"due-card-actions"},s.default.createElement("input",{type:"date",value:c.dueDate||"",onClick:k=>k.stopPropagation(),onChange:k=>{t({type:"UPDATE_NODE",id:c.id,patch:{dueDate:k.target.value,status:c.status==="none"?"active":c.status},snapshot:!0})}}),s.default.createElement("button",{onClick:k=>{k.stopPropagation(),t({type:"UPDATE_NODE",id:c.id,patch:{dueDate:Rt(),status:c.status==="none"?"active":c.status},snapshot:!0})}},"今日"),s.default.createElement("button",{onClick:k=>{k.stopPropagation(),t({type:"UPDATE_NODE",id:c.id,patch:{dueDate:zn(Rt(),7),status:c.status==="none"?"active":c.status},snapshot:!0})}},"来週")))),!a.items.length&&s.default.createElement("div",{className:"due-empty"},"なし"))))):fe==="kanban"?s.default.createElement("div",{className:"kanban-board"},Tt.kanbanColumns.map(a=>s.default.createElement("div",{key:a.key,className:`kanban-column ${a.key}`},s.default.createElement("div",{className:"kanban-column-head"},s.default.createElement("b",null,a.label),s.default.createElement("span",null,a.items.length)),s.default.createElement("div",{className:"kanban-column-body"},a.items.map(c=>s.default.createElement("div",{key:c.id,className:`kanban-card ${c.priority} ${c.dueBucket||""}`,onClick:()=>st(c.id)},s.default.createElement("div",{className:"kanban-card-title"},s.default.createElement("span",null,un[c.kind]||c.kind),s.default.createElement("b",null,c.text)),s.default.createElement("div",{className:"exec-meta"},c.dueBucket==="overdue"&&s.default.createElement("span",{className:"danger"},"期限切れ"),c.dueBucket==="today"&&s.default.createElement("span",{className:"today"},"今日"),c.dueBucket==="week"&&s.default.createElement("span",null,"今週"),c.dueDate&&s.default.createElement("span",null,"期限 ",c.dueDate),c.assignee&&s.default.createElement("span",null,"担当 ",c.assignee)),s.default.createElement("div",{className:"kanban-card-actions"},s.default.createElement("select",{value:c.status||"none",onClick:k=>k.stopPropagation(),onChange:k=>{let N=k.target.value;t({type:"UPDATE_NODE",id:c.id,patch:{status:N,checked:N==="done"},snapshot:!0})}},Object.entries(Pn).map(([k,N])=>s.default.createElement("option",{key:k,value:k},N))),c.status!=="done"&&s.default.createElement("button",{title:"完了にする",onClick:k=>{k.stopPropagation(),t({type:"UPDATE_NODE",id:c.id,patch:{checked:!0,status:"done"},snapshot:!0})}},"✓")))),!a.items.length&&s.default.createElement("div",{className:"kanban-empty"},"なし"))))):s.default.createElement("div",{className:"exec-list"},Tt.groups.map(a=>s.default.createElement("div",{key:a.label||"all",className:"exec-group"},a.label&&s.default.createElement("div",{className:"exec-group-title"},a.label," ",s.default.createElement("span",null,a.items.length)),a.items.map(c=>s.default.createElement("div",{key:c.id,className:`exec-item ${c.priority} ${c.dueBucket||""}`,onClick:()=>st(c.id)},s.default.createElement("button",{title:"完了にする",onClick:k=>{k.stopPropagation(),t({type:"UPDATE_NODE",id:c.id,patch:{checked:!0,status:"done"},snapshot:!0})}},"✓"),s.default.createElement("div",{className:"exec-main"},s.default.createElement("div",{className:"exec-title"},s.default.createElement("span",{className:"exec-kind"},un[c.kind]||c.kind),c.text),s.default.createElement("div",{className:"exec-meta"},c.dueBucket==="overdue"&&s.default.createElement("span",{className:"danger"},"期限切れ"),c.dueBucket==="today"&&s.default.createElement("span",{className:"today"},"今日"),c.dueBucket==="week"&&s.default.createElement("span",null,"今週"),c.dueDate&&s.default.createElement("span",null,"期限 ",c.dueDate),c.assignee&&s.default.createElement("span",null,"担当 ",c.assignee),c.kpi&&s.default.createElement("span",null,"KPI ",c.kpi),c.reviewCycle&&s.default.createElement("span",null,"確認 ",c.reviewCycle),c.path&&s.default.createElement(__mmWhy,{map:n,id:c.id,onSelect:st}))))))),!Tt.groups.some(a=>a.items.length)&&s.default.createElement("div",{className:"exec-empty"},"未完了アクションはありません"))),Se==="review"&&s.default.createElement("div",{className:"review-panel"},s.default.createElement(__mmReviewStart,{map:n,onStart:()=>mmSRV(!0)}),s.default.createElement(__mmJudge,{map:n,onSelect:a=>{st(a),Ne("detail"),Rn(!0)}}),s.default.createElement("div",{className:"weekly-review"},s.default.createElement("div",{className:"weekly-review-head"},s.default.createElement("b",null,"週次レビュー"),s.default.createElement("div",null,s.default.createElement("button",{onClick:ix},"ノード作成"),s.default.createElement("button",{onClick:lx},"改善生成"))),s.default.createElement("div",{className:"weekly-review-stats"},s.default.createElement("span",null,"完了 ",Oe.counts.done),s.default.createElement("span",null,"期限切れ ",Oe.counts.overdue),s.default.createElement("span",null,"今週対象 ",Oe.counts.dueThisWeek),s.default.createElement("span",null,"未期限 ",Oe.counts.noDue),s.default.createElement("span",null,"担当未設定 ",Oe.counts.noAssignee),s.default.createElement("span",null,"高優先 ",Oe.counts.high)),s.default.createElement("div",{className:"weekly-review-prompts"},Oe.prompts.map(a=>s.default.createElement("span",{key:a},a))),!!Oe.carry.length&&s.default.createElement("div",{className:"weekly-review-carry"},s.default.createElement("b",null,"持ち越し候補"),Oe.carry.slice(0,5).map(a=>s.default.createElement("div",{key:a.id,className:"weekly-review-carry-row"},s.default.createElement("button",{onClick:()=>st(a.id)},a.text),s.default.createElement("button",{onClick:()=>sx(a)},"来週へ")))))),Se==="check"&&s.default.createElement(s.default.Fragment,null,s.default.createElement(__mmThink,{onEdit:ki,onToast:a=>ye.current(a),epiFilter:mmEF,onEpiFilter:mmSEF,map:n,sel:o,dispatch:t,onTab:a=>{Ne(a),a==="detail"&&Rn(!0)},onAdd:Qo,onExec:()=>{ue(!0),Ne("execute")},onSelect:st}),s.default.createElement("div",{className:`map-diagnosis-panel ${Hn.tone}`},s.default.createElement("div",{className:"panel-title"},"マップ診断",s.default.createElement("button",{onClick:()=>{Ne(Hn.targetTab),dn(!1),Hn.targetTab==="execute"&&ue(!0),Hn.targetTab==="detail"&&Rn(!0)}},Hn.next)),s.default.createElement("div",{className:"map-diagnosis-stage"},Hn.stage),s.default.createElement("p",null,Hn.message),s.default.createElement("div",{className:"map-diagnosis-metrics"},Hn.metrics.map(([a,c])=>s.default.createElement("span",{key:a},a," ",c))),!!Hn.suggestions.length&&s.default.createElement("div",{className:"map-diagnosis-suggestions"},Hn.suggestions.map(a=>s.default.createElement("span",{key:a},a)))),A&&s.default.createElement("div",{className:"template-start-panel"},s.default.createElement("div",{className:"panel-title"},"初回チェック",s.default.createElement("button",{title:"閉じる",onClick:()=>X(null)},"✕")),s.default.createElement("div",{className:"template-start-name"},s.default.createElement("b",null,A.name),s.default.createElement("span",null,dt[A.layout]||"放射状"," / ノード ",A.nodeCount)),s.default.createElement("div",{className:"template-start-guide"},s.default.createElement("div",null,s.default.createElement("b",null,"使う場面"),s.default.createElement("p",null,A.use)),s.default.createElement("div",null,s.default.createElement("b",null,"次の一手"),s.default.createElement("p",null,A.next))),s.default.createElement("ol",{className:"template-start-steps"},A.steps.map((a,c)=>s.default.createElement("li",{key:`${a}-${c}`},a))),s.default.createElement("div",{className:"template-start-extra"},s.default.createElement("div",null,s.default.createElement("b",null,"よくある失敗"),(A.pitfalls||[]).map((a,c)=>s.default.createElement("span",{key:`${a}-${c}`},a))),s.default.createElement("div",null,s.default.createElement("b",null,"完了条件"),(A.done||[]).map((a,c)=>s.default.createElement("span",{key:`${a}-${c}`},a)))),s.default.createElement("div",{className:"template-start-actions"},s.default.createElement("button",{onClick:()=>st("root")},"中心を確認"),s.default.createElement("button",{onClick:()=>{dn(!1),ue(!0),Ne("execute")}},"実行ビュー"))),Mn.total>0&&s.default.createElement("div",{className:"action-readiness-panel"},s.default.createElement("div",{className:"panel-title"},"行動化チェック",s.default.createElement("button",{onClick:()=>{dn(!1),ue(!0),Ne("execute")}},"実行ビュー")),s.default.createElement("div",{className:"action-readiness-summary"},s.default.createElement("span",null,"指摘 ",Mn.total),s.default.createElement("span",null,"行動 ",Mn.actionCount),s.default.createElement("span",null,"担当 ",Mn.counts.noAssignee),s.default.createElement("span",null,"期限 ",Mn.counts.noDue),s.default.createElement("span",null,"候補 ",Mn.counts.candidates)),s.default.createElement("div",{className:"action-readiness-list"},Mn.issues.map((a,c)=>s.default.createElement("div",{key:`${a.type}-${a.id}-${c}`,className:`action-readiness-issue ${a.type}`,onClick:()=>st(a.id)},s.default.createElement("div",null,s.default.createElement("b",null,a.title),s.default.createElement("span",null,a.detail),a.path&&s.default.createElement("em",null,a.path)),s.default.createElement("button",{onClick:k=>{k.stopPropagation(),dx(a)}},a.action))))),Me&&en&&s.default.createElement("div",{className:"flow-quality-panel"},s.default.createElement("div",{className:"panel-title"},"品質チェック",s.default.createElement("button",{onClick:()=>ro("improvement")},"改善点")),s.default.createElement("div",{className:"flow-quality-summary"},s.default.createElement("span",null,"合計 ",en.total),s.default.createElement("span",null,"分岐不足 ",en.counts.branch),s.default.createElement("span",null,"次工程なし ",en.counts.deadEnd),s.default.createElement("span",null,"未接続 ",en.counts.isolated),s.default.createElement("span",null,"担当未設定 ",en.counts.owner),s.default.createElement("span",null,"リスク ",en.counts.risk)),s.default.createElement("div",{className:"flow-quality-list"},en.issues.length?en.issues.slice(0,6).map((a,c)=>s.default.createElement("div",{key:`${a.type}-${a.id}-${c}`,className:"flow-quality-issue",onClick:()=>st(a.id)},s.default.createElement("div",null,s.default.createElement("b",null,a.title),s.default.createElement("span",null,a.detail)),s.default.createElement("button",{onClick:k=>{k.stopPropagation(),ux(a)}},a.action))):s.default.createElement("div",{className:"flow-quality-empty"},"大きな指摘はありません")))),Se==="detail"&&Ie&&nf&&s.default.createElement("div",{className:"panel"},s.default.createElement("div",{className:"panel-title"},"ノード詳細",s.default.createElement("button",{className:"mobile-only panel-close",title:"閉じる",onClick:Fl},"✕")),Ua&&s.default.createElement("div",{className:"mandala-editor"},s.default.createElement("div",{className:"mandala-editor-head"},s.default.createElement("div",null,s.default.createElement("b",null,"マンダラ編集"),s.default.createElement("span",null,"8項目と周辺セルをまとめて編集")),s.default.createElement("button",{onClick:Cx},"8項目を補完")),s.default.createElement("div",{className:"mandala-editor-center"},s.default.createElement("span",null,"中央"),s.default.createElement("input",{defaultValue:n.nodes.root?.text||"",onBlur:a=>{let c=a.target.value.trim();c&&c!==n.nodes.root?.text&&t({type:"UPDATE_NODE",id:"root",patch:{text:c},snapshot:!0})},onKeyDown:a=>{a.key==="Enter"&&!a.nativeEvent.isComposing&&a.currentTarget.blur()}})),s.default.createElement("div",{className:"mandala-editor-grid"},Mi.map((a,c)=>s.default.createElement("div",{key:a.id||`area-${c}`,className:"mandala-area-card"},s.default.createElement("div",{className:"mandala-area-title"},s.default.createElement("span",null,c+1),s.default.createElement("input",{className:"mandala-area-input","data-area":c,defaultValue:a.node?.text||"",placeholder:`項目${c+1}`,onFocus:()=>a.id&&st(a.id),onBlur:k=>Mx(c,k.target.value),onKeyDown:k=>{k.key==="Enter"&&!k.nativeEvent.isComposing&&k.currentTarget.blur()}})),s.default.createElement("div",{className:"mandala-cell-grid"},a.cells.map((k,N)=>s.default.createElement("input",{key:k.id||`${c}-${N}`,className:"mandala-sub-input","data-area":c,"data-cell":N,defaultValue:k.node?.text||"",placeholder:`周辺${N+1}`,onFocus:()=>k.id&&st(k.id),onBlur:D=>Nx(c,N,D.target.value),onKeyDown:D=>{D.key==="Enter"&&!D.nativeEvent.isComposing&&D.currentTarget.blur()}}))))))),Wa&&s.default.createElement("div",{className:"fishbone-editor"},s.default.createElement("div",{className:"fishbone-editor-head"},s.default.createElement("div",null,s.default.createElement("b",null,"フィッシュボーン編集"),s.default.createElement("span",null,"カテゴリ別に原因・真因・対策・検証を整理")),s.default.createElement("button",{onClick:Sx},"カテゴリ追加")),s.default.createElement("div",{className:"fishbone-result-row"},s.default.createElement("span",null,"結果"),s.default.createElement("input",{defaultValue:n.nodes.root?.text||"",onBlur:a=>{let c=a.target.value.trim();c&&c!==n.nodes.root?.text&&t({type:"UPDATE_NODE",id:"root",patch:{text:c},snapshot:!0})},onKeyDown:a=>{a.key==="Enter"&&!a.nativeEvent.isComposing&&a.currentTarget.blur()}})),s.default.createElement("div",{className:"fishbone-category-list"},zl.map((a,c)=>s.default.createElement("div",{key:a.id,className:"fishbone-category-card"},s.default.createElement("div",{className:"fishbone-category-title"},s.default.createElement("span",null,c+1),s.default.createElement("input",{className:"fishbone-category-input",defaultValue:a.node.text,onFocus:()=>st(a.id),onBlur:k=>{let N=k.target.value.trim();N&&N!==a.node.text&&t({type:"UPDATE_NODE",id:a.id,patch:{text:N},snapshot:!0})},onKeyDown:k=>{k.key==="Enter"&&!k.nativeEvent.isComposing&&k.currentTarget.blur()}}),s.default.createElement("button",{onClick:()=>$x(a.id)},"原因追加")),s.default.createElement("div",{className:"fishbone-cause-list"},a.causes.slice(0,8).map(k=>s.default.createElement("div",{key:k.id,className:"fishbone-cause-card"},s.default.createElement("div",{className:"fishbone-cause-row"},s.default.createElement("input",{className:"fishbone-cause-input",defaultValue:k.node.text,onFocus:()=>st(k.id),onBlur:N=>{let D=N.target.value.trim();D&&D!==k.node.text&&t({type:"UPDATE_NODE",id:k.id,patch:{text:D,kind:"cause"},snapshot:!0})},onKeyDown:N=>{N.key==="Enter"&&!N.nativeEvent.isComposing&&N.currentTarget.blur()}}),s.default.createElement("button",{onClick:()=>Lx(k.id)},"真因セット")),s.default.createElement("div",{className:"fishbone-detail-list"},k.details.slice(0,5).map(N=>s.default.createElement("input",{key:N.id,className:"fishbone-detail-input",defaultValue:N.node.text,onFocus:()=>st(N.id),onBlur:D=>{let z=D.target.value.trim();z&&z!==N.node.text&&t({type:"UPDATE_NODE",id:N.id,patch:{text:z},snapshot:!0})},onKeyDown:D=>{D.key==="Enter"&&!D.nativeEvent.isComposing&&D.currentTarget.blur()}})),s.default.createElement("input",{className:"fishbone-detail-input new",placeholder:"深掘りを追加",onBlur:N=>{let D=N.target.value.trim();D&&(Tx(k.id,D),N.target.value="")},onKeyDown:N=>{N.key==="Enter"&&!N.nativeEvent.isComposing&&N.currentTarget.blur()}})))),!a.causes.length&&s.default.createElement("div",{className:"fishbone-empty"},"原因を追加してください")))),!zl.length&&s.default.createElement("div",{className:"fishbone-empty"},"カテゴリを追加してください"))),o&&o!=="root"&&s.default.createElement(__mmWhy,{map:n,id:o,onSelect:st,label:"目的までの道筋:"}),s.default.createElement("label",null,"テキスト"),s.default.createElement("input",{value:Ie.text,onChange:a=>t({type:"UPDATE_NODE",id:o,patch:{text:a.target.value}}),onBlur:()=>t({type:"SNAPSHOT"})}),s.default.createElement("label",null,"種別"),s.default.createElement("select",{value:Ie.kind||"memo",onChange:a=>{if(Me&&o==="root"&&a.target.value==="decision"){ye.current("開始ノードは判断にできません。分岐は工程を選んで追加してください");return}t({type:"UPDATE_NODE",id:o,patch:{kind:a.target.value},snapshot:!0})}},Object.entries(un).map(([a,c])=>s.default.createElement("option",{key:a,value:a},c))),s.default.createElement(__mmCertaintyField,{node:Ie,id:o,dispatch:t}),Me&&s.default.createElement("div",{className:"flow-tools"},s.default.createElement("label",null,"分岐ラベル"),s.default.createElement("select",{value:Ta,onChange:a=>Zg(a.target.value)},xa.map(a=>s.default.createElement("option",{key:a||"none",value:a},a||"ラベルなし"))),s.default.createElement("div",{className:"flow-quick"},s.default.createElement("button",{onClick:()=>yi(o)},"次へ追加"),s.default.createElement("button",{onClick:()=>no(o,["はい","いいえ"])},"はい/いいえ"),s.default.createElement("button",{onClick:()=>no(o,["OK","NG"])},"OK/NG"),s.default.createElement("button",{onClick:()=>no(o,["承認","差戻し"])},"承認/差戻し")),o!=="root"&&s.default.createElement(s.default.Fragment,null,s.default.createElement("label",null,"戻り分岐 (差し戻し・やり直し)"),s.default.createElement("div",{className:"flow-return-box"},Ex.map(a=>s.default.createElement("div",{key:a.edge.id,className:"flow-return-row"},s.default.createElement("span",{className:"flow-return-name"},"↩ ",n.nodes[a.edge.from]?.text),s.default.createElement("select",{value:a.edge.trunkTo,title:"戻り先 (この区間の中間に合流します)",onChange:c=>{let k=a.options.find(N=>N.nextId===c.target.value);k&&t({type:"SET_FLOW_RETURN_TARGET",edgeId:a.edge.id,containerId:k.containerId,nextId:k.nextId})}},!a.options.some(c=>c.nextId===a.edge.trunkTo)&&s.default.createElement("option",{value:a.edge.trunkTo},"「",n.nodes[a.edge.trunkTo]?.text,"」の直前"),a.options.map(c=>s.default.createElement("option",{key:c.nextId,value:c.nextId},c.label))),s.default.createElement("button",{title:"戻りを解除して通常の分岐に戻す",onClick:()=>t({type:"REMOVE_FLOW_RETURN_BRANCH",edgeId:a.edge.id})},"解除"))),Ci.length?s.default.createElement(s.default.Fragment,null,s.default.createElement("span",{className:"flow-return-hint"},"戻り先 (選んだ区間の中間に合流します)"),s.default.createElement("select",{className:"flow-return-target",value:Ci.some(a=>a.nextId===hi)?hi:Ci[Ci.length-1].nextId,onChange:a=>qg(a.target.value)},Ci.map(a=>s.default.createElement("option",{key:a.nextId,value:a.nextId},a.label))),s.default.createElement("div",{className:"flow-quick"},["NG","差戻し","いいえ","再確認"].map(a=>s.default.createElement("button",{key:a,onClick:()=>Al(o,a,hi)},a,"で戻す"))),Tf.length>0&&s.default.createElement("div",{className:"flow-quick"},Tf.map(a=>s.default.createElement("button",{key:a,onClick:()=>ax(a,hi)},"「",n.nodes[a].text,"」を戻りにする"))),!qn(Ie)&&s.default.createElement("span",{className:"flow-return-hint"},"※ 戻り分岐を作るとこの工程は「判断」になります")):s.default.createElement("span",{className:"flow-return-hint"},"戻り先にできる工程がありません。この工程より前に2つ以上の工程を置くと作れます。"))),s.default.createElement("label",null,"ワンクリック追加"),s.default.createElement("div",{className:"flow-quick flow-kind-tools"},s.default.createElement("button",{onClick:()=>ko("decision","判断するか")},"判断"),s.default.createElement("button",{onClick:()=>ko("approval","承認判断")},"承認"),s.default.createElement("button",{onClick:()=>ko("return","差戻し対応","差戻し")},"差戻し"),s.default.createElement("button",{onClick:()=>ko("check","チェック実施")},"チェック"),s.default.createElement("button",{onClick:()=>ko("wait","待機・保留")},"待機"),s.default.createElement("button",{onClick:()=>ko("document","記録・書類化")},"記録"),s.default.createElement("button",{onClick:()=>ko("deliverable","成果物を提出")},"成果物"),s.default.createElement("button",{onClick:()=>ko("end","終了")},"終了")),s.default.createElement("label",null,"分岐補完"),s.default.createElement("div",{className:"flow-quick"},s.default.createElement("button",{onClick:()=>Cr(o,["はい","いいえ"])},"不足分 はい/いいえ"),s.default.createElement("button",{onClick:()=>Cr(o,["OK","NG"])},"不足分 OK/NG")),s.default.createElement("label",null,"部分挿入"),s.default.createElement("div",{className:"flow-quick"},s.default.createElement("button",{onClick:()=>oo("approval",o)},"承認プロセス"),s.default.createElement("button",{onClick:()=>oo("check",o)},"チェック工程"),s.default.createElement("button",{onClick:()=>oo("report",o)},"報告工程"),s.default.createElement("button",{onClick:()=>oo("incident",o)},"トラブル対応"),s.default.createElement("button",{onClick:()=>oo("parallel",o)},"並列/合流"),s.default.createElement("button",{onClick:()=>oo("merge",o)},"合流確認")),s.default.createElement("label",null,"フローから生成"),s.default.createElement("div",{className:"flow-quick outputs"},s.default.createElement("button",{onClick:()=>ro("manual")},"手順書"),s.default.createElement("button",{onClick:()=>ro("checklist")},"チェックリスト"),s.default.createElement("button",{onClick:()=>ro("todo")},"TODO"),s.default.createElement("button",{onClick:()=>ro("risk")},"リスク"),s.default.createElement("button",{onClick:()=>ro("assignee")},"担当別"),s.default.createElement("button",{onClick:()=>ro("improvement")},"改善点")),s.default.createElement("div",{className:"row"},s.default.createElement("button",{onClick:()=>{to(o),ye.current("接続先ノードを選んでください")}},"接続元にする"),s.default.createElement("button",{disabled:!eo||eo===o,onClick:()=>{Ol(eo,o),to(null)}},"ここへ接続")),eo&&n.nodes[eo]&&s.default.createElement("div",{className:"flow-connect-note"},"接続元: ",n.nodes[eo].text,s.default.createElement("button",{onClick:()=>to(null)},"解除")),(n.layout==="swimlaneH"||n.layout==="swimlaneV")&&s.default.createElement(s.default.Fragment,null,s.default.createElement("label",null,"レーン"),s.default.createElement("select",{value:Math.min(Ie.lane||0,(n.flowLanes||["担当A"]).length-1),onChange:a=>t({type:"UPDATE_NODE",id:o,patch:{lane:+a.target.value},snapshot:!0})},(n.flowLanes||["担当A","担当B","担当C"]).map((a,c)=>s.default.createElement("option",{key:c,value:c},a))),s.default.createElement("label",null,"レーン名"),s.default.createElement("input",{value:(n.flowLanes||["担当A","担当B","担当C"]).join(" / "),onChange:a=>t({type:"SET_FLOW_LANES",lanes:a.target.value.split(/[、,/／]+/).map(c=>c.trim()).filter(Boolean)}),placeholder:"担当A / 担当B / 担当C"}),s.default.createElement("div",{className:"flow-quick lane-actions"},s.default.createElement("button",{onClick:()=>t({type:"ADD_FLOW_LANE"})},"レーン追加"),s.default.createElement("button",{disabled:(n.flowLanes||["担当A"]).length<=1,onClick:()=>t({type:"DELETE_FLOW_LANE",index:Math.min(Ie.lane||0,(n.flowLanes||["担当A"]).length-1)})},"選択レーン削除"),s.default.createElement("button",{title:"担当者からレーンを作ります (担当が空のノードは「未割当」レーンへ)",onClick:()=>{t({type:"AUTO_ASSIGN_FLOW_LANES"}),ye.current("担当からレーンを自動割当しました (未設定は「未割当」レーン)")}},"担当から自動割当"),s.default.createElement("button",{title:"語彙から担当を推定してレーンを作ります (下書き。必ず内容を確認してください)",onClick:()=>{t({type:"INFER_FLOW_LANES"}),ye.current("担当を推定して割り当てました (下書きです。内容を確認してください)")}},"担当を推定"))),jn&&!nt&&s.default.createElement("div",{className:"flow-selected-edge"},s.default.createElement("label",null,"選択中の枝"),s.default.createElement("div",{className:"flow-edge-row selected"},s.default.createElement("span",null,n.nodes[jn.from]?.text||"?"," → ",n.nodes[jn.to]?.text||"?"),s.default.createElement("button",{onClick:()=>wf(jn)},"途中に工程を挿入"),s.default.createElement("button",{onClick:()=>st(jn.from)},"元へ"),s.default.createElement("button",{onClick:()=>st(jn.to)},"先へ"))),nt&&s.default.createElement("div",{className:"flow-selected-edge"},s.default.createElement("label",null,"選択中の接続"),s.default.createElement("div",{className:"flow-edge-edit-grid"},s.default.createElement("span",null,"接続元"),s.default.createElement("select",{value:nt.from,onChange:a=>t({type:"UPDATE_FLOW_EDGE",id:nt.id,patch:{from:a.target.value}})},xf.map(a=>s.default.createElement("option",{key:a.id,value:a.id,disabled:a.id===nt.to},a.label))),s.default.createElement("span",null,"接続先"),s.default.createElement("select",{value:nt.to,onChange:a=>t({type:"UPDATE_FLOW_EDGE",id:nt.id,patch:nt.returnToTrunk?{to:a.target.value,manualReturnTarget:!0}:{to:a.target.value}})},xf.map(a=>s.default.createElement("option",{key:a.id,value:a.id,disabled:a.id===nt.from},a.label)))),s.default.createElement("div",{className:"flow-edge-row selected"},s.default.createElement("span",null,n.nodes[nt.from]?.text||"?"," → ",n.nodes[nt.to]?.text||"?"),s.default.createElement("select",{value:nt.label||"",onChange:a=>t({type:"UPDATE_FLOW_EDGE",id:nt.id,patch:{label:a.target.value}})},xa.map(a=>s.default.createElement("option",{key:a||"none",value:a},a||"なし"))),s.default.createElement("button",{title:"接続を削除",onClick:()=>{t({type:"DELETE_FLOW_EDGE",id:nt.id}),yr("")}},"削除")),s.default.createElement("div",{className:"row"},s.default.createElement("button",{onClick:()=>t({type:"UPDATE_FLOW_EDGE",id:nt.id,patch:{from:nt.to,to:nt.from}})},"向きを反転"),s.default.createElement("button",{onClick:()=>Ol(nt.to,nt.from,nt.label||"")},"反対向きも追加"),s.default.createElement("button",{onClick:()=>st(nt.from)},"元へ"),s.default.createElement("button",{onClick:()=>st(nt.to)},"先へ"))),!!(n.flowEdges||[]).length&&s.default.createElement(s.default.Fragment,null,s.default.createElement("label",null,"自由接続"),s.default.createElement("div",{className:"flow-edge-list"},(n.flowEdges||[]).map(a=>s.default.createElement("div",{key:a.id,className:`flow-edge-row ${En===a.id?"selected":""}`,onClick:()=>yr(a.id)},s.default.createElement("span",null,n.nodes[a.from]?.text||"?"," → ",n.nodes[a.to]?.text||"?"),s.default.createElement("select",{value:a.label||"",onClick:c=>c.stopPropagation(),onChange:c=>t({type:"UPDATE_FLOW_EDGE",id:a.id,patch:{label:c.target.value}})},xa.map(c=>s.default.createElement("option",{key:c||"none",value:c},c||"なし"))),s.default.createElement("button",{title:"接続を削除",onClick:c=>{c.stopPropagation(),t({type:"DELETE_FLOW_EDGE",id:a.id}),En===a.id&&yr("")}},"削除")))))),s.default.createElement("label",null,"状態"),s.default.createElement("select",{value:Ie.checked?"done":Ie.status||"none",onChange:a=>t({type:"UPDATE_NODE",id:o,patch:{status:a.target.value,checked:a.target.value==="done"},snapshot:!0})},Object.entries(Pn).map(([a,c])=>s.default.createElement("option",{key:a,value:a},c))),s.default.createElement("label",{className:"row"},s.default.createElement("input",{type:"checkbox",checked:Ie.checked,onChange:a=>t({type:"UPDATE_NODE",id:o,patch:{checked:a.target.checked,status:a.target.checked?"done":Ie.status==="done"?"active":Ie.status},snapshot:!0})}),"完了"),s.default.createElement("label",null,"メモ"),s.default.createElement("textarea",{rows:4,value:Ie.memo,placeholder:"複数行メモ…",onChange:a=>t({type:"UPDATE_NODE",id:o,patch:{memo:a.target.value}}),onBlur:()=>t({type:"SNAPSHOT"})}),s.default.createElement("label",null,"URL"),s.default.createElement("div",{className:"row"},s.default.createElement("input",{value:Ie.url,placeholder:"https://…",onChange:a=>t({type:"UPDATE_NODE",id:o,patch:{url:a.target.value}}),onBlur:()=>t({type:"SNAPSHOT"})}),s.default.createElement("button",{disabled:!/^https?:\/\//.test(Ie.url||""),onClick:()=>{Mt?window.electron.openExternal(Ie.url):window.open(Ie.url,"_blank","noopener")},title:"ブラウザで開く"},"↗")),s.default.createElement("label",null,"期限"),s.default.createElement("input",{type:"date",value:Ie.dueDate,onChange:a=>t({type:"UPDATE_NODE",id:o,patch:{dueDate:a.target.value},snapshot:!0})}),s.default.createElement("label",null,"担当"),s.default.createElement("input",{value:Ie.assignee||"",placeholder:"担当者",onChange:a=>t({type:"UPDATE_NODE",id:o,patch:{assignee:a.target.value}}),onBlur:()=>t({type:"SNAPSHOT"})}),s.default.createElement("label",null,"タグ"),s.default.createElement("input",{value:Ie.tags||"",placeholder:"例: 教育 / 新店 (カンマ区切り)",onChange:a=>t({type:"UPDATE_NODE",id:o,patch:{tags:a.target.value}}),onBlur:()=>t({type:"SNAPSHOT"})}),s.default.createElement("label",null,"他の図とのつながり"),Ie.linkedMapId&&e.maps[Ie.linkedMapId]?s.default.createElement("div",{className:"row linked-map"},s.default.createElement("button",{className:"linked-jump",title:"リンク先の図を開く",onClick:()=>{t({type:"SWITCH_MAP",id:Ie.linkedMapId}),i("root"),setTimeout(ot,90)}},"🔗 ",e.maps[Ie.linkedMapId].title),s.default.createElement("button",{title:"リンクを解除 (図そのものは削除されません)",onClick:()=>t({type:"LINK_NODE_TO_MAP",id:o,mapId:""})},"解除")):s.default.createElement("div",{className:"row"},s.default.createElement("button",{onClick:()=>Fn("")},"🔀 このノードを別の図に送る")),s.default.createElement("label",null,"優先度"),s.default.createElement("div",{className:"row prio"},["high","medium","low"].map(a=>s.default.createElement("button",{key:a,className:Ie.priority===a?"active":"",style:Ie.priority===a?{borderColor:bc[a],color:bc[a]}:{},onClick:()=>t({type:"UPDATE_NODE",id:o,patch:{priority:a},snapshot:!0})},Jn[a]))),s.default.createElement("label",null,"KPI"),s.default.createElement("div",{className:"row"},s.default.createElement("input",{value:Ie.kpiCurrent||"",placeholder:"現在値",onChange:a=>t({type:"UPDATE_NODE",id:o,patch:{kpiCurrent:a.target.value}}),onBlur:()=>t({type:"SNAPSHOT"})}),s.default.createElement("input",{value:Ie.kpiTarget||"",placeholder:"目標値",onChange:a=>t({type:"UPDATE_NODE",id:o,patch:{kpiTarget:a.target.value}}),onBlur:()=>t({type:"SNAPSHOT"})})),s.default.createElement("label",null,"確認頻度"),s.default.createElement("input",{value:Ie.reviewCycle||"",placeholder:"例: 毎週月曜 / 月次",onChange:a=>t({type:"UPDATE_NODE",id:o,patch:{reviewCycle:a.target.value}}),onBlur:()=>t({type:"SNAPSHOT"})}),s.default.createElement("label",null,"文字サイズ: ",Ie.fontSize,"px"),s.default.createElement("input",{type:"range",min:10,max:28,value:Ie.fontSize,onChange:a=>t({type:"UPDATE_NODE",id:o,patch:{fontSize:+a.target.value}}),onMouseUp:()=>t({type:"SNAPSHOT"})}),s.default.createElement("label",null,"背景色"),s.default.createElement("div",{className:"row swatches"},wc.map(a=>s.default.createElement("span",{key:a||"auto",className:`swatch ${Ie.color===a?"sel":""}`,style:{background:a||"linear-gradient(135deg,#6366f1,#ec4899)"},title:a||"自動",onClick:()=>t({type:"UPDATE_NODE",id:o,patch:{color:a},snapshot:!0})}))),s.default.createElement("div",{className:"panel-actions"},s.default.createElement("button",{onClick:()=>Qo(o)},"＋ 子を追加"),s.default.createElement("button",{disabled:o==="root",onClick:()=>vi(o),className:"danger"},"🗑 削除")),s.default.createElement("div",{className:"shortcut-help"},s.default.createElement("div",{className:"panel-title"},"ショートカット"),s.default.createElement("div",null,"Tab ",s.default.createElement("span",null,"子ノード追加")),s.default.createElement("div",null,"Shift+Enter ",s.default.createElement("span",null,"兄弟ノード追加")),s.default.createElement("div",null,"Enter / F2 ",s.default.createElement("span",null,"編集")),s.default.createElement("div",null,"Delete ",s.default.createElement("span",null,"削除")),s.default.createElement("div",null,"↑↓←→ ",s.default.createElement("span",null,"ノード間移動")),s.default.createElement("div",null,"Ctrl+Z / Y ",s.default.createElement("span",null,"元に戻す / やり直す")),s.default.createElement("div",null,"Ctrl+1〜8 ",s.default.createElement("span",null,"主要レイアウト切替")),s.default.createElement("div",null,"ドラッグ&ドロップ ",s.default.createElement("span",null,"親の付け替え")))))),s.default.createElement("div",{className:"statusbar"},s.default.createElement("span",null,"ノード: ",Object.keys(n.nodes).length),s.default.createElement("span",{title:mc[$l]},hg[$l],": ",dt[n.layout]," (線の意味 = ",gc[xc(n.layout)],")"),n.sourceMapId&&e.maps[n.sourceMapId]&&s.default.createElement("button",{className:"status-link",title:"この図の送り元を開く",onClick:()=>{t({type:"SWITCH_MAP",id:n.sourceMapId}),i(n.sourceNodeId||"root"),setTimeout(ot,90)}},"↩ 送り元: ",e.maps[n.sourceMapId].title),s.default.createElement("span",null,"ズーム: ",Math.round(p.k*100),"%"),s.default.createElement("span",null,"バックアップ: ",gr.length,"件"),s.default.createElement("span",{className:"hint"},"Tab: 子追加 / Shift+Enter: 兄弟追加 / フローは次へ追加・分岐追加 / 右クリック: メニュー")),ne&&s.default.createElement("div",{className:"modal-bg",onClick:()=>V(!1)},s.default.createElement("div",{className:"modal tpl-modal",onClick:a=>a.stopPropagation()},s.default.createElement("div",{className:"tpl-head"},s.default.createElement("span",{className:"panel-title"},"📚 テンプレートから作成"),s.default.createElement("input",{placeholder:"テンプレートを検索…",value:_e,onChange:a=>te(a.target.value)})),pe!=="mine"&&s.default.createElement("div",{className:"tpl-tags","aria-label":"目的タグ"},s.default.createElement("button",{className:ae==="all"?"active":"",onClick:()=>we("all")},"目的すべて"),Qc.map(a=>s.default.createElement("button",{key:a,className:ae===a?"active":"",onClick:()=>we(a)},a," (",Yo.filter(c=>(c.tags||[]).includes(a)).length,")"))),s.default.createElement("div",{className:"tpl-layout-filters","aria-label":"フォーマット"},s.default.createElement("span",null,"フォーマット"),s.default.createElement("button",{className:ee.length?"":"active",onClick:()=>U([])},"すべて"),_0.map(a=>s.default.createElement("button",{key:a,className:ee.includes(a)?"active":"",onClick:()=>U(c=>c.includes(a)?c.filter(k=>k!==a):[...c,a])},dt[a]||a," (",Yo.filter(c=>(c.layout||"radial")===a).length,")"))),s.default.createElement("div",{className:"tpl-body"},s.default.createElement("div",{className:"tpl-cats"},s.default.createElement("button",{className:pe==="favorites"?"active":"",onClick:()=>he("favorites")},"★ お気に入り (",re.length,")"),s.default.createElement("button",{className:pe==="recent"?"active":"",onClick:()=>he("recent")},"最近使った (",se.length,")"),s.default.createElement("button",{className:pe==="all"?"active":"",onClick:()=>he("all")},"すべて (",Yo.length,")"),Xc.map(a=>s.default.createElement("button",{key:a,className:pe===a?"active":"",onClick:()=>he(a)},a," (",Yo.filter(c=>c.cat===a).length,")")),s.default.createElement("button",{className:pe==="mine"?"active":"",onClick:()=>he("mine")},"⭐ マイテンプレート (",j.length,")")),s.default.createElement("div",{className:"tpl-grid"},Mr.map(a=>{let c=ui(a),k=re.includes(c),N=Ma(a),D=tn&&ui(tn)===c;return s.default.createElement("div",{key:a.id||a.name,className:`tpl-card ${D?"previewing":""}`,tabIndex:0,onMouseEnter:()=>Z(c),onFocus:()=>Z(c),onClick:()=>Sf(a)},s.default.createElement("button",{className:`tpl-fav ${k?"active":""}`,title:k?"お気に入り解除":"お気に入りに追加",onClick:z=>{z.stopPropagation(),xe(F=>F.includes(c)?F.filter(Q=>Q!==c):[c,...F])}},"★"),s.default.createElement("div",{className:"tpl-card-head"},s.default.createElement("span",{className:"tpl-name"},a.name),s.default.createElement("span",{className:"tpl-layout"},dt[a.layout]||"放射状")),s.default.createElement("div",{className:"tpl-desc"},a.desc),s.default.createElement("div",{className:"tpl-guide"},s.default.createElement("div",null,s.default.createElement("b",null,"使う場面"),s.default.createElement("span",null,N.use)),s.default.createElement("div",null,s.default.createElement("b",null,"次の一手"),s.default.createElement("span",null,N.next))),!!a.tags?.length&&s.default.createElement("div",{className:"tpl-card-tags"},a.tags.slice(0,4).map(z=>s.default.createElement("span",{key:z,className:"tpl-tag"},z))),pe==="mine"&&s.default.createElement("div",{className:"tpl-manage"},s.default.createElement("button",{onClick:z=>{z.stopPropagation(),le({id:a.id,name:a.name||"",desc:a.desc||"",cat:a.cat||"マイテンプレート",tags:a.tags||[]})},title:"編集"},"編集"),s.default.createElement("button",{onClick:z=>{z.stopPropagation(),$f(a.id,-1)},title:"上へ"},"↑"),s.default.createElement("button",{onClick:z=>{z.stopPropagation(),$f(a.id,1)},title:"下へ"},"↓"),s.default.createElement("button",{className:"danger",onClick:z=>{z.stopPropagation(),bx(a)},title:"削除"},"削除")))}),!Mr.length&&s.default.createElement("div",{className:"tpl-empty"},"該当するテンプレートがありません")),s.default.createElement("div",{className:"tpl-preview","aria-label":"テンプレートプレビュー"},tn&&Ya&&Wn?s.default.createElement(s.default.Fragment,null,s.default.createElement("div",{className:"tpl-preview-head"},s.default.createElement("span",{className:"tpl-preview-label"},"プレビュー"),s.default.createElement("span",{className:"tpl-layout"},dt[tn.layout]||"放射状")),s.default.createElement("div",{className:"tpl-preview-name"},tn.name),s.default.createElement("div",{className:"tpl-preview-desc"},tn.desc),s.default.createElement("div",{className:"tpl-preview-stats"},s.default.createElement("span",null,"ノード ",Wn.nodeCount),s.default.createElement("span",null,"階層 ",Wn.depth),s.default.createElement("span",null,"末端 ",Wn.leafCount),Wn.flowEdgeCount>0&&s.default.createElement("span",null,"接続 ",Wn.flowEdgeCount),Wn.laneCount>0&&s.default.createElement("span",null,"レーン ",Wn.laneCount)),s.default.createElement("div",{className:"tpl-preview-section"},s.default.createElement("b",null,"主要ノード"),s.default.createElement("div",{className:"tpl-preview-nodes"},Wn.topNodes.length?Wn.topNodes.map((a,c)=>s.default.createElement("span",{key:`${a}-${c}`},a)):s.default.createElement("span",null,"中心テーマから開始"))),s.default.createElement("div",{className:"tpl-preview-section"},s.default.createElement("b",null,"使う場面"),s.default.createElement("p",null,Ya.use)),s.default.createElement("div",{className:"tpl-preview-section"},s.default.createElement("b",null,"次の一手"),s.default.createElement("p",null,Ya.next)),!!tn.tags?.length&&s.default.createElement("div",{className:"tpl-card-tags"},tn.tags.map(a=>s.default.createElement("span",{key:a,className:"tpl-tag"},a))),s.default.createElement("button",{className:"tpl-preview-apply",onClick:()=>Sf(tn)},"このテンプレートを使う")):s.default.createElement("div",{className:"tpl-empty"},"プレビューできるテンプレートがありません"))),s.default.createElement("div",{className:"panel-actions tpl-foot"},s.default.createElement("button",{onClick:kx},"⭐ 現在のマップをマイテンプレートに保存"),s.default.createElement("button",{onClick:()=>V(!1)},"閉じる")))),q&&s.default.createElement("div",{className:"modal-bg",onClick:()=>le(null)},s.default.createElement("div",{className:"modal mytpl-modal",onClick:a=>a.stopPropagation()},s.default.createElement("div",{className:"panel-title"},"マイテンプレート編集"),s.default.createElement("label",null,"名前"),s.default.createElement("input",{value:q.name,onChange:a=>le(c=>({...c,name:a.target.value}))}),s.default.createElement("label",null,"説明"),s.default.createElement("input",{value:q.desc,onChange:a=>le(c=>({...c,desc:a.target.value}))}),s.default.createElement("label",null,"カテゴリ"),s.default.createElement("select",{value:q.cat,onChange:a=>le(c=>({...c,cat:a.target.value}))},s.default.createElement("option",{value:"マイテンプレート"},"マイテンプレート"),Xc.map(a=>s.default.createElement("option",{key:a,value:a},a))),s.default.createElement("label",null,"目的タグ"),s.default.createElement("div",{className:"mytpl-tag-editor"},Qc.map(a=>{let c=(q.tags||[]).includes(a);return s.default.createElement("button",{key:a,className:c?"active":"",onClick:()=>le(k=>({...k,tags:c?(k.tags||[]).filter(N=>N!==a):[...k.tags||[],a]}))},a)})),s.default.createElement("div",{className:"panel-actions"},s.default.createElement("button",{onClick:()=>wx(q)},"保存"),s.default.createElement("button",{onClick:()=>le(null)},"キャンセル")))),Jg&&s.default.createElement("div",{className:"modal-bg",onClick:()=>Cl(!1)},s.default.createElement("div",{className:"modal backup-modal",onClick:a=>a.stopPropagation()},s.default.createElement("div",{className:"panel-title"},"バックアップ復元"),s.default.createElement("p",{className:"modal-desc"},"自動バックアップはこの端末のブラウザ/アプリ内に保存されています。重要な節目ではJSONやMarkdownでも書き出してください。"),s.default.createElement("div",{className:"backup-list"},gr.map(a=>s.default.createElement("div",{key:a.id,className:"backup-row"},s.default.createElement("div",null,s.default.createElement("b",null,a.title),s.default.createElement("span",null,new Date(a.at).toLocaleString()," / ノード ",a.count||"-")),s.default.createElement("button",{onClick:()=>cx(a)},"復元"))),!gr.length&&s.default.createElement("div",{className:"backup-empty"},"バックアップはまだありません")),s.default.createElement("div",{className:"panel-actions"},s.default.createElement("button",{disabled:!gr.length,onClick:fx},"履歴を書き出し"),s.default.createElement("button",{onClick:()=>Cl(!1)},"閉じる")))),$&&s.default.createElement("div",{className:"modal-bg",onClick:()=>H(!1)},s.default.createElement("div",{className:"modal",onClick:a=>a.stopPropagation()},s.default.createElement("div",{className:"panel-title"},"📥 テキストからマインドマップを生成"),s.default.createElement("p",{className:"modal-desc"},"テキストを入力するとマインドマップやフロー図に変換します。字下げ・箇条書き・Markdown・フロー形式に対応しています。"),s.default.createElement("div",{className:"import-tabs"},[["indent","字下げ形式"],["bullet","箇条書き"],["markdown","Markdown形式"],["flow","フロー形式"]].map(([a,c])=>s.default.createElement("button",{key:a,className:I===a?"active":"",onClick:()=>W(a)},c))),s.default.createElement("textarea",{rows:11,autoFocus:!0,placeholder:I==="markdown"?`# 中心テーマ
## トピック1
- サブトピック
- サブトピック
## トピック2`:I==="flow"?`問い合わせ受付
緊急度を確認するか
一次回答
原因を調査
解決連絡
対応完了`:I==="bullet"?`・中心テーマ
  ・トピック1
    ・サブトピック
  ・トピック2`:`中心テーマ
  トピック1
    サブトピック
  トピック2`,value:Y,onChange:a=>oe(a.target.value)}),s.default.createElement("div",{className:"panel-actions"},s.default.createElement("button",{onClick:()=>{let a=I==="flow"?J0(Y):null,c=I==="flow"?a?.nodes:Eg(I,Y);c?(t({type:"REPLACE_CURRENT",title:I==="flow"&&a.title||c.root.text,layout:I==="flow"?"flowchart":void 0,nodes:c}),H(!1),oe("")):Dl("テキストを入力してください")}},"生成する"),s.default.createElement("button",{onClick:()=>H(!1)},"キャンセル")))),vr&&s.default.createElement("div",{className:"modal-bg",onClick:()=>Ml(null)},s.default.createElement("div",{className:"modal",onClick:a=>a.stopPropagation()},s.default.createElement("div",{className:"panel-title"},"📄 ",vr.title),s.default.createElement("p",{className:"modal-desc"},"生成結果はここで編集できます。"),s.default.createElement("textarea",{rows:14,value:vr.text,onChange:a=>Ml(c=>({...c,text:a.target.value}))}),s.default.createElement("div",{className:"panel-actions"},s.default.createElement("button",{onClick:async()=>{try{await navigator.clipboard?.writeText(vr.text),Dl("コピーしました")}catch{Dl("コピーできませんでした")}}},"コピー"),s.default.createElement("button",{onClick:()=>wn(new Blob([vr.text],{type:"text/markdown;charset=utf-8"}),`${n.title||"flow"}-${vr.title}.md`)},"Markdown保存"),s.default.createElement("button",{onClick:()=>Ml(null)},"閉じる")))),bn!==null&&s.default.createElement("div",{className:"modal-bg",onClick:()=>Fn(null)},s.default.createElement("div",{className:"modal convert-modal",onClick:a=>a.stopPropagation()},bn===""?s.default.createElement(s.default.Fragment,null,s.default.createElement("h3",null,"変換・連携"),s.default.createElement("p",{className:"modal-desc"},"いまの図: ",s.default.createElement("b",null,dt[n.layout]),"（",yl[$l]," / 線の意味 = ",gc[xc(n.layout)],"）"),s.default.createElement("p",{className:"modal-desc"},"見た目が似ているかではなく、線が何を意味するかで扱いを変えます。 意味の近い図は変換し、意味の違う図はリンクでつなぎます。"),[Ct,qt].map(a=>s.default.createElement("div",{key:a,className:"convert-fam"},s.default.createElement("div",{className:"convert-fam-head"},s.default.createElement("b",null,yl[a]),s.default.createElement("span",null,mc[a])),yc(a).filter(c=>c!==n.layout).map(c=>{let k=ca(n.layout,c,dt);return s.default.createElement("div",{key:c,className:"convert-row"},s.default.createElement("span",{className:`mark ${k.level}`,title:k.levelName},k.mark),s.default.createElement("span",{className:"convert-name"},s.default.createElement("b",null,dt[c]),s.default.createElement("span",{className:"convert-note"},k.levelName,": ",k.desc)),s.default.createElement("button",{onClick:()=>Fn(c)},k.label))}))),s.default.createElement("div",{className:"panel-actions"},s.default.createElement("button",{onClick:()=>Fn(null)},"閉じる"))):fn&&s.default.createElement(s.default.Fragment,null,s.default.createElement("h3",null,fn.act.label),s.default.createElement("p",{className:"modal-desc"},dt[n.layout]," → ",s.default.createElement("b",null,dt[bn]),"　",s.default.createElement("span",{className:`mark ${fn.act.level}`},fn.act.mark)," ",fn.act.levelName),s.default.createElement("p",{className:"modal-desc"},fn.act.desc),fn.act.level===Wt.LINK&&s.default.createElement(s.default.Fragment,null,s.default.createElement("label",null,"送るノード (この配下がコピーされます)"),s.default.createElement("div",{className:"convert-target"},s.default.createElement("b",null,(n.nodes[o]||n.nodes.root).text),s.default.createElement("span",{className:"convert-note"},"変更するにはダイアログを閉じて、送りたいノードを選び直してください"))),!!fn.notes.length&&s.default.createElement(s.default.Fragment,null,s.default.createElement("label",null,"実行するとこうなります"),s.default.createElement("ul",{className:"convert-notes"},fn.notes.map((a,c)=>s.default.createElement("li",{key:c},a)))),s.default.createElement("div",{className:"panel-actions"},s.default.createElement("button",{onClick:()=>fn.act.level===Wt.LINK?rx(bn,n.nodes[o]?o:"root"):ox(bn,fn.notes)},fn.act.label),s.default.createElement("button",{onClick:()=>Fn("")},"ほかの図を見る"),s.default.createElement("button",{onClick:()=>Fn(null)},"キャンセル"))))),$a&&s.default.createElement("div",{className:"modal-bg",onClick:()=>El(null)},s.default.createElement("div",{className:"modal small",onClick:a=>a.stopPropagation()},s.default.createElement("p",null,$a.message),s.default.createElement("div",{className:"panel-actions"},s.default.createElement("button",{className:"danger",onClick:()=>{$a.onOk(),El(null)}},"削除"),s.default.createElement("button",{onClick:()=>El(null)},"キャンセル")))),s.default.createElement("input",{ref:df,type:"file",accept:".mindmap,.json",style:{display:"none"},onChange:a=>{let c=a.target.files?.[0];if(!c)return;let k=new FileReader;k.onload=()=>Fa(String(k.result)),k.readAsText(c),a.target.value=""}}))}var i1=`
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body, #root { height: 100%; }
body { font-family: 'Hiragino Sans', 'Yu Gothic UI', 'Yu Gothic', Meiryo, sans-serif; }

.app {
  --bg: #f8fafc; --panel: #ffffff; --border: #e2e8f0; --text: #1e293b;
  --muted: #64748b; --node-fill: #ffffff; --node-text: #1e293b;
  --logic-node-fill: #ffffff; --logic-node-text: #111827;
  --hover: #eef2ff; --grid-dot: #cbd5e1; --input-bg: #ffffff;
  --fb-spine: #475569; --lane-fill: rgba(241,245,249,.78); --lane-alt: rgba(224,242,254,.48);
  display: flex; flex-direction: column; height: 100vh; height: 100dvh;
  background: var(--bg); color: var(--text);
}
.app.dark {
  --bg: #0f172a; --panel: #1e293b; --border: #334155; --text: #e2e8f0;
  --muted: #94a3b8; --node-fill: #1e293b; --node-text: #e2e8f0;
  --logic-node-fill: #ffffff; --logic-node-text: #111827;
  --hover: #312e81; --grid-dot: #334155; --input-bg: #0f172a;
  --fb-spine: #94a3b8; --lane-fill: rgba(15,23,42,.78); --lane-alt: rgba(30,41,59,.78);
}

.toolbar {
  display: flex; align-items: center; gap: 5px; flex-wrap: wrap;
  padding: 7px 10px; background: var(--panel); border-bottom: 1px solid var(--border);
}
.toolbar button, .toolbar select {
  padding: 5px 9px; border: 1px solid var(--border); border-radius: 8px;
  background: var(--panel); color: var(--text); font-size: 12.5px; cursor: pointer;
}
.toolbar button:hover:not(:disabled) { background: var(--hover); border-color: #6366f1; }
.toolbar button:disabled { opacity: .4; cursor: default; }
.toolbar button.active { background: #6366f1; color: #fff; border-color: #6366f1; }
.toolbar .sep { width: 1px; height: 22px; background: var(--border); margin: 0 3px; }
.map-select { max-width: 150px; }
.title-input {
  padding: 5px 9px; border: 1px solid transparent; border-radius: 8px;
  font-size: 13.5px; font-weight: 600; width: 150px; background: transparent; color: var(--text);
}
.title-input:hover, .title-input:focus { border-color: var(--border); background: var(--input-bg); outline: none; }
.linestyle { display: inline-flex; border: 1px solid var(--border); border-radius: 8px; overflow: hidden; }
.linestyle button { border: 0 !important; border-radius: 0 !important; }
.saved-at { font-size: 11px; color: #10b981; margin-left: 4px; white-space: nowrap; }
.app-version { font-size: 10.5px; color: var(--muted); margin-left: 4px; white-space: nowrap; flex: 0 0 auto; }
.edge-path { cursor: pointer; pointer-events: stroke; }
.edge-path.selected { filter: drop-shadow(0 0 4px rgba(14,165,233,.55)); }
.edge-label rect { fill: var(--panel); stroke: var(--border); stroke-width: 1; }
.edge-label text { fill: var(--text); pointer-events: none; }
.flow-drag-preview { pointer-events: none; }
.flow-connect-handle { cursor: crosshair; }
.flow-connect-handle circle {
  fill: #0ea5e9; stroke: var(--panel); stroke-width: 2;
  filter: drop-shadow(0 1px 3px rgba(2, 6, 23, .28));
}
.flow-connect-handle path {
  fill: none; stroke: #fff; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;
}

.main { flex: 1; display: flex; min-height: 0; position: relative; }
.mobile-only { display: none !important; }

/* アウトライン行のアクション (＋/🗑)。ホバー時と選択行に表示 */
.ol-actions { margin-left: auto; display: none; gap: 2px; flex: 0 0 auto; }
.ol-row:hover .ol-actions, .ol-row.sel .ol-actions { display: inline-flex; }
.ol-actions button {
  border: none; background: transparent; cursor: pointer;
  font-size: 12px; padding: 1px 5px; border-radius: 6px; color: var(--muted);
}
.ol-actions button:hover { background: var(--hover); }
.ol-actions button.danger:hover { color: #ef4444; }

/* パネル右上の閉じる */
.panel-close { float: right; border: none; background: transparent; cursor: pointer; color: var(--muted); font-size: 14px; }

/* スマホ用フローティングボタン */
.fabs {
  position: absolute; right: 14px; bottom: calc(14px + env(safe-area-inset-bottom));
  display: none; flex-direction: column; gap: 10px; z-index: 20;
}
.fab {
  width: 48px; height: 48px; border-radius: 50%;
  border: 1px solid var(--border); background: var(--panel); color: var(--text);
  font-size: 20px; box-shadow: 0 3px 12px rgba(0, 0, 0, 0.22); cursor: pointer;
}
.fab.active { background: #6366f1; color: #fff; border-color: #6366f1; }
.flow-mobile-bar {
  position: absolute; left: 50%; bottom: calc(16px + env(safe-area-inset-bottom));
  transform: translateX(-50%); display: none; gap: 6px; z-index: 21;
  max-width: calc(100vw - 86px); overflow-x: auto; padding: 6px;
  background: color-mix(in srgb, var(--panel) 92%, transparent);
  border: 1px solid var(--border); border-radius: 10px;
  box-shadow: 0 6px 20px rgba(2,6,23,.25);
}
.flow-mobile-bar button {
  flex: 0 0 auto; border: 1px solid var(--border); border-radius: 8px;
  background: var(--panel); color: var(--text); padding: 8px 10px; font-size: 12px;
}

.outline {
  width: 220px; background: var(--panel); border-right: 1px solid var(--border);
  display: flex; flex-direction: column; min-height: 0;
}
.ol-head { display: flex; align-items: center; gap: 4px; padding: 10px 10px 6px; }
.ol-head .panel-title { flex: 1; margin: 0; }
.ol-head button {
  border: 1px solid var(--border); background: var(--panel); color: var(--text);
  border-radius: 6px; padding: 2px 7px; cursor: pointer; font-size: 12px;
}
.ol-head button:hover { background: var(--hover); }
.ol-search {
  margin: 0 10px 8px; padding: 5px 8px; border: 1px solid var(--border);
  border-radius: 8px; font-size: 12px; background: var(--input-bg); color: var(--text);
}
.ol-body { flex: 1; overflow: auto; padding-bottom: 8px; }
.ol-row {
  display: flex; align-items: center; gap: 5px; padding: 3px 8px;
  font-size: 12.5px; cursor: pointer; border-radius: 6px; margin: 0 4px;
}
.ol-row:hover { background: var(--hover); }
.ol-row.sel { background: var(--hover); outline: 1px solid #6366f1; }
.ol-arrow { width: 14px; color: var(--muted); cursor: pointer; flex-shrink: 0; }
.ol-arrow-empty { width: 14px; flex-shrink: 0; }
.ol-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
.ol-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ol-text.done { text-decoration: line-through; opacity: .55; }
.ol-foot {
  padding: 7px 12px; border-top: 1px solid var(--border);
  font-size: 11px; color: var(--muted);
}

.canvas { flex: 1; position: relative; overflow: hidden; }
.board {
  width: 100%; height: 100%; display: block; touch-action: none;
  background: var(--bg);
  -webkit-user-select: none; user-select: none; -webkit-touch-callout: none;
}

/* ======= スマホ / タブレット (iPhone最適化) ======= */
@media (max-width: 768px) {
  .mobile-only { display: inline-block !important; }
  .fabs { display: flex; }
  .statusbar { display: none; }
  .app:has(.right-stack) .fabs { bottom: calc(min(68dvh, 560px) + 14px + env(safe-area-inset-bottom)); }
  .flow-mobile-bar { display: flex; }
  .app:has(.right-stack) .flow-mobile-bar { display: none; }
  /* タッチではホバーが無いので、選択行にアクションを常時表示 (タップ=選択→表示) */
  .ol-row.sel .ol-actions { display: inline-flex; }
  .ol-actions button { font-size: 15px; padding: 4px 8px; }
  .toolbar {
    flex-wrap: nowrap; overflow-x: auto; -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }
  .toolbar::-webkit-scrollbar { display: none; }
  .toolbar button, .toolbar select {
    flex: 0 0 auto; padding: 9px 12px; font-size: 14px;
  }
  .map-select { max-width: 110px; }
  .title-input { max-width: 110px; }
  /* アウトラインは左からのオーバーレイ */
  .outline {
    position: absolute; left: 0; top: 0; bottom: 0; z-index: 30;
    width: min(80vw, 300px);
    box-shadow: 4px 0 20px rgba(0, 0, 0, 0.25);
  }
  /* 詳細パネルは下からのシート */
  .right-stack {
    position: absolute; left: 0; right: 0; bottom: 0; top: auto; z-index: 25;
    width: auto !important; height: min(68dvh, 560px); max-height: 68dvh; overflow: hidden;
    border-left: none; border-top: 1px solid var(--border);
    border-radius: 16px 16px 0 0; box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.25);
  }
  .panel, .exec-panel {
    position: static; left: auto; right: auto; bottom: auto; top: auto; z-index: auto;
    width: auto !important; max-height: none; overflow-y: auto;
    border-left: none; border-top: 1px solid var(--border);
    box-shadow: none;
    padding-bottom: calc(16px + env(safe-area-inset-bottom));
  }
  .right-stack .panel, .right-stack .exec-panel { width: auto !important; flex: 1; min-height: 0; }
  .right-tabs {
    position: sticky; top: 0; z-index: 2; grid-template-columns: repeat(4, minmax(72px, 1fr));
    overflow-x: auto; padding: 10px 10px 8px; gap: 6px;
  }
  .right-tabs button {
    min-height: 42px; padding: 7px 6px; font-size: 12px; flex-direction: column; gap: 2px;
  }
  .right-tabs button span { min-width: 18px; height: 18px; line-height: 18px; font-size: 10px; }
  .review-panel, .map-diagnosis-panel, .action-readiness-panel, .flow-quality-panel, .template-start-panel {
    max-height: none; overflow-y: auto; flex: 1; min-height: 0;
  }
  .exec-focus-item, .action-readiness-issue, .flow-quality-issue {
    min-height: 42px;
  }
  .exec-tabs button, .exec-bulk button, .weekly-review-head button, .weekly-review-carry button,
  .action-readiness-issue button, .flow-quality-issue button, .template-start-actions button {
    min-height: 34px;
  }
  .panel input, .panel textarea, .panel select { font-size: 16px; } /* iOSの自動ズーム防止 */
  .ctx-menu button { padding: 11px 16px; font-size: 14px; }
  .toast { bottom: calc(16px + env(safe-area-inset-bottom)); }
}
.node { cursor: grab; }
.node:active { cursor: grabbing; }
.collapse-badge { cursor: pointer; }
.node-edit {
  width: 100%; height: 28px; border: 2px solid #0ea5e9; border-radius: 6px;
  padding: 0 6px; font-size: 13px; font-family: inherit; outline: none;
  background: var(--input-bg); color: var(--text);
}

.ctx-menu {
  position: absolute; z-index: 40; background: var(--panel); border: 1px solid var(--border);
  border-radius: 10px; box-shadow: 0 10px 30px rgba(2,6,23,.25); padding: 4px; min-width: 200px;
}
.ctx-menu button {
  display: block; width: 100%; text-align: left; padding: 7px 10px; color: var(--text);
  border: 0; background: none; font-size: 12.5px; border-radius: 6px; cursor: pointer;
}
.ctx-menu button:hover:not(:disabled) { background: var(--hover); }
.ctx-menu button:disabled { opacity: .4; }
.ctx-colors { display: flex; gap: 5px; padding: 7px 10px; border-top: 1px solid var(--border); margin-top: 3px; }

.swatch {
  width: 18px; height: 18px; border-radius: 50%; cursor: pointer;
  border: 2px solid var(--panel); box-shadow: 0 0 0 1px var(--border); display: inline-block;
}
.swatch:hover { transform: scale(1.15); }
.swatch.sel { box-shadow: 0 0 0 2px #0ea5e9; }

.search-panel {
  position: absolute; top: 12px; right: 12px; z-index: 30; width: 260px;
  background: var(--panel); border: 1px solid var(--border); border-radius: 12px;
  box-shadow: 0 10px 30px rgba(2,6,23,.2); padding: 10px;
}
.search-panel input {
  width: 100%; padding: 7px 10px; border: 1px solid var(--border); border-radius: 8px;
  font-size: 13px; background: var(--input-bg); color: var(--text);
}
.search-info { font-size: 11px; color: var(--muted); margin: 6px 2px; }
.search-filters {
  display: grid; grid-template-columns: 1fr 1fr; gap: 5px; margin: 7px 0;
}
.search-filters select, .search-filters button {
  min-width: 0; border: 1px solid var(--border); border-radius: 7px;
  background: var(--input-bg); color: var(--text); padding: 5px 6px; font-size: 11px;
}
.search-filters button {
  background: var(--panel); cursor: pointer;
}
.search-filters button:hover:not(:disabled) { background: var(--hover); border-color: #6366f1; }
.search-filters button:disabled { opacity: .45; cursor: default; }
.search-results { max-height: 240px; overflow: auto; }
.search-hit { padding: 6px 8px; font-size: 12.5px; border-radius: 6px; cursor: pointer; color: var(--text); }
.search-hit:hover { background: var(--hover); }

.right-stack {
  width: 270px; background: var(--panel); border-left: 1px solid var(--border);
  display: flex; flex-direction: column; min-height: 0; overflow: hidden;
}
.right-tabs {
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)) 32px; gap: 4px;
  padding: 8px; border-bottom: 1px solid var(--border); background: var(--panel);
  flex-shrink: 0;
}
.right-tabs button {
  min-width: 0; border: 1px solid var(--border); border-radius: 8px; background: var(--panel);
  color: var(--text); cursor: pointer; font-size: 11px; padding: 5px 3px;
  display: flex; align-items: center; justify-content: center; gap: 3px;
}
.right-tabs button.active { background: #6366f1; color: #fff; border-color: #6366f1; }
.right-tabs .right-tabs-close {
  font-size: 14px; font-weight: 700; color: var(--muted); padding: 5px 0;
}
.right-tabs .right-tabs-close:hover { background: var(--hover); border-color: #6366f1; color: var(--text); }
.right-tabs button span {
  min-width: 15px; height: 15px; border-radius: 999px; padding: 0 4px;
  background: var(--hover); color: var(--muted); font-size: 9.5px; line-height: 15px;
}
.right-tabs button.active span { background: rgba(255,255,255,.22); color: #fff; }
.right-stack .panel {
  width: auto; border-left: 0; border-top: 1px solid var(--border);
}
.exec-panel {
  background: var(--panel); padding: 12px; border-bottom: 1px solid var(--border);
  display: flex; flex-direction: column; min-height: 0; flex: 1;
}
.exec-panel .panel-title { display: flex; align-items: center; justify-content: space-between; }
.exec-panel .panel-title button {
  border: 0; background: transparent; color: var(--muted); cursor: pointer;
}
.exec-summary { display: flex; flex-wrap: wrap; gap: 6px; font-size: 11px; color: var(--muted); margin-bottom: 8px; }
.exec-summary span { background: var(--hover); border-radius: 999px; padding: 3px 8px; }
.exec-focus {
  border: 1px solid var(--border); border-radius: 8px; background: var(--input-bg);
  padding: 7px; margin-bottom: 8px; display: flex; flex-direction: column; gap: 6px;
}
.exec-focus-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
.exec-focus-head b { color: var(--text); font-size: 12px; }
.exec-focus-head span { color: var(--muted); font-size: 11px; }
.exec-focus-head button, .exec-focus-chips button, .exec-focus-item button {
  border: 1px solid var(--border); border-radius: 7px; background: var(--panel);
  color: var(--text); cursor: pointer; font-size: 10.5px; padding: 3px 7px;
}
.exec-focus-chips { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; }
.exec-focus-chips button.danger { color: #ef4444; border-color: rgba(239,68,68,.45); background: rgba(239,68,68,.1); }
.exec-focus-chips button.today { color: #0284c7; border-color: rgba(14,165,233,.45); background: rgba(14,165,233,.1); }
.exec-focus-list { display: flex; flex-direction: column; gap: 4px; }
.exec-focus-item {
  display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 5px; align-items: center;
  padding: 4px 5px; border-radius: 7px; background: var(--panel); border: 1px solid var(--border);
  cursor: pointer;
}
.exec-focus-item:hover { border-color: #6366f1; }
.exec-focus-item span {
  color: var(--muted); background: var(--hover); border-radius: 999px; padding: 2px 5px;
  font-size: 10px; white-space: nowrap;
}
.exec-focus-item.overdue span { color: #ef4444; background: rgba(239,68,68,.12); }
.exec-focus-item.today span { color: #0284c7; background: rgba(14,165,233,.12); }
.exec-focus-item b {
  min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  color: var(--text); font-size: 11px; font-weight: 600;
}
.exec-focus-empty { color: var(--muted); font-size: 11px; padding: 3px 2px; }
.weekly-review {
  border: 1px solid var(--border); border-radius: 8px; background: var(--panel);
  padding: 7px; margin-bottom: 8px; display: flex; flex-direction: column; gap: 6px;
}
.weekly-review-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
.weekly-review-head b { color: var(--text); font-size: 12px; }
.weekly-review-head div { display: flex; gap: 4px; flex-wrap: wrap; justify-content: flex-end; }
.weekly-review-head button, .weekly-review-carry button {
  border: 1px solid var(--border); border-radius: 7px; background: var(--panel);
  color: var(--text); cursor: pointer; font-size: 10.5px; padding: 3px 7px;
}
.weekly-review-stats { display: flex; flex-wrap: wrap; gap: 4px; }
.weekly-review-stats span {
  color: var(--muted); background: var(--hover); border-radius: 999px; padding: 2px 6px;
  font-size: 10.5px;
}
.weekly-review-prompts { display: flex; flex-direction: column; gap: 3px; }
.weekly-review-prompts span {
  color: var(--muted); font-size: 10.5px; line-height: 1.35;
  border-left: 2px solid #14b8a6; padding-left: 6px;
}
.weekly-review-carry { display: flex; flex-direction: column; gap: 4px; }
.weekly-review-carry b { color: var(--text); font-size: 10.5px; }
.weekly-review-carry-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px; }
.weekly-review-carry button {
  text-align: left; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.weekly-review-carry-row button:last-child { text-align: center; color: #4f46e5; }
.review-panel {
  flex: 1; min-height: 0; overflow-y: auto; padding: 12px; background: var(--panel);
}
.review-panel .weekly-review { margin-bottom: 0; }
.exec-tabs {
  display: flex; gap: 5px; overflow-x: auto; padding-bottom: 7px; margin-bottom: 7px;
  scrollbar-width: none;
}
.exec-tabs::-webkit-scrollbar { display: none; }
.exec-tabs button {
  flex: 0 0 auto; border: 1px solid var(--border); background: var(--panel);
  color: var(--text); border-radius: 999px; padding: 4px 9px; font-size: 11px; cursor: pointer;
}
.exec-tabs button.active {
  background: #6366f1; color: #fff; border-color: #6366f1;
}
.exec-bulk {
  display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 5px;
  margin-bottom: 7px;
}
.exec-bulk input, .exec-bulk select {
  min-width: 0; padding: 5px 7px; border: 1px solid var(--border); border-radius: 7px;
  background: var(--input-bg); color: var(--text); font-size: 11.5px;
}
.exec-bulk button {
  grid-column: 1 / -1; border: 1px solid var(--border); border-radius: 7px;
  background: var(--panel); color: var(--text); padding: 5px 7px; cursor: pointer; font-size: 11.5px;
}
.exec-bulk button:hover:not(:disabled) { background: var(--hover); border-color: #6366f1; }
.exec-bulk button:disabled { opacity: .45; cursor: default; }
.exec-list { overflow-y: auto; display: flex; flex-direction: column; gap: 6px; }
.exec-group { display: flex; flex-direction: column; gap: 6px; }
.exec-group-title {
  display: flex; justify-content: space-between; align-items: center;
  font-size: 11px; font-weight: 700; color: var(--muted); padding: 2px 2px 0;
}
.exec-group-title span {
  font-weight: 600; background: var(--hover); border-radius: 999px; padding: 1px 7px;
}
.exec-item {
  display: flex; gap: 8px; align-items: flex-start; padding: 7px;
  border: 1px solid var(--border); border-radius: 8px; cursor: pointer; background: var(--node-fill);
}
.exec-item:hover { border-color: #6366f1; }
.exec-item.high { border-left: 4px solid #ef4444; }
.exec-item.medium { border-left: 4px solid #f59e0b; }
.exec-item.low { border-left: 4px solid #3b82f6; }
.exec-item.overdue { background: rgba(239,68,68,.06); }
.exec-item.today { background: rgba(14,165,233,.07); }
.exec-item > button {
  width: 22px; height: 22px; border-radius: 50%; border: 1px solid var(--border);
  background: var(--panel); color: var(--muted); cursor: pointer; flex: 0 0 auto;
}
.exec-main { min-width: 0; }
.exec-title { font-size: 12px; color: var(--text); line-height: 1.35; }
.exec-kind {
  display: inline-block; margin-right: 5px; color: #6366f1; font-weight: 700;
}
.exec-meta { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 4px; }
.exec-meta span {
  font-size: 10.5px; color: var(--muted); background: var(--hover);
  border-radius: 999px; padding: 2px 6px;
}
.exec-meta span.danger { color: #ef4444; background: rgba(239,68,68,.12); font-weight: 700; }
.exec-meta span.today { color: #0284c7; background: rgba(14,165,233,.12); font-weight: 700; }
.exec-empty { color: var(--muted); font-size: 12px; padding: 8px; }
.due-board {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(170px, 1fr);
  gap: 8px;
  overflow-x: auto;
  overflow-y: hidden;
  padding-bottom: 4px;
}
.due-column {
  min-height: 220px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--input-bg);
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.due-column.overdue { border-color: rgba(239,68,68,.45); }
.due-column.today { border-color: rgba(14,165,233,.45); }
.due-column-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 7px 8px;
  border-bottom: 1px solid var(--border);
  font-size: 11.5px;
  color: var(--text);
}
.due-column-head span {
  flex: 0 0 auto;
  color: var(--muted);
  background: var(--hover);
  border-radius: 999px;
  padding: 1px 7px;
}
.due-column-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 7px;
  overflow-y: auto;
  min-height: 0;
}
.due-card {
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--node-fill);
  padding: 7px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.due-card:hover { border-color: #6366f1; }
.due-card.high { border-left: 4px solid #ef4444; }
.due-card.medium { border-left: 4px solid #f59e0b; }
.due-card.low { border-left: 4px solid #3b82f6; }
.due-card.overdue { background: rgba(239,68,68,.06); }
.due-card.today { background: rgba(14,165,233,.07); }
.due-card-title { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.due-card-title span {
  align-self: flex-start;
  font-size: 9.5px;
  color: #0ea5e9;
  border: 1px solid rgba(14,165,233,.35);
  border-radius: 999px;
  padding: 1px 5px;
}
.due-card-title b {
  color: var(--text);
  font-size: 11.5px;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.due-card-actions {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  gap: 5px;
}
.due-card-actions input, .due-card-actions button {
  min-width: 0;
  border: 1px solid var(--border);
  border-radius: 7px;
  background: var(--panel);
  color: var(--text);
  font-size: 10.5px;
  padding: 4px 5px;
}
.due-card-actions button { cursor: pointer; white-space: nowrap; }
.due-card-actions button:hover { background: var(--hover); border-color: #0ea5e9; }
.due-empty {
  color: var(--muted);
  font-size: 11px;
  text-align: center;
  padding: 12px 4px;
  border: 1px dashed var(--border);
  border-radius: 8px;
}
.kanban-board {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(170px, 1fr);
  gap: 8px;
  overflow-x: auto;
  overflow-y: hidden;
  padding-bottom: 4px;
}
.kanban-column {
  min-height: 220px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--input-bg);
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.kanban-column-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 7px 8px;
  border-bottom: 1px solid var(--border);
  font-size: 11.5px;
  color: var(--text);
}
.kanban-column-head span {
  flex: 0 0 auto;
  color: var(--muted);
  background: var(--hover);
  border-radius: 999px;
  padding: 1px 7px;
}
.kanban-column-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 7px;
  overflow-y: auto;
  min-height: 0;
}
.kanban-card {
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--node-fill);
  padding: 7px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.kanban-card:hover { border-color: #6366f1; }
.kanban-card.high { border-left: 4px solid #ef4444; }
.kanban-card.medium { border-left: 4px solid #f59e0b; }
.kanban-card.low { border-left: 4px solid #3b82f6; }
.kanban-card.overdue { background: rgba(239,68,68,.06); }
.kanban-card.today { background: rgba(14,165,233,.07); }
.kanban-card-title { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.kanban-card-title span {
  align-self: flex-start;
  font-size: 9.5px;
  color: #6366f1;
  border: 1px solid rgba(99,102,241,.35);
  border-radius: 999px;
  padding: 1px 5px;
}
.kanban-card-title b {
  color: var(--text);
  font-size: 11.5px;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.kanban-card-actions { display: grid; grid-template-columns: minmax(0, 1fr) 28px; gap: 5px; }
.kanban-card-actions select, .kanban-card-actions button {
  min-width: 0;
  border: 1px solid var(--border);
  border-radius: 7px;
  background: var(--panel);
  color: var(--text);
  font-size: 10.5px;
  padding: 4px 5px;
}
.kanban-card-actions button { cursor: pointer; font-weight: 700; }
.kanban-card-actions button:hover { background: var(--hover); border-color: #6366f1; }
.kanban-empty {
  color: var(--muted);
  font-size: 11px;
  text-align: center;
  padding: 12px 4px;
  border: 1px dashed var(--border);
  border-radius: 8px;
}
.flow-quality-panel {
  background: var(--panel); padding: 10px 12px; border-bottom: 1px solid var(--border);
  display: flex; flex-direction: column; gap: 7px; max-height: 28vh; min-height: 130px;
}
.flow-quality-panel .panel-title {
  display: flex; align-items: center; justify-content: space-between; margin: 0;
}
.flow-quality-panel .panel-title button {
  border: 1px solid var(--border); border-radius: 7px; background: var(--panel);
  color: var(--text); padding: 4px 8px; font-size: 11px; cursor: pointer;
}
.flow-quality-summary { display: flex; flex-wrap: wrap; gap: 5px; }
.flow-quality-summary span {
  font-size: 10.5px; color: var(--muted); background: var(--hover);
  border-radius: 999px; padding: 2px 6px;
}
.flow-quality-list { overflow-y: auto; display: flex; flex-direction: column; gap: 5px; }
.flow-quality-issue {
  display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 6px; align-items: center;
  border: 1px solid var(--border); background: var(--node-fill);
  color: var(--text); border-radius: 7px; padding: 6px 7px; cursor: pointer;
}
.flow-quality-issue:hover { border-color: #0ea5e9; }
.flow-quality-issue b {
  display: block; font-size: 11.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.flow-quality-issue span, .flow-quality-empty {
  display: block; font-size: 10.5px; color: var(--muted); margin-top: 2px;
}
.flow-quality-issue button {
  border: 1px solid var(--border); border-radius: 7px; background: var(--panel);
  color: var(--text); padding: 4px 7px; font-size: 10.5px; cursor: pointer; white-space: nowrap;
}
.flow-quality-issue button:hover { background: var(--hover); border-color: #0ea5e9; }

.map-diagnosis-panel {
  background: var(--panel); padding: 10px 12px; border-bottom: 1px solid var(--border);
  display: flex; flex-direction: column; gap: 7px; flex-shrink: 0;
}
.map-diagnosis-panel .panel-title {
  display: flex; align-items: center; justify-content: space-between; margin: 0;
}
.map-diagnosis-panel .panel-title button {
  border: 1px solid var(--border); border-radius: 7px; background: var(--panel);
  color: var(--text); padding: 4px 8px; font-size: 11px; cursor: pointer;
}
.map-diagnosis-stage {
  font-size: 13px; font-weight: 800; color: var(--text);
  border-left: 4px solid #6366f1; padding-left: 8px;
}
.map-diagnosis-panel.warn .map-diagnosis-stage { border-left-color: #f59e0b; }
.map-diagnosis-panel.danger .map-diagnosis-stage { border-left-color: #ef4444; }
.map-diagnosis-panel.good .map-diagnosis-stage { border-left-color: #14b8a6; }
.map-diagnosis-panel p { margin: 0; color: var(--muted); font-size: 11.5px; line-height: 1.5; }
.map-diagnosis-metrics, .map-diagnosis-suggestions {
  display: flex; flex-wrap: wrap; gap: 5px;
}
.map-diagnosis-metrics span {
  font-size: 10.5px; color: var(--muted); background: var(--hover);
  border-radius: 999px; padding: 2px 6px;
}
.map-diagnosis-suggestions span {
  font-size: 10.5px; color: #4f46e5; background: rgba(99,102,241,.09);
  border: 1px solid rgba(99,102,241,.18); border-radius: 7px; padding: 4px 6px;
}
.dark .map-diagnosis-suggestions span { color: #c7d2fe; background: rgba(99,102,241,.14); }

.action-readiness-panel {
  background: var(--panel); padding: 10px 12px; border-bottom: 1px solid var(--border);
  display: flex; flex-direction: column; gap: 7px; max-height: 34vh; min-height: 130px;
}
.action-readiness-panel .panel-title {
  display: flex; align-items: center; justify-content: space-between; margin: 0;
}
.action-readiness-panel .panel-title button {
  border: 1px solid var(--border); border-radius: 7px; background: var(--panel);
  color: var(--text); padding: 4px 8px; font-size: 11px; cursor: pointer;
}
.action-readiness-summary { display: flex; flex-wrap: wrap; gap: 5px; }
.action-readiness-summary span {
  font-size: 10.5px; color: var(--muted); background: var(--hover);
  border-radius: 999px; padding: 2px 6px;
}
.action-readiness-list { overflow-y: auto; display: flex; flex-direction: column; gap: 5px; }
.action-readiness-issue {
  display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 6px; align-items: center;
  border: 1px solid var(--border); background: var(--node-fill);
  color: var(--text); border-radius: 7px; padding: 6px 7px; cursor: pointer;
}
.action-readiness-issue:hover { border-color: #6366f1; }
.action-readiness-issue.candidate { border-left: 4px solid #0ea5e9; }
.action-readiness-issue.noDue { border-left: 4px solid #f59e0b; }
.action-readiness-issue.noAssignee { border-left: 4px solid #8b5cf6; }
.action-readiness-issue b {
  display: block; font-size: 11.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.action-readiness-issue span {
  display: block; font-size: 10.5px; color: var(--muted); margin-top: 2px;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.action-readiness-issue em {
  display: block; font-size: 10px; color: var(--muted); font-style: normal; margin-top: 2px;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.action-readiness-issue button {
  border: 1px solid var(--border); border-radius: 7px; background: var(--panel);
  color: var(--text); padding: 4px 7px; font-size: 10.5px; cursor: pointer; white-space: nowrap;
}
.action-readiness-issue button:hover { background: var(--hover); border-color: #6366f1; }

.template-start-panel {
  background: var(--panel); border-bottom: 1px solid var(--border); padding: 12px;
  overflow: auto; flex-shrink: 0; max-height: 38vh;
}
.template-start-panel .panel-title {
  display: flex; align-items: center; justify-content: space-between; margin: 0 0 8px;
}
.template-start-panel .panel-title button {
  border: 0; background: none; color: var(--muted); cursor: pointer;
}
.template-start-name {
  display: flex; flex-direction: column; gap: 3px;
}
.template-start-name b { font-size: 13px; color: var(--text); }
.template-start-name span { font-size: 11px; color: var(--muted); }
.template-start-guide { display: flex; flex-direction: column; gap: 7px; margin-top: 10px; }
.template-start-guide div {
  border-left: 2px solid #6366f1; padding: 6px 8px; background: rgba(99,102,241,.07);
  border-radius: 0 7px 7px 0;
}
.template-start-guide b { display: block; color: #4f46e5; font-size: 11px; margin-bottom: 2px; }
.template-start-guide p { margin: 0; color: var(--muted); font-size: 11.5px; line-height: 1.5; }
.template-start-steps {
  margin: 10px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 6px;
  counter-reset: start-step;
}
.template-start-steps li {
  counter-increment: start-step; position: relative; padding: 6px 8px 6px 30px;
  border: 1px solid var(--border); border-radius: 7px; background: var(--input-bg);
  color: var(--text); font-size: 11.5px; line-height: 1.4;
}
.template-start-steps li::before {
  content: counter(start-step); position: absolute; left: 8px; top: 6px; width: 16px; height: 16px;
  border-radius: 50%; background: #6366f1; color: #fff; font-size: 10px; line-height: 16px; text-align: center;
}
.template-start-extra {
  display: grid; grid-template-columns: 1fr; gap: 8px; margin-top: 10px;
}
.template-start-extra div {
  border: 1px solid var(--border); border-radius: 8px; background: var(--input-bg);
  padding: 8px; display: flex; flex-direction: column; gap: 5px;
}
.template-start-extra b { color: var(--text); font-size: 11.5px; }
.template-start-extra span {
  color: var(--muted); font-size: 11px; line-height: 1.4; padding-left: 10px; position: relative;
}
.template-start-extra span::before {
  content: ""; position: absolute; left: 0; top: .65em; width: 4px; height: 4px;
  border-radius: 50%; background: #6366f1;
}
.template-start-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 10px; }
.template-start-actions button {
  border: 1px solid var(--border); background: var(--panel); color: var(--text);
  border-radius: 8px; padding: 7px 8px; cursor: pointer; font-size: 12px;
}
.template-start-actions button:hover { background: var(--hover); border-color: #6366f1; }
.dark .template-start-guide div { background: rgba(99,102,241,.14); }
.dark .template-start-guide b { color: #a5b4fc; }

.panel {
  width: 240px; background: var(--panel); border-left: 1px solid var(--border);
  padding: 14px; overflow-y: auto; display: flex; flex-direction: column; gap: 6px;
}
.panel-title { font-weight: 700; font-size: 13px; margin-bottom: 6px; color: #818cf8; }
.panel label { font-size: 11px; color: var(--muted); margin-top: 6px; }
.panel input:not([type=checkbox]):not([type=range]), .panel textarea, .panel select {
  width: 100%; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px;
  font-size: 12.5px; font-family: inherit; background: var(--input-bg); color: var(--text);
}
.panel textarea { resize: vertical; }
.panel .row { display: flex; align-items: center; gap: 6px; font-size: 12.5px; }
.panel .row button {
  padding: 5px 9px; border: 1px solid var(--border); border-radius: 8px;
  background: var(--panel); color: var(--text); cursor: pointer;
}
.panel .prio button.active { font-weight: 700; }
.panel .swatches { flex-wrap: wrap; padding: 4px 0; }
.mandala-editor {
  display: flex; flex-direction: column; gap: 8px; padding: 9px;
  border: 1px solid var(--border); border-radius: 9px;
  background: rgba(20,184,166,.06); margin-bottom: 8px;
}
.mandala-editor-head {
  display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;
}
.mandala-editor-head div { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.mandala-editor-head b { color: var(--text); font-size: 12.5px; }
.mandala-editor-head span { color: var(--muted); font-size: 10.5px; line-height: 1.35; }
.mandala-editor-head button {
  flex: 0 0 auto; border: 1px solid var(--border); border-radius: 7px;
  background: var(--panel); color: var(--text); padding: 4px 6px; font-size: 10.5px;
  cursor: pointer;
}
.mandala-editor-head button:hover { background: var(--hover); border-color: #14b8a6; }
.mandala-editor-center {
  display: grid; grid-template-columns: 42px minmax(0, 1fr); gap: 5px; align-items: center;
}
.mandala-editor-center span {
  font-size: 10.5px; color: #0f766e; font-weight: 700;
}
.mandala-editor-grid { display: flex; flex-direction: column; gap: 7px; }
.mandala-area-card {
  border: 1px solid var(--border); border-radius: 8px; background: var(--panel);
  padding: 7px; display: flex; flex-direction: column; gap: 6px;
}
.mandala-area-title {
  display: grid; grid-template-columns: 22px minmax(0, 1fr); gap: 5px; align-items: center;
}
.mandala-area-title span {
  width: 22px; height: 22px; border-radius: 50%; display: grid; place-items: center;
  font-size: 10.5px; color: #0f766e; background: rgba(20,184,166,.12); font-weight: 800;
}
.mandala-cell-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; }
.panel .mandala-editor input {
  padding: 5px 6px; border-radius: 7px; font-size: 11.5px;
}
.panel .mandala-editor .mandala-sub-input { font-size: 10.8px; }
.fishbone-editor {
  display: flex; flex-direction: column; gap: 8px; padding: 9px;
  border: 1px solid var(--border); border-radius: 9px;
  background: rgba(245,158,11,.07); margin-bottom: 8px;
}
.fishbone-editor-head {
  display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;
}
.fishbone-editor-head div { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.fishbone-editor-head b { color: var(--text); font-size: 12.5px; }
.fishbone-editor-head span { color: var(--muted); font-size: 10.5px; line-height: 1.35; }
.fishbone-editor button {
  border: 1px solid var(--border); border-radius: 7px; background: var(--panel);
  color: var(--text); padding: 4px 6px; font-size: 10.5px; cursor: pointer;
}
.fishbone-editor button:hover { background: var(--hover); border-color: #f59e0b; }
.fishbone-result-row {
  display: grid; grid-template-columns: 34px minmax(0, 1fr); gap: 5px; align-items: center;
}
.fishbone-result-row span {
  font-size: 10.5px; color: #b45309; font-weight: 800;
}
.fishbone-category-list { display: flex; flex-direction: column; gap: 8px; }
.fishbone-category-card {
  border: 1px solid var(--border); border-radius: 8px; background: var(--panel);
  padding: 7px; display: flex; flex-direction: column; gap: 7px;
}
.fishbone-category-title {
  display: grid; grid-template-columns: 22px minmax(0, 1fr) auto; gap: 5px; align-items: center;
}
.fishbone-category-title span {
  width: 22px; height: 22px; border-radius: 50%; display: grid; place-items: center;
  font-size: 10.5px; color: #b45309; background: rgba(245,158,11,.14); font-weight: 800;
}
.fishbone-cause-list { display: flex; flex-direction: column; gap: 6px; }
.fishbone-cause-card {
  border: 1px solid var(--border); border-radius: 7px; background: var(--input-bg);
  padding: 6px; display: flex; flex-direction: column; gap: 5px;
}
.fishbone-cause-row {
  display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 5px; align-items: center;
}
.fishbone-detail-list { display: grid; grid-template-columns: 1fr; gap: 4px; }
.panel .fishbone-editor input {
  padding: 5px 6px; border-radius: 7px; font-size: 11.3px;
}
.panel .fishbone-editor .fishbone-detail-input {
  font-size: 10.7px;
}
.panel .fishbone-editor .fishbone-detail-input.new {
  border-style: dashed;
}
.fishbone-empty {
  color: var(--muted); font-size: 11px; text-align: center;
  padding: 9px 4px; border: 1px dashed var(--border); border-radius: 8px;
}
.flow-return-box {
  display: flex; flex-direction: column; gap: 6px; padding: 8px;
  border: 1px dashed #f59e0b; border-radius: 9px; margin-top: 4px;
}
.flow-return-row { display: grid; grid-template-columns: 1fr auto; gap: 4px 6px; align-items: center; }
.flow-return-row .flow-return-name { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.flow-return-row select, .flow-return-target { width: 100%; min-width: 0; }
.flow-return-hint { font-size: 11px; color: var(--muted); }
.flow-tools {
  display: flex; flex-direction: column; gap: 6px; padding: 8px;
  border: 1px solid var(--border); border-radius: 8px; background: rgba(99,102,241,.05);
}
.flow-quick { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; }
.flow-quick button {
  border: 1px solid var(--border); background: var(--panel); color: var(--text);
  border-radius: 7px; padding: 6px 6px; cursor: pointer; font-size: 11.5px;
}
.flow-kind-tools button { font-size: 10.8px; padding: 5px 5px; }
.flow-connect-note {
  display: flex; align-items: center; justify-content: space-between; gap: 6px;
  font-size: 11.5px; color: var(--muted);
}
.flow-connect-note button, .flow-edge-row button {
  border: 1px solid var(--border); background: var(--panel); color: var(--text);
  border-radius: 6px; padding: 4px 7px; cursor: pointer;
}
.flow-edge-edit-grid {
  display: grid; grid-template-columns: 48px minmax(0, 1fr); gap: 5px 6px; align-items: center;
  font-size: 11.5px; color: var(--muted);
}
.flow-edge-edit-grid select { min-width: 0; }
.flow-edge-list { display: flex; flex-direction: column; gap: 5px; max-height: 150px; overflow: auto; }
.flow-edge-row {
  display: grid; grid-template-columns: minmax(0, 1fr) 76px auto; gap: 5px; align-items: center;
  font-size: 11.5px;
}
.flow-edge-row.selected { padding: 4px; border: 1px solid #38bdf8; border-radius: 7px; background: rgba(14,165,233,.08); }
.flow-edge-row span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.panel-actions { display: flex; gap: 8px; margin-top: 12px; }
.panel-actions button {
  flex: 1; padding: 7px; border: 1px solid var(--border); border-radius: 8px;
  background: var(--panel); color: var(--text); cursor: pointer; font-size: 12.5px;
}
.panel-actions button:hover:not(:disabled) { background: var(--hover); }
.panel-actions .danger { color: #ef4444; border-color: #fca5a5; }
.shortcut-help { margin-top: 16px; border-top: 1px solid var(--border); padding-top: 10px; }
.shortcut-help div { display: flex; justify-content: space-between; font-size: 11px; color: var(--text); padding: 2px 0; }
.shortcut-help div span { color: var(--muted); }

.statusbar {
  display: flex; gap: 18px; padding: 5px 14px; background: var(--panel);
  border-top: 1px solid var(--border); font-size: 11px; color: var(--muted);
}
.statusbar .hint { margin-left: auto; }
.statusbar .status-link {
  border: 1px solid var(--border); border-radius: 7px; padding: 1px 7px;
  background: var(--panel); color: var(--text); font-size: 11px; cursor: pointer;
  max-width: 240px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.statusbar .status-link:hover { background: var(--hover); border-color: #6366f1; }

.modal-bg {
  position: fixed; inset: 0; background: rgba(2,6,23,.5);
  display: flex; align-items: center; justify-content: center; z-index: 100;
}
.modal {
  background: var(--panel); color: var(--text); border-radius: 14px; padding: 18px;
  width: 500px; max-width: 94vw; box-shadow: 0 20px 60px rgba(2,6,23,.4);
}
.modal.small { width: 340px; }
.convert-modal { width: 640px; max-height: 88vh; overflow: auto; }
.convert-modal h3 { font-size: 15px; }
.convert-fam { margin-top: 12px; }
.convert-fam-head { display: flex; flex-direction: column; gap: 2px; margin-bottom: 4px; }
.convert-fam-head b { font-size: 12.5px; }
.convert-fam-head span { font-size: 11px; color: var(--muted); }
.convert-row {
  display: grid; grid-template-columns: 22px 1fr auto; gap: 9px; align-items: center;
  padding: 7px 9px; border: 1px solid var(--border); border-radius: 9px; margin-top: 6px;
}
.convert-row .convert-name { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.convert-row .convert-name b { font-size: 12.5px; }
.convert-row button {
  padding: 5px 10px; border: 1px solid var(--border); border-radius: 8px;
  background: var(--panel); color: var(--text); font-size: 12px; cursor: pointer; white-space: nowrap;
}
.convert-row button:hover { background: var(--hover); border-color: #6366f1; }
.mark { font-weight: 700; text-align: center; }
.mark.view { color: #10b981; }
.mark.structure { color: #3b82f6; }
.mark.draft { color: #f59e0b; }
.mark.link { color: #94a3b8; }
.convert-note { font-size: 11px; color: var(--muted); }
.convert-notes { margin: 4px 0 0 16px; font-size: 12px; color: var(--text); }
.convert-notes li { margin-top: 3px; }
.convert-target {
  margin-top: 4px; padding: 7px 9px; border: 1px solid var(--border); border-radius: 9px;
  display: flex; flex-direction: column; gap: 2px;
}
.linked-map { align-items: center; }
.linked-map .linked-jump {
  flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: left;
}
.modal label {
  display: block; font-size: 11.5px; color: var(--muted); margin-top: 10px;
}
.modal input:not([type=checkbox]), .modal select {
  width: 100%; padding: 7px 9px; border: 1px solid var(--border); border-radius: 8px;
  font-size: 13px; font-family: inherit; background: var(--input-bg); color: var(--text);
}
.modal textarea {
  width: 100%; padding: 8px 10px; border: 1px solid var(--border); border-radius: 8px;
  font-size: 13px; font-family: 'Consolas', monospace; margin-top: 8px;
  background: var(--input-bg); color: var(--text);
}
.modal-desc { font-size: 12px; color: var(--muted); margin-top: 4px; }
.modal .panel-actions button:first-child { background: #6366f1; color: #fff; border-color: #6366f1; }
.modal .panel-actions button.danger { background: #ef4444; color: #fff; border-color: #ef4444; }

.import-tabs { display: flex; gap: 0; margin-top: 10px; border: 1px solid var(--border); border-radius: 8px; overflow: hidden; }
.import-tabs button {
  flex: 1; padding: 7px; border: 0; background: var(--panel); color: var(--text);
  font-size: 12.5px; cursor: pointer;
}
.import-tabs button.active { background: #6366f1; color: #fff; }

.tpl-modal { width: 820px; max-width: 96vw; height: 620px; max-height: 92vh; display: flex; flex-direction: column; }
.mytpl-modal { width: 560px; max-height: 88vh; overflow: auto; }
.mytpl-tag-editor {
  display: flex; flex-wrap: wrap; gap: 5px; margin-top: 6px;
}
.mytpl-tag-editor button {
  border: 1px solid var(--border); border-radius: 999px; background: var(--panel);
  color: var(--text); padding: 4px 8px; font-size: 11px; cursor: pointer;
}
.mytpl-tag-editor button.active {
  background: #6366f1; border-color: #6366f1; color: #fff;
}
.backup-modal { width: 620px; max-height: 88vh; overflow: auto; }
.backup-list {
  display: flex; flex-direction: column; gap: 7px; margin-top: 12px;
}
.backup-row {
  display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px; align-items: center;
  border: 1px solid var(--border); border-radius: 9px; background: var(--input-bg);
  padding: 9px;
}
.backup-row div { min-width: 0; display: flex; flex-direction: column; gap: 3px; }
.backup-row b {
  color: var(--text); font-size: 13px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.backup-row span { color: var(--muted); font-size: 11.5px; }
.backup-row button {
  border: 1px solid var(--border); border-radius: 8px; background: var(--panel);
  color: var(--text); padding: 6px 10px; cursor: pointer;
}
.backup-row button:hover { background: var(--hover); border-color: #6366f1; }
.backup-empty {
  color: var(--muted); font-size: 12px; text-align: center;
  border: 1px dashed var(--border); border-radius: 9px; padding: 18px 8px;
}
.tpl-head { display: flex; align-items: center; gap: 12px; }
.tpl-head .panel-title { margin: 0; white-space: nowrap; }
.tpl-head input {
  flex: 1; padding: 7px 10px; border: 1px solid var(--border); border-radius: 8px;
  font-size: 13px; background: var(--input-bg); color: var(--text);
}
.tpl-tags {
  display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px;
  max-height: 70px; overflow-y: auto; padding-right: 4px;
}
.tpl-tags button {
  border: 1px solid var(--border); background: var(--panel); color: var(--text);
  border-radius: 999px; padding: 4px 8px; font-size: 11.5px; cursor: pointer;
}
.tpl-tags button:hover { background: var(--hover); }
.tpl-tags button.active { border-color: #6366f1; background: #6366f1; color: #fff; }
.tpl-layout-filters {
  display: flex; flex-wrap: wrap; align-items: center; gap: 6px;
  margin-top: 8px; padding: 7px 0 0; border-top: 1px solid var(--border);
}
.tpl-layout-filters span {
  font-size: 11px; font-weight: 700; color: var(--muted); margin-right: 2px;
}
.tpl-layout-filters button {
  border: 1px solid var(--border); background: var(--panel); color: var(--text);
  border-radius: 999px; padding: 4px 8px; font-size: 11.5px; cursor: pointer;
}
.tpl-layout-filters button:hover { background: var(--hover); }
.tpl-layout-filters button.active { border-color: #0ea5e9; background: #0ea5e9; color: #fff; }
.tpl-body { flex: 1; display: flex; gap: 12px; margin-top: 12px; min-height: 0; }
.tpl-cats { width: 170px; overflow-y: auto; display: flex; flex-direction: column; gap: 2px; }
.tpl-cats button {
  text-align: left; padding: 6px 10px; border: 0; background: none; color: var(--text);
  font-size: 12.5px; border-radius: 8px; cursor: pointer;
}
.tpl-cats button:hover { background: var(--hover); }
.tpl-cats button.active { background: #6366f1; color: #fff; }
.tpl-grid {
  flex: 1; overflow-y: auto; display: grid; gap: 10px;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); align-content: start;
}
.tpl-card {
  position: relative; border: 1px solid var(--border); border-radius: 8px;
  padding: 10px 10px 10px 28px; cursor: pointer; background: var(--panel);
}
.tpl-card:hover { border-color: #6366f1; box-shadow: 0 4px 14px rgba(99,102,241,.18); }
.tpl-card.previewing { border-color: #6366f1; box-shadow: 0 0 0 2px rgba(99,102,241,.14); }
.tpl-card:focus-visible { outline: 2px solid #6366f1; outline-offset: 2px; }
.tpl-fav {
  position: absolute; top: 8px; left: 8px; width: 16px; height: 16px;
  border: 0; background: none; color: var(--muted); cursor: pointer; line-height: 1;
  font-size: 14px; opacity: .65;
}
.tpl-fav:hover, .tpl-fav.active { color: #f59e0b; opacity: 1; }
.tpl-card-head { display: flex; justify-content: space-between; align-items: start; gap: 6px; }
.tpl-name { font-weight: 700; font-size: 12.5px; }
.tpl-layout {
  font-size: 10px; color: #6366f1; background: var(--hover);
  padding: 1px 6px; border-radius: 8px; white-space: nowrap;
}
.tpl-desc { font-size: 11px; color: var(--muted); margin-top: 6px; line-height: 1.5; }
.tpl-guide { display: flex; flex-direction: column; gap: 5px; margin-top: 8px; }
.tpl-guide div {
  border-left: 2px solid #c7d2fe; padding-left: 7px;
  background: rgba(99,102,241,.04); border-radius: 0 6px 6px 0;
}
.tpl-guide b {
  display: block; font-size: 10px; line-height: 1.25; color: #4f46e5; margin-bottom: 1px;
}
.tpl-guide span { display: block; font-size: 10.5px; color: var(--muted); line-height: 1.4; }
.dark .tpl-guide div { background: rgba(99,102,241,.12); border-left-color: rgba(129,140,248,.6); }
.dark .tpl-guide b { color: #a5b4fc; }
.tpl-card-tags { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 8px; }
.tpl-tag {
  max-width: 100%; color: #475569; background: #eef2ff; border: 1px solid #c7d2fe;
  font-size: 10.5px; line-height: 1.2; padding: 2px 6px; border-radius: 999px;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.dark .tpl-tag { color: #c7d2fe; background: rgba(99,102,241,.18); border-color: rgba(129,140,248,.45); }
.tpl-manage {
  display: grid; grid-template-columns: minmax(0, 1fr) 28px 28px minmax(0, 1fr);
  gap: 4px; margin-top: 8px;
}
.tpl-manage button {
  min-width: 0; border: 1px solid var(--border); border-radius: 7px;
  background: var(--panel); color: var(--text); padding: 4px 5px;
  cursor: pointer; font-size: 10.5px;
}
.tpl-manage button:hover { background: var(--hover); border-color: #6366f1; }
.tpl-manage button.danger { color: #ef4444; border-color: rgba(239,68,68,.35); }
.tpl-empty { color: var(--muted); font-size: 12.5px; padding: 20px; }
.tpl-preview {
  width: 250px; flex-shrink: 0; overflow-y: auto; border: 1px solid var(--border);
  border-radius: 8px; background: var(--panel); padding: 12px; align-self: stretch;
}
.tpl-preview-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.tpl-preview-label { color: #6366f1; font-size: 11px; font-weight: 700; }
.tpl-preview-name { margin-top: 8px; font-size: 15px; font-weight: 800; line-height: 1.35; }
.tpl-preview-desc { margin-top: 5px; color: var(--muted); font-size: 11.5px; line-height: 1.5; }
.tpl-preview-stats { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 10px; }
.tpl-preview-stats span {
  color: #0f766e; background: rgba(20,184,166,.1); border: 1px solid rgba(20,184,166,.25);
  font-size: 10.5px; padding: 2px 6px; border-radius: 999px;
}
.tpl-preview-section {
  margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--border);
}
.tpl-preview-section b { display: block; color: var(--text); font-size: 11px; margin-bottom: 5px; }
.tpl-preview-section p { margin: 0; color: var(--muted); font-size: 11.5px; line-height: 1.5; }
.tpl-preview-nodes { display: flex; flex-direction: column; gap: 4px; }
.tpl-preview-nodes span {
  color: var(--text); background: var(--hover); border: 1px solid var(--border);
  font-size: 11px; line-height: 1.35; padding: 4px 6px; border-radius: 6px;
}
.tpl-preview-apply {
  width: 100%; margin-top: 12px; background: #6366f1 !important; color: #fff !important;
  border-color: #6366f1 !important;
}
.dark .tpl-preview-stats span { color: #99f6e4; background: rgba(20,184,166,.14); border-color: rgba(45,212,191,.35); }
.tpl-foot { flex-shrink: 0; }
.tpl-foot button:first-child { background: var(--panel) !important; color: var(--text) !important; border-color: var(--border) !important; }
.tpl-foot button:first-child:hover { background: var(--hover) !important; }

@media (max-width: 900px) {
  .tpl-modal { height: 88vh; }
  .tpl-body { flex-wrap: wrap; overflow-y: auto; }
  .tpl-cats { width: 150px; max-height: 280px; }
  .tpl-grid { min-width: 0; }
  .tpl-preview { width: 100%; max-height: 260px; order: 3; }
}

.toast {
  position: absolute; bottom: 18px; left: 50%; transform: translateX(-50%);
  background: #1e293b; color: #fff; padding: 8px 18px; border-radius: 20px;
  font-size: 12.5px; z-index: 50; box-shadow: 0 6px 20px rgba(2,6,23,.3);
  animation: toastIn .18s ease-out;
}
@keyframes toastIn { from { opacity: 0; transform: translate(-50%, 8px); } to { opacity: 1; transform: translate(-50%, 0); } }

@media (max-width: 900px) {
  .statusbar { display: none !important; }
}


/* ===== 思考ステップ・確かさ ===== */
/* 確認タブはパネル全体をまとめてスクロール (欄が押しつぶされないように) */
.right-stack:has(.think-panel) { overflow-y: auto !important; -webkit-overflow-scrolling: touch; }
.right-stack:has(.think-panel) > * { flex-shrink: 0 !important; }
.right-stack:has(.think-panel) > div:not(.right-tabs) { flex: none !important; min-height: auto !important; max-height: none !important; overflow: visible !important; }
.right-stack:has(.think-panel) > div:not(.right-tabs) * { max-height: none; }
.right-stack:has(.think-panel) .right-tabs { position: sticky; top: 0; z-index: 3; }
.think-panel { padding: 12px; border-bottom: 1px solid var(--border); background: var(--panel); }
.think-stages { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 4px; margin-top: 6px; }
.think-stages button {
  min-width: 0; border: 1px solid var(--border); border-radius: 8px; background: var(--panel); color: var(--text);
  padding: 6px 2px; font-size: 11.5px; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 2px;
}
.think-stages button span { font-size: 9.5px; color: var(--muted); }
.think-stages button.active { background: #6366f1; border-color: #6366f1; color: #fff; }
.think-stages button.active span { color: rgba(255,255,255,.8); }
.think-purpose { margin: 8px 0 4px; font-size: 12px; color: var(--text); font-weight: 600; }
.think-prompts { margin: 0; padding-left: 18px; font-size: 11.5px; color: var(--muted); line-height: 1.6; }
.think-action { margin-top: 8px; }
.think-action button {
  width: 100%; min-height: 34px; border: 1px solid #6366f1; border-radius: 8px; background: rgba(99,102,241,.08);
  color: var(--text); cursor: pointer; font-size: 12px;
}
.think-action button:disabled { border-color: var(--border); background: var(--panel); color: var(--muted); cursor: default; }
.think-sub { margin-top: 12px; }
.think-counts { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 6px; }
.think-counts span {
  font-size: 11px; padding: 2px 8px; border-radius: 999px; color: #fff; background: var(--c); font-weight: 600;
}
.lg-row { display: flex; gap: 4px; align-items: stretch; }
.lg-row > button:first-child { flex: 1; min-width: 0; }
.think-warns .lg-fix {
  flex: 0 0 auto; align-self: center; border: 1px solid #6366f1; border-left: 1px solid #6366f1 !important; border-radius: 8px;
  background: rgba(99,102,241,.08); color: var(--text); padding: 6px 10px; font-size: 12px; white-space: nowrap; cursor: pointer;
  display: block; min-height: 36px;
}
.think-warns.logic button { border-left-color: #0284c7; }
.think-warns.logic button.lg-dup { border-left-color: #7c3aed; }
.think-warns.logic button.lg-sowhat, .think-warns.logic button.lg-one { border-left-color: #64748b; }
.think-hint { margin: 6px 0 0; font-size: 11.5px; color: var(--muted); line-height: 1.5; }
.think-warns { display: flex; flex-direction: column; gap: 4px; margin-top: 8px; }
.think-warns button {
  text-align: left; border: 1px solid var(--border); border-left: 3px solid #d97706; border-radius: 8px;
  background: var(--panel); color: var(--text); padding: 6px 8px; cursor: pointer; display: flex; flex-direction: column; gap: 2px;
}
.think-warns b { font-size: 12px; }
.think-warns span { font-size: 11px; color: var(--muted); }
@media (max-width: 768px) {
  .think-stages button { min-height: 44px; font-size: 12.5px; }
  .think-action button { min-height: 44px; font-size: 14px; }
  .think-warns button { min-height: 44px; }
}

/* フォーカス表示 (選んだ枝だけ) */
.app[data-focus] .board g.node:not([data-in-focus]) { opacity: .07; pointer-events: none; }
.app[data-focus] .board path.tree-edge:not([data-in-focus]), .app[data-focus] .board path.tree-conn { opacity: .06 !important; }
.app[data-focus] .board .edge-path { opacity: .15; }
.focus-chip {
  position: absolute; left: 50%; top: 10px; transform: translateX(-50%); z-index: 7; max-width: calc(100% - 24px);
  border: 0; border-radius: 999px; background: #0ea5e9; color: #fff; font-weight: 700; font-size: 13px;
  padding: 8px 14px; box-shadow: 0 6px 18px rgba(2,6,23,.2); cursor: pointer; min-height: 36px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.focus-chip ~ .epi-filter-chip { top: 56px; }
/* 確かさの絞り込み表示 */
.think-counts.epi-toggles button { font-size: 11px; padding: 3px 9px; border-radius: 999px; color: #fff; background: var(--c); border: 2px solid transparent; font-weight: 600; cursor: pointer; min-height: 26px; }
.think-counts.epi-toggles button:disabled { opacity: .45; cursor: default; }
.think-counts.epi-toggles button.active { border-color: var(--text); box-shadow: 0 0 0 2px var(--panel) inset; }
.app[data-epi-filter] .board g.node { opacity: .16; transition: opacity .15s; }
.app[data-epi-filter] .board path { opacity: .35; }
.epi-filter-chip { position: absolute; left: 50%; top: 10px; transform: translateX(-50%); z-index: 6; border: 0; border-radius: 999px; background: var(--c); color: #fff; font-weight: 700; font-size: 13px; padding: 8px 14px; box-shadow: 0 6px 18px rgba(2,6,23,.2); cursor: pointer; min-height: 36px; }
@media (max-width: 768px) { .think-counts.epi-toggles button { font-size: 13px; min-height: 36px; padding: 4px 12px; } }
.app[data-epi-filter="fact"] .board g.node[data-epi="fact"] { opacity: 1; }
.app[data-epi-filter="fact"] .board g.node[data-epi="fact"] path { opacity: 1; }
.app[data-epi-filter="hypo"] .board g.node[data-epi="hypo"] { opacity: 1; }
.app[data-epi-filter="hypo"] .board g.node[data-epi="hypo"] path { opacity: 1; }
.app[data-epi-filter="opinion"] .board g.node[data-epi="opinion"] { opacity: 1; }
.app[data-epi-filter="opinion"] .board g.node[data-epi="opinion"] path { opacity: 1; }
.app[data-epi-filter="decision"] .board g.node[data-epi="decision"] { opacity: 1; }
.app[data-epi-filter="decision"] .board g.node[data-epi="decision"] path { opacity: 1; }
.app[data-epi-filter="question"] .board g.node[data-epi="question"] { opacity: 1; }
.app[data-epi-filter="question"] .board g.node[data-epi="question"] path { opacity: 1; }
/* ===== 判断の記録・答え合わせ・なぜの道筋 ===== */
.dec-box { margin-top: 10px; padding: 10px; border: 1px solid rgba(79,70,229,.35); border-radius: 10px; background: rgba(79,70,229,.05); }
.dec-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 12.5px; color: var(--text); }
.dec-due { font-size: 11px; color: #fff; background: #dc2626; padding: 2px 8px; border-radius: 999px; }
.dec-done { font-size: 11px; color: #fff; background: var(--c); padding: 2px 8px; border-radius: 999px; }
.dec-box textarea { width: 100%; resize: vertical; font-family: inherit; font-size: 13px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--input-bg); color: var(--text); }
.dec-dates { display: flex; flex-wrap: wrap; gap: 4px; align-items: center; }
.dec-dates input { flex: 1 1 130px; }
.dec-dates button, .dec-later button {
  border: 1px solid var(--border); border-radius: 8px; background: var(--panel); color: var(--text); padding: 5px 8px; font-size: 11.5px; cursor: pointer;
}
.dec-grades { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; }
.dec-grades button { border: 1px solid var(--border); border-radius: 8px; background: var(--panel); color: var(--text); padding: 6px 4px; font-size: 12px; cursor: pointer; }
.dec-grades button.active { background: var(--c); border-color: var(--c); color: #fff; }
.dec-later { display: flex; flex-direction: column; gap: 6px; margin-top: 8px; font-size: 11.5px; color: var(--muted); }
.judge-panel { padding: 12px; border-bottom: 1px solid var(--border); }
.judge-row.due { border-left-color: #dc2626 !important; }
.judge-row.nodate { border-left-color: #64748b !important; }
.judge-lessons { margin-top: 8px; font-size: 11.5px; }
.judge-lessons b { display: block; color: var(--text); margin-bottom: 2px; }
.judge-lessons p { margin: 2px 0; color: var(--muted); padding-left: 10px; border-left: 2px solid #059669; }
.why-trail { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 4px; font-size: 11px; color: var(--muted); flex-basis: 100%; margin-top: 2px; }
.why-label { font-weight: 700; }
.why-sep { opacity: .6; }
.why-crumb { border: 0; background: var(--hover); color: var(--text); border-radius: 6px; padding: 1px 6px; font-size: 11px; cursor: pointer; max-width: 160px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.why-crumb.hypo { background: rgba(217,119,6,.15); color: #b45309; }
.panel .why-trail { margin: 4px 0 8px; }
.exec-meta .why-trail .why-label, .exec-meta .why-trail .why-sep { background: none !important; padding: 0 !important; border: 0 !important; min-width: 0 !important; }
@media (max-width: 768px) {
  .why-crumb { font-size: 12.5px; padding: 4px 8px; max-width: 60vw; }
  .dec-dates button, .dec-later button, .dec-grades button { min-height: 40px; font-size: 13px; }
  .dec-box textarea { font-size: 16px; }
}

/* ===== 初回の案内 ===== */
.start-card {
  position: absolute; left: 50%; top: 16px; transform: translateX(-50%); z-index: 6;
  width: min(92%, 440px); padding: 14px; border-radius: 14px; background: var(--panel);
  border: 1px solid var(--border); box-shadow: 0 10px 30px rgba(2,6,23,.14);
}
.start-title { font-weight: 800; font-size: 15px; color: var(--text); margin-bottom: 10px; }
.start-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 5px; }
.start-grid button {
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; padding: 5px 2px; min-height: 50px; white-space: nowrap;
  border: 1px solid var(--border); border-radius: 10px; background: var(--panel); color: var(--text); font-size: 12.5px; cursor: pointer;
}
.start-grid button span { font-size: 17px; line-height: 1; }
.start-grid button:hover { border-color: #6366f1; background: var(--hover); }
.start-foot { display: flex; gap: 6px; margin-top: 10px; }
.start-foot button {
  flex: 1; min-height: 40px; border: 1px solid var(--border); border-radius: 10px; background: var(--panel);
  color: var(--text); font-size: 13px; cursor: pointer;
}
.start-foot button.primary { background: #6366f1; border-color: #6366f1; color: #fff; font-weight: 700; }
.start-card { padding: 10px 12px; top: 8px; }
.start-title { margin-bottom: 6px; font-size: 14px; }
.start-foot { margin-top: 8px; }
.start-foot button { min-height: 38px; }

/* ===== 週次の振り返り ===== */
.rv-modal { width: 560px; max-width: 96vw; max-height: 92dvh; display: flex; flex-direction: column; padding: 14px; }
.rv-head { display: flex; align-items: center; justify-content: space-between; font-size: 15px; }
.rv-close { border: 0; background: none; color: var(--muted); font-size: 18px; cursor: pointer; min-width: 40px; min-height: 40px; }
.rv-steps { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; margin-top: 8px; }
.rv-steps button {
  position: relative; border: 1px solid var(--border); border-radius: 8px; background: var(--panel); color: var(--text);
  padding: 6px 2px; font-size: 11.5px; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 1px; min-height: 48px;
}
.rv-steps button span { font-size: 10px; color: var(--muted); }
.rv-steps button em { position: absolute; top: -6px; right: -4px; font-style: normal; font-size: 10px; background: #dc2626; color: #fff; border-radius: 999px; padding: 0 6px; line-height: 16px; }
.rv-steps button.active { background: #6366f1; border-color: #6366f1; color: #fff; }
.rv-steps button.active span { color: rgba(255,255,255,.8); }
.rv-body { flex: 1; overflow-y: auto; margin-top: 10px; padding-right: 2px; }
.rv-body label { display: block; font-size: 11.5px; color: var(--muted); margin-top: 10px; }
.rv-body textarea { width: 100%; resize: vertical; font-family: inherit; font-size: 14px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--input-bg); color: var(--text); }
.rv-lead { margin: 0 0 8px; font-size: 13px; color: var(--text); font-weight: 600; }
.rv-sub { margin-top: 10px; display: flex; flex-direction: column; gap: 4px; }
.rv-sub > b { font-size: 12px; color: var(--text); }
.rv-sub > b.danger { color: #dc2626; }
.rv-row { display: flex; gap: 4px; align-items: center; }
.rv-main { flex: 1; min-width: 0; text-align: left; border: 1px solid var(--border); border-radius: 8px; background: var(--panel); color: var(--text); padding: 6px 8px; cursor: pointer; display: flex; flex-direction: column; gap: 1px; }
.rv-main b { font-size: 12.5px; }
.rv-main span { font-size: 11px; color: var(--muted); }
.rv-btns { display: flex; gap: 4px; flex-shrink: 0; }
.rv-ok { flex-shrink: 0; font-size: 12px; color: #059669; font-weight: 700; padding: 0 6px; }
.rv-btns button { border: 1px solid var(--border); border-radius: 8px; background: var(--panel); color: var(--text); padding: 6px 8px; font-size: 12px; cursor: pointer; min-height: 36px; white-space: nowrap; }
.rv-btns button:first-child { border-color: #059669; color: #059669; }
.rv-dec { margin-top: 8px; }
.rv-dec-title { border: 0; background: none; color: var(--text); font-weight: 700; font-size: 13px; cursor: pointer; padding: 0; text-align: left; }
.rv-check { display: flex !important; align-items: center; gap: 6px; color: var(--text) !important; font-size: 12px !important; }
.rv-foot { display: flex; justify-content: space-between; gap: 8px; margin-top: 10px; }
.rv-foot button { min-height: 42px; min-width: 96px; padding: 0 18px; white-space: nowrap; border: 1px solid var(--border); border-radius: 10px; background: var(--panel); color: var(--text); font-size: 14px; cursor: pointer; }
.rv-foot button.primary { background: #6366f1; border-color: #6366f1; color: #fff; font-weight: 700; }
.rv-start { width: 100%; min-height: 44px; margin-bottom: 10px; border: 0; border-radius: 10px; background: #6366f1; color: #fff; font-weight: 700; font-size: 14px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; }
.rv-start span { font-weight: 400; font-size: 11px; opacity: .85; }
.rv-chip { position: absolute; left: 50%; top: 10px; transform: translateX(-50%); z-index: 5; display: flex; align-items: center; gap: 2px; max-width: calc(100% - 24px);
  background: var(--panel); border: 1px solid #6366f1; border-radius: 999px; box-shadow: 0 6px 18px rgba(2,6,23,.16); }
.rv-chip-go { border: 0; background: none; color: var(--text); font-weight: 700; font-size: 13px; padding: 8px 4px 8px 14px; cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-height: 36px; }
.rv-chip-x { border: 0; background: none; color: var(--muted); font-size: 14px; padding: 8px 12px 8px 6px; cursor: pointer; min-height: 36px; }
.start-card ~ .rv-chip { display: none; }
@media (max-width: 600px) {
  .rv-modal { width: 100vw; max-width: 100vw; height: 94dvh; max-height: 94dvh; border-radius: 14px 14px 0 0; }
  .rv-row { flex-wrap: wrap; }
  .rv-btns button { min-height: 40px; font-size: 13px; }
  .rv-body textarea { font-size: 16px; }
}
/* ===== スマホ画面の改善 ===== */
.tb-more { display: none; }
.sheet-grip { display: none; }
@media (max-width: 768px) {
  /* ツールバー: よく使う操作だけを1行に。残りは「その他」で開く */
  .toolbar > :not(.tb-pri):not(.tb-more) { display: none; }
  .toolbar .tb-more {
    display: inline-flex; align-items: center; justify-content: center;
    order: 99; margin-left: auto; min-width: 44px; font-weight: 700;
  }
  .toolbar .map-select { flex: 1 1 auto !important; min-width: 0; max-width: none; }
  .toolbar.more-open {
    flex-wrap: wrap; overflow-x: hidden; overflow-y: auto; max-height: 72dvh; row-gap: 8px;
    box-shadow: 0 10px 24px rgba(2,6,23,.12);
  }
  .toolbar.more-open > :not(.tb-pri):not(.tb-more) { display: revert; }
  .toolbar.more-open > .sep { display: none; }
  .toolbar.more-open > .linestyle { display: inline-flex; gap: 4px; }
  .toolbar.more-open > * { order: 2; }
  .toolbar.more-open > :first-child, .toolbar.more-open > .map-select { order: 0; }
  .toolbar.more-open .tb-more { order: 1; background: #6366f1 !important; color: #fff !important; border-color: #6366f1 !important; }
  .toolbar.more-open > .title-input {
    order: 1; flex: 1 1 100%; width: 100% !important; max-width: none !important; min-height: 40px; font-size: 16px;
    padding: 6px 10px; border: 1px solid var(--border); border-radius: 8px; background: var(--input-bg); color: var(--text);
  }

  /* 右パネル: 画面の半分を基本にし、つまみで広げる */
  .right-stack { height: 48dvh !important; max-height: 48dvh !important; transition: height .2s ease, max-height .2s ease; }
  .right-stack.expanded { height: 88dvh !important; max-height: 88dvh !important; }
  .sheet-grip {
    display: block; flex-shrink: 0; width: 100%; height: 22px; border: 0; padding: 0;
    background: var(--panel); cursor: pointer; position: relative;
  }
  .sheet-grip::before {
    content: ""; position: absolute; left: 50%; top: 8px; width: 44px; height: 5px;
    margin-left: -22px; border-radius: 3px; background: var(--muted); opacity: .45;
  }
  .app:has(.right-stack) .fabs { bottom: calc(48dvh + 14px + env(safe-area-inset-bottom)); }
  .app:has(.right-stack.expanded) .fabs { display: none; }
}
@media (max-width: 400px) {
  .toolbar .tb-fit { font-size: 0 !important; min-width: 44px; }
  .toolbar .tb-fit::before { content: "⛶"; font-size: 18px; }
}
@media (max-width: 600px) {
  /* テンプレート画面: 1列で表示し、はみ出しを防ぐ */
  .tpl-modal { width: 100vw; max-width: 100vw; height: 94dvh; max-height: 94dvh; padding: 12px; }
  .tpl-head { flex-wrap: wrap; gap: 8px; }
  .tpl-head input { flex: 1 1 100%; font-size: 16px; }
  .tpl-tags, .tpl-layout-filters { flex-wrap: nowrap; overflow-x: auto; max-height: none; padding-bottom: 4px; }
  .tpl-tags button, .tpl-layout-filters button, .tpl-layout-filters span { flex: 0 0 auto; white-space: nowrap; }
  .tpl-body { flex-direction: column; flex-wrap: nowrap; overflow-y: auto; gap: 8px; }
  .tpl-cats { width: 100%; max-height: none; flex-direction: row; overflow-x: auto; flex-shrink: 0; gap: 4px; padding-bottom: 4px; }
  .tpl-cats button { flex: 0 0 auto; white-space: nowrap; border: 1px solid var(--border); }
  .tpl-grid { flex: none; overflow: visible; grid-template-columns: minmax(0, 1fr); }
  .tpl-preview { display: none; }
  .tpl-foot { padding-top: 8px; }
}

/* ===== 同期の状態 (ツールバー) ===== */
.toolbar .sync-badge:empty { display: none !important; }
.toolbar .sync-badge { display: inline-flex; align-items: center; gap: 4px; font-size: 12px; color: var(--muted); }
.toolbar .sync-badge.ok { color: #059669; }
.toolbar .sync-badge.busy { color: #0284c7; }
.toolbar .sync-badge.err { color: #fff !important; background: #dc2626 !important; border-color: #dc2626 !important; }
@media (max-width: 768px) {
  .toolbar .sync-badge { min-width: 40px; justify-content: center; padding: 9px 8px !important; }
  .toolbar .sync-badge .tx { display: none; }
}

/* ===== 合流線 (分岐が本線へ戻る線) ===== */
.board .edge-label.merge rect { fill: #0d9488; stroke: #0d9488; }
.board .edge-label.merge text { fill: #fff; font-weight: 700; }
.board .edge-path[data-merge] { opacity: .95 !important; }

/* ===== 詳細などの入力欄: 押しつぶされず、選択中の内容が読めるように ===== */
.panel input:not([type=checkbox]):not([type=range]), .panel select, .panel textarea { flex-shrink: 0; line-height: 1.35; }
.panel textarea { min-height: 56px; }
.panel { overflow-y: auto; }
@media (max-width: 768px) {
  .panel input:not([type=checkbox]):not([type=range]), .panel select {
    min-height: 44px; padding-top: 9px; padding-bottom: 9px; font-size: 16px;
  }
  .panel textarea { min-height: 72px; font-size: 16px; }
}
`;(0,Vg.createRoot)(document.getElementById("root")).render(Yg.default.createElement(tf,null));})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
