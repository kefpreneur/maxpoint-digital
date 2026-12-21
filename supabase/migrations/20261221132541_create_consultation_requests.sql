/*
# Create consultation_requests table

1. New Tables
- `consultation_requests`: stores contact form submissions from potential clients of MaxPoint Digital.
  - `id` (uuid, primary key, auto-generated)
  - `full_name` (text, not null) — visitor's full name
  - `email` (text, not null) — visitor's email address
  - `company_name` (text, nullable) — visitor's company, optional
  - `service` (text, not null) — the service the visitor is interested in
  - `message` (text, not null) — the visitor's message
  - `created_at` (timestamptz, default now()) — when the request was submitted

2. Security
- Enable RLS on `consultation_requests`.
- Grant INSERT and SELECT to `anon` and `authenticated` (the site has no sign-in; visitors submit the form anonymously).
- INSERT policy: allow any visitor to submit a request (WITH CHECK (true)) — this is the contact form.
- SELECT policy: intentionally denied to everyone except service_role — consultation requests are private business leads and must never be readable through the public site. No SELECT policy is created for anon/authenticated, so their SELECT grant is a no-op; only service_role (bypasses RLS) can read leads.
- UPDATE/DELETE: no policies — visitors cannot modify or remove submitted requests.

3. Notes
- No email-sending or notification integration exists yet; submissions are stored in the database only.
- Single-tenant, no-auth app: policies target anon, authenticated.
*/

CREATE TABLE IF NOT EXISTS consultation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  company_name text,
  service text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE consultation_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT, SELECT ON consultation_requests TO anon, authenticated;
GRANT INSERT, SELECT ON consultation_requests TO service_role;

DROP POLICY IF EXISTS "anyone_can_submit_consultation_request" ON consultation_requests;
CREATE POLICY "anyone_can_submit_consultation_request"
ON consultation_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);
