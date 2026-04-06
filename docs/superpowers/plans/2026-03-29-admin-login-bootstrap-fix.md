# Admin Login Bootstrap Fix Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix the admin login flow so successful authentication is not cleared when post-login dashboard bootstrap hits a non-auth request failure.

**Architecture:** Keep the existing login and bootstrap flow, but distinguish authentication failures from general request failures. The dashboard bootstrap should only clear the session on `401/403`, and optional analytics data should degrade gracefully instead of blocking entry into the admin shell.

**Tech Stack:** React 19, Vite, Ant Design, Vitest, Testing Library, TypeScript

---

### Task 1: Lock the regression with failing tests

**Files:**
- Create: `/Users/huabi/code/FY/FY/admin/src/hooks/useAdminBootstrap.test.tsx`
- Modify: `/Users/huabi/code/FY/FY/admin/src/lib/api.ts`
- Modify: `/Users/huabi/code/FY/FY/admin/src/hooks/useAdminBootstrap.ts`

- [ ] **Step 1: Write a failing test for non-auth bootstrap failure**

Add a hook test that:
- seeds `localStorage` with `TOKEN_KEY`
- mocks `/api/auth/me` and core dashboard requests as success
- mocks `/api/admin/visit-events/analytics` as a `404`
- asserts token remains present and current user remains logged in after bootstrap

- [ ] **Step 2: Run the targeted test to verify it fails**

Run: `cd /Users/huabi/code/FY/FY/admin && npm test -- src/hooks/useAdminBootstrap.test.tsx`

Expected: FAIL because bootstrap currently clears the session on any thrown error.

- [ ] **Step 3: Write a failing test for real auth expiry**

Add a second hook test that mocks `/api/auth/me` as `401` and asserts:
- token is cleared
- current user is reset
- error text is the auth-expired message

- [ ] **Step 4: Re-run the targeted test file**

Run: `cd /Users/huabi/code/FY/FY/admin && npm test -- src/hooks/useAdminBootstrap.test.tsx`

Expected: FAIL with the current implementation until error classification is added.

### Task 2: Implement minimal error classification and graceful degradation

**Files:**
- Modify: `/Users/huabi/code/FY/FY/admin/src/lib/api.ts`
- Modify: `/Users/huabi/code/FY/FY/admin/src/hooks/useAdminBootstrap.ts`
- Test: `/Users/huabi/code/FY/FY/admin/src/hooks/useAdminBootstrap.test.tsx`

- [ ] **Step 1: Add a typed request error**

Update the request layer to throw an error object that carries `status` so bootstrap can tell `401/403` apart from `404/500/network` failures.

- [ ] **Step 2: Make analytics bootstrap optional**

Keep the core dashboard bootstrap in the main request batch, but fetch `visitAnalytics` in a guarded step:
- `401/403` should still bubble as auth failures
- other failures should fall back to `{ daily: [], devices: [] }`

- [ ] **Step 3: Only clear the session on auth failure**

Update bootstrap catch handling so:
- `401/403` clears token and returns to login
- non-auth failures preserve token/current user and show a sync failure message instead

- [ ] **Step 4: Re-run the targeted hook test**

Run: `cd /Users/huabi/code/FY/FY/admin && npm test -- src/hooks/useAdminBootstrap.test.tsx`

Expected: PASS

### Task 3: Verify the complete regression surface

**Files:**
- Test: `/Users/huabi/code/FY/FY/admin/src/hooks/useAdminBootstrap.test.tsx`
- Test: existing admin and api suites

- [ ] **Step 1: Run admin test suite**

Run: `cd /Users/huabi/code/FY/FY/admin && npm test`

Expected: PASS

- [ ] **Step 2: Run admin production build**

Run: `cd /Users/huabi/code/FY/FY/admin && npm run build`

Expected: PASS

- [ ] **Step 3: Run visit analytics backend regression tests**

Run: `cd /Users/huabi/code/FY/FY/api && . .venv/bin/activate && pytest tests/test_visit_analytics.py -q`

Expected: PASS

- [ ] **Step 4: Manually verify login behavior**

Use the local admin app and confirm:
- successful login no longer bounces back to the login card on non-auth bootstrap errors
- expired credentials still return to the login card
