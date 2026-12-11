(() => {
  "use strict";

  const status = document.getElementById("updateStatus");

  if (window.TSFX) {
    window.TSFX.setVersion("iOS", "PRONTO PARA JOGAR");
  }

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", async () => {
      try {
        const registration = await navigator.serviceWorker.register("./sw.js");
        await registration.update();

        if (status) {
          status.textContent = "Jogo preparado. As atualizações são verificadas quando você está online.";
        }
      } catch (error) {
        console.warn("Não foi possível registrar o cache offline:", error);
        if (status) status.textContent = "O jogo continua disponível pelo botão JOGAR AGORA.";
      }
    });
  }
})();
