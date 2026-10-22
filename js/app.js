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

  // Detecção de clique no player incorporado do YouTube (window blur com mouse sobre o iframe)
  window.addEventListener("blur", () => {
    if (window.courseUI && window.courseUI.activeHoveredVideo) {
      const { videoId, subtopicId } = window.courseUI.activeHoveredVideo;
      window.courseUI.handleManualVideoConfirmation(videoId, subtopicId, "play");
    }
  });

  // Escuta eventos postMessage da API do YouTube para detecção de reprodução
  window.addEventListener("message", (event) => {
    try {
      if (typeof event.data === "string") {
        const data = JSON.parse(event.data);
        if (data.event === "infoDelivery" && data.info) {
          // playerState: 1 é PLAYING, 3 é BUFFERING
          if (data.info.playerState === 1 || data.info.playerState === 3) {
            Object.keys(COURSE_DATA.videos).forEach((vidId) => {
              const iframe = document.getElementById(`iframe-${vidId}`);
              if (iframe && (iframe.contentWindow === event.source || (data.id && data.id === vidId))) {
                const user = window.authAndCourseState.getCurrentUser();
                if (user) {
                  const subtopicId = user.progress.currentSubtopicId;
                  window.courseUI.handleManualVideoConfirmation(vidId, subtopicId, "play");
                }
              }
            });
          }
        }
      }
    } catch (e) {
      // Ignora mensagens que não sejam JSON da API
    }
  });
});
