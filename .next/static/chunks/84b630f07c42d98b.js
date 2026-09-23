(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,67585,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"BailoutToCSR",{enumerable:!0,get:function(){return a}});let i=e.r(32061);function a({reason:e,children:t}){if("u"<typeof window)throw Object.defineProperty(new i.BailoutToCSRError(e),"__NEXT_ERROR_CODE",{value:"E394",enumerable:!1,configurable:!0});return t}},9885,(e,t,r)=>{"use strict";function i(e){return e.split("/").map(e=>encodeURIComponent(e)).join("/")}Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"encodeURIPath",{enumerable:!0,get:function(){return i}})},52157,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"PreloadChunks",{enumerable:!0,get:function(){return l}});let i=e.r(43476),a=e.r(74080),n=e.r(63599),o=e.r(9885),s=e.r(43369);function l({moduleIds:e}){if("u">typeof window)return null;let t=n.workAsyncStorage.getStore();if(void 0===t)return null;let r=[];if(t.reactLoadableManifest&&e){let i=t.reactLoadableManifest;for(let t of e){if(!i[t])continue;let e=i[t].files;r.push(...e)}}if(0===r.length)return null;let l=(0,s.getDeploymentIdQueryOrEmptyString)();return(0,i.jsx)(i.Fragment,{children:r.map(e=>{let r=`${t.assetPrefix}/_next/${(0,o.encodeURIPath)(e)}${l}`;return e.endsWith(".css")?(0,i.jsx)("link",{precedence:"dynamic",href:r,rel:"stylesheet",as:"style",nonce:t.nonce},e):((0,a.preload)(r,{as:"script",fetchPriority:"low",nonce:t.nonce}),null)})})}},69093,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"default",{enumerable:!0,get:function(){return d}});let i=e.r(43476),a=e.r(71645),n=e.r(67585),o=e.r(52157);function s(e){return{default:e&&"default"in e?e.default:e}}let l={loader:()=>Promise.resolve(s(()=>null)),loading:null,ssr:!0},d=function(e){let t={...l,...e},r=(0,a.lazy)(()=>t.loader().then(s)),d=t.loading;function c(e){let s=d?(0,i.jsx)(d,{isLoading:!0,pastDelay:!0,error:null}):null,l=!t.ssr||!!t.loading,c=l?a.Suspense:a.Fragment,p=t.ssr?(0,i.jsxs)(i.Fragment,{children:["u"<typeof window?(0,i.jsx)(o.PreloadChunks,{moduleIds:t.modules}):null,(0,i.jsx)(r,{...e})]}):(0,i.jsx)(n.BailoutToCSR,{reason:"next/dynamic",children:(0,i.jsx)(r,{...e})});return(0,i.jsx)(c,{...l?{fallback:s}:{},children:p})}return c.displayName="LoadableComponent",c}},70703,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"default",{enumerable:!0,get:function(){return a}});let i=e.r(55682)._(e.r(69093));function a(e,t){let r={};"function"==typeof e&&(r.loader=e);let a={...r,...t};return(0,i.default)({...a,modules:a.loadableGenerated?.modules})}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},92349,e=>{"use strict";var t=e.i(43476),r=e.i(71645),i=e.i(70703),a=e.i(97053),n=e.i(46932),o=e.i(86427),s=e.i(37806),l=e.i(47414);function d(e){let t=(0,l.useConstant)(()=>(0,o.motionValue)(e)),{isStatic:i}=(0,r.useContext)(s.MotionConfigContext);if(i){let[,i]=(0,r.useState)(e);(0,r.useEffect)(()=>t.on("change",i),[])}return t}var c=e.i(83352),p=e.i(83411),f=e.i(87022);function u(e){return"number"==typeof e?e:parseFloat(e)}var m=e.i(44230),g=e.i(74008);function h(e,t){let r=d(t()),i=()=>r.set(t());return i(),(0,g.useIsomorphicLayoutEffect)(()=>{let t=()=>f.frame.preRender(i,!1,!0),r=e.map(e=>e.on("change",t));return()=>{r.forEach(e=>e()),(0,f.cancelFrame)(i)}}),r}function b(e,t,r,i){if("function"==typeof e){let t;return o.collectMotionValues.current=[],e(),t=h(o.collectMotionValues.current,e),o.collectMotionValues.current=void 0,t}if(void 0!==r&&!Array.isArray(r)&&"function"!=typeof t){var a=e,n=t,s=r,d=i;let o=(0,l.useConstant)(()=>Object.keys(s)),c=(0,l.useConstant)(()=>({}));for(let e of o)c[e]=b(a,n,s[e],d);return c}let c="function"==typeof t?t:function(...e){let t=!Array.isArray(e[0]),r=t?0:-1,i=e[0+r],a=e[1+r],n=e[2+r],o=e[3+r],s=(0,m.interpolate)(a,n,o);return t?s(i):s}(t,r,i),p=Array.isArray(e)?x(e,c):x([e],([e])=>c(e)),f=Array.isArray(e)?void 0:e.accelerate;return f&&!f.isTransformed&&"function"!=typeof t&&Array.isArray(r)&&i?.clamp!==!1&&(p.accelerate={...f,times:t,keyframes:r,isTransformed:!0,...i?.ease?{ease:i.ease}:{}}),p}function x(e,t){let r=(0,l.useConstant)(()=>[]);return h(e,()=>{r.length=0;let i=e.length;for(let t=0;t<i;t++)r[t]=e[t].get();return t(r)})}function y(e,t={}){return function(e,t={}){let{isStatic:i}=(0,r.useContext)(s.MotionConfigContext),a=()=>(0,p.isMotionValue)(e)?e.get():e;if(i)return b(a);let n=d(a());return(0,r.useInsertionEffect)(()=>(function(e,t,r={}){let i,a=e.get(),n=null,o=a,s="string"==typeof a?a.replace(/[\d.-]/g,""):void 0,l=()=>{n&&(n.stop(),n=null),e.animation=void 0},d=()=>{(()=>{let t=u(e.get()),a=u(o);if(t===a)return l();let s=n?n.getGeneratorVelocity():e.getVelocity();l(),n=new c.JSAnimation({keyframes:[t,a],velocity:s,type:"spring",restDelta:.001,restSpeed:.01,...r,onUpdate:i})})(),e.animation=n??void 0,e.events.animationStart?.notify(),n?.then(()=>{e.animation=void 0,e.events.animationComplete?.notify()})};if(e.attach((e,t)=>{o=e,i=e=>{var r,i;return t((r=e,(i=s)?r+i:r))},f.frame.postRender(d)},l),(0,p.isMotionValue)(t)){let i=!0===r.skipInitialAnimation,a=t.on("change",t=>{var r,a,n,o;i?(i=!1,e.jump((r=t,(a=s)?r+a:r),!1)):e.set((n=t,(o=s)?n+o:n))}),n=e.on("destroy",a);return()=>{a(),n()}}return l})(n,e,t),[n,JSON.stringify(t)]),n}(e,{type:"spring",...t})}e.i(17089);let w=(0,i.default)(()=>e.A(88490),{loadableGenerated:{modules:[52502]},ssr:!1}),v=a.keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`,j=a.keyframes`
  0%,100% { transform: translateY(0) translateZ(0) rotateX(0) rotateY(0); }
  50% { transform: translateY(-16px) translateZ(30px) rotateX(4deg) rotateY(-4deg); }
`,_=a.keyframes`
  from { transform: rotateX(-14deg) rotateY(0deg); }
  to { transform: rotateX(-14deg) rotateY(360deg); }
`,C=a.keyframes`
  from { transform: rotateX(72deg) rotateZ(0deg); }
  to { transform: rotateX(72deg) rotateZ(360deg); }
`,S=a.keyframes`
  0%,100% { box-shadow: 0 0 24px rgba(0,212,255,0.35), 0 0 80px rgba(0,212,255,0.12); }
  50% { box-shadow: 0 0 44px rgba(56,189,248,0.5), 0 0 120px rgba(148,163,184,0.2); }
`,I=a.default.section.withConfig({displayName:"Hero__HeroContainer",componentId:"sc-b0b56a0c-0"})`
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
`,k=(0,a.default)(n.motion.div).withConfig({displayName:"Hero__Left",componentId:"sc-b0b56a0c-1"})`
  transform-style: preserve-3d;
  z-index: 3;
  will-change: transform;
`,N=(0,a.default)(n.motion.div).withConfig({displayName:"Hero__Badge",componentId:"sc-b0b56a0c-2"})`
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
`,$=(0,a.default)(n.motion.span).withConfig({displayName:"Hero__Caret",componentId:"sc-b0b56a0c-3"})`
  color: #00d4ff;
  margin-left: 2px;
  display: inline-block;
`,P=a.default.span.withConfig({displayName:"Hero__Dot",componentId:"sc-b0b56a0c-4"})`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #00ffcc;
  box-shadow: 0 0 12px #00ffcc;
  animation: ${S} 2.2s ease-in-out infinite;
`,O=(0,a.default)(n.motion.h1).withConfig({displayName:"Hero__Name",componentId:"sc-b0b56a0c-5"})`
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
`,E=a.default.div.withConfig({displayName:"Hero__Role3D",componentId:"sc-b0b56a0c-6"})`
  font-size: clamp(1.4rem, 3.4vw, 2.2rem);
  font-weight: 700;
  margin: 0.4rem 0 1rem 0;
  transform: translateZ(55px);
  color: #fff;
  text-shadow: 0 2px 0 rgba(0,0,0,0.6), 0 0 24px rgba(0,212,255,0.5);
  min-height: 3rem;
`,R=(0,a.default)(n.motion.p).withConfig({displayName:"Hero__Desc",componentId:"sc-b0b56a0c-7"})`
  font-size: 1.12rem;
  line-height: 1.7;
  color: rgba(255,255,255,0.72);
  max-width: 560px;
  transform: translateZ(35px);
  @media (max-width: 980px) { margin: 0 auto; }
`,z=(0,a.default)(n.motion.div).withConfig({displayName:"Hero__BtnRow",componentId:"sc-b0b56a0c-8"})`
  display: flex;
  gap: 1.1rem;
  margin-top: 2rem;
  transform: translateZ(50px);
  @media (max-width: 980px) { justify-content: center; flex-wrap: wrap; }
`,T=(0,a.default)(n.motion.a).withConfig({displayName:"Hero__BtnPrimary",componentId:"sc-b0b56a0c-9"})`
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
`,M=(0,a.default)(n.motion.a).withConfig({displayName:"Hero__BtnGhost",componentId:"sc-b0b56a0c-10"})`
  padding: 1rem 2.1rem;
  border-radius: 14px;
  font-weight: 700;
  color: #e6fdff;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.18);
  backdrop-filter: blur(14px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.18);
  cursor: pointer;
`,A=(0,a.default)(n.motion.div).withConfig({displayName:"Hero__MetaRow",componentId:"sc-b0b56a0c-11"})`
  display: flex;
  gap: 2.2rem;
  margin-top: 2.4rem;
  transform: translateZ(30px);
  @media (max-width: 980px) { justify-content: center; }
`,D=a.default.div.withConfig({displayName:"Hero__Meta",componentId:"sc-b0b56a0c-12"})`
  b { display: block; font-size: 1.6rem; color: #fff; text-shadow: 0 0 18px rgba(0,212,255,0.6); }
  span { font-size: 0.85rem; color: rgba(255,255,255,0.6); letter-spacing: 0.06em; }
`,Z=(0,a.default)(n.motion.div).withConfig({displayName:"Hero__Stage",componentId:"sc-b0b56a0c-13"})`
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
`,H=a.default.div.withConfig({displayName:"Hero__StageScale",componentId:"sc-b0b56a0c-14"})`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  transform-style: preserve-3d;
  @media (max-width: 980px) { transform: scale(0.82); }
  @media (max-width: 560px) { transform: scale(0.66); }
`,X=a.default.div.withConfig({displayName:"Hero__CubeScene",componentId:"sc-b0b56a0c-15"})`
  width: 200px;
  height: 200px;
  transform-style: preserve-3d;
  transform: translateZ(50px);
  position: relative;
  z-index: 3;
`,F=a.default.div.withConfig({displayName:"Hero__Cube",componentId:"sc-b0b56a0c-16"})`
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
  animation: ${_} 16s linear infinite;
`,L=a.default.div.withConfig({displayName:"Hero__Face",componentId:"sc-b0b56a0c-17"})`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  border-radius: 22px;
  background: ${e=>e.$bg};
  border: 1px solid rgba(255, 255, 255, 0.22);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  backface-visibility: hidden;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), inset 0 0 40px rgba(0, 0, 0, 0.28), 0 20px 60px rgba(0, 0, 0, 0.45);
  transform: ${e=>e.$t};
  .face-icon { font-size: 2.5rem; line-height: 1; filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.4)); }
  .face-label { font-size: 0.72rem; font-weight: 800; letter-spacing: 0.24em; color: rgba(255, 255, 255, 0.92); }
  .face-sub { font-size: 0.68rem; font-weight: 600; letter-spacing: 0.08em; color: rgba(255, 255, 255, 0.65); }
