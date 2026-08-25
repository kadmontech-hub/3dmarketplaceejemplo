(() => {
  const modal = document.getElementById('seedModal');
  const openButton = document.getElementById('openSeed');
  const closeButton = document.getElementById('closeSeed');
  const viewer = document.getElementById('seedModel');
  const viewerStage = document.getElementById('viewerStage');
  const fullscreenButton = document.getElementById('fullscreenViewer');
  const loading = document.getElementById('modelLoading');
  const progressBar = document.getElementById('progressBar');
  const progressText = document.getElementById('progressText');
  const loadingLabel = document.getElementById('loadingLabel');
  let lastFocused = null;
  let modelLoaded = false;

  function openModal() {
    lastFocused = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    closeButton.focus({ preventScroll: true });

    if (viewer && typeof viewer.dismissPoster === 'function') {
      // The model remains lazy until the detail view is requested.
      viewer.dismissPoster();
    }
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  openButton.addEventListener('click', openModal);
  closeButton.addEventListener('click', closeModal);
  modal.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeModal));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });

  if (viewer) {
    viewer.addEventListener('progress', (event) => {
      const raw = event && event.detail && Number.isFinite(event.detail.totalProgress)
        ? event.detail.totalProgress
        : 0;
      const percent = Math.max(0, Math.min(100, Math.round(raw * 100)));
      progressBar.style.width = `${percent}%`;
      progressText.textContent = `${percent}%`;
      if (percent > 2) loadingLabel.textContent = 'Cargando geometría y texturas…';
      if (percent > 70) loadingLabel.textContent = 'Preparando materiales…';
    });

    viewer.addEventListener('load', () => {
      modelLoaded = true;
      progressBar.style.width = '100%';
      progressText.textContent = '100%';
      loadingLabel.textContent = 'Semilla lista';
      window.setTimeout(() => loading.classList.add('is-hidden'), 260);
    });

    viewer.addEventListener('error', () => {
      loadingLabel.textContent = 'No se pudo cargar el modelo 3D';
      progressText.textContent = 'Revisá conexión y volvé a intentar';
      progressBar.style.width = '0%';
    });
  }

  fullscreenButton.addEventListener('click', async () => {
    try {
      if (!document.fullscreenElement && viewerStage.requestFullscreen) {
        await viewerStage.requestFullscreen();
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch (_) {
      // Fullscreen is an enhancement; the viewer remains fully usable without it.
    }
  });

  window.setTimeout(() => {
    if (!customElements.get('model-viewer') && !modelLoaded) {
      loadingLabel.textContent = 'El visor 3D no pudo iniciar';
      progressText.textContent = 'Verificá que el navegador tenga conexión a Internet';
    }
  }, 9000);
})();
