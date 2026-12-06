(() => {
  const button = document.getElementById('trailer-start');
  if (!button) return;
  button.addEventListener('click', () => {
    const player = document.createElement('iframe');
    player.src = 'https://www.youtube-nocookie.com/embed/cylcuhc7ghw?autoplay=1&playsinline=1&rel=0';
    player.title = 'RivenShifters — Official Cinematic Trailer';
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    document.getElementById('trailer-player').replaceChildren(player);
    player.focus();
  }, { once: true });
})();