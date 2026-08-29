(function () {
  "use strict";

  let currentLang = localStorage.getItem("cc_lang") || "fr";

  function getPath(obj, path) {
    return path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);
  }

  function applyStaticText(t) {
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      const val = getPath(t, key);
      if (typeof val === "string") el.textContent = val;
    });
    document.title = t.meta_title;
    document.documentElement.lang = currentLang;
    document.documentElement.dir = t.dir;
  }

  function renderServices(t) {
    const tabsEl = document.getElementById("categoryTabs");
    const gridEl = document.getElementById("servicesGrid");
    const cats = t.services.categories;
    tabsEl.innerHTML = "";
    gridEl.innerHTML = "";

    cats.forEach((cat, i) => {
      const btn = document.createElement("button");
      btn.textContent = cat.icon + " " + cat.name;
      btn.className = i === 0 ? "active" : "";
      btn.addEventListener("click", () => {
        tabsEl.querySelectorAll("button").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderServiceCards(cat);
      });
      tabsEl.appendChild(btn);
    });

    function renderServiceCards(cat) {
      gridEl.innerHTML = "";
      cat.services.forEach(s => {
        const card = document.createElement("div");
        card.className = "service-card";
        card.innerHTML = `
          <div class="icon">${cat.icon}</div>
          <h4>${s.name}</h4>
          <p>${s.desc}</p>
          <span class="tag">${cat.name}</span>
        `;
        gridEl.appendChild(card);
      });
    }

    if (cats.length) renderServiceCards(cats[0]);
  }

  let leafletMap = null;
  let leafletMarkers = {};

  function initLeafletMap() {
    if (leafletMap || typeof L === "undefined") return;

    // Fix default marker icons not loading when Leaflet is served from a CDN
    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
      iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
      shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png"
    });

    leafletMap = L.map("branchesMap", { scrollWheelZoom: true }).setView([35.6192, -5.2775], 14);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19
    }).addTo(leafletMap);
  }

  function renderBranches(t) {
    const el = document.getElementById("branchesGrid");
    el.innerHTML = "";
    initLeafletMap();

    if (leafletMap) {
      Object.values(leafletMarkers).forEach(m => leafletMap.removeLayer(m));
      leafletMarkers = {};
    }

    t.branches.list.forEach((b, i) => {
      const card = document.createElement("div");
      const hasCoords = typeof b.lat === "number" && typeof b.lng === "number";
      card.className = "branch-card" + (b.main ? " main" : "") + (hasCoords ? " clickable" : "");
      const mapUrl = hasCoords
        ? "https://www.google.com/maps/search/?api=1&query=" + b.lat + "," + b.lng
        : "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(b.name + ", " + b.address + ", Martil, Morocco");
      card.innerHTML = `
        <span class="pin">📍</span>
        <div>
          <h4>${b.name}</h4>
          <p>${b.address}</p>
          ${b.main ? `<span class="badge">${t.branches.main_badge}</span>` : ""}
          ${!hasCoords ? `<span class="pending-note">${t.branches.map_pending}</span>` : ""}
          <a class="map-link" href="${mapUrl}" target="_blank" rel="noopener">🗺️ ${t.branches.view_on_map}</a>
        </div>
      `;

      if (hasCoords && leafletMap) {
        const marker = L.marker([b.lat, b.lng]).addTo(leafletMap).bindPopup(`<strong>${b.name}</strong><br>${b.address}`);
        leafletMarkers[i] = marker;
        const focusThis = () => {
          leafletMap.flyTo([b.lat, b.lng], 17, { duration: 0.6 });
          marker.openPopup();
          el.querySelectorAll(".branch-card").forEach(c => c.classList.remove("active"));
          card.classList.add("active");
          card.scrollIntoView({ behavior: "smooth", block: "nearest" });
        };
        card.addEventListener("click", (e) => {
          if (e.target.closest("a")) return;
          focusThis();
        });
        marker.on("click", focusThis);
      }

      el.appendChild(card);
    });

    if (leafletMap) {
      setTimeout(() => {
        leafletMap.invalidateSize();
        const markerList = Object.values(leafletMarkers);
        if (markerList.length > 1) {
          const group = L.featureGroup(markerList);
          leafletMap.fitBounds(group.getBounds().pad(0.25));
        }
      }, 200);
    }
  }

  function renderChatbot(t) {
    const body = document.getElementById("chatBody");
    const qWrap = document.getElementById("chatQuestions");
    body.innerHTML = `<div class="chat-bubble bot">${t.chatbot.greeting}</div>`;
    qWrap.innerHTML = "";
    t.chatbot.faq.forEach(item => {
      const btn = document.createElement("button");
      btn.textContent = item.q;
      btn.addEventListener("click", () => {
        const userB = document.createElement("div");
        userB.className = "chat-bubble user";
        userB.textContent = item.q;
        const botB = document.createElement("div");
        botB.className = "chat-bubble bot";
        botB.textContent = item.a;
        body.appendChild(userB);
        body.appendChild(botB);
        body.scrollTop = body.scrollHeight;
      });
      qWrap.appendChild(btn);
    });
  }

  function updateWarningBanner(t) {
    const day = new Date().getDate();
    const isRush = day >= 1 && day <= 4;
    const banner = document.getElementById("warningBanner");
    const text = document.getElementById("warningText");
    if (localStorage.getItem("cc_banner_closed") === "1") {
      banner.style.display = "none";
      return;
    }
    banner.style.display = "flex";
    banner.classList.toggle("rush", isRush);
    text.textContent = isRush ? t.warning.rush : t.warning.normal;
  }

  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("cc_lang", lang);
    const t = TRANSLATIONS[lang];

    document.querySelectorAll(".lang-switch button").forEach(b => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });

    applyStaticText(t);
    renderServices(t);
    renderBranches(t);
    renderChatbot(t);
    updateWarningBanner(t);
  }

  document.querySelectorAll(".lang-switch button").forEach(btn => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  document.getElementById("closeBanner").addEventListener("click", () => {
    localStorage.setItem("cc_banner_closed", "1");
    document.getElementById("warningBanner").style.display = "none";
  });

  document.querySelectorAll('a[href="#faq"]').forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      document.getElementById("chatWindow").classList.add("open");
      document.querySelector(".nav")?.classList.remove("open");
    });
  });

  document.getElementById("chatToggle").addEventListener("click", () => {
    document.getElementById("chatWindow").classList.toggle("open");
  });

  document.getElementById("menuToggle").addEventListener("click", () => {
    const nav = document.getElementById("mainNav");
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
    nav.style.flexDirection = "column";
    nav.style.position = "absolute";
    nav.style.top = "64px";
    nav.style.insetInlineStart = "0";
    nav.style.right = "0";
    nav.style.background = "#fff";
    nav.style.padding = "12px 24px";
    nav.style.borderBottom = "1px solid #E6E6E8";
    nav.style.width = "100%";
  });

  setLanguage(currentLang);
})();
