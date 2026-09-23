(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,33525,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"warnOnce",{enumerable:!0,get:function(){return i}});let i=e=>{}},87161,e=>{"use strict";var t=e.i(43476),r=e.i(97053),i=e.i(17089),o=e.i(71645),n=e.i(46932);e.i(47167);var a=e.i(31178),s=e.i(47414),d=e.i(74008),l=e.i(21476),c=e.i(72846),p=o,u=e.i(37806);function f(e,t){if("function"==typeof e)return e(t);null!=e&&(e.current=t)}class m extends p.Component{getSnapshotBeforeUpdate(e){let t=this.props.childRef.current;if((0,c.isHTMLElement)(t)&&e.isPresent&&!this.props.isPresent&&!1!==this.props.pop){let e=t.offsetParent,r=(0,c.isHTMLElement)(e)&&e.offsetWidth||0,i=(0,c.isHTMLElement)(e)&&e.offsetHeight||0,o=getComputedStyle(t),n=this.props.sizeRef.current;n.height=parseFloat(o.height),n.width=parseFloat(o.width),n.top=t.offsetTop,n.left=t.offsetLeft,n.right=r-n.width-n.left,n.bottom=i-n.height-n.top}return null}componentDidUpdate(){}render(){return this.props.children}}function h({children:e,isPresent:r,anchorX:i,anchorY:n,root:a,pop:s}){let d=(0,p.useId)(),l=(0,p.useRef)(null),c=(0,p.useRef)({width:0,height:0,top:0,left:0,right:0,bottom:0}),{nonce:h}=(0,p.useContext)(u.MotionConfigContext),g=function(...e){return o.useCallback(function(...e){return t=>{let r=!1,i=e.map(e=>{let i=f(e,t);return r||"function"!=typeof i||(r=!0),i});if(r)return()=>{for(let t=0;t<i.length;t++){let r=i[t];"function"==typeof r?r():f(e[t],null)}}}}(...e),e)}(l,e.props?.ref??e?.ref);return(0,p.useInsertionEffect)(()=>{let{width:e,height:t,top:o,left:p,right:u,bottom:f}=c.current;if(r||!1===s||!l.current||!e||!t)return;let m="left"===i?`left: ${p}`:`right: ${u}`,g="bottom"===n?`bottom: ${f}`:`top: ${o}`;l.current.dataset.motionPopId=d;let x=document.createElement("style");h&&(x.nonce=h);let b=a??document.head;return b.appendChild(x),x.sheet&&x.sheet.insertRule(`
          [data-motion-pop-id="${d}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${t}px !important;
            ${m}px !important;
            ${g}px !important;
          }
        `),()=>{l.current?.removeAttribute("data-motion-pop-id"),b.contains(x)&&b.removeChild(x)}},[r]),(0,t.jsx)(m,{isPresent:r,childRef:l,sizeRef:c,pop:s,children:!1===s?e:p.cloneElement(e,{ref:g})})}let g=({children:e,initial:r,isPresent:i,onExitComplete:n,custom:a,presenceAffectsLayout:d,mode:c,anchorX:p,anchorY:u,root:f})=>{let m=(0,s.useConstant)(x),g=(0,o.useId)(),b=!0,w=(0,o.useMemo)(()=>(b=!1,{id:g,initial:r,isPresent:i,custom:a,onExitComplete:e=>{for(let t of(m.set(e,!0),m.values()))if(!t)return;n&&n()},register:e=>(m.set(e,!1),()=>m.delete(e))}),[i,m,n]);return d&&b&&(w={...w}),(0,o.useMemo)(()=>{m.forEach((e,t)=>m.set(t,!1))},[i]),o.useEffect(()=>{i||m.size||!n||n()},[i]),e=(0,t.jsx)(h,{pop:"popLayout"===c,isPresent:i,anchorX:p,anchorY:u,root:f,children:e}),(0,t.jsx)(l.PresenceContext.Provider,{value:w,children:e})};function x(){return new Map}var b=e.i(64978);let w=e=>e.key||"";function y(e){let t=[];return o.Children.forEach(e,e=>{(0,o.isValidElement)(e)&&t.push(e)}),t}let $=({children:e,custom:r,initial:i=!0,onExitComplete:n,presenceAffectsLayout:l=!0,mode:c="sync",propagate:p=!1,anchorX:u="left",anchorY:f="top",root:m})=>{let[h,x]=(0,b.usePresence)(p),$=(0,o.useMemo)(()=>y(e),[e]),v=p&&!h?[]:$.map(w),k=(0,o.useRef)(!0),C=(0,o.useRef)($),j=(0,s.useConstant)(()=>new Map),_=(0,o.useRef)(new Set),[z,I]=(0,o.useState)($),[E,L]=(0,o.useState)($);(0,d.useIsomorphicLayoutEffect)(()=>{k.current=!1,C.current=$;for(let e=0;e<E.length;e++){let t=w(E[e]);v.includes(t)?(j.delete(t),_.current.delete(t)):!0!==j.get(t)&&j.set(t,!1)}},[E,v.length,v.join("-")]);let S=[];if($!==z){let e=[...$];for(let t=0;t<E.length;t++){let r=E[t],i=w(r);v.includes(i)||(e.splice(t,0,r),S.push(r))}return"wait"===c&&S.length&&(e=S),L(y(e)),I($),null}let{forceRender:N}=(0,o.useContext)(a.LayoutGroupContext);return(0,t.jsx)(t.Fragment,{children:E.map(e=>{let o=w(e),a=(!p||!!h)&&($===E||v.includes(o));return(0,t.jsx)(g,{isPresent:a,initial:(!k.current||!!i)&&void 0,custom:r,presenceAffectsLayout:l,mode:c,root:m,onExitComplete:a?void 0:()=>{if(_.current.has(o)||!j.has(o))return;_.current.add(o),j.set(o,!0);let e=!0;j.forEach(t=>{t||(e=!1)}),e&&(N?.(),L(C.current),p&&x?.(),n&&n())},anchorX:u,anchorY:f,children:e},o)})})},v=(0,r.default)(n.motion.header).withConfig({displayName:"Header__HeaderContainer",componentId:"sc-f03ddc02-0"})`
  position: fixed;
  top: ${e=>e.$scrolled?"12px":"0"};
  left: 50%;
  width: ${e=>e.$scrolled?"min(1180px, calc(100% - 2rem))":"100%"};
  border-radius: ${e=>e.$scrolled?"18px":"0"};
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  background: ${e=>e.$scrolled?"rgba(13, 20, 28, 0.72)":"rgba(10, 14, 19, 0.6)"};
  border: 1px solid rgba(148, 163, 184, ${e=>e.$scrolled?"0.18":"0.1"});
  border-left: none;
  border-right: none;
  box-shadow: ${e=>e.$scrolled?"0 18px 50px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)":"none"};
  z-index: 1000;
  padding: 0.85rem 0;
  transition: width 0.35s ease, top 0.35s ease, background 0.35s ease;
`,k=r.default.div.withConfig({displayName:"Header__Inner",componentId:"sc-f03ddc02-1"})`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.4rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
`,C=(0,r.default)(n.motion.div).withConfig({displayName:"Header__Logo",componentId:"sc-f03ddc02-2"})`
  font-weight: 800;
  font-size: 1.2rem;
  letter-spacing: 0.02em;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  white-space: nowrap;
`,j=r.default.span.withConfig({displayName:"Header__LogoCube",componentId:"sc-f03ddc02-3"})`
  width: 30px;
  height: 30px;
  border-radius: 9px;
  display: inline-grid;
  place-items: center;
  font-size: 0.9rem;
  color: #06121a;
  background: linear-gradient(135deg, #38bdf8, #2dd4bf);
  box-shadow: 0 6px 18px rgba(56, 189, 248, 0.35), inset 0 1px 0 rgba(255,255,255,0.5);
`,_=r.default.span.withConfig({displayName:"Header__LogoText",componentId:"sc-f03ddc02-4"})`
  color: #f1f5f9;
  span { color: #38bdf8; }
`,z=r.default.nav.withConfig({displayName:"Header__Nav",componentId:"sc-f03ddc02-5"})`
  display: flex;
  gap: 0.25rem;
  @media (max-width: 900px) { display: none; }
`,I=(0,r.default)(n.motion.a).withConfig({displayName:"Header__NavLink",componentId:"sc-f03ddc02-6"})`
  color: ${e=>e.$active?"#f1f5f9":"rgba(203, 213, 225, 0.75)"};
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;
  padding: 0.55rem 0.9rem;
  border-radius: 10px;
  background: ${e=>e.$active?"rgba(56, 189, 248, 0.12)":"transparent"};
  border: 1px solid ${e=>e.$active?"rgba(56, 189, 248, 0.3)":"transparent"};
  transition: background 0.25s ease, color 0.25s ease;
  white-space: nowrap;
  &:hover { color: #fff; background: rgba(148, 163, 184, 0.12); }
`,E=(0,r.default)(n.motion.a).withConfig({displayName:"Header__CTA",componentId:"sc-f03ddc02-7"})`
  padding: 0.6rem 1.2rem;
  border-radius: 10px;
  font-weight: 700;
  font-size: 0.88rem;
  color: #06121a;
  background: linear-gradient(135deg, #38bdf8, #2dd4bf);
  box-shadow: 0 8px 22px rgba(56, 189, 248, 0.32), inset 0 1px 0 rgba(255,255,255,0.5);
  cursor: pointer;
  white-space: nowrap;
  @media (max-width: 900px) { display: none; }
`,L=r.default.button.withConfig({displayName:"Header__Burger",componentId:"sc-f03ddc02-8"})`
  display: none;
  background: rgba(148, 163, 184, 0.1);
  border: 1px solid rgba(148, 163, 184, 0.2);
  color: #f1f5f9;
  border-radius: 10px;
  width: 42px;
  height: 42px;
  font-size: 1.2rem;
  cursor: pointer;
  @media (max-width: 900px) { display: block; }
`,S=(0,r.default)(n.motion.div).withConfig({displayName:"Header__MobilePanel",componentId:"sc-f03ddc02-9"})`
  position: fixed;
  top: 74px;
  left: 1rem;
  right: 1rem;
  z-index: 999;
  border-radius: 16px;
  padding: 0.8rem;
  background: rgba(13, 20, 28, 0.94);
  border: 1px solid rgba(148, 163, 184, 0.16);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  box-shadow: 0 30px 80px rgba(0,0,0,0.6);
  display: grid;
  gap: 0.3rem;
`,N=()=>{let[e,r]=(0,o.useState)(!1),[i,n]=(0,o.useState)(!1),[a,s]=(0,o.useState)("hero");(0,o.useEffect)(()=>{let e=()=>{r(window.scrollY>30);let e="hero";for(let t of["hero","about","skills","projects","timeline","achievements","contact"]){let r=document.getElementById(t);r&&r.getBoundingClientRect().top<.4*window.innerHeight&&(e=t)}s(e)};return window.addEventListener("scroll",e,{passive:!0}),e(),()=>window.removeEventListener("scroll",e)},[]);let d=e=>{n(!1),document.getElementById(e)?.scrollIntoView({behavior:"smooth"})},l=[["hero","Home"],["about","About"],["skills","Skills"],["projects","Work"],["timeline","Journey"],["achievements","Awards"],["contact","Contact"]];return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(v,{$scrolled:e,style:{x:"-50%"},initial:{y:-80,opacity:0},animate:{y:0,opacity:1},transition:{duration:.6,ease:[.22,1,.36,1]},children:(0,t.jsxs)(k,{children:[(0,t.jsxs)(C,{onClick:()=>d("hero"),whileHover:{scale:1.03},whileTap:{scale:.97},children:[(0,t.jsx)(j,{children:"◈"}),(0,t.jsxs)(_,{children:["SARAN",(0,t.jsx)("span",{children:".DEV"})]})]}),(0,t.jsx)(z,{children:l.map(([e,r])=>(0,t.jsx)(I,{$active:a===e,onClick:()=>d(e),whileTap:{scale:.96},children:r},e))}),(0,t.jsx)(E,{onClick:()=>d("contact"),whileHover:{scale:1.04},whileTap:{scale:.96},children:"Hire Me →"}),(0,t.jsx)(L,{onClick:()=>n(e=>!e),"aria-label":"Menu",children:i?"✕":"☰"})]})}),(0,t.jsx)($,{children:i&&(0,t.jsx)(S,{initial:{opacity:0,y:-12},animate:{opacity:1,y:0},exit:{opacity:0,y:-12},children:l.map(([e,r])=>(0,t.jsx)(I,{$active:a===e,onClick:()=>d(e),children:r},e))})})]})},H=r.default.footer.withConfig({displayName:"Footer__FooterContainer",componentId:"sc-ee3afb51-0"})`
  background: ${({theme:e})=>e.colors.background};
  padding: 2rem 1rem;
  text-align: center;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
`,T=r.default.p.withConfig({displayName:"Footer__FooterText",componentId:"sc-ee3afb51-1"})`
  color: ${({theme:e})=>e.colors.textSecondary};
  font-size: 0.9rem;
  margin: 0;
`,M=r.default.div.withConfig({displayName:"Footer__SocialLinks",componentId:"sc-ee3afb51-2"})`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 1rem;
`,P=(0,r.default)(n.motion.a).withConfig({displayName:"Footer__SocialLink",componentId:"sc-ee3afb51-3"})`
  color: ${({theme:e})=>e.colors.primary};
  font-size: 1.5rem;
  transition: color 0.3s ease;

  &:hover {
    color: ${({theme:e})=>e.colors.accent};
  }
`,R=()=>(0,t.jsxs)(H,{children:[(0,t.jsx)(T,{children:"© 2024 S.Saran. All rights reserved. Built with Next.js & Styled Components."}),(0,t.jsxs)(M,{children:[(0,t.jsx)(P,{href:"https://github.com/yourprofile",target:"_blank",rel:"noopener noreferrer",whileHover:{scale:1.2},whileTap:{scale:.9},title:"GitHub",children:"💻"}),(0,t.jsx)(P,{href:"https://linkedin.com/in/yourprofile",target:"_blank",rel:"noopener noreferrer",whileHover:{scale:1.2},whileTap:{scale:.9},title:"LinkedIn",children:"🔗"}),(0,t.jsx)(P,{href:"https://twitter.com/yourprofile",target:"_blank",rel:"noopener noreferrer",whileHover:{scale:1.2},whileTap:{scale:.9},title:"Twitter",children:"𝕏"}),(0,t.jsx)(P,{href:"mailto:alex@example.com",whileHover:{scale:1.2},whileTap:{scale:.9},title:"Email",children:"✉️"})]})]}),F=r.keyframes`
  0%, 100% {
    box-shadow: 0 0 10px rgba(0, 212, 255, 0.5), 0 0 20px rgba(0, 212, 255, 0.3);
  }
  50% {
    box-shadow: 0 0 20px rgba(56, 189, 248, 0.8), 0 0 40px rgba(56, 189, 248, 0.5), 0 0 60px rgba(45, 212, 191, 0.3);
  }
`,B=r.keyframes`
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.2);
  }
  100% {
    transform: scale(1);
  }
`;r.keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-5px);
  }
