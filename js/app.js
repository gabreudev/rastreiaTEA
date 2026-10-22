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

  // Listen to YouTube postMessage events to auto-detect video playback
  window.addEventListener("message", (event) => {
    try {
      if (typeof event.data === "string") {
        const data = JSON.parse(event.data);
        if (data.event === "infoDelivery" && data.info) {
          // playerState: 1 is PLAYING, 2 is PAUSED, 3 is BUFFERING
          if (data.info.playerState === 1 || data.info.playerState === 3) {
            Object.keys(COURSE_DATA.videos).forEach((vidId) => {
              const iframe = document.getElementById(`iframe-${vidId}`);
              if (iframe && iframe.contentWindow === event.source) {
                const user = window.authAndCourseState.getCurrentUser();
                if (user) {
                  const subtopicId = user.progress.currentSubtopicId;
                  window.courseUI.handleManualVideoConfirmation(vidId, subtopicId);
                }
              }
            });
          }
        }
      }
    } catch (e) {
      // Non-json postMessage, safely ignore
    }
  });
});