`,B=a.default.div.withConfig({displayName:"Hero__Halo",componentId:"sc-b0b56a0c-18"})`
  position: absolute;
  width: 340px;
  height: 340px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(56,189,248,0.16), rgba(148,163,184,0.08) 45%, transparent 70%);
  filter: blur(12px);
  transform: translateZ(-90px);
  pointer-events: none;
`,W=a.default.div.withConfig({displayName:"Hero__Orbit",componentId:"sc-b0b56a0c-19"})`
  position: absolute;
  width: 330px;
  height: 330px;
  transform-style: preserve-3d;
  animation: ${C} 14s linear infinite;
  pointer-events: none;
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 1px dashed rgba(0,212,255,0.35);
    box-shadow: 0 0 30px rgba(0,212,255,0.2);
  }
`,G=a.default.div.withConfig({displayName:"Hero__Chip",componentId:"sc-b0b56a0c-20"})`
  position: absolute;
  left: ${e=>e.$x};
  top: ${e=>e.$y};
  transform: translateZ(${e=>e.$z});
  padding: 0.6rem 1rem;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: 700;
  color: #eafcff;
  background: linear-gradient(180deg, rgba(10,16,30,0.85), rgba(10,16,30,0.6));
  border: 1px solid rgba(255,255,255,0.22);
  backdrop-filter: blur(16px);
  box-shadow: 0 14px 40px rgba(0,0,0,0.45), 0 0 24px rgba(0,212,255,0.18), inset 0 1px 0 rgba(255,255,255,0.3);
  animation: ${j} 5s ease-in-out infinite;
  animation-delay: ${e=>e.$delay};
  white-space: nowrap;
  z-index: 5;
  pointer-events: none;
`,Y=(0,a.default)(n.motion.div).withConfig({displayName:"Hero__ScrollHint",componentId:"sc-b0b56a0c-21"})`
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
`,V=a.default.div.withConfig({displayName:"Hero__Mouse",componentId:"sc-b0b56a0c-22"})`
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
    animation: ${j} 1.8s ease-in-out infinite;
  }