`;let A=r.default.div.withConfig({displayName:"CustomCursor__CursorCore",componentId:"sc-90b539b1-0"})`
  position: fixed;
  top: 0;
  left: 0;
  width: 12px;
  height: 12px;
  background: linear-gradient(45deg, #00d4ff, #00ffcc);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  animation: ${F} 2s ease-in-out infinite, ${B} 1.5s ease-in-out infinite;
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.6);
`,X=r.default.div.withConfig({displayName:"CustomCursor__CursorRing",componentId:"sc-90b539b1-1"})`
  position: fixed;
  top: 0;
  left: 0;
  width: 50px;
  height: 50px;
  border: 2px solid transparent;
  border-radius: 50%;
  pointer-events: none;
  z-index: 9998;
  background: conic-gradient(from 0deg, #38bdf8, #2dd4bf, #94a3b8, #38bdf8);
  -webkit-mask: radial-gradient(circle, transparent 40%, black 100%);
  mask: radial-gradient(circle, transparent 40%, black 100%);
  transition: transform 0.15s ease-out;
`,Y=r.default.div.withConfig({displayName:"CustomCursor__TrailDot",componentId:"sc-90b539b1-2"})`
  position: fixed;
  top: 0;
  left: 0;
  width: ${e=>e.size}px;
  height: ${e=>e.size}px;
  background: radial-gradient(circle, rgba(0, 212, 255, ${e=>e.opacity}), rgba(0, 255, 204, ${e=>.5*e.opacity}));
  border-radius: 50%;
  pointer-events: none;
  z-index: 9997;
  box-shadow: 0 0 ${e=>2*e.size}px rgba(0, 212, 255, ${e=>.6*e.opacity});
`,O=r.default.div.withConfig({displayName:"CustomCursor__CursorLabel",componentId:"sc-90b539b1-3"})`
  position: fixed;
  top: 0;
  left: 0;
  font-size: 0.8rem;
  color: #00d4ff;
  pointer-events: none;
  z-index: 9996;
  font-weight: 600;
  text-shadow: 0 0 10px rgba(0, 212, 255, 0.5);
  opacity: 0;
  transition: opacity 0.3s ease;
`,W=()=>{let[e,r]=(0,o.useState)({x:0,y:0}),[i,n]=(0,o.useState)(!1),[a,s]=(0,o.useState)([]),[d,l]=(0,o.useState)(""),c=o.default.useRef(0);return(0,o.useEffect)(()=>{let e=0,t=t=>{if(r({x:t.clientX,y:t.clientY}),++e%2==0){let e={x:t.clientX,y:t.clientY,id:c.current++,opacity:1,size:8};s(t=>[...t.slice(-15),e])}},i=()=>{n(!0),l("Click")},o=()=>{n(!1),l("")},a=document.querySelectorAll('a, button, [role="button"], input, textarea');a.forEach(e=>{e.addEventListener("mouseenter",i),e.addEventListener("mouseleave",o)}),document.addEventListener("mousemove",t);let d=setInterval(()=>{s(e=>e.map(e=>({...e,opacity:e.opacity-.1,size:Math.max(2,e.size-.5)})).filter(e=>e.opacity>.05))},30);return()=>{document.removeEventListener("mousemove",t),a.forEach(e=>{e.removeEventListener("mouseenter",i),e.removeEventListener("mouseleave",o)}),clearInterval(d)}},[]),(0,t.jsxs)(t.Fragment,{children:[a.map(e=>(0,t.jsx)(Y,{style:{left:`${e.x-e.size/2}px`,top:`${e.y-e.size/2}px`},opacity:e.opacity,size:e.size},e.id)),(0,t.jsx)(X,{style:{left:`${e.x-25}px`,top:`${e.y-25}px`,transform:`scale(${i?1.5:1})`}}),(0,t.jsx)(A,{style:{left:`${e.x-6}px`,top:`${e.y-6}px`}}),(0,t.jsx)(O,{style:{left:`${e.x+20}px`,top:`${e.y+20}px`,opacity:+!!i},children:d})]})},G=(0,r.default)(n.motion.div).withConfig({displayName:"ScrollProgress__ProgressBar",componentId:"sc-9b5c62eb-0"})`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, ${({theme:e})=>e.colors.primary}, ${({theme:e})=>e.colors.secondary});
  z-index: 1001;
  transform-origin: left;
