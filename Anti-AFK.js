(() => {
  if (window.__antiAfk) { clearInterval(window.__antiAfk); }

  const INTERVAL_MS = 1 * 60 * 1000; // jumps once per min

  const press = (target) => {
    const opts = { key: " ", code: "Space", keyCode: 32, which: 32, bubbles: true, cancelable: true };
    target.dispatchEvent(new KeyboardEvent("keydown", opts));
    setTimeout(() => target.dispatchEvent(new KeyboardEvent("keyup", opts)), 100);
  };

  window.__antiAfk = setInterval(() => {
    const target = document.querySelector("canvas") || document.activeElement || document.body;
    press(target);
    console.log("Jump done at", new Date().toLocaleTimeString());
  }, INTERVAL_MS);

  console.log("Anti-AFK running. Command to stop: clearInterval(window.__antiAfk)");
})();
