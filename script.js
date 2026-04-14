/* ============================================================
   script.js — Relentless Fitness Hub
   Handles: navbar, mobile menu, FAQ accordion, chat demo,
            consultation form, scroll reveal
============================================================ */

// ============================================================
// 1. NAVBAR — scroll class toggle
// ============================================================
(function () {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
})();


// ============================================================
// 2. MOBILE MENU — hamburger toggle
// ============================================================
(function () {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (!hamburger || !mobileMenu) return;

  // Toggle open/close
  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);

    // Animate hamburger lines into X
    const lines = hamburger.querySelectorAll('.hamburger-line');
    if (isOpen) {
      lines[0].style.transform = 'translateY(7px) rotate(45deg)';
      lines[1].style.opacity = '0';
      lines[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      lines[0].style.transform = '';
      lines[1].style.opacity = '';
      lines[2].style.transform = '';
    }
  });

  // Close menu when a nav link is clicked
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      const lines = hamburger.querySelectorAll('.hamburger-line');
      lines[0].style.transform = '';
      lines[1].style.opacity = '';
      lines[2].style.transform = '';
    });
  });
})();


// ============================================================
// 3. FAQ ACCORDION
// ============================================================
(function () {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const answer = item.querySelector('.faq-answer');
    if (!trigger || !answer) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all others
      faqItems.forEach(other => {
        if (other !== item) {
          other.classList.remove('open');
          const otherAnswer = other.querySelector('.faq-answer');
          const otherTrigger = other.querySelector('.faq-trigger');
          if (otherAnswer) otherAnswer.classList.remove('open');
          if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current
      if (isOpen) {
        item.classList.remove('open');
        answer.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('open');
        answer.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();


// ============================================================
// 4. AI CHAT DEMO
// ============================================================
(function () {
  const chatMessages = document.getElementById('chat-messages');
  const chatInput = document.getElementById('chat-input');
  const chatSend = document.getElementById('chat-send');
  const quickReplies = document.querySelectorAll('.quick-reply');

  if (!chatMessages || !chatInput || !chatSend) return;

  // --- Demo response bank ---
  const responses = {
    default: [
        "I’m not fully sure about that yet. You can ask me about trial sessions, pricing, personal training, beginner support, facilities, or our Depok location.",
        "I may not have that exact answer yet, but I can help with memberships, studio classes, trainer options, gym rules, and trial sessions.",
        "Try asking about pricing, schedule, trainer options, facilities, or how to get started."
      ],
    keywords: {
      start: "A good place to start is with a free consultation or a 1-day trial session. That way, you can understand the gym environment, discuss your goal, and choose the plan that fits you best.",
      trial: "The 1-day trial is a great option for first-timers. For Rp50.000, you get full gym access for the day and a brief introduction to the space before deciding on a membership.",
      "fat loss": "Fat loss is one of the most common goals here. The key is consistent training and a calorie deficit. Our PT program includes structured training and practical nutrition guidance to help you lose fat in a sustainable way.",
      weight: "Weight management is about consistent habits, smart training, and realistic nutrition. We help members build a routine that is sustainable and easier to maintain long term.",
      muscle: "Muscle building takes consistency, progressive strength training, and enough recovery. Our trainers can help you follow a structured plan that supports muscle gain safely and effectively.",
      price: "Our current pricing is: Basic Gym Access Rp250K/month, Gym + Class Rp400K/month, PT Package 8 Sessions Rp1.5M, and 1-Day Trial Rp50K.",
      pricing: "Our current pricing is: Basic Gym Access Rp250K/month, Gym + Class Rp400K/month, PT Package 8 Sessions Rp1.5M, and 1-Day Trial Rp50K.",
      class: "We offer studio classes with limited capacity so instructors can pay closer attention to each participant. Class access is included in the Gym + Class package.",
      nutrition: "Nutrition support is included in our PT program. The guidance focuses on practical, sustainable eating habits that match your goal, whether that is fat loss, muscle gain, or general fitness.",
      beginner: "Yes, Relentless Fitness Hub is designed to feel beginner-friendly and less intimidating than a typical crowded gym. Our environment is respectful, supportive, and focused on progress.",
      schedule: "We are open Monday–Friday 06:00–22:00, Saturday 07:00–20:00, and Sunday 08:00–18:00.",
      location: "We are located in Depok, Indonesia. Please contact us on WhatsApp at 089512565802 and we can share the exact address and directions.",
      hello: "Hey! 👋 I’m the Relentless AI assistant. You can ask me about trial sessions, pricing, personal training, beginner support, classes, or our Depok location.",
      hi: "Hi there! 👋 I’m here to help with trial sessions, pricing, personal training, classes, and general gym information."
    }
  };

  // --- Top user intents for chat guidance and future expansion ---
  const topIntents = [
  { key: "trial", label: "Trial Session", description: "Questions about trying the gym before signing up." },
  { key: "pricing", label: "Pricing", description: "Questions about membership prices, package costs, and trial fees." },
  { key: "beginner", label: "Beginner Support", description: "Questions from first-time gym users or beginners." },
  { key: "personal_training", label: "Personal Training", description: "Questions about PT, trainer options, and coaching support." },
  { key: "location", label: "Location", description: "Questions about where the gym is located and how to find it." },
  { key: "schedule", label: "Schedule", description: "Questions about opening hours and gym availability." },
  { key: "facilities", label: "Facilities", description: "Questions about cleanliness, lockers, showers, parking, and equipment." }
];

  // helper function
    function normalizeText(text) {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s]/g, " ")
      .replace(/\s+/g, " ");
  }

  // suitability assessment engine
  function scoreFaqMatch(userMessage, faqItem) {
  const normalizedMessage = normalizeText(userMessage);

  const stopWords = [
    "what", "your", "have", "with", "this", "that", "from", "about",
    "will", "does", "doesnt", "dont", "can", "how", "when", "where",
    "which", "should", "would", "could", "there", "them", "they",
    "into", "just", "than", "then", "you", "are", "for", "and", "the",
    "why", "who", "is", "do", "to", "on", "of", "it", "i"
  ];

  const messageWords = normalizedMessage
    .split(" ")
    .filter((word) => word.length >= 3 && !stopWords.includes(word));

  const questionText = normalizeText(faqItem.question);
  const answerText = normalizeText(faqItem.answer);
  const keywordsText = normalizeText((faqItem.keywords || []).join(" "));

  let score = 0;

  messageWords.forEach((word) => {
    if (keywordsText.includes(word)) score += 6;
    if (questionText.includes(word)) score += 3;
    if (answerText.includes(word)) score += 1;
  });

  return score;
}

// looking for the best FAQ of all FAQs
  function findBestFaqMatch(userMessage) {
  if (!window.faqData || !Array.isArray(window.faqData)) return null;

  let bestMatch = null;
  let bestScore = 0;

  window.faqData.forEach((faqItem) => {
    const score = scoreFaqMatch(userMessage, faqItem);

    if (score > bestScore) {
      bestScore = score;
      bestMatch = faqItem;
    }
  });

  if (bestScore < 3) return null;

  return bestMatch;
}

// second backup layer
function findKeywordResponse(userMessage) {
  const lower = normalizeText(userMessage);

   const keywordAliases = {
    location: ["location", "located", "where", "address", "depok", "place"],
    pricing: [
  "price",
  "pricing",
  "cost",
  "membership price",
  "membership cost",
  "membership fee",
  "how much",
  "how much is membership",
  "how much is the membership",
  "how much does membership cost",
  "membership rates",
  "package price"
],
    schedule: ["schedule", "hours", "open", "opening hours", "closing time", "what time", "when are you open"],
    nutrition: ["nutrition", "diet", "meal", "healthy eating", "food", "eating"],
    beginner: ["beginner", "new", "first time", "starter", "newbie", "just starting"],
    "fat loss": ["fat loss", "lose fat", "weight loss", "burn fat", "slim down"],
    muscle: ["muscle", "muscle gain", "build muscle", "bulking", "get bigger"],
    trial: ["trial", "trial session", "first visit", "try gym", "free trial", "trial day"],
    class: ["class", "classes", "studio class", "studio classes", "group class", "group classes"],
    start: ["start", "getting started", "how to start", "begin", "how do i start"],
    hello: ["hello", "hi", "hey", "good morning", "good afternoon"]
  };

  for (const [mainKey, aliases] of Object.entries(keywordAliases)) {
    for (const alias of aliases) {
      if (lower.includes(alias) && responses.keywords[mainKey]) {
        return responses.keywords[mainKey];
      }
    }
  }

  for (const [keyword, response] of Object.entries(responses.keywords)) {
    if (lower.includes(keyword)) {
      return response;
    }
  }

  return null;
}

// Last Fallback
  function getRandomDefaultResponse() {
  return responses.default[
    Math.floor(Math.random() * responses.default.length)
  ];
}

  // Scroll chat to bottom
  function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // Add a message bubble to the chat
  function addMessage(text, sender = 'bot') {
    const wrapper = document.createElement('div');

    if (sender === 'user') {
      wrapper.className = 'flex justify-end';
      wrapper.innerHTML = `<div class="chat-bubble-user">${escapeHTML(text)}</div>`;
    } else {
      wrapper.className = 'flex gap-3 items-start';
      wrapper.innerHTML = `
        <div class="w-7 h-7 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#E8322A"><path d="M13 2L4.5 13.5H11L11 22L19.5 10.5H13L13 2Z"/></svg>
        </div>
        <div class="chat-bubble-bot">${text}</div>
      `;
    }

    chatMessages.appendChild(wrapper);
    scrollToBottom();
    return wrapper;
  }

  // Show typing indicator
  function showTyping() {
    const wrapper = document.createElement('div');
    wrapper.id = 'typing-indicator';
    wrapper.className = 'flex gap-3 items-start';
    wrapper.innerHTML = `
      <div class="w-7 h-7 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="#E8322A"><path d="M13 2L4.5 13.5H11L11 22L19.5 10.5H13L13 2Z"/></svg>
      </div>
      <div class="chat-bubble-bot flex gap-1.5 items-center py-3 px-4">
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
      </div>
    `;
    chatMessages.appendChild(wrapper);
    scrollToBottom();
    return wrapper;
  }

  // Remove typing indicator
  function removeTyping() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) indicator.remove();
  }

  // Escape HTML to prevent injection
  function escapeHTML(str) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  // Find a matching response
  function getResponse(input) {
  const normalizedInput = normalizeText(input);

  const strongKeywordTriggers = [
    "fat loss",
    "nutrition",
    "schedule",
    "location",
    "muscle",
    "price",
    "pricing",
    "cost",
    "how much",
    "membership price",
    "membership cost",
    "membership fee"
  ];

  const hasStrongKeyword = strongKeywordTriggers.some((keyword) =>
    normalizedInput.includes(keyword)
  );

  if (hasStrongKeyword) {
    const keywordReply = findKeywordResponse(input);
    if (keywordReply) {
      return keywordReply;
    }
  }

  const faqMatch = findBestFaqMatch(input);
  if (faqMatch) {
    return faqMatch.answer;
  }

  const keywordReply = findKeywordResponse(input);
  if (keywordReply) {
    return keywordReply;
  }

  return getRandomDefaultResponse();
}

// Handle sending a message
function handleSend(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  // Clear input
  chatInput.value = '';

  // Add user message
  addMessage(trimmed, 'user');

  // Remove quick replies if still visible
  const quickRepliesContainer = chatMessages.querySelector('.flex.flex-wrap.gap-2');
  if (quickRepliesContainer) quickRepliesContainer.remove();

  // Show typing, then respond
  showTyping();
  const delay = 800 + Math.random() * 700; // 0.8–1.5s

  setTimeout(() => {
    removeTyping();
    addMessage(getResponse(trimmed), 'bot');
  }, delay);
}

// Send button click
chatSend.addEventListener('click', () => {
  handleSend(chatInput.value);
});

// Enter key press
chatInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    handleSend(chatInput.value);
  }
});

// Quick reply buttons
quickReplies.forEach(btn => {
  btn.addEventListener('click', () => {
    handleSend(btn.textContent.trim());
  });
});
})();


