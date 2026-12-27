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

document.querySelector("#feedback-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const rating = Number(formData.get("rating"));
  const message = String(formData.get("message")).trim();
  const stars = "★".repeat(rating);
  const text = `Hello Benard, I'd like to share feedback about your cleaning service.\n\nRating: ${stars} (${rating}/5)\n\n${message}`;
  window.open(`https://wa.me/254757348122?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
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