`,U=()=>{let[e,r]=(0,o.useState)(0);return(0,o.useEffect)(()=>{let e=()=>{r(window.scrollY/(document.documentElement.scrollHeight-window.innerHeight)*100)};return window.addEventListener("scroll",e),()=>window.removeEventListener("scroll",e)},[]),(0,t.jsx)(G,{style:{scaleX:e/100},initial:{scaleX:0},animate:{scaleX:e/100},transition:{duration:.1}})},D=(0,r.default)(n.motion.div).withConfig({displayName:"LoadingScreen__LoadingContainer",componentId:"sc-c4ce1d3-0"})`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: ${({theme:e})=>e.colors.background};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 9999;
`,V=(0,r.default)(n.motion.h1).withConfig({displayName:"LoadingScreen__Logo",componentId:"sc-c4ce1d3-1"})`
  font-size: 3rem;
  background: linear-gradient(45deg, ${({theme:e})=>e.colors.primary}, ${({theme:e})=>e.colors.secondary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 2rem;
`,q=r.default.div.withConfig({displayName:"LoadingScreen__LoadingBar",componentId:"sc-c4ce1d3-2"})`
  width: 200px;
  height: 4px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
  overflow: hidden;
`,K=(0,r.default)(n.motion.div).withConfig({displayName:"LoadingScreen__LoadingFill",componentId:"sc-c4ce1d3-3"})`
  height: 100%;
  background: linear-gradient(90deg, ${({theme:e})=>e.colors.primary}, ${({theme:e})=>e.colors.secondary});
  border-radius: 2px;
`,Z=(0,r.default)(n.motion.p).withConfig({displayName:"LoadingScreen__LoadingText",componentId:"sc-c4ce1d3-4"})`
  margin-top: 1rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  font-size: 0.9rem;
`,J=({onComplete:e})=>{let[r,i]=(0,o.useState)(0);return(0,o.useEffect)(()=>{let t=setInterval(()=>{i(r=>r>=100?(clearInterval(t),setTimeout(e,500),100):r+2)},50);return()=>clearInterval(t)},[e]),(0,t.jsxs)(D,{initial:{opacity:1},animate:{opacity:+(100!==r)},transition:{duration:.5},children:[(0,t.jsx)(V,{initial:{scale:0},animate:{scale:1},transition:{duration:.5,delay:.2},children:"Portfolio"}),(0,t.jsx)(q,{children:(0,t.jsx)(K,{initial:{width:0},animate:{width:`${r}%`},transition:{duration:.1}})}),(0,t.jsxs)(Z,{initial:{opacity:0},animate:{opacity:1},transition:{duration:.5,delay:.5},children:["Loading... ",r,"%"]})]})},Q=r.keyframes`
  0%,100% { transform: translate3d(0,0,0) scale(1); }
  33% { transform: translate3d(60px,-40px,0) scale(1.15); }
  66% { transform: translate3d(-40px,50px,0) scale(0.95); }
`,ee=r.keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,et=r.default.div.withConfig({displayName:"ImmersiveBackground__Fixed",componentId:"sc-9466d4ae-0"})`
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
  background:
    radial-gradient(1200px 800px at 15% 10%, rgba(56,189,248,0.1), transparent 60%),
    radial-gradient(1000px 700px at 85% 20%, rgba(148,163,184,0.08), transparent 60%),
    radial-gradient(900px 900px at 50% 90%, rgba(45,212,191,0.06), transparent 60%),
    linear-gradient(180deg, #0a0e13 0%, #0d141c 50%, #0a0e13 100%);
`,er=r.default.canvas.withConfig({displayName:"ImmersiveBackground__Canvas",componentId:"sc-9466d4ae-1"})`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.9;
`,ei=r.default.div.withConfig({displayName:"ImmersiveBackground__Orb",componentId:"sc-9466d4ae-2"})`
  position: absolute;
  top: ${e=>e.$top};
  left: ${e=>e.$left};
  width: ${e=>e.$size};
  height: ${e=>e.$size};
  background: radial-gradient(circle at 30% 30%, ${e=>e.$c1}, ${e=>e.$c2} 70%);
  border-radius: 50%;
  filter: blur(60px);
  opacity: 0.5;
  animation: ${Q} 18s ease-in-out infinite;
  animation-delay: ${e=>e.$delay};
  transform: translateZ(0);
`,eo=r.default.div.withConfig({displayName:"ImmersiveBackground__GridFloor",componentId:"sc-9466d4ae-3"})`
  position: absolute;
  left: -25%;
  right: -25%;
  bottom: -12%;
  height: 46%;
  background-image:
    linear-gradient(rgba(0,212,255,0.22) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,212,255,0.22) 1px, transparent 1px);
  background-size: 56px 56px;
  transform: perspective(700px) rotateX(62deg) translateZ(0);
  transform-origin: center top;
  mask-image: linear-gradient(to top, rgba(0,0,0,0.9) 30%, transparent 95%);
  opacity: 0.35;
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(60% 60% at 50% 0%, rgba(0,212,255,0.35), transparent 70%);
  }
`,en=r.default.div.withConfig({displayName:"ImmersiveBackground__Ring",componentId:"sc-9466d4ae-4"})`
  position: absolute;
  top: ${e=>e.$top};
  left: ${e=>e.$left};
  width: ${e=>e.$size};
  height: ${e=>e.$size};
  border: 1px solid rgba(0,212,255,0.25);
  border-radius: 50%;
  box-shadow: 0 0 40px rgba(0,212,255,0.15), inset 0 0 40px rgba(0,212,255,0.08);
  animation: ${ee} ${e=>e.$dur} linear infinite;
  &::before {
    content: '';
    position: absolute;
    top: -4px;
    left: 50%;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #00d4ff;
    box-shadow: 0 0 16px #00d4ff;
  }
`,ea=()=>{let e=(0,o.useRef)(null),r=(0,o.useRef)({x:0,y:0,tx:0,ty:0});return(0,o.useEffect)(()=>{let e=e=>{r.current.tx=(e.clientX/window.innerWidth-.5)*2,r.current.ty=(e.clientY/window.innerHeight-.5)*2};return window.addEventListener("mousemove",e),()=>window.removeEventListener("mousemove",e)},[]),(0,o.useEffect)(()=>{let t=e.current;if(!t)return;let i=t.getContext("2d");if(!i)return;let o=t.width=window.innerWidth,n=t.height=window.innerHeight,a=0,s=Array.from({length:Math.min(420,Math.floor(o*n/9e3))},()=>({x:Math.random()*o,y:Math.random()*n,z:.25+.95*Math.random(),r:.4+1.8*Math.random(),hue:.7>Math.random()?187:.5>Math.random()?300:160,tw:Math.random()*Math.PI*2})),d=()=>{o=t.width=window.innerWidth,n=t.height=window.innerHeight};window.addEventListener("resize",d);let l=()=>{for(let e of(r.current.x+=(r.current.tx-r.current.x)*.05,r.current.y+=(r.current.ty-r.current.y)*.05,i.clearRect(0,0,o,n),s)){e.tw+=.03,e.y-=.12*e.z,e.y<-10&&(e.y=n+10,e.x=Math.random()*o);let t=e.x+34*r.current.x*e.z,a=e.y+34*r.current.y*e.z,s=.35+.55*Math.abs(Math.sin(e.tw))*e.z;i.beginPath(),i.arc(t,a,e.r*e.z+.3,0,2*Math.PI),i.fillStyle=`hsla(${e.hue}, 100%, 70%, ${s})`,i.shadowBlur=12*e.z,i.shadowColor=`hsla(${e.hue}, 100%, 60%, 0.8)`,i.fill(),i.shadowBlur=0,e.z>.85&&(i.beginPath(),i.moveTo(t,a),i.lineTo(t,a+14*e.z),i.strokeStyle=`hsla(${e.hue}, 100%, 65%, ${.35*s})`,i.lineWidth=1,i.stroke())}a=requestAnimationFrame(l)};return a=requestAnimationFrame(l),()=>{cancelAnimationFrame(a),window.removeEventListener("resize",d)}},[]),(0,t.jsxs)(et,{"aria-hidden":!0,children:[(0,t.jsx)(er,{ref:e}),(0,t.jsx)(ei,{$c1:"rgba(0,212,255,0.9)",$c2:"rgba(0,212,255,0)",$size:"520px",$top:"-120px",$left:"-120px",$delay:"0s"}),(0,t.jsx)(ei,{$c1:"rgba(148,163,184,0.55)",$c2:"rgba(148,163,184,0)",$size:"460px",$top:"8%",$left:"78%",$delay:"-6s"}),(0,t.jsx)(ei,{$c1:"rgba(0,255,204,0.7)",$c2:"rgba(0,255,204,0)",$size:"420px",$top:"72%",$left:"12%",$delay:"-12s"}),(0,t.jsx)(en,{$size:"520px",$top:"6%",$left:"62%",$dur:"46s"}),(0,t.jsx)(en,{$size:"340px",$top:"58%",$left:"6%",$dur:"34s"}),(0,t.jsx)(eo,{})]})},es=r.createGlobalStyle`
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    padding: 0;
    font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: #0a0e13;
    color: #f1f5f9;
    overflow-x: hidden;
    min-height: 100vh;
    cursor: none;
    perspective: 1400px;
  }
  @media (pointer: coarse) {
    body { cursor: auto; }
  }
  a { text-decoration: none; color: inherit; }
  ::selection { background: rgba(56,189,248,0.3); }

  main {
    position: relative;
    z-index: 1;
    transform-style: preserve-3d;
  }
  section {
    position: relative;
    z-index: 1;
    transform-style: preserve-3d;
  }

  /* 3D utility */
  .preserve-3d { transform-style: preserve-3d; }
  .glass-3d {
    background: linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03));
    border: 1px solid rgba(255,255,255,0.14);
    backdrop-filter: blur(22px);
    box-shadow: 0 24px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.14), 0 0 0 1px rgba(56,189,248,0.06);
  }

  ::-webkit-scrollbar { width: 9px; }
  ::-webkit-scrollbar-track { background: #0a0e13; }
  ::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, #38bdf8, #475569);
    border-radius: 6px;
  }
`;e.s(["default",0,({children:e})=>{let[n,a]=(0,o.useState)(!0);return(0,o.useEffect)(()=>{let e=setTimeout(()=>a(!1),2600);return()=>clearTimeout(e)},[]),(0,t.jsxs)(r.ThemeProvider,{theme:i.theme,children:[(0,t.jsx)(es,{}),(0,t.jsx)(ea,{}),n&&(0,t.jsx)(J,{onComplete:()=>a(!1)}),(0,t.jsx)(W,{}),(0,t.jsx)(U,{}),(0,t.jsx)(N,{}),(0,t.jsx)("main",{children:e}),(0,t.jsx)(R,{})]})}],87161)},18566,(e,t,r)=>{t.exports=e.r(76562)},96659,e=>{"use strict";var t=e.i(43476),r=e.i(71645),i=e.i(18566),o=e.i(97053);function n({children:e}){let[n]=(0,r.useState)(()=>new o.ServerStyleSheet);return(0,i.useServerInsertedHTML)(()=>{let e=n.getStyleElement();return n.instance.clearTag(),(0,t.jsx)(t.Fragment,{children:e})}),(0,t.jsx)(t.Fragment,{children:e})}e.s(["default",()=>n])}]);