`;e.s(["default",0,()=>{let e=["Full-Stack Developer","React • Next.js • 3D Web","Problem Solver","UI / UX Crafter"],[i,a]=(0,r.useState)(0),[n,o]=(0,r.useState)("");(0,r.useEffect)(()=>{let t=e[i],r=0,n=setInterval(()=>{r<t.length?(o(t.slice(0,r+1)),r++):(clearInterval(n),setTimeout(()=>{a(t=>(t+1)%e.length),o("")},2e3))},55);return()=>clearInterval(n)},[i]);let s=(0,r.useRef)(null),l=d(0),c=d(0),p=y(l,{stiffness:90,damping:18}),f=y(c,{stiffness:90,damping:18}),u=b(p,[-.5,.5],[-6,6]),m=b(f,[-.5,.5],[5,-5]),[g,h]=(0,r.useState)({x:0,y:0});(0,r.useEffect)(()=>{let e=m.on("change",e=>h(t=>({...t,x:e}))),t=u.on("change",e=>h(t=>({...t,y:e})));return()=>{e(),t()}},[m,u]);let x=e=>document.getElementById(e)?.scrollIntoView({behavior:"smooth"});return(0,t.jsxs)(I,{id:"hero",ref:s,onMouseMove:e=>{let t=s.current?.getBoundingClientRect();t&&(l.set((e.clientX-t.left)/t.width-.5),c.set((e.clientY-t.top)/t.height-.5))},children:[(0,t.jsxs)(k,{style:{rotateX:m,rotateY:u},initial:{opacity:0,y:40},animate:{opacity:1,y:0},transition:{duration:.9},children:[(0,t.jsxs)(N,{initial:{opacity:0,scale:.9},animate:{opacity:1,scale:1},transition:{delay:.1},children:[(0,t.jsx)(P,{})," AVAILABLE FOR OPPORTUNITIES • COIMBATORE, IN"]}),(0,t.jsx)(O,{initial:{opacity:0,y:50,rotateX:-18},animate:{opacity:1,y:0,rotateX:0},transition:{duration:1,ease:[.22,1,.36,1]},children:"S.Saran"}),(0,t.jsxs)(E,{children:[(0,t.jsx)("span",{style:{color:"#00d4ff"},children:">_ "}),n,(0,t.jsx)($,{animate:{opacity:[1,0,1]},transition:{duration:.9,repeat:1/0},children:"▍"})]}),(0,t.jsx)(R,{initial:{opacity:0},animate:{opacity:1},transition:{delay:.35,duration:.8},children:"I build immersive, high-performance web experiences — from sleek full-stack apps to interactive 3D interfaces. Obsessed with depth, motion and pixel-perfect detail."}),(0,t.jsxs)(z,{initial:{opacity:0,y:30},animate:{opacity:1,y:0},transition:{delay:.5},children:[(0,t.jsx)(T,{onClick:()=>x("projects"),whileHover:{scale:1.06,rotateX:-6,y:-3},whileTap:{scale:.96},children:"◈ Explore Work"}),(0,t.jsx)(M,{onClick:()=>x("contact"),whileHover:{scale:1.06,y:-3},whileTap:{scale:.96},children:"✉ Contact Me"})]}),(0,t.jsxs)(A,{initial:{opacity:0},animate:{opacity:1},transition:{delay:.7},children:[(0,t.jsxs)(D,{children:[(0,t.jsx)("b",{children:"50+"}),(0,t.jsx)("span",{children:"PROJECTS"})]}),(0,t.jsxs)(D,{children:[(0,t.jsx)("b",{children:"2+ yrs"}),(0,t.jsx)("span",{children:"EXPERIENCE"})]}),(0,t.jsxs)(D,{children:[(0,t.jsx)("b",{children:"10+"}),(0,t.jsx)("span",{children:"TECH STACK"})]})]})]}),(0,t.jsxs)(Z,{style:{rotateX:m,rotateY:u},initial:{opacity:0,scale:.9},animate:{opacity:1,scale:1},transition:{duration:1,delay:.2},children:[(0,t.jsx)("div",{style:{position:"absolute",inset:0,transform:"translateZ(-140px)",opacity:.85,pointerEvents:"none"},children:(0,t.jsx)(w,{})}),(0,t.jsxs)(H,{children:[(0,t.jsx)(B,{}),(0,t.jsx)(W,{}),(0,t.jsx)(X,{children:(0,t.jsxs)(F,{children:[(0,t.jsxs)(L,{$bg:"linear-gradient(135deg, rgba(56,189,248,0.32), rgba(15,35,48,0.72))",$t:"translateZ(100px)",children:[(0,t.jsx)("span",{className:"face-icon",children:"⚛"}),(0,t.jsx)("span",{className:"face-label",children:"REACT"}),(0,t.jsx)("span",{className:"face-sub",children:"88% • Frontend"})]}),(0,t.jsxs)(L,{$bg:"linear-gradient(135deg, rgba(148,163,184,0.28), rgba(20,28,38,0.72))",$t:"rotateY(90deg) translateZ(100px)",children:[(0,t.jsx)("span",{className:"face-icon",children:"▲"}),(0,t.jsx)("span",{className:"face-label",children:"NEXT.JS"}),(0,t.jsx)("span",{className:"face-sub",children:"Full-stack apps"})]}),(0,t.jsxs)(L,{$bg:"linear-gradient(135deg, rgba(45,212,191,0.3), rgba(12,32,30,0.72))",$t:"rotateY(180deg) translateZ(100px)",children:[(0,t.jsx)("span",{className:"face-icon",children:"◈"}),(0,t.jsx)("span",{className:"face-label",children:"TYPESCRIPT"}),(0,t.jsx)("span",{className:"face-sub",children:"78% • Type-safe"})]}),(0,t.jsxs)(L,{$bg:"linear-gradient(135deg, rgba(148,163,184,0.28), rgba(20,28,38,0.72))",$t:"rotateY(-90deg) translateZ(100px)",children:[(0,t.jsx)("span",{className:"face-icon",children:"⬢"}),(0,t.jsx)("span",{className:"face-label",children:"NODE.JS"}),(0,t.jsx)("span",{className:"face-sub",children:"74% • Backend"})]}),(0,t.jsxs)(L,{$bg:"linear-gradient(135deg, rgba(56,189,248,0.32), rgba(15,35,48,0.72))",$t:"rotateX(90deg) translateZ(100px)",children:[(0,t.jsx)("span",{className:"face-icon",children:"✦"}),(0,t.jsx)("span",{className:"face-label",children:"2+ YEARS"}),(0,t.jsx)("span",{className:"face-sub",children:"Experience"})]}),(0,t.jsxs)(L,{$bg:"linear-gradient(135deg, rgba(148,163,184,0.28), rgba(20,28,38,0.72))",$t:"rotateX(-90deg) translateZ(100px)",children:[(0,t.jsx)("span",{className:"face-icon",children:"●"}),(0,t.jsx)("span",{className:"face-label",children:"50+ PROJECTS"}),(0,t.jsx)("span",{className:"face-sub",children:"Shipped"})]})]})}),(0,t.jsx)(G,{$x:"3%",$y:"9%",$z:"80px",$delay:"0s",children:"⚛ React"}),(0,t.jsx)(G,{$x:"65%",$y:"5%",$z:"100px",$delay:"-1.4s",children:"▲ Next.js"}),(0,t.jsx)(G,{$x:"63%",$y:"74%",$z:"60px",$delay:"-2.6s",children:"◈ TypeScript"}),(0,t.jsx)(G,{$x:"3%",$y:"74%",$z:"90px",$delay:"-3.8s",children:"⬢ Node.js"})]}),(0,t.jsxs)("div",{style:{position:"absolute",bottom:8,fontSize:"0.68rem",letterSpacing:"0.3em",color:"rgba(255,255,255,0.4)",transform:"translateZ(20px)"},children:["3D TILT • ",Math.round(g.y),"° / ",Math.round(g.x),"°"]})]}),(0,t.jsxs)(Y,{animate:{opacity:[.4,1,.4],y:[0,8,0]},transition:{duration:2,repeat:1/0},children:[(0,t.jsx)(V,{}),"SCROLL TO EXPLORE"]})]})}],92349)},88143,(e,t,r)=>{"use strict";function i({widthInt:e,heightInt:t,blurWidth:r,blurHeight:i,blurDataURL:a,objectFit:n}){let o=r?40*r:e,s=i?40*i:t,l=o&&s?`viewBox='0 0 ${o} ${s}'`:"";return`%3Csvg xmlns='http://www.w3.org/2000/svg' ${l}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${l?"none":"contain"===n?"xMidYMid":"cover"===n?"xMidYMid slice":"none"}' style='filter: url(%23b);' href='${a}'/%3E%3C/svg%3E`}Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"getImageBlurSvg",{enumerable:!0,get:function(){return i}})},87690,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var i={VALID_LOADERS:function(){return n},imageConfigDefault:function(){return o}};for(var a in i)Object.defineProperty(r,a,{enumerable:!0,get:i[a]});let n=["default","imgix","cloudinary","akamai","custom"],o={deviceSizes:[640,750,828,1080,1200,1920,2048,3840],imageSizes:[32,48,64,96,128,256,384],path:"/_next/image",loader:"default",loaderFile:"",domains:[],disableStaticImages:!1,minimumCacheTTL:14400,formats:["image/webp"],maximumDiskCacheSize:void 0,maximumRedirects:3,maximumResponseBody:5e7,dangerouslyAllowLocalIP:!1,dangerouslyAllowSVG:!1,contentSecurityPolicy:"script-src 'none'; frame-src 'none'; sandbox;",contentDispositionType:"attachment",localPatterns:void 0,remotePatterns:[],qualities:[75],unoptimized:!1}},8927,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"getImgProps",{enumerable:!0,get:function(){return d}}),e.r(33525);let i=e.r(43369),a=e.r(88143),n=e.r(87690),o=["-moz-initial","fill","none","scale-down",void 0];function s(e){return void 0!==e.default}function l(e){return void 0===e?e:"number"==typeof e?Number.isFinite(e)?e:NaN:"string"==typeof e&&/^[0-9]+$/.test(e)?parseInt(e,10):NaN}function d({src:e,sizes:t,unoptimized:r=!1,priority:d=!1,preload:c=!1,loading:p,className:f,quality:u,width:m,height:g,fill:h=!1,style:b,overrideSrc:x,onLoad:y,onLoadingComplete:w,placeholder:v="empty",blurDataURL:j,fetchPriority:_,decoding:C="async",layout:S,objectFit:I,objectPosition:k,lazyBoundary:N,lazyRoot:$,...P},O){var E;let R,z,T,{imgConf:M,showAltText:A,blurComplete:D,defaultLoader:Z}=O,H=M||n.imageConfigDefault;if("allSizes"in H)R=H;else{let e=[...H.deviceSizes,...H.imageSizes].sort((e,t)=>e-t),t=H.deviceSizes.sort((e,t)=>e-t),r=H.qualities?.sort((e,t)=>e-t);R={...H,allSizes:e,deviceSizes:t,qualities:r}}if(void 0===Z)throw Object.defineProperty(Error("images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config"),"__NEXT_ERROR_CODE",{value:"E163",enumerable:!1,configurable:!0});let X=P.loader||Z;delete P.loader,delete P.srcSet;let F="__next_img_default"in X;if(F){if("custom"===R.loader)throw Object.defineProperty(Error(`Image with src "${e}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`),"__NEXT_ERROR_CODE",{value:"E252",enumerable:!1,configurable:!0})}else{let e=X;X=t=>{let{config:r,...i}=t;return e(i)}}if(S){"fill"===S&&(h=!0);let e={intrinsic:{maxWidth:"100%",height:"auto"},responsive:{width:"100%",height:"auto"}}[S];e&&(b={...b,...e});let r={responsive:"100vw",fill:"100vw"}[S];r&&!t&&(t=r)}let L="",B=l(m),W=l(g);if((E=e)&&"object"==typeof E&&(s(E)||void 0!==E.src)){let t=s(e)?e.default:e;if(!t.src)throw Object.defineProperty(Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(t)}`),"__NEXT_ERROR_CODE",{value:"E460",enumerable:!1,configurable:!0});if(!t.height||!t.width)throw Object.defineProperty(Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(t)}`),"__NEXT_ERROR_CODE",{value:"E48",enumerable:!1,configurable:!0});if(z=t.blurWidth,T=t.blurHeight,j=j||t.blurDataURL,L=t.src,!h)if(B||W){if(B&&!W){let e=B/t.width;W=Math.round(t.height*e)}else if(!B&&W){let e=W/t.height;B=Math.round(t.width*e)}}else B=t.width,W=t.height}let G=!d&&!c&&("lazy"===p||void 0===p);(!(e="string"==typeof e?e:L)||e.startsWith("data:")||e.startsWith("blob:"))&&(r=!0,G=!1),R.unoptimized&&(r=!0),F&&!R.dangerouslyAllowSVG&&e.split("?",1)[0].endsWith(".svg")&&(r=!0);let Y=l(u),V=Object.assign(h?{position:"absolute",height:"100%",width:"100%",left:0,top:0,right:0,bottom:0,objectFit:I,objectPosition:k}:{},A?{}:{color:"transparent"},b),U=D||"empty"===v?null:"blur"===v?`url("data:image/svg+xml;charset=utf-8,${(0,a.getImageBlurSvg)({widthInt:B,heightInt:W,blurWidth:z,blurHeight:T,blurDataURL:j||"",objectFit:V.objectFit})}")`:`url("${v}")`,q=o.includes(V.objectFit)?"fill"===V.objectFit?"100% 100%":"cover":V.objectFit,J=U?{backgroundSize:q,backgroundPosition:V.objectPosition||"50% 50%",backgroundRepeat:"no-repeat",backgroundImage:U}:{},K=function({config:e,src:t,unoptimized:r,width:a,quality:n,sizes:o,loader:s}){if(r){let e=(0,i.getDeploymentId)();if(t.startsWith("/")&&!t.startsWith("//")&&e){let r=t.includes("?")?"&":"?";t=`${t}${r}dpl=${e}`}return{src:t,srcSet:void 0,sizes:void 0}}let{widths:l,kind:d}=function({deviceSizes:e,allSizes:t},r,i){if(i){let r=/(^|\s)(1?\d?\d)vw/g,a=[];for(let e;e=r.exec(i);)a.push(parseInt(e[2]));if(a.length){let r=.01*Math.min(...a);return{widths:t.filter(t=>t>=e[0]*r),kind:"w"}}return{widths:t,kind:"w"}}return"number"!=typeof r?{widths:e,kind:"w"}:{widths:[...new Set([r,2*r].map(e=>t.find(t=>t>=e)||t[t.length-1]))],kind:"x"}}(e,a,o),c=l.length-1;return{sizes:o||"w"!==d?o:"100vw",srcSet:l.map((r,i)=>`${s({config:e,src:t,quality:n,width:r})} ${"w"===d?r:i+1}${d}`).join(", "),src:s({config:e,src:t,quality:n,width:l[c]})}}({config:R,src:e,unoptimized:r,width:B,quality:Y,sizes:t,loader:X}),Q=G?"lazy":p;return{props:{...P,loading:Q,fetchPriority:_,width:B,height:W,decoding:C,className:f,style:{...V,...J},sizes:K.sizes,srcSet:K.srcSet,src:x||K.src},meta:{unoptimized:r,preload:c||d,placeholder:v,fill:h}}}},98879,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"default",{enumerable:!0,get:function(){return s}});let i=e.r(71645),a="u"<typeof window,n=a?()=>{}:i.useLayoutEffect,o=a?()=>{}:i.useEffect;function s(e){let{headManager:t,reduceComponentsToState:r}=e;function s(){if(t&&t.mountedInstances){let e=i.Children.toArray(Array.from(t.mountedInstances).filter(Boolean));t.updateHead(r(e))}}return a&&(t?.mountedInstances?.add(e.children),s()),n(()=>(t?.mountedInstances?.add(e.children),()=>{t?.mountedInstances?.delete(e.children)})),n(()=>(t&&(t._pendingUpdate=s),()=>{t&&(t._pendingUpdate=s)})),o(()=>(t&&t._pendingUpdate&&(t._pendingUpdate(),t._pendingUpdate=null),()=>{t&&t._pendingUpdate&&(t._pendingUpdate(),t._pendingUpdate=null)})),null}},25633,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var i={default:function(){return g},defaultHead:function(){return p}};for(var a in i)Object.defineProperty(r,a,{enumerable:!0,get:i[a]});let n=e.r(55682),o=e.r(90809),s=e.r(43476),l=o._(e.r(71645)),d=n._(e.r(98879)),c=e.r(42732);function p(){return[(0,s.jsx)("meta",{charSet:"utf-8"},"charset"),(0,s.jsx)("meta",{name:"viewport",content:"width=device-width"},"viewport")]}function f(e,t){return"string"==typeof t||"number"==typeof t?e:t.type===l.default.Fragment?e.concat(l.default.Children.toArray(t.props.children).reduce((e,t)=>"string"==typeof t||"number"==typeof t?e:e.concat(t),[])):e.concat(t)}e.r(33525);let u=["name","httpEquiv","charSet","itemProp"];function m(e){let t,r,i,a;return e.reduce(f,[]).reverse().concat(p().reverse()).filter((t=new Set,r=new Set,i=new Set,a={},e=>{let n=!0,o=!1;if(e.key&&"number"!=typeof e.key&&e.key.indexOf("$")>0){o=!0;let r=e.key.slice(e.key.indexOf("$")+1);t.has(r)?n=!1:t.add(r)}switch(e.type){case"title":case"base":r.has(e.type)?n=!1:r.add(e.type);break;case"meta":for(let t=0,r=u.length;t<r;t++){let r=u[t];if(e.props.hasOwnProperty(r))if("charSet"===r)i.has(r)?n=!1:i.add(r);else{let t=e.props[r],i=a[r]||new Set;("name"!==r||!o)&&i.has(t)?n=!1:(i.add(t),a[r]=i)}}}return n})).reverse().map((e,t)=>{let r=e.key||t;return l.default.cloneElement(e,{key:r})})}let g=function({children:e}){let t=(0,l.useContext)(c.HeadManagerContext);return(0,s.jsx)(d.default,{reduceComponentsToState:m,headManager:t,children:e})};("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},18556,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"ImageConfigContext",{enumerable:!0,get:function(){return n}});let i=e.r(55682)._(e.r(71645)),a=e.r(87690),n=i.default.createContext(a.imageConfigDefault)},65856,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"RouterContext",{enumerable:!0,get:function(){return i}});let i=e.r(55682)._(e.r(71645)).default.createContext(null)},70965,(e,t,r)=>{"use strict";function i(e,t){let r=e||75;return t?.qualities?.length?t.qualities.reduce((e,t)=>Math.abs(t-r)<Math.abs(e-r)?t:e,0):r}Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"findClosestQuality",{enumerable:!0,get:function(){return i}})},1948,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"default",{enumerable:!0,get:function(){return o}});let i=e.r(70965),a=e.r(43369);function n({config:e,src:t,width:r,quality:n}){if(t.startsWith("/")&&t.includes("?")&&e.localPatterns?.length===1&&"**"===e.localPatterns[0].pathname&&""===e.localPatterns[0].search)throw Object.defineProperty(Error(`Image with src "${t}" is using a query string which is not configured in images.localPatterns.
Read more: https://nextjs.org/docs/messages/next-image-unconfigured-localpatterns`),"__NEXT_ERROR_CODE",{value:"E871",enumerable:!1,configurable:!0});let o=(0,i.findClosestQuality)(n,e),s=(0,a.getDeploymentId)();return`${e.path}?url=${encodeURIComponent(t)}&w=${r}&q=${o}${t.startsWith("/")&&s?`&dpl=${s}`:""}`}n.__next_img_default=!0;let o=n},18581,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"useMergedRef",{enumerable:!0,get:function(){return a}});let i=e.r(71645);function a(e,t){let r=(0,i.useRef)(null),a=(0,i.useRef)(null);return(0,i.useCallback)(i=>{if(null===i){let e=r.current;e&&(r.current=null,e());let t=a.current;t&&(a.current=null,t())}else e&&(r.current=n(e,i)),t&&(a.current=n(t,i))},[e,t])}function n(e,t){if("function"!=typeof e)return e.current=t,()=>{e.current=null};{let r=e(t);return"function"==typeof r?r:()=>e(null)}}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},85437,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"Image",{enumerable:!0,get:function(){return w}});let i=e.r(55682),a=e.r(90809),n=e.r(43476),o=a._(e.r(71645)),s=i._(e.r(74080)),l=i._(e.r(25633)),d=e.r(8927),c=e.r(87690),p=e.r(18556);e.r(33525);let f=e.r(65856),u=i._(e.r(1948)),m=e.r(18581),g={deviceSizes:[640,750,828,1080,1200,1920,2048,3840],imageSizes:[32,48,64,96,128,256,384],qualities:[75],path:"/_next/image",loader:"default",dangerouslyAllowSVG:!1,unoptimized:!1};function h(e,t,r,i,a,n,o){let s=e?.src;e&&e["data-loaded-src"]!==s&&(e["data-loaded-src"]=s,("decode"in e?e.decode():Promise.resolve()).catch(()=>{}).then(()=>{if(e.parentElement&&e.isConnected){if("empty"!==t&&a(!0),r?.current){let t=new Event("load");Object.defineProperty(t,"target",{writable:!1,value:e});let i=!1,a=!1;r.current({...t,nativeEvent:t,currentTarget:e,target:e,isDefaultPrevented:()=>i,isPropagationStopped:()=>a,persist:()=>{},preventDefault:()=>{i=!0,t.preventDefault()},stopPropagation:()=>{a=!0,t.stopPropagation()}})}i?.current&&i.current(e)}}))}function b(e){return o.use?{fetchPriority:e}:{fetchpriority:e}}"u"<typeof window&&(globalThis.__NEXT_IMAGE_IMPORTED=!0);let x=(0,o.forwardRef)(({src:e,srcSet:t,sizes:r,height:i,width:a,decoding:s,className:l,style:d,fetchPriority:c,placeholder:p,loading:f,unoptimized:u,fill:g,onLoadRef:x,onLoadingCompleteRef:y,setBlurComplete:w,setShowAltText:v,sizesInput:j,onLoad:_,onError:C,...S},I)=>{let k=(0,o.useCallback)(e=>{e&&(C&&(e.src=e.src),e.complete&&h(e,p,x,y,w,u,j))},[e,p,x,y,w,C,u,j]),N=(0,m.useMergedRef)(I,k);return(0,n.jsx)("img",{...S,...b(c),loading:f,width:a,height:i,decoding:s,"data-nimg":g?"fill":"1",className:l,style:d,sizes:r,srcSet:t,src:e,ref:N,onLoad:e=>{h(e.currentTarget,p,x,y,w,u,j)},onError:e=>{v(!0),"empty"!==p&&w(!0),C&&C(e)}})});function y({isAppRouter:e,imgAttributes:t}){let r={as:"image",imageSrcSet:t.srcSet,imageSizes:t.sizes,crossOrigin:t.crossOrigin,referrerPolicy:t.referrerPolicy,...b(t.fetchPriority)};return e&&s.default.preload?(s.default.preload(t.src,r),null):(0,n.jsx)(l.default,{children:(0,n.jsx)("link",{rel:"preload",href:t.srcSet?void 0:t.src,...r},"__nimg-"+t.src+t.srcSet+t.sizes)})}let w=(0,o.forwardRef)((e,t)=>{let r=(0,o.useContext)(f.RouterContext),i=(0,o.useContext)(p.ImageConfigContext),a=(0,o.useMemo)(()=>{let e=g||i||c.imageConfigDefault,t=[...e.deviceSizes,...e.imageSizes].sort((e,t)=>e-t),r=e.deviceSizes.sort((e,t)=>e-t),a=e.qualities?.sort((e,t)=>e-t);return{...e,allSizes:t,deviceSizes:r,qualities:a,localPatterns:"u"<typeof window?i?.localPatterns:e.localPatterns}},[i]),{onLoad:s,onLoadingComplete:l}=e,m=(0,o.useRef)(s);(0,o.useEffect)(()=>{m.current=s},[s]);let h=(0,o.useRef)(l);(0,o.useEffect)(()=>{h.current=l},[l]);let[b,w]=(0,o.useState)(!1),[v,j]=(0,o.useState)(!1),{props:_,meta:C}=(0,d.getImgProps)(e,{defaultLoader:u.default,imgConf:a,blurComplete:b,showAltText:v});return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(x,{..._,unoptimized:C.unoptimized,placeholder:C.placeholder,fill:C.fill,onLoadRef:m,onLoadingCompleteRef:h,setBlurComplete:w,setShowAltText:j,sizesInput:e.sizes,ref:t}),C.preload?(0,n.jsx)(y,{isAppRouter:!r,imgAttributes:_}):null]})});("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},94909,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var i={default:function(){return c},getImageProps:function(){return d}};for(var a in i)Object.defineProperty(r,a,{enumerable:!0,get:i[a]});let n=e.r(55682),o=e.r(8927),s=e.r(85437),l=n._(e.r(1948));function d(e){let{props:t}=(0,o.getImgProps)(e,{defaultLoader:l.default,imgConf:{deviceSizes:[640,750,828,1080,1200,1920,2048,3840],imageSizes:[32,48,64,96,128,256,384],qualities:[75],path:"/_next/image",loader:"default",dangerouslyAllowSVG:!1,unoptimized:!1}});for(let[e,r]of Object.entries(t))void 0===r&&delete t[e];return{props:t}}let c=s.Image},57688,(e,t,r)=>{t.exports=e.r(94909)},71810,e=>{"use strict";var t=e.i(43476),r=e.i(71645),i=e.i(97053);let a=i.default.div.withConfig({displayName:"TiltCard__TiltWrapper",componentId:"sc-f99ffbdf-0"})`
  perspective: 1200px;
  transform-style: preserve-3d;
  width: 100%;
  height: 100%;
