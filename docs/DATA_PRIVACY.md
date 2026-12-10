# Data Privacy and Safety

## Current prototype

The application is a front-end demonstration. The current sample state is defined in `src/lib/demo-store.ts` and held in application memory. The report page collects values in React component state and places the submitted sample person in the demo store. The repository does not currently demonstrate a secure production identity-data platform.

The sample person values in the source code are fictional demonstration values. Treat all values shown in the prototype as test data.

## Do not submit real personal information

- Do not enter real national ID numbers or upload identity-card images.
- Do not enter real biometric data, face images, phone numbers or addresses.
- Do not commit personal data, screenshots containing personal data, API keys, passwords, tokens or environment secrets to Git.
- Use synthetic and clearly fictional data in demos, tests and documentation.

## Before any real deployment

A production service would require, at minimum:

- A clearly established legal basis and authorization from the responsible Cambodian authorities.
- A privacy impact assessment and clear public-facing privacy notice.
- Data minimization: collect only information necessary for a defined purpose.
- Secure transport and encryption at rest, with managed keys.
- Strong authentication, role-based access controls and least-privilege access.
- Auditable access and administrative actions.
- Defined retention and deletion schedules.
- Secure handling of identity documents and biometric data, if their use is lawful and necessary.
- Incident response, vulnerability management, backups and independent security testing.
- Clear procedures for correcting errors, appealing decisions and obtaining human assistance.

## Verification and misuse prevention

A real report of a lost identity card should not automatically be treated as proof that the card is lost or that the submitter is its rightful holder. Any verification process must be designed and approved by the responsible authority, include safeguards against impersonation and false reports, and provide a way to resolve disputed or incorrect records.

A reported-lost status should only affect the validity of an identity credential through an authorized government process. A prototype cannot revoke a card, notify banks or pawnshops, or guarantee that third parties will recognize a status change.

## Important limitation

This document describes recommended safeguards, not controls that are already implemented in this prototype. Do not use this application to process real identity records.
