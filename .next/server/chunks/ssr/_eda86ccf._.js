module.exports=[33354,(a,b,c)=>{"use strict";c._=function(a){return a&&a.__esModule?a:{default:a}}},32245,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"BailoutToCSR",{enumerable:!0,get:function(){return e}});let d=a.r(41997);function e({reason:a,children:b}){throw Object.defineProperty(new d.BailoutToCSRError(a),"__NEXT_ERROR_CODE",{value:"E394",enumerable:!1,configurable:!0})}},7773,(a,b,c)=>{"use strict";function d(a){return a.split("/").map(a=>encodeURIComponent(a)).join("/")}Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"encodeURIPath",{enumerable:!0,get:function(){return d}})},68063,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0});var d={getDeploymentId:function(){return f},getDeploymentIdQueryOrEmptyString:function(){return g}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});function f(){return!1}function g(){return""}},97458,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"PreloadChunks",{enumerable:!0,get:function(){return i}});let d=a.r(87924),e=a.r(35112),f=a.r(56704),g=a.r(7773),h=a.r(68063);function i({moduleIds:a}){let b=f.workAsyncStorage.getStore();if(void 0===b)return null;let c=[];if(b.reactLoadableManifest&&a){let d=b.reactLoadableManifest;for(let b of a){if(!d[b])continue;let a=d[b].files;c.push(...a)}}if(0===c.length)return null;let i=(0,h.getDeploymentIdQueryOrEmptyString)();return(0,d.jsx)(d.Fragment,{children:c.map(a=>{let c=`${b.assetPrefix}/_next/${(0,g.encodeURIPath)(a)}${i}`;return a.endsWith(".css")?(0,d.jsx)("link",{precedence:"dynamic",href:c,rel:"stylesheet",as:"style",nonce:b.nonce},a):((0,e.preload)(c,{as:"script",fetchPriority:"low",nonce:b.nonce}),null)})})}},69853,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"default",{enumerable:!0,get:function(){return j}});let d=a.r(87924),e=a.r(72131),f=a.r(32245),g=a.r(97458);function h(a){return{default:a&&"default"in a?a.default:a}}let i={loader:()=>Promise.resolve(h(()=>null)),loading:null,ssr:!0},j=function(a){let b={...i,...a},c=(0,e.lazy)(()=>b.loader().then(h)),j=b.loading;function k(a){let h=j?(0,d.jsx)(j,{isLoading:!0,pastDelay:!0,error:null}):null,i=!b.ssr||!!b.loading,k=i?e.Suspense:e.Fragment,l=b.ssr?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(g.PreloadChunks,{moduleIds:b.modules}),(0,d.jsx)(c,{...a})]}):(0,d.jsx)(f.BailoutToCSR,{reason:"next/dynamic",children:(0,d.jsx)(c,{...a})});return(0,d.jsx)(k,{...i?{fallback:h}:{},children:l})}return k.displayName="LoadableComponent",k}},19721,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"default",{enumerable:!0,get:function(){return e}});let d=a.r(33354)._(a.r(69853));function e(a,b){let c={};"function"==typeof a&&(c.loader=a);let e={...c,...b};return(0,d.default)({...e,modules:e.loadableGenerated?.modules})}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},57005,a=>{"use strict";var b=a.i(87924),c=a.i(72131),d=a.i(19721),e=a.i(75716),f=a.i(46271),g=a.i(36829),h=a.i(65802),i=a.i(74290);function j(a){let b=(0,i.useConstant)(()=>(0,g.motionValue)(a)),{isStatic:d}=(0,c.useContext)(h.MotionConfigContext);if(d){let[,d]=(0,c.useState)(a);(0,c.useEffect)(()=>b.on("change",d),[])}return b}var k=a.i(78621),l=a.i(98852),m=a.i(22647);function n(a){return"number"==typeof a?a:parseFloat(a)}var o=a.i(68203),p=a.i(1703);function q(a,b){let c=j(b()),d=()=>c.set(b());return d(),(0,p.useIsomorphicLayoutEffect)(()=>{let b=()=>m.frame.preRender(d,!1,!0),c=a.map(a=>a.on("change",b));return()=>{c.forEach(a=>a()),(0,m.cancelFrame)(d)}}),c}function r(a,b,c,d){if("function"==typeof a){let b;return g.collectMotionValues.current=[],a(),b=q(g.collectMotionValues.current,a),g.collectMotionValues.current=void 0,b}if(void 0!==c&&!Array.isArray(c)&&"function"!=typeof b){var e=a,f=b,h=c,j=d;let g=(0,i.useConstant)(()=>Object.keys(h)),k=(0,i.useConstant)(()=>({}));for(let a of g)k[a]=r(e,f,h[a],j);return k}let k="function"==typeof b?b:function(...a){let b=!Array.isArray(a[0]),c=b?0:-1,d=a[0+c],e=a[1+c],f=a[2+c],g=a[3+c],h=(0,o.interpolate)(e,f,g);return b?h(d):h}(b,c,d),l=Array.isArray(a)?s(a,k):s([a],([a])=>k(a)),m=Array.isArray(a)?void 0:a.accelerate;return m&&!m.isTransformed&&"function"!=typeof b&&Array.isArray(c)&&d?.clamp!==!1&&(l.accelerate={...m,times:b,keyframes:c,isTransformed:!0,...d?.ease?{ease:d.ease}:{}}),l}function s(a,b){let c=(0,i.useConstant)(()=>[]);return q(a,()=>{c.length=0;let d=a.length;for(let b=0;b<d;b++)c[b]=a[b].get();return b(c)})}function t(a,b={}){return function(a,b={}){let{isStatic:d}=(0,c.useContext)(h.MotionConfigContext),e=()=>(0,l.isMotionValue)(a)?a.get():a;if(d)return r(e);let f=j(e());return(0,c.useInsertionEffect)(()=>(function(a,b,c={}){let d,e=a.get(),f=null,g=e,h="string"==typeof e?e.replace(/[\d.-]/g,""):void 0,i=()=>{f&&(f.stop(),f=null),a.animation=void 0},j=()=>{(()=>{let b=n(a.get()),e=n(g);if(b===e)return i();let h=f?f.getGeneratorVelocity():a.getVelocity();i(),f=new k.JSAnimation({keyframes:[b,e],velocity:h,type:"spring",restDelta:.001,restSpeed:.01,...c,onUpdate:d})})(),a.animation=f??void 0,a.events.animationStart?.notify(),f?.then(()=>{a.animation=void 0,a.events.animationComplete?.notify()})};if(a.attach((a,b)=>{g=a,d=a=>{var c,d;return b((c=a,(d=h)?c+d:c))},m.frame.postRender(j)},i),(0,l.isMotionValue)(b)){let d=!0===c.skipInitialAnimation,e=b.on("change",b=>{var c,e,f,g;d?(d=!1,a.jump((c=b,(e=h)?c+e:c),!1)):a.set((f=b,(g=h)?f+g:f))}),f=a.on("destroy",e);return()=>{e(),f()}}return i})(f,a,b),[f,JSON.stringify(b)]),f}(a,{type:"spring",...b})}a.i(10611);let u=(0,d.default)(async()=>{},{loadableGenerated:{modules:[52502]},ssr:!1}),v=e.keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`,w=e.keyframes`
  0%,100% { transform: translateY(0) translateZ(0) rotateX(0) rotateY(0); }
  50% { transform: translateY(-16px) translateZ(30px) rotateX(4deg) rotateY(-4deg); }
`,x=e.keyframes`
  from { transform: rotateX(-14deg) rotateY(0deg); }
  to { transform: rotateX(-14deg) rotateY(360deg); }
`,y=e.keyframes`
  from { transform: rotateX(72deg) rotateZ(0deg); }
  to { transform: rotateX(72deg) rotateZ(360deg); }
`,z=e.keyframes`
  0%,100% { box-shadow: 0 0 24px rgba(0,212,255,0.35), 0 0 80px rgba(0,212,255,0.12); }
  50% { box-shadow: 0 0 44px rgba(56,189,248,0.5), 0 0 120px rgba(148,163,184,0.2); }
`,A=e.default.section.withConfig({displayName:"Hero__HeroContainer",componentId:"sc-b0b56a0c-0"})`
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: 3rem;
  padding: 7rem 4rem 3rem;
  position: relative;
  overflow: hidden;
  perspective: 1400px;
  z-index: 1;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
    padding: 6rem 1.5rem 3rem;
    text-align: center;
  }
`,B=(0,e.default)(f.motion.div).withConfig({displayName:"Hero__Left",componentId:"sc-b0b56a0c-1"})`
  transform-style: preserve-3d;
  z-index: 3;
  will-change: transform;
`,C=(0,e.default)(f.motion.div).withConfig({displayName:"Hero__Badge",componentId:"sc-b0b56a0c-2"})`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.5rem 1rem;
  border-radius: 999px;
  font-size: 0.85rem;
  letter-spacing: 0.08em;
  color: #bff3ff;
  background: rgba(0, 212, 255, 0.08);
  border: 1px solid rgba(0, 212, 255, 0.28);
  backdrop-filter: blur(12px);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.2), 0 8px 32px rgba(0,212,255,0.15);
  transform: translateZ(60px);
  margin-bottom: 1.2rem;
`,D=(0,e.default)(f.motion.span).withConfig({displayName:"Hero__Caret",componentId:"sc-b0b56a0c-3"})`
  color: #00d4ff;
  margin-left: 2px;
  display: inline-block;
`,E=e.default.span.withConfig({displayName:"Hero__Dot",componentId:"sc-b0b56a0c-4"})`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #00ffcc;
  box-shadow: 0 0 12px #00ffcc;
  animation: ${z} 2.2s ease-in-out infinite;