// ============================================================
// 5. CONSULTATION FORM — validation + success state
// ============================================================
(function () {
  const form = document.getElementById('consultation-form');
  const successMsg = document.getElementById('form-success');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let valid = true;

    // Get fields
    const nameField = document.getElementById('cf-name');
    const waField = document.getElementById('cf-wa');
    const goalField = document.getElementById('cf-goal');

    // Reset errors
    form.querySelectorAll('.form-error').forEach(el => el.classList.add('hidden'));
    form.querySelectorAll('.form-input').forEach(el => el.style.borderColor = '');

    // Validate name
    if (!nameField.value.trim()) {
      showError(nameField, 'Please enter your name.');
      valid = false;
    }

    // Validate WhatsApp
    if (!waField.value.trim()) {
      showError(waField, 'Please enter your WhatsApp number.');
      valid = false;
    }

    // Validate goal
    if (!goalField.value) {
      showError(goalField, 'Please select a fitness goal.');
      valid = false;
    }

    if (!valid) return;

    const submitButton = form.querySelector('button[type=submit]');

    // Success state
    form.querySelectorAll('input, select, button[type=submit]').forEach(el => {
      el.disabled = true;
      el.style.opacity = '0.5';
    });

    if (submitButton) {
      submitButton.textContent = 'Opening WhatsApp...';
    }

    if (successMsg) {
      successMsg.classList.remove('hidden');
      successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // Optional: build WhatsApp deep link for convenience
    const name = nameField.value.trim();
    const wa = waField.value.trim();
    const goal = goalField.options[goalField.selectedIndex].text;
    const message = `Hi Relentless Fitness Hub! I'd like a free consultation.
    
    Name: ${name}
    WhatsApp: ${wa}
    Goal: ${goal}

    I found your website and I’d like to know which program fits me best.`;
    const whatsappUrl = `https://wa.me/6289512565802?text=${encodeURIComponent(message)}`;

    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noopener');
    }, 800);
  });

  function showError(field, message) {
    field.style.borderColor = '#E8322A';
    const error = field.nextElementSibling;
    if (error && error.classList.contains('form-error')) {
      error.textContent = message;
      error.classList.remove('hidden');
    }
  }
})();


