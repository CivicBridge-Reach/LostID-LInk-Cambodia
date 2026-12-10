# Demonstration Data

This folder is reserved for documentation or carefully reviewed synthetic data assets used in the LostID Link Cambodia prototype.

## Synthetic data only

Do not add real or identifiable personal information to this repository. In particular, never commit:

- Real Cambodian national identity numbers or identity-card scans.
- Real names combined with dates of birth, phone numbers, or addresses.
- Photographs, face templates, biometric samples, or other identity-verification data.
- Passwords, access tokens, API keys, or other secrets.

Use fictional names and clearly artificial values for demonstrations. Do not generate sample values that could be mistaken for valid identity credentials.

## Current implementation

The current example person and in-memory demonstration state are defined in `src/lib/demo-store.ts`. Treat all values there as demonstration content, not real user records or authoritative case information.

## Before adding a data file

Confirm that the file contains only synthetic data, has a clear purpose, and does not include hidden metadata or personal information. Keep the dataset as small as possible and document its origin and intended use.