`,F=(0,e.default)(f.motion.h1).withConfig({displayName:"Hero__Name",componentId:"sc-b0b56a0c-5"})`
  font-size: clamp(3rem, 7.5vw, 5.6rem);
  line-height: 0.95;
  margin: 0 0 0.6rem 0;
  font-weight: 900;
  letter-spacing: -0.03em;
  transform: translateZ(80px);
  background: linear-gradient(92deg, #ffffff 5%, #e2e8f0 35%, #38bdf8 60%, #cbd5e1 85%, #ffffff 100%);
  background-size: 220% 220%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ${v} 5s ease infinite;
  filter: drop-shadow(0 10px 30px rgba(0,212,255,0.35)) drop-shadow(0 2px 0 rgba(0,0,0,0.7));
`,G=e.default.div.withConfig({displayName:"Hero__Role3D",componentId:"sc-b0b56a0c-6"})`
  font-size: clamp(1.4rem, 3.4vw, 2.2rem);
  font-weight: 700;
  margin: 0.4rem 0 1rem 0;
  transform: translateZ(55px);
  color: #fff;
  text-shadow: 0 2px 0 rgba(0,0,0,0.6), 0 0 24px rgba(0,212,255,0.5);
  min-height: 3rem;
`,H=(0,e.default)(f.motion.p).withConfig({displayName:"Hero__Desc",componentId:"sc-b0b56a0c-7"})`
  font-size: 1.12rem;
  line-height: 1.7;
  color: rgba(255,255,255,0.72);
  max-width: 560px;
  transform: translateZ(35px);
  @media (max-width: 980px) { margin: 0 auto; }
`,I=(0,e.default)(f.motion.div).withConfig({displayName:"Hero__BtnRow",componentId:"sc-b0b56a0c-8"})`
  display: flex;
  gap: 1.1rem;
  margin-top: 2rem;
  transform: translateZ(50px);
  @media (max-width: 980px) { justify-content: center; flex-wrap: wrap; }
`,J=(0,e.default)(f.motion.a).withConfig({displayName:"Hero__BtnPrimary",componentId:"sc-b0b56a0c-9"})`
  padding: 1rem 2.1rem;
  border-radius: 14px;
  font-weight: 800;
  letter-spacing: 0.02em;
  color: #001016;
  background: linear-gradient(135deg, #38bdf8, #2dd4bf);
  border: 1px solid rgba(255,255,255,0.5);
  box-shadow: 0 12px 32px rgba(0,212,255,0.35), inset 0 1px 0 #fff, inset 0 -3px 8px rgba(0,0,0,0.18);
  transform-style: preserve-3d;
  position: relative;
  cursor: pointer;
  &::after {
    content: '';
    position: absolute;
    inset: 6px;
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.35);
    pointer-events: none;
  }
`,K=(0,e.default)(f.motion.a).withConfig({displayName:"Hero__BtnGhost",componentId:"sc-b0b56a0c-10"})`
  padding: 1rem 2.1rem;
  border-radius: 14px;
  font-weight: 700;
  color: #e6fdff;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.18);
  backdrop-filter: blur(14px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.18);
  cursor: pointer;
`,L=(0,e.default)(f.motion.div).withConfig({displayName:"Hero__MetaRow",componentId:"sc-b0b56a0c-11"})`
  display: flex;
  gap: 2.2rem;
  margin-top: 2.4rem;
  transform: translateZ(30px);
  @media (max-width: 980px) { justify-content: center; }
`,M=e.default.div.withConfig({displayName:"Hero__Meta",componentId:"sc-b0b56a0c-12"})`
  b { display: block; font-size: 1.6rem; color: #fff; text-shadow: 0 0 18px rgba(0,212,255,0.6); }
  span { font-size: 0.85rem; color: rgba(255,255,255,0.6); letter-spacing: 0.06em; }
`,N=(0,e.default)(f.motion.div).withConfig({displayName:"Hero__Stage",componentId:"sc-b0b56a0c-13"})`
  position: relative;
  height: 560px;
  display: flex;
  align-items: center;
  justify-content: center;
  transform-style: preserve-3d;
  z-index: 2;
  overflow: hidden;
  border-radius: 24px;
  @media (max-width: 980px) { height: 400px; }
  @media (max-width: 560px) { height: 340px; }
`,O=e.default.div.withConfig({displayName:"Hero__StageScale",componentId:"sc-b0b56a0c-14"})`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  transform-style: preserve-3d;
  @media (max-width: 980px) { transform: scale(0.82); }
  @media (max-width: 560px) { transform: scale(0.66); }
`,P=e.default.div.withConfig({displayName:"Hero__CubeScene",componentId:"sc-b0b56a0c-15"})`
  width: 200px;
  height: 200px;
  transform-style: preserve-3d;
  transform: translateZ(50px);
  position: relative;
  z-index: 3;
`,Q=e.default.div.withConfig({displayName:"Hero__Cube",componentId:"sc-b0b56a0c-16"})`
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
  animation: ${x} 16s linear infinite;
`,R=e.default.div.withConfig({displayName:"Hero__Face",componentId:"sc-b0b56a0c-17"})`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  border-radius: 22px;
  background: ${a=>a.$bg};
  border: 1px solid rgba(255, 255, 255, 0.22);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  backface-visibility: hidden;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), inset 0 0 40px rgba(0, 0, 0, 0.28), 0 20px 60px rgba(0, 0, 0, 0.45);
  transform: ${a=>a.$t};
  .face-icon { font-size: 2.5rem; line-height: 1; filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.4)); }
  .face-label { font-size: 0.72rem; font-weight: 800; letter-spacing: 0.24em; color: rgba(255, 255, 255, 0.92); }
  .face-sub { font-size: 0.68rem; font-weight: 600; letter-spacing: 0.08em; color: rgba(255, 255, 255, 0.65); }
`,S=e.default.div.withConfig({displayName:"Hero__Halo",componentId:"sc-b0b56a0c-18"})`
  position: absolute;
  width: 340px;
  height: 340px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(56,189,248,0.16), rgba(148,163,184,0.08) 45%, transparent 70%);
  filter: blur(12px);
  transform: translateZ(-90px);
  pointer-events: none;
`,T=e.default.div.withConfig({displayName:"Hero__Orbit",componentId:"sc-b0b56a0c-19"})`
  position: absolute;
  width: 330px;
  height: 330px;
  transform-style: preserve-3d;
  animation: ${y} 14s linear infinite;
  pointer-events: none;
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 1px dashed rgba(0,212,255,0.35);
    box-shadow: 0 0 30px rgba(0,212,255,0.2);
  }
`,U=e.default.div.withConfig({displayName:"Hero__Chip",componentId:"sc-b0b56a0c-20"})`
  position: absolute;
  left: ${a=>a.$x};
  top: ${a=>a.$y};
  transform: translateZ(${a=>a.$z});
  padding: 0.6rem 1rem;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: 700;
  color: #eafcff;
  background: linear-gradient(180deg, rgba(10,16,30,0.85), rgba(10,16,30,0.6));
  border: 1px solid rgba(255,255,255,0.22);
  backdrop-filter: blur(16px);
  box-shadow: 0 14px 40px rgba(0,0,0,0.45), 0 0 24px rgba(0,212,255,0.18), inset 0 1px 0 rgba(255,255,255,0.3);
  animation: ${w} 5s ease-in-out infinite;
  animation-delay: ${a=>a.$delay};
  white-space: nowrap;
  z-index: 5;
  pointer-events: none;
`,V=(0,e.default)(f.motion.div).withConfig({displayName:"Hero__ScrollHint",componentId:"sc-b0b56a0c-21"})`
  position: absolute;
  bottom: 1.4rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: rgba(255,255,255,0.55);
  font-size: 0.75rem;
  letter-spacing: 0.28em;
  z-index: 3;
`,W=e.default.div.withConfig({displayName:"Hero__Mouse",componentId:"sc-b0b56a0c-22"})`
  width: 26px;
  height: 42px;
  border: 2px solid rgba(255,255,255,0.35);
  border-radius: 16px;
  position: relative;
  &::after {
    content: '';
    position: absolute;
    top: 7px;
    left: 50%;
    width: 4px;
    height: 8px;
    margin-left: -2px;
    border-radius: 4px;
    background: #00d4ff;
    box-shadow: 0 0 10px #00d4ff;
    animation: ${w} 1.8s ease-in-out infinite;
  }
