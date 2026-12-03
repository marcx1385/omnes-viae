(function () {
  function isHomeUrl(url) {
    if (!url) return false;

    const pathname = new URL(url, window.location.href).pathname;
    return pathname === "/" || pathname.endsWith("/index.html");
  }

  function skipForInternalNavigation(event, otherUrl) {
    if (!event.viewTransition) return;

    if (!isHomeUrl(window.location.href) && !isHomeUrl(otherUrl)) {
      event.viewTransition.skipTransition();
    }
  }

  window.addEventListener("pageswap", (event) => {
    const activation = event.activation;
    const destinationUrl =
      activation && activation.entry ? activation.entry.url : null;
    skipForInternalNavigation(event, destinationUrl);
  });

  window.addEventListener("pagereveal", (event) => {
    const activation = window.navigation && window.navigation.activation;
    const sourceUrl =
      activation && activation.from ? activation.from.url : null;
    skipForInternalNavigation(event, sourceUrl);
  });
})();
