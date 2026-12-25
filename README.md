<div align="center">

# Kanser Destek (Cancer Support)

**A simple information and experience app for people with cancer and their families.**

It explains six basic topics in plain Turkish, lets you search them, and keeps your own story on your device. Built with React Native and Expo.

[![CI](https://github.com/sayko89/cancer-support-app/actions/workflows/ci.yml/badge.svg)](https://github.com/sayko89/cancer-support-app/actions/workflows/ci.yml)
[![Tests](https://img.shields.io/badge/tests-18%20passing-1d7a4f)](test/)
[![Expo SDK](https://img.shields.io/badge/Expo-SDK%2058-0b1b24)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-0.88-1764d8)](https://reactnative.dev)
[![License: MIT](https://img.shields.io/badge/license-MIT-6b8591)](LICENSE)

[Getting started](#getting-started) · [How it works](#how-it-works) · [Data and privacy](#data-and-privacy) · [Limitations](#limitations)

</div>

![Four screens: information topics, the side effects topic, the story list and the story form](docs/images/ekranlar.png)

<div align="center"><sub>Screenshots are from the web build. The app's interface is in Turkish. The user and the stories are examples.</sub></div>

> **This app does not give medical advice.** The texts are general information and have not been reviewed by a doctor. Talk to your doctor about diagnosis and treatment. In an emergency, call 112 (Türkiye) or your local emergency number.

Kanser Destek is a student project built from a given design board and a set of technical requirements. The first version was written in March 2026. Version 1.1.0 moved it to Expo SDK 58, made the whole interface Turkish, and added search and on-device storage.

## What it does

| Screen | Content |
|---|---|
| **Bilgi** (Information) | Diagnosis, treatment, side effects, nutrition, emotional support and life after treatment. Search ignores Turkish letter differences: "AĞRI" and "agri" give the same result. |
| **Topic page** | Text split into sections, a warning at the top where it matters (for example, fever during treatment) and a link to the related US National Cancer Institute (NCI) page |
| **Hikayeler** (Stories) | Your own stories and six fictional ones labelled "Örnek" (example) |
| **Paylaş** (Share) | A form for writing a story as a patient, a caregiver or someone who has finished treatment |
| **Profil** (Profile) | Account details and sign out |

## Getting started

You need Node.js 22.13+.

```bash
git clone https://github.com/sayko89/cancer-support-app.git
cd cancer-support-app
npm ci
npm start
```

| Where | How |
|---|---|
| Phone | Scan the QR code in the terminal with [Expo Go](https://expo.dev/go). Your Expo Go version must support SDK 58. |
| Browser | `npm run web` |
| Android emulator | `npm run android` |
| iOS simulator (macOS) | `npm run ios` |

To try it, an email like `ayse@ornek.com` and any password will do. The password is not checked, so do not type a real one.

## How it works

```mermaid
flowchart LR
  G[Sign in / Register] --> S[SessionContext<br/>name, email]
  S -->|signed in| T[Tabs]
  T --> B[Information] --> K[Topic]
  T --> H[Stories]
  T --> P[Share]
  T --> R[Profile]
  I[(data/infos.js)] --> B
  P -->|validate, add| E[ExperiencesContext]
  E --> H
  S <--> D[(AsyncStorage<br/>device)]
  E <--> D
```

1. **Session.** On launch the app reads the saved session from the device. Without one, the tabs cannot be opened by URL either (Expo Router `Stack.Protected`).
2. **Information.** Topics live in `data/infos.js` as sections, text and list items. Search covers the title and the full text.
3. **Stories.** The form checks the title, text and category, then saves the story on the device. Only the account that wrote a story can see and delete it.

Validation, search and session rules sit in `lib/`, separate from the interface, so they can be tested without a phone or an emulator.

## Data and privacy

- There is no server. Name, email and stories are stored only on the device (`AsyncStorage`) and are not sent anywhere.
- The password is never stored.
- Stored data is not encrypted and signing in does not verify who you are. Anyone who types your email on the same device can see your stories.
- NCI links open in the browser.

## Tests

| Command | What it does |
|---|---|
| `npm test` | 18 tests: form validation, search, adding and deleting stories, session, content and colour contrast |
| `npm run build:web` | Builds the web version into `dist/` |

GitHub Actions runs the tests and bundles the app for web, Android and iOS on every push.

## Limitations

- Stories are not shared between users. That would need a server and content moderation.
- The medical texts have not been approved by an expert. The fever warning, the stages and the treatment types were compared with NCI pages; the rest was not checked line by line. The linked pages are in English.
- Version 1.1.0 was tested end to end in a browser. The Android and iOS bundles build, but the app has not been tried on a real phone yet.
- There is no account deletion or password reset.

## Repository layout

```
app/          Screens (Expo Router): sign in, tabs, topic page
components/   Cards, form field, notice box, button
context/      Session and story state
data/         Information topics and example stories
hooks/        State saved on the device (usePersistentState)
lib/          Validation, search, session, date and category rules
test/         Unit tests (node:test)
docs/images/  Screenshots
```

## License

The code is licensed under [MIT](LICENSE).

---

<div align="center"><sub>Safiye Özkan · Samsun University, Software Engineering</sub></div>
