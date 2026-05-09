# Resume Builder SaaS

Resume Builder SaaS monorepo based on the provided architecture document. It includes:

- `frontend`: Next.js App Router client for landing, auth, dashboard, templates, and resume builder
- `backend`: Express API with JWT auth, MongoDB models, template endpoints, resume CRUD, and PDF generation service
- `docs`: project notes and setup guidance

## Stack

- Frontend: Next.js, React
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Auth: JWT
- PDF: `html2canvas` + `jsPDF`

## Prerequisites

Before running the project, make sure these are installed and available:

- Node.js 18+ with npm
- MongoDB running locally or a MongoDB Atlas connection string

## First-Time Setup

1. Install dependencies from the project root:

```bash
npm install
```

2. Create environment files:

- Copy `backend/.env.example` to `backend/.env`
- Copy `frontend/.env.example` to `frontend/.env.local`

3. Fill the environment values.

Backend example:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/resume-builder-saas
JWT_SECRET=replace-with-a-long-random-secret
CLIENT_URL=http://localhost:3000
```

Frontend example:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

4. Make sure MongoDB is running before starting the backend.

## Run The Project

Open a terminal in the project root:

```bash
cd resume-builder-saas
```

Start frontend and backend together:

```bash
npm run dev
```

This starts:

- Frontend at `http://localhost:3000`
- Backend at `http://localhost:5000`

Expected development logs:

- Backend: `MongoDB connected`
- Backend: `Backend running on port 5000`
- Frontend: `Ready`

## Run Separately

If you want to run backend and frontend in separate terminals:

Backend:

```bash
npm run dev --workspace backend
```

Frontend:

```bash
npm run dev --workspace frontend
```

Use this when you want clearer logs or only need one app running.

## How To Stop

If you started the project with `npm run dev`, go to that terminal and press:

```bash
Ctrl + C
```

If PowerShell asks for confirmation, press `Y` and then Enter. This stops both frontend and backend.

If you started frontend and backend in separate terminals, stop each one separately with:

```bash
Ctrl + C
```

## Common Run Flow

Typical day-to-day workflow:

1. Start MongoDB.
2. Open terminal in the project root.
3. Run `npm run dev`.
4. Open `http://localhost:3000` in the browser.
5. When finished, return to the terminal and press `Ctrl + C`.

## Main Features

- JWT signup and login flow
- Dashboard with resume overview
- Template gallery with 20 catalog entries
- Resume builder with live preview
- Resume CRUD API
- In-browser PDF export using the rendered React resume preview

## Notes

- The frontend currently stores auth state in local storage for MVP simplicity.
- The backend is ready for MongoDB Atlas or local MongoDB.
- Template catalog is mirrored on frontend and backend; in production you would centralize this.
- If MongoDB is not running or `MONGODB_URI` is invalid, the backend will fail to start.
- PDF export runs in the browser from the live preview, so backend Chrome setup is not required.
