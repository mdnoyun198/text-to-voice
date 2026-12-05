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



# PromptToVoice

> **All Rights Reserved.** © 2026 PromptToVoice. All rights reserved. Unauthorized copying, modification, distribution, or public publishing of this project is strictly prohibited without prior written permission. Full licensing terms are available in the `LICENSE` file.

[![View License](https://img.shields.io/badge/License-All%20Rights%20Reserved-red?style=for-the-badge)](./LICENSE)

---

## About the Project

**PromptToVoice** is an AI-powered prompt-to-voice generation platform built with **Next.js**. Whether for business workflows—such as ads, product explainers, tutorials, and client voiceovers—or personal creative projects, users can write text prompts, customize tone, speed, and pitch, and generate natural-sounding studio-grade voice audio in seconds. It also supports wallet-based pay-per-voice deposits and audio export formats like MP3 and WAV.

---

## Tech Stack

<table width="100%">
  <tr>
    <td align="center" width="33.33%">
      <a href="https://nextjs.org" target="_blank">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" width="60px"/><br/>
        <b>Next.js</b>
      </a>
    </td>
    <td align="center" width="33.33%">
      <a href="https://tailwindcss.com" target="_blank">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" width="60px"/><br/>
        <b>Tailwind CSS</b>
      </a>
    </td>
    <td align="center" width="33.33%">
      <a href="https://www.mongodb.com" target="_blank">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" width="60px"/><br/>
        <b>MongoDB</b>
      </a>
    </td>
  </tr>
</table>

---

## Environment Variables (`.env`)

Create a `.env` (or `.env.local`) file in the root directory of the project and configure the following environment variables:

```

# Database
MONGO_DB_URL=

# Auth (Sign Up & Google OAuth)
AUTH_URL=
AUTH_SECRET=
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
NEXT_PUBLIC_GOOGLE_CLIENT_ID=

# OTP & Email Marketing Business Mail
SENDING_EMAIL=
SENDING_EMAIL_PASSWORD=

# Storage & Profile Picture (Cloudinary)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
NEXT_PUBLIC_CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Payment Received (Stripe)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

```