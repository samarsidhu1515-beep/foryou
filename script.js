/**
 * MASTER CONTENT CONFIGURATION
 * Edit text and file paths directly in this object.
 */
const siteContent = {
  recipientName: "Bhonduu",
  targetBirthday: "2026-08-17T00:00:00", // ISO Format YYYY-MM-DD
  
  scene01: {
    title: "Where It All Began",
    message: "OPENING_MESSAGE: Over a year ago, everything shifted quietly. Here's a brief look back at how our journey unfolded.",
    image: "assets/images/opening.jpg"
  },
  
  timeline: [
    {
      title: "MEMORY_01_TITLE",
      date: "MEMORY_01_DATE",
      text: "MEMORY_01_TEXT",
      image: "assets/images/timeline-1.jpg"
    },
    {
      title: "MEMORY_02_TITLE",
      date: "MEMORY_02_DATE",
      text: "MEMORY_02_TEXT",
      image: "assets/images/timeline-2.jpg"
    }
  ],
  
  interactiveCards: [
    {
      label: "Something I never told you",
      title: "A Hidden Thought",
      message: "CARD_01_FULL_MESSAGE: Write something deeply personal here that you haven't explicitly voiced before.",
      media: "assets/images/card-1.jpg"
    },
    {
      label: "A memory I still think about",
      title: "That One Day",
      message: "CARD_02_FULL_MESSAGE: Describe a specific shared moment that stands out vividly in your mind.",
      media: null
    },
    {
      label: "One thing I love about you",
      title: "Unspoken Admiration",
      message: "CARD_03_FULL_MESSAGE: Detail a habit or trait you adore about her.",
      media: null
    }
  ],
  
  memories: [
    {
      type: "photo",
      src: "assets/images/memory-1.jpg",
      title: "MEMORY_PHOTO_01_TITLE",
      text: "MEMORY_PHOTO_01_TEXT",
      date: "Optional Date"
    },
    {
      type: "video",
      src: "assets/videos/memory-video.mp4",
      title: "MEMORY_VIDEO_01_TITLE",
      text: "MEMORY_VIDEO_01_TEXT",
      date: "Optional Date"
    }
  ],
  
  pause: {
    title: "PAUSE_TITLE",
    message: "PAUSE_MESSAGE: Take a breath. This moment is just for you.",
    image: "assets/images/pause.jpg"
  },
  
  birthday: {
    revealTitle: "HAPPY BIRTHDAY, BHONDUU",
    message: "BIRTHDAY_MESSAGE: Wishing you a year full of happiness, peace, and shared laughter."
  },
  
  letter: {
    title: "For You, Bhonduu",
    paragraphs: [
      "LETTER_PARAGRAPH_01: As you read this, I hope you feel the depth of care behind every word.",
      "LETTER_PARAGRAPH_02: Looking back over our time together, I am grateful for the steady warmth you bring into my life.",
      "LETTER_PARAGRAPH_03: May this new year of your life bring clarity, joy, and peace.",
      "LETTER_PARAGRAPH_04: Happy Birthday."
    ],
    signature: "LETTER_SIGNATURE"
  },
  
  finalSignature: "YOUR_SIGNATURE"
};

/* ==========================================
   APP CONTROLLER & STATE ENGINE
   ========================================== */
