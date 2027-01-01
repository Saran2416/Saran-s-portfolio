# S.Saran - Full-Stack Developer Portfolio

A modern, high-performance personal portfolio website built with **Next.js 16**, **TypeScript**, **Styled Components**, and **Framer Motion**. The design is a warm charcoal-and-bone editorial look with a single oxide accent, a WebGL hero sculpture, and restrained motion throughout.

## ✨ Features
- **3D Hero Sculpture:** A react-three-fiber "contour-slice" object with pointer parallax, scroll response, and reduced-motion / off-screen frameloop gating.
- **Editorial Design System:** Shared design tokens (palette, type, spacing, motion) driving styled-components, with a custom two-part cursor and film-grain overlay.
- **Contact API:** Validated, rate-limited form submissions persisted to MongoDB, with optional email notifications and a bounded in-memory fallback when the database is unavailable. Message listing is admin-only (see below).
- **Responsive Layout:** Optimized for desktop, tablet, and mobile devices.
- **Next.js App Router:** Utilizing the latest React features for speed and SEO.
- **Tested:** Vitest suite covering the contact API, admin authentication, rate limiting, validation rules, and design tokens.

## 🛠️ Built With
- **Frontend:** [Next.js](https://nextjs.org/), [React](https://reactjs.org/)
- **Styling:** [Styled Components](https://styled-components.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **3D:** [Three.js](https://threejs.org/), [React Three Fiber](https://github.com/pmndrs/react-three-fiber)
- **Language:** [TypeScript](https://www.typescriptlang.org/)

## 📦 Getting Started

### Prerequisites
- Node.js 18.x or later
- npm

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/Saran2416/Saran-s-portfolio.git
   ```
2. Navigate to the project directory:
   ```bash
   cd Saran-s-portfolio
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Configure environment variables (optional — see below):
   ```bash
   cp .env.example .env.local
   ```
5. Run the development server:
   ```bash
   npm run dev
   ```
6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔧 Environment Variables

Copy `.env.example` to `.env.local`. All variables are optional; the site runs without them, with reduced functionality:

| Variable | Purpose when unset |
| --- | --- |
| `MONGODB_URI` | Contact submissions are kept in a bounded in-memory buffer for the process lifetime instead of being persisted. |
| `ADMIN_PASSWORD` | The `/admin/messages` viewer and `GET /api/contact` are disabled (503); submissions stay private. |
| `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS`, `EMAIL_TO` | Notification emails for new contact submissions are skipped. |
| `EMAIL_FROM` | Falls back to `EMAIL_USER` as the sender. |

Never commit `.env.local` — it is git-ignored, and `.env.example` contains placeholders only.

## 📜 Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server (webpack). |
| `npm run build` | Production build. |
| `npm start` | Serve the production build. |
| `npm run lint` | ESLint (flat config, `eslint-config-next`). |
| `npm test` | Run the Vitest suite once. |
| `npm run test:watch` | Run the Vitest suite in watch mode. |

## 📁 Project Structure
- `/app`: Next.js App Router pages, layouts, design tokens.
- `/app/api/contact`: Contact form API (public POST to submit, admin-only GET to list).
- `/app/api/admin/login`: Admin session login (sets an httpOnly cookie).
- `/app/admin/messages`: Password-protected contact message viewer.
- `/components`: UI components (Hero, About, Work, Stack, Journey, Contact, etc.).
- `/components/three`: react-three-fiber hero scene.
- `/lib`: Shared server/data code (MongoDB connection, Mongoose models, admin auth, rate limiting, fallback store, site data, validation).
- `/public`: Static assets like profile images.
- `/types`: Local ambient declarations (nodemailer subset).

## 🔐 Admin Access

Contact submissions are private. `GET /api/contact` and the `/admin/messages` viewer require an admin session:

1. Set `ADMIN_PASSWORD` in `.env.local` (a long, unique password — it also signs session cookies; rotating it invalidates all sessions).
2. Open `/admin/messages` and sign in with that password.
3. The login (`POST /api/admin/login`) sets a 24-hour httpOnly, SameSite=Lax cookie (`Secure` in production). Sessions are stateless HMAC tokens — there is no session store, and logging out means clearing the cookie or letting it expire.

Both endpoints are rate-limited (contact: 5 submissions / 10 min / client; login: 10 attempts / 10 min / client). Limits are per server instance; for globally enforced limits, put a managed store or your platform firewall in front.

## 👤 Author
**S.Saran**
- [GitHub](https://github.com/Saran2416)

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.