`;a.s(["default",0,()=>{let a=["Full-Stack Developer","React • Next.js • 3D Web","Problem Solver","UI / UX Crafter"],[d,e]=(0,c.useState)(0),[f,g]=(0,c.useState)("");(0,c.useEffect)(()=>{let b=a[d],c=0,f=setInterval(()=>{c<b.length?(g(b.slice(0,c+1)),c++):(clearInterval(f),setTimeout(()=>{e(b=>(b+1)%a.length),g("")},2e3))},55);return()=>clearInterval(f)},[d]);let h=(0,c.useRef)(null),i=j(0),k=j(0),l=t(i,{stiffness:90,damping:18}),m=t(k,{stiffness:90,damping:18}),n=r(l,[-.5,.5],[-6,6]),o=r(m,[-.5,.5],[5,-5]),[p,q]=(0,c.useState)({x:0,y:0});(0,c.useEffect)(()=>{let a=o.on("change",a=>q(b=>({...b,x:a}))),b=n.on("change",a=>q(b=>({...b,y:a})));return()=>{a(),b()}},[o,n]);let s=a=>document.getElementById(a)?.scrollIntoView({behavior:"smooth"});return(0,b.jsxs)(A,{id:"hero",ref:h,onMouseMove:a=>{let b=h.current?.getBoundingClientRect();b&&(i.set((a.clientX-b.left)/b.width-.5),k.set((a.clientY-b.top)/b.height-.5))},children:[(0,b.jsxs)(B,{style:{rotateX:o,rotateY:n},initial:{opacity:0,y:40},animate:{opacity:1,y:0},transition:{duration:.9},children:[(0,b.jsxs)(C,{initial:{opacity:0,scale:.9},animate:{opacity:1,scale:1},transition:{delay:.1},children:[(0,b.jsx)(E,{})," AVAILABLE FOR OPPORTUNITIES • COIMBATORE, IN"]}),(0,b.jsx)(F,{initial:{opacity:0,y:50,rotateX:-18},animate:{opacity:1,y:0,rotateX:0},transition:{duration:1,ease:[.22,1,.36,1]},children:"S.Saran"}),(0,b.jsxs)(G,{children:[(0,b.jsx)("span",{style:{color:"#00d4ff"},children:">_ "}),f,(0,b.jsx)(D,{animate:{opacity:[1,0,1]},transition:{duration:.9,repeat:1/0},children:"▍"})]}),(0,b.jsx)(H,{initial:{opacity:0},animate:{opacity:1},transition:{delay:.35,duration:.8},children:"I build immersive, high-performance web experiences — from sleek full-stack apps to interactive 3D interfaces. Obsessed with depth, motion and pixel-perfect detail."}),(0,b.jsxs)(I,{initial:{opacity:0,y:30},animate:{opacity:1,y:0},transition:{delay:.5},children:[(0,b.jsx)(J,{onClick:()=>s("projects"),whileHover:{scale:1.06,rotateX:-6,y:-3},whileTap:{scale:.96},children:"◈ Explore Work"}),(0,b.jsx)(K,{onClick:()=>s("contact"),whileHover:{scale:1.06,y:-3},whileTap:{scale:.96},children:"✉ Contact Me"})]}),(0,b.jsxs)(L,{initial:{opacity:0},animate:{opacity:1},transition:{delay:.7},children:[(0,b.jsxs)(M,{children:[(0,b.jsx)("b",{children:"50+"}),(0,b.jsx)("span",{children:"PROJECTS"})]}),(0,b.jsxs)(M,{children:[(0,b.jsx)("b",{children:"2+ yrs"}),(0,b.jsx)("span",{children:"EXPERIENCE"})]}),(0,b.jsxs)(M,{children:[(0,b.jsx)("b",{children:"10+"}),(0,b.jsx)("span",{children:"TECH STACK"})]})]})]}),(0,b.jsxs)(N,{style:{rotateX:o,rotateY:n},initial:{opacity:0,scale:.9},animate:{opacity:1,scale:1},transition:{duration:1,delay:.2},children:[(0,b.jsx)("div",{style:{position:"absolute",inset:0,transform:"translateZ(-140px)",opacity:.85,pointerEvents:"none"},children:(0,b.jsx)(u,{})}),(0,b.jsxs)(O,{children:[(0,b.jsx)(S,{}),(0,b.jsx)(T,{}),(0,b.jsx)(P,{children:(0,b.jsxs)(Q,{children:[(0,b.jsxs)(R,{$bg:"linear-gradient(135deg, rgba(56,189,248,0.32), rgba(15,35,48,0.72))",$t:"translateZ(100px)",children:[(0,b.jsx)("span",{className:"face-icon",children:"⚛"}),(0,b.jsx)("span",{className:"face-label",children:"REACT"}),(0,b.jsx)("span",{className:"face-sub",children:"88% • Frontend"})]}),(0,b.jsxs)(R,{$bg:"linear-gradient(135deg, rgba(148,163,184,0.28), rgba(20,28,38,0.72))",$t:"rotateY(90deg) translateZ(100px)",children:[(0,b.jsx)("span",{className:"face-icon",children:"▲"}),(0,b.jsx)("span",{className:"face-label",children:"NEXT.JS"}),(0,b.jsx)("span",{className:"face-sub",children:"Full-stack apps"})]}),(0,b.jsxs)(R,{$bg:"linear-gradient(135deg, rgba(45,212,191,0.3), rgba(12,32,30,0.72))",$t:"rotateY(180deg) translateZ(100px)",children:[(0,b.jsx)("span",{className:"face-icon",children:"◈"}),(0,b.jsx)("span",{className:"face-label",children:"TYPESCRIPT"}),(0,b.jsx)("span",{className:"face-sub",children:"78% • Type-safe"})]}),(0,b.jsxs)(R,{$bg:"linear-gradient(135deg, rgba(148,163,184,0.28), rgba(20,28,38,0.72))",$t:"rotateY(-90deg) translateZ(100px)",children:[(0,b.jsx)("span",{className:"face-icon",children:"⬢"}),(0,b.jsx)("span",{className:"face-label",children:"NODE.JS"}),(0,b.jsx)("span",{className:"face-sub",children:"74% • Backend"})]}),(0,b.jsxs)(R,{$bg:"linear-gradient(135deg, rgba(56,189,248,0.32), rgba(15,35,48,0.72))",$t:"rotateX(90deg) translateZ(100px)",children:[(0,b.jsx)("span",{className:"face-icon",children:"✦"}),(0,b.jsx)("span",{className:"face-label",children:"2+ YEARS"}),(0,b.jsx)("span",{className:"face-sub",children:"Experience"})]}),(0,b.jsxs)(R,{$bg:"linear-gradient(135deg, rgba(148,163,184,0.28), rgba(20,28,38,0.72))",$t:"rotateX(-90deg) translateZ(100px)",children:[(0,b.jsx)("span",{className:"face-icon",children:"●"}),(0,b.jsx)("span",{className:"face-label",children:"50+ PROJECTS"}),(0,b.jsx)("span",{className:"face-sub",children:"Shipped"})]})]})}),(0,b.jsx)(U,{$x:"3%",$y:"9%",$z:"80px",$delay:"0s",children:"⚛ React"}),(0,b.jsx)(U,{$x:"65%",$y:"5%",$z:"100px",$delay:"-1.4s",children:"▲ Next.js"}),(0,b.jsx)(U,{$x:"63%",$y:"74%",$z:"60px",$delay:"-2.6s",children:"◈ TypeScript"}),(0,b.jsx)(U,{$x:"3%",$y:"74%",$z:"90px",$delay:"-3.8s",children:"⬢ Node.js"})]}),(0,b.jsxs)("div",{style:{position:"absolute",bottom:8,fontSize:"0.68rem",letterSpacing:"0.3em",color:"rgba(255,255,255,0.4)",transform:"translateZ(20px)"},children:["3D TILT • ",Math.round(p.y),"° / ",Math.round(p.x),"°"]})]}),(0,b.jsxs)(V,{animate:{opacity:[.4,1,.4],y:[0,8,0]},transition:{duration:2,repeat:1/0},children:[(0,b.jsx)(W,{}),"SCROLL TO EXPLORE"]})]})}],57005)},92434,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"warnOnce",{enumerable:!0,get:function(){return d}});let d=a=>{}},4987,(a,b,c)=>{"use strict";function d({widthInt:a,heightInt:b,blurWidth:c,blurHeight:d,blurDataURL:e,objectFit:f}){let g=c?40*c:a,h=d?40*d:b,i=g&&h?`viewBox='0 0 ${g} ${h}'`:"";return`%3Csvg xmlns='http://www.w3.org/2000/svg' ${i}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${i?"none":"contain"===f?"xMidYMid":"cover"===f?"xMidYMid slice":"none"}' style='filter: url(%23b);' href='${e}'/%3E%3C/svg%3E`}Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"getImageBlurSvg",{enumerable:!0,get:function(){return d}})},345,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0});var d={VALID_LOADERS:function(){return f},imageConfigDefault:function(){return g}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=["default","imgix","cloudinary","akamai","custom"],g={deviceSizes:[640,750,828,1080,1200,1920,2048,3840],imageSizes:[32,48,64,96,128,256,384],path:"/_next/image",loader:"default",loaderFile:"",domains:[],disableStaticImages:!1,minimumCacheTTL:14400,formats:["image/webp"],maximumDiskCacheSize:void 0,maximumRedirects:3,maximumResponseBody:5e7,dangerouslyAllowLocalIP:!1,dangerouslyAllowSVG:!1,contentSecurityPolicy:"script-src 'none'; frame-src 'none'; sandbox;",contentDispositionType:"attachment",localPatterns:void 0,remotePatterns:[],qualities:[75],unoptimized:!1}},94915,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"getImgProps",{enumerable:!0,get:function(){return j}}),a.r(92434);let d=a.r(68063),e=a.r(4987),f=a.r(345),g=["-moz-initial","fill","none","scale-down",void 0];function h(a){return void 0!==a.default}function i(a){return void 0===a?a:"number"==typeof a?Number.isFinite(a)?a:NaN:"string"==typeof a&&/^[0-9]+$/.test(a)?parseInt(a,10):NaN}function j({src:a,sizes:b,unoptimized:c=!1,priority:j=!1,preload:k=!1,loading:l,className:m,quality:n,width:o,height:p,fill:q=!1,style:r,overrideSrc:s,onLoad:t,onLoadingComplete:u,placeholder:v="empty",blurDataURL:w,fetchPriority:x,decoding:y="async",layout:z,objectFit:A,objectPosition:B,lazyBoundary:C,lazyRoot:D,...E},F){var G;let H,I,J,{imgConf:K,showAltText:L,blurComplete:M,defaultLoader:N}=F,O=K||f.imageConfigDefault;if("allSizes"in O)H=O;else{let a=[...O.deviceSizes,...O.imageSizes].sort((a,b)=>a-b),b=O.deviceSizes.sort((a,b)=>a-b),c=O.qualities?.sort((a,b)=>a-b);H={...O,allSizes:a,deviceSizes:b,qualities:c}}if(void 0===N)throw Object.defineProperty(Error("images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config"),"__NEXT_ERROR_CODE",{value:"E163",enumerable:!1,configurable:!0});let P=E.loader||N;delete E.loader,delete E.srcSet;let Q="__next_img_default"in P;if(Q){if("custom"===H.loader)throw Object.defineProperty(Error(`Image with src "${a}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`),"__NEXT_ERROR_CODE",{value:"E252",enumerable:!1,configurable:!0})}else{let a=P;P=b=>{let{config:c,...d}=b;return a(d)}}if(z){"fill"===z&&(q=!0);let a={intrinsic:{maxWidth:"100%",height:"auto"},responsive:{width:"100%",height:"auto"}}[z];a&&(r={...r,...a});let c={responsive:"100vw",fill:"100vw"}[z];c&&!b&&(b=c)}let R="",S=i(o),T=i(p);if((G=a)&&"object"==typeof G&&(h(G)||void 0!==G.src)){let b=h(a)?a.default:a;if(!b.src)throw Object.defineProperty(Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(b)}`),"__NEXT_ERROR_CODE",{value:"E460",enumerable:!1,configurable:!0});if(!b.height||!b.width)throw Object.defineProperty(Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(b)}`),"__NEXT_ERROR_CODE",{value:"E48",enumerable:!1,configurable:!0});if(I=b.blurWidth,J=b.blurHeight,w=w||b.blurDataURL,R=b.src,!q)if(S||T){if(S&&!T){let a=S/b.width;T=Math.round(b.height*a)}else if(!S&&T){let a=T/b.height;S=Math.round(b.width*a)}}else S=b.width,T=b.height}let U=!j&&!k&&("lazy"===l||void 0===l);(!(a="string"==typeof a?a:R)||a.startsWith("data:")||a.startsWith("blob:"))&&(c=!0,U=!1),H.unoptimized&&(c=!0),Q&&!H.dangerouslyAllowSVG&&a.split("?",1)[0].endsWith(".svg")&&(c=!0);let V=i(n),W=Object.assign(q?{position:"absolute",height:"100%",width:"100%",left:0,top:0,right:0,bottom:0,objectFit:A,objectPosition:B}:{},L?{}:{color:"transparent"},r),X=M||"empty"===v?null:"blur"===v?`url("data:image/svg+xml;charset=utf-8,${(0,e.getImageBlurSvg)({widthInt:S,heightInt:T,blurWidth:I,blurHeight:J,blurDataURL:w||"",objectFit:W.objectFit})}")`:`url("${v}")`,Y=g.includes(W.objectFit)?"fill"===W.objectFit?"100% 100%":"cover":W.objectFit,Z=X?{backgroundSize:Y,backgroundPosition:W.objectPosition||"50% 50%",backgroundRepeat:"no-repeat",backgroundImage:X}:{},$=function({config:a,src:b,unoptimized:c,width:e,quality:f,sizes:g,loader:h}){if(c){let a=(0,d.getDeploymentId)();if(b.startsWith("/")&&!b.startsWith("//")&&a){let c=b.includes("?")?"&":"?";b=`${b}${c}dpl=${a}`}return{src:b,srcSet:void 0,sizes:void 0}}let{widths:i,kind:j}=function({deviceSizes:a,allSizes:b},c,d){if(d){let c=/(^|\s)(1?\d?\d)vw/g,e=[];for(let a;a=c.exec(d);)e.push(parseInt(a[2]));if(e.length){let c=.01*Math.min(...e);return{widths:b.filter(b=>b>=a[0]*c),kind:"w"}}return{widths:b,kind:"w"}}return"number"!=typeof c?{widths:a,kind:"w"}:{widths:[...new Set([c,2*c].map(a=>b.find(b=>b>=a)||b[b.length-1]))],kind:"x"}}(a,e,g),k=i.length-1;return{sizes:g||"w"!==j?g:"100vw",srcSet:i.map((c,d)=>`${h({config:a,src:b,quality:f,width:c})} ${"w"===j?c:d+1}${j}`).join(", "),src:h({config:a,src:b,quality:f,width:i[k]})}}({config:H,src:a,unoptimized:c,width:S,quality:V,sizes:b,loader:P}),_=U?"lazy":l;return{props:{...E,loading:_,fetchPriority:x,width:S,height:T,decoding:y,className:m,style:{...W,...Z},sizes:$.sizes,srcSet:$.srcSet,src:s||$.src},meta:{unoptimized:c,preload:k||j,placeholder:v,fill:q}}}},94613,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"default",{enumerable:!0,get:function(){return f}});let d=a.r(72131),e=()=>{};function f(a){let{headManager:b,reduceComponentsToState:c}=a;function f(){if(b&&b.mountedInstances){let a=d.Children.toArray(Array.from(b.mountedInstances).filter(Boolean));b.updateHead(c(a))}}return b?.mountedInstances?.add(a.children),f(),e(()=>(b?.mountedInstances?.add(a.children),()=>{b?.mountedInstances?.delete(a.children)})),e(()=>(b&&(b._pendingUpdate=f),()=>{b&&(b._pendingUpdate=f)})),null}},92966,(a,b,c)=>{"use strict";b.exports=a.r(42602).vendored.contexts.HeadManagerContext},58018,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0});var d={default:function(){return p},defaultHead:function(){return l}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(33354),g=a.r(46058),h=a.r(87924),i=g._(a.r(72131)),j=f._(a.r(94613)),k=a.r(92966);function l(){return[(0,h.jsx)("meta",{charSet:"utf-8"},"charset"),(0,h.jsx)("meta",{name:"viewport",content:"width=device-width"},"viewport")]}function m(a,b){return"string"==typeof b||"number"==typeof b?a:b.type===i.default.Fragment?a.concat(i.default.Children.toArray(b.props.children).reduce((a,b)=>"string"==typeof b||"number"==typeof b?a:a.concat(b),[])):a.concat(b)}a.r(92434);let n=["name","httpEquiv","charSet","itemProp"];function o(a){let b,c,d,e;return a.reduce(m,[]).reverse().concat(l().reverse()).filter((b=new Set,c=new Set,d=new Set,e={},a=>{let f=!0,g=!1;if(a.key&&"number"!=typeof a.key&&a.key.indexOf("$")>0){g=!0;let c=a.key.slice(a.key.indexOf("$")+1);b.has(c)?f=!1:b.add(c)}switch(a.type){case"title":case"base":c.has(a.type)?f=!1:c.add(a.type);break;case"meta":for(let b=0,c=n.length;b<c;b++){let c=n[b];if(a.props.hasOwnProperty(c))if("charSet"===c)d.has(c)?f=!1:d.add(c);else{let b=a.props[c],d=e[c]||new Set;("name"!==c||!g)&&d.has(b)?f=!1:(d.add(b),e[c]=d)}}}return f})).reverse().map((a,b)=>{let c=a.key||b;return i.default.cloneElement(a,{key:c})})}let p=function({children:a}){let b=(0,i.useContext)(k.HeadManagerContext);return(0,h.jsx)(j.default,{reduceComponentsToState:o,headManager:b,children:a})};("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},4486,(a,b,c)=>{"use strict";b.exports=a.r(42602).vendored.contexts.ImageConfigContext},53773,(a,b,c)=>{"use strict";b.exports=a.r(42602).vendored.contexts.RouterContext},35444,(a,b,c)=>{"use strict";function d(a,b){let c=a||75;return b?.qualities?.length?b.qualities.reduce((a,b)=>Math.abs(b-c)<Math.abs(a-c)?b:a,0):c}Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"findClosestQuality",{enumerable:!0,get:function(){return d}})},2305,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"default",{enumerable:!0,get:function(){return g}});let d=a.r(35444),e=a.r(68063);function f({config:a,src:b,width:c,quality:f}){if(b.startsWith("/")&&b.includes("?")&&a.localPatterns?.length===1&&"**"===a.localPatterns[0].pathname&&""===a.localPatterns[0].search)throw Object.defineProperty(Error(`Image with src "${b}" is using a query string which is not configured in images.localPatterns.
Read more: https://nextjs.org/docs/messages/next-image-unconfigured-localpatterns`),"__NEXT_ERROR_CODE",{value:"E871",enumerable:!1,configurable:!0});let g=(0,d.findClosestQuality)(f,a),h=(0,e.getDeploymentId)();return`${a.path}?url=${encodeURIComponent(b)}&w=${c}&q=${g}${b.startsWith("/")&&h?`&dpl=${h}`:""}`}f.__next_img_default=!0;let g=f},8591,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"useMergedRef",{enumerable:!0,get:function(){return e}});let d=a.r(72131);function e(a,b){let c=(0,d.useRef)(null),e=(0,d.useRef)(null);return(0,d.useCallback)(d=>{if(null===d){let a=c.current;a&&(c.current=null,a());let b=e.current;b&&(e.current=null,b())}else a&&(c.current=f(a,d)),b&&(e.current=f(b,d))},[a,b])}function f(a,b){if("function"!=typeof a)return a.current=b,()=>{a.current=null};{let c=a(b);return"function"==typeof c?c:()=>a(null)}}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},67161,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"Image",{enumerable:!0,get:function(){return u}});let d=a.r(33354),e=a.r(46058),f=a.r(87924),g=e._(a.r(72131)),h=d._(a.r(35112)),i=d._(a.r(58018)),j=a.r(94915),k=a.r(345),l=a.r(4486);a.r(92434);let m=a.r(53773),n=d._(a.r(2305)),o=a.r(8591),p={deviceSizes:[640,750,828,1080,1200,1920,2048,3840],imageSizes:[32,48,64,96,128,256,384],qualities:[75],path:"/_next/image",loader:"default",dangerouslyAllowSVG:!1,unoptimized:!1};function q(a,b,c,d,e,f,g){let h=a?.src;a&&a["data-loaded-src"]!==h&&(a["data-loaded-src"]=h,("decode"in a?a.decode():Promise.resolve()).catch(()=>{}).then(()=>{if(a.parentElement&&a.isConnected){if("empty"!==b&&e(!0),c?.current){let b=new Event("load");Object.defineProperty(b,"target",{writable:!1,value:a});let d=!1,e=!1;c.current({...b,nativeEvent:b,currentTarget:a,target:a,isDefaultPrevented:()=>d,isPropagationStopped:()=>e,persist:()=>{},preventDefault:()=>{d=!0,b.preventDefault()},stopPropagation:()=>{e=!0,b.stopPropagation()}})}d?.current&&d.current(a)}}))}function r(a){return g.use?{fetchPriority:a}:{fetchpriority:a}}globalThis.__NEXT_IMAGE_IMPORTED=!0;let s=(0,g.forwardRef)(({src:a,srcSet:b,sizes:c,height:d,width:e,decoding:h,className:i,style:j,fetchPriority:k,placeholder:l,loading:m,unoptimized:n,fill:p,onLoadRef:s,onLoadingCompleteRef:t,setBlurComplete:u,setShowAltText:v,sizesInput:w,onLoad:x,onError:y,...z},A)=>{let B=(0,g.useCallback)(a=>{a&&(y&&(a.src=a.src),a.complete&&q(a,l,s,t,u,n,w))},[a,l,s,t,u,y,n,w]),C=(0,o.useMergedRef)(A,B);return(0,f.jsx)("img",{...z,...r(k),loading:m,width:e,height:d,decoding:h,"data-nimg":p?"fill":"1",className:i,style:j,sizes:c,srcSet:b,src:a,ref:C,onLoad:a=>{q(a.currentTarget,l,s,t,u,n,w)},onError:a=>{v(!0),"empty"!==l&&u(!0),y&&y(a)}})});function t({isAppRouter:a,imgAttributes:b}){let c={as:"image",imageSrcSet:b.srcSet,imageSizes:b.sizes,crossOrigin:b.crossOrigin,referrerPolicy:b.referrerPolicy,...r(b.fetchPriority)};return a&&h.default.preload?(h.default.preload(b.src,c),null):(0,f.jsx)(i.default,{children:(0,f.jsx)("link",{rel:"preload",href:b.srcSet?void 0:b.src,...c},"__nimg-"+b.src+b.srcSet+b.sizes)})}let u=(0,g.forwardRef)((a,b)=>{let c=(0,g.useContext)(m.RouterContext),d=(0,g.useContext)(l.ImageConfigContext),e=(0,g.useMemo)(()=>{let a=p||d||k.imageConfigDefault,b=[...a.deviceSizes,...a.imageSizes].sort((a,b)=>a-b),c=a.deviceSizes.sort((a,b)=>a-b),e=a.qualities?.sort((a,b)=>a-b);return{...a,allSizes:b,deviceSizes:c,qualities:e,localPatterns:d?.localPatterns}},[d]),{onLoad:h,onLoadingComplete:i}=a,o=(0,g.useRef)(h);(0,g.useEffect)(()=>{o.current=h},[h]);let q=(0,g.useRef)(i);(0,g.useEffect)(()=>{q.current=i},[i]);let[r,u]=(0,g.useState)(!1),[v,w]=(0,g.useState)(!1),{props:x,meta:y}=(0,j.getImgProps)(a,{defaultLoader:n.default,imgConf:e,blurComplete:r,showAltText:v});return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(s,{...x,unoptimized:y.unoptimized,placeholder:y.placeholder,fill:y.fill,onLoadRef:o,onLoadingCompleteRef:q,setBlurComplete:u,setShowAltText:w,sizesInput:a.sizes,ref:b}),y.preload?(0,f.jsx)(t,{isAppRouter:!c,imgAttributes:x}):null]})});("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},33095,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0});var d={default:function(){return k},getImageProps:function(){return j}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(33354),g=a.r(94915),h=a.r(67161),i=f._(a.r(2305));function j(a){let{props:b}=(0,g.getImgProps)(a,{defaultLoader:i.default,imgConf:{deviceSizes:[640,750,828,1080,1200,1920,2048,3840],imageSizes:[32,48,64,96,128,256,384],qualities:[75],path:"/_next/image",loader:"default",dangerouslyAllowSVG:!1,unoptimized:!1}});for(let[a,c]of Object.entries(b))void 0===c&&delete b[a];return{props:b}}let k=h.Image},71987,(a,b,c)=>{b.exports=a.r(33095)},1694,a=>{"use strict";var b=a.i(87924),c=a.i(72131),d=a.i(75716);let e=d.default.div.withConfig({displayName:"TiltCard__TiltWrapper",componentId:"sc-f99ffbdf-0"})`
  perspective: 1200px;
  transform-style: preserve-3d;
  width: 100%;
  height: 100%;