`,n=i.default.div.withConfig({displayName:"TiltCard__TiltInner",componentId:"sc-f99ffbdf-1"})`
  transform: rotateX(${e=>e.$rx}deg) rotateY(${e=>e.$ry}deg) ${e=>e.$hover?"translateZ(12px) scale3d(1.015,1.015,1.015)":"translateZ(0)"};
  transform-style: preserve-3d;
  transition: ${e=>e.$hover?"transform 0.08s linear":"transform 0.6s cubic-bezier(0.22,1,0.36,1)"};
  position: relative;
  width: 100%;
  height: 100%;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    opacity: ${e=>+!!e.$hover};
    transition: opacity 0.4s ease;
    background: radial-gradient(
      600px circle at ${e=>e.$glareX}% ${e=>e.$glareY}%,
      rgba(255, 255, 255, 0.14),
      rgba(0, 212, 255, 0.06) 40%,
      transparent 65%
    );
    mix-blend-mode: screen;
  }
`;e.s(["default",0,({children:e,max:i=12,className:o,style:s})=>{let l=(0,r.useRef)(null),[d,c]=(0,r.useState)({rx:0,ry:0,gx:50,gy:50,hover:!1}),p=(0,r.useCallback)(e=>{let t=l.current;if(!t)return;let r=t.getBoundingClientRect(),a=(e.clientX-r.left)/r.width,n=(e.clientY-r.top)/r.height,o=(a-.5)*i*2;c({rx:(.5-n)*i*2,ry:o,gx:100*a,gy:100*n,hover:!0})},[i]);return(0,t.jsx)(a,{$rx:d.rx,$ry:d.ry,$glareX:d.gx,$glareY:d.gy,$hover:d.hover,className:o,style:s,onMouseMove:p,onMouseLeave:()=>c({rx:0,ry:0,gx:50,gy:50,hover:!1}),children:(0,t.jsx)(n,{ref:l,$rx:d.rx,$ry:d.ry,$glareX:d.gx,$glareY:d.gy,$hover:d.hover,onMouseMove:p,onMouseLeave:()=>c({rx:0,ry:0,gx:50,gy:50,hover:!1}),children:e})})}])},87203,e=>{"use strict";var t=e.i(43476),r=e.i(97053),i=e.i(46932);let a=r.default.div.withConfig({displayName:"SectionHeading__HeadingWrap",componentId:"sc-983b93e8-0"})`
  text-align: center;
  margin-bottom: 3.5rem;
  perspective: 900px;
  position: relative;
  z-index: 2;
