# Delete Button with Confirmation Popup (Dark Theme)

A simple delete button with an "Are you sure?" confirmation popup, built with plain HTML, CSS, and beginner-friendly JavaScript — no frameworks, no dependencies. Styled with a dark theme and a green "pro" style confirmation box.

## Demo

Open `index.html` in any browser to try it.

## Features

- 🗑️ Delete button that opens a confirmation popup before doing anything
- ✅ "Yes, Delete" / "Cancel" options — nothing is deleted by accident
- 🎬 Smooth fade + scale animation when the popup opens and closes
- 🎬 Smooth fade + shrink animation when the item is actually deleted
- 🌙 Dark theme background and item card
- 💚 Green "pro" style confirmation popup
- 🧠 Beginner-friendly JavaScript — simple `function () {}` syntax, plain `getElementById`, easy to read and modify

## File Structure

```
delete-simple-demo/
├── index.html    # Markup: item box + confirmation popup
├── style.css     # Dark theme + green popup styling and animations
├── script.js     # Show/hide popup logic and delete logic
└── README.md     # This file
```

## How It Works

1. Click **Delete** → the popup fades and scales into view.
2. Click **Cancel** → the popup fades back out, nothing else happens.
3. Click **Yes, Delete** →
   - the popup fades out
   - the item fades and shrinks (CSS animation)
   - after the animation finishes, the item is removed from the page completely

## Code Overview

**script.js** does four simple things:

```js
deleteBtn  -> click -> show the popup
noBtn      -> click -> hide the popup
yesBtn     -> click -> hide the popup, then fade out and remove the item
```

No loops, no data attributes, no advanced JavaScript — just event listeners and `classList.add()` / `classList.remove()`.

## Customizing

- **Change colors:** edit the `background`, `border`, and `color` values in `style.css`.
- **Change popup text:** edit the `<h3>` and `<p>` inside `#overlay` in `index.html`.
- **Change animation speed:** edit the `transition` durations in `style.css` (and match the `setTimeout` delay in `script.js` if you change the item's fade-out time).
- **Add more items:** this beginner version handles a single item. To support multiple items, each item needs its own delete button connected by matching IDs (or `data-*` attributes) — ask if you'd like help extending it.

## License

Free to use and modify for personal or commercial projects.
