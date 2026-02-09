# Mission Control Dashboard - NextJS Frontend

## Quick Start

```bash
cd web
npm install
npm run dev
```

Then open http://localhost:3000

## Files

```
web/
├── package.json          # NextJS config
├── app/
│   ├── layout.js         # HTML shell
│   └── page.js           # Entry point
└── dashboard.js          # Main React component
```

## Features

- 📋 Activity Feed - Log and view all agent actions
- 📅 Calendar - View scheduled tasks and deadlines
- 🔍 Global Search - Search across all memories

## Tech Stack

- NextJS (React framework)
- CSS-in-JS (inline styles)
- Ready for Convex integration

## Future Integration

For full Convex backend:
1. Add @convex-dev/next
2. Connect to Convex database
3. Enable real-time sync across sessions
