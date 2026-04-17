let playerEl = null;

function ensurePlayerExists({
  onSpeakText,
  onTogglePauseResume,
  onStopSpeech,
  onSpeedChange,
  getCurrentText,
  getCurrentRate,
}) {
  if (playerEl) return;

  playerEl = document.createElement("div");
  playerEl.style.position = "fixed";
  playerEl.style.bottom = "20px";
  playerEl.style.right = "20px";
  playerEl.style.width = "260px";
  playerEl.style.background = "white";
  playerEl.style.padding = "14px";
  playerEl.style.borderRadius = "22px";
  playerEl.style.boxShadow = "0 8px 24px rgba(0,0,0,0.15)";
  playerEl.style.zIndex = "999999";
  playerEl.style.display = "flex";
  playerEl.style.flexDirection = "column";
  playerEl.style.gap = "14px";
  playerEl.style.fontFamily = "Arial, sans-serif";
  playerEl.style.position = "fixed"; // already there
  playerEl.style.overflow = "hidden";

  const accent = "#CDB4FF";
  const accentDark = "#B79CFF";
  const accentLight = "#F3EEFF";

  const speedSection = document.createElement("div");
  speedSection.style.display = "flex";
  speedSection.style.flexDirection = "column";
  speedSection.style.gap = "8px";

  const speedLabel = document.createElement("div");
  speedLabel.textContent = "Speed";
  speedLabel.style.fontSize = "13px";
  speedLabel.style.fontWeight = "600";
  speedLabel.style.color = "#5B5470";

  const speedRow = document.createElement("div");
  speedRow.style.display = "flex";
  speedRow.style.gap = "8px";
  speedRow.style.flexWrap = "wrap";

  const speeds = [1, 1.5, 2, 3, 4];

  speeds.forEach((speed) => {
    const speedBtn = document.createElement("button");
    speedBtn.textContent = `${speed}x`;

    speedBtn.style.border = "none";
    speedBtn.style.borderRadius = "999px";
    speedBtn.style.padding = "8px 12px";
    speedBtn.style.cursor = "pointer";
    speedBtn.style.fontSize = "13px";
    speedBtn.style.fontWeight = "600";
    speedBtn.style.background = speed === getCurrentRate() ? accent : accentLight;
    speedBtn.style.color = "#4B3F72";

    speedBtn.addEventListener("click", () => {
      onSpeedChange(speed);

      Array.from(speedRow.children).forEach((child) => {
        child.style.background = accentLight;
      });
      speedBtn.style.background = accent;

    });

    speedRow.appendChild(speedBtn);
  });

  speedSection.appendChild(speedLabel);
  speedSection.appendChild(speedRow);

  const controlsRow = document.createElement("div");
  controlsRow.style.display = "flex";
  controlsRow.style.justifyContent = "center";
  controlsRow.style.gap = "12px";

  const pauseBtn = document.createElement("button");
  pauseBtn.innerHTML = "⏸";
  pauseBtn.title = "Pause";
  pauseBtn.style.border = "none";
  pauseBtn.style.borderRadius = "999px";
  pauseBtn.style.padding = "10px 16px";
  pauseBtn.style.cursor = "pointer";
  pauseBtn.style.fontSize = "16px";
  pauseBtn.style.background = accentLight;
  pauseBtn.style.color = "#3E345D";

  function syncPauseBtn() {
    const paused = window.speechSynthesis.paused;
    pauseBtn.innerHTML = paused ? "▶" : "⏸";
    pauseBtn.title = paused ? "Resume" : "Pause";
  }

  window.__readAlongSyncPauseBtn = syncPauseBtn;

  pauseBtn.addEventListener("click", () => {
    onTogglePauseResume();
    syncPauseBtn();
  });

  const stopBtn = document.createElement("button");
  stopBtn.textContent = "Stop";
  stopBtn.style.border = "none";
  stopBtn.style.borderRadius = "999px";
  stopBtn.style.padding = "10px 14px";
  stopBtn.style.cursor = "pointer";
  stopBtn.style.fontSize = "13px";
  stopBtn.style.fontWeight = "600";
  stopBtn.style.background = accentLight;
  stopBtn.style.color = "#3E345D";
  stopBtn.addEventListener("click", onStopSpeech);

  [pauseBtn, stopBtn].forEach((btn) => {
    btn.addEventListener("mouseenter", () => {
      btn.style.background = accentDark;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.background = accentLight;
    });
  });

  controlsRow.appendChild(pauseBtn);
  controlsRow.appendChild(stopBtn);

  // close button 
  const closeBtn = document.createElement("div");
closeBtn.textContent = "✕";
closeBtn.style.position = "absolute";
closeBtn.style.top = "8px";
closeBtn.style.right = "10px";
closeBtn.style.cursor = "pointer";
closeBtn.style.fontSize = "14px";
closeBtn.style.color = "#888";
closeBtn.style.fontWeight = "bold";

closeBtn.addEventListener("mouseenter", () => {
  closeBtn.style.color = "#000";
});

closeBtn.addEventListener("mouseleave", () => {
  closeBtn.style.color = "#888";
});

closeBtn.addEventListener("click", () => {
    onStopSpeech(); // optional but recommended
    playerEl.remove();
    playerEl = null;
});

  playerEl.appendChild(speedSection);
  playerEl.appendChild(controlsRow);
  playerEl.appendChild(closeBtn);

  document.body.appendChild(playerEl);
}