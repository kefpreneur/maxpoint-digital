/*
# Lock down consultation_requests to insert-only for visitors

1. Purpose
- The contact form only writes new consultation requests; it never reads them back.
- The previous migration granted SELECT to anon and authenticated defensively. RLS
  already blocked all reads (no SELECT policy exists), but the unused grant is now
  revoked for least privilege.

2. Security changes
- REVOKE SELECT on consultation_requests from anon and authenticated.
- Visitors (anon) and signed-in users can ONLY insert new requests.
- Nobody through the public site can read, update, or delete any submission —
  including other customers'. Only service_role (admin/server side) retains access.

3. Notes
- INSERT policies and grants are unchanged; the form continues to work as before.
*/

REVOKE SELECT ON consultation_requests FROM anon, authenticated;