`,f=d.default.div.withConfig({displayName:"TiltCard__TiltInner",componentId:"sc-f99ffbdf-1"})`
  transform: rotateX(${a=>a.$rx}deg) rotateY(${a=>a.$ry}deg) ${a=>a.$hover?"translateZ(12px) scale3d(1.015,1.015,1.015)":"translateZ(0)"};
  transform-style: preserve-3d;
  transition: ${a=>a.$hover?"transform 0.08s linear":"transform 0.6s cubic-bezier(0.22,1,0.36,1)"};
  position: relative;
  width: 100%;
  height: 100%;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    opacity: ${a=>+!!a.$hover};
    transition: opacity 0.4s ease;
    background: radial-gradient(
      600px circle at ${a=>a.$glareX}% ${a=>a.$glareY}%,
      rgba(255, 255, 255, 0.14),
      rgba(0, 212, 255, 0.06) 40%,
      transparent 65%
    );
    mix-blend-mode: screen;
  }
`;a.s(["default",0,({children:a,max:d=12,className:g,style:h})=>{let i=(0,c.useRef)(null),[j,k]=(0,c.useState)({rx:0,ry:0,gx:50,gy:50,hover:!1}),l=(0,c.useCallback)(a=>{let b=i.current;if(!b)return;let c=b.getBoundingClientRect(),e=(a.clientX-c.left)/c.width,f=(a.clientY-c.top)/c.height,g=(e-.5)*d*2;k({rx:(.5-f)*d*2,ry:g,gx:100*e,gy:100*f,hover:!0})},[d]);return(0,b.jsx)(e,{$rx:j.rx,$ry:j.ry,$glareX:j.gx,$glareY:j.gy,$hover:j.hover,className:g,style:h,onMouseMove:l,onMouseLeave:()=>k({rx:0,ry:0,gx:50,gy:50,hover:!1}),children:(0,b.jsx)(f,{ref:i,$rx:j.rx,$ry:j.ry,$glareX:j.gx,$glareY:j.gy,$hover:j.hover,onMouseMove:l,onMouseLeave:()=>k({rx:0,ry:0,gx:50,gy:50,hover:!1}),children:a})})}])},13919,a=>{"use strict";var b=a.i(87924),c=a.i(75716),d=a.i(46271);let e=c.default.div.withConfig({displayName:"SectionHeading__HeadingWrap",componentId:"sc-983b93e8-0"})`
  text-align: center;
  margin-bottom: 3.5rem;
  perspective: 900px;
  position: relative;
  z-index: 2;
