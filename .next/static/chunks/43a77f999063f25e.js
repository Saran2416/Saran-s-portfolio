(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,87161,e=>{"use strict";var t=e.i(43476),r=e.i(97053),n=e.i(17089),i=e.i(71645),o=e.i(46932);e.i(47167);var a=e.i(31178),s=e.i(47414),d=e.i(74008),l=e.i(21476),c=e.i(72846),p=i,u=e.i(37806);function m(e,t){if("function"==typeof e)return e(t);null!=e&&(e.current=t)}class f extends p.Component{getSnapshotBeforeUpdate(e){let t=this.props.childRef.current;if((0,c.isHTMLElement)(t)&&e.isPresent&&!this.props.isPresent&&!1!==this.props.pop){let e=t.offsetParent,r=(0,c.isHTMLElement)(e)&&e.offsetWidth||0,n=(0,c.isHTMLElement)(e)&&e.offsetHeight||0,i=getComputedStyle(t),o=this.props.sizeRef.current;o.height=parseFloat(i.height),o.width=parseFloat(i.width),o.top=t.offsetTop,o.left=t.offsetLeft,o.right=r-o.width-o.left,o.bottom=n-o.height-o.top}return null}componentDidUpdate(){}render(){return this.props.children}}function h({children:e,isPresent:r,anchorX:n,anchorY:o,root:a,pop:s}){let d=(0,p.useId)(),l=(0,p.useRef)(null),c=(0,p.useRef)({width:0,height:0,top:0,left:0,right:0,bottom:0}),{nonce:h}=(0,p.useContext)(u.MotionConfigContext),g=function(...e){return i.useCallback(function(...e){return t=>{let r=!1,n=e.map(e=>{let n=m(e,t);return r||"function"!=typeof n||(r=!0),n});if(r)return()=>{for(let t=0;t<n.length;t++){let r=n[t];"function"==typeof r?r():m(e[t],null)}}}}(...e),e)}(l,e.props?.ref??e?.ref);return(0,p.useInsertionEffect)(()=>{let{width:e,height:t,top:i,left:p,right:u,bottom:m}=c.current;if(r||!1===s||!l.current||!e||!t)return;let f="left"===n?`left: ${p}`:`right: ${u}`,g="bottom"===o?`bottom: ${m}`:`top: ${i}`;l.current.dataset.motionPopId=d;let x=document.createElement("style");h&&(x.nonce=h);let b=a??document.head;return b.appendChild(x),x.sheet&&x.sheet.insertRule(`
          [data-motion-pop-id="${d}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${t}px !important;
            ${f}px !important;
            ${g}px !important;
          }
        `),()=>{l.current?.removeAttribute("data-motion-pop-id"),b.contains(x)&&b.removeChild(x)}},[r]),(0,t.jsx)(f,{isPresent:r,childRef:l,sizeRef:c,pop:s,children:!1===s?e:p.cloneElement(e,{ref:g})})}let g=({children:e,initial:r,isPresent:n,onExitComplete:o,custom:a,presenceAffectsLayout:d,mode:c,anchorX:p,anchorY:u,root:m})=>{let f=(0,s.useConstant)(x),g=(0,i.useId)(),b=!0,w=(0,i.useMemo)(()=>(b=!1,{id:g,initial:r,isPresent:n,custom:a,onExitComplete:e=>{for(let t of(f.set(e,!0),f.values()))if(!t)return;o&&o()},register:e=>(f.set(e,!1),()=>f.delete(e))}),[n,f,o]);return d&&b&&(w={...w}),(0,i.useMemo)(()=>{f.forEach((e,t)=>f.set(t,!1))},[n]),i.useEffect(()=>{n||f.size||!o||o()},[n]),e=(0,t.jsx)(h,{pop:"popLayout"===c,isPresent:n,anchorX:p,anchorY:u,root:m,children:e}),(0,t.jsx)(l.PresenceContext.Provider,{value:w,children:e})};function x(){return new Map}var b=e.i(64978);let w=e=>e.key||"";function y(e){let t=[];return i.Children.forEach(e,e=>{(0,i.isValidElement)(e)&&t.push(e)}),t}let v=({children:e,custom:r,initial:n=!0,onExitComplete:o,presenceAffectsLayout:l=!0,mode:c="sync",propagate:p=!1,anchorX:u="left",anchorY:m="top",root:f})=>{let[h,x]=(0,b.usePresence)(p),v=(0,i.useMemo)(()=>y(e),[e]),$=p&&!h?[]:v.map(w),k=(0,i.useRef)(!0),C=(0,i.useRef)(v),j=(0,s.useConstant)(()=>new Map),_=(0,i.useRef)(new Set),[z,I]=(0,i.useState)(v),[E,L]=(0,i.useState)(v);(0,d.useIsomorphicLayoutEffect)(()=>{k.current=!1,C.current=v;for(let e=0;e<E.length;e++){let t=w(E[e]);$.includes(t)?(j.delete(t),_.current.delete(t)):!0!==j.get(t)&&j.set(t,!1)}},[E,$.length,$.join("-")]);let S=[];if(v!==z){let e=[...v];for(let t=0;t<E.length;t++){let r=E[t],n=w(r);$.includes(n)||(e.splice(t,0,r),S.push(r))}return"wait"===c&&S.length&&(e=S),L(y(e)),I(v),null}let{forceRender:N}=(0,i.useContext)(a.LayoutGroupContext);return(0,t.jsx)(t.Fragment,{children:E.map(e=>{let i=w(e),a=(!p||!!h)&&(v===E||$.includes(i));return(0,t.jsx)(g,{isPresent:a,initial:(!k.current||!!n)&&void 0,custom:r,presenceAffectsLayout:l,mode:c,root:f,onExitComplete:a?void 0:()=>{if(_.current.has(i)||!j.has(i))return;_.current.add(i),j.set(i,!0);let e=!0;j.forEach(t=>{t||(e=!1)}),e&&(N?.(),L(C.current),p&&x?.(),o&&o())},anchorX:u,anchorY:m,children:e},i)})})},$=(0,r.default)(o.motion.header).withConfig({displayName:"Header__HeaderContainer",componentId:"sc-f03ddc02-0"})`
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
`,C=(0,r.default)(o.motion.div).withConfig({displayName:"Header__Logo",componentId:"sc-f03ddc02-2"})`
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
`,I=(0,r.default)(o.motion.a).withConfig({displayName:"Header__NavLink",componentId:"sc-f03ddc02-6"})`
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
`,E=(0,r.default)(o.motion.a).withConfig({displayName:"Header__CTA",componentId:"sc-f03ddc02-7"})`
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
`,S=(0,r.default)(o.motion.div).withConfig({displayName:"Header__MobilePanel",componentId:"sc-f03ddc02-9"})`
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
`,N=()=>{let[e,r]=(0,i.useState)(!1),[n,o]=(0,i.useState)(!1),[a,s]=(0,i.useState)("hero");(0,i.useEffect)(()=>{let e=()=>{r(window.scrollY>30);let e="hero";for(let t of["hero","about","skills","projects","timeline","achievements","contact"]){let r=document.getElementById(t);r&&r.getBoundingClientRect().top<.4*window.innerHeight&&(e=t)}s(e)};return window.addEventListener("scroll",e,{passive:!0}),e(),()=>window.removeEventListener("scroll",e)},[]);let d=e=>{o(!1),document.getElementById(e)?.scrollIntoView({behavior:"smooth"})},l=[["hero","Home"],["about","About"],["skills","Skills"],["projects","Work"],["timeline","Journey"],["achievements","Awards"],["contact","Contact"]];return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)($,{$scrolled:e,style:{x:"-50%"},initial:{y:-80,opacity:0},animate:{y:0,opacity:1},transition:{duration:.6,ease:[.22,1,.36,1]},children:(0,t.jsxs)(k,{children:[(0,t.jsxs)(C,{onClick:()=>d("hero"),whileHover:{scale:1.03},whileTap:{scale:.97},children:[(0,t.jsx)(j,{children:"◈"}),(0,t.jsxs)(_,{children:["SARAN",(0,t.jsx)("span",{children:".DEV"})]})]}),(0,t.jsx)(z,{children:l.map(([e,r])=>(0,t.jsx)(I,{$active:a===e,onClick:()=>d(e),children:r},e))}),(0,t.jsx)(E,{onClick:()=>d("contact"),whileHover:{scale:1.04},whileTap:{scale:.96},children:"Hire Me →"}),(0,t.jsx)(L,{onClick:()=>o(e=>!e),"aria-label":"Menu",children:n?"✕":"☰"})]})}),(0,t.jsx)(v,{children:n&&(0,t.jsx)(S,{initial:{opacity:0,y:-12},animate:{opacity:1,y:0},exit:{opacity:0,y:-12},children:l.map(([e,r])=>(0,t.jsx)(I,{$active:a===e,onClick:()=>d(e),children:r},e))})})]})},H=r.default.footer.withConfig({displayName:"Footer__FooterContainer",componentId:"sc-ee3afb51-0"})`
  background: ${({theme:e})=>e.colors.background};
  padding: 2rem 1rem;
  text-align: center;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
`,M=r.default.p.withConfig({displayName:"Footer__FooterText",componentId:"sc-ee3afb51-1"})`
  color: ${({theme:e})=>e.colors.textSecondary};
  font-size: 0.9rem;
  margin: 0;
`,T=r.default.div.withConfig({displayName:"Footer__SocialLinks",componentId:"sc-ee3afb51-2"})`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 1rem;
`,R=(0,r.default)(o.motion.a).withConfig({displayName:"Footer__SocialLink",componentId:"sc-ee3afb51-3"})`
  color: ${({theme:e})=>e.colors.primary};
  font-size: 1.5rem;
  transition: color 0.3s ease;

  &:hover {
    color: ${({theme:e})=>e.colors.accent};
  }
`,F=()=>(0,t.jsxs)(H,{children:[(0,t.jsx)(M,{children:"© 2024 S.Saran. All rights reserved. Built with Next.js & Styled Components."}),(0,t.jsxs)(T,{children:[(0,t.jsx)(R,{href:"https://github.com/yourprofile",target:"_blank",rel:"noopener noreferrer",whileHover:{scale:1.2},whileTap:{scale:.9},title:"GitHub",children:"💻"}),(0,t.jsx)(R,{href:"https://linkedin.com/in/yourprofile",target:"_blank",rel:"noopener noreferrer",whileHover:{scale:1.2},whileTap:{scale:.9},title:"LinkedIn",children:"🔗"}),(0,t.jsx)(R,{href:"https://twitter.com/yourprofile",target:"_blank",rel:"noopener noreferrer",whileHover:{scale:1.2},whileTap:{scale:.9},title:"Twitter",children:"𝕏"}),(0,t.jsx)(R,{href:"mailto:alex@example.com",whileHover:{scale:1.2},whileTap:{scale:.9},title:"Email",children:"✉️"})]})]}),P=r.default.div.withConfig({displayName:"CustomCursor__CursorCore",componentId:"sc-90b539b1-0"})`
  position: fixed;
  top: 0;
  left: 0;
  width: 6px;
  height: 6px;
  margin: -3px 0 0 -3px;
  background: #38bdf8;
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  box-shadow: 0 0 10px rgba(56, 189, 248, 0.9);
  will-change: transform;
`,A=r.default.div.withConfig({displayName:"CustomCursor__CursorDiamond",componentId:"sc-90b539b1-1"})`
  position: fixed;
  top: 0;
  left: 0;
  width: 30px;
  height: 30px;
  margin: -15px 0 0 -15px;
  border: 1.5px solid rgba(148, 163, 184, 0.7);
  border-radius: 8px;
  pointer-events: none;
  z-index: 9998;
  background: rgba(56, 189, 248, 0.05);
  backdrop-filter: blur(2px);
  will-change: transform;
  transition: border-color 0.22s ease, background 0.22s ease;
`,B=r.default.div.withConfig({displayName:"CustomCursor__TrailDot",componentId:"sc-90b539b1-2"})`
  position: fixed;
  top: 0;
  left: 0;
  width: ${e=>e.size}px;
  height: ${e=>e.size}px;
  background: radial-gradient(circle, rgba(148, 163, 184, ${e=>e.opacity}), transparent 70%);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9997;
`,X='input, textarea, select, [contenteditable="true"]',Y=()=>{let e=document.activeElement;return!!e?.closest?.(X)},W=()=>{let e=(0,i.useRef)(null),r=(0,i.useRef)(null),n=(0,i.useRef)({x:-100,y:-100}),o=(0,i.useRef)({x:-100,y:-100,size:30}),a=(0,i.useRef)(!1),s=(0,i.useRef)(0),d=(0,i.useRef)(0),[l,c]=(0,i.useState)(!1),[p,u]=(0,i.useState)(!0),[m,f]=(0,i.useState)(!1),[h,g]=(0,i.useState)([]);return((0,i.useEffect)(()=>{if(window.matchMedia("(pointer: coarse)").matches)return;c(!0),u(Y());let t=0,i=()=>{if(e.current&&(e.current.style.transform=`translate3d(${n.current.x}px, ${n.current.y}px, 0)`),r.current){o.current.x+=(n.current.x-o.current.x)*.22,o.current.y+=(n.current.y-o.current.y)*.22;let e=a.current?44:30;o.current.size+=(e-o.current.size)*.18;let t=o.current.size;r.current.style.transform=`translate3d(${o.current.x}px, ${o.current.y}px, 0) rotate(45deg)`,r.current.style.width=`${t}px`,r.current.style.height=`${t}px`,r.current.style.margin=`${-t/2}px 0 0 ${-t/2}px`}t=requestAnimationFrame(i)};t=requestAnimationFrame(i);let l=e=>{let t=e.target;n.current={x:e.clientX,y:e.clientY};let r=!!t?.closest?.(X)||Y();u(e=>e===r?e:r);let i=!!t?.closest?.('a, button, [role="button"]');if(a.current=i,f(e=>e===i?e:i),s.current++,s.current%4==0&&!r){let t={x:e.clientX,y:e.clientY,id:d.current++,opacity:.35,size:8};g(e=>[...e.slice(-7),t])}},p=e=>{let t=e.target;t?.closest?.(X)&&(u(!0),g([]))},m=()=>u(Y()),h=()=>u(!0);document.addEventListener("mousemove",l,{passive:!0}),document.addEventListener("focusin",p),document.addEventListener("focusout",m),document.documentElement.addEventListener("mouseleave",h);let x=setInterval(()=>{g(e=>0===e.length?e:e.map(e=>({...e,opacity:e.opacity-.12,size:Math.max(2,e.size-.8)})).filter(e=>e.opacity>.05))},40);return()=>{cancelAnimationFrame(t),document.removeEventListener("mousemove",l),document.removeEventListener("focusin",p),document.removeEventListener("focusout",m),document.documentElement.removeEventListener("mouseleave",h),clearInterval(x)}},[]),!l||p)?null:(0,t.jsxs)(t.Fragment,{children:[h.map(e=>(0,t.jsx)(B,{opacity:e.opacity,size:e.size,style:{left:e.x-e.size/2,top:e.y-e.size/2}},e.id)),(0,t.jsx)(A,{ref:r,style:{borderColor:m?"rgba(56,189,248,0.9)":"rgba(148,163,184,0.7)",background:m?"rgba(56,189,248,0.12)":"rgba(56,189,248,0.05)"}}),(0,t.jsx)(P,{ref:e})]})},D=(0,r.default)(o.motion.div).withConfig({displayName:"ScrollProgress__ProgressBar",componentId:"sc-9b5c62eb-0"})`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, ${({theme:e})=>e.colors.primary}, ${({theme:e})=>e.colors.secondary});
  z-index: 1001;
  transform-origin: left;
`,G=()=>{let[e,r]=(0,i.useState)(0);return(0,i.useEffect)(()=>{let e=()=>{r(window.scrollY/(document.documentElement.scrollHeight-window.innerHeight)*100)};return window.addEventListener("scroll",e),()=>window.removeEventListener("scroll",e)},[]),(0,t.jsx)(D,{style:{scaleX:e/100},initial:{scaleX:0},animate:{scaleX:e/100},transition:{duration:.1}})},U=(0,r.default)(o.motion.div).withConfig({displayName:"LoadingScreen__LoadingContainer",componentId:"sc-c4ce1d3-0"})`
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
`,q=(0,r.default)(o.motion.h1).withConfig({displayName:"LoadingScreen__Logo",componentId:"sc-c4ce1d3-1"})`
  font-size: 3rem;
  background: linear-gradient(45deg, ${({theme:e})=>e.colors.primary}, ${({theme:e})=>e.colors.secondary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 2rem;
`,V=r.default.div.withConfig({displayName:"LoadingScreen__LoadingBar",componentId:"sc-c4ce1d3-2"})`
  width: 200px;
  height: 4px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
  overflow: hidden;
`,O=(0,r.default)(o.motion.div).withConfig({displayName:"LoadingScreen__LoadingFill",componentId:"sc-c4ce1d3-3"})`
  height: 100%;
  background: linear-gradient(90deg, ${({theme:e})=>e.colors.primary}, ${({theme:e})=>e.colors.secondary});
  border-radius: 2px;
`,K=(0,r.default)(o.motion.p).withConfig({displayName:"LoadingScreen__LoadingText",componentId:"sc-c4ce1d3-4"})`
  margin-top: 1rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  font-size: 0.9rem;
`,Z=({onComplete:e})=>{let[r,n]=(0,i.useState)(0);return(0,i.useEffect)(()=>{let t=setInterval(()=>{n(r=>r>=100?(clearInterval(t),setTimeout(e,500),100):r+2)},50);return()=>clearInterval(t)},[e]),(0,t.jsxs)(U,{initial:{opacity:1},animate:{opacity:+(100!==r)},transition:{duration:.5},children:[(0,t.jsx)(q,{initial:{scale:0},animate:{scale:1},transition:{duration:.5,delay:.2},children:"Portfolio"}),(0,t.jsx)(V,{children:(0,t.jsx)(O,{initial:{width:0},animate:{width:`${r}%`},transition:{duration:.1}})}),(0,t.jsxs)(K,{initial:{opacity:0},animate:{opacity:1},transition:{duration:.5,delay:.5},children:["Loading... ",r,"%"]})]})},J=r.keyframes`
  0%,100% { transform: translate3d(0,0,0) scale(1); }
  33% { transform: translate3d(60px,-40px,0) scale(1.15); }
  66% { transform: translate3d(-40px,50px,0) scale(0.95); }
`,Q=r.keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,ee=r.default.div.withConfig({displayName:"ImmersiveBackground__Fixed",componentId:"sc-9466d4ae-0"})`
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
`,et=r.default.canvas.withConfig({displayName:"ImmersiveBackground__Canvas",componentId:"sc-9466d4ae-1"})`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.9;
`,er=r.default.div.withConfig({displayName:"ImmersiveBackground__Orb",componentId:"sc-9466d4ae-2"})`
  position: absolute;
  top: ${e=>e.$top};
  left: ${e=>e.$left};
  width: ${e=>e.$size};
  height: ${e=>e.$size};
  background: radial-gradient(circle at 30% 30%, ${e=>e.$c1}, ${e=>e.$c2} 70%);
  border-radius: 50%;
  filter: blur(60px);
  opacity: 0.5;
  animation: ${J} 18s ease-in-out infinite;
  animation-delay: ${e=>e.$delay};
  transform: translateZ(0);
`,en=r.default.div.withConfig({displayName:"ImmersiveBackground__GridFloor",componentId:"sc-9466d4ae-3"})`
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
`,ei=r.default.div.withConfig({displayName:"ImmersiveBackground__Ring",componentId:"sc-9466d4ae-4"})`
  position: absolute;
  top: ${e=>e.$top};
  left: ${e=>e.$left};
  width: ${e=>e.$size};
  height: ${e=>e.$size};
  border: 1px solid rgba(0,212,255,0.25);
  border-radius: 50%;
  box-shadow: 0 0 40px rgba(0,212,255,0.15), inset 0 0 40px rgba(0,212,255,0.08);
  animation: ${Q} ${e=>e.$dur} linear infinite;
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
`,eo=()=>{let e=(0,i.useRef)(null),r=(0,i.useRef)({x:0,y:0,tx:0,ty:0});return(0,i.useEffect)(()=>{let e=e=>{r.current.tx=(e.clientX/window.innerWidth-.5)*2,r.current.ty=(e.clientY/window.innerHeight-.5)*2};return window.addEventListener("mousemove",e),()=>window.removeEventListener("mousemove",e)},[]),(0,i.useEffect)(()=>{let t=e.current;if(!t)return;let n=t.getContext("2d");if(!n)return;let i=t.width=window.innerWidth,o=t.height=window.innerHeight,a=0,s=Array.from({length:Math.min(420,Math.floor(i*o/9e3))},()=>({x:Math.random()*i,y:Math.random()*o,z:.25+.95*Math.random(),r:.4+1.8*Math.random(),hue:.7>Math.random()?187:.5>Math.random()?300:160,tw:Math.random()*Math.PI*2})),d=()=>{i=t.width=window.innerWidth,o=t.height=window.innerHeight};window.addEventListener("resize",d);let l=()=>{for(let e of(r.current.x+=(r.current.tx-r.current.x)*.05,r.current.y+=(r.current.ty-r.current.y)*.05,n.clearRect(0,0,i,o),s)){e.tw+=.03,e.y-=.12*e.z,e.y<-10&&(e.y=o+10,e.x=Math.random()*i);let t=e.x+34*r.current.x*e.z,a=e.y+34*r.current.y*e.z,s=.35+.55*Math.abs(Math.sin(e.tw))*e.z;n.beginPath(),n.arc(t,a,e.r*e.z+.3,0,2*Math.PI),n.fillStyle=`hsla(${e.hue}, 100%, 70%, ${s})`,n.shadowBlur=12*e.z,n.shadowColor=`hsla(${e.hue}, 100%, 60%, 0.8)`,n.fill(),n.shadowBlur=0,e.z>.85&&(n.beginPath(),n.moveTo(t,a),n.lineTo(t,a+14*e.z),n.strokeStyle=`hsla(${e.hue}, 100%, 65%, ${.35*s})`,n.lineWidth=1,n.stroke())}a=requestAnimationFrame(l)};return a=requestAnimationFrame(l),()=>{cancelAnimationFrame(a),window.removeEventListener("resize",d)}},[]),(0,t.jsxs)(ee,{"aria-hidden":!0,children:[(0,t.jsx)(et,{ref:e}),(0,t.jsx)(er,{$c1:"rgba(0,212,255,0.9)",$c2:"rgba(0,212,255,0)",$size:"520px",$top:"-120px",$left:"-120px",$delay:"0s"}),(0,t.jsx)(er,{$c1:"rgba(148,163,184,0.55)",$c2:"rgba(148,163,184,0)",$size:"460px",$top:"8%",$left:"78%",$delay:"-6s"}),(0,t.jsx)(er,{$c1:"rgba(0,255,204,0.7)",$c2:"rgba(0,255,204,0)",$size:"420px",$top:"72%",$left:"12%",$delay:"-12s"}),(0,t.jsx)(ei,{$size:"520px",$top:"6%",$left:"62%",$dur:"46s"}),(0,t.jsx)(ei,{$size:"340px",$top:"58%",$left:"6%",$dur:"34s"}),(0,t.jsx)(en,{})]})},ea=r.createGlobalStyle`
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
  /* Native cursors stay usable where text is entered */
  input, textarea { cursor: text; }
  select { cursor: auto; }
  input[type='submit'], input[type='button'], button { cursor: pointer; }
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
`;e.s(["default",0,({children:e})=>{let[o,a]=(0,i.useState)(!0);return(0,i.useEffect)(()=>{let e=setTimeout(()=>a(!1),2600);return()=>clearTimeout(e)},[]),(0,t.jsxs)(r.ThemeProvider,{theme:n.theme,children:[(0,t.jsx)(ea,{}),(0,t.jsx)(eo,{}),o&&(0,t.jsx)(Z,{onComplete:()=>a(!1)}),(0,t.jsx)(W,{}),(0,t.jsx)(G,{}),(0,t.jsx)(N,{}),(0,t.jsx)("main",{children:e}),(0,t.jsx)(F,{})]})}],87161)},18566,(e,t,r)=>{t.exports=e.r(76562)},96659,e=>{"use strict";var t=e.i(43476),r=e.i(71645),n=e.i(18566),i=e.i(97053);function o({children:e}){let[o]=(0,r.useState)(()=>new i.ServerStyleSheet);return(0,n.useServerInsertedHTML)(()=>{let e=o.getStyleElement();return o.instance.clearTag(),(0,t.jsx)(t.Fragment,{children:e})}),(0,t.jsx)(t.Fragment,{children:e})}e.s(["default",()=>o])}]);