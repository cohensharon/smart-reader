let currentText = "";
let currentRate = 1;
let currentUtterance = null;

console.log("!!!!!!!!!!!! CONTENT JS LOADED - fresh version");

function stopSpeech() {
    const synth = window.speechSynthesis;
    synth.cancel();
    console.log("stopped");
}

function togglePauseResume() {
    const synth = window.speechSynthesis;
  
    if (synth.speaking && !synth.paused) {
      synth.pause();
      console.log("paused");
    } else if (synth.paused) {
      synth.resume();
      
      console.log("resumed");
    }
}

function speakText(text, rate = currentRate) {
    // cancel old speech
    // create utterance
    // assign events
    // save current state
    // speak
    const synth = window.speechSynthesis;

    if (synth.speaking || synth.paused) {
        synth.cancel();
    }

    const utterThis = new SpeechSynthesisUtterance(text);
    utterThis.rate = rate; // rate between 0.1 to 10 
    
    currentRate = rate;
    currentText = text;
    currentUtterance = utterThis;

    utterThis.onstart = () => console.log("started");
    utterThis.onerror = (e) => {
        if (e.error !== "canceled") {
          console.error("speech error:", e.error, e);
        }
    };
    utterThis.onpause = () => {
        console.log("utterance paused");
        window.__readAlongSyncPauseBtn?.();
    };
    utterThis.onresume = () => {
        console.log("utterance resumed");
        window.__readAlongSyncPauseBtn?.();
    };
    utterThis.onend = () => {
        console.log("ended");
        window.__readAlongSyncPauseBtn?.();
    };

    ensurePlayerExists({
        onSpeakText: speakText,
        onTogglePauseResume: togglePauseResume,
        onStopSpeech: stopSpeech,
        onSpeedChange: (speed) => {
          currentRate = speed;
          if (currentText) {
            speakText(currentText, currentRate);
          }
        },
        getCurrentText: () => currentText,
        getCurrentRate: () => currentRate,
    });

    console.log("about to queue speech", { text, rate, speaking: synth.speaking, paused: synth.paused });

    synth.resume();
    synth.speak(utterThis);
}

chrome.runtime.onMessage.addListener((message) => {
    if (message.type !== "READ_SELECTION") return;
    console.log("READ_SELECTION received", message.selectedText);
    
    const text = message.selectedText?.trim();
    if (!text) return;

    console.log("!!!!!!!!!!!! CONTENT JS LOADED - speak1");

    speakText(text, currentRate);
  });

  document.addEventListener("keydown", (e) => {
    // trigger on space bar
    if (e.code !== "Space") return;

    // don't trigger if used is typing in input or textarea
    const active = document.activeElement;
    const isTyping = 
    active &&
        (active.tagName === "INPUT" ||
        active.tagName === "TEXTAREA" ||
        active.isContentEditable);
    
    if (isTyping) return;

    const synth = window.speechSynthesis;

    if (synth.speaking || synth.paused) {
        e.preventDefault();
    }

    togglePauseResume();
    window.__readAlongSyncPauseBtn?.();
  });