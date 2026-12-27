const installBanner = document.querySelector("#install-banner");
const installButton = document.querySelector("#install-button");
const dismissButton = document.querySelector("#dismiss-install");
let installPrompt;

document.querySelector("#year").textContent = new Date().getFullYear();

function showInstallBanner() {
  if (!sessionStorage.getItem("install-dismissed")) {
    installBanner.hidden = false;
  }
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
  installBanner.querySelector("span").textContent = "Keep Benard’s services close at hand.";
  installButton.textContent = "Install app";
  showInstallBanner();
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

document.querySelector("#quote-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const details = [
    `Service: ${formData.get("service")}`,
    `Items: ${String(formData.get("items")).trim()}`,
    formData.get("location") && `Area: ${String(formData.get("location")).trim()}`,
    formData.get("notes") && `Additional details: ${String(formData.get("notes")).trim()}`
  ].filter(Boolean).join("\n");
  const text = `Hello Benard, please send me a quote for your cleaning service.\n\n${details}`;
  window.open(`https://wa.me/254757348122?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
});

window.addEventListener("appinstalled", () => {
  installBanner.hidden = true;
  installPrompt = null;
});

const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent)
  || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isInstalled = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
if (isIos && !isInstalled) {
  installButton.hidden = true;
  installBanner.querySelector("span").textContent = "In Safari, tap Share, then Add to Home Screen to install.";
  showInstallBanner();
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("Service worker registration failed:", error);
    });
  });
}
