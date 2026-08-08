# Security Specification for Elite Integrated Academy Firestore

## Data Invariants
1. `applications`: Admission applications can be created by prospective parents/public users. Reading applications or modifying them is restricted to authorized administrative users or allowed public submission.
2. `teachers`, `programs`, `gallery`, `news`, `events`, `downloads`, `testimonials`, `achievements`: Publicly readable content for the school website. Modification requires authenticated admin operations or CMS access.
3. `settings`: Global school configuration documents. Read access is public for rendering website details; write access requires admin privileges.
4. `activity_logs`: CMS activity tracking logs. Writes allowed for CMS operations; read access restricted to admins.

## Dirty Dozen Security Payloads
1. Injecting oversized string (>1MB) into teacher bio.
2. Creating an admission application without required fields (e.g., missing parentPhone).
3. Spoofing user identity on setting updates.
4. Attempting to delete settings documents with arbitrary document IDs.
5. Injected script tags inside application student name.
6. Attempting to clear activity logs without proper authentication.
7. Updating teacher display order with non-numeric value.
8. Writing an invalid category to news items.
9. Attempting to modify immutable application submission date.
10. Attempting to overwrite global website settings from unauthenticated client.
11. Reading private application records without authorization.
12. Creating duplicate application records with malicious document paths.
