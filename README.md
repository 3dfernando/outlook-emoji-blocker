> 🤖 **This extension was developed with the assistance of Claude (Anthropic AI).** The code, selectors, and debugging process were produced through a collaborative conversation with an AI assistant.

---

# Outlook Emoji Reaction Blocker

Picture this: You're going about your day, reading e-mails. You got an important e-mail from an important person and you're about to click on reply. While you're directing your mouse pointer towards the reply button, it hovers on the emoji menu which is right next to it. The menu opens ~200ms later, but by then your brain already sent the signal to your finger to click on the reply button. The menu opens in that meantime, showing emoji buttons that now sit on top of the reply button. Since you can't avoid clicking anymore, you now watch the 😂 emoji button being clicked, helplessly. Now you just sent some random emoji to some very important person (boss, program officer, colleague). And it can't even be undone. How can Microsoft suck so hard at UX design??

This is a Chrome extension that removes the emoji reaction button from Outlook Web to eliminate this pain.


## Installation

Chrome Web Store listing coming soon. For now, install manually:

1. Download this repository — click **Code → Download ZIP** and unzip it, or `git clone` it
2. Open Chrome and go to `chrome://extensions`
3. Enable **Developer mode** (toggle in the top-right corner)
4. Click **Load unpacked** and select the unzipped folder
5. Done — reload Outlook if it's already open

## How It Works

The extension injects a `<style>` tag into Outlook Web pages that sets `display: none !important` on the reaction button and its container. A MutationObserver watches for dynamically added elements (since Outlook is a single-page app), and a `mouseover` listener re-checks on email row hover since the button only renders when you hover an email.

**Selectors used (as of 2025–2026):**
- `.KmgcY` — wrapper div around the Reactions button (new Fluent UI)
- `button[aria-label="Reactions"]` — the button itself
- `button[aria-label*="eaction"]` — substring match for future-proofing
- `.K5bxc[role="toolbar"]` — legacy UI reaction toolbar
- `.hld7E`, `[id^="reaction-button"]` — legacy UI individual emoji buttons

## If It Stops Working

Microsoft updates Outlook Web regularly and occasionally renames CSS classes. If the button comes back:

1. Open Outlook Web, hover over an email to show the reaction button
2. Right-click the button → **Inspect**
3. Note the `aria-label`, `class`, or `id` on the element
4. [Open an issue](../../issues) with that information and it'll get patched

## Privacy

This extension:
- Requires **no permissions** beyond running on Outlook domains
- Reads **no email content**
- Makes **no network requests**
- Stores **no data**

It only hides a DOM element. That's it.

## License

MIT — do whatever you want with it.