`,n=(0,r.default)(i.motion.span).withConfig({displayName:"SectionHeading__Eyebrow",componentId:"sc-983b93e8-1"})`
  display: inline-block;
  font-size: 0.8rem;
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: ${({theme:e})=>e.colors.primary};
  border: 1px solid rgba(0, 212, 255, 0.3);
  background: rgba(0, 212, 255, 0.07);
  padding: 0.45rem 1.1rem;
  border-radius: 999px;
  margin-bottom: 1.1rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 0 24px rgba(0, 212, 255, 0.15), inset 0 1px 0 rgba(255,255,255,0.15);
`,o=(0,r.default)(i.motion.h2).withConfig({displayName:"SectionHeading__Title3D",componentId:"sc-983b93e8-2"})`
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
`,s=(0,r.default)(i.motion.p).withConfig({displayName:"SectionHeading__Sub",componentId:"sc-983b93e8-3"})`
  color: ${({theme:e})=>e.colors.textSecondary};
  max-width: 620px;
  margin: 1rem auto 0;
  font-size: 1.05rem;
  line-height: 1.6;
  transform: translateZ(30px);
`;e.s(["default",0,({eyebrow:e,title:r,sub:i})=>(0,t.jsxs)(a,{children:[(0,t.jsx)(n,{initial:{opacity:0,y:16,rotateX:-30},whileInView:{opacity:1,y:0,rotateX:0},viewport:{once:!0},transition:{duration:.5},children:e}),(0,t.jsx)(o,{initial:{opacity:0,y:40,rotateX:-25},whileInView:{opacity:1,y:0,rotateX:0},viewport:{once:!0},transition:{duration:.7,ease:[.22,1,.36,1]},children:r}),i&&(0,t.jsx)(s,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.6,delay:.15},children:i})]})])},79356,e=>{"use strict";var t=e.i(43476),r=e.i(57688),i=e.i(97053),a=e.i(46932),n=e.i(71810),o=e.i(87203);let s=i.default.section.withConfig({displayName:"About__Wrap",componentId:"sc-8e66e85f-0"})`
  padding: 6rem 2rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  perspective: 1400px;
