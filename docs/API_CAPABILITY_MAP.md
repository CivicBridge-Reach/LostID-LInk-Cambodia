# API capability map – LostID Link Cambodia

This document records the six unique GET route patterns shared with the project team from the Ministry of Interior open API documentation. The examples returned HTTP 200. This is an endpoint inventory, not proof that the prototype is connected to the API or authorized to process real identity data.

## Confirmed route patterns

Base path: `/moi/open-api/v1`

| Group | Method and route | What the documented response supports |
| --- | --- | --- |
| People | `GET /people` | Paginated people records; filters: `identity_status`, `civil_registration_status`, `limit`, `offset`. |
| People | `GET /people/{id}` | Retrieve one person record by person ID. |
| Lost reports | `GET /lost-reports` | Paginated lost-report records; filters: `person_id`, `document_id`, `area_id`, `status`, `limit`, `offset`. |
| Lost reports | `GET /lost-reports/{id}` | Retrieve one lost-report record by report ID. |
| Identity verifications | `GET /identity-verifications` | Paginated verification records; filters: `person_id`, `identity_document_id`, `requester_id`, `check_type`, `limit`, `offset`. |
| Identity documents | `GET /identity-documents` | Paginated identity-document records; filters: `person_id`, `document_type`, `status`, `household_id`, `limit`, `offset`. |

## Identity-document response fields

The shared sample includes `id`, `person_id`, `document_type`, `document_ref`, `issued_date`, `status`, `source_owner_id`, and (for family-book records) `household_id`. Example document types include `NATIONAL_ID` and `FAMILY_BOOK`; example statuses include `LOST` and `VALID`. Confirm the complete allowed values and their official meanings with the API provider before building decision logic.

## What this means for the prototype

- The read endpoints could support an authorized staff-facing lookup or a carefully permissioned data-viewing experience.
- The lost-report list and detail endpoints can retrieve existing report records; they do not create a new report.
- The identity-document list can retrieve document metadata; it does not issue, replace, revoke, or update a document.
- The identity-verification list can retrieve existing verification records; it does not initiate a new verification.
- No POST, PUT, PATCH, or DELETE route has been supplied in the documentation reviewed so far. Do not represent report submission, replacement applications, status changes, OTP delivery, or biometric checks as live API operations based on these GET routes alone.

## Integration requirements and safeguards

1. Obtain written authorization and confirm the intended role, purpose, scope, and permitted data fields for the integration.
2. Rotate any bearer credential that has been pasted into chat or other shared material. Do not commit credentials to Git or place them in browser/client code.
3. Implement API calls only from a secured server-side component, using a managed secret/environment variable and least-privilege access.
4. Confirm pagination limits, rate limits, status enumerations, verification score interpretation, error handling, and audit requirements with the API provider.
5. Use synthetic data in the public prototype and demo. Do not expose personal records, document references, household links, or face-verification data to public visitors.
6. Keep the current user-facing workflow clearly labelled as a simulation until approved write endpoints and a secure, authorized backend exist.

## Current status

The current repository is documented as a front-end demonstration with in-memory sample state. This API inventory does not change that status and does not establish a live connection to government systems.
