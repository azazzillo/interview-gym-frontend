# Interview Gym — Frontend

> React frontend for the [Interview Gym](https://github.com/azazzillo/interview-gym) platform — an AI-powered tool for technical interview preparation.

---

## Features

- **Voice Interview Simulation** — real interview experience with microphone input and camera feed; the AI interviewer listens, responds, and evaluates your answers
- **Code Review via GitHub** — paste a repo link, get AI-generated tasks and feedback
- **Results & Feedback** — view AI evaluation of your answers in real time

---

| Tool | Purpose |
|---|---|
| React | UI framework |
| Vite | Build tool |
| Tailwind CSS | Styling |
| Web Speech API / MediaStream | Voice input & camera access |

---

## Getting Started

### Prerequisites
- Node.js 18+
- Backend running at `http://localhost:8000` → [interview-gym](https://github.com/azazzillo/interview-gym)

### Install & Run

```bash
git clone https://github.com/azazzillo/interview-gym-frontend.git
cd interview-gym-frontend
npm install
npm run dev
```

App will be available at `http://localhost:5173`

> **Note:** the app requires access to your microphone and camera for the interview simulation. Allow permissions when prompted by the browser.

### Environment Variables

Create a `.env` file in the root:

```env
VITE_API_URL=http://localhost:8800
```

---

## 🔗 Related

- Backend: [azazzillo/interview-gym](https://github.com/azazzillo/interview-gym)

---

