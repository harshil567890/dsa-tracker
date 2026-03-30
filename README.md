# DSA Tracker

A modern, full-stack DSA progress tracker built with React + Vite + Tailwind CSS and powered by Supabase Auth, Database, and Storage.

Track solved problems, categorize by pattern and difficulty, attach solution code and screenshots, and visualize your growth over time.

## ✨ Features

- Email/password authentication (sign up, login, logout)
- Protected dashboard route for authenticated users
- Add DSA submissions with:
  - Question title
  - Problem URL
  - Pattern category
  - Difficulty (`Easy`, `Medium`, `Hard`)
  - Solution code snippet
  - Optional screenshot upload
- Real-time progress summary:
  - Total solved
  - Difficulty-wise counts
  - Pattern breakdown
- Powerful submissions table:
  - Search by title/pattern
  - Filter by difficulty and pattern
  - Sorting by date/title/pattern/difficulty
  - View details + delete submission
- Secure Row Level Security (RLS) for per-user data access

## 🧱 Tech Stack

- **Frontend:** React 19, Vite 5, Tailwind CSS 3
- **Routing:** React Router 7
- **Backend-as-a-Service:** Supabase
  - Auth (email/password)
  - Postgres table (`dsa_submissions`)
  - Storage bucket (`dsa_screenshots`)
- **UI/UX:** Lucide React icons, React Hot Toast notifications

## 📁 Project Structure

```text
.
├── public/
├── src/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   └── pages/
├── supabase/
│   └── migrations/
│       └── 001_create_submissions.sql
├── .env.example
├── package.json
└── README.md
```

## 🚀 Getting Started

### 1. Prerequisites

- Node.js 18+
- npm
- A Supabase project

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy `.env.example` to `.env` and fill in your Supabase values:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run Supabase SQL migration

Open your Supabase dashboard → SQL Editor, and run:

- `supabase/migrations/001_create_submissions.sql`

This sets up:

- `dsa_submissions` table
- RLS policies for select/insert/delete
- useful indexes
- `dsa_screenshots` storage bucket + policies

### 5. Start development server

```bash
npm run dev
```

App runs on Vite default port (usually `http://localhost:5173`).

## 🔐 Security Model

- Every submission is tied to authenticated `user_id`.
- RLS ensures users can only read/insert/delete their own rows.
- Screenshot uploads go to `dsa_screenshots` with authenticated upload policy.
- Screenshots are publicly readable by bucket policy (as configured in migration SQL).

## 📜 Available Scripts

- `npm run dev` → Start local dev server
- `npm run build` → Build for production
- `npm run preview` → Preview production build

## 🧠 Data Model

### Table: `public.dsa_submissions`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Primary key |
| `user_id` | UUID | References `auth.users(id)` |
| `title` | TEXT | Required |
| `problem_url` | TEXT | Optional |
| `pattern` | TEXT | Required |
| `difficulty` | TEXT | `Easy` / `Medium` / `Hard` |
| `code` | TEXT | Optional |
| `screenshot_url` | TEXT | Optional |
| `created_at` | TIMESTAMPTZ | Defaults to `now()` |

## 🛠 Troubleshooting

- **Blank app or auth not working:** verify `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are correct.
- **Cannot insert/read submissions:** confirm migration and RLS policies were created successfully.
- **Screenshot upload fails:** verify `dsa_screenshots` bucket exists and storage policies are applied.
- **Build issues:** run `npm install` again and retry `npm run build`.

## 🤝 Contributing

Contributions are welcome.

1. Fork the repo
2. Create a feature branch
3. Commit your changes
4. Open a pull request

## 📄 License

This project is licensed under the ISC License (see `package.json`).

---

If you find this useful, give the repository a ⭐ to support the project.
