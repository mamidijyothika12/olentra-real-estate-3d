# Olentra – 3D Real Estate Website

A modern, interactive 3D real-estate website developed as part of the Olentra Technologies assignment.

## Live Demo
https://olentra-real-estate-3d-hazel.vercel.app/

## GitHub Repository
https://github.com/mamidijyothika12/olentra-real-estate-3d

## Features
- Modern and responsive real-estate website.
- Interactive 3D property experience.
- Virtual property viewing with panoramic scenes.
- Property information and presentation.
- Booking form for property enquiries.
- Email notifications using Resend.
- Frontend and backend deployment.

## Tech Stack

**Frontend**
- Next.js
- React
- TypeScript
- Three.js
- React Three Fiber
- React Three Drei

**Backend**
- Bun
- Elysia
- Resend Email API

**Deployment**
- Vercel – Frontend
- Render – Backend
- GitHub – Source Code

## Project Structure

```text
olentra-real-estate-3d/
├── app/
├── backend/
├── components/
├── public/
│   └── panorama/
├── .env.example
├── package.json
└── tsconfig.json
```

## Environment Variables

Frontend:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

Backend:

```env
PORT=3001
FRONTEND_URL=http://localhost:3000
RESEND_API_KEY=your_resend_api_key
FROM_EMAIL=your_verified_sender
TO_EMAIL=your_email
```

Keep API keys private. Do not commit `.env` files to GitHub.

## Run Locally

Install frontend dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Start the backend separately from the backend directory using Bun and its configured start command.

Open http://localhost:3000 in your browser.

## Deployment

- Frontend: Vercel
- Backend: Render

The booking form was tested successfully, and an email notification was received.

## Author

**Jyothika Mamidi**

