# Skillora – Learn Skills. Build Your Future.

A demo online-learning platform built with React, Vite, Tailwind CSS, Framer Motion and Lucide icons.

> **Demo only.** Login, signup, enrolment, pricing and the contact form are simulated in the browser. No real authentication, payments or emails are processed. Data is stored in `localStorage`.

## Features
Home, Explore Courses (search, category filter, sort), Course Details (curriculum, demo enrolment), Student Dashboard (localStorage progress), About, Contact (validated form), Login/Signup (demo), responsive navigation, loading/empty/error states.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
npm run preview
```

## Structure
```
src/
  components/   Navbar, Footer, CourseCard, Newsletter, Img, Heading
  pages/        Home, Courses, CourseDetails, Dashboard, About, Contact, Auth
  data.js       sample courses, instructors, testimonials, plans
  store.jsx     auth, enrolment and progress (localStorage)
```

## Deploy to Vercel
Import the GitHub repo in Vercel. Framework preset: Vite. Build command `npm run build`, output `dist`. `vercel.json` handles client-side routing.

Images are loaded from Unsplash URLs; swap them in `src/data.js` if needed.
