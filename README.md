# Vyoma Eduventures LLP website (Next.js)
npm install && npm run dev  (http://localhost:3000)

Pages: Home, About Us, Services, Learning Connect, Talent Connect, Mentors & Advisors, Partnerships, Contact.
Service content lives in app/data.ts. Shared header/footer/form are in app/components.tsx.
Dark/light toggle in header (follows system, remembers choice).
## Enquiry form
POST /api/enquiry (contact form) and POST /api/academic-enquiry validate and email submissions via SMTP
(Hostinger, port 465) from vyoma@unitechlabs.io to raj@vyomaeduventures.com, with Reply-To set to the
submitter's email when provided. Set in Vercel > Settings > Environment Variables (see .env.example):
SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS (secret, env only), CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL.
Without SMTP_PASS the form shows an error instead of a false success message. Redeploy after adding env vars.

## Before launch
- Add the approved founder photo as public/founder.jpg (the Founder section picks it up automatically).
- Pathway/online-class/counselling visuals in app/Illustrations.tsx are original illustrations; swap for licensed photos if preferred.
- Privacy Policy (/privacy) is a plain-language draft: have it reviewed before launch.
- Confirm WhatsApp number format (+91 99861 77007) in app/enquiry-options.ts.
- Swap in the approved vector logo and favicon.

## Deploying on Vercel
package.json uses patched Next.js (^15.5.9) and React (^19.1.2). If your repo has a package-lock.json
from the earlier version, delete it, run `npm install`, and commit the new lockfile.
