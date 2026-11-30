// Background event page (Firefox MV3 uses background.scripts, not a service worker).
// Kept tiny and self-contained: all it does is flip one flag.

// Alt+Shift+D (changeable in about:addons → ⚙ → Manage Extension Shortcuts) flips the master switch.
browser.commands.onCommand.addListener(async (command) => {
  if (command !== 'toggle-declutter') return;
  const { cud } = await browser.storage.sync.get('cud');
  const current = cud && typeof cud === 'object' ? cud : {};
  await browser.storage.sync.set({ cud: { ...current, off: !current.off } });
});