`,l=i.default.div.withConfig({displayName:"About__Grid",componentId:"sc-8e66e85f-1"})`
  max-width: 1180px;
  width: 100%;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 2.5rem;
  align-items: stretch;
  @media (max-width: 900px) { grid-template-columns: 1fr; }
`,d=i.default.div.withConfig({displayName:"About__Card",componentId:"sc-8e66e85f-2"})`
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
`,c=i.default.p.withConfig({displayName:"About__Desc",componentId:"sc-8e66e85f-3"})`
  font-size: 1.06rem;
  line-height: 1.7;
  color: rgba(255,255,255,0.72);
  transform: translateZ(28px);
  b, span { color: #67e8f9; }
`,p=i.default.div.withConfig({displayName:"About__Stats",componentId:"sc-8e66e85f-4"})`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-top: 1.8rem;
  transform: translateZ(40px);
  @media (max-width: 600px) { grid-template-columns: 1fr; }
`,f=(0,i.default)(a.motion.div).withConfig({displayName:"About__Stat",componentId:"sc-8e66e85f-5"})`
  text-align: center;
  padding: 1.1rem 0.6rem;
  border-radius: 16px;
  background: rgba(0,212,255,0.07);
  border: 1px solid rgba(0,212,255,0.2);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.15), 0 12px 30px rgba(0,0,0,0.3);
  transform: translateZ(30px);
  b { display: block; font-size: 1.7rem; color: #fff; text-shadow: 0 0 18px rgba(0,212,255,0.7); }
  span { font-size: 0.82rem; color: rgba(255,255,255,0.62); letter-spacing: 0.06em; }
`,u=i.default.div.withConfig({displayName:"About__Visual",componentId:"sc-8e66e85f-6"})`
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
`,m=(0,i.default)(a.motion.div).withConfig({displayName:"About__Frame",componentId:"sc-8e66e85f-7"})`
  width: min(320px, 80%);
  height: 430px;
  border-radius: 20px;
  overflow: hidden;
  position: relative;
  transform: translateZ(60px) rotateY(-7deg) rotateX(4deg);
  border: 1px solid rgba(255,255,255,0.25);
  box-shadow: 0 30px 70px rgba(0,0,0,0.6), 0 0 50px rgba(0,212,255,0.25);
`,g=(0,i.default)(a.motion.div).withConfig({displayName:"About__FloatTag",componentId:"sc-8e66e85f-8"})`
  position: absolute;
  top: ${e=>e.$t};
  left: ${e=>e.$l};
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
`;e.s(["default",0,()=>(0,t.jsxs)(s,{id:"about",children:[(0,t.jsx)(o.default,{eyebrow:"01 • Who I am",title:"About, in 3D depth",sub:"Full-stack developer crafting dimensional, human-centered web experiences."}),(0,t.jsxs)(l,{children:[(0,t.jsx)(n.default,{max:9,children:(0,t.jsxs)(d,{children:[(0,t.jsxs)(c,{children:["Hello! I'm ",(0,t.jsx)("span",{children:"Saran"})," — a ",(0,t.jsx)("b",{children:"Full-Stack Developer"})," with 2+ years building performant apps with ",(0,t.jsx)("span",{children:"React"}),", ",(0,t.jsx)("span",{children:"Next.js"}),", ",(0,t.jsx)("span",{children:"Node.js"})," and ",(0,t.jsx)("span",{children:"TypeScript"}),". I love turning flat ideas into spatial, tactile interfaces with real depth and motion."]}),(0,t.jsx)(c,{style:{marginTop:"1rem"},children:"From e-commerce to realtime collab tools — I obsess over clean architecture, buttery interactions, and 3D storytelling that makes products unforgettable."}),(0,t.jsx)(p,{children:[{n:"50+",l:"PROJECTS"},{n:"2+ yrs",l:"EXPERIENCE"},{n:"10+",l:"STACK"}].map(e=>(0,t.jsx)(f,{whileHover:{y:-6,rotateX:8},children:(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("b",{children:e.n}),(0,t.jsx)("span",{children:e.l})]})},e.l))})]})}),(0,t.jsx)(n.default,{max:14,children:(0,t.jsxs)(u,{children:[(0,t.jsxs)(m,{initial:{opacity:0,y:30},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.7},children:[(0,t.jsx)(r.default,{src:"/profile.jpg",alt:"S.Saran",fill:!0,style:{objectFit:"cover"}}),(0,t.jsx)("div",{style:{position:"absolute",inset:0,background:"linear-gradient(to top, rgba(0,212,255,0.25), transparent 55%)"}})]}),(0,t.jsx)(g,{$t:"12%",$l:"8%",animate:{y:[0,-10,0]},transition:{duration:4,repeat:1/0},children:"◈ 3D-first mindset"}),(0,t.jsx)(g,{$t:"72%",$l:"58%",animate:{y:[0,10,0]},transition:{duration:5,repeat:1/0,delay:.5},children:"⚛ React • Next.js"})]})})]})]})])},78369,e=>{"use strict";var t=e.i(43476),r=e.i(97053),i=e.i(46932),a=e.i(71810),n=e.i(87203);let o=r.default.section.withConfig({displayName:"Skills__Wrap",componentId:"sc-5d0a3589-0"})`
  padding: 6rem 2rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  perspective: 1400px;
`,s=r.default.div.withConfig({displayName:"Skills__Grid",componentId:"sc-5d0a3589-1"})`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.4rem;
  max-width: 1180px;
  width: 100%;
`,l=r.default.div.withConfig({displayName:"Skills__Card",componentId:"sc-5d0a3589-2"})`
  border-radius: 20px;
  padding: 1.8rem;
  height: 100%;
  transform-style: preserve-3d;
  background: linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03));
  border: 1px solid rgba(255,255,255,0.13);
  backdrop-filter: blur(20px);
  box-shadow: 0 20px 50px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.2);
  position: relative;
`,d=r.default.div.withConfig({displayName:"Skills__Top",componentId:"sc-5d0a3589-3"})`
  display: flex;
  align-items: center;
  gap: 0.9rem;
  margin-bottom: 1.1rem;
  transform: translateZ(30px);
`,c=r.default.div.withConfig({displayName:"Skills__Icon",componentId:"sc-5d0a3589-4"})`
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
`,p=r.default.div.withConfig({displayName:"Skills__Bar",componentId:"sc-5d0a3589-5"})`
  height: 10px;
  border-radius: 8px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.08);
  overflow: hidden;
  transform: translateZ(20px);
  box-shadow: inset 0 2px 6px rgba(0,0,0,0.5);
