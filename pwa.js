"use strict";

// CORTEX — подключает работу без интернета. Подключать САМЫМ ПОСЛЕДНИМ.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
