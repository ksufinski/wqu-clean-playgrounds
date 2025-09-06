# WQU Playground Cleaner

A Chrome extension that toggles the visibility of UI elements to create a cleaner workspace.

## Features

- Single-click toggle to hide/show UI elements
- Targets specific CSS selectors:
  - `.playground-header`
  - `.navbar-container`
  - `.ant-layout-sider`
- Visual feedback when elements are toggled
- Works on any website containing these elements

## Installation

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable **Developer mode** (toggle in top right corner)
4. Click **Load unpacked**
5. Select the extension directory
6. The extension icon will appear in your toolbar

## Usage

1. Navigate to any page with the target elements
2. Click the extension icon in the toolbar
3. Click **Toggle UI Elements** button
4. Elements will be hidden/shown instantly
5. Status message confirms the action

## Files

- `manifest.json` - Extension configuration
- `popup.html` - Extension popup interface
- `popup.js` - Popup button functionality
- `popup.css` - Popup styling
- `content.js` - Script that manipulates page elements
- `icon*.png` - Extension icons (placeholders - replace with actual icons)

## Customization

To modify which elements are hidden, edit the `SELECTORS` array in `content.js`:

```javascript
const SELECTORS = [
  '.playground-header',
  '.navbar-container',
  '.ant-layout-sider',
  // Add more selectors here
];
```

## Notes

- Icons are placeholder files - replace with actual PNG images:
  - `icon16.png` - 16x16 pixels
  - `icon48.png` - 48x48 pixels  
  - `icon128.png` - 128x128 pixels
- Extension works on all URLs (modify `manifest.json` to restrict)
- Hidden state is not persistent between page reloads