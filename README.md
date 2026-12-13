# LostID Link Cambodia

**LostID Link Cambodia** is a Khmer-language prototype that demonstrates a more accessible digital journey for reporting a lost Cambodian national identity card, following the request, and understanding the steps involved in requesting a replacement.

This repository contains a **demonstration prototype**, not an official government service. It is not connected to a Cambodian government identity database or an official card-issuance system.

## Project goals

- Demonstrate a guided, four-step lost-ID reporting journey.
- Let a user explore a sample request-status flow.
- Demonstrate how information entered during a report could be reused in a replacement-card request.
- Present the experience in Khmer with a mobile-first interface.
- Make the proposed process easier to understand before any real-world integration is developed.

## Prototype features

| Area | Demonstration |
| --- | --- |
| Home | Entry points to reporting, tracking, replacement request and ID-card views |
| Lost-ID report | Four-step form for sample personal details and loss information |
| Phone verification | OTP interaction with a simulated code-entry step |
| Face verification | Visual scan animation used to demonstrate a proposed verification step |
| Tracking | Example status stages and next-step guidance |
| Replacement request | Demonstration confirmation screen |
| Digital card | Sample card view with front/back interaction |
| Contact | Example contact details and a front-end-only message confirmation |

**Important:** OTP delivery, biometric/face matching, government-record checks, report storage, official status updates and contact-message delivery are not implemented as live services. See [docs/LIMITATIONS.md](docs/LIMITATIONS.md).

## Demo and screenshots

Add the competition-approved live demo URL and screenshots here when they are ready. Do not publish real identity documents or personal information in screenshots.

## Technology

- React 19 and TypeScript
- TanStack Start and TanStack Router
- Vite
- Tailwind CSS
- Radix UI-based interface components
- Lucide icons
- Bun for dependency management (the repository includes `bun.lock`)

## Run locally

### Requirements

- [Bun](https://bun.sh/) installed
- Git

### Setup

```bash
git clone https://github.com/CivicBridge-Reach/LostID-LInk-Cambodia.git
cd LostID-LInk-Cambodia
bun install
bun run dev
```

Open the local URL printed by the development server.

### Available commands

```bash
bun run dev       # Start the development server
bun run build     # Create a production build
bun run preview   # Preview the production build
bun run lint      # Run ESLint
bun run test      # Run the test suite
```

## Repository guide

```text
src/                  Application source code
  components/         Shared and UI components
  hooks/              Reusable React hooks
  lib/                Demo state and utility modules
  routes/             File-based application routes
  test/               Automated tests and test setup
public/               Static public assets
docs/                 Project, architecture and privacy documentation
data/                 Sample-data guidance; use synthetic data only
README.md             Project overview and setup instructions
DATA_SOURCES.md       Data and process-reference disclosure
AI_DISCLOSURE.md      AI-assisted development disclosure
COMPONENTS.md         Third-party libraries and component disclosure
roadmap.md            Planned development
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [User flow](docs/USER_FLOW.md)
- [Data privacy approach](docs/DATA_PRIVACY.md)
- [Prototype limitations](docs/LIMITATIONS.md)
- [Data sources](DATA_SOURCES.md)
- [AI disclosure](AI_DISCLOSURE.md)
- [Components and libraries](COMPONENTS.md)
- [Roadmap](roadmap.md)

## Data protection

The prototype uses example data for demonstration. Never enter or commit real national ID numbers, identity-card images, biometric information, phone numbers or other sensitive personal information. Any future real deployment would require an approved legal basis, government authorization, security controls, privacy assessment and a properly designed backend.

## Project status

This is an early-stage, interactive proof of concept. The interface demonstrates a possible service journey; it does not establish that the proposed process, required documents, timelines or eligibility rules are official or currently in force. Those details must be validated with the relevant Cambodian authorities before real-world use.

## Built with

The project was developed with assistance from [ChatGPT](https://chatgpt.com/) for planning and documentation, [Lovable](https://lovable.dev) for the initial application prototype, and [Bolt](https://bolt.new/) for further prototype development and refinement. See [AI_DISCLOSURE.md](AI_DISCLOSURE.md) for details.
