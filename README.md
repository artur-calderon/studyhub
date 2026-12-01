# Study Hub

## Description

Study Hub is a full-stack web application designed for students to securely create, organize, and manage their personal study notes. Users can register for an account, log in, and create private notes containing a **Note Number, Title, Content, and Category**. Each note can be edited or deleted at any time, and only the logged-in user can access their own notes. The application also includes a movie search feature using a Movies API, allowing users to search for movies and view detailed information from their dashboard.

## Problem and Solution

**Target audience:** high school and college students who take notes for several subjects at the same time.

**Problem:** students keep their study notes spread across notebooks, phone apps and loose files. Notes get lost, are hard to find before an exam, and are often not private.

**Solution:** Study Hub gives each student a private account where every note is numbered, titled and grouped by subject (category). Notes can be reached from any device, and a built-in movie search gives students a quick break without leaving the app.

## Group Members

| Name                    |
| ----------------------- |
| Artur Calderon          |
| Lily Nkeiruka Obicheozo |

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- PostgreSQL on [Neon](https://neon.com) (using the `pg` package)
- Auth.js (NextAuth v5) with email and password
- TMDB API for the movie search
- Vercel for hosting

## Getting Started

1. Install the dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env.local` and fill in the values:

- `DATABASE_URL`: Neon pooled connection string (the host has `-pooler`)
- `DATABASE_URL_UNPOOLED`: Neon direct connection string (used only by `npm run db:setup`)
- `AUTH_SECRET`: generate one with `npx auth secret`
- `TMDB_API_KEY`: create an account at https://www.themoviedb.org and get an API Read Access Token

3. Create the database tables:

```bash
npm run db:setup
```

4. Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Scripts

| Script             | What it does                       |
| ------------------ | ---------------------------------- |
| `npm run dev`      | Starts the development server      |
| `npm run build`    | Builds the app for production      |
| `npm run start`    | Runs the production build          |
| `npm run lint`     | Runs ESLint                        |
| `npm run format`   | Formats all files with Prettier    |
| `npm run db:setup` | Creates the tables in the database |

## Pages

| Page               | Description            | Rendering                                        |
| ------------------ | ---------------------- | ------------------------------------------------ |
| `/`                | Home                   | Server                                           |
| `/register`        | Create an account      | Client                                           |
| `/login`           | Login                  | Client                                           |
| `/dashboard`       | Notes and movie search | Server (notes loaded from the database) + Client |
| `/notes/new`       | Create a note          | Server page + Client form                        |
| `/notes/[id]/edit` | Edit a note            | Server page + Client form                        |
| `/categories`      | Manage categories      | Client                                           |

`/dashboard`, `/notes/*` and `/categories` are protected. Users who are not logged in are redirected to `/login` (see `proxy.ts`).

## Components

Reusable components in `components/`:

| Component                                                           | Used in                                                      |
| ------------------------------------------------------------------- | ------------------------------------------------------------ |
| `Navbar`                                                            | All pages (root layout)                                      |
| `Button`                                                            | Login, Register, Dashboard, Categories, Notes, Navbar        |
| `ButtonLink`                                                        | Home, Dashboard, Notes, Navbar                               |
| `Input`                                                             | Login, Register, Categories, Notes, Dashboard (movie search) |
| `Card`                                                              | Home, Login, Register, Dashboard, Categories, Notes          |
| `ErrorMessage`                                                      | Login, Register, Dashboard, Categories, Notes                |
| `PageHeader`                                                        | Login, Register, Dashboard, Categories, Notes                |
| `EmptyState`                                                        | Dashboard, Categories                                        |
| `NoteForm`                                                          | New note, Edit note                                          |
| `NotesList`, `NoteCard`, `CategoryCard`, `MovieSearch`, `MovieCard` | One page each (Dashboard or Categories)                      |

## Design System

Defined in `app/globals.css` as Tailwind theme tokens.

**Colors**

| Token        | Value     | Used for                                        |
| ------------ | --------- | ----------------------------------------------- |
| `background` | `#000000` | Page background                                 |
| `surface`    | `#0d0d0d` | Cards and inputs                                |
| `border`     | `#2a2a2a` | Borders and dividers                            |
| `foreground` | `#ffffff` | Main text and button labels                     |
| `muted`      | `#a3a3a3` | Secondary text                                  |
| `primary`    | `#2563eb` | Primary actions (Login, Add Note, Add Category) |
| `edit`       | `#facc15` | Edit actions (outlined button)                  |
| `danger`     | `#dc2626` | Destructive actions (Logout, Delete)            |

**Type scale**

| Token      | Size | Used for                |
| ---------- | ---- | ----------------------- |
| `display`  | 60px | Home headline (desktop) |
| `headline` | 36px | Home headline (mobile)  |
| `title`    | 24px | Page titles             |
| `heading`  | 18px | Section titles          |
| `body`     | 14px | Text, inputs, buttons   |
| `caption`  | 12px | Badges and small notes  |

**Buttons:** `primary` (blue), `outline`, `edit` (yellow outline) and `danger` (red), all with white labels.

## API Documentation

All routes return JSON. Errors always have the shape `{ "error": "message" }`.
Routes marked with 🔒 need a logged-in user and return `401 Unauthorized` otherwise. Users can only read and change their own notes and categories.

### Auth

| Method   | Route                     | Description                             |
| -------- | ------------------------- | --------------------------------------- |
| POST     | `/api/register`           | Creates a new user                      |
| GET/POST | `/api/auth/[...nextauth]` | Auth.js routes (login, logout, session) |

`POST /api/register`

```json
{ "name": "Ana", "email": "ana@email.com", "password": "secret123" }
```

- `201` `{ "message": "User created" }`
- `400` missing fields, invalid email, password shorter than 6 characters, or email already registered
- `500` database error

### Notes 🔒

| Method | Route             | Description            |
| ------ | ----------------- | ---------------------- |
| GET    | `/api/notes`      | Lists the user's notes |
| POST   | `/api/notes`      | Creates a note         |
| GET    | `/api/notes/[id]` | Gets one note          |
| PUT    | `/api/notes/[id]` | Updates a note         |
| DELETE | `/api/notes/[id]` | Deletes a note         |

Request body for POST and PUT:

```json
{ "noteNumber": 1, "title": "Derivatives", "content": "...", "categoryId": 2 }
```

Note response:

```json
{
    "id": 5,
    "noteNumber": 1,
    "title": "Derivatives",
    "content": "...",
    "categoryId": 2,
    "categoryName": "Math"
}
```

- `400` missing fields
- `404` note not found (or it belongs to another user)

### Categories 🔒

| Method | Route                  | Description                 |
| ------ | ---------------------- | --------------------------- |
| GET    | `/api/categories`      | Lists the user's categories |
| POST   | `/api/categories`      | Creates a category          |
| PUT    | `/api/categories/[id]` | Updates a category          |
| DELETE | `/api/categories/[id]` | Deletes a category          |

Request body for POST and PUT:

```json
{ "name": "Math", "description": "Calculus and algebra" }
```

- `400` name is missing
- `404` category not found (or it belongs to another user)

Deleting a category keeps its notes. They show "No category" until a new one is chosen.

### Movies

| Method | Route                       | Description             |
| ------ | --------------------------- | ----------------------- |
| GET    | `/api/movies?search=matrix` | Searches movies on TMDB |

Response:

```json
[
    {
        "id": 603,
        "title": "The Matrix",
        "description": "...",
        "releaseDate": "1999-03-31",
        "rating": 8.2
    }
]
```

- `400` search term is missing
- `500` TMDB request failed

## Database

The tables are defined in `db/schema.sql`:

- `users` - name, email (unique), password (hashed with bcrypt)
- `categories` - name, description, linked to a user
- `notes` - note number, title, content, linked to a user and a category

Each user owns many notes and many categories. Each note belongs to one user and one category.

## Deployment

The app is deployed on Vercel with the database on Neon.

1. Push the code to GitHub.
2. On Vercel, click **Add New > Project** and import the repository.
3. In **Environment Variables**, add `DATABASE_URL`, `AUTH_SECRET` and `TMDB_API_KEY` with the same values from `.env.local`. `DATABASE_URL` must be the pooled connection string.
4. Click **Deploy**. After changing an environment variable, redeploy so the new value is used.

The tables only need to be created once with `npm run db:setup`. They are already created in the Neon project, so there is nothing to run on Vercel.

## Known Issues and Opportunities for Improvement

- **Note numbers can repeat.** Two notes of the same user can have the same number. A unique rule on `(user_id, note_number)` would prevent it.
- **Deleting a category leaves notes without a category.** A future version could ask the user to move the notes first.
- **No profile management.** Users cannot change their name, email or password yet.
- **No password reset** by email.
- **Movie details are limited** to title, description, release date and rating. A details page with poster and cast would be a good next step.
- **No search or filter for notes.** Filtering by category or searching by title would help with many notes.
- **No automated tests.**
