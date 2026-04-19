# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**Screenoaddicto** — a social accountability app for reducing phone addiction. Users track screen time, join friend groups with leaderboards, and benchmark against verified low-usage "elite" profiles.

## Commands

```bash
npm start          # Start Expo dev server (scan QR with Expo Go app)
npm run android    # Launch on Android emulator
npm run ios        # Launch on iOS simulator (Mac only)
npm run web        # Launch in browser
```

## Stack

| Layer | Tech |
|---|---|
| Mobile | React Native via Expo (Expo SDK 54, blank template) |
| Auth | Firebase Auth (Google/Apple login) — to be wired up |
| Database | Firebase Firestore (real-time sync) — to be wired up |
| Android tracking | UsageStats API via React Native library — to be wired up |

## Architecture Plan (build order)

1. **Auth** — Firebase login/signup screens
2. **Usage tracking** — Android UsageStats API integration; manual input for iOS
3. **Dashboard** — personal stats: total time, app breakdown, heatmap, open count
4. **Groups** — private friend groups with leaderboards
5. **Elite profiles** — verified low-usage accounts to benchmark against
6. **Habit recommendations** — weekly suggestions based on personal patterns + streaks

## Key notes

- Entry point is `App.js` — all navigation and screens wire up from here.
- `app.json` controls Expo config (icons, splash, permissions). Android permissions for UsageStats will need to be added here when implementing tracking.
- iOS cannot auto-track screen time (Apple restriction) — that flow will require manual data entry or Screen Time export.
- Explain every piece of code to the user as it is written — they are learning while building.
