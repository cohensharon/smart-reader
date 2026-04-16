let currentText = "";
let currentRate = 1;
let currentUtterance = null;

function debugLog(hypothesisId, location, message, data = {}) {
    // #region agent log
    fetch("http://127.0.0.1:7562/ingest/ea7c720b-82f4-4b4d-a36e-5c68a827e9c3", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-Debug-Session-Id": "8f981f",
        },
        body: JSON.stringify({
            sessionId: "8f981f",
            runId: "pre-fix",
            hypothesisId,
            location,
            message,
            data,
            timestamp: Date.now(),
        }),
    }).catch(() => {});
    // #endregion
}

function stopSpeech() {
    const synth = window.speechSynthesis;
    debugLog("H2", "content.js:30", "stopSpeech before cancel", {
        speaking: synth.speaking,
        paused: synth.paused,
        pending: synth.pending,
    });
    synth.cancel();
    console.log("stopped");
}

function togglePauseResume() {
    const synth = window.speechSynthesis;
    debugLog("H5", "content.js:39", "togglePauseResume invoked", {
        speaking: synth.speaking,
        paused: synth.paused,
        pending: synth.pending,
    });
  
    if (synth.speaking && !synth.paused) {
      synth.pause();
      debugLog("H5", "content.js:47", "togglePauseResume branch pause", {
          speaking: synth.speaking,
          paused: synth.paused,
          pending: synth.pending,
      });
      console.log("paused");
    } else if (synth.paused) {
      synth.resume();
      debugLog("H5", "content.js:55", "togglePauseResume branch resume", {
          speaking: synth.speaking,
          paused: synth.paused,
          pending: synth.pending,
      });
      console.log("resumed");
    } else {
      debugLog("H5", "content.js:62", "togglePauseResume no-op branch", {
          speaking: synth.speaking,
          paused: synth.paused,
          pending: synth.pending,
      });
    }
}

function speakText(text, rate = currentRate) {
    // cancel old speech
    // create utterance
    // assign events
    // save current state
    // speak
    const synth = window.speechSynthesis;
    debugLog("H1", "content.js:55", "speakText entry", {
        textLength: text?.length ?? 0,
        rate,
        speaking: synth.speaking,
        paused: synth.paused,
        pending: synth.pending,
    });

    if (synth.speaking || synth.paused) {
        debugLog("H1", "content.js:64", "canceling active speech before new utterance", {
            speaking: synth.speaking,
            paused: synth.paused,
            pending: synth.pending,
        });
        synth.cancel();
    }

    const utterThis = new SpeechSynthesisUtterance(text);
    utterThis.rate = rate; // rate between 0.1 to 10 
    
    currentRate = rate;
    currentText = text;
    currentUtterance = utterThis;

    utterThis.onstart = () => {
        debugLog("H3", "content.js:82", "utterance started", {
            speaking: synth.speaking,
            paused: synth.paused,
            pending: synth.pending,
        });
        console.log("started");
    };
    utterThis.onend = () => {
        debugLog("H3", "content.js:90", "utterance ended", {
            speaking: synth.speaking,
            paused: synth.paused,
            pending: synth.pending,
        });
        console.log("ended");
    };
    utterThis.onerror = (e) => {
        debugLog("H4", "content.js:98", "utterance error", {
            error: e.error,
            speaking: synth.speaking,
            paused: synth.paused,
            pending: synth.pending,
        });
        if (e.error !== "canceled") {
          console.error("speech error:", e.error, e);
        }
    };
    utterThis.onpause = () => {
        debugLog("H5", "content.js:117", "utterance onpause fired", {
            speaking: synth.speaking,
            paused: synth.paused,
            pending: synth.pending,
            visibility: document.visibilityState,
        });
        console.log("utterance paused");
    };
    utterThis.onresume = () => {
        debugLog("H5", "content.js:126", "utterance onresume fired", {
            speaking: synth.speaking,
            paused: synth.paused,
            pending: synth.pending,
            visibility: document.visibilityState,
        });
        console.log("utterance resumed");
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

    const voices = synth.getVoices();
    debugLog("H2", "content.js:122", "about to queue speech", {
        textLength: text?.length ?? 0,
        rate,
        voicesCount: voices.length,
        selectedVoice: utterThis.voice?.name || null,
        speaking: synth.speaking,
        paused: synth.paused,
        pending: synth.pending,
    });
    console.log("about to queue speech", { text, rate, speaking: synth.speaking, paused: synth.paused });

    setTimeout(() => {
        synth.resume();
        console.log("calling synth.speak");

        console.log("voices:", synth.getVoices().length);
        console.log("paused before speak:", synth.paused);
        console.log("speaking before speak:", synth.speaking);
        debugLog("H2", "content.js:138", "calling synth.speak", {
            voicesCount: synth.getVoices().length,
            speaking: synth.speaking,
            paused: synth.paused,
            pending: synth.pending,
            userActivationActive: navigator.userActivation?.isActive ?? null,
            userActivationHasBeenActive: navigator.userActivation?.hasBeenActive ?? null,
            visibility: document.visibilityState,
        });

        synth.speak(utterThis);
        debugLog("H3", "content.js:160", "after synth.speak", {
            speaking: synth.speaking,
            paused: synth.paused,
            pending: synth.pending,
            userActivationActive: navigator.userActivation?.isActive ?? null,
            userActivationHasBeenActive: navigator.userActivation?.hasBeenActive ?? null,
            visibility: document.visibilityState,
        });
      }, 150);
}

chrome.runtime.onMessage.addListener((message) => {
    if (message.type !== "READ_SELECTION") return;

    debugLog("H1", "content.js:149", "READ_SELECTION received", {
        hasText: Boolean(message.selectedText?.trim()),
        textLength: message.selectedText?.trim().length ?? 0,
    });
    console.log("READ_SELECTION received", message.selectedText);
    
    const text = message.selectedText?.trim();
    if (!text) return;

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
  });