# Prototype Limitations

LostID Link Cambodia is an interactive proof of concept. The interface illustrates a possible user journey; it is not an operational identity service.

## Simulated or not connected

| Feature | Current status |
| --- | --- |
| Lost-ID report form | Front-end form; sample values are held in local React state and the in-memory demo store |
| OTP | No SMS is sent and no phone-number ownership is verified; the interface accepts a six-digit demonstration code |
| Face verification | A timed visual animation only; no camera-based biometric comparison or government-record check occurs |
| Government identity database | No connection |
| Report storage | No production database or durable case storage |
| Tracking | Demonstration stages controlled by prototype state; no live case updates |
| Search for a lost card | No real search operation is performed |
| Replacement request | Confirmation screen only; no official request is submitted |
| Pickup code | Static demonstration value; not a valid authorization code |
| Digital identity card | Sample UI only; not an official card, credential or proof of identity |
| Contact form | Local success message only; no message is transmitted |

## Process details need validation

Any stated search period, required supporting documents, verification steps, replacement-card timeline or pickup procedure shown in the interface is illustrative. These details must be checked with the relevant Cambodian authorities before being presented as official requirements.

## What is needed next

1. Validate the proposed workflow and all procedural details with the responsible authorities.
2. Confirm legal authority, data controller responsibilities and permitted data uses.
3. Design and security-review a backend and case-management workflow.
4. Implement approved identity and phone verification, with clear fallback and appeal procedures.
5. Establish secure notification and status-update channels.
6. Conduct usability, accessibility, privacy and security testing.
7. Pilot only with formal authorization and appropriate safeguards.

## Appropriate use

Use this build for demonstrations, feedback sessions and prototype evaluation with synthetic data only. Do not use it to report a real lost ID, verify a person's identity, request an official replacement or make decisions about the validity of an identity card.
