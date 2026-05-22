> 🤖 **This extension was developed with the assistance of Claude (Anthropic AI).** The code, selectors, and debugging process were produced through a collaborative conversation with an AI assistant.

---

# Outlook Emoji Reaction Blocker

A Chrome extension that removes the emoji reaction button from Outlook Web — the one that sits right next to the Reply button and has ruined more than a few professional email threads.

## The Problem

Microsoft Outlook Web shows a floating emoji reaction button when you hover over an email. It opens a picker with reactions like 👍 ❤️ 😂. The problem: it sits **right next to the Reply button**. If your mouse passes over it on the way to clicking Reply, the picker opens — and if you're not paying attention, you send an accidental emoji reaction to your boss, a client, or your entire team.

This extension makes that button disappear entirely.

## Features

- Hides the Reactions button using both CSS injection and DOM removal (belt-and-suspenders)
- Works on both the legacy Outlook Web UI and the newer Fluent UI (`outlook.cloud.microsoft`)
- Monitors dynamically rendered content — the button is removed even when it only appears on hover
- Future-proofed with `aria-label` substring matching, so it survives Microsoft's class name reshuffles
- Zero permissions required — no access to your email content, no network requests, no data collection

## Supported URLs

| Domain | Status |
|---|---|
| `outlook.cloud.microsoft` | ✅ Confirmed working |
| `outlook.office.com` | ✅ Supported |
| `outlook.office365.com` | ✅ Supported |
| `outlook.live.com` | ✅ Supported |
| `*.outlook.com` | ✅ Supported |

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
