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

# OTP & Email Marketing Business Mail
SENDING_EMAIL=
SENDING_EMAIL_PASSWORD=

# Payment Received (Stripe)
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# Auth (Sign Up & Google OAuth)?optional
AUTH_URL=
AUTH_SECRET=
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
NEXT_PUBLIC_GOOGLE_CLIENT_ID=

# Storage & Profile Picture (Cloudinary)?optional
CLOUDINARY_API_SECRET=
NEXT_PUBLIC_CLOUDINARY_API_KEY=
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=

```


```bash
npm install
```

```bash
npm run dev
```