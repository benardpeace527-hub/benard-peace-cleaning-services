const installBanner = document.querySelector("#install-banner");
const installButton = document.querySelector("#install-button");
const dismissButton = document.querySelector("#dismiss-install");
let installPrompt;

document.querySelector("#year").textContent = new Date().getFullYear();

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  if (!sessionStorage.getItem("install-dismissed")) {
    installBanner.hidden = false;
  }
});

installButton.addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installBanner.hidden = true;
});

dismissButton.addEventListener("click", () => {
  sessionStorage.setItem("install-dismissed", "true");
  installBanner.hidden = true;
});

window.addEventListener("appinstalled", () => {
  installBanner.hidden = true;
  installPrompt = null;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("Service worker registration failed:", error);
    });
  });
}