// ============================================================
// 6. SCROLL REVEAL — fade-in on scroll
// ============================================================
(function () {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
})();


// ============================================================
// 7. SMOOTH SCROLL for all anchor links
// ============================================================
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ============================================================
      CAROUSEL
============================================================ */    
(function initHeroCarousel() {
    const wrapper = document.getElementById('hero-carousel-wrapper');
    if (!wrapper) return;

    const items = wrapper.querySelectorAll('.hero-carousel-item');
    const dots = wrapper.querySelectorAll('.hero-carousel-dot');
    const prevBtn = document.getElementById('hero-carousel-prev');
    const nextBtn = document.getElementById('hero-carousel-next');
    const statusEl = document.getElementById('hero-carousel-status');

    if (!items.length) return;

    let currentIndex = 0;
    let autoPlayInterval = null;
    const autoPlayDelay = 5000;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function updateCarousel(index) {
      currentIndex = (index + items.length) % items.length;

      items.forEach((item, i) => {
        const isActive = i === currentIndex;
        item.classList.toggle('opacity-100', isActive);
        item.classList.toggle('opacity-0', !isActive);
        item.setAttribute('aria-hidden', isActive ? 'false' : 'true');
      });

      dots.forEach((dot, i) => {
        const isActive = i === currentIndex;
        dot.classList.toggle('active', isActive);
        dot.classList.toggle('bg-red-500', isActive);
        dot.classList.toggle('bg-white/30', !isActive);
        dot.setAttribute('aria-current', isActive ? 'true' : 'false');
      });
    }

    function stopAutoPlay(showPausedText = true) {
      if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null;
      }

      if (statusEl && showPausedText) {
        statusEl.textContent = 'Paused';
      }
    }

    function startAutoPlay() {
      if (prefersReducedMotion) {
        if (statusEl) statusEl.textContent = 'Manual control';
        return;
      }

      stopAutoPlay(false);

      autoPlayInterval = setInterval(() => {
        updateCarousel(currentIndex + 1);
      }, autoPlayDelay);

      if (statusEl) statusEl.textContent = 'Auto-playing';
    }

    function nextImage() {
      updateCarousel(currentIndex + 1);
      startAutoPlay();
    }

    function prevImage() {
      updateCarousel(currentIndex - 1);
      startAutoPlay();
    }

    prevBtn?.addEventListener('click', prevImage);
    nextBtn?.addEventListener('click', nextImage);

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        updateCarousel(Number(dot.dataset.index));
        startAutoPlay();
      });
    });

    wrapper.addEventListener('mouseenter', () => stopAutoPlay(true));
    wrapper.addEventListener('mouseleave', startAutoPlay);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    });

    updateCarousel(0);
    startAutoPlay();
  })();