`,f=(0,c.default)(d.motion.span).withConfig({displayName:"SectionHeading__Eyebrow",componentId:"sc-983b93e8-1"})`
  display: inline-block;
  font-size: 0.8rem;
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: ${({theme:a})=>a.colors.primary};
  border: 1px solid rgba(0, 212, 255, 0.3);
  background: rgba(0, 212, 255, 0.07);
  padding: 0.45rem 1.1rem;
  border-radius: 999px;
  margin-bottom: 1.1rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 0 24px rgba(0, 212, 255, 0.15), inset 0 1px 0 rgba(255,255,255,0.15);
`,g=(0,c.default)(d.motion.h2).withConfig({displayName:"SectionHeading__Title3D",componentId:"sc-983b93e8-2"})`
  font-size: clamp(2.2rem, 5vw, 3.6rem);
  font-weight: 800;
  margin: 0;
  line-height: 1.05;
  position: relative;
  transform-style: preserve-3d;
  background: linear-gradient(92deg, #f8fafc 10%, #cbd5e1 40%, #38bdf8 65%, #e2e8f0 90%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 6px 24px rgba(0, 212, 255, 0.35)) drop-shadow(0 2px 0 rgba(0,0,0,0.6));
`,h=(0,c.default)(d.motion.p).withConfig({displayName:"SectionHeading__Sub",componentId:"sc-983b93e8-3"})`
  color: ${({theme:a})=>a.colors.textSecondary};
  max-width: 620px;
  margin: 1rem auto 0;
  font-size: 1.05rem;
  line-height: 1.6;
  transform: translateZ(30px);
`;a.s(["default",0,({eyebrow:a,title:c,sub:d})=>(0,b.jsxs)(e,{children:[(0,b.jsx)(f,{initial:{opacity:0,y:16,rotateX:-30},whileInView:{opacity:1,y:0,rotateX:0},viewport:{once:!0},transition:{duration:.5},children:a}),(0,b.jsx)(g,{initial:{opacity:0,y:40,rotateX:-25},whileInView:{opacity:1,y:0,rotateX:0},viewport:{once:!0},transition:{duration:.7,ease:[.22,1,.36,1]},children:c}),d&&(0,b.jsx)(h,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.6,delay:.15},children:d})]})])},59400,a=>{"use strict";var b=a.i(87924),c=a.i(71987),d=a.i(75716),e=a.i(46271),f=a.i(1694),g=a.i(13919);let h=d.default.section.withConfig({displayName:"About__Wrap",componentId:"sc-8e66e85f-0"})`
  padding: 6rem 2rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  perspective: 1400px;
`,i=d.default.div.withConfig({displayName:"About__Grid",componentId:"sc-8e66e85f-1"})`
  max-width: 1180px;
  width: 100%;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 2.5rem;
  align-items: stretch;
  @media (max-width: 900px) { grid-template-columns: 1fr; }
`,j=d.default.div.withConfig({displayName:"About__Card",componentId:"sc-8e66e85f-2"})`
  border-radius: 24px;
  padding: 2.6rem;
  height: 100%;
  transform-style: preserve-3d;
  background: linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03));
  border: 1px solid rgba(255,255,255,0.14);
  backdrop-filter: blur(24px);
  box-shadow: 0 30px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.22);
  position: relative;
  overflow: hidden;
  &::before {
    content: '';
    position: absolute;
    inset: -1px;
    border-radius: inherit;
    padding: 1px;
    background: linear-gradient(135deg, rgba(56,189,248,0.45), transparent 30%, transparent 70%, rgba(148,163,184,0.4));
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }
`,k=d.default.p.withConfig({displayName:"About__Desc",componentId:"sc-8e66e85f-3"})`
  font-size: 1.06rem;
  line-height: 1.7;
  color: rgba(255,255,255,0.72);
  transform: translateZ(28px);
  b, span { color: #67e8f9; }
`,l=d.default.div.withConfig({displayName:"About__Stats",componentId:"sc-8e66e85f-4"})`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-top: 1.8rem;
  transform: translateZ(40px);
  @media (max-width: 600px) { grid-template-columns: 1fr; }
`,m=(0,d.default)(e.motion.div).withConfig({displayName:"About__Stat",componentId:"sc-8e66e85f-5"})`
  text-align: center;
  padding: 1.1rem 0.6rem;
  border-radius: 16px;
  background: rgba(0,212,255,0.07);
  border: 1px solid rgba(0,212,255,0.2);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.15), 0 12px 30px rgba(0,0,0,0.3);
  transform: translateZ(30px);
  b { display: block; font-size: 1.7rem; color: #fff; text-shadow: 0 0 18px rgba(0,212,255,0.7); }
  span { font-size: 0.82rem; color: rgba(255,255,255,0.62); letter-spacing: 0.06em; }
`,n=d.default.div.withConfig({displayName:"About__Visual",componentId:"sc-8e66e85f-6"})`
  border-radius: 24px;
  padding: 1rem;
  transform-style: preserve-3d;
  background: linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02));
  border: 1px solid rgba(255,255,255,0.12);
  backdrop-filter: blur(24px);
  box-shadow: 0 30px 80px rgba(0,0,0,0.5);
  position: relative;
  overflow: hidden;
  min-height: 480px;
  display: flex;
  align-items: center;
  justify-content: center;
