module.exports=[84107,a=>{"use strict";var b=a.i(87924),c=a.i(75716),d=a.i(10611),e=a.i(72131),f=a.i(46271),g=a.i(86723),h=a.i(74290),i=a.i(1703),j=a.i(14800),k=a.i(91128),l=e,m=a.i(65802);function n(a,b){if("function"==typeof a)return a(b);null!=a&&(a.current=b)}class o extends l.Component{getSnapshotBeforeUpdate(a){let b=this.props.childRef.current;if((0,k.isHTMLElement)(b)&&a.isPresent&&!this.props.isPresent&&!1!==this.props.pop){let a=b.offsetParent,c=(0,k.isHTMLElement)(a)&&a.offsetWidth||0,d=(0,k.isHTMLElement)(a)&&a.offsetHeight||0,e=getComputedStyle(b),f=this.props.sizeRef.current;f.height=parseFloat(e.height),f.width=parseFloat(e.width),f.top=b.offsetTop,f.left=b.offsetLeft,f.right=c-f.width-f.left,f.bottom=d-f.height-f.top}return null}componentDidUpdate(){}render(){return this.props.children}}function p({children:a,isPresent:c,anchorX:d,anchorY:f,root:g,pop:h}){let i=(0,l.useId)(),j=(0,l.useRef)(null),k=(0,l.useRef)({width:0,height:0,top:0,left:0,right:0,bottom:0}),{nonce:p}=(0,l.useContext)(m.MotionConfigContext),q=function(...a){return e.useCallback(function(...a){return b=>{let c=!1,d=a.map(a=>{let d=n(a,b);return c||"function"!=typeof d||(c=!0),d});if(c)return()=>{for(let b=0;b<d.length;b++){let c=d[b];"function"==typeof c?c():n(a[b],null)}}}}(...a),a)}(j,a.props?.ref??a?.ref);return(0,l.useInsertionEffect)(()=>{let{width:a,height:b,top:e,left:l,right:m,bottom:n}=k.current;if(c||!1===h||!j.current||!a||!b)return;let o="left"===d?`left: ${l}`:`right: ${m}`,q="bottom"===f?`bottom: ${n}`:`top: ${e}`;j.current.dataset.motionPopId=i;let r=document.createElement("style");p&&(r.nonce=p);let s=g??document.head;return s.appendChild(r),r.sheet&&r.sheet.insertRule(`
          [data-motion-pop-id="${i}"] {
            position: absolute !important;
            width: ${a}px !important;
            height: ${b}px !important;
            ${o}px !important;
            ${q}px !important;
          }
        `),()=>{j.current?.removeAttribute("data-motion-pop-id"),s.contains(r)&&s.removeChild(r)}},[c]),(0,b.jsx)(o,{isPresent:c,childRef:j,sizeRef:k,pop:h,children:!1===h?a:l.cloneElement(a,{ref:q})})}let q=({children:a,initial:c,isPresent:d,onExitComplete:f,custom:g,presenceAffectsLayout:i,mode:k,anchorX:l,anchorY:m,root:n})=>{let o=(0,h.useConstant)(r),q=(0,e.useId)(),s=!0,t=(0,e.useMemo)(()=>(s=!1,{id:q,initial:c,isPresent:d,custom:g,onExitComplete:a=>{for(let b of(o.set(a,!0),o.values()))if(!b)return;f&&f()},register:a=>(o.set(a,!1),()=>o.delete(a))}),[d,o,f]);return i&&s&&(t={...t}),(0,e.useMemo)(()=>{o.forEach((a,b)=>o.set(b,!1))},[d]),e.useEffect(()=>{d||o.size||!f||f()},[d]),a=(0,b.jsx)(p,{pop:"popLayout"===k,isPresent:d,anchorX:l,anchorY:m,root:n,children:a}),(0,b.jsx)(j.PresenceContext.Provider,{value:t,children:a})};function r(){return new Map}var s=a.i(20410);let t=a=>a.key||"";function u(a){let b=[];return e.Children.forEach(a,a=>{(0,e.isValidElement)(a)&&b.push(a)}),b}let v=({children:a,custom:c,initial:d=!0,onExitComplete:f,presenceAffectsLayout:j=!0,mode:k="sync",propagate:l=!1,anchorX:m="left",anchorY:n="top",root:o})=>{let[p,r]=(0,s.usePresence)(l),v=(0,e.useMemo)(()=>u(a),[a]),w=l&&!p?[]:v.map(t),x=(0,e.useRef)(!0),y=(0,e.useRef)(v),z=(0,h.useConstant)(()=>new Map),A=(0,e.useRef)(new Set),[B,C]=(0,e.useState)(v),[D,E]=(0,e.useState)(v);(0,i.useIsomorphicLayoutEffect)(()=>{x.current=!1,y.current=v;for(let a=0;a<D.length;a++){let b=t(D[a]);w.includes(b)?(z.delete(b),A.current.delete(b)):!0!==z.get(b)&&z.set(b,!1)}},[D,w.length,w.join("-")]);let F=[];if(v!==B){let a=[...v];for(let b=0;b<D.length;b++){let c=D[b],d=t(c);w.includes(d)||(a.splice(b,0,c),F.push(c))}return"wait"===k&&F.length&&(a=F),E(u(a)),C(v),null}let{forceRender:G}=(0,e.useContext)(g.LayoutGroupContext);return(0,b.jsx)(b.Fragment,{children:D.map(a=>{let e=t(a),g=(!l||!!p)&&(v===D||w.includes(e));return(0,b.jsx)(q,{isPresent:g,initial:(!x.current||!!d)&&void 0,custom:c,presenceAffectsLayout:j,mode:k,root:o,onExitComplete:g?void 0:()=>{if(A.current.has(e)||!z.has(e))return;A.current.add(e),z.set(e,!0);let a=!0;z.forEach(b=>{b||(a=!1)}),a&&(G?.(),E(y.current),l&&r?.(),f&&f())},anchorX:m,anchorY:n,children:a},e)})})},w=(0,c.default)(f.motion.header).withConfig({displayName:"Header__HeaderContainer",componentId:"sc-f03ddc02-0"})`
  position: fixed;
  top: ${a=>a.$scrolled?"12px":"0"};
  left: 50%;
  width: ${a=>a.$scrolled?"min(1180px, calc(100% - 2rem))":"100%"};
  border-radius: ${a=>a.$scrolled?"18px":"0"};
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  background: ${a=>a.$scrolled?"rgba(13, 20, 28, 0.72)":"rgba(10, 14, 19, 0.6)"};
  border: 1px solid rgba(148, 163, 184, ${a=>a.$scrolled?"0.18":"0.1"});
  border-left: none;
  border-right: none;
  box-shadow: ${a=>a.$scrolled?"0 18px 50px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)":"none"};
  z-index: 1000;
  padding: 0.85rem 0;
  transition: width 0.35s ease, top 0.35s ease, background 0.35s ease;
`,x=c.default.div.withConfig({displayName:"Header__Inner",componentId:"sc-f03ddc02-1"})`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.4rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
`,y=(0,c.default)(f.motion.div).withConfig({displayName:"Header__Logo",componentId:"sc-f03ddc02-2"})`
  font-weight: 800;
  font-size: 1.2rem;
  letter-spacing: 0.02em;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  white-space: nowrap;
`,z=c.default.span.withConfig({displayName:"Header__LogoCube",componentId:"sc-f03ddc02-3"})`
  width: 30px;
  height: 30px;
  border-radius: 9px;
  display: inline-grid;
  place-items: center;
  font-size: 0.9rem;
  color: #06121a;
  background: linear-gradient(135deg, #38bdf8, #2dd4bf);
  box-shadow: 0 6px 18px rgba(56, 189, 248, 0.35), inset 0 1px 0 rgba(255,255,255,0.5);
`,A=c.default.span.withConfig({displayName:"Header__LogoText",componentId:"sc-f03ddc02-4"})`
  color: #f1f5f9;
  span { color: #38bdf8; }
`,B=c.default.nav.withConfig({displayName:"Header__Nav",componentId:"sc-f03ddc02-5"})`
  display: flex;
  gap: 0.25rem;
  @media (max-width: 900px) { display: none; }
`,C=(0,c.default)(f.motion.a).withConfig({displayName:"Header__NavLink",componentId:"sc-f03ddc02-6"})`
  color: ${a=>a.$active?"#f1f5f9":"rgba(203, 213, 225, 0.75)"};
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;
  padding: 0.55rem 0.9rem;
  border-radius: 10px;
  background: ${a=>a.$active?"rgba(56, 189, 248, 0.12)":"transparent"};
  border: 1px solid ${a=>a.$active?"rgba(56, 189, 248, 0.3)":"transparent"};
  transition: background 0.25s ease, color 0.25s ease;
  white-space: nowrap;
  &:hover { color: #fff; background: rgba(148, 163, 184, 0.12); }
`,D=(0,c.default)(f.motion.a).withConfig({displayName:"Header__CTA",componentId:"sc-f03ddc02-7"})`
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
`,E=c.default.button.withConfig({displayName:"Header__Burger",componentId:"sc-f03ddc02-8"})`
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
`,F=(0,c.default)(f.motion.div).withConfig({displayName:"Header__MobilePanel",componentId:"sc-f03ddc02-9"})`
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
`,G=()=>{let[a,c]=(0,e.useState)(!1),[d,f]=(0,e.useState)(!1),[g,h]=(0,e.useState)("hero");(0,e.useEffect)(()=>{let a=()=>{c(window.scrollY>30);let a="hero";for(let b of["hero","about","skills","projects","timeline","achievements","contact"]){let c=document.getElementById(b);c&&c.getBoundingClientRect().top<.4*window.innerHeight&&(a=b)}h(a)};return window.addEventListener("scroll",a,{passive:!0}),a(),()=>window.removeEventListener("scroll",a)},[]);let i=a=>{f(!1),document.getElementById(a)?.scrollIntoView({behavior:"smooth"})},j=[["hero","Home"],["about","About"],["skills","Skills"],["projects","Work"],["timeline","Journey"],["achievements","Awards"],["contact","Contact"]];return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(w,{$scrolled:a,style:{x:"-50%"},initial:{y:-80,opacity:0},animate:{y:0,opacity:1},transition:{duration:.6,ease:[.22,1,.36,1]},children:(0,b.jsxs)(x,{children:[(0,b.jsxs)(y,{onClick:()=>i("hero"),whileHover:{scale:1.03},whileTap:{scale:.97},children:[(0,b.jsx)(z,{children:"◈"}),(0,b.jsxs)(A,{children:["SARAN",(0,b.jsx)("span",{children:".DEV"})]})]}),(0,b.jsx)(B,{children:j.map(([a,c])=>(0,b.jsx)(C,{$active:g===a,onClick:()=>i(a),children:c},a))}),(0,b.jsx)(D,{onClick:()=>i("contact"),whileHover:{scale:1.04},whileTap:{scale:.96},children:"Hire Me →"}),(0,b.jsx)(E,{onClick:()=>f(a=>!a),"aria-label":"Menu",children:d?"✕":"☰"})]})}),(0,b.jsx)(v,{children:d&&(0,b.jsx)(F,{initial:{opacity:0,y:-12},animate:{opacity:1,y:0},exit:{opacity:0,y:-12},children:j.map(([a,c])=>(0,b.jsx)(C,{$active:g===a,onClick:()=>i(a),children:c},a))})})]})},H=c.default.footer.withConfig({displayName:"Footer__FooterContainer",componentId:"sc-ee3afb51-0"})`
  background: ${({theme:a})=>a.colors.background};
  padding: 2rem 1rem;
  text-align: center;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
`,I=c.default.p.withConfig({displayName:"Footer__FooterText",componentId:"sc-ee3afb51-1"})`
  color: ${({theme:a})=>a.colors.textSecondary};
  font-size: 0.9rem;
  margin: 0;
`,J=c.default.div.withConfig({displayName:"Footer__SocialLinks",componentId:"sc-ee3afb51-2"})`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 1rem;
`,K=(0,c.default)(f.motion.a).withConfig({displayName:"Footer__SocialLink",componentId:"sc-ee3afb51-3"})`
  color: ${({theme:a})=>a.colors.primary};
  font-size: 1.5rem;
  transition: color 0.3s ease;

  &:hover {
    color: ${({theme:a})=>a.colors.accent};
  }
`,L=()=>(0,b.jsxs)(H,{children:[(0,b.jsx)(I,{children:"© 2024 S.Saran. All rights reserved. Built with Next.js & Styled Components."}),(0,b.jsxs)(J,{children:[(0,b.jsx)(K,{href:"https://github.com/yourprofile",target:"_blank",rel:"noopener noreferrer",whileHover:{scale:1.2},whileTap:{scale:.9},title:"GitHub",children:"💻"}),(0,b.jsx)(K,{href:"https://linkedin.com/in/yourprofile",target:"_blank",rel:"noopener noreferrer",whileHover:{scale:1.2},whileTap:{scale:.9},title:"LinkedIn",children:"🔗"}),(0,b.jsx)(K,{href:"https://twitter.com/yourprofile",target:"_blank",rel:"noopener noreferrer",whileHover:{scale:1.2},whileTap:{scale:.9},title:"Twitter",children:"𝕏"}),(0,b.jsx)(K,{href:"mailto:alex@example.com",whileHover:{scale:1.2},whileTap:{scale:.9},title:"Email",children:"✉️"})]})]}),M=c.default.div.withConfig({displayName:"CustomCursor__CursorCore",componentId:"sc-90b539b1-0"})`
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
`,N=c.default.div.withConfig({displayName:"CustomCursor__CursorDiamond",componentId:"sc-90b539b1-1"})`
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
`,O=c.default.div.withConfig({displayName:"CustomCursor__TrailDot",componentId:"sc-90b539b1-2"})`
  position: fixed;
  top: 0;
  left: 0;
  width: ${a=>a.size}px;
  height: ${a=>a.size}px;
  background: radial-gradient(circle, rgba(148, 163, 184, ${a=>a.opacity}), transparent 70%);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9997;
`,P='input, textarea, select, [contenteditable="true"]',Q=()=>{let a=document.activeElement;return!!a?.closest?.(P)},R=()=>{let a=(0,e.useRef)(null),c=(0,e.useRef)(null),d=(0,e.useRef)({x:-100,y:-100}),f=(0,e.useRef)({x:-100,y:-100,size:30}),g=(0,e.useRef)(!1),h=(0,e.useRef)(0),i=(0,e.useRef)(0),[j,k]=(0,e.useState)(!1),[l,m]=(0,e.useState)(!0),[n,o]=(0,e.useState)(!1),[p,q]=(0,e.useState)([]);return((0,e.useEffect)(()=>{if(window.matchMedia("(pointer: coarse)").matches)return;k(!0),m(Q());let b=0,e=()=>{if(a.current&&(a.current.style.transform=`translate3d(${d.current.x}px, ${d.current.y}px, 0)`),c.current){f.current.x+=(d.current.x-f.current.x)*.22,f.current.y+=(d.current.y-f.current.y)*.22;let a=g.current?44:30;f.current.size+=(a-f.current.size)*.18;let b=f.current.size;c.current.style.transform=`translate3d(${f.current.x}px, ${f.current.y}px, 0) rotate(45deg)`,c.current.style.width=`${b}px`,c.current.style.height=`${b}px`,c.current.style.margin=`${-b/2}px 0 0 ${-b/2}px`}b=requestAnimationFrame(e)};b=requestAnimationFrame(e);let j=a=>{let b=a.target;d.current={x:a.clientX,y:a.clientY};let c=!!b?.closest?.(P)||Q();m(a=>a===c?a:c);let e=!!b?.closest?.('a, button, [role="button"]');if(g.current=e,o(a=>a===e?a:e),h.current++,h.current%4==0&&!c){let b={x:a.clientX,y:a.clientY,id:i.current++,opacity:.35,size:8};q(a=>[...a.slice(-7),b])}},l=a=>{let b=a.target;b?.closest?.(P)&&(m(!0),q([]))},n=()=>m(Q()),p=()=>m(!0);document.addEventListener("mousemove",j,{passive:!0}),document.addEventListener("focusin",l),document.addEventListener("focusout",n),document.documentElement.addEventListener("mouseleave",p);let r=setInterval(()=>{q(a=>0===a.length?a:a.map(a=>({...a,opacity:a.opacity-.12,size:Math.max(2,a.size-.8)})).filter(a=>a.opacity>.05))},40);return()=>{cancelAnimationFrame(b),document.removeEventListener("mousemove",j),document.removeEventListener("focusin",l),document.removeEventListener("focusout",n),document.documentElement.removeEventListener("mouseleave",p),clearInterval(r)}},[]),!j||l)?null:(0,b.jsxs)(b.Fragment,{children:[p.map(a=>(0,b.jsx)(O,{opacity:a.opacity,size:a.size,style:{left:a.x-a.size/2,top:a.y-a.size/2}},a.id)),(0,b.jsx)(N,{ref:c,style:{borderColor:n?"rgba(56,189,248,0.9)":"rgba(148,163,184,0.7)",background:n?"rgba(56,189,248,0.12)":"rgba(56,189,248,0.05)"}}),(0,b.jsx)(M,{ref:a})]})},S=(0,c.default)(f.motion.div).withConfig({displayName:"ScrollProgress__ProgressBar",componentId:"sc-9b5c62eb-0"})`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, ${({theme:a})=>a.colors.primary}, ${({theme:a})=>a.colors.secondary});
  z-index: 1001;
  transform-origin: left;
`,T=()=>{let[a,c]=(0,e.useState)(0);return(0,e.useEffect)(()=>{let a=()=>{c(window.scrollY/(document.documentElement.scrollHeight-window.innerHeight)*100)};return window.addEventListener("scroll",a),()=>window.removeEventListener("scroll",a)},[]),(0,b.jsx)(S,{style:{scaleX:a/100},initial:{scaleX:0},animate:{scaleX:a/100},transition:{duration:.1}})},U=(0,c.default)(f.motion.div).withConfig({displayName:"LoadingScreen__LoadingContainer",componentId:"sc-c4ce1d3-0"})`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: ${({theme:a})=>a.colors.background};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 9999;
`,V=(0,c.default)(f.motion.h1).withConfig({displayName:"LoadingScreen__Logo",componentId:"sc-c4ce1d3-1"})`
  font-size: 3rem;
  background: linear-gradient(45deg, ${({theme:a})=>a.colors.primary}, ${({theme:a})=>a.colors.secondary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 2rem;
`,W=c.default.div.withConfig({displayName:"LoadingScreen__LoadingBar",componentId:"sc-c4ce1d3-2"})`
  width: 200px;
  height: 4px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
  overflow: hidden;
`,X=(0,c.default)(f.motion.div).withConfig({displayName:"LoadingScreen__LoadingFill",componentId:"sc-c4ce1d3-3"})`
  height: 100%;
  background: linear-gradient(90deg, ${({theme:a})=>a.colors.primary}, ${({theme:a})=>a.colors.secondary});
  border-radius: 2px;
`,Y=(0,c.default)(f.motion.p).withConfig({displayName:"LoadingScreen__LoadingText",componentId:"sc-c4ce1d3-4"})`
  margin-top: 1rem;
  color: ${({theme:a})=>a.colors.textSecondary};
  font-size: 0.9rem;
`,Z=({onComplete:a})=>{let[c,d]=(0,e.useState)(0);return(0,e.useEffect)(()=>{let b=setInterval(()=>{d(c=>c>=100?(clearInterval(b),setTimeout(a,500),100):c+2)},50);return()=>clearInterval(b)},[a]),(0,b.jsxs)(U,{initial:{opacity:1},animate:{opacity:+(100!==c)},transition:{duration:.5},children:[(0,b.jsx)(V,{initial:{scale:0},animate:{scale:1},transition:{duration:.5,delay:.2},children:"Portfolio"}),(0,b.jsx)(W,{children:(0,b.jsx)(X,{initial:{width:0},animate:{width:`${c}%`},transition:{duration:.1}})}),(0,b.jsxs)(Y,{initial:{opacity:0},animate:{opacity:1},transition:{duration:.5,delay:.5},children:["Loading... ",c,"%"]})]})},$=c.keyframes`
  0%,100% { transform: translate3d(0,0,0) scale(1); }
  33% { transform: translate3d(60px,-40px,0) scale(1.15); }
  66% { transform: translate3d(-40px,50px,0) scale(0.95); }
`,_=c.keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,aa=c.default.div.withConfig({displayName:"ImmersiveBackground__Fixed",componentId:"sc-9466d4ae-0"})`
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
`,ab=c.default.canvas.withConfig({displayName:"ImmersiveBackground__Canvas",componentId:"sc-9466d4ae-1"})`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.9;
`,ac=c.default.div.withConfig({displayName:"ImmersiveBackground__Orb",componentId:"sc-9466d4ae-2"})`
  position: absolute;
  top: ${a=>a.$top};
  left: ${a=>a.$left};
  width: ${a=>a.$size};
  height: ${a=>a.$size};
  background: radial-gradient(circle at 30% 30%, ${a=>a.$c1}, ${a=>a.$c2} 70%);
  border-radius: 50%;
  filter: blur(60px);
  opacity: 0.5;
  animation: ${$} 18s ease-in-out infinite;
  animation-delay: ${a=>a.$delay};
  transform: translateZ(0);
`,ad=c.default.div.withConfig({displayName:"ImmersiveBackground__GridFloor",componentId:"sc-9466d4ae-3"})`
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
`,ae=c.default.div.withConfig({displayName:"ImmersiveBackground__Ring",componentId:"sc-9466d4ae-4"})`
  position: absolute;
  top: ${a=>a.$top};
  left: ${a=>a.$left};
  width: ${a=>a.$size};
  height: ${a=>a.$size};
  border: 1px solid rgba(0,212,255,0.25);
  border-radius: 50%;
  box-shadow: 0 0 40px rgba(0,212,255,0.15), inset 0 0 40px rgba(0,212,255,0.08);
  animation: ${_} ${a=>a.$dur} linear infinite;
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
`,af=()=>{let a=(0,e.useRef)(null),c=(0,e.useRef)({x:0,y:0,tx:0,ty:0});return(0,e.useEffect)(()=>{let a=a=>{c.current.tx=(a.clientX/window.innerWidth-.5)*2,c.current.ty=(a.clientY/window.innerHeight-.5)*2};return window.addEventListener("mousemove",a),()=>window.removeEventListener("mousemove",a)},[]),(0,e.useEffect)(()=>{let b=a.current;if(!b)return;let d=b.getContext("2d");if(!d)return;let e=b.width=window.innerWidth,f=b.height=window.innerHeight,g=0,h=Array.from({length:Math.min(420,Math.floor(e*f/9e3))},()=>({x:Math.random()*e,y:Math.random()*f,z:.25+.95*Math.random(),r:.4+1.8*Math.random(),hue:.7>Math.random()?187:.5>Math.random()?300:160,tw:Math.random()*Math.PI*2})),i=()=>{e=b.width=window.innerWidth,f=b.height=window.innerHeight};window.addEventListener("resize",i);let j=()=>{for(let a of(c.current.x+=(c.current.tx-c.current.x)*.05,c.current.y+=(c.current.ty-c.current.y)*.05,d.clearRect(0,0,e,f),h)){a.tw+=.03,a.y-=.12*a.z,a.y<-10&&(a.y=f+10,a.x=Math.random()*e);let b=a.x+34*c.current.x*a.z,g=a.y+34*c.current.y*a.z,h=.35+.55*Math.abs(Math.sin(a.tw))*a.z;d.beginPath(),d.arc(b,g,a.r*a.z+.3,0,2*Math.PI),d.fillStyle=`hsla(${a.hue}, 100%, 70%, ${h})`,d.shadowBlur=12*a.z,d.shadowColor=`hsla(${a.hue}, 100%, 60%, 0.8)`,d.fill(),d.shadowBlur=0,a.z>.85&&(d.beginPath(),d.moveTo(b,g),d.lineTo(b,g+14*a.z),d.strokeStyle=`hsla(${a.hue}, 100%, 65%, ${.35*h})`,d.lineWidth=1,d.stroke())}g=requestAnimationFrame(j)};return g=requestAnimationFrame(j),()=>{cancelAnimationFrame(g),window.removeEventListener("resize",i)}},[]),(0,b.jsxs)(aa,{"aria-hidden":!0,children:[(0,b.jsx)(ab,{ref:a}),(0,b.jsx)(ac,{$c1:"rgba(0,212,255,0.9)",$c2:"rgba(0,212,255,0)",$size:"520px",$top:"-120px",$left:"-120px",$delay:"0s"}),(0,b.jsx)(ac,{$c1:"rgba(148,163,184,0.55)",$c2:"rgba(148,163,184,0)",$size:"460px",$top:"8%",$left:"78%",$delay:"-6s"}),(0,b.jsx)(ac,{$c1:"rgba(0,255,204,0.7)",$c2:"rgba(0,255,204,0)",$size:"420px",$top:"72%",$left:"12%",$delay:"-12s"}),(0,b.jsx)(ae,{$size:"520px",$top:"6%",$left:"62%",$dur:"46s"}),(0,b.jsx)(ae,{$size:"340px",$top:"58%",$left:"6%",$dur:"34s"}),(0,b.jsx)(ad,{})]})},ag=c.createGlobalStyle`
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
`;a.s(["default",0,({children:a})=>{let[f,g]=(0,e.useState)(!0);return(0,e.useEffect)(()=>{let a=setTimeout(()=>g(!1),2600);return()=>clearTimeout(a)},[]),(0,b.jsxs)(c.ThemeProvider,{theme:d.theme,children:[(0,b.jsx)(ag,{}),(0,b.jsx)(af,{}),f&&(0,b.jsx)(Z,{onComplete:()=>g(!1)}),(0,b.jsx)(R,{}),(0,b.jsx)(T,{}),(0,b.jsx)(G,{}),(0,b.jsx)("main",{children:a}),(0,b.jsx)(L,{})]})}],84107)},39118,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0});var d={DEFAULT_SEGMENT_KEY:function(){return l},NOT_FOUND_SEGMENT_KEY:function(){return m},PAGE_SEGMENT_KEY:function(){return k},addSearchParamsIfPageSegment:function(){return i},computeSelectedLayoutSegment:function(){return j},getSegmentValue:function(){return f},getSelectedLayoutSegmentPath:function(){return function a(b,c,d=!0,e=[]){let g;if(d)g=b[1][c];else{let a=b[1];g=a.children??Object.values(a)[0]}if(!g)return e;let h=f(g[0]);return!h||h.startsWith(k)?e:(e.push(h),a(g,c,!1,e))}},isGroupSegment:function(){return g},isParallelRouteSegment:function(){return h}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});function f(a){return Array.isArray(a)?a[1]:a}function g(a){return"("===a[0]&&a.endsWith(")")}function h(a){return a.startsWith("@")&&"@children"!==a}function i(a,b){if(a.includes(k)){let a=JSON.stringify(b);return"{}"!==a?k+"?"+a:k}return a}function j(a,b){if(!a||0===a.length)return null;let c="children"===b?a[0]:a[a.length-1];return c===l?null:c}let k="__PAGE__",l="__DEFAULT__",m="/_not-found"},57997,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0});var d={UnrecognizedActionError:function(){return f},unstable_isUnrecognizedActionError:function(){return g}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});class f extends Error{constructor(...a){super(...a),this.name="UnrecognizedActionError"}}function g(a){return!!(a&&"object"==typeof a&&a instanceof f)}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},75718,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"ReadonlyURLSearchParams",{enumerable:!0,get:function(){return e}});class d extends Error{constructor(){super("Method unavailable on `ReadonlyURLSearchParams`. Read more: https://nextjs.org/docs/app/api-reference/functions/use-search-params#updating-searchparams")}}class e extends URLSearchParams{append(){throw new d}delete(){throw new d}set(){throw new d}sort(){throw new d}}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},15128,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"RedirectStatusCode",{enumerable:!0,get:function(){return e}});var d,e=((d={})[d.SeeOther=303]="SeeOther",d[d.TemporaryRedirect=307]="TemporaryRedirect",d[d.PermanentRedirect=308]="PermanentRedirect",d);("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},11026,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0});var d,e={REDIRECT_ERROR_CODE:function(){return h},RedirectType:function(){return i},isRedirectError:function(){return j}};for(var f in e)Object.defineProperty(c,f,{enumerable:!0,get:e[f]});let g=a.r(15128),h="NEXT_REDIRECT";var i=((d={}).push="push",d.replace="replace",d);function j(a){if("object"!=typeof a||null===a||!("digest"in a)||"string"!=typeof a.digest)return!1;let b=a.digest.split(";"),[c,d]=b,e=b.slice(2,-2).join(";"),f=Number(b.at(-2));return c===h&&("replace"===d||"push"===d)&&"string"==typeof e&&!isNaN(f)&&f in g.RedirectStatusCode}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},22099,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0});var d={getRedirectError:function(){return i},getRedirectStatusCodeFromError:function(){return n},getRedirectTypeFromError:function(){return m},getURLFromRedirectError:function(){return l},permanentRedirect:function(){return k},redirect:function(){return j}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(15128),g=a.r(11026),h=a.r(20635).actionAsyncStorage;function i(a,b,c=f.RedirectStatusCode.TemporaryRedirect){let d=Object.defineProperty(Error(g.REDIRECT_ERROR_CODE),"__NEXT_ERROR_CODE",{value:"E394",enumerable:!1,configurable:!0});return d.digest=`${g.REDIRECT_ERROR_CODE};${b};${a};${c};`,d}function j(a,b){throw i(a,b??=h?.getStore()?.isAction?g.RedirectType.push:g.RedirectType.replace,f.RedirectStatusCode.TemporaryRedirect)}function k(a,b=g.RedirectType.replace){throw i(a,b,f.RedirectStatusCode.PermanentRedirect)}function l(a){return(0,g.isRedirectError)(a)?a.digest.split(";").slice(2,-2).join(";"):null}function m(a){if(!(0,g.isRedirectError)(a))throw Object.defineProperty(Error("Not a redirect error"),"__NEXT_ERROR_CODE",{value:"E260",enumerable:!1,configurable:!0});return a.digest.split(";",2)[1]}function n(a){if(!(0,g.isRedirectError)(a))throw Object.defineProperty(Error("Not a redirect error"),"__NEXT_ERROR_CODE",{value:"E260",enumerable:!1,configurable:!0});return Number(a.digest.split(";").at(-2))}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},8535,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0});var d={HTTPAccessErrorStatus:function(){return f},HTTP_ERROR_FALLBACK_ERROR_CODE:function(){return h},getAccessFallbackErrorTypeByStatus:function(){return k},getAccessFallbackHTTPStatus:function(){return j},isHTTPAccessFallbackError:function(){return i}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f={NOT_FOUND:404,FORBIDDEN:403,UNAUTHORIZED:401},g=new Set(Object.values(f)),h="NEXT_HTTP_ERROR_FALLBACK";function i(a){if("object"!=typeof a||null===a||!("digest"in a)||"string"!=typeof a.digest)return!1;let[b,c]=a.digest.split(";");return b===h&&g.has(Number(c))}function j(a){return Number(a.digest.split(";")[1])}function k(a){switch(a){case 401:return"unauthorized";case 403:return"forbidden";case 404:return"not-found";default:return}}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},28102,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"notFound",{enumerable:!0,get:function(){return f}});let d=a.r(8535),e=`${d.HTTP_ERROR_FALLBACK_ERROR_CODE};404`;function f(){let a=Object.defineProperty(Error(e),"__NEXT_ERROR_CODE",{value:"E394",enumerable:!1,configurable:!0});throw a.digest=e,a}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},64177,(a,b,c)=>{"use strict";function d(){throw Object.defineProperty(Error("`forbidden()` is experimental and only allowed to be enabled when `experimental.authInterrupts` is enabled."),"__NEXT_ERROR_CODE",{value:"E488",enumerable:!1,configurable:!0})}Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"forbidden",{enumerable:!0,get:function(){return d}}),a.r(8535).HTTP_ERROR_FALLBACK_ERROR_CODE,("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},88213,(a,b,c)=>{"use strict";function d(){throw Object.defineProperty(Error("`unauthorized()` is experimental and only allowed to be used when `experimental.authInterrupts` is enabled."),"__NEXT_ERROR_CODE",{value:"E411",enumerable:!1,configurable:!0})}Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"unauthorized",{enumerable:!0,get:function(){return d}}),a.r(8535).HTTP_ERROR_FALLBACK_ERROR_CODE,("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},35710,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0});var d={isHangingPromiseRejectionError:function(){return f},makeDevtoolsIOAwarePromise:function(){return l},makeHangingPromise:function(){return j}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});function f(a){return"object"==typeof a&&null!==a&&"digest"in a&&a.digest===g}let g="HANGING_PROMISE_REJECTION";class h extends Error{constructor(a,b){super(`During prerendering, ${b} rejects when the prerender is complete. Typically these errors are handled by React but if you move ${b} to a different context by using \`setTimeout\`, \`after\`, or similar functions you may observe this error and you should handle it in that context. This occurred at route "${a}".`),this.route=a,this.expression=b,this.digest=g}}let i=new WeakMap;function j(a,b,c){if(a.aborted)return Promise.reject(new h(b,c));{let d=new Promise((d,e)=>{let f=e.bind(null,new h(b,c)),g=i.get(a);if(g)g.push(f);else{let b=[f];i.set(a,b),a.addEventListener("abort",()=>{for(let a=0;a<b.length;a++)b[a]()},{once:!0})}});return d.catch(k),d}}function k(){}function l(a,b,c){return b.stagedRendering?b.stagedRendering.delayUntilStage(c,void 0,a):new Promise(b=>{setTimeout(()=>{b(a)},0)})}},31101,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"isPostpone",{enumerable:!0,get:function(){return e}});let d=Symbol.for("react.postpone");function e(a){return"object"==typeof a&&null!==a&&a.$$typeof===d}},77747,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"isNextRouterError",{enumerable:!0,get:function(){return f}});let d=a.r(8535),e=a.r(11026);function f(a){return(0,e.isRedirectError)(a)||(0,d.isHTTPAccessFallbackError)(a)}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},3326,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0});var d={DynamicServerError:function(){return g},isDynamicServerError:function(){return h}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f="DYNAMIC_SERVER_USAGE";class g extends Error{constructor(a){super(`Dynamic server usage: ${a}`),this.description=a,this.digest=f}}function h(a){return"object"==typeof a&&null!==a&&"digest"in a&&"string"==typeof a.digest&&a.digest===f}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},99392,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0});var d={StaticGenBailoutError:function(){return g},isStaticGenBailoutError:function(){return h}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f="NEXT_STATIC_GEN_BAILOUT";class g extends Error{constructor(...a){super(...a),this.code=f}}function h(a){return"object"==typeof a&&null!==a&&"code"in a&&a.code===f}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},83590,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0});var d={METADATA_BOUNDARY_NAME:function(){return f},OUTLET_BOUNDARY_NAME:function(){return h},ROOT_LAYOUT_BOUNDARY_NAME:function(){return i},VIEWPORT_BOUNDARY_NAME:function(){return g}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f="__next_metadata_boundary__",g="__next_viewport_boundary__",h="__next_outlet_boundary__",i="__next_root_layout_boundary__"},76383,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0});var d={atLeastOneTask:function(){return h},scheduleImmediate:function(){return g},scheduleOnNextTick:function(){return f},waitAtLeastOneReactRenderTask:function(){return i}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a=>{Promise.resolve().then(()=>{process.nextTick(a)})},g=a=>{setImmediate(a)};function h(){return new Promise(a=>g(a))}function i(){return new Promise(a=>setImmediate(a))}},88644,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"InvariantError",{enumerable:!0,get:function(){return d}});class d extends Error{constructor(a,b){super(`Invariant: ${a.endsWith(".")?a:a+"."} This is a bug in Next.js.`,b),this.name="InvariantError"}}},54110,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0});var d,e,f={Postpone:function(){return B},PreludeState:function(){return $},abortAndThrowOnSynchronousRequestDataAccess:function(){return A},abortOnSynchronousPlatformIOAccess:function(){return z},accessedDynamicData:function(){return J},annotateDynamicAccess:function(){return O},consumeDynamicAccess:function(){return K},createDynamicTrackingState:function(){return s},createDynamicValidationState:function(){return t},createHangingInputAbortSignal:function(){return N},createRenderInBrowserAbortSignal:function(){return M},delayUntilRuntimeStage:function(){return ac},formatDynamicAPIAccesses:function(){return L},getFirstDynamicReason:function(){return u},getStaticShellDisallowedDynamicReasons:function(){return ab},isDynamicPostpone:function(){return E},isPrerenderInterruptedError:function(){return I},logDisallowedDynamicError:function(){return _},markCurrentScopeAsDynamic:function(){return v},postponeWithTracking:function(){return C},throwIfDisallowedDynamic:function(){return aa},throwToInterruptStaticGeneration:function(){return w},trackAllowedDynamicAccess:function(){return W},trackDynamicDataInDynamicRender:function(){return x},trackDynamicHoleInRuntimeShell:function(){return X},trackDynamicHoleInStaticShell:function(){return Y},useDynamicRouteParams:function(){return P},useDynamicSearchParams:function(){return Q}};for(var g in f)Object.defineProperty(c,g,{enumerable:!0,get:f[g]});let h=(d=a.r(72131))&&d.__esModule?d:{default:d},i=a.r(3326),j=a.r(99392),k=a.r(32319),l=a.r(56704),m=a.r(35710),n=a.r(83590),o=a.r(76383),p=a.r(41997),q=a.r(88644),r="function"==typeof h.default.unstable_postpone;function s(a){return{isDebugDynamicAccesses:a,dynamicAccesses:[],syncDynamicErrorWithStack:null}}function t(){return{hasSuspenseAboveBody:!1,hasDynamicMetadata:!1,dynamicMetadata:null,hasDynamicViewport:!1,hasAllowedDynamic:!1,dynamicErrors:[]}}function u(a){var b;return null==(b=a.dynamicAccesses[0])?void 0:b.expression}function v(a,b,c){if(b)switch(b.type){case"cache":case"unstable-cache":case"private-cache":return}if(!a.forceDynamic&&!a.forceStatic){if(a.dynamicShouldError)throw Object.defineProperty(new j.StaticGenBailoutError(`Route ${a.route} with \`dynamic = "error"\` couldn't be rendered statically because it used \`${c}\`. See more info here: https://nextjs.org/docs/app/building-your-application/rendering/static-and-dynamic#dynamic-rendering`),"__NEXT_ERROR_CODE",{value:"E553",enumerable:!1,configurable:!0});if(b)switch(b.type){case"prerender-ppr":return C(a.route,c,b.dynamicTracking);case"prerender-legacy":b.revalidate=0;let d=Object.defineProperty(new i.DynamicServerError(`Route ${a.route} couldn't be rendered statically because it used ${c}. See more info here: https://nextjs.org/docs/messages/dynamic-server-error`),"__NEXT_ERROR_CODE",{value:"E550",enumerable:!1,configurable:!0});throw a.dynamicUsageDescription=c,a.dynamicUsageStack=d.stack,d}}}function w(a,b,c){let d=Object.defineProperty(new i.DynamicServerError(`Route ${b.route} couldn't be rendered statically because it used \`${a}\`. See more info here: https://nextjs.org/docs/messages/dynamic-server-error`),"__NEXT_ERROR_CODE",{value:"E558",enumerable:!1,configurable:!0});throw c.revalidate=0,b.dynamicUsageDescription=a,b.dynamicUsageStack=d.stack,d}function x(a){switch(a.type){case"cache":case"unstable-cache":case"private-cache":return}}function y(a,b,c){let d=H(`Route ${a} needs to bail out of prerendering at this point because it used ${b}.`);c.controller.abort(d);let e=c.dynamicTracking;e&&e.dynamicAccesses.push({stack:e.isDebugDynamicAccesses?Error().stack:void 0,expression:b})}function z(a,b,c,d){let e=d.dynamicTracking;y(a,b,d),e&&null===e.syncDynamicErrorWithStack&&(e.syncDynamicErrorWithStack=c)}function A(a,b,c,d){if(!1===d.controller.signal.aborted){y(a,b,d);let e=d.dynamicTracking;e&&null===e.syncDynamicErrorWithStack&&(e.syncDynamicErrorWithStack=c)}throw H(`Route ${a} needs to bail out of prerendering at this point because it used ${b}.`)}function B({reason:a,route:b}){let c=k.workUnitAsyncStorage.getStore();C(b,a,c&&"prerender-ppr"===c.type?c.dynamicTracking:null)}function C(a,b,c){(function(){if(!r)throw Object.defineProperty(Error("Invariant: React.unstable_postpone is not defined. This suggests the wrong version of React was loaded. This is a bug in Next.js"),"__NEXT_ERROR_CODE",{value:"E224",enumerable:!1,configurable:!0})})(),c&&c.dynamicAccesses.push({stack:c.isDebugDynamicAccesses?Error().stack:void 0,expression:b}),h.default.unstable_postpone(D(a,b))}function D(a,b){return`Route ${a} needs to bail out of prerendering at this point because it used ${b}. React throws this special object to indicate where. It should not be caught by your own try/catch. Learn more: https://nextjs.org/docs/messages/ppr-caught-error`}function E(a){return"object"==typeof a&&null!==a&&"string"==typeof a.message&&F(a.message)}function F(a){return a.includes("needs to bail out of prerendering at this point because it used")&&a.includes("Learn more: https://nextjs.org/docs/messages/ppr-caught-error")}if(!1===F(D("%%%","^^^")))throw Object.defineProperty(Error("Invariant: isDynamicPostpone misidentified a postpone reason. This is a bug in Next.js"),"__NEXT_ERROR_CODE",{value:"E296",enumerable:!1,configurable:!0});let G="NEXT_PRERENDER_INTERRUPTED";function H(a){let b=Object.defineProperty(Error(a),"__NEXT_ERROR_CODE",{value:"E394",enumerable:!1,configurable:!0});return b.digest=G,b}function I(a){return"object"==typeof a&&null!==a&&a.digest===G&&"name"in a&&"message"in a&&a instanceof Error}function J(a){return a.length>0}function K(a,b){return a.dynamicAccesses.push(...b.dynamicAccesses),a.dynamicAccesses}function L(a){return a.filter(a=>"string"==typeof a.stack&&a.stack.length>0).map(({expression:a,stack:b})=>(b=b.split("\n").slice(4).filter(a=>!(a.includes("node_modules/next/")||a.includes(" (<anonymous>)")||a.includes(" (node:"))).join("\n"),`Dynamic API Usage Debug - ${a}:
${b}`))}function M(){let a=new AbortController;return a.abort(Object.defineProperty(new p.BailoutToCSRError("Render in Browser"),"__NEXT_ERROR_CODE",{value:"E721",enumerable:!1,configurable:!0})),a.signal}function N(a){switch(a.type){case"prerender":case"prerender-runtime":let b=new AbortController;if(a.cacheSignal)a.cacheSignal.inputReady().then(()=>{b.abort()});else{let c=(0,k.getRuntimeStagePromise)(a);c?c.then(()=>(0,o.scheduleOnNextTick)(()=>b.abort())):(0,o.scheduleOnNextTick)(()=>b.abort())}return b.signal;case"prerender-client":case"prerender-ppr":case"prerender-legacy":case"request":case"cache":case"private-cache":case"unstable-cache":return}}function O(a,b){let c=b.dynamicTracking;c&&c.dynamicAccesses.push({stack:c.isDebugDynamicAccesses?Error().stack:void 0,expression:a})}function P(a){let b=l.workAsyncStorage.getStore(),c=k.workUnitAsyncStorage.getStore();if(b&&c)switch(c.type){case"prerender-client":case"prerender":{let d=c.fallbackRouteParams;d&&d.size>0&&h.default.use((0,m.makeHangingPromise)(c.renderSignal,b.route,a));break}case"prerender-ppr":{let d=c.fallbackRouteParams;if(d&&d.size>0)return C(b.route,a,c.dynamicTracking);break}case"prerender-runtime":throw Object.defineProperty(new q.InvariantError(`\`${a}\` was called during a runtime prerender. Next.js should be preventing ${a} from being included in server components statically, but did not in this case.`),"__NEXT_ERROR_CODE",{value:"E771",enumerable:!1,configurable:!0});case"cache":case"private-cache":throw Object.defineProperty(new q.InvariantError(`\`${a}\` was called inside a cache scope. Next.js should be preventing ${a} from being included in server components statically, but did not in this case.`),"__NEXT_ERROR_CODE",{value:"E745",enumerable:!1,configurable:!0})}}function Q(a){let b=l.workAsyncStorage.getStore(),c=k.workUnitAsyncStorage.getStore();if(b)switch(!c&&(0,k.throwForMissingRequestStore)(a),c.type){case"prerender-client":h.default.use((0,m.makeHangingPromise)(c.renderSignal,b.route,a));break;case"prerender-legacy":case"prerender-ppr":if(b.forceStatic)return;throw Object.defineProperty(new p.BailoutToCSRError(a),"__NEXT_ERROR_CODE",{value:"E394",enumerable:!1,configurable:!0});case"prerender":case"prerender-runtime":throw Object.defineProperty(new q.InvariantError(`\`${a}\` was called from a Server Component. Next.js should be preventing ${a} from being included in server components statically, but did not in this case.`),"__NEXT_ERROR_CODE",{value:"E795",enumerable:!1,configurable:!0});case"cache":case"unstable-cache":case"private-cache":throw Object.defineProperty(new q.InvariantError(`\`${a}\` was called inside a cache scope. Next.js should be preventing ${a} from being included in server components statically, but did not in this case.`),"__NEXT_ERROR_CODE",{value:"E745",enumerable:!1,configurable:!0});case"request":return}}let R=/\n\s+at Suspense \(<anonymous>\)/,S=RegExp(`\\n\\s+at Suspense \\(<anonymous>\\)(?:(?!\\n\\s+at (?:body|div|main|section|article|aside|header|footer|nav|form|p|span|h1|h2|h3|h4|h5|h6) \\(<anonymous>\\))[\\s\\S])*?\\n\\s+at ${n.ROOT_LAYOUT_BOUNDARY_NAME} \\([^\\n]*\\)`),T=RegExp(`\\n\\s+at ${n.METADATA_BOUNDARY_NAME}[\\n\\s]`),U=RegExp(`\\n\\s+at ${n.VIEWPORT_BOUNDARY_NAME}[\\n\\s]`),V=RegExp(`\\n\\s+at ${n.OUTLET_BOUNDARY_NAME}[\\n\\s]`);function W(a,b,c,d){if(!V.test(b)){if(T.test(b)){c.hasDynamicMetadata=!0;return}if(U.test(b)){c.hasDynamicViewport=!0;return}if(S.test(b)){c.hasAllowedDynamic=!0,c.hasSuspenseAboveBody=!0;return}else if(R.test(b)){c.hasAllowedDynamic=!0;return}else{if(d.syncDynamicErrorWithStack)return void c.dynamicErrors.push(d.syncDynamicErrorWithStack);let e=Z(`Route "${a.route}": Uncached data was accessed outside of <Suspense>. This delays the entire page from rendering, resulting in a slow user experience. Learn more: https://nextjs.org/docs/messages/blocking-route`,b);return void c.dynamicErrors.push(e)}}}function X(a,b,c,d){if(!V.test(b)){if(T.test(b)){c.dynamicMetadata=Z(`Route "${a.route}": Uncached data or \`connection()\` was accessed inside \`generateMetadata\`. Except for this instance, the page would have been entirely prerenderable which may have been the intended behavior. See more info here: https://nextjs.org/docs/messages/next-prerender-dynamic-metadata`,b);return}if(U.test(b)){let d=Z(`Route "${a.route}": Uncached data or \`connection()\` was accessed inside \`generateViewport\`. This delays the entire page from rendering, resulting in a slow user experience. Learn more: https://nextjs.org/docs/messages/next-prerender-dynamic-viewport`,b);c.dynamicErrors.push(d);return}if(S.test(b)){c.hasAllowedDynamic=!0,c.hasSuspenseAboveBody=!0;return}else if(R.test(b)){c.hasAllowedDynamic=!0;return}else{if(d.syncDynamicErrorWithStack)return void c.dynamicErrors.push(d.syncDynamicErrorWithStack);let e=Z(`Route "${a.route}": Uncached data or \`connection()\` was accessed outside of \`<Suspense>\`. This delays the entire page from rendering, resulting in a slow user experience. Learn more: https://nextjs.org/docs/messages/blocking-route`,b);return void c.dynamicErrors.push(e)}}}function Y(a,b,c,d){if(!V.test(b)){if(T.test(b)){c.dynamicMetadata=Z(`Route "${a.route}": Runtime data such as \`cookies()\`, \`headers()\`, \`params\`, or \`searchParams\` was accessed inside \`generateMetadata\` or you have file-based metadata such as icons that depend on dynamic params segments. Except for this instance, the page would have been entirely prerenderable which may have been the intended behavior. See more info here: https://nextjs.org/docs/messages/next-prerender-dynamic-metadata`,b);return}if(U.test(b)){let d=Z(`Route "${a.route}": Runtime data such as \`cookies()\`, \`headers()\`, \`params\`, or \`searchParams\` was accessed inside \`generateViewport\`. This delays the entire page from rendering, resulting in a slow user experience. Learn more: https://nextjs.org/docs/messages/next-prerender-dynamic-viewport`,b);c.dynamicErrors.push(d);return}if(S.test(b)){c.hasAllowedDynamic=!0,c.hasSuspenseAboveBody=!0;return}else if(R.test(b)){c.hasAllowedDynamic=!0;return}else{if(d.syncDynamicErrorWithStack)return void c.dynamicErrors.push(d.syncDynamicErrorWithStack);let e=Z(`Route "${a.route}": Runtime data such as \`cookies()\`, \`headers()\`, \`params\`, or \`searchParams\` was accessed outside of \`<Suspense>\`. This delays the entire page from rendering, resulting in a slow user experience. Learn more: https://nextjs.org/docs/messages/blocking-route`,b);return void c.dynamicErrors.push(e)}}}function Z(a,b){let c=Object.defineProperty(Error(a),"__NEXT_ERROR_CODE",{value:"E394",enumerable:!1,configurable:!0});return c.stack=c.name+": "+a+b,c}var $=((e={})[e.Full=0]="Full",e[e.Empty=1]="Empty",e[e.Errored=2]="Errored",e);function _(a,b){console.error(b),a.dev||(a.hasReadableErrorStacks?console.error(`To get a more detailed stack trace and pinpoint the issue, start the app in development mode by running \`next dev\`, then open "${a.route}" in your browser to investigate the error.`):console.error(`To get a more detailed stack trace and pinpoint the issue, try one of the following:
  - Start the app in development mode by running \`next dev\`, then open "${a.route}" in your browser to investigate the error.
  - Rerun the production build with \`next build --debug-prerender\` to generate better stack traces.`))}function aa(a,b,c,d){if(d.syncDynamicErrorWithStack)throw _(a,d.syncDynamicErrorWithStack),new j.StaticGenBailoutError;if(0!==b){if(c.hasSuspenseAboveBody)return;let d=c.dynamicErrors;if(d.length>0){for(let b=0;b<d.length;b++)_(a,d[b]);throw new j.StaticGenBailoutError}if(c.hasDynamicViewport)throw console.error(`Route "${a.route}" has a \`generateViewport\` that depends on Request data (\`cookies()\`, etc...) or uncached external data (\`fetch(...)\`, etc...) without explicitly allowing fully dynamic rendering. See more info here: https://nextjs.org/docs/messages/next-prerender-dynamic-viewport`),new j.StaticGenBailoutError;if(1===b)throw console.error(`Route "${a.route}" did not produce a static shell and Next.js was unable to determine a reason. This is a bug in Next.js.`),new j.StaticGenBailoutError}else if(!1===c.hasAllowedDynamic&&c.hasDynamicMetadata)throw console.error(`Route "${a.route}" has a \`generateMetadata\` that depends on Request data (\`cookies()\`, etc...) or uncached external data (\`fetch(...)\`, etc...) when the rest of the route does not. See more info here: https://nextjs.org/docs/messages/next-prerender-dynamic-metadata`),new j.StaticGenBailoutError}function ab(a,b,c){if(c.hasSuspenseAboveBody)return[];if(0!==b){let d=c.dynamicErrors;if(d.length>0)return d;if(1===b)return[Object.defineProperty(new q.InvariantError(`Route "${a.route}" did not produce a static shell and Next.js was unable to determine a reason.`),"__NEXT_ERROR_CODE",{value:"E936",enumerable:!1,configurable:!0})]}else if(!1===c.hasAllowedDynamic&&0===c.dynamicErrors.length&&c.dynamicMetadata)return[c.dynamicMetadata];return[]}function ac(a,b){return a.runtimeStagePromise?a.runtimeStagePromise.then(()=>b):b}},44753,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"unstable_rethrow",{enumerable:!0,get:function(){return function a(b){if((0,g.isNextRouterError)(b)||(0,f.isBailoutToCSRError)(b)||(0,i.isDynamicServerError)(b)||(0,h.isDynamicPostpone)(b)||(0,e.isPostpone)(b)||(0,d.isHangingPromiseRejectionError)(b)||(0,h.isPrerenderInterruptedError)(b))throw b;b instanceof Error&&"cause"in b&&a(b.cause)}}});let d=a.r(35710),e=a.r(31101),f=a.r(41997),g=a.r(77747),h=a.r(54110),i=a.r(3326);("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},47083,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"unstable_rethrow",{enumerable:!0,get:function(){return d}});let d=a.r(44753).unstable_rethrow;("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},21066,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0});var d={ReadonlyURLSearchParams:function(){return f.ReadonlyURLSearchParams},RedirectType:function(){return h.RedirectType},forbidden:function(){return j.forbidden},notFound:function(){return i.notFound},permanentRedirect:function(){return g.permanentRedirect},redirect:function(){return g.redirect},unauthorized:function(){return k.unauthorized},unstable_isUnrecognizedActionError:function(){return m},unstable_rethrow:function(){return l.unstable_rethrow}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(75718),g=a.r(22099),h=a.r(11026),i=a.r(28102),j=a.r(64177),k=a.r(88213),l=a.r(47083);function m(){throw Object.defineProperty(Error("`unstable_isUnrecognizedActionError` can only be used on the client."),"__NEXT_ERROR_CODE",{value:"E776",enumerable:!1,configurable:!0})}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},74137,(a,b,c)=>{"use strict";Object.defineProperty(c,"__esModule",{value:!0});var d={ReadonlyURLSearchParams:function(){return h.ReadonlyURLSearchParams},RedirectType:function(){return l.RedirectType},ServerInsertedHTMLContext:function(){return j.ServerInsertedHTMLContext},forbidden:function(){return l.forbidden},notFound:function(){return l.notFound},permanentRedirect:function(){return l.permanentRedirect},redirect:function(){return l.redirect},unauthorized:function(){return l.unauthorized},unstable_isUnrecognizedActionError:function(){return k.unstable_isUnrecognizedActionError},unstable_rethrow:function(){return l.unstable_rethrow},useParams:function(){return r},usePathname:function(){return p},useRouter:function(){return q},useSearchParams:function(){return o},useSelectedLayoutSegment:function(){return t},useSelectedLayoutSegments:function(){return s},useServerInsertedHTML:function(){return j.useServerInsertedHTML}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(46058)._(a.r(72131)),g=a.r(9270),h=a.r(36313),i=a.r(39118),j=a.r(18341),k=a.r(57997),l=a.r(21066),m=a.r(54110).useDynamicRouteParams,n=a.r(54110).useDynamicSearchParams;function o(){n?.("useSearchParams()");let a=(0,f.useContext)(h.SearchParamsContext);return(0,f.useMemo)(()=>a?new h.ReadonlyURLSearchParams(a):null,[a])}function p(){return m?.("usePathname()"),(0,f.useContext)(h.PathnameContext)}function q(){let a=(0,f.useContext)(g.AppRouterContext);if(null===a)throw Object.defineProperty(Error("invariant expected app router to be mounted"),"__NEXT_ERROR_CODE",{value:"E238",enumerable:!1,configurable:!0});return a}function r(){return m?.("useParams()"),(0,f.useContext)(h.PathParamsContext)}function s(a="children"){m?.("useSelectedLayoutSegments()");let b=(0,f.useContext)(g.LayoutRouterContext);return b?(0,i.getSelectedLayoutSegmentPath)(b.parentTree,a):null}function t(a="children"){m?.("useSelectedLayoutSegment()"),(0,f.useContext)(h.NavigationPromisesContext);let b=s(a);return(0,i.computeSelectedLayoutSegment)(b,a)}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},50944,(a,b,c)=>{b.exports=a.r(74137)},50308,a=>{"use strict";var b=a.i(87924),c=a.i(72131),d=a.i(50944),e=a.i(75716);function f({children:a}){let[f]=(0,c.useState)(()=>new e.ServerStyleSheet);return(0,d.useServerInsertedHTML)(()=>{let a=f.getStyleElement();return f.instance.clearTag(),(0,b.jsx)(b.Fragment,{children:a})}),(0,b.jsx)(e.StyleSheetManager,{sheet:f.instance,children:a})}a.s(["default",()=>f])}];

//# sourceMappingURL=_83f49c85._.js.map