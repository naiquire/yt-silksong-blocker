function spoilerSilksong() {
  const videoContainers = document.querySelectorAll(
    "ytd-rich-item-renderer, ytd-video-renderer, ytd-grid-video-renderer, ytd-compact-video-renderer"
  );

  videoContainers.forEach(video => {
    if (video.classList.contains("silksong-hidden")) return;

    const text = video.innerText.toLowerCase();
    if (text.includes("silksong")) {
      video.classList.add("silksong-hidden");

      const placeholder = document.createElement("div");
      placeholder.className = "silksong-placeholder";
      placeholder.innerText = "🚫 Silksong video hidden";

      video.innerHTML = "";
      video.appendChild(placeholder);
    }
  });
}

spoilerSilksong();

const observer = new MutationObserver(spoilerSilksong);
observer.observe(document.body, { childList: true, subtree: true });
