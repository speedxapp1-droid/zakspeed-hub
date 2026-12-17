# Zak Fit Pro integration — review release
Original React/Vite/Tailwind project retained. New route /#coaching (also /coaching via Pages SPA fallback). Six supplied photos are in public/fit. No live deployment has been made. The old dist is deliberately excluded; rebuild it.

## Windows PowerShell
Back up your existing project. Extract this ZIP to a separate folder. Use Node 22.12+ (prefer current Node 22 LTS). Run `npm ci` then `npm run build`. If the original lockfile cannot resolve, investigate before changing dependency versions. `npm run dev` previews UI only; API needs Pages Functions.

## Cloudflare
1. `npx wrangler login`
2. `npx wrangler d1 create zak-fit-pro`
3. `npx wrangler d1 execute zak-fit-pro --remote --file=./migrations/0001_fit.sql`
4. Existing Pages project > Settings > Bindings > add D1 binding named DB, select zak-fit-pro. Configure preview separately with a separate database. Redeploy after binding. For local: `npx wrangler d1 execute zak-fit-pro --local --file=./migrations/0001_fit.sql` then `npx wrangler pages dev dist --d1 DB=<database-id>`; local HTTPS or localhost may be needed for secure cookies.
5. If existing Pages is Git-connected, copy source changes into your existing clone, commit on a feature branch, push and use preview deployment. Build command npm run build, output dist. If Direct Upload project, use `npx wrangler pages deploy dist --project-name zakspeed-hub --branch fit-preview` from project root. Do not dashboard-drag-drop because Functions need Git or Wrangler. Verify project name and production branch in dashboard before deploying production.
6. Register your own account; in D1 console run `UPDATE fit_users SET role='admin' WHERE email='YOUR_REGISTERED_EMAIL';` after confirming the account is yours. No default admin credentials.

## Stripe sandbox only
Set STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET as encrypted Pages secrets; create webhook endpoint https://YOUR-PREVIEW-HOST/api/fit/webhook with checkout.session.completed and customer.subscription.created/updated/deleted events. Configure Stripe billing portal. Set ENABLE_CHECKOUT=true only in sandbox preview. Prices are provisional and server-controlled. Use Stripe test cards, test cancellation, repeat events and access restrictions. Do not enable live sales yet.

## Release gates / limitations
Frontend build could not be executed in the authoring environment because original npm packages were unavailable. Backend JS syntax and SQL schema checked only. No end-to-end Cloudflare or Stripe tests. Starter exercise lists are not full training programmes; review with qualified trainer. No email verification, password recovery, trainer assignment, messaging, private video library, automated refunds/revocation, robust subscription event ordering/reconciliation, duplicate checkout protection, or production-grade abuse monitoring yet. Add these and security review before accepting real customers. Admin is limited to counts and application review. Privacy and terms text is provisional; confirm business eligibility, data handling, refund terms and qualifications. Confirm photo rights. Do not collect sensitive health data. Test account isolation, registration, login, logout, mobile navigation, checkout and webhook lifecycle. Existing original site was not regression-tested. Keep checkout disabled until all gates are satisfied.