`,f=(0,r.default)(i.motion.div).withConfig({displayName:"Skills__Fill",componentId:"sc-5d0a3589-6"})`
  height: 100%;
  border-radius: 8px;
  background: linear-gradient(90deg, #38bdf8, #2dd4bf);
  box-shadow: 0 0 18px rgba(0,212,255,0.6);
`;e.s(["default",0,()=>(0,t.jsxs)(o,{id:"skills",children:[(0,t.jsx)(n.default,{eyebrow:"02 • Arsenal",title:"Skills with dimension",sub:"Hover any card — true 3D tilt, glare and depth-layered UI."}),(0,t.jsx)(s,{children:[{name:"JavaScript",level:85,icon:"🟨",d:"ES2024 • Async • DOM 3D"},{name:"React / Next.js",level:88,icon:"⚛️",d:"RSC • R3F • Framer Motion"},{name:"TypeScript",level:78,icon:"🔷",d:"Strict • Generics • Zod"},{name:"Node.js",level:74,icon:"🟢",d:"API • Auth • Realtime"},{name:"Three.js / 3D",level:72,icon:"◈",d:"R3F • Shaders • Motion"},{name:"CSS / Motion",level:92,icon:"🎨",d:"3D transforms • Glass"},{name:"Python",level:65,icon:"🐍",d:"Scripting • APIs • AI"},{name:"Git / DevOps",level:80,icon:"📚",d:"CI • Vercel • Docker"}].map((e,r)=>(0,t.jsx)(a.default,{max:13,children:(0,t.jsxs)(l,{children:[(0,t.jsxs)(d,{children:[(0,t.jsx)(c,{children:e.icon}),(0,t.jsxs)("div",{children:[(0,t.jsx)("div",{style:{fontWeight:800,transform:"translateZ(10px)"},children:e.name}),(0,t.jsx)("div",{style:{fontSize:"0.82rem",color:"rgba(255,255,255,0.6)"},children:e.d})]}),(0,t.jsxs)("span",{style:{marginLeft:"auto",fontWeight:800,color:"#67e8f9"},children:[e.level,"%"]})]}),(0,t.jsx)(p,{children:(0,t.jsx)(f,{initial:{width:0},whileInView:{width:`${e.level}%`},viewport:{once:!0},transition:{duration:1.1,delay:.05*r,ease:[.22,1,.36,1]}})})]})},e.name))})]})])},44413,e=>{"use strict";var t=e.i(43476),r=e.i(97053),i=e.i(46932),a=e.i(71810),n=e.i(87203);let o=r.default.section.withConfig({displayName:"Projects__Wrap",componentId:"sc-6848c6b2-0"})`
  padding: 6rem 2rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  perspective: 1500px;
`,s=r.default.div.withConfig({displayName:"Projects__Grid",componentId:"sc-6848c6b2-1"})`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(330px, 1fr));
  gap: 1.6rem;
  max-width: 1180px;
  width: 100%;
`,l=r.default.div.withConfig({displayName:"Projects__Card",componentId:"sc-6848c6b2-2"})`
  border-radius: 22px;
  padding: 0;
  overflow: hidden;
  height: 100%;
  transform-style: preserve-3d;
  background: linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03));
  border: 1px solid rgba(255,255,255,0.14);
  backdrop-filter: blur(22px);
  box-shadow: 0 28px 70px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.2);
`,d=r.default.div.withConfig({displayName:"Projects__Thumb",componentId:"sc-6848c6b2-3"})`
  height: 170px;
  background: ${e=>e.$g};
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
`,c=r.default.div.withConfig({displayName:"Projects__Body",componentId:"sc-6848c6b2-4"})`
  padding: 1.7rem;
  transform-style: preserve-3d;
`,p=r.default.div.withConfig({displayName:"Projects__Tags",componentId:"sc-6848c6b2-5"})`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin: 1rem 0 1.4rem;
  transform: translateZ(24px);
`,f=r.default.span.withConfig({displayName:"Projects__Tag",componentId:"sc-6848c6b2-6"})`
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  padding: 0.32rem 0.7rem;
  border-radius: 999px;
  color: #a5f3fc;
  background: rgba(0,212,255,0.10);
  border: 1px solid rgba(0,212,255,0.28);
`,u=r.default.div.withConfig({displayName:"Projects__BtnRow",componentId:"sc-6848c6b2-7"})`
  display: flex;
  gap: 0.7rem;
  transform: translateZ(32px);
`,m=(0,r.default)(i.motion.a).withConfig({displayName:"Projects__Btn",componentId:"sc-6848c6b2-8"})`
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
`;e.s(["default",0,()=>(0,t.jsxs)(o,{id:"projects",children:[(0,t.jsx)(n.default,{eyebrow:"03 • Selected work",title:"Projects in orbit",sub:"Tilt, shine and layered depth — every card is a tiny 3D scene."}),(0,t.jsx)(s,{children:[{title:"Nebula Commerce 3D",desc:"Immersive e-commerce with 3D product viewer, cart physics and Stripe checkout.",stack:["Next.js","R3F","Stripe","MongoDB"],icon:"🛒",g:"linear-gradient(135deg,#0c4a6e,#164e63 60%,#1e293b)"},{title:"Orbit Tasks",desc:"Realtime collab board with drag-depth cards, presence and live cursors.",stack:["React","Socket.io","Prisma","Postgres"],icon:"🛰️",g:"linear-gradient(135deg,#134e4a,#0f766e 60%,#1e293b)"},{title:"Atmos Weather Sphere",desc:"Globe-visual weather dashboard with WebGL earth + forecast layers.",stack:["Three.js","API","Chart.js"],icon:"🌐",g:"linear-gradient(135deg,#334155,#475569 60%,#1e293b)"}].map((e,r)=>(0,t.jsx)(a.default,{max:12,children:(0,t.jsxs)(l,{children:[(0,t.jsx)(d,{$g:e.g,children:(0,t.jsx)("span",{children:e.icon})}),(0,t.jsxs)(c,{children:[(0,t.jsxs)("div",{style:{fontSize:"0.78rem",letterSpacing:"0.22em",color:"#67e8f9"},children:["0",r+1," — FEATURED"]}),(0,t.jsx)("h3",{style:{margin:"0.5rem 0",fontSize:"1.4rem",transform:"translateZ(30px)"},children:e.title}),(0,t.jsx)("p",{style:{color:"rgba(255,255,255,0.68)",lineHeight:1.6,transform:"translateZ(18px)"},children:e.desc}),(0,t.jsx)(p,{children:e.stack.map(e=>(0,t.jsx)(f,{children:e},e))}),(0,t.jsxs)(u,{children:[(0,t.jsx)(m,{whileHover:{y:-3},whileTap:{scale:.97},href:"https://github.com",target:"_blank",children:"GitHub"}),(0,t.jsx)(m,{whileHover:{y:-3},whileTap:{scale:.97},href:"https://demo.com",target:"_blank",children:"Live 3D ↗"})]})]})]})},e.title))})]})])},75316,e=>{"use strict";var t=e.i(43476),r=e.i(97053),i=e.i(46932),a=e.i(87203);let n=r.default.section.withConfig({displayName:"Timeline__Wrap",componentId:"sc-3de0cbda-0"})`
  padding: 6rem 2rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  perspective: 1200px;
`,o=r.default.div.withConfig({displayName:"Timeline__Line",componentId:"sc-3de0cbda-1"})`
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
`,s=(0,r.default)(i.motion.div).withConfig({displayName:"Timeline__Item",componentId:"sc-3de0cbda-2"})`
  display: flex;
  justify-content: ${e=>e.$left?"flex-start":"flex-end"};
  padding: ${e=>e.$left?"0 52% 0 0":"0 0 0 52%"};
  margin-bottom: 1.6rem;
  position: relative;
  transform-style: preserve-3d;
  @media (max-width: 768px) { padding: 0 0 0 58px !important; justify-content: flex-start !important; }
`,l=r.default.div.withConfig({displayName:"Timeline__Card",componentId:"sc-3de0cbda-3"})`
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
`,d=r.default.div.withConfig({displayName:"Timeline__Dot",componentId:"sc-3de0cbda-4"})`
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
`;e.s(["default",0,()=>(0,t.jsxs)(n,{id:"timeline",children:[(0,t.jsx)(a.default,{eyebrow:"04 • Journey",title:"Flight path",sub:"A glowing 3D timeline — scroll to travel through time."}),(0,t.jsx)(o,{children:[{year:"2022 — Origin",title:"Started building for the web",desc:"HTML/CSS/JS foundations, first 3D CSS experiments and static sites."},{year:"2023 — Ignition",title:"React + motion obsession",desc:"Component architecture, Framer Motion, glassmorphism and micro-interactions."},{year:"2024 — Depth",title:"Full-stack + real 3D",desc:"Next.js, Node APIs, Three.js / R3F — products with true spatial depth."},{year:"2025 — Beyond",title:"Immersive product craft",desc:"Shipping fast, accessible, WebGL-rich experiences that feel alive."}].map((e,r)=>(0,t.jsxs)(s,{$left:r%2==0,initial:{opacity:0,x:r%2==0?-60:60,rotateY:12},whileInView:{opacity:1,x:0,rotateY:0},viewport:{once:!0,margin:"-80px"},transition:{duration:.6},children:[(0,t.jsxs)(l,{children:[(0,t.jsx)("div",{style:{color:"#67e8f9",fontWeight:800,letterSpacing:"0.08em"},children:e.year}),(0,t.jsx)("h4",{style:{margin:"0.5rem 0"},children:e.title}),(0,t.jsx)("p",{style:{color:"rgba(255,255,255,0.65)",lineHeight:1.6,fontSize:"0.95rem"},children:e.desc})]}),(0,t.jsx)(d,{})]},e.year))})]})])},81716,e=>{"use strict";var t=e.i(43476),r=e.i(97053),i=e.i(46932),a=e.i(71810),n=e.i(87203);let o=r.default.section.withConfig({displayName:"Achievements__Wrap",componentId:"sc-e988ffa4-0"})`
  padding: 6rem 2rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  perspective: 1400px;
