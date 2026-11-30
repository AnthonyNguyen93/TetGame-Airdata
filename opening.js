(() => {
  const opening = document.getElementById('openingMap');
  const sessionKey = 'airdata-opening-map-seen';

  opening.addEventListener('close', () => {
    try {
      sessionStorage.setItem(sessionKey, '1');
    } catch {
      // The game still works when the browser blocks storage.
    }
    document.getElementById('roll').focus({ preventScroll: true });
  });

  let hasSeenMap = false;
  try {
    hasSeenMap = sessionStorage.getItem(sessionKey) === '1';
  } catch {
    // Show the opening on this load if storage is unavailable.
  }

  if (!hasSeenMap) opening.showModal();
})();
