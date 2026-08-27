# Delete Button

A small, self-contained delete button built with plain HTML, CSS, and JavaScript — no frameworks or dependencies. Clicking the button fades and slides the item out before removing it from the page.

## Demo

Open `index.html` in any browser to try it.

## Features

- Clean, minimal delete button with a hover and active (click) state
- Trash-can icon built with inline SVG (no icon library needed)
- Smooth fade-out + slide animation on delete
- Pure vanilla JavaScript — no build step, no libraries

## File Structure

```
delete-button-demo/
├── index.html    # Markup
├── style.css     # Styling and animations
├── script.js     # Delete logic
└── README.md     # This file
```

## How It Works

1. Each deletable item is wrapped in a `.item` div with a unique `id`.
2. Clicking the delete button calls `deleteItem(id)`.
3. The function adds a `.removing` class that triggers a CSS transition (fade + slide).
4. After the transition finishes (300ms), the element is removed from the DOM.

## Usage

To add more deletable items, copy this block and give it a new unique `id`:

```html
<div class="item" id="item2">
  <span>Another Item</span>
  <button class="delete-btn" onclick="deleteItem('item2')">
    <svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0l-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6"/></svg>
    Delete
  </button>
</div>
```

## License

Free to use and modify for personal or commercial projects.
