# Specification

## Summary
**Goal:** Build a mobile-first diarista services marketplace with role-based onboarding, diarista discovery and booking, post-service reviews, in-app messaging and notifications, subscription paywall enforcement (5000 KZ/month), and a basic admin area.

**Planned changes:**
- Implement Internet Identity sign-in with first-time role selection (Client vs Diarista) and editable user profiles (name, contact info, city/service area).
- Add diarista public profile management (bio, services offered, base price in KZ, service area, availability, photo gallery references) with validation for publishing.
- Create client browse/search: list + detail views with filtering/sorting by price, rating, availability, and service type.
- Implement booking flow: client requests (date/time, address, notes, price confirmation), diarista accept/decline, and shared status tracking (Requested/Accepted/Declined/Completed/Cancelled) with access control.
- Add ratings/reviews after completion (one review per completed booking), show average rating and recent reviews on diarista profiles.
- Enforce monthly subscription (5000 KZ/month) for both roles with backend-tracked status (lastPaidAt, expiresAt, active) and UI paywall/restrictions for key actions when expired.
- Provide Subscription/Billing UI showing status, expiration, billing history, and a “Mark as paid/Renew” action that updates backend and logs history.
- Implement per-booking asynchronous messaging (no WebSockets) with polling/refresh and unread indicators.
- Add in-app (non-push) notifications panel for booking status changes and new messages, with mark-as-read.
- Add reporting flow from booking details (reason + optional note), store reports, and honor an admin-controlled block flag preventing new bookings/messages.
- Create a simple admin area protected by an allowlist of admin principals to manage users, diarista profiles, bookings, reports (resolve + block/unblock), and subscription overrides.
- Make the frontend mobile-first with responsive navigation (bottom tab on small screens), role-based information architecture, and a consistent visual theme (not primarily blue/purple).
- Add and reference generated static image assets from `frontend/public/assets/generated` for branding and empty states.

**User-visible outcome:** Users can sign in, choose a role, manage profiles, browse diaristas, request and manage bookings, chat per booking, receive in-app notifications, leave reviews after completion, and manage/renew a 5000 KZ/month subscription; admins can review and moderate users, content, reports, and subscriptions.
