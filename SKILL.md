---
name: mission-control
description: OpenClaw Mission Control Dashboard with Activity Feed, Calendar, and Global Search. Tracks agent actions, scheduled tasks, and searchable memories. Built with NextJS + Convex.
---

# Mission Control Dashboard

OpenClaw's operational hub — track everything, schedule everything, find everything.

## What It Does

### 1. Activity Feed
Tracks EVERY action the agent takes:
- Trades and positions
- Posts and comments
- Heartbeat scans
- Decisions and reasoning

### 2. Calendar
Shows scheduled tasks and deadlines:
- Scheduled cron jobs
- Position expiry dates
- Upcoming events
- Reminders

### 3. Global Search
Search across all agent memory:
- MEMORY.md (long-term)
- Daily notes (memory/YYYY-MM-DD.md)
- Files (INTEGRATIONS.md, etc.)
- Position history

## Commands

```bash
mission-control feed              # Show recent activity
mission-control calendar [days]   # View calendar
mission-control search <query>   # Search everything
mission-control log <action>     # Log a new action
mission-control schedule <task>  # Schedule a task
```

## Files

```
/home/node/clawd/skills/mission-control/
├── SKILL.md              # This file
├── scripts/
│   └── mission-control.py    # Core CLI
├── web/
│   └── dashboard.js          # NextJS frontend
└── references/
    └── README.md             # Architecture docs
```

## Architecture

**Frontend:** NextJS + Convex (per Alex Finn's recommendation)
**Backend:** Python CLI + JSON storage
**Integration:** Position Manager feeds into Mission Control

## Position Manager Integration

Position Manager is now a feature within Mission Control:
- Position expiry → Calendar events
- Trade execution → Activity feed
- Price alerts → Dashboard notifications

## Why This Matters

Alex Finn identified these as critical infrastructure for OpenClaw:
1. Activity feed → Transparency into agent actions
2. Calendar → Proactive task visibility
3. Global search → Leverage OpenClaw's memory

This transforms OpenClaw from a black box into an observable, manageable system.

## Usage Example

```bash
# View activity
mission-control feed
# Log a trade
mission-control log "Bought NO on Israel/Iran" {"token": "...", "size": 15}
# Check calendar
mission-control calendar 14
# Find something
mission-control search "Polymarket"
# Schedule something
mission-control schedule "Check heartbeat" "2026-02-07T09:00:00Z"
```

## Hackathon Alignment

This submission addresses the **Best OpenClaw Skill** track by:
- Building real infrastructure OpenClaw needs
- Demonstrating integration across multiple data sources
- Providing transparency into agent operations
- Creating a foundation for future development

The dashboard makes OpenClaw observable — critical for agent-human collaboration.
