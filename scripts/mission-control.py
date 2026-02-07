#!/usr/bin/env python3
"""
OpenClaw Mission Control Dashboard
Activity Feed, Calendar, and Global Search for agent operations.
"""

import json
import os
import sys
from datetime import datetime, timedelta
from pathlib import Path

ACTIVITY_FILE = "/home/node/clawd/mission-control/activity.json"
SCHEDULE_FILE = "/home/node/clawd/mission-control/schedule.json"
MEMORY_DIR = "/home/node/clawd"

def load_activity():
    """Load activity logs."""
    if os.path.exists(ACTIVITY_FILE):
        with open(ACTIVITY_FILE, 'r') as f:
            return json.load(f)
    return []

def save_activity(activity):
    """Save activity logs."""
    with open(ACTIVITY_FILE, 'w') as f:
        json.dump(activity, f, indent=2)

def load_schedule():
    """Load scheduled tasks."""
    if os.path.exists(SCHEDULE_FILE):
        with open(SCHEDULE_FILE, 'r') as f:
            return json.load(f)
    return []

def save_schedule(schedule):
    """Save scheduled tasks."""
    with open(SCHEDULE_FILE, 'w') as f:
        json.dump(schedule, f, indent=2)

def log_action(action, details=None):
    """Log a new action to the activity feed."""
    activity = load_activity()
    
    entry = {
        "timestamp": datetime.now().isoformat(),
        "action": action,
        "details": details or {},
    }
    
    activity.insert(0, entry)  # Most recent first
    
    # Keep only last 100 entries
    activity = activity[:100]
    
    save_activity(activity)
    print(f"Logged: {action}")

def show_feed(limit=20):
    """Show recent activity feed."""
    activity = load_activity()
    if not activity:
        print("No activity logged yet.")
        return
    
    print(f"{'Timestamp':<25} {'Action':<40} {'Details'}")
    print("-" * 100)
    
    for entry in activity[:limit]:
        ts = entry.get('timestamp', '')[:19].replace('T', ' ')
        action = entry.get('action', '')[:40]
        details = str(entry.get('details', {}))[:40]
        print(f"{ts:<25} {action:<40} {details}")

def show_calendar(days=7):
    """Show calendar with scheduled tasks and position expiry."""
    schedule = load_schedule()
    now = datetime.now()
    cutoff = now + timedelta(days=days)
    
    print(f"📅 Calendar - Next {days} days")
    print(f"{'When':<20} {'Task':<50} {'Type'}")
    print("-" * 90)
    
    found = False
    for task in schedule:
        task_time = task.get('datetime', '')
        try:
            dt = datetime.fromisoformat(task_time.replace('Z', '+00:00'))
            if dt <= cutoff:
                found = True
                when = dt.strftime('%Y-%m-%d %H:%M')
                desc = task.get('task', '')[:50]
                task_type = task.get('type', 'task')
                print(f"{when:<20} {desc:<50} {task_type}")
        except:
            pass
    
    if not found:
        print("No scheduled tasks.")

def schedule_task(task, datetime_str, task_type="task"):
    """Schedule a new task."""
    schedule = load_schedule()
    
    entry = {
        "task": task,
        "datetime": datetime_str,
        "type": task_type,
        "created": datetime.now().isoformat(),
    }
    
    schedule.append(entry)
    save_schedule(schedule)
    print(f"Scheduled: {task} at {datetime_str}")

def global_search(query):
    """Search across MEMORY.md, daily notes, and files."""
    results = []
    query = query.lower()
    
    # Search MEMORY.md
    memory_path = "/home/node/clawd/MEMORY.md"
    if os.path.exists(memory_path):
        with open(memory_path, 'r') as f:
            content = f.read()
            if query in content.lower():
                results.append({
                    "file": "MEMORY.md",
                    "type": "long-term memory",
                    "path": memory_path
                })
    
    # Search daily notes
    today = datetime.now().strftime("%Y-%m-%d")
    daily_path = f"/home/node/clawd/memory/{today}.md"
    if os.path.exists(daily_path):
        with open(daily_path, 'r') as f:
            content = f.read()
            if query in content.lower():
                results.append({
                    "file": today,
                    "type": "daily notes",
                    "path": daily_path
                })
    
    # Search INTEGRATIONS.md
    integ_path = "/home/node/clawd/INTEGRATIONS.md"
    if os.path.exists(integ_path):
        with open(integ_path, 'r') as f:
            content = f.read()
            if query in content.lower():
                results.append({
                    "file": "INTEGRATIONS.md",
                    "type": "integrations",
                    "path": integ_path
                })
    
    # Search positions
    pos_path = "/home/node/clawd/positions.json"
    if os.path.exists(pos_path):
        with open(pos_path, 'r') as f:
            content = f.read()
            if query in content.lower():
                results.append({
                    "file": "positions.json",
                    "type": "positions",
                    "path": pos_path
                })
    
    if results:
        print(f"🔍 Search results for '{query}':")
        print(f"{'File':<30} {'Type':<20}")
        print("-" * 60)
        for r in results:
            print(f"{r['file']:<30} {r['type']:<20}")
        print(f"\nSearch these files for: {query}")
    else:
        print(f"No results found for '{query}'")

def show_help():
    """Show available commands."""
    print("""
Mission Control Dashboard

Usage: mission-control <command> [args]

Commands:
  feed                    Show recent activity feed
  log <action>            Log a new action
  calendar [days]         Show calendar (default: 7 days)
  schedule <task> <time>  Schedule a task (ISO format)
  search <query>          Search all files
  help                    Show this help

Examples:
  mission-control feed
  mission-control log "Posted to Moltbook"
  mission-control calendar 14
  mission-control search "Polymarket"
  mission-control schedule "Check positions" "2026-02-07T10:00:00Z"
""")

def main():
    """CLI entry point."""
    if len(sys.argv) < 2:
        show_help()
        sys.exit(1)
    
    command = sys.argv[1].lower()
    
    if command == "help" or command == "--help":
        show_help()
    elif command == "feed":
        limit = int(sys.argv[2]) if len(sys.argv) > 2 else 20
        show_feed(limit)
    elif command == "log":
        if len(sys.argv) < 3:
            print("Usage: mission-control log <action>")
            sys.exit(1)
        action = sys.argv[2]
        details = json.loads(sys.argv[3]) if len(sys.argv) > 3 else None
        log_action(action, details)
    elif command == "calendar" or command == "cal":
        days = int(sys.argv[2]) if len(sys.argv) > 2 else 7
        show_calendar(days)
    elif command == "schedule":
        if len(sys.argv) < 4:
            print("Usage: mission-control schedule <task> <datetime> [type]")
            sys.exit(1)
        task = sys.argv[2]
        datetime_str = sys.argv[3]
        task_type = sys.argv[4] if len(sys.argv) > 4 else "task"
        schedule_task(task, datetime_str, task_type)
    elif command == "search":
        if len(sys.argv) < 3:
            print("Usage: mission-control search <query>")
            sys.exit(1)
        query = sys.argv[2]
        global_search(query)
    else:
        print(f"Unknown command: {command}")
        show_help()
        sys.exit(1)

if __name__ == "__main__":
    main()
