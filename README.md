This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.



## Choice notifications (Vercel + Resend)

This project includes a Route Handler at `app/api/choice/route.ts`.
When someone clicks an option on the final slide, the website sends a POST request to `/api/choice`,
and the serverless function emails you the selected option.

### 1) Deploy to Vercel
- Push this repo to GitHub
- Import the repo in Vercel and deploy

### 2) Create a Resend account + API key
- Create an API key in Resend
- Verify a sender domain or sender email (required)

### 3) Set Vercel Environment Variables
In Vercel → Project → Settings → Environment Variables:

- `RESEND_API_KEY` = `re_...` (your Resend API key)
- `TO_EMAIL` = `placeholder@example.com` (replace with your email)
- `FROM_EMAIL` = `Your Name <onboarding@yourdomain.com>` (must be verified in Resend)

Then redeploy.

### 4) Update Instagram link
Edit `app/page.tsx` and replace:
- `https://www.instagram.com/YOUR_USERNAME` with your profile URL.