`,s=r.default.div.withConfig({displayName:"Achievements__Grid",componentId:"sc-e988ffa4-1"})`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.4rem;
  max-width: 1180px;
  width: 100%;
`,l=r.default.div.withConfig({displayName:"Achievements__Card",componentId:"sc-e988ffa4-2"})`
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
`,d=r.default.div.withConfig({displayName:"Achievements__Orb",componentId:"sc-e988ffa4-3"})`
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
`;e.s(["default",0,()=>(0,t.jsxs)(o,{id:"achievements",children:[(0,t.jsx)(n.default,{eyebrow:"05 • Proof",title:"Achievements unlocked",sub:"Trophy cards floating in 3D space."}),(0,t.jsx)(s,{children:[{icon:"🏆",t:"Hackathon Winner",d:"1st place — 24h build for local businesses."},{icon:"◈",t:"3D Web Pioneer",d:"Shipped R3F + motion experiences users remember."},{icon:"📚",t:"Open Source",d:"Docs, fixes and 3D starters for the community."},{icon:"🚀",t:"Startup Impact",d:"SaaS features used by 1000+ users."},{icon:"🎓",t:"Certified",d:"React, Node, cloud — always leveling up."},{icon:"💡",t:"Innovation Award",d:"Novel spatial UI recognized for creativity."}].map((e,r)=>(0,t.jsx)(a.default,{max:14,children:(0,t.jsxs)(l,{children:[(0,t.jsx)(d,{children:e.icon}),(0,t.jsx)("h3",{style:{transform:"translateZ(30px)",margin:"0 0 0.6rem"},children:e.t}),(0,t.jsx)("p",{style:{color:"rgba(255,255,255,0.65)",lineHeight:1.6,transform:"translateZ(18px)"},children:e.d}),(0,t.jsx)(i.motion.div,{style:{marginTop:"1rem",fontSize:"0.8rem",letterSpacing:"0.2em",color:"#67e8f9"},initial:{opacity:0},whileInView:{opacity:1},viewport:{once:!0},transition:{delay:.06*r},children:"◆ ◆ ◆"})]})},e.t))})]})])},63971,e=>{"use strict";var t=e.i(43476),r=e.i(71645),i=e.i(97053),a=e.i(46932),n=e.i(71810),o=e.i(87203);let s=i.default.section.withConfig({displayName:"Contact__Wrap",componentId:"sc-f0e79985-0"})`
  padding: 6rem 2rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  perspective: 1400px;
`,l=i.default.div.withConfig({displayName:"Contact__Grid",componentId:"sc-f0e79985-1"})`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.6rem;
  max-width: 1120px;
  width: 100%;
  @media (max-width: 900px) { grid-template-columns: 1fr; }
`,d=`
  border-radius: 22px;
  padding: 2.2rem;
  height: 100%;
  transform-style: preserve-3d;
  background: linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03));
  border: 1px solid rgba(255,255,255,0.14);
  backdrop-filter: blur(24px);
  box-shadow: 0 28px 70px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.22);
`,c=i.default.div.withConfig({displayName:"Contact__Card",componentId:"sc-f0e79985-2"})`
  ${d}
`,p=i.default.form.withConfig({displayName:"Contact__FormCard",componentId:"sc-f0e79985-3"})`
  ${d}
`,f=i.default.input.withConfig({displayName:"Contact__Input",componentId:"sc-f0e79985-4"})`
  width: 100%;
  padding: 1rem;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.16);
  background: rgba(0,0,0,0.3);
  color: #fff;
  transform: translateZ(18px);
  &:focus { outline: none; border-color: #00d4ff; box-shadow: 0 0 0 3px rgba(0,212,255,0.2), 0 0 24px rgba(0,212,255,0.25); }
`,u=i.default.textarea.withConfig({displayName:"Contact__Area",componentId:"sc-f0e79985-5"})`
  width: 100%;
  padding: 1rem;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.16);
  background: rgba(0,0,0,0.3);
  color: #fff;
  min-height: 130px;
  transform: translateZ(18px);
  &:focus { outline: none; border-color: #00d4ff; box-shadow: 0 0 0 3px rgba(0,212,255,0.2); }
`,m=(0,i.default)(a.motion.button).withConfig({displayName:"Contact__Send",componentId:"sc-f0e79985-6"})`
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
`;e.s(["default",0,()=>{let[e,i]=(0,r.useState)({name:"",email:"",message:""}),[a,d]=(0,r.useState)("idle"),[g,h]=(0,r.useState)(""),b=async t=>{t.preventDefault(),d("sending"),h("");try{let t=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),r=await t.json();if(!t.ok)throw Error(r.error||"Failed");d("ok"),h("Message launched into orbit — I’ll reply soon!"),i({name:"",email:"",message:""})}catch(e){d("err"),h(e instanceof Error?e.message:"Something broke in hyperspace.")}};return(0,t.jsxs)(s,{id:"contact",children:[(0,t.jsx)(o.default,{eyebrow:"06 • Contact",title:"Open a wormhole",sub:"3D glass form — messages land straight in my inbox."}),(0,t.jsxs)(l,{children:[(0,t.jsx)(n.default,{max:8,children:(0,t.jsxs)(p,{onSubmit:b,children:[g&&(0,t.jsx)("div",{style:{padding:"0.9rem",borderRadius:12,marginBottom:"1rem",background:"ok"===a?"rgba(0,255,150,0.12)":"rgba(255,80,80,0.12)",border:`1px solid ${"ok"===a?"rgba(0,255,150,0.4)":"rgba(255,80,80,0.4)"}`},children:g}),(0,t.jsx)("label",{style:{fontSize:"0.85rem",opacity:.8},children:"NAME"}),(0,t.jsx)(f,{value:e.name,onChange:t=>i({...e,name:t.target.value}),placeholder:"Nova Star",required:!0}),(0,t.jsx)("div",{style:{height:14}}),(0,t.jsx)("label",{style:{fontSize:"0.85rem",opacity:.8},children:"EMAIL"}),(0,t.jsx)(f,{type:"email",value:e.email,onChange:t=>i({...e,email:t.target.value}),placeholder:"you@galaxy.com",required:!0}),(0,t.jsx)("div",{style:{height:14}}),(0,t.jsx)("label",{style:{fontSize:"0.85rem",opacity:.8},children:"MESSAGE"}),(0,t.jsx)(u,{value:e.message,onChange:t=>i({...e,message:t.target.value}),placeholder:"Let's build something dimensional...",required:!0}),(0,t.jsx)(m,{whileHover:{y:-3,scale:1.01},whileTap:{scale:.98},disabled:"sending"===a,children:"sending"===a?"Transmitting…":"🚀 Transmit Message"})]})}),(0,t.jsx)(n.default,{max:10,children:(0,t.jsxs)(c,{children:[(0,t.jsx)("h3",{style:{marginTop:0,fontSize:"1.5rem",transform:"translateZ(28px)"},children:"Let's connect across dimensions"}),[["📧","Email","sarithasaran875@gmail.com"],["📱","Phone","+91 9150689857"],["📍","Base","Coimbatore, Tamil Nadu"],["💼","Status","Open to freelance • full-time"]].map(([e,r,i])=>(0,t.jsxs)("div",{style:{display:"flex",gap:"1rem",alignItems:"center",padding:"0.9rem",marginTop:"0.8rem",borderRadius:14,background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.10)",transform:"translateZ(20px)"},children:[(0,t.jsx)("span",{style:{fontSize:"1.4rem"},children:e}),(0,t.jsxs)("div",{children:[(0,t.jsx)("div",{style:{fontWeight:800},children:r}),(0,t.jsx)("div",{style:{color:"rgba(255,255,255,0.65)"},children:i})]})]},r)),(0,t.jsx)("a",{href:"/admin/messages",style:{display:"block",marginTop:"1rem",textAlign:"center",padding:"0.8rem",borderRadius:12,border:"1px solid rgba(0,212,255,0.35)",color:"#67e8f9"},children:"Admin inbox →"})]})})]})]})}])}]);