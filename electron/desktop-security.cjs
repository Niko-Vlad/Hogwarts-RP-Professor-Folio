function isSameOrigin(rawUrl, expectedOrigin) {
  try {
    return new URL(rawUrl).origin === expectedOrigin;
  } catch {
    return false;
  }
}

function isTrustedDesktopEvent(event, win, expectedOrigin) {
  return Boolean(win && !win.isDestroyed() && event.sender === win.webContents &&
    event.senderFrame === win.webContents.mainFrame &&
    isSameOrigin(event.senderFrame?.url, expectedOrigin));
}

function getExternalWebUrl(rawUrl) {
  try {
    const url = new URL(rawUrl);
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href;
  } catch {
    // Ignore malformed links.
  }
  return null;
}

module.exports = { isSameOrigin, isTrustedDesktopEvent, getExternalWebUrl };
