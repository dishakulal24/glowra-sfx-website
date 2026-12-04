# Glowra SFX website (React + Vite + Tailwind + Framer Motion)

## Run locally
    npm install
    cp .env.example .env     # then edit the endpoint
    npm run dev              # http://localhost:5173

## Connect the enquiry form (Formspree)
1. Sign up at formspree.io with your business email, create a form, copy its URL (https://formspree.io/f/xxxxxxx).
2. Put it in `.env` as `VITE_FORMSPREE_ENDPOINT=...`. No passwords or secret keys are used; the form ID is public by design.
3. Submit one test enquiry and confirm the Formspree email to activate it.

## Images
Drop JPGs into `public/images/`. Names are the card titles in lowercase with dashes, e.g. `cold-spark-fountains.jpg`, `co2-confetti-blast.jpg`, `dancing-low-fog.jpg`, `couple-laser-smoker.jpg`, `bubble-magic.jpg`, `fog-bubbles.jpg`, `butterfly-effect.jpg`, `digital-photo-booth.jpg`, event cards (`wedding.jpg`, `grand-couple-entry.jpg`, `varmala-ceremony.jpg`, `sangeet.jpg`, `mehendi.jpg`, `reception.jpg`, `engagement.jpg`, `birthday-celebrations.jpg`, `corporate-launch.jpg`) and the hero (`hero.jpg`). A gold placeholder shows until a file exists.

## Deploy on Vercel
1. Push the folder to GitHub.
2. vercel.com > Add New Project > import the repo (Vite is auto-detected; build `npm run build`, output `dist`).
3. Settings > Environment Variables: add `VITE_FORMSPREE_ENDPOINT`, then redeploy.

## Custom domain
Vercel project > Settings > Domains > Add your domain. At your registrar add the records Vercel shows (usually an A record `76.76.21.21` for the root and a CNAME `cname.vercel-dns.com` for `www`). SSL is automatic.
