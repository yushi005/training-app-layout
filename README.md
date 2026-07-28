# CadetCore

Cross-platform (iOS/Android) cadet training app for Delhi Police, covering the three new criminal codes:

- **BNS** — Bharatiya Nyaya Sanhita, 2023 (replaces IPC, 1860)
- **BNSS** — Bharatiya Nagarik Suraksha Sanhita, 2023 (replaces CrPC, 1973)
- **BSA** — Bharatiya Sakshya Adhiniyam, 2023 (replaces Indian Evidence Act, 1872)

Built with **Expo (React Native) + TypeScript + expo-router**. The AI assistant is a thin client over an **externally hosted RAG backend** — this app does no retrieval/embedding of its own.

---

## Run locally

```bash
npm install
npx expo start
```

Then press `i` for iOS Simulator, `a` for Android Emulator, or scan the QR code with the Expo Go app.

TypeScript check:

```bash
npm run typecheck
```

---

## Project structure

```
app/                      # expo-router file-based routes
  _layout.tsx             # Root: auth-gated Stack
  index.tsx               # Redirect based on session
  (auth)/                 # Sign-in / Create account
  (tabs)/                 # Home, Library, Assistant, Profile
  module/[id].tsx         # Module detail (PDF list)
src/
  api/ragClient.ts        # Swappable RAG HTTP client
  components/             # Button, Card, TextField, ModuleBadge, ScreenHeader
  context/AuthContext.tsx # SecureStore-backed session
  data/modules.ts         # Static BNS/BNSS/BSA catalog
  theme/colors.ts         # Delhi Police palette + spacing/typography tokens
```

---

## Delhi Police theming

All colours live in `src/theme/colors.ts`. Primary palette:

- `dpBlue` `#0B2E5C` — primary surfaces, buttons, active tabs, avatars
- `dpRed` `#C8102E` — badges, destructive actions (Sign out)
- Module chips retain distinct tints (mint / yellow / grey) for at-a-glance recognition

Never hardcode colours in a component — always import from `@/theme/colors`.

---

## RAG backend integration

The assistant screen posts every question to the RAG endpoint configured in `app.json` → `expo.extra.ragBaseUrl`.

```jsonc
// app.json
"extra": {
  "ragBaseUrl": "https://your-rag-endpoint.example.com"
}
```

You can override this per-environment with an EAS build profile or by editing `app.json` before shipping.

### Endpoint contract

The client (`src/api/ragClient.ts`) makes a single call:

**`POST {ragBaseUrl}/ask`**

Request:

```json
{
  "question": "Arrest procedure under BNSS",
  "moduleScope": ["BNSS"],          // optional; omitted = search all modules
  "conversationId": "abc123"         // optional; echoes back to maintain context
}
```

Response:

```json
{
  "answer": "# Arrest Procedure Under BNSS\n\n**Section 35 BNSS** — ...",
  "citations": [
    {
      "moduleId": "BNSS",
      "section": "35",
      "title": "Arrest by Police Officer Without Warrant",
      "page": 42,
      "url": "https://...",
      "snippet": "Any police officer may..."
    }
  ],
  "conversationId": "abc123"
}
```

Only `answer` is required. `citations` and `conversationId` are rendered when present.

If your RAG service uses a different shape, edit `src/api/ragClient.ts` — that is the only file the app cares about for backend contract.

---

## PDF viewing

PDF documents are opened via `expo-web-browser` (in-app browser tab). Replace the placeholder URLs in `src/data/modules.ts` with your hosted training PDFs (or a signed-URL endpoint) before shipping.

---

## Auth

`AuthContext` stores the cadet session in `expo-secure-store`. The current implementation is **client-side only** — swap `signIn` / `signUp` in `src/context/AuthContext.tsx` to call your identity provider (e.g. Delhi Police SSO, Firebase Auth, or a custom backend) when ready.

---

## Building for distribution

```bash
npx eas build --platform ios
npx eas build --platform android
```

Bundle identifiers are configured in `app.json`:

- iOS: `in.gov.delhipolice.cadetcore`
- Android: `in.gov.delhipolice.cadetcore`
