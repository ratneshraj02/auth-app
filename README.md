# Auth App

A full-stack authentication starter built with **Next.js (App Router)**, **MongoDB/Mongoose**, and **JWT**. It includes a polished UI on top of the existing auth API routes for sign-up, email verification, login, password recovery, logout, and a protected profile page.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-149eca?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

## Features

- **Account creation** — Sign up with username, email, and password.
- **Email verification** — Sends a verification link after sign-up (`/verifyemail?token=...`).
- **Login / logout** — Authenticates users and stores a secure HTTP-only JWT cookie.
- **Forgot password** — Requests a password reset email.
- **Reset password** — Sets a new password using a time-limited token.
- **Protected profile** — Fetches the current user from `/api/users/me` and displays account details.
- **Route protection** — Middleware redirects unauthenticated users away from protected pages and keeps logged-in users out of auth pages.
- **Responsive UI** — Clean, warm visual design built with Tailwind CSS.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| UI | React 19, Tailwind CSS 4 |
| Database | MongoDB + Mongoose |
| Auth | JSON Web Tokens (`jsonwebtoken`), `bcryptjs` |
| Email | Nodemailer |
| HTTP client | Axios |
| Notifications | `react-hot-toast` |

## Project Structure

```text
src/
├── app/
│   ├── api/users/
│   │   ├── signup/route.ts          # Create account + send verification email
│   │   ├── login/route.ts           # Authenticate and set JWT cookie
│   │   ├── logout/route.ts          # Clear auth cookie
│   │   ├── me/route.ts              # Get current authenticated user
│   │   ├── verifyemail/route.ts     # Verify email with token
│   │   ├── forgotpassword/route.ts  # Send password reset email
│   │   └── resetpassword/route.ts   # Reset password with token
│   ├── db/db.ts                     # MongoDB connection
│   ├── login/page.tsx               # Sign-in UI
│   ├── signup/page.tsx              # Sign-up UI
│   ├── forgotpassword/page.tsx      # Forgot password UI
│   ├── resetpassword/page.tsx       # Reset password UI
│   ├── verifyemail/page.tsx         # Email verification UI
│   ├── profile/page.tsx             # Protected profile dashboard
│   ├── profile/[id]/page.tsx        # User profile route
│   ├── page.tsx                     # Landing page
│   ├── layout.tsx                   # Root layout + toaster
│   └── globals.css                  # Global styles/theme
├── components/
│   └── AuthShell.tsx                # Shared auth page layout
├── helpers/
│   ├── getDataFromToken.ts          # Read user id from JWT cookie
│   └── mailer.ts                    # Verification/reset email sender
├── models/
│   └── user.model.ts                # User schema
└── middleware.ts                    # Route protection
```

## API Endpoints

| Method | Endpoint | Description | Body |
|---|---|---|---|
| `POST` | `/api/users/signup` | Create a new user | `{ "username", "email", "password" }` |
| `POST` | `/api/users/login` | Log in and set auth cookie | `{ "email", "password" }` |
| `GET` | `/api/users/logout` | Log out and clear cookie | — |
| `GET` | `/api/users/me` | Get the current logged-in user | — |
| `POST` | `/api/users/verifyemail` | Verify an email address | `{ "token" }` |
| `POST` | `/api/users/forgotpassword` | Send a password reset link | `{ "email" }` |
| `POST` | `/api/users/resetpassword` | Reset password using token | `{ "token", "password" }` |

### Example Responses

**Sign up**
```json
{
  "message": "Account created successfully. Please verify your email.",
  "success": true
}
```

**Login**
```json
{
  "message": "Login successful",
  "success": true
}
```

**Current user**
```json
{
  "message": "User fetched",
  "success": true,
  "data": {
    "_id": "...",
    "username": "jane",
    "email": "jane@example.com",
    "isVerify": true
  }
}
```

## Getting Started

### Prerequisites

- Node.js 18+ (Node 20+ recommended)
- npm
- A MongoDB database (local or MongoDB Atlas)
- SMTP credentials for sending verification/reset emails

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
# MongoDB
MONGODB_URL=mongodb+srv://<username>:<password>@<cluster>/<database>

# Auth
TOKEN_SECRET=your-long-random-secret
DOMAIN=http://localhost:3000

# Mail (SMTP)
MAIL_HOST=smtp.example.com
MAIL_PORT=587
MAIL_AUTH_USER=your-smtp-username
MAIL_AUTH_PASS=your-smtp-password
USER_EMAIL=no-reply@example.com
```

> **Note:** `DOMAIN` is used to generate email verification and password reset links. Set it to your local or deployed app URL.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

```bash
npm run dev     # Start the development server
npm run build   # Create a production build
npm run start   # Start the production server
npm run lint    # Run ESLint
```

## App Pages

| Page | Route | Access |
|---|---|---|
| Home | `/` | Public |
| Sign up | `/signup` | Public (redirects to profile if logged in) |
| Login | `/login` | Public (redirects to profile if logged in) |
| Forgot password | `/forgotpassword` | Public |
| Reset password | `/resetpassword?token=...` | Public |
| Verify email | `/verifyemail?token=...` | Public |
| Profile | `/profile` | Protected |
| User profile | `/profile/[id]` | Protected |

## Manual Test Checklist

You can verify the full flow locally:

1. **Sign up** at `/signup` with a new username/email/password.
2. **Check email** for the verification link and open it (or copy the token to `/verifyemail?token=...`).
3. **Log in** at `/login`.
4. **Open profile** at `/profile` and confirm your details load.
5. **Log out** from the profile page.
6. **Forgot password**: submit your email at `/forgotpassword`.
7. **Reset password**: open the emailed link and set a new password.
8. **Log in again** with the new password.

### API smoke test (curl)

```bash
# Sign up
curl -X POST http://localhost:3000/api/users/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"jane","email":"jane@example.com","password":"Password123!"}'

# Log in (saves cookie)
curl -c cookies.txt -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"jane@example.com","password":"Password123!"}'

# Get current user
curl -b cookies.txt http://localhost:3000/api/users/me

# Log out
curl -b cookies.txt -c cookies.txt http://localhost:3000/api/users/logout
```

## Notes

- Passwords are hashed with `bcryptjs` before being stored.
- Auth tokens are JWTs stored in an HTTP-only cookie.
- Password reset and email verification tokens expire after 1 hour.
- The forgot-password endpoint returns a generic success response to avoid email enumeration.
- If your MongoDB collection has a stale unique index (for example an old `id_1` index from a previous schema), remove it to avoid duplicate-key errors on signup.

## License

This project is for learning and starter use.