`,o=(0,d.default)(e.motion.div).withConfig({displayName:"About__Frame",componentId:"sc-8e66e85f-7"})`
  width: min(320px, 80%);
  height: 430px;
  border-radius: 20px;
  overflow: hidden;
  position: relative;
  transform: translateZ(60px) rotateY(-7deg) rotateX(4deg);
  border: 1px solid rgba(255,255,255,0.25);
  box-shadow: 0 30px 70px rgba(0,0,0,0.6), 0 0 50px rgba(0,212,255,0.25);
`,p=(0,d.default)(e.motion.div).withConfig({displayName:"About__FloatTag",componentId:"sc-8e66e85f-8"})`
  position: absolute;
  top: ${a=>a.$t};
  left: ${a=>a.$l};
  padding: 0.6rem 1rem;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: 700;
  background: rgba(8,14,26,0.8);
  border: 1px solid rgba(0,212,255,0.3);
  backdrop-filter: blur(12px);
  box-shadow: 0 12px 30px rgba(0,0,0,0.5);
  transform: translateZ(90px);
  z-index: 3;
  white-space: nowrap;
`;a.s(["default",0,()=>(0,b.jsxs)(h,{id:"about",children:[(0,b.jsx)(g.default,{eyebrow:"01 • Who I am",title:"About, in 3D depth",sub:"Full-stack developer crafting dimensional, human-centered web experiences."}),(0,b.jsxs)(i,{children:[(0,b.jsx)(f.default,{max:9,children:(0,b.jsxs)(j,{children:[(0,b.jsxs)(k,{children:["Hello! I'm ",(0,b.jsx)("span",{children:"Saran"})," — a ",(0,b.jsx)("b",{children:"Full-Stack Developer"})," with 2+ years building performant apps with ",(0,b.jsx)("span",{children:"React"}),", ",(0,b.jsx)("span",{children:"Next.js"}),", ",(0,b.jsx)("span",{children:"Node.js"})," and ",(0,b.jsx)("span",{children:"TypeScript"}),". I love turning flat ideas into spatial, tactile interfaces with real depth and motion."]}),(0,b.jsx)(k,{style:{marginTop:"1rem"},children:"From e-commerce to realtime collab tools — I obsess over clean architecture, buttery interactions, and 3D storytelling that makes products unforgettable."}),(0,b.jsx)(l,{children:[{n:"50+",l:"PROJECTS"},{n:"2+ yrs",l:"EXPERIENCE"},{n:"10+",l:"STACK"}].map(a=>(0,b.jsx)(m,{whileHover:{y:-6,rotateX:8},children:(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("b",{children:a.n}),(0,b.jsx)("span",{children:a.l})]})},a.l))})]})}),(0,b.jsx)(f.default,{max:14,children:(0,b.jsxs)(n,{children:[(0,b.jsxs)(o,{initial:{opacity:0,y:30},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.7},children:[(0,b.jsx)(c.default,{src:"/profile.jpg",alt:"S.Saran",fill:!0,style:{objectFit:"cover"}}),(0,b.jsx)("div",{style:{position:"absolute",inset:0,background:"linear-gradient(to top, rgba(0,212,255,0.25), transparent 55%)"}})]}),(0,b.jsx)(p,{$t:"12%",$l:"8%",animate:{y:[0,-10,0]},transition:{duration:4,repeat:1/0},children:"◈ 3D-first mindset"}),(0,b.jsx)(p,{$t:"72%",$l:"58%",animate:{y:[0,10,0]},transition:{duration:5,repeat:1/0,delay:.5},children:"⚛ React • Next.js"})]})})]})]})])},53311,a=>{"use strict";var b=a.i(87924),c=a.i(75716),d=a.i(46271),e=a.i(1694),f=a.i(13919);let g=c.default.section.withConfig({displayName:"Skills__Wrap",componentId:"sc-5d0a3589-0"})`
  padding: 6rem 2rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  perspective: 1400px;
`,h=c.default.div.withConfig({displayName:"Skills__Grid",componentId:"sc-5d0a3589-1"})`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.4rem;
  max-width: 1180px;
  width: 100%;
`,i=c.default.div.withConfig({displayName:"Skills__Card",componentId:"sc-5d0a3589-2"})`
  border-radius: 20px;
  padding: 1.8rem;
  height: 100%;
  transform-style: preserve-3d;
  background: linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03));
  border: 1px solid rgba(255,255,255,0.13);
  backdrop-filter: blur(20px);
  box-shadow: 0 20px 50px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.2);
  position: relative;
`,j=c.default.div.withConfig({displayName:"Skills__Top",componentId:"sc-5d0a3589-3"})`
  display: flex;
  align-items: center;
  gap: 0.9rem;
  margin-bottom: 1.1rem;
  transform: translateZ(30px);
`,k=c.default.div.withConfig({displayName:"Skills__Icon",componentId:"sc-5d0a3589-4"})`
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  font-size: 1.6rem;
  background: linear-gradient(135deg, rgba(56,189,248,0.22), rgba(148,163,184,0.14));
  border: 1px solid rgba(255,255,255,0.2);
  box-shadow: 0 10px 26px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.3);
  transform: translateZ(40px) rotateX(8deg);
`,l=c.default.div.withConfig({displayName:"Skills__Bar",componentId:"sc-5d0a3589-5"})`
  height: 10px;
  border-radius: 8px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.08);
  overflow: hidden;
  transform: translateZ(20px);
  box-shadow: inset 0 2px 6px rgba(0,0,0,0.5);
`,m=(0,c.default)(d.motion.div).withConfig({displayName:"Skills__Fill",componentId:"sc-5d0a3589-6"})`
  height: 100%;
  border-radius: 8px;
  background: linear-gradient(90deg, #38bdf8, #2dd4bf);
  box-shadow: 0 0 18px rgba(0,212,255,0.6);
`;a.s(["default",0,()=>(0,b.jsxs)(g,{id:"skills",children:[(0,b.jsx)(f.default,{eyebrow:"02 • Arsenal",title:"Skills with dimension",sub:"Hover any card — true 3D tilt, glare and depth-layered UI."}),(0,b.jsx)(h,{children:[{name:"JavaScript",level:85,icon:"🟨",d:"ES2024 • Async • DOM 3D"},{name:"React / Next.js",level:88,icon:"⚛️",d:"RSC • R3F • Framer Motion"},{name:"TypeScript",level:78,icon:"🔷",d:"Strict • Generics • Zod"},{name:"Node.js",level:74,icon:"🟢",d:"API • Auth • Realtime"},{name:"Three.js / 3D",level:72,icon:"◈",d:"R3F • Shaders • Motion"},{name:"CSS / Motion",level:92,icon:"🎨",d:"3D transforms • Glass"},{name:"Python",level:65,icon:"🐍",d:"Scripting • APIs • AI"},{name:"Git / DevOps",level:80,icon:"📚",d:"CI • Vercel • Docker"}].map((a,c)=>(0,b.jsx)(e.default,{max:13,children:(0,b.jsxs)(i,{children:[(0,b.jsxs)(j,{children:[(0,b.jsx)(k,{children:a.icon}),(0,b.jsxs)("div",{children:[(0,b.jsx)("div",{style:{fontWeight:800,transform:"translateZ(10px)"},children:a.name}),(0,b.jsx)("div",{style:{fontSize:"0.82rem",color:"rgba(255,255,255,0.6)"},children:a.d})]}),(0,b.jsxs)("span",{style:{marginLeft:"auto",fontWeight:800,color:"#67e8f9"},children:[a.level,"%"]})]}),(0,b.jsx)(l,{children:(0,b.jsx)(m,{initial:{width:0},whileInView:{width:`${a.level}%`},viewport:{once:!0},transition:{duration:1.1,delay:.05*c,ease:[.22,1,.36,1]}})})]})},a.name))})]})])},14355,a=>{"use strict";var b=a.i(87924),c=a.i(75716),d=a.i(46271),e=a.i(1694),f=a.i(13919);let g=c.default.section.withConfig({displayName:"Projects__Wrap",componentId:"sc-6848c6b2-0"})`
  padding: 6rem 2rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  perspective: 1500px;
`,h=c.default.div.withConfig({displayName:"Projects__Grid",componentId:"sc-6848c6b2-1"})`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(330px, 1fr));
  gap: 1.6rem;
  max-width: 1180px;
  width: 100%;
