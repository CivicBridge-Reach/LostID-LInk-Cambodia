# User Flow

This document describes the journey represented by the current clickable prototype. It is a design demonstration, not a statement of official Cambodian government procedure.

## 1. Home

The home page presents four main destinations:

1. Report a lost national ID card.
2. Track a sample request.
3. Request a replacement card.
4. View a sample digital-card screen.

The shared bottom navigation also links to home, tracking, card and contact pages.

## 2. Report a lost ID

The report page guides the user through four screens:

1. **Personal information:** name and date of birth, with an optional national ID number.
2. **Loss information:** place, date and circumstances of the loss.
3. **Phone verification demonstration:** enter a phone number, activate the simulated OTP control and enter any six-digit code.
4. **Face-verification demonstration:** activate a visual scan animation. The interface then displays a success state.

After the final step, the entered sample details are placed in the in-memory demo store and the user sees a submission confirmation with a link to tracking.

## 3. Track progress

The tracking page displays a sample search period and guidance. The prototype includes a demonstration control to advance through later stages:

- Initial search / report stage.
- Replacement request stage.
- In-person verification stage, with a sample document checklist.
- Sample ready-for-pickup stage, with a demonstration pickup code.

The displayed timeline, checklist, pickup code and status progression are illustrative. They are not connected to an authority or live case-management system.

## 4. Request a replacement

The replacement page displays a confirmation using the sample person stored in the current browser session. It provides a link back to tracking. This is a simulated confirmation, not a real application submitted to an authority.

## 5. View the digital card

The card page displays sample identity fields and allows the user to flip the card to view its reverse side. It is a UI concept only and is not a valid identity document or proof of identity.

## 6. Contact

The contact page shows example contact information and a message form. Submitting the form changes the page to a local confirmation state; it does not send a message to a support team.

## Suggested demonstration narration

“LostID Link is designed to make the lost-ID journey easier to understand. A user can report the loss through a guided form, see how a request could be tracked, and explore how information might be reused for a replacement request. The current build is a clickable prototype: verification, notifications, case handling and government integration are simulated and would require authorization and secure implementation before real use.”
