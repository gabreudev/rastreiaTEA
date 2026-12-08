/**
 * RastreiaTEA - Aplicação Principal e Inicialização
 */

document.addEventListener("DOMContentLoaded", () => {
  // Initialize UI
  if (window.courseUI) {
    window.courseUI.init();
  }

  // Alternância de Tamanho de Fonte para Acessibilidade
  const btnFont = document.getElementById("btn-toggle-font");
  if (btnFont) {
    btnFont.addEventListener("click", () => {
      document.body.classList.toggle("font-large");
      const isLarge = document.body.classList.contains("font-large");
      window.courseUI.showToast(isLarge ? "Fonte aumentada para melhor leitura." : "Tamanho de fonte padrão restaurado.");
    });
  }

  // 1. Monitoramento ativo contínuo de clique em qualquer iframe do YouTube (detecta o 1º, 2º e demais vídeos instantaneamente)
  setInterval(() => {
    const activeEl = document.activeElement;
    if (activeEl && activeEl.tagName === "IFRAME" && activeEl.id && activeEl.id.startsWith("iframe-")) {
      const videoId = activeEl.id.replace("iframe-", "");
      if (window.authAndCourseState && !window.authAndCourseState.isVideoOpened(videoId)) {
        const user = window.authAndCourseState.getCurrentUser();
        if (user && window.courseUI) {
          const subtopicId = user.progress.currentSubtopicId;
          window.courseUI.handleManualVideoConfirmation(videoId, subtopicId, "play");
        }
      }
    }
  }, 150);

  // 2. Detecção de clique no player incorporado do YouTube (window blur com mouse sobre o iframe)
  window.addEventListener("blur", () => {
    if (window.courseUI && window.courseUI.activeHoveredVideo) {
      const { videoId, subtopicId } = window.courseUI.activeHoveredVideo;
      window.courseUI.handleManualVideoConfirmation(videoId, subtopicId, "play");
    }
  });

  // 3. Suporte a clique e toque em dispositivos móveis no wrapper do vídeo
  document.addEventListener("pointerdown", (e) => {
    const frameBox = e.target.closest(".video-frame-box");
    if (frameBox) {
      const iframe = frameBox.querySelector("iframe");
      if (iframe && iframe.id && iframe.id.startsWith("iframe-")) {
        const videoId = iframe.id.replace("iframe-", "");
        const user = window.authAndCourseState ? window.authAndCourseState.getCurrentUser() : null;
        if (user && window.courseUI) {
          window.courseUI.handleManualVideoConfirmation(videoId, user.progress.currentSubtopicId, "play");
        }
      }
    }
  });

  // 4. Escuta eventos postMessage da API do YouTube para detecção de reprodução
  window.addEventListener("message", (event) => {
    try {
      let data = event.data;
      if (typeof data === "string") {
        data = JSON.parse(data);
      }
      if (data && data.event === "infoDelivery" && data.info) {
        // playerState: 1 é PLAYING, 3 é BUFFERING
        if (data.info.playerState === 1 || data.info.playerState === 3) {
          Object.keys(COURSE_DATA.videos).forEach((vidId) => {
            const iframe = document.getElementById(`iframe-${vidId}`);
            if (iframe && (iframe.contentWindow === event.source || (data.id && data.id === vidId))) {
              const user = window.authAndCourseState ? window.authAndCourseState.getCurrentUser() : null;
              if (user && window.courseUI) {
                const subtopicId = user.progress.currentSubtopicId;
                window.courseUI.handleManualVideoConfirmation(vidId, subtopicId, "play");
              }
            }
          });
        }
      }
    } catch (e) {
      // Ignora mensagens que não sejam JSON da API
    }
  });
});
