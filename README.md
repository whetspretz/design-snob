# Design Snob

AI-powered design critique tool that analyzes websites and code for design issues.

<img width="764" height="448" alt="snob_img" src="https://github.com/user-attachments/assets/f3a913f7-8ab0-499f-af91-1b996af0e1e0" />

## Features
- **URL Analysis** — Paste any URL to get a screenshot and detailed design critique
- **Code Analysis** — Upload a folder of frontend code for design review
- **Expert Panel** — AI evaluates designs from multiple perspectives (typography, color, layout, accessibility)

## Getting Started

### Prerequisites

- Node.js 18+
- An [Anthropic API key](https://console.anthropic.com/)

### Installation

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/design-snob.git
cd design-snob

# Install dependencies
npm install

# Start the dev server
npm run dev
```

### Configuration

1. Open the app at `http://localhost:3000`
2. Click the settings icon (top right)
3. Add your Anthropic API key

The API key is stored in your browser's localStorage — it never leaves your device except to make requests to Anthropic's API.

## Tech Stack

- **Framework:** Next.js 14 (React)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **AI:** Anthropic Claude API
- **Background Effect:** Three.js (ColorBends shader)

## License

MIT