`,i=c.default.div.withConfig({displayName:"Projects__Card",componentId:"sc-6848c6b2-2"})`
  border-radius: 22px;
  padding: 0;
  overflow: hidden;
  height: 100%;
  transform-style: preserve-3d;
  background: linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03));
  border: 1px solid rgba(255,255,255,0.14);
  backdrop-filter: blur(22px);
  box-shadow: 0 28px 70px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.2);
`,j=c.default.div.withConfig({displayName:"Projects__Thumb",componentId:"sc-6848c6b2-3"})`
  height: 170px;
  background: ${a=>a.$g};
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3.4rem;
  transform: translateZ(1px);
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(5,6,15,0.85), transparent 60%), radial-gradient(400px 200px at 50% 0%, rgba(255,255,255,0.25), transparent);
  }
  span { transform: translateZ(50px) rotateX(8deg); filter: drop-shadow(0 12px 24px rgba(0,0,0,0.5)); z-index: 1; }
`,k=c.default.div.withConfig({displayName:"Projects__Body",componentId:"sc-6848c6b2-4"})`
  padding: 1.7rem;
  transform-style: preserve-3d;
`,l=c.default.div.withConfig({displayName:"Projects__Tags",componentId:"sc-6848c6b2-5"})`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin: 1rem 0 1.4rem;
  transform: translateZ(24px);
`,m=c.default.span.withConfig({displayName:"Projects__Tag",componentId:"sc-6848c6b2-6"})`
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  padding: 0.32rem 0.7rem;
  border-radius: 999px;
  color: #a5f3fc;
  background: rgba(0,212,255,0.10);
  border: 1px solid rgba(0,212,255,0.28);
`,n=c.default.div.withConfig({displayName:"Projects__BtnRow",componentId:"sc-6848c6b2-7"})`
  display: flex;
  gap: 0.7rem;
  transform: translateZ(32px);
`,o=(0,c.default)(d.motion.a).withConfig({displayName:"Projects__Btn",componentId:"sc-6848c6b2-8"})`
  flex: 1;
  text-align: center;
  padding: 0.75rem;
  border-radius: 12px;
  font-weight: 800;
  font-size: 0.88rem;
  border: 1px solid rgba(0,212,255,0.4);
  color: #d9fbff;
  background: rgba(0,212,255,0.08);
  cursor: pointer;
  &:last-child {
    background: linear-gradient(135deg, #00d4ff, #00ffcc);
    color: #001318;
    border-color: rgba(255,255,255,0.5);
  }
`;a.s(["default",0,()=>(0,b.jsxs)(g,{id:"projects",children:[(0,b.jsx)(f.default,{eyebrow:"03 • Selected work",title:"Projects in orbit",sub:"Tilt, shine and layered depth — every card is a tiny 3D scene."}),(0,b.jsx)(h,{children:[{title:"Nebula Commerce 3D",desc:"Immersive e-commerce with 3D product viewer, cart physics and Stripe checkout.",stack:["Next.js","R3F","Stripe","MongoDB"],icon:"🛒",g:"linear-gradient(135deg,#0c4a6e,#164e63 60%,#1e293b)"},{title:"Orbit Tasks",desc:"Realtime collab board with drag-depth cards, presence and live cursors.",stack:["React","Socket.io","Prisma","Postgres"],icon:"🛰️",g:"linear-gradient(135deg,#134e4a,#0f766e 60%,#1e293b)"},{title:"Atmos Weather Sphere",desc:"Globe-visual weather dashboard with WebGL earth + forecast layers.",stack:["Three.js","API","Chart.js"],icon:"🌐",g:"linear-gradient(135deg,#334155,#475569 60%,#1e293b)"}].map((a,c)=>(0,b.jsx)(e.default,{max:12,children:(0,b.jsxs)(i,{children:[(0,b.jsx)(j,{$g:a.g,children:(0,b.jsx)("span",{children:a.icon})}),(0,b.jsxs)(k,{children:[(0,b.jsxs)("div",{style:{fontSize:"0.78rem",letterSpacing:"0.22em",color:"#67e8f9"},children:["0",c+1," — FEATURED"]}),(0,b.jsx)("h3",{style:{margin:"0.5rem 0",fontSize:"1.4rem",transform:"translateZ(30px)"},children:a.title}),(0,b.jsx)("p",{style:{color:"rgba(255,255,255,0.68)",lineHeight:1.6,transform:"translateZ(18px)"},children:a.desc}),(0,b.jsx)(l,{children:a.stack.map(a=>(0,b.jsx)(m,{children:a},a))}),(0,b.jsxs)(n,{children:[(0,b.jsx)(o,{whileHover:{y:-3},whileTap:{scale:.97},href:"https://github.com",target:"_blank",children:"GitHub"}),(0,b.jsx)(o,{whileHover:{y:-3},whileTap:{scale:.97},href:"https://demo.com",target:"_blank",children:"Live 3D ↗"})]})]})]})},a.title))})]})])},46119,a=>{"use strict";var b=a.i(87924),c=a.i(75716),d=a.i(46271),e=a.i(13919);let f=c.default.section.withConfig({displayName:"Timeline__Wrap",componentId:"sc-3de0cbda-0"})`
  padding: 6rem 2rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  perspective: 1200px;
`,g=c.default.div.withConfig({displayName:"Timeline__Line",componentId:"sc-3de0cbda-1"})`
  position: relative;
  max-width: 860px;
  width: 100%;
  &::before {
    content: '';
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 3px;
    transform: translateX(-50%);
    background: linear-gradient(#38bdf8, #94a3b8, #2dd4bf);
    box-shadow: 0 0 24px rgba(0,212,255,0.5);
    border-radius: 4px;
    @media (max-width: 768px) { left: 22px; }
  }
`,h=(0,c.default)(d.motion.div).withConfig({displayName:"Timeline__Item",componentId:"sc-3de0cbda-2"})`
  display: flex;
  justify-content: ${a=>a.$left?"flex-start":"flex-end"};
  padding: ${a=>a.$left?"0 52% 0 0":"0 0 0 52%"};
  margin-bottom: 1.6rem;
  position: relative;
  transform-style: preserve-3d;
  @media (max-width: 768px) { padding: 0 0 0 58px !important; justify-content: flex-start !important; }
`,i=c.default.div.withConfig({displayName:"Timeline__Card",componentId:"sc-3de0cbda-3"})`
  border-radius: 18px;
  padding: 1.6rem;
  width: 100%;
  max-width: 380px;
  background: linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03));
  border: 1px solid rgba(255,255,255,0.14);
  backdrop-filter: blur(20px);
  box-shadow: 0 20px 50px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.2);
  transform: translateZ(24px) rotateY(-2deg);
  transition: transform 0.4s ease;
  &:hover { transform: translateZ(46px) rotateY(0deg) scale(1.02); }
`,j=c.default.div.withConfig({displayName:"Timeline__Dot",componentId:"sc-3de0cbda-4"})`
  position: absolute;
  left: 50%;
  top: 50%;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  transform: translate(-50%, -50%) translateZ(40px);
  background: radial-gradient(circle at 30% 30%, #fff, #38bdf8 55%, #94a3b8);
  box-shadow: 0 0 0 6px rgba(0,212,255,0.15), 0 0 26px rgba(0,212,255,0.8);
  @media (max-width: 768px) { left: 22px; }
`;a.s(["default",0,()=>(0,b.jsxs)(f,{id:"timeline",children:[(0,b.jsx)(e.default,{eyebrow:"04 • Journey",title:"Flight path",sub:"A glowing 3D timeline — scroll to travel through time."}),(0,b.jsx)(g,{children:[{year:"2022 — Origin",title:"Started building for the web",desc:"HTML/CSS/JS foundations, first 3D CSS experiments and static sites."},{year:"2023 — Ignition",title:"React + motion obsession",desc:"Component architecture, Framer Motion, glassmorphism and micro-interactions."},{year:"2024 — Depth",title:"Full-stack + real 3D",desc:"Next.js, Node APIs, Three.js / R3F — products with true spatial depth."},{year:"2025 — Beyond",title:"Immersive product craft",desc:"Shipping fast, accessible, WebGL-rich experiences that feel alive."}].map((a,c)=>(0,b.jsxs)(h,{$left:c%2==0,initial:{opacity:0,x:c%2==0?-60:60,rotateY:12},whileInView:{opacity:1,x:0,rotateY:0},viewport:{once:!0,margin:"-80px"},transition:{duration:.6},children:[(0,b.jsxs)(i,{children:[(0,b.jsx)("div",{style:{color:"#67e8f9",fontWeight:800,letterSpacing:"0.08em"},children:a.year}),(0,b.jsx)("h4",{style:{margin:"0.5rem 0"},children:a.title}),(0,b.jsx)("p",{style:{color:"rgba(255,255,255,0.65)",lineHeight:1.6,fontSize:"0.95rem"},children:a.desc})]}),(0,b.jsx)(j,{})]},a.year))})]})])},75343,a=>{"use strict";var b=a.i(87924),c=a.i(75716),d=a.i(46271),e=a.i(1694),f=a.i(13919);let g=c.default.section.withConfig({displayName:"Achievements__Wrap",componentId:"sc-e988ffa4-0"})`
  padding: 6rem 2rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  perspective: 1400px;
`,h=c.default.div.withConfig({displayName:"Achievements__Grid",componentId:"sc-e988ffa4-1"})`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.4rem;
  max-width: 1180px;
  width: 100%;
`,i=c.default.div.withConfig({displayName:"Achievements__Card",componentId:"sc-e988ffa4-2"})`
  border-radius: 20px;
  padding: 2rem 1.6rem;
  text-align: center;
  height: 100%;
  transform-style: preserve-3d;
  background: linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.02));
  border: 1px solid rgba(255,255,255,0.13);
  backdrop-filter: blur(20px);
  box-shadow: 0 22px 55px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.2);
  position: relative;
  overflow: hidden;
