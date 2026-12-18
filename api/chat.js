<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>BBi AI — Human Rights & Prevention Assistant</title>
  <link rel="manifest" href="/manifest.json" />
  <meta name="theme-color" content="#0B192C" />
  <link rel="apple-touch-icon" href="/logo.png" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            navy: { 950: '#07111F', 900: '#0B192C', 800: '#132742', 700: '#1E3A5F' }
          }
        }
      }
    };
  </script>
  <style>
    body { font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background-color: #F4F7FA; -webkit-tap-highlight-color: transparent; }
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    @keyframes fadeInUp { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
    .msg-enter { animation: fadeInUp 0.2s ease-out forwards; }
  </style>
</head>
<body class="text-slate-900 min-h-screen flex flex-col">

  <!-- Toast -->
  <div id="toast" class="fixed top-20 left-1/2 -translate-x-1/2 z-50 hidden px-4 py-2 rounded-full bg-navy-900 text-white text-xs font-semibold shadow-lg border border-emerald-500/40">
    <span id="toastText">Updated</span>
  </div>

  <!-- First-Visit Welcome Modal with DG Photo -->
  <div id="welcomeModal" class="fixed inset-0 z-50 hidden bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="bg-white rounded-2xl max-w-sm w-full overflow-hidden shadow-2xl border border-slate-200">
      <div class="relative h-56 bg-navy-900">
        <img src="/dg-office.jpg" alt="Harrison Gwamnishu, Director General" class="w-full h-full object-cover object-top" onerror="this.style.display='none'" />
        <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 to-transparent p-4">
          <span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500 text-white">Director General</span>
          <h2 class="text-white font-bold text-lg leading-tight mt-1">Harrison Gwamnishu</h2>
        </div>
      </div>
      <div class="p-4 space-y-3">
        <p class="text-xs text-slate-600 leading-relaxed">
          Welcome to <strong>BBi AI</strong> — Behind Bars Human Rights Foundation’s assistant for fundamental rights, tenancy protection, land-scam prevention, and citizen safety in Nigeria.
        </p>
        <button id="closeWelcomeBtn" type="button" class="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition">
          Continue to AI Assistant
        </button>
      </div>
    </div>
  </div>

  <!-- Header -->
  <header class="sticky top-0 z-40 bg-navy-900 text-white border-b border-navy-800 shadow-md">
    <div class="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
      <div class="flex items-center gap-2.5 min-w-0">
        <img src="/logo.png" alt="BBi AI" class="w-9 h-9 rounded-full object-cover border-2 border-emerald-400/70 bg-white shrink-0" onerror="this.style.display='none'" />
        <div class="min-w-0">
          <h1 class="text-base sm:text-lg font-bold tracking-tight leading-none truncate">BBi AI</h1>
          <p class="text-[11px] text-slate-300 truncate mt-0.5">Behind Bars Human Rights</p>
        </div>
      </div>

      <nav class="hidden md:flex items-center bg-navy-950/70 p-1 rounded-xl border border-navy-700/70">
        <button type="button" data-tab="chat" class="tab-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white">AI Assistant</button>
        <button type="button" data-tab="checklists" class="tab-btn px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-white">Checklists</button>
        <button type="button" data-tab="about" class="tab-btn px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-white">About BBi</button>
        <button type="button" data-tab="contacts" class="tab-btn px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-white">Contacts</button>
      </nav>

      <span class="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
        <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
        Rights &amp; Aid
      </span>
    </div>
  </header>

  <!-- Main -->
  <main class="flex-1 max-w-4xl w-full mx-auto px-3 sm:px-4 pt-3 pb-24 md:pb-8 flex flex-col">

    <!-- TAB 1: CHAT -->
    <section id="tab-chat" class="tab-panel flex-1 flex flex-col min-h-[calc(100vh-160px)] bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div class="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span class="text-xs font-semibold text-navy-900">BBi AI Online</span>
        </div>
        <div class="flex items-center gap-2">
          <select id="langSelect" aria-label="Select Language" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white text-navy-900 border border-slate-300 focus:outline-none focus:border-emerald-500">
            <option value="English">English</option>
            <option value="Nigerian Pidgin">Pidgin</option>
            <option value="Yoruba">Yorùbá</option>
            <option value="Igbo">Igbo</option>
            <option value="Hausa">Hausa</option>
          </select>
          <button type="button" id="clearChatBtn" class="text-[11px] font-medium text-slate-600 hover:text-navy-900 px-2 py-1 rounded-lg hover:bg-slate-200/70 transition">
            Reset
          </button>
        </div>
      </div>

      <div id="chatMessages" class="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/40"></div>

      <div class="px-3 pt-2.5 pb-1.5 bg-slate-50 border-t border-slate-200/80">
        <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button type="button" class="chip-btn shrink-0 px-3 py-1.5 rounded-full text-xs font-medium bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100" data-prompt="What are my fundamental human rights in Nigeria?">
            Fundamental Rights
          </button>
          <button type="button" class="chip-btn shrink-0 px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-slate-200 text-navy-900 hover:border-emerald-500" data-prompt="How do I check for land scams before paying?">
            Land Scam Check
          </button>
          <button type="button" class="chip-btn shrink-0 px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-slate-200 text-navy-900 hover:border-emerald-500" data-prompt="What are my rent and tenancy rights in Nigeria?">
            Rent &amp; Tenancy
          </button>
          <button type="button" class="chip-btn shrink-0 px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-slate-200 text-navy-900 hover:border-emerald-500" data-prompt="If police stop me, what are my rights?">
            Police Rights
          </button>
        </div>
      </div>

      <form id="chatForm" class="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
        <input id="chatInput" type="text" autocomplete="off" placeholder="Ask in English, Pidgin, Yorùbá, Igbo, or Hausa..." class="flex-1 min-w-0 px-4 py-2.5 rounded-xl bg-slate-100 text-sm text-slate-900 placeholder:text-slate-400 border border-transparent focus:border-emerald-500 focus:bg-white focus:outline-none" />
        <button type="submit" aria-label="Send message" class="shrink-0 w-10 h-10 rounded-xl bg-navy-900 hover:bg-emerald-600 text-white flex items-center justify-center shadow-sm active:scale-95">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
        </button>
      </form>
    </section>

    <!-- TAB 2: SCENARIO CHECKLISTS -->
    <section id="tab-checklists" class="tab-panel hidden space-y-4">
      <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
        <h2 class="text-base font-bold text-navy-900">Land Scam Prevention Checklist</h2>
        <div class="space-y-2 text-xs sm:text-sm text-slate-700">
          <label class="flex items-start gap-2.5 cursor-pointer"><input type="checkbox" class="mt-0.5 accent-emerald-600" /> Verify title documents (C of O, Deed, Survey Plan) independently at the state land registry.</label>
          <label class="flex items-start gap-2.5 cursor-pointer"><input type="checkbox" class="mt-0.5 accent-emerald-600" /> Confirm the seller’s identity matches the registered owner or valid Power of Attorney.</label>
          <label class="flex items-start gap-2.5 cursor-pointer"><input type="checkbox" class="mt-0.5 accent-emerald-600" /> Do not pay cash to intermediaries or rush because of "urgent buyer" pressure.</label>
          <label class="flex items-start gap-2.5 cursor-pointer"><input type="checkbox" class="mt-0.5 accent-emerald-600" /> Have an independent lawyer review the contract before signing or paying.</label>
        </div>
        <button type="button" class="ask-guide-btn mt-1 px-3 py-1.5 rounded-lg bg-navy-900 text-white text-xs font-semibold hover:bg-emerald-600" data-prompt="Walk me through the red flags of a land scam in Nigeria and what documents to verify before paying.">
          Ask AI about my land case
        </button>
      </div>

      <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
        <h2 class="text-base font-bold text-navy-900">Rent &amp; Tenancy Rights Checklist</h2>
        <div class="space-y-2 text-xs sm:text-sm text-slate-700">
          <label class="flex items-start gap-2.5 cursor-pointer"><input type="checkbox" class="mt-0.5 accent-emerald-600" /> Always get a written tenancy agreement and dated payment receipts.</label>
          <label class="flex items-start gap-2.5 cursor-pointer"><input type="checkbox" class="mt-0.5 accent-emerald-600" /> Know that a landlord cannot forcefully lock you out or throw out property without a court order.</label>
          <label class="flex items-start gap-2.5 cursor-pointer"><input type="checkbox" class="mt-0.5 accent-emerald-600" /> Keep photos/videos of apartment condition on move-in day to protect your deposit.</label>
        </div>
        <button type="button" class="ask-guide-btn mt-1 px-3 py-1.5 rounded-lg bg-navy-900 text-white text-xs font-semibold hover:bg-emerald-600" data-prompt="My landlord is threatening to evict me without proper notice. What are my tenancy rights in Nigeria?">
          Ask AI about my rent issue
        </button>
      </div>

      <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
        <h2 class="text-base font-bold text-navy-900">Police Stop &amp; Citizen Rights Checklist</h2>
        <div class="space-y-2 text-xs sm:text-sm text-slate-700">
          <label class="flex items-start gap-2.5 cursor-pointer"><input type="checkbox" class="mt-0.5 accent-emerald-600" /> Stay calm, polite, and keep your hands visible during any stop.</label>
          <label class="flex items-start gap-2.5 cursor-pointer"><input type="checkbox" class="mt-0.5 accent-emerald-600" /> You have the right to know the reason for an arrest and to remain silent until a lawyer is present.</label>
          <label class="flex items-start gap-2.5 cursor-pointer"><input type="checkbox" class="mt-0.5 accent-emerald-600" /> Bail is free by law; ask to inform a trusted family member or lawyer immediately.</label>
        </div>
        <button type="button" class="ask-guide-btn mt-1 px-3 py-1.5 rounded-lg bg-navy-900 text-white text-xs font-semibold hover:bg-emerald-600" data-prompt="What are my constitutional rights if stopped or arrested by the police in Nigeria?">
          Ask AI about police rights
        </button>
      </div>
    </section>

    <!-- TAB 3: ABOUT BBi -->
    <section id="tab-about" class="tab-panel hidden space-y-4">
      <div class="bg-navy-900 text-white rounded-2xl overflow-hidden border border-navy-800 sm:flex">
        <img src="/dg-office.jpg" alt="Harrison Gwamnishu" class="w-full sm:w-56 h-60 sm:h-auto object-cover object-top bg-navy-950" onerror="this.style.display='none'" />
        <div class="p-5 flex flex-col justify-center">
          <span class="inline-block w-fit px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
            Founder &amp; Director General
          </span>
          <h2 class="text-xl sm:text-2xl font-bold mt-2">Harrison Gwamnishu</h2>
          <p class="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
            Human rights advocate dedicated to social justice, wrongful incarceration reform, legal aid, and inmate welfare across Nigeria.
          </p>
        </div>
      </div>

      <div class="bg-white rounded-2xl p-5 border border-slate-200 sm:flex gap-5 items-center">
        <img src="/memoir.jpg" alt="From Prison to Washington DC" class="w-32 sm:w-36 rounded-lg shadow-md border border-slate-200 mb-3 sm:mb-0" onerror="this.style.display='none'" />
        <div class="space-y-2 text-xs sm:text-sm text-slate-700">
          <h3 class="text-base font-bold text-navy-900">From Prison to Washington DC</h3>
          <p class="leading-relaxed">Memoir of Harrison Gwamnishu — highlighting resilience, justice reform, and the mission behind Behind Bars Human Rights Foundation.</p>
          <p class="text-slate-500 text-xs pt-1"><strong>Headquarters:</strong> No. 202 Texas Plaza, Nnebisi Road, Asaba, Delta State, Nigeria.</p>
        </div>
      </div>
    </section>

    <!-- TAB 4: CONTACTS -->
    <section id="tab-contacts" class="tab-panel hidden space-y-4">
      <div class="bg-navy-900 text-white rounded-2xl p-5 border border-navy-800 space-y-2">
        <h2 class="text-base sm:text-lg font-bold">Behind Bars Human Rights (BBi)</h2>
        <p class="text-xs sm:text-sm text-slate-300">Head Office: No. 202 Texas Plaza, Nnebisi Road, Asaba, Delta State, Nigeria.</p>
        <p class="text-xs text-emerald-300">Use the AI Assistant or Checklists tabs for general rights education, rent guidance, and scam checks.</p>
      </div>
      <div class="bg-white rounded-2xl p-5 border border-slate-200 space-y-2 text-xs sm:text-sm text-slate-700">
        <h3 class="text-sm font-bold text-navy-900">Citizen Evidence Vault (Separate Module)</h3>
        <p>Planned as a separate, transparent incident-recording PWA with explicit user consent and private review access—kept separate from AI chat.</p>
      </div>
    </section>
  </main>

  <!-- Mobile Bottom Nav -->
  <nav class="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 grid grid-cols-4 py-2 px-1">
    <button type="button" data-tab="chat" class="tab-btn flex flex-col items-center py-1 rounded-lg text-[10px] font-semibold bg-emerald-600 text-white">Assistant</button>
    <button type="button" data-tab="checklists" class="tab-btn flex flex-col items-center py-1 rounded-lg text-[10px] font-semibold text-slate-600">Checklists</button>
    <button type="button" data-tab="about" class="tab-btn flex flex-col items-center py-1 rounded-lg text-[10px] font-semibold text-slate-600">About</button>
    <button type="button" data-tab="contacts" class="tab-btn flex flex-col items-center py-1 rounded-lg text-[10px] font-semibold text-slate-600">Contacts</button>
  </nav>

  <script>
    const chatMessages = document.getElementById("chatMessages");
    const chatForm = document.getElementById("chatForm");
    const chatInput = document.getElementById("chatInput");
    const langSelect = document.getElementById("langSelect");
    const clearChatBtn = document.getElementById("clearChatBtn");
    const toast = document.getElementById("toast");
    const toastText = document.getElementById("toastText");
    const welcomeModal = document.getElementById("welcomeModal");
    const closeWelcomeBtn = document.getElementById("closeWelcomeBtn");

    let conversationHistory = [];

    const WELCOME_TEXT = {
      English: "Welcome to BBi AI. Ask me about human rights in Nigeria, tenancy and rent laws, land-scam checks, or citizen safety.",
      "Nigerian Pidgin": "Welcome to BBi AI. Ask me anything about human rights for Nigeria, rent matter, land scam check, or how to stay safe.",
      Yoruba: "Ẹ káàbọ̀ sí BBi AI. Ẹ bí mi ní ohunkóhun nípa ẹ̀tọ́ ọmọnìyàn ní Nàìjíríà, òfin ilé gbígbé, tàbí ààbò aráàlú.",
      Igbo: "Nnọọ na BBi AI. Jụọ m ihe ọ bụla gbasara ikike mmadụ na Naịjirịa, iwu ụlọ obibi, ma ọ bụ nchekwa ụmụ amaala.",
      Hausa: "Barka da zuwa BBi AI. Tambaye ni duk abin da ya shafi haƙƙin ɗan adam a Najeriya, dokokin haya, ko tsaron ɗan ƙasa."
    };

    function showToast(msg) {
      toastText.textContent = msg;
      toast.classList.remove("hidden");
      setTimeout(() => toast.classList.add("hidden"), 2000);
    }

    function switchTab(target) {
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.add("hidden"));
      document.getElementById("tab-" + target).classList.remove("hidden");
      document.querySelectorAll(".tab-btn").forEach((b) => {
        const active = b.dataset.tab === target;
        b.classList.toggle("bg-emerald-600", active);
        b.classList.toggle("text-white", active);
        b.classList.toggle("text-slate-300", !active && Boolean(b.closest("header")));
        b.classList.toggle("text-slate-600", !active && !b.closest("header"));
      });
    }

    function attachBotActions(container, getText) {
      const bar = document.createElement("div");
      bar.className = "mt-2 flex items-center gap-3 text-[11px] font-medium text-slate-500";
      bar.innerHTML =
        '<button type="button" class="copy-btn hover:text-navy-900">Copy</button>' +
        '<button type="button" class="share-btn hover:text-navy-900">Share</button>' +
        '<button type="button" class="listen-btn hover:text-navy-900">Listen</button>';

      bar.querySelector(".copy-btn").addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(getText()); showToast("Copied"); }
        catch (e) { showToast("Copy failed"); }
      });

      bar.querySelector(".share-btn").addEventListener("click", async () => {
        const text = getText();
        if (navigator.share) {
          try { await navigator.share({ title: "BBi AI", text }); } catch (e) {}
        } else {
          try { await navigator.clipboard.writeText(text); showToast("Copied for sharing"); } catch (e) {}
        }
      });

      bar.querySelector(".listen-btn").addEventListener("click", () => {
        if (!("speechSynthesis" in window)) { showToast("Audio not supported"); return; }
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(new SpeechSynthesisUtterance(getText()));
      });

      container.appendChild(bar);
    }

    function addMessage(text, sender, withActions) {
      const wrapper = document.createElement("div");
      wrapper.className = "msg-enter flex " + (sender === "user" ? "justify-end" : "justify-start gap-2.5");
      if (sender === "bot") {
        const img = document.createElement("img");
        img.src = "/logo.png";
        img.alt = "BBi";
        img.className = "w-8 h-8 rounded-full object-cover border border-emerald-500/40 shrink-0 mt-0.5 bg-white";
        img.onerror = function () { img.style.display = "none"; };
        const col = document.createElement("div");
        col.className = "msg-col max-w-[82%] min-w-0";
        const bubble = document.createElement("div");
        bubble.className = "px-3.5 py-2.5 rounded-2xl rounded-tl-sm bg-white border border-slate-200 text-sm text-slate-800 leading-relaxed whitespace-pre-wrap";
        bubble.textContent = text;
        col.appendChild(bubble);
        wrapper.appendChild(img);
        wrapper.appendChild(col);
        if (withActions) attachBotActions(col, () => bubble.textContent);
      } else {
        const bubble = document.createElement("div");
        bubble.className = "max-w-[82%] px-3.5 py-2.5 rounded-2xl rounded-tr-sm bg-navy-900 text-white text-sm leading-relaxed whitespace-pre-wrap";
        bubble.textContent = text;
        wrapper.appendChild(bubble);
      }
      chatMessages.appendChild(wrapper);
      chatMessages.scrollTop = chatMessages.scrollHeight;
      return wrapper;
    }

    async function sendMessage(text) {
      text = (text || "").trim();
      if (!text) return;
      addMessage(text, "user");
      chatInput.value = "";
      const typing = addMessage("Thinking…", "bot", false);
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: text,
            language: langSelect.value,
            history: conversationHistory
          })
        });
        const raw = await res.text();
        let data = {};
        try { data = JSON.parse(raw); } catch (e) {}
        typing.remove();
        if (!res.ok) {
          addMessage("Error " + res.status + ": " + (data.error || raw.slice(0, 200)), "bot", false);
          return;
        }
        const reply = data.reply || data.text || data.response || "No reply received.";
        conversationHistory.push({ role: "user", content: text });
        conversationHistory.push({ role: "assistant", content: reply });
        conversationHistory = conversationHistory.slice(-12);
        addMessage(reply, "bot", true);
      } catch (err) {
        typing.remove();
        addMessage("Network error: " + err.message, "bot", false);
      }
    }

    function resetChat() {
      conversationHistory = [];
      chatMessages.innerHTML = "";
      addMessage(WELCOME_TEXT[langSelect.value] || WELCOME_TEXT.English, "bot", false);
    }

    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      sendMessage(chatInput.value);
    });

    document.querySelectorAll(".chip-btn").forEach((b) =>
      b.addEventListener("click", () => sendMessage(b.dataset.prompt))
    );

    document.querySelectorAll(".ask-guide-btn").forEach((b) =>
      b.addEventListener("click", () => {
        switchTab("chat");
        sendMessage(b.dataset.prompt);
      })
    );

    document.querySelectorAll(".tab-btn").forEach((b) =>
      b.addEventListener("click", () => switchTab(b.dataset.tab))
    );

    clearChatBtn.addEventListener("click", resetChat);
    langSelect.addEventListener("change", resetChat);

    closeWelcomeBtn.addEventListener("click", () => {
      welcomeModal.classList.add("hidden");
      try { sessionStorage.setItem("bbi_welcome_seen", "1"); } catch (e) {}
    });

    (function init() {
      let seen = false;
      try { seen = sessionStorage.getItem("bbi_welcome_seen") === "1"; } catch (e) {}
      if (!seen) welcomeModal.classList.remove("hidden");
      resetChat();
    })();
  </script>
</body>
</html>
