// Opens an album's window when its cover is chosen in the Archive gallery.
// Each album has its own address (/archive/#album-...), so it can be linked to and Back closes it.
(function () {
  function current() {
    return location.hash.indexOf('#album-') === 0 ? document.getElementById(location.hash.slice(1)) : null;
  }
  function sync() {
    var album = current();
    document.querySelectorAll('dialog.window[open]').forEach(function (d) { if (d !== album) d.close(); });
    if (album && !album.open) album.showModal();
  }
  document.querySelectorAll('a.album').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      history.pushState({ album: true }, '', a.getAttribute('href'));
      sync();
    });
  });
  document.querySelectorAll('dialog.window').forEach(function (d) {
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    d.addEventListener('close', function () {
      if (d.open || current() !== d) return;
      if (history.state && history.state.album) history.back();
      else history.replaceState(null, '', location.pathname + location.search);
    });
  });
  addEventListener('popstate', sync);
  sync();
})();