`,j=c.default.div.withConfig({displayName:"Achievements__Orb",componentId:"sc-e988ffa4-3"})`
  width: 84px;
  height: 84px;
  margin: 0 auto 1rem;
  border-radius: 26px;
  display: grid;
  place-items: center;
  font-size: 2.4rem;
  background: linear-gradient(135deg, rgba(56,189,248,0.22), rgba(148,163,184,0.14));
  border: 1px solid rgba(255,255,255,0.25);
  box-shadow: 0 14px 36px rgba(0,0,0,0.45), 0 0 30px rgba(0,212,255,0.25), inset 0 1px 0 #fff;
  transform: translateZ(50px) rotateX(10deg);
`;a.s(["default",0,()=>(0,b.jsxs)(g,{id:"achievements",children:[(0,b.jsx)(f.default,{eyebrow:"05 • Proof",title:"Achievements unlocked",sub:"Trophy cards floating in 3D space."}),(0,b.jsx)(h,{children:[{icon:"🏆",t:"Hackathon Winner",d:"1st place — 24h build for local businesses."},{icon:"◈",t:"3D Web Pioneer",d:"Shipped R3F + motion experiences users remember."},{icon:"📚",t:"Open Source",d:"Docs, fixes and 3D starters for the community."},{icon:"🚀",t:"Startup Impact",d:"SaaS features used by 1000+ users."},{icon:"🎓",t:"Certified",d:"React, Node, cloud — always leveling up."},{icon:"💡",t:"Innovation Award",d:"Novel spatial UI recognized for creativity."}].map((a,c)=>(0,b.jsx)(e.default,{max:14,children:(0,b.jsxs)(i,{children:[(0,b.jsx)(j,{children:a.icon}),(0,b.jsx)("h3",{style:{transform:"translateZ(30px)",margin:"0 0 0.6rem"},children:a.t}),(0,b.jsx)("p",{style:{color:"rgba(255,255,255,0.65)",lineHeight:1.6,transform:"translateZ(18px)"},children:a.d}),(0,b.jsx)(d.motion.div,{style:{marginTop:"1rem",fontSize:"0.8rem",letterSpacing:"0.2em",color:"#67e8f9"},initial:{opacity:0},whileInView:{opacity:1},viewport:{once:!0},transition:{delay:.06*c},children:"◆ ◆ ◆"})]})},a.t))})]})])},87408,a=>{"use strict";var b=a.i(87924),c=a.i(72131),d=a.i(75716),e=a.i(46271),f=a.i(1694),g=a.i(13919);let h=d.default.section.withConfig({displayName:"Contact__Wrap",componentId:"sc-f0e79985-0"})`
  padding: 6rem 2rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  perspective: 1400px;
`,i=d.default.div.withConfig({displayName:"Contact__Grid",componentId:"sc-f0e79985-1"})`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.6rem;
  max-width: 1120px;
  width: 100%;
  @media (max-width: 900px) { grid-template-columns: 1fr; }
`,j=`
  border-radius: 22px;
  padding: 2.2rem;
  height: 100%;
  transform-style: preserve-3d;
  background: linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03));
  border: 1px solid rgba(255,255,255,0.14);
  backdrop-filter: blur(24px);
  box-shadow: 0 28px 70px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.22);
`,k=d.default.div.withConfig({displayName:"Contact__Card",componentId:"sc-f0e79985-2"})`
  ${j}
`,l=d.default.form.withConfig({displayName:"Contact__FormCard",componentId:"sc-f0e79985-3"})`
  ${j}
`,m=d.default.input.withConfig({displayName:"Contact__Input",componentId:"sc-f0e79985-4"})`
  width: 100%;
  padding: 1rem;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.16);
  background: rgba(0,0,0,0.3);
  color: #fff;
  transform: translateZ(18px);
  &:focus { outline: none; border-color: #00d4ff; box-shadow: 0 0 0 3px rgba(0,212,255,0.2), 0 0 24px rgba(0,212,255,0.25); }
`,n=d.default.textarea.withConfig({displayName:"Contact__Area",componentId:"sc-f0e79985-5"})`
  width: 100%;
  padding: 1rem;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.16);
  background: rgba(0,0,0,0.3);
  color: #fff;
  min-height: 130px;
  transform: translateZ(18px);
  &:focus { outline: none; border-color: #00d4ff; box-shadow: 0 0 0 3px rgba(0,212,255,0.2); }
`,o=(0,d.default)(e.motion.button).withConfig({displayName:"Contact__Send",componentId:"sc-f0e79985-6"})`
  width: 100%;
  padding: 1rem;
  margin-top: 0.6rem;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.4);
  font-weight: 900;
  font-size: 1rem;
  color: #001318;
  background: linear-gradient(135deg, #38bdf8, #2dd4bf);
  box-shadow: 0 14px 36px rgba(0,212,255,0.4), inset 0 1px 0 #fff;
  cursor: pointer;
  transform: translateZ(30px);
`;a.s(["default",0,()=>{let[a,d]=(0,c.useState)({name:"",email:"",message:""}),[e,j]=(0,c.useState)("idle"),[p,q]=(0,c.useState)(""),r=async b=>{b.preventDefault(),j("sending"),q("");try{let b=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)}),c=await b.json();if(!b.ok)throw Error(c.error||"Failed");j("ok"),q("Message launched into orbit — I’ll reply soon!"),d({name:"",email:"",message:""})}catch(a){j("err"),q(a instanceof Error?a.message:"Something broke in hyperspace.")}};return(0,b.jsxs)(h,{id:"contact",children:[(0,b.jsx)(g.default,{eyebrow:"06 • Contact",title:"Open a wormhole",sub:"3D glass form — messages land straight in my inbox."}),(0,b.jsxs)(i,{children:[(0,b.jsx)(f.default,{max:8,children:(0,b.jsxs)(l,{onSubmit:r,children:[p&&(0,b.jsx)("div",{style:{padding:"0.9rem",borderRadius:12,marginBottom:"1rem",background:"ok"===e?"rgba(0,255,150,0.12)":"rgba(255,80,80,0.12)",border:`1px solid ${"ok"===e?"rgba(0,255,150,0.4)":"rgba(255,80,80,0.4)"}`},children:p}),(0,b.jsx)("label",{style:{fontSize:"0.85rem",opacity:.8},children:"NAME"}),(0,b.jsx)(m,{value:a.name,onChange:b=>d({...a,name:b.target.value}),placeholder:"Nova Star",required:!0}),(0,b.jsx)("div",{style:{height:14}}),(0,b.jsx)("label",{style:{fontSize:"0.85rem",opacity:.8},children:"EMAIL"}),(0,b.jsx)(m,{type:"email",value:a.email,onChange:b=>d({...a,email:b.target.value}),placeholder:"you@galaxy.com",required:!0}),(0,b.jsx)("div",{style:{height:14}}),(0,b.jsx)("label",{style:{fontSize:"0.85rem",opacity:.8},children:"MESSAGE"}),(0,b.jsx)(n,{value:a.message,onChange:b=>d({...a,message:b.target.value}),placeholder:"Let's build something dimensional...",required:!0}),(0,b.jsx)(o,{whileHover:{y:-3,scale:1.01},whileTap:{scale:.98},disabled:"sending"===e,children:"sending"===e?"Transmitting…":"🚀 Transmit Message"})]})}),(0,b.jsx)(f.default,{max:10,children:(0,b.jsxs)(k,{children:[(0,b.jsx)("h3",{style:{marginTop:0,fontSize:"1.5rem",transform:"translateZ(28px)"},children:"Let's connect across dimensions"}),[["📧","Email","sarithasaran875@gmail.com"],["📱","Phone","+91 9150689857"],["📍","Base","Coimbatore, Tamil Nadu"],["💼","Status","Open to freelance • full-time"]].map(([a,c,d])=>(0,b.jsxs)("div",{style:{display:"flex",gap:"1rem",alignItems:"center",padding:"0.9rem",marginTop:"0.8rem",borderRadius:14,background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.10)",transform:"translateZ(20px)"},children:[(0,b.jsx)("span",{style:{fontSize:"1.4rem"},children:a}),(0,b.jsxs)("div",{children:[(0,b.jsx)("div",{style:{fontWeight:800},children:c}),(0,b.jsx)("div",{style:{color:"rgba(255,255,255,0.65)"},children:d})]})]},c)),(0,b.jsx)("a",{href:"/admin/messages",style:{display:"block",marginTop:"1rem",textAlign:"center",padding:"0.8rem",borderRadius:12,border:"1px solid rgba(0,212,255,0.35)",color:"#67e8f9"},children:"Admin inbox →"})]})})]})]})}])}];

//# sourceMappingURL=_eda86ccf._.js.map