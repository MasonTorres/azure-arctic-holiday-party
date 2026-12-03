# 🎄 Azure Arc-tic: Operation North Pole Onboarding

Interactive multiplayer holiday party web app built for the **Azure Arc Platform Team** (up to 9 players over a Microsoft Teams call).

## ✨ Features

- **🔒 CLI Security Gate (`azcmagent`)**: Players authenticate by answering the current Azure Connected Machine Agent version (`1.70` / `1.69`) and selecting one of 9 Azure Arc holiday personas.
- **👑 Host Admin Role-Based Controls**:
  - Everyone joins in clean **Player View** by default (no stage-switching, reset, or bot-simulation buttons visible).
  - The Host unlocks **Host Admin Mode** via the key icon (`🔑`) in the top-right header (or *Organizer / Host Sign-In* on the profile screen) using PIN **`1225`**.
  - Host Admin exclusively controls stage transitions, question reveals, puzzle events, global Santa parade choreography, and the 9-player bot simulator (`🤖 Fill to 9 Players (Sim)`), and can toggle back to **Player View** anytime.
- **⚡ Mission 1 — Heartbeat Check Trivia**: 12 festive Azure Arc + Holiday joke trivia questions with live countdowns and speed bonuses.
- **🧩 Mission 2 — Cluster Stitch-Up Puzzle**: Real-time 36-piece (6×6) collaborative architecture jigsaw puzzle with live multi-cursors and Grinch Blizzard challenge.
- **🎨 Mission 3 — Draw & Animate Your Santa**: 3-zone drawing studio (Head/Hat, Torso/Arms, Legs/Boots) with holiday stamps, 60 FPS articulated puppet animation, synchronized North Pole Parade, and peer award voting.
- **🏆 Finale Podium**: Full 9-engineer standings and animated podium celebration.

## 🚀 Quick Start

```bash
npm install
npm run build
npm start
```

Open **http://localhost:3070** in your browser.

### Sharing Over a Microsoft Teams Call (Dev Tunnels)

```bash
devtunnel user login
devtunnel host -p 3070 --allow-anonymous
```

Share the generated `https://*.devtunnels.ms` URL in the Teams meeting chat so all 9 teammates can join simultaneously.
