# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Bucket List** - A simple web application for recording and managing life goals.
- No build process needed; open `index.html` directly in a browser
- Data persists via LocalStorage (no backend required)
- Pure vanilla JavaScript (ES6+) without frameworks

---

## Quick Start

### Running the App

```bash
# Method 1: Open directly in browser
Open bucket-list-main/index.html in any modern browser

# Method 2: Live Server (VS Code)
Right-click index.html → "Open with Live Server"

# Method 3: Python local server
cd bucket-list-main
python -m http.server 8000
# Visit http://localhost:8000
```

---

## Architecture

### Two-Layer Design

The app uses a **clean separation of concerns**:

```
┌─────────────────────────────────────┐
│   UI Layer: js/app.js               │
│   - Renders components              │
│   - Handles user interactions       │
│   - Manages modal/filter state      │
└──────────────┬──────────────────────┘
               │ calls
               ↓
┌─────────────────────────────────────┐
│   Data Layer: js/storage.js         │
│   - LocalStorage persistence        │
│   - CRUD operations                 │
│   - Data validation/formatting      │
└─────────────────────────────────────┘
```

### Data Structure

All bucket items follow this schema:
```javascript
{
  id: "1730880000000",        // Unique ID (timestamp-based)
  title: "goal text",         // User-provided text
  completed: false,           // Boolean toggle
  createdAt: "2025-11-06",    // ISO date string
  completedAt: null           // ISO date (only when completed)
}
```

---

## Common Development Tasks

### Adding a New Feature

1. **If it's data-related**: Add method to `BucketStorage` object in `js/storage.js`
   - Must update/retrieve LocalStorage via `load()` and `save()`
   - Return success/failure boolean or data

2. **If it's UI-related**: Add method to `BucketListApp` class in `js/app.js`
   - Cache DOM elements in `cacheElements()` if needed
   - Bind events in `bindEvents()`
   - Update `render()` to display changes

3. **If it's styling**: Add CSS to `css/styles.css`
   - Use Tailwind classes in HTML where possible
   - Add custom animations/responsive rules here

### Adding a New Data Field

1. Update data structure in `storage.js` `addItem()` method
2. Update `createBucketItemHTML()` in `app.js` to display the field
3. Update edit modal logic if the field should be editable
4. Update `render()` if filtering/stats are affected

Example: To add a `priority` field:
```javascript
// In storage.js addItem()
const newItem = {
  id: Date.now().toString(),
  title: title.trim(),
  priority: 'medium',  // Add here
  completed: false,
  createdAt: new Date().toISOString(),
  completedAt: null
};
```

### Adding a New Filter Type

1. Add button to filter section in `index.html`
2. Update `handleFilter()` in `app.js` to set `this.currentFilter`
3. Update `getFilteredList()` in `storage.js` to handle new filter case

---

## Important Patterns

### Data Flow
User Action → Event Handler → Storage Operation → `render()` updates UI

### HTML Sanitization
Always use `escapeHtml()` when inserting user-provided text into HTML:
```javascript
this.escapeHtml(item.title)  // Prevents XSS attacks
```

### Modal Management
- Open: `openEditModal(id, currentTitle)` sets `editingId` and shows modal
- Close: `closeEditModal()` clears state and hides modal
- Save: `handleEditSubmit()` validates input before calling `BucketStorage`

### Real-time Stats
`updateStats()` calculates:
- `total`: all items count
- `completed`: count of `completed: true` items
- `progress`: total - completed
- `completionRate`: percentage (0-100)

These are displayed in the stats section and recalculated on every `render()`

---

## Key Files to Understand

| File | Purpose | Key Methods/Classes |
|------|---------|-------------------|
| `index.html` | UI structure & layout | Form, filter buttons, modal, stats display |
| `js/storage.js` | Data persistence | `BucketStorage` object with CRUD methods |
| `js/app.js` | UI logic & rendering | `BucketListApp` class with event handlers |
| `css/styles.css` | Custom styles | Animations, dark mode, responsive rules |

---

## Styling Approach

- **Primary**: Tailwind CSS (via CDN) for base styling
- **Supplementary**: `css/styles.css` for:
  - Custom animations (slideIn, fadeIn, scaleIn)
  - Filter button active states
  - Dark mode support (via `prefers-color-scheme`)
  - Mobile responsive adjustments

Color scheme:
- Primary: Blue (`#3b82f6`) - buttons, accents
- Success: Green (`#10b981`) - completed state
- Danger: Red - delete actions
- Background: Gray-50 (`#f9fafb`)

---

## Testing Locally

Since there's no test suite, manually test:

```javascript
// In browser console:
BucketStorage.load()          // View all items
BucketStorage.getStats()      // View current stats
localStorage.clear()          // Clear all data
```

---

## Browser Compatibility

Works in all modern browsers with LocalStorage support (Chrome, Firefox, Safari, Edge).

---

## Deployment Considerations

- No build process needed - just copy the `bucket-list-main/` folder
- Works as static site (can be hosted on any static host: GitHub Pages, Netlify, Vercel, etc.)
- HTTPS recommended if storing in production to comply with security best practices for LocalStorage

