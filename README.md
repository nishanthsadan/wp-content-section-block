# Content Section Block

A custom WordPress Gutenberg block for reusable content sections — built entirely with core WordPress APIs, no page-builder dependency required.

---

## Features

| Feature                | Detail                                                                                |
|------------------------|---------------------------------------------------------------------------------------|
| **Editable fields**    | Heading (h2), description (rich text), CTA text + URL                                 |
| **Two layouts**        | Text-left / Text-right — toggled via Inspector sidebar                                |
| **Server-side render** | One PHP template drives both editor preview and frontend                              |
| **Card repeater**      | Unlimited draggable `content-card` InnerBlocks (with icon, title, content sections)   |
| **Accessibility**      | Semantic HTML, ARIA labels, CTA                                                       |
| **Block supports**     | Align (wide/full), background/text colour, spacing, typography, anchor                |
| **Asset scoping**      | Editor JS/CSS and frontend CSS loaded separately via `block.json` handles             |

---

## Requirements

- **WordPress** 6.3 or higher
- **PHP** 8.0 or higher

---

## Quick Start

### 1. Install

```bash
# Copy or clone the plugin into your plugins directory
cp -r content-section-block /path/to/wp-content/plugins/
```

### 2. Activate

Go to **WordPress Admin → Plugins → Installed Plugins** and activate **Content Section Block**.


---

## Using the Block

1. Open the block inserter in any post/page (`+` button or `/` command).
2. Search for **"Content Section"** and insert it.
3. Use the **Inspector sidebar** (right panel) to:
   - Set heading, description, CTA text, and CTA URL.
   - Toggle between **Text-left** and **Text-right** layout.
   - Choose a background colour.
4. Add, reorder, or delete **Content Card** children directly on the canvas (Can update icon, title and content).

---

## Architecture

### Shared render strategy (PHP SSR)

Both the editor preview and the frontend HTML are produced by the **same PHP `render_callback`**. This is the single most impactful decision in the plugin:

- **Zero template drift.** There is no risk of the JS Edit component diverging from what users see on the frontend — they are literally the same function.
- `ServerSideRender` in the Edit component calls the WP REST API (`/wp/v2/block-renderer/{name}`) with current attributes and renders the PHP output inside the editor canvas.
- The `save()` function returns `null` for the outer wrapper (standard SSR pattern). `InnerBlocks.Content` is still returned from `save()` so WordPress persists card blocks to `post_content`.

### Block registration via `block.json`

`register_block_type()` accepts a path to a directory containing `block.json`. WordPress reads the JSON and:
- Automatically registers all declared scripts and styles as named handles.
- Conditionally enqueues editor scripts only on `enqueue_block_editor_assets` and frontend styles only when the block is present in post content — **no manual `wp_enqueue_script()` needed**.
- Generates block type metadata used by the REST API for SSR validation.

### InnerBlocks for the card repeater

Rather than a custom repeater field (complex to implement, poor UX), we use **InnerBlocks** restricted to the `content-section-block/content-card` block type. This gives:

- Drag-to-reorder via the standard block toolbar.
- Individual card selection and keyboard navigation.
- Clean serialisation in `post_content` alongside the parent.
- Accessibility for free (WP core manages focus management).

The `parent` constraint in `content-card/block.json` ensures cards cannot be inserted outside a Content Section, keeping the block API clean.

---

## License

GPL-2.0-or-later — see [https://www.gnu.org/licenses/gpl-2.0.html](https://www.gnu.org/licenses/gpl-2.0.html)
