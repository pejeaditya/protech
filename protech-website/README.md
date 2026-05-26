# PRO-TECH SOLUTIONS Website

React + Vite + Tailwind CSS marketing site for PRO-TECH SOLUTIONS (precision mechanical design & manufacturing).

## Local development

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## EmailJS setup (same as Portfolio)

Uses the same EmailJS account as `Portfolio/portfolio-aditya` (`service_0q06xmr`, `template_of6jpq9`, public key in [`src/lib/emailjs.js`](src/lib/emailjs.js)).

**Change recipient for PRO-TECH only** (one step in [EmailJS dashboard](https://dashboard.emailjs.com)):

1. Open **Email Templates** → `template_of6jpq9`
2. Set **To Email** to: `{{to_email}}`  
   (the app sends `to_email: development@pro-techsolutions.co.in` on every submit)

   Or hardcode **To Email** to `development@pro-techsolutions.co.in` if you do not want to use `{{to_email}}`.

Template body variables (same as Portfolio): `{{from_first_name}}`, `{{from_last_name}}`, `{{from_email}}`, `{{phone_number}}`, `{{message}}`.

## Build for production

```bash
npm run build
npm run preview
```
