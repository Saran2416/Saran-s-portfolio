(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,91995,e=>{"use strict";var i=e.i(43476),a=e.i(71645),t=e.i(97053),n=e.i(46932);e.i(17089);let o=t.default.div.withConfig({displayName:"page__AdminContainer",componentId:"sc-62306c57-0"})`
  min-height: 100vh;
  background: linear-gradient(135deg, #1a1a1a 0%, rgba(38, 26, 62, 0.5) 100%);
  padding: 2rem;
`,r=t.default.div.withConfig({displayName:"page__AdminHeader",componentId:"sc-62306c57-1"})`
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
`,s=t.default.h1.withConfig({displayName:"page__Title",componentId:"sc-62306c57-2"})`
  font-size: 2.5rem;
  color: #fff;
  margin: 0;
  background: linear-gradient(45deg, #38bdf8, #94a3b8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`,d=t.default.a.withConfig({displayName:"page__BackButton",componentId:"sc-62306c57-3"})`
  padding: 0.75rem 1.5rem;
  background: rgba(0, 212, 255, 0.1);
  border: 1px solid rgba(0, 212, 255, 0.3);
  border-radius: 8px;
  color: #00d4ff;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(0, 212, 255, 0.2);
    border-color: #00d4ff;
  }
`,c=(0,t.default)(n.motion.div).withConfig({displayName:"page__MessagesContainer",componentId:"sc-62306c57-4"})`
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  gap: 1.5rem;
`,l=(0,t.default)(n.motion.div).withConfig({displayName:"page__MessageCard",componentId:"sc-62306c57-5"})`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  padding: 2rem;
  transition: all 0.3s ease;

  &:hover {
    border-color: rgba(0, 212, 255, 0.3);
    box-shadow: 0 0 30px rgba(0, 212, 255, 0.1);
  }
`,m=t.default.div.withConfig({displayName:"page__MessageHeader",componentId:"sc-62306c57-6"})`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 1rem;
  margin-bottom: 1rem;
  align-items: start;
`,p=t.default.div.withConfig({displayName:"page__MessageMeta",componentId:"sc-62306c57-7"})`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
`,g=t.default.div.withConfig({displayName:"page__MetaItem",componentId:"sc-62306c57-8"})`
  display: flex;
  flex-direction: column;
`,f=t.default.span.withConfig({displayName:"page__MetaLabel",componentId:"sc-62306c57-9"})`
  font-size: 0.8rem;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 1px;
`,h=t.default.span.withConfig({displayName:"page__MetaValue",componentId:"sc-62306c57-10"})`
  font-size: 1rem;
  color: #fff;
  font-weight: 500;
`,u=t.default.span.withConfig({displayName:"page__Timestamp",componentId:"sc-62306c57-11"})`
  font-size: 0.85rem;
  color: #888;
  text-align: right;
`,x=t.default.hr.withConfig({displayName:"page__MessageDivider",componentId:"sc-62306c57-12"})`
  border: none;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  margin: 1rem 0;
`,y=t.default.p.withConfig({displayName:"page__MessageText",componentId:"sc-62306c57-13"})`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1rem;
  line-height: 1.6;
  margin: 1rem 0 0 0;
  white-space: pre-wrap;
  word-break: break-word;
`,b=(0,t.default)(n.motion.div).withConfig({displayName:"page__LoadingContainer",componentId:"sc-62306c57-14"})`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
  color: #00d4ff;
  font-size: 1.2rem;
`,w=(0,t.default)(n.motion.div).withConfig({displayName:"page__EmptyContainer",componentId:"sc-62306c57-15"})`
  text-align: center;
  min-height: 400px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: rgba(255, 255, 255, 0.6);
`,_=t.default.div.withConfig({displayName:"page__Stats",componentId:"sc-62306c57-16"})`
  background: rgba(0, 212, 255, 0.05);
  border: 1px solid rgba(0, 212, 255, 0.2);
  border-radius: 10px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
`,j=t.default.div.withConfig({displayName:"page__StatItem",componentId:"sc-62306c57-17"})`
  text-align: center;
`,C=t.default.div.withConfig({displayName:"page__StatValue",componentId:"sc-62306c57-18"})`
  font-size: 2rem;
  font-weight: bold;
  color: #00d4ff;
  margin-bottom: 0.5rem;
`,v=t.default.div.withConfig({displayName:"page__StatLabel",componentId:"sc-62306c57-19"})`
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.9rem;
`;function I(){let[e,t]=(0,a.useState)([]),[n,I]=(0,a.useState)(!0),[N,k]=(0,a.useState)(""),[S,M]=(0,a.useState)("");(0,a.useEffect)(()=>{z()},[]);let z=async()=>{try{let e=await fetch("/api/contact"),i=await e.json();if(!e.ok)throw Error(i.error||"Failed to fetch messages");t(Array.isArray(i.data)?i.data:[]),i.warning&&M(i.warning)}catch(e){k(e instanceof Error?e.message:"An error occurred"),console.error("Error fetching messages:",e)}finally{I(!1)}};return(0,i.jsxs)(o,{children:[(0,i.jsxs)(r,{children:[(0,i.jsx)(s,{children:"📧 Contact Messages"}),(0,i.jsx)(d,{href:"/",children:"← Back to Portfolio"})]}),(0,i.jsxs)(_,{style:{maxWidth:"1400px",margin:"0 auto 2rem auto"},children:[(0,i.jsxs)(j,{children:[(0,i.jsx)(C,{children:e.length}),(0,i.jsx)(v,{children:"Total Messages"})]}),(0,i.jsxs)(j,{children:[(0,i.jsx)(C,{children:new Set(e.map(e=>e.email)).size}),(0,i.jsx)(v,{children:"Unique Contacts"})]})]}),n&&(0,i.jsx)(b,{initial:{opacity:0},animate:{opacity:1},transition:{duration:.5},children:"⏳ Loading messages..."}),S&&(0,i.jsxs)(b,{initial:{opacity:0},animate:{opacity:1},transition:{duration:.5},style:{color:"#fbbf24"},children:["⚠️ ",S]}),N&&(0,i.jsxs)(b,{initial:{opacity:0},animate:{opacity:1},transition:{duration:.5},style:{color:"#ef4444"},children:["❌ ",N]}),!n&&!N&&0===e.length&&(0,i.jsxs)(w,{initial:{opacity:0},animate:{opacity:1},transition:{duration:.5},children:[(0,i.jsx)("div",{style:{fontSize:"3rem",marginBottom:"1rem"},children:"📭"}),(0,i.jsx)("div",{children:"No messages yet. Your contact form submissions will appear here."})]}),(0,i.jsx)(c,{initial:{opacity:0},animate:{opacity:1},transition:{duration:.5},children:e.map((e,a)=>(0,i.jsxs)(l,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.3,delay:.1*a},whileHover:{y:-5},children:[(0,i.jsxs)(m,{children:[(0,i.jsxs)(p,{children:[(0,i.jsxs)(g,{children:[(0,i.jsx)(f,{children:"From"}),(0,i.jsx)(h,{children:e.name})]}),(0,i.jsxs)(g,{children:[(0,i.jsx)(f,{children:"Email"}),(0,i.jsx)(h,{children:(0,i.jsx)("a",{href:`mailto:${e.email}`,style:{color:"#00d4ff",textDecoration:"none"},children:e.email})})]})]}),(0,i.jsx)(u,{children:new Date(e.createdAt).toLocaleString("en-US",{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})})]}),(0,i.jsx)(x,{}),(0,i.jsx)(y,{children:e.message})]},e._id))})]})}e.s(["default",()=>I])}]);