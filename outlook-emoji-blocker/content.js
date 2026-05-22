// Outlook Emoji Reaction Blocker
// Confirmed working URL: outlook.cloud.microsoft
// Confirmed selectors: .KmgcY wrapper, button[aria-label="Reactions"]

// ─── CSS INJECTION (primary) ─────────────────────────────────────────────────
const CSS_RULES = `
  /* New Fluent UI: wrapper div containing the Reactions button (confirmed) */
  .KmgcY { display: none !important; }

  /* New Fluent UI: Reactions button by aria-label (confirmed present) */
  button[aria-label="Reactions"],
  button[aria-label="reactions"] { display: none !important; }

  /* Substring match — survives label wording changes */
  button[aria-label*="Reaction"],
  button[aria-label*="eaction"] { display: none !important; }

  /* Legacy UI: entire reaction toolbar */
  .K5bxc[role="toolbar"] { display: none !important; }

  /* Legacy UI: individual emoji buttons */
  .hld7E,
  [id^="reaction-button"] { display: none !important; }
`;

const style = document.createElement('style');
style.id = 'outlook-emoji-blocker';
style.textContent = CSS_RULES;
(document.head || document.documentElement).appendChild(style);

// ─── DOM REMOVAL (secondary) ─────────────────────────────────────────────────
function removeEmojiButtons() {
  // Confirmed: KmgcY wrapper div
  document.querySelectorAll('.KmgcY').forEach(hideElement);

  // Confirmed: button with aria-label="Reactions"
  document.querySelectorAll('button[aria-label="Reactions"], button[aria-label="reactions"]').forEach(el => {
    hideElement(el.closest('.KmgcY') || el);
  });

  // Legacy UI
  document.querySelectorAll('.K5bxc[role="toolbar"], .hld7E, [id^="reaction-button"]').forEach(hideElement);

  // Future-proof: any button whose label contains "reaction"
  document.querySelectorAll('button[aria-label]').forEach(btn => {
    if (btn.getAttribute('aria-label').toLowerCase().includes('reaction')) {
      hideElement(btn.closest('.KmgcY') || btn);
    }
  });
}

function hideElement(el) {
  if (el && !el.dataset.emojiBlocked) {
    el.style.setProperty('display', 'none', 'important');
    el.dataset.emojiBlocked = 'true';
  }
}

removeEmojiButtons();
setTimeout(removeEmojiButtons, 500);
setTimeout(removeEmojiButtons, 1500);

const observer = new MutationObserver(() => {
  clearTimeout(observer._timer);
  observer._timer = setTimeout(removeEmojiButtons, 100);
});
observer.observe(document.body, { childList: true, subtree: true });

document.addEventListener('mouseover', (e) => {
  const row = e.target.closest('[role="row"], [role="option"], [role="listitem"], tr');
  if (row) {
    clearTimeout(document._emojiTimer);
    document._emojiTimer = setTimeout(removeEmojiButtons, 30);
  }
}, { passive: true });

console.log('[Outlook Emoji Blocker] Active on', location.hostname);