document.addEventListener("DOMContentLoaded", () => {
  let currentScene = 0;
  let audioContextInitialized = false;
  
  const bgAudio = document.getElementById("bgAudio");
  const audioToggle = document.getElementById("audioToggle");
  const audioIcon = document.getElementById("audioIcon");
  const audioLabel = document.getElementById("audioLabel");
  
  // Volume levels per scene for subtle emotional dynamics
  const volumeMap = {
    0: 0.15, 1: 0.25, 2: 0.25, 3: 0.35,
    4: 0.35, 5: 0.15, 6: 0.45, 7: 0.60,
    8: 0.20, 9: 0.30, 10: 0.15
  };

  /* Populate Content from siteContent Architecture */
  function buildDynamicContent() {
    // Scene 01
    document.getElementById("s1-title").innerText = siteContent.scene01.title;
    document.getElementById("s1-message").innerText = siteContent.scene01.message;
    const s1Img = document.getElementById("s1-image");
    s1Img.src = siteContent.scene01.image;
    s1Img.onload = () => document.getElementById("s1-media-wrap").classList.add("loaded");

    // Timeline
    const timelineContainer = document.getElementById("timeline-container");
    siteContent.timeline.forEach(item => {
      const el = document.createElement("div");
      el.className = "timeline-item";
      el.innerHTML = `
        <span class="timeline-date">${item.date}</span>
        <h3 class="title-serif">${item.title}</h3>
        <p class="body-text">${item.text}</p>
        ${item.image ? `<img src="${item.image}" class="scene-img soft-shadow" loading="lazy" style="margin-top:10px; border-radius:8px;">` : ''}
      `;
      timelineContainer.appendChild(el);
    });

    // Cards (Scene 03)
    const cardsContainer = document.getElementById("cards-container");
    siteContent.interactiveCards.forEach((card, idx) => {
      const btn = document.createElement("div");
      btn.className = "card-item";
      btn.innerHTML = `<h3 class="title-serif" style="font-size:1.2rem;">${card.label}</h3>`;
      btn.addEventListener("click", () => openCardModal(idx));
      cardsContainer.appendChild(btn);
    });

    // Memories (Scene 04)
    const memoriesContainer = document.getElementById("memories-container");
    siteContent.memories.forEach(mem => {
      const card = document.createElement("div");
      card.className = "memory-card";
      if(mem.type === "photo") {
        card.innerHTML = `
          <img src="${mem.src}" class="scene-img" loading="lazy" alt="${mem.title}" style="border-radius:8px;">
          <h3 class="title-serif">${mem.title}</h3>
          <p class="body-text">${mem.text}</p>
        `;
      } else if(mem.type === "video") {
        card.innerHTML = `
          <video src="${mem.src}" class="scene-video" muted playsinline controls style="border-radius:8px; width:100%;"></video>
          <h3 class="title-serif">${mem.title}</h3>
          <p class="body-text">${mem.text}</p>
        `;
      }
      memoriesContainer.appendChild(card);
    });

    // Scene 05
    document.getElementById("s5-title").innerText = siteContent.pause.title;
    document.getElementById("s5-message").innerText = siteContent.pause.message;
    document.getElementById("s5-image").src = siteContent.pause.image;

    // Scene 07
    document.getElementById("s7-title").innerText = siteContent.birthday.revealTitle;
    document.getElementById("s7-message").innerText = siteContent.birthday.message;

    // Scene 09 Letter
    document.getElementById("s9-title").innerText = siteContent.letter.title;
    const letterBody = document.getElementById("letterBody");
    siteContent.letter.paragraphs.forEach(pText => {
      const p = document.createElement("p");
      p.innerText = pText;
      letterBody.appendChild(p);
    });
    document.getElementById("s9-signature").innerText = siteContent.letter.signature;

    // Scene 10
    document.getElementById("s10-signature").innerText = siteContent.finalSignature;
  }

  /* Navigation Engine */
  function goToScene(index) {
    const scenes = document.querySelectorAll(".scene");
    if(index < 0 || index >= scenes.length) return;

    scenes.forEach(s => s.classList.remove("active"));
    const target = document.getElementById(`scene-${index.toString().padStart(2, '0')}`);
    if(target) {
      target.classList.add("active");
      currentScene = index;
      target.scrollTop = 0;
      adjustAudioVolume(currentScene);
    }
  }

  // Bind Navigation Buttons
  document.addEventListener("click", (e) => {
    const nextBtn = e.target.closest("[data-next]");
    if(nextBtn) {
      const nextIdx = parseInt(nextBtn.getAttribute("data-next"), 10);
      goToScene(nextIdx);
    }
  });

  /* Modal System for Interactive Cards */
  const cardModal = document.getElementById("cardModal");
  function openCardModal(idx) {
    const data = siteContent.interactiveCards[idx];
    document.getElementById("modalTitle").innerText = data.title;
    document.getElementById("modalMessage").innerText = data.message;
    const mediaWrap = document.getElementById("modalMedia");
    mediaWrap.innerHTML = "";
    if(data.media) {
      mediaWrap.innerHTML = `<img src="${data.media}" class="scene-img" style="border-radius:8px; margin-top:10px;">`;
    }
    cardModal.classList.add("active");
  }

  document.getElementById("modalClose").addEventListener("click", () => {
    cardModal.classList.remove("active");
  });

  /* Audio Handling */
  function initAudio() {
    if(audioContextInitialized) return;
    bgAudio.volume = volumeMap[0];
    bgAudio.play().then(() => {
      audioToggle.style.display = "flex";
      audioContextInitialized = true;
    }).catch(() => {
      // Browsers blocking autoplay handled gracefully
      audioToggle.style.display = "flex";
    });
  }

  function adjustAudioVolume(sceneIdx) {
    if(!audioContextInitialized || bgAudio.paused) return;
    const targetVol = volumeMap[sceneIdx] || 0.2;
    // Smooth volume transition
    let currentVol = bgAudio.volume;
    const step = (targetVol - currentVol) / 10;
    let count = 0;
    const interval = setInterval(() => {
      count++;
      bgAudio.volume = Math.max(0, Math.min(1, bgAudio.volume + step));
      if(count >= 10) clearInterval(interval);
    }, 50);
  }

  audioToggle.addEventListener("click", () => {
    if(bgAudio.paused) {
      bgAudio.play();
      audioIcon.innerText = "♪";
      audioLabel.innerText = "Sound On";
    } else {
      bgAudio.pause();
      audioIcon.innerText = "✕";
      audioLabel.innerText = "Muted";
    }
  });

  document.getElementById("startBtn").addEventListener("click", () => {
    initAudio();
    goToScene(1);
  });

  document.getElementById("oneLastThingBtn").addEventListener("click", () => {
    goToScene(9);
  });

  /* Countdown System */
  function initCountdown() {
    const targetDate = new Date(siteContent.targetBirthday).getTime();
    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minsEl = document.getElementById("cd-mins");
    const secsEl = document.getElementById("cd-secs");
    const revealBtn = document.getElementById("countdownRevealBtn");
    const countdownSub = document.getElementById("countdown-sub");

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if(distance <= 0) {
        clearInterval(timer);
        daysEl.innerText = "00";
        hoursEl.innerText = "00";
        minsEl.innerText = "00";
        secsEl.innerText = "00";
        countdownSub.innerText = "Today is your day!";
        revealBtn.style.display = "inline-block";
        return;
      }

      const d = Math.floor(distance / (1000 * 60 * 60 * 24));
      const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((distance % (1000 * 60)) / 1000);

      daysEl.innerText = d.toString().padStart(2, '0');
      hoursEl.innerText = h.toString().padStart(2, '0');
      minsEl.innerText = m.toString().padStart(2, '0');
      secsEl.innerText = s.toString().padStart(2, '0');
    }, 1000);
  }

  /* Desktop Custom Cursor Dynamics */
  function initCursor() {
    const dot = document.getElementById("cursorDot");
    const ring = document.getElementById("cursorRing");
    if(window.matchMedia("(pointer: coarse)").matches) return;

    window.addEventListener("mousemove", (e) => {
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
    });

    document.querySelectorAll("button, .card-item").forEach(el => {
      el.addEventListener("mouseenter", () => {
        ring.style.width = "48px";
        ring.style.height = "48px";
      });
      el.addEventListener("mouseleave", () => {
        ring.style.width = "32px";
        ring.style.height = "32px";
      });
    });
  }

  /* Canvas Particle Canvas Effects */
  function initAmbientCanvas() {
    const canvas = document.getElementById("bgCanvas");
    const ctx = canvas.getContext("2d");
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = Array.from({ length: 25 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2 + 1,
      alpha: Math.random() * 0.4 + 0.1,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3
    }));

    function render() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => {
        p.x += p.dx;
        p.y += p.dy;

        if(p.x < 0) p.x = width;
        if(p.x > width) p.x = 0;
        if(p.y < 0) p.y = height;
        if(p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(197, 160, 137, ${p.alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(render);
    }
    render();
  }

  // Initialize
  buildDynamicContent();
  initCountdown();
  initCursor();
  initAmbientCanvas();
});