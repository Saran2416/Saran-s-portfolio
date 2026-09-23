module.exports=[29906,a=>{"use strict";var b=a.i(87924),c=a.i(72131),d=a.i(75716),e=a.i(46271);a.i(10611);let f=d.default.div.withConfig({displayName:"page__AdminContainer",componentId:"sc-62306c57-0"})`
  min-height: 100vh;
  background: linear-gradient(135deg, #1a1a1a 0%, rgba(38, 26, 62, 0.5) 100%);
  padding: 2rem;
`,g=d.default.div.withConfig({displayName:"page__AdminHeader",componentId:"sc-62306c57-1"})`
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
`,h=d.default.h1.withConfig({displayName:"page__Title",componentId:"sc-62306c57-2"})`
  font-size: 2.5rem;
  color: #fff;
  margin: 0;
  background: linear-gradient(45deg, #38bdf8, #94a3b8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`,i=d.default.a.withConfig({displayName:"page__BackButton",componentId:"sc-62306c57-3"})`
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
`,j=(0,d.default)(e.motion.div).withConfig({displayName:"page__MessagesContainer",componentId:"sc-62306c57-4"})`
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  gap: 1.5rem;
`,k=(0,d.default)(e.motion.div).withConfig({displayName:"page__MessageCard",componentId:"sc-62306c57-5"})`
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
`,l=d.default.div.withConfig({displayName:"page__MessageHeader",componentId:"sc-62306c57-6"})`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 1rem;
  margin-bottom: 1rem;
  align-items: start;
`,m=d.default.div.withConfig({displayName:"page__MessageMeta",componentId:"sc-62306c57-7"})`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
`,n=d.default.div.withConfig({displayName:"page__MetaItem",componentId:"sc-62306c57-8"})`
  display: flex;
  flex-direction: column;
`,o=d.default.span.withConfig({displayName:"page__MetaLabel",componentId:"sc-62306c57-9"})`
  font-size: 0.8rem;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 1px;
`,p=d.default.span.withConfig({displayName:"page__MetaValue",componentId:"sc-62306c57-10"})`
  font-size: 1rem;
  color: #fff;
  font-weight: 500;
`,q=d.default.span.withConfig({displayName:"page__Timestamp",componentId:"sc-62306c57-11"})`
  font-size: 0.85rem;
  color: #888;
  text-align: right;
`,r=d.default.hr.withConfig({displayName:"page__MessageDivider",componentId:"sc-62306c57-12"})`
  border: none;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  margin: 1rem 0;
`,s=d.default.p.withConfig({displayName:"page__MessageText",componentId:"sc-62306c57-13"})`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1rem;
  line-height: 1.6;
  margin: 1rem 0 0 0;
  white-space: pre-wrap;
  word-break: break-word;
`,t=(0,d.default)(e.motion.div).withConfig({displayName:"page__LoadingContainer",componentId:"sc-62306c57-14"})`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
  color: #00d4ff;
  font-size: 1.2rem;
`,u=(0,d.default)(e.motion.div).withConfig({displayName:"page__EmptyContainer",componentId:"sc-62306c57-15"})`
  text-align: center;
  min-height: 400px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: rgba(255, 255, 255, 0.6);
`,v=d.default.div.withConfig({displayName:"page__Stats",componentId:"sc-62306c57-16"})`
  background: rgba(0, 212, 255, 0.05);
  border: 1px solid rgba(0, 212, 255, 0.2);
  border-radius: 10px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
`,w=d.default.div.withConfig({displayName:"page__StatItem",componentId:"sc-62306c57-17"})`
  text-align: center;
`,x=d.default.div.withConfig({displayName:"page__StatValue",componentId:"sc-62306c57-18"})`
  font-size: 2rem;
  font-weight: bold;
  color: #00d4ff;
  margin-bottom: 0.5rem;
`,y=d.default.div.withConfig({displayName:"page__StatLabel",componentId:"sc-62306c57-19"})`
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.9rem;
`;function z(){let[a,d]=(0,c.useState)([]),[e,z]=(0,c.useState)(!0),[A,B]=(0,c.useState)(""),[C,D]=(0,c.useState)("");(0,c.useEffect)(()=>{E()},[]);let E=async()=>{try{let a=await fetch("/api/contact"),b=await a.json();if(!a.ok)throw Error(b.error||"Failed to fetch messages");d(Array.isArray(b.data)?b.data:[]),b.warning&&D(b.warning)}catch(a){B(a instanceof Error?a.message:"An error occurred"),console.error("Error fetching messages:",a)}finally{z(!1)}};return(0,b.jsxs)(f,{children:[(0,b.jsxs)(g,{children:[(0,b.jsx)(h,{children:"📧 Contact Messages"}),(0,b.jsx)(i,{href:"/",children:"← Back to Portfolio"})]}),(0,b.jsxs)(v,{style:{maxWidth:"1400px",margin:"0 auto 2rem auto"},children:[(0,b.jsxs)(w,{children:[(0,b.jsx)(x,{children:a.length}),(0,b.jsx)(y,{children:"Total Messages"})]}),(0,b.jsxs)(w,{children:[(0,b.jsx)(x,{children:new Set(a.map(a=>a.email)).size}),(0,b.jsx)(y,{children:"Unique Contacts"})]})]}),e&&(0,b.jsx)(t,{initial:{opacity:0},animate:{opacity:1},transition:{duration:.5},children:"⏳ Loading messages..."}),C&&(0,b.jsxs)(t,{initial:{opacity:0},animate:{opacity:1},transition:{duration:.5},style:{color:"#fbbf24"},children:["⚠️ ",C]}),A&&(0,b.jsxs)(t,{initial:{opacity:0},animate:{opacity:1},transition:{duration:.5},style:{color:"#ef4444"},children:["❌ ",A]}),!e&&!A&&0===a.length&&(0,b.jsxs)(u,{initial:{opacity:0},animate:{opacity:1},transition:{duration:.5},children:[(0,b.jsx)("div",{style:{fontSize:"3rem",marginBottom:"1rem"},children:"📭"}),(0,b.jsx)("div",{children:"No messages yet. Your contact form submissions will appear here."})]}),(0,b.jsx)(j,{initial:{opacity:0},animate:{opacity:1},transition:{duration:.5},children:a.map((a,c)=>(0,b.jsxs)(k,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.3,delay:.1*c},whileHover:{y:-5},children:[(0,b.jsxs)(l,{children:[(0,b.jsxs)(m,{children:[(0,b.jsxs)(n,{children:[(0,b.jsx)(o,{children:"From"}),(0,b.jsx)(p,{children:a.name})]}),(0,b.jsxs)(n,{children:[(0,b.jsx)(o,{children:"Email"}),(0,b.jsx)(p,{children:(0,b.jsx)("a",{href:`mailto:${a.email}`,style:{color:"#00d4ff",textDecoration:"none"},children:a.email})})]})]}),(0,b.jsx)(q,{children:new Date(a.createdAt).toLocaleString("en-US",{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})})]}),(0,b.jsx)(r,{}),(0,b.jsx)(s,{children:a.message})]},a._id))})]})}a.s(["default",()=>z])}];

//# sourceMappingURL=app_admin_messages_page_tsx_8d40f33b._.js.map