# Resume Analyser

AI-powered interview preparation and ATS resume builder. Upload your resume, paste a job description and get:

- A match score and a list of skill gaps
- Technical and behavioural questions with the intention behind each and how to answer
- A 7-day preparation plan
- A downloadable ATS-friendly resume tailored to the job
- A history of your earlier reports

## Tech stack

| Part | Tools |
| --- | --- |
| Frontend | React 19, React Router, Axios, Tailwind CSS 4, Vite |
| Backend | Node.js, Express 5, MongoDB (Mongoose), Multer, pdf-parse, PDFKit |
| Auth | JWT in an httpOnly cookie, bcrypt, token blacklist on logout |
| AI | Google Gemini (`@google/genai`), Zod |

## Requirements

- Node.js 22 or newer
- MongoDB (local or MongoDB Atlas)
- A Gemini API key from https://aistudio.google.com

## Setup

```bash
git clone https://github.com/Sahil-source-code/ResumeAnalyser.git
cd ResumeAnalyser
```

Backend:

```bash
cd backend
npm install
cp .env.example .env   # then fill in the values
npm run dev
```

Frontend (in a second terminal):

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

## Environment variables

`backend/.env`

| Name | Required | Description |
| --- | --- | --- |
| `MONGO_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Long random string used to sign tokens |
| `GOOGLE_GENAI_API_KEY` | Yes | Gemini API key |
| `GEMINI_MODEL` | No | Defaults to `gemini-3.5-flash-lite` |
| `PORT` | No | Defaults to `3000` |
| `CLIENT_URL` | No | Frontend origin for CORS, defaults to `http://localhost:5173` |

`frontend/.env` (optional)

| Name | Description |
| --- | --- |
| `VITE_API_URL` | Backend URL, defaults to `http://localhost:3000` |

## API

| Method | Route | Login needed | Description |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | No | Create an account |
| POST | `/api/auth/login` | No | Log in |
| GET | `/api/auth/logout` | No | Log out |
| GET | `/api/auth/get-me` | Yes | Current user |
| POST | `/api/interview/` | Yes | Create a report (multipart: `resume`, `selfDescription`, `jobDescription`) |
| GET | `/api/interview/` | Yes | List your reports |
| GET | `/api/interview/report/:interviewId` | Yes | One report |
| POST | `/api/interview/resume/pdf/:interviewId` | Yes | Download the tailored resume |

`jobDescription` is required, along with a PDF resume (max 4MB), a self description, or both.

## Project structure

```
backend/
  server.js
  src/
    config/  controllers/  middlewares/  models/  routes/  services/
frontend/
  src/
    features/
      auth/        login, register, protected routes
      interview/   home, report page
```

## Deployment note

The login cookie uses `sameSite: "lax"`, so host the frontend and backend on the same site (for example two subdomains of your own domain). Set `NODE_ENV=production` and serve both over HTTPS.

## Limitations

- AI output can be wrong. Read the generated resume before sending it to anyone.
- The PDF uses standard fonts, so only English and other Latin-script text displays correctly.
