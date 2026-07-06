# TODO - Fix Tailwind + auth/getUser JS runtime errors

## Step 1: Inspect & plan
- [x] Read current failing pages/scripts: `frontend/index.html`, `frontend/admin-communes.html`, `frontend/js/auth.js`, `frontend/js/bourgmestre.js`, `frontend/js/theme.js`, `frontend/bourgmestre.html`, `frontend/login.html`.

## Step 2: Fix Tailwind “tailwind is not defined”
- [x] Guard Tailwind config in `frontend/admin-communes.html`
- [x] Replaced Tailwind config in `frontend/bourgmestre.html`
- [ ] Still present in `frontend/index.html` (inline `tailwind.config = ...`) -> must guard/remove.

## Step 3: Fix `getUser is not defined`
- [x] `frontend/js/auth.js` now defines `getUser()` and `logout()`.

## Step 4: Fix auth event listener crash
- [x] `frontend/js/auth.js` now uses optional chaining for `#login-form`
- [ ] Ensure pages don’t bind missing elements (check other pages calling `getElementById(...).addEventListener` without `?.`)

## Step 5: Verify
- [ ] Reload affected pages and confirm console has no `tailwind is not defined`, no `getUser is not defined`, and no null `addEventListener` errors.
- [ ] Confirm Tailwind styling applies (“mon style ne pas appliquer”).

