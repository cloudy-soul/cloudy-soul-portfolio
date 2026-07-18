document.addEventListener("DOMContentLoaded", () => {
  initCursorSticker();
  initSteamFields();
  initFloatingStickers();
  initTypewriter();
  initThreadAndNav();
  initReveals();
  initSkillTree();
  initLanguageCups();
  initBookRecommender();
  initSystemsRoom();
  initCounterTimeline();
  initPoemExcerpts();
});

/* ---------------- cursor sticker (pixel icon, follows mouse) ---------------- */
function initCursorSticker() {
  const el = document.getElementById("cursor-sticker");
  if (!el) return;
  const icons = ["coffee", "yarn", "quill", "flower", "sparkle"];
  let i = 0;
  el.classList.add("picon");
  el.dataset.icon = icons[0];
  el.dataset.size = "1.6";
  document.addEventListener("mousemove", e => {
    el.style.left = e.clientX + "px";
    el.style.top = e.clientY + "px";
  });
  setInterval(() => {
    i = (i + 1) % icons.length;
    el.innerHTML = "";
    el.dataset.mounted = "";
    el.dataset.icon = icons[i];
    if (window.PixelArt) window.PixelArt.mountAllIcons(el.parentElement || document);
  }, 2600);
}

/* ---------------- steam particles (quiet rising dots, no glyph needed) ---------------- */
function initSteamFields() {
  ["steam-field"].forEach(id => {
    const field = document.getElementById(id);
    if (!field) return;
    setInterval(() => {
      const s = document.createElement("span");
      s.className = "steam";
      s.style.left = (10 + Math.random() * 80) + "%";
      s.style.bottom = "10%";
      s.style.animationDuration = (5 + Math.random() * 3) + "s";
      field.appendChild(s);
      setTimeout(() => s.remove(), 8000);
    }, 900);
  });
}

/* ---------------- floating stickers (prelude, pixel icons) ---------------- */
function initFloatingStickers() {
  const el = document.getElementById("prelude-stickers");
  if (!el) return;
  const icons = ["coffee", "sunglasses", "scroll", "brain", "quill", "yarn", "star", "sparkle", "flower"];
  icons.forEach((name, i) => {
    const span = document.createElement("span");
    span.className = "sticker picon";
    span.dataset.icon = name;
    span.dataset.size = "1.6";
    span.style.left = (5 + (i * 11) + Math.random() * 6) + "%";
    span.style.top = (10 + Math.random() * 70) + "%";
    span.style.animationDelay = (i * 0.4) + "s";
    span.style.animationDuration = (7 + Math.random() * 4) + "s";
    el.appendChild(span);
  });
  if (window.PixelArt) window.PixelArt.mountAllIcons(el);
}

/* ---------------- typewriter ---------------- */
function initTypewriter() {
  const el = document.getElementById("typewriter-text");
  if (!el) return;
  const text = "I am Rime. 19. Moroccan. Engineer. Poet.";
  let i = 0;
  function tick() {
    if (i <= text.length) {
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(tick, 38);
    }
  }
  tick();
}

/* ---------------- thread scroll + nav + coffee meter ---------------- */
function initThreadAndNav() {
  const path = document.getElementById("thread-path");
  if (path && path.setAttribute) path.setAttribute("pathLength", "1");

  const dots = Array.from(document.querySelectorAll(".nav-dot"));
  const chapters = Array.from(document.querySelectorAll(".chapter"));
  const fill = document.getElementById("coffee-fill");

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, scrollTop / docHeight) : 0;
    if (path) path.style.strokeDashoffset = String(1 - progress);
    if (fill) fill.style.height = (progress * 100) + "%";

    let activeIdx = 0;
    chapters.forEach((ch, idx) => {
      const rect = ch.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.5) activeIdx = idx;
    });
    dots.forEach((d, idx) => d.classList.toggle("active", idx === Math.min(activeIdx, dots.length - 1)));
  }
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------------- reveal on scroll ---------------- */
function initReveals() {
  const targets = document.querySelectorAll(".chapter-heading, .split-block, .app-frame, .project-gallery, .stitch-compare, .pixel-bookshelf-wrap, .counter-timeline, .final-content, .prelude-content");
  targets.forEach(t => t.classList.add("reveal"));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("revealed"); });
  }, { threshold: 0.15 });
  targets.forEach(t => io.observe(t));
}

/* ---------------- skill tree ---------------- */
function initSkillTree() {
  const el = document.getElementById("skill-tree");
  if (!el) return;
  const skills = ["JavaScript","TypeScript","Java","Python","Dart","Angular","Flutter","Spring Boot","REST APIs","MySQL","Firebase","Docker","GitHub Actions","JWT Auth","RBAC","WebSocket","SOLID"];
  skills.forEach(s => {
    const b = document.createElement("span");
    b.className = "skill-node mono";
    b.textContent = s;
    el.appendChild(b);
  });
}

/* ---------------- language coffee cups ---------------- */
function initLanguageCups() {
  const el = document.getElementById("coffee-languages");
  if (!el) return;
  const langs = [
    { lang: "Arabic", level: "Native", pct: 100, drink: "Ristretto" },
    { lang: "English", level: "Fluent", pct: 85, drink: "Americano" },
    { lang: "French", level: "Fluent", pct: 85, drink: "Cafe Creme" },
    { lang: "Spanish", level: "Intermediate", pct: 55, drink: "Cortado" },
    { lang: "German", level: "Beginner", pct: 25, drink: "Half a Sip" }
  ];
  langs.forEach(l => {
    const wrap = document.createElement("div");
    wrap.className = "lang-cup-wrap";
    const cup = document.createElement("div");
    cup.className = "lang-cup";
    cup.style.width = "44px";
    cup.style.height = "70px";
    const fill = document.createElement("div");
    fill.className = "lang-cup-fill";
    fill.style.height = l.pct + "%";
    cup.appendChild(fill);
    wrap.appendChild(cup);
    const label = document.createElement("span");
    label.className = "lang-cup-label";
    label.innerHTML = `<strong>${l.drink}</strong><br>${l.lang}, ${l.level}`;
    wrap.appendChild(label);
    el.appendChild(wrap);
  });
}

/* ================= BOOK RECOMMENDER (live, real logic) ================= */
function initBookRecommender() {
  const root = document.getElementById("book-root");
  if (!root) return;

  const genres = ["Romance","Fantasy","Science Fiction","Fiction","Thriller","Dystopian",
    "Historical Fiction","Non-Fiction","Mystery","Post-Apocalyptic","Young Adult"];
  const zodiacs = ["aries","taurus","gemini","cancer","leo","virgo","libra","scorpio","sagittarius","capricorn","aquarius","pisces"];
  const coffeeFlavors = ["sweet","bitter","earthy","spicy","sour","creamy","refreshing","floral","chocolate","fruity","nutty","tart"];

  root.innerHTML = `
    <div class="demo-row">
      <label>zodiac
        <select id="zodiac-select">${zodiacs.map(z => `<option value="${z}">${z}</option>`).join("")}</select>
      </label>
      <label>coffee mood
        <select id="coffee-select">${coffeeFlavors.map(c => `<option value="${c}">${c}</option>`).join("")}</select>
      </label>
      <label>genre(s), click to toggle
      </label>
    </div>
    <div class="demo-row" id="genre-pills"></div>
    <button class="demo-btn" id="recommend-btn">brew my recommendations <span class="picon" data-icon="coffee" data-size="1"></span></button>
    <div id="recommend-results"></div>
  `;

  const pillsWrap = document.getElementById("genre-pills");
  const selected = new Set(["Romance"]);
  genres.forEach(g => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "demo-btn ghost mono";
    b.textContent = g;
    b.style.fontSize = "0.7rem";
    b.style.padding = "6px 12px";
    if (selected.has(g)) { b.style.background = "var(--burgundy)"; b.style.color = "var(--cream)"; }
    b.addEventListener("click", () => {
      if (selected.has(g)) { selected.delete(g); b.style.background = "transparent"; b.style.color = "var(--burgundy)"; }
      else { selected.add(g); b.style.background = "var(--burgundy)"; b.style.color = "var(--cream)"; }
    });
    pillsWrap.appendChild(b);
  });

  if (window.PixelArt) window.PixelArt.mountAllIcons(root);

  document.getElementById("recommend-btn").addEventListener("click", () => {
    const userInput = {
      zodiac: document.getElementById("zodiac-select").value,
      coffee: document.getElementById("coffee-select").value,
      genres: Array.from(selected)
    };
    const rec = window.BookEngine.generateRecommendations(userInput);
    const resultsEl = document.getElementById("recommend-results");
    resultsEl.innerHTML = `
      <p class="mono hint" style="margin-top:16px;">${rec.explanation}</p>
      ${rec.books.map(b => `
        <div class="result-card">
          <h4>${b.title} <span class="pill">score ${b.match_score}</span></h4>
          <p class="result-meta">${b.author}, ${b.main_genre}</p>
          <p>${b.reason}</p>
        </div>
      `).join("")}
      <div class="result-card">
        <h4>paired perfume</h4>
        <p>${rec.perfume.name || "none found"} <span class="result-meta">by ${rec.perfume.brand || "unknown"}</span></p>
        <p class="result-meta">${rec.perfume.scent || ""}</p>
      </div>
      <div class="result-card">
        <h4>paired drink</h4>
        <p>${rec.drink.drink || "none found"}</p>
        <p class="result-meta">${(rec.drink.taste || []).join(", ")}</p>
      </div>
    `;
  });
}

/* ================= SYSTEMS ROOM (real frontend replicas: HRM, Shop, Hospital) ================= */
function initSystemsRoom() {
  const room = document.getElementById("project-room");
  const content = document.getElementById("room-content");
  const closeBtn = document.getElementById("room-close");
  if (!room) return;

  document.querySelectorAll("#systems-gallery [data-room]").forEach(card => {
    card.addEventListener("click", () => {
      const which = card.dataset.room;
      content.innerHTML = which === "hrm" ? renderHRMRoom() : which === "hospital" ? renderHospitalRoom() : renderShopRoom();
      wireRoomInteractions(which);
      room.classList.add("open");
    });
  });
  closeBtn.addEventListener("click", () => room.classList.remove("open"));
  room.addEventListener("click", e => { if (e.target === room) room.classList.remove("open"); });

  /* ---------- HRM: real Flutter theme (app_theme.dart) ---------- */
  function renderHRMRoom() {
    return `
      <h3>Full-Stack HRMS, real screens, replicated</h3>
      <p class="hint mono">actual colors and fonts from app_theme.dart (parchment, charcoal, sage, mutedPink). Flutter plus Spring Boot, MySQL, JWT (not deployed publicly)</p>
      <div class="room-tabs">
        <button class="room-tab active mono" data-tab="login">Login</button>
        <button class="room-tab mono" data-tab="employee">Employee App</button>
        <button class="room-tab mono" data-tab="admin">Admin App</button>
      </div>
      <div class="hrm-frame" id="hrm-frame"></div>
      <details style="margin-top:16px;"><summary class="mono small-caps" style="cursor:pointer;">schema</summary>
        <div class="schema-diagram">Employee --&lt; Department
   |            |
   +--&lt; Team ---+
   |
   +--&lt; LeaveRequest
   +--&lt; Task &gt;-- Project --&lt; Team
AccessAccount --&lt; Admin / Employee (RBAC via JWT)</div>
      </details>
    `;
  }

  /* ---------- Hospital: honest, API-first, every page ---------- */
  function renderHospitalRoom() {
    return `
      <h3>Hospital Management System, every page</h3>
      <p class="hint mono">honestly, this project never got a designed frontend, it's an API-first Spring Boot service, so the login page below is the literal real one. The screens after that are built directly from the real entity fields (Doctor, Patient, Appointment, Prescription, MedicationInventory, WorkOrder, SparePart) to walk through everything the API actually does.</p>
      <div class="room-tabs">
        <button class="room-tab active mono" data-tab="reallogin">Real login page</button>
        <button class="room-tab mono" data-tab="clinical">Clinical</button>
        <button class="room-tab mono" data-tab="pharmacy">Pharmacy</button>
        <button class="room-tab mono" data-tab="maintenance">Maintenance</button>
        <button class="room-tab mono" data-tab="api">Real API shapes</button>
      </div>
      <div id="hospital-panel"></div>
    `;
  }

  /* ---------- Shop: real JavaFX RIMA CRAFTS theme ---------- */
  function renderShopRoom() {
    return `
      <h3>RIMA CRAFTS, real screens, replicated</h3>
      <p class="hint mono">actual palette and store name from the real JavaFX source (near black, mauve, dark pink). Java, JavaFX, REST, MySQL (not deployed publicly)</p>
      <div class="room-tabs">
        <button class="room-tab active mono" data-tab="login">Login</button>
        <button class="room-tab mono" data-tab="shop">Shopper</button>
        <button class="room-tab mono" data-tab="admin">Admin</button>
        <button class="room-tab mono" data-tab="vendor">Vendor</button>
        <button class="room-tab mono" data-tab="delivery">Delivery</button>
        <button class="room-tab mono" data-tab="support">Support</button>
      </div>
      <div class="shop-frame" id="shop-frame"></div>
    `;
  }

  function wireRoomInteractions(which) {
    if (which === "hrm") wireHRM();
    else if (which === "hospital") wireHospital();
    else wireShop();
  }

  /* ================= HRM interactions ================= */
  function wireHRM() {
    const frame = document.getElementById("hrm-frame");
    const d = window.HRM_DATA;

    function screenLogin() {
      frame.innerHTML = `
        <div class="hrm-hero">
          <div class="hrm-hero-badge"><span class="picon" data-icon="briefcase" data-size="2.6"></span></div>
          <div class="hrm-hero-title">HRM System</div>
        </div>
        <div class="hrm-sheet">
          <h4 class="hrm-h">Welcome Back</h4>
          <p class="hrm-sub">Please sign in to continue</p>
          <label class="hrm-field">Username<input type="text" placeholder="rime.tazout" disabled></label>
          <label class="hrm-field">Password<input type="password" placeholder="........" disabled></label>
          <div class="hrm-forgot">Forgot Password?</div>
          <button class="hrm-btn-primary mono" data-go="employee">LOGIN as Rime (Employee)</button>
          <button class="hrm-btn-secondary mono" data-go="admin">LOGIN as Omar (Admin)</button>
          <p class="hrm-newhere">New here? <span>Create Account</span></p>
        </div>
      `;
      if (window.PixelArt) window.PixelArt.mountAllIcons(frame);
      frame.querySelectorAll("[data-go]").forEach(btn => btn.addEventListener("click", () => {
        setTab(btn.dataset.go);
        btn.dataset.go === "employee" ? screenEmployee() : screenAdmin();
      }));
    }

    function screenEmployee() {
      const me = d.employees[0];
      frame.innerHTML = `
        <div class="hrm-topbar">Dashboard <span class="hrm-logout"><span class="picon" data-icon="logout" data-size="0.9"></span> logout</span></div>
        <div class="hrm-body">
          <p class="hrm-greet-sm">Welcome back,</p>
          <h4 class="hrm-greet-lg">${me.name.split(" ")[0]}</h4>
          <div class="hrm-carousel">
            <div class="hrm-card" style="background:#FFADAD;"><span class="picon" data-icon="person" data-size="1.4"></span><span>My Profile</span></div>
            <div class="hrm-card" style="background:#B3E6B5;"><span class="picon" data-icon="people" data-size="1.1"></span><span>My Team</span></div>
            <div class="hrm-card" style="background:#BDB2FF;"><span class="picon" data-icon="folder" data-size="1.1"></span><span>My Projects</span></div>
            <div class="hrm-card" style="background:#CAFFBF;"><span class="picon" data-icon="clock" data-size="1.4"></span><span>Leave</span></div>
          </div>
          <h5 class="hrm-section-title">More Actions</h5>
          <div class="hrm-tile"><span><span class="picon" data-icon="card" data-size="1"></span> Company Directory</span> <span>&gt;</span></div>
          <div class="hrm-tile"><span><span class="picon" data-icon="gear" data-size="1"></span> Settings</span> <span>&gt;</span></div>
          <h5 class="hrm-section-title">my tasks</h5>
          ${d.tasks.filter(t => t.assignedTo === me.name).map(t => `
            <div class="hrm-tile"><div>${t.title}<div class="hrm-tile-meta">${t.project}, due ${t.dueDate}</div></div><span class="hrm-pill">${t.status}</span></div>`).join("")}
          <h5 class="hrm-section-title">my leave requests</h5>
          ${d.leaveRequests.filter(l => l.employee === me.name).map(l => `
            <div class="hrm-tile"><div>${l.leaveType}, ${l.startDate} to ${l.endDate}<div class="hrm-tile-meta">${l.reason}</div></div><span class="hrm-pill">${l.status}</span></div>`).join("")}
        </div>
      `;
      if (window.PixelArt) window.PixelArt.mountAllIcons(frame);
      frame.querySelector(".hrm-logout").addEventListener("click", () => { setTab("login"); screenLogin(); });
    }

    function screenAdmin() {
      frame.innerHTML = `
        <div class="hrm-topbar">Admin Dashboard <span class="hrm-logout"><span class="picon" data-icon="logout" data-size="0.9"></span> logout</span></div>
        <div class="hrm-body">
          <h4 class="hrm-greet-lg">Welcome, Admin!</h4>
          <div class="hrm-stats">
            <div class="hrm-stat" style="border-color:#3B82C4;"><b style="color:#3B82C4;">${d.employees.length}</b><span>Total Employees</span></div>
            <div class="hrm-stat" style="border-color:#E08A2E;"><b style="color:#E08A2E;">${d.leaveRequests.filter(l=>l.status==="PENDING").length}</b><span>Pending Leaves</span></div>
            <div class="hrm-stat" style="border-color:#3E9142;"><b style="color:#3E9142;">${d.projects.length}</b><span>Active Projects</span></div>
          </div>
          <h5 class="hrm-section-title">Quick Actions</h5>
          <div class="hrm-grid">
            ${["Manage Employees","Departments","All Teams","Projects and Tasks","Leave Approvals","Registrations","Advanced Search","Settings"].map((t,i)=>`
            <div class="hrm-action" style="--c:${["#3F51B5","#2196F3","#009688","#9C27B0","#FF9800","#4CAF50","#607D8B","#9E9E9E"][i]};">${t}</div>`).join("")}
          </div>
          <h5 class="hrm-section-title">Pending Leave Requests</h5>
          ${d.leaveRequests.map(l => `
            <div class="hrm-tile"><div>${l.employee}<div class="hrm-tile-meta">${l.leaveType} , ${l.status}</div></div>
            <button class="hrm-approve" data-approve="${l.id}">${l.status === "PENDING" ? "approve" : "done"}</button></div>`).join("")}
        </div>
      `;
      if (window.PixelArt) window.PixelArt.mountAllIcons(frame);
      frame.querySelectorAll("[data-approve]").forEach(btn => btn.addEventListener("click", () => {
        const item = d.leaveRequests.find(l => l.id === Number(btn.dataset.approve));
        if (item) item.status = "APPROVED";
        screenAdmin();
      }));
      frame.querySelector(".hrm-logout").addEventListener("click", () => { setTab("login"); screenLogin(); });
    }

    function setTab(name) {
      document.querySelectorAll("#project-room .room-tab").forEach(b => b.classList.toggle("active", b.dataset.tab === name));
    }
    document.querySelectorAll("#project-room .room-tab").forEach(btn => btn.addEventListener("click", () => {
      setTab(btn.dataset.tab);
      if (btn.dataset.tab === "login") screenLogin();
      else if (btn.dataset.tab === "employee") screenEmployee();
      else screenAdmin();
    }));
    screenLogin();
  }

  /* ================= Hospital interactions (honest, API-first, every page) ================= */
  function wireHospital() {
    const panel = document.getElementById("hospital-panel");
    const d = window.HOSPITAL_DATA;
    function renderTab(tab) {
      if (tab === "reallogin") {
        panel.innerHTML = `
          <p class="hint mono" style="margin-bottom:10px;">this is a faithful copy of the actual (bare, unstyled) static/index.html shipped in the repo, no CSS was ever added to it.</p>
          <div class="bare-browser">
            <div class="bare-browser-bar mono">localhost:8080</div>
            <div class="bare-browser-page">
              <h2>Login</h2>
              <form>
                <input type="email" placeholder="Email"><br><br>
                <input type="password" placeholder="Password"><br><br>
                <button type="button" id="bare-login-btn">Login</button>
              </form>
              <div id="bare-msg" class="mono" style="margin-top:8px; font-size:.8rem;"></div>
            </div>
          </div>
        `;
        document.getElementById("bare-login-btn").addEventListener("click", () => {
          document.getElementById("bare-msg").textContent = "This sends POST /api/auth/login. There is no live server here, but this is the exact real request the real page sends.";
        });
      } else if (tab === "clinical") {
        panel.innerHTML = `
          <h4>appointments</h4>
          <div class="demo-list">${d.appointments.map(a => `
            <div class="demo-list-item"><div>${a.patient} with ${a.doctor}<div class="dli-meta">${a.date} ${a.time}, ${a.reasonForVisit}${a.diagnosis ? ", " + a.diagnosis : ""}</div></div><span class="pill">${a.status}</span></div>`).join("")}</div>
          <h4>doctors</h4>
          <div class="demo-list">${d.doctors.map(doc => `
            <div class="demo-list-item"><div>${doc.name}<div class="dli-meta">${doc.specialization}, ${doc.yearsOfExperience} yrs, ${doc.email}</div></div><span class="pill">${doc.doctorId}</span></div>`).join("")}</div>
          <h4>patients</h4>
          <div class="demo-list">${d.patients.map(p => `
            <div class="demo-list-item"><div>${p.name}<div class="dli-meta">DOB ${p.dateOfBirth}, ${p.bloodGroup}, allergies: ${p.allergies}</div></div><span class="pill">${p.patientId}</span></div>`).join("")}</div>
        `;
      } else if (tab === "pharmacy") {
        panel.innerHTML = `
          <h4>active prescriptions</h4>
          <div class="demo-list">${d.prescriptions.map(p => `
            <div class="demo-list-item"><div>${p.medicationName}, ${p.patient}<div class="dli-meta">prescribed by ${p.doctor}, ${p.dosage}, ${p.frequency}, ${p.duration} days</div></div><span class="pill">${p.status}</span></div>`).join("")}</div>
          <h4>medication inventory</h4>
          <div class="demo-list">${d.medicationInventory.map(m => `
            <div class="demo-list-item"><div>${m.medicationName}<div class="dli-meta">reorder at ${m.reorderLevel}, $${m.unitPrice.toFixed(2)} per unit, stock ${m.currentStock}</div></div><span class="pill">${m.currentStock <= m.reorderLevel ? "low stock" : "in stock"}</span></div>`).join("")}</div>
        `;
      } else if (tab === "maintenance") {
        panel.innerHTML = `
          <h4>work orders</h4>
          <div class="demo-list">${d.workOrders.map(w => `
            <div class="demo-list-item"><div>${w.title}<div class="dli-meta">${w.location}, ${w.assignedTo}</div></div>
            <button class="demo-btn mono" style="font-size:.68rem;" data-wo="${w.workOrderNumber}">${w.status === "DONE" ? "done" : "mark done"}</button></div>`).join("")}</div>
          <h4>spare parts</h4>
          <div class="demo-list">${d.spareParts.map(s => `
            <div class="demo-list-item"><div>${s.partName}<div class="dli-meta">${s.category}, reorder at ${s.reorderLevel}</div></div><span class="pill">${s.stockQuantity} in stock</span></div>`).join("")}</div>
        `;
        panel.querySelectorAll("[data-wo]").forEach(btn => btn.addEventListener("click", () => {
          const w = d.workOrders.find(w => w.workOrderNumber === btn.dataset.wo);
          if (w) w.status = "DONE";
          renderTab("maintenance");
        }));
      } else {
        panel.innerHTML = `
          <p class="hint mono" style="margin-bottom:10px;">real endpoint shapes, from the actual entity fields (Doctor, Patient, Appointment, Prescription, WorkOrder):</p>
          <pre class="mono code-block">GET /api/doctors
${JSON.stringify(d.doctors, null, 2)}</pre>
          <pre class="mono code-block">GET /api/appointments
${JSON.stringify(d.appointments.slice(0,1), null, 2)}</pre>
          <pre class="mono code-block">GET /api/pharmacy/inventory
${JSON.stringify(d.medicationInventory.slice(0,1), null, 2)}</pre>
        `;
      }
    }
    document.querySelectorAll("#project-room .room-tab").forEach(btn => btn.addEventListener("click", () => {
      document.querySelectorAll("#project-room .room-tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderTab(btn.dataset.tab);
    }));
    renderTab("reallogin");
  }

  /* ================= Shop interactions (real JavaFX RIMA CRAFTS) ================= */
  function wireShop() {
    const frame = document.getElementById("shop-frame");
    const d = window.SHOP_DATA;

    function chrome(title, innerHtml) {
      return `
        <div class="shop-titlebar"><span class="shop-dot"></span><span class="shop-dot"></span><span class="shop-dot"></span><span class="shop-window-title mono">${title}</span></div>
        <div class="shop-body">${innerHtml}</div>
      `;
    }

    function screenLogin() {
      frame.innerHTML = chrome("RIMA CRAFTS, Login", `
        <div class="shop-login-canvas" id="shop-login-canvas"></div>
        <div class="shop-login-card">
          <div class="shop-brand">RIMA CRAFTS</div>
          <label class="shop-field mono">Email<input type="text" placeholder="you@rimacrafts.com" disabled></label>
          <label class="shop-field mono">Password<input type="password" placeholder="........" disabled></label>
          <button class="shop-btn-primary mono" data-go="shop">LOGIN as Shopper</button>
          <div class="shop-role-row mono">
            <button class="shop-btn-ghost" data-go="admin">Admin</button>
            <button class="shop-btn-ghost" data-go="vendor">Vendor</button>
            <button class="shop-btn-ghost" data-go="delivery">Delivery</button>
            <button class="shop-btn-ghost" data-go="support">Support</button>
          </div>
        </div>
      `);
      if (window.PixelArt) {
        const canvasHolder = document.getElementById("shop-login-canvas");
        const size = 24;
        const noiseGrid = Array.from({length: size}, () => Array.from({length: size}, () => (Math.random() < 0.06 ? 0 : null)));
        window.PixelArt.renderPixelArt(canvasHolder, noiseGrid, { 0: "#B84A6A" }, 6);
      }
      frame.querySelectorAll("[data-go]").forEach(btn => btn.addEventListener("click", () => {
        setTab(btn.dataset.go);
        renderByTab(btn.dataset.go);
      }));
    }

    function screenShop() {
      frame.innerHTML = chrome("RIMA CRAFTS, User", `
        <div class="shop-header">
          <span class="shop-store-name">RIMA CRAFTS</span>
          <span class="shop-header-actions mono">
            <span><span class="picon" data-icon="bell" data-size="0.7"></span> Notifications</span>
            <span><span class="picon" data-icon="receipt" data-size="0.7"></span> Order History</span>
            <span id="shop-chatbot-toggle" style="cursor:pointer; text-decoration:underline;"><span class="picon" data-icon="chat" data-size="0.7"></span> Chatbot</span>
            <span class="shop-logout-link" style="cursor:pointer; text-decoration:underline;"><span class="picon" data-icon="logout" data-size="0.7"></span> Logout</span>
          </span>
        </div>
        <div class="shop-columns">
          <div class="shop-sidebar mono">
            <div class="shop-sidebar-title">CATEGORIES</div>
            <div class="shop-cat">mug</div><div class="shop-cat">wallet</div><div class="shop-cat">macrame</div>
            <div class="shop-cat">jewelry</div><div class="shop-cat">pottery</div><div class="shop-cat">candle</div>
          </div>
          <div class="shop-grid" id="shop-product-grid">
            ${d.products.map(p => `
              <div class="shop-product-card">
                <div class="shop-p-name">${p.name}</div>
                <div class="shop-p-price">$${p.currentPrice.toFixed(2)}</div>
                <div class="shop-p-stock">Stock: ${p.stock}</div>
                <div class="shop-p-reviews"><span class="picon" data-icon="thumbUp" data-size="0.7"></span> ${8 + (p.soldCount % 7)} <span class="picon" data-icon="thumbDown" data-size="0.7"></span> ${p.soldCount % 3}</div>
              </div>`).join("")}
          </div>
          <div class="shop-cart mono">
            <div class="shop-sidebar-title">YOUR CART</div>
            <div id="shop-cart-rows"><p class="hint" style="opacity:.5;">empty, use the chatbot to add items</p></div>
            <div class="shop-cart-totals" id="shop-cart-totals"></div>
          </div>
        </div>
        <div id="shop-chatbot-panel" class="shop-chatbot-panel" style="display:none;">
          <div class="shop-sidebar-title">CHATBOT</div>
          <p class="hint mono">try, do you have any mugs, or how much is a candle, or add 1, or track order number 1043</p>
          <div id="shop-chat-log" class="mono"></div>
          <div class="shop-chat-input-row">
            <input id="shop-chat-input" type="text" placeholder="ask the shop assistant">
            <button class="shop-btn-primary mono" id="shop-chat-send">send</button>
          </div>
        </div>
      `);
      if (window.PixelArt) window.PixelArt.mountAllIcons(frame);

      frame.querySelector(".shop-logout-link").addEventListener("click", () => { setTab("login"); screenLogin(); });

      const chatToggle = document.getElementById("shop-chatbot-toggle");
      const chatPanel = document.getElementById("shop-chatbot-panel");
      chatToggle.addEventListener("click", () => {
        chatPanel.style.display = chatPanel.style.display === "none" ? "block" : "none";
      });

      const log = document.getElementById("shop-chat-log");
      function push(who, text) {
        const div = document.createElement("div");
        div.className = "shop-chat-line";
        div.innerHTML = `<strong>${who}:</strong> ${text}`;
        log.appendChild(div);
        log.scrollTop = log.scrollHeight;
      }
      push("bot", "Hello! Welcome to our shopping app. How can I help you today?");
      function renderCart() {
        const cart = window.ShopChatbot.getCart();
        const rows = document.getElementById("shop-cart-rows");
        const totals = document.getElementById("shop-cart-totals");
        if (!cart.length) { rows.innerHTML = `<p class="hint" style="opacity:.5;">empty, use the chatbot to add items</p>`; totals.innerHTML = ""; return; }
        rows.innerHTML = cart.map(p => `<div class="shop-cart-row"><span>${p.name}</span><span>$${p.currentPrice.toFixed(2)}</span></div>`).join("");
        const subtotal = cart.reduce((s, p) => s + p.currentPrice, 0);
        totals.innerHTML = `<div>Subtotal: $${subtotal.toFixed(2)}</div><div>Delivery Fee: $3.00</div><div class="shop-total">Total: $${(subtotal+3).toFixed(2)}</div>`;
      }
      function send() {
        const input = document.getElementById("shop-chat-input");
        const val = input.value.trim();
        if (!val) return;
        push("you", val);
        push("bot", window.ShopChatbot.processMessage(val));
        renderCart();
        input.value = "";
      }
      document.getElementById("shop-chat-send").addEventListener("click", send);
      document.getElementById("shop-chat-input").addEventListener("keydown", e => { if (e.key === "Enter") send(); });
    }

    function screenAdmin() {
      frame.innerHTML = chrome("Admin Page", `
        <div class="shop-role-header">Admin Dashboard <span class="shop-logout-link mono" style="cursor:pointer;"><span class="picon" data-icon="logout" data-size="0.7"></span> Logout</span></div>
        <div class="shop-btn-col">
          ${["My Profile","Manage Employees","Manage Orders","Manage Catalogue","Sales Reports","Team Chat"].map(t=>`<button class="shop-btn-ghost mono" style="width:100%;">${t}</button>`).join("")}
        </div>
        <div class="shop-sidebar-title" style="margin-top:16px;">MANAGE CATALOGUE</div>
        ${d.products.map(p => `<div class="shop-cart-row mono"><span>${p.name}</span><span>base $${p.basePrice.toFixed(2)} to current $${p.currentPrice.toFixed(2)}</span></div>`).join("")}
      `);
      if (window.PixelArt) window.PixelArt.mountAllIcons(frame);
      frame.querySelector(".shop-logout-link").addEventListener("click", () => { setTab("login"); screenLogin(); });
    }

    function screenVendor() {
      frame.innerHTML = chrome("Vendor Portal", `
        <div class="shop-role-header">Vendor Dashboard: clay.studio@shop.com <span class="shop-logout-link mono" style="cursor:pointer;"><span class="picon" data-icon="logout" data-size="0.7"></span> Logout</span></div>
        <div class="shop-btn-col">
          ${["My Profile","Manage My Products","Manage Promotions","Sales Reports","Team Chat"].map(t=>`<button class="shop-btn-ghost mono" style="width:100%;">${t}</button>`).join("")}
        </div>
        <div class="shop-sidebar-title" style="margin-top:16px;">MY PRODUCTS</div>
        ${d.products.filter(p=>p.vendorEmail==="clay.studio@shop.com").map(p => `<div class="shop-cart-row mono"><span>${p.name}</span><span>sold ${p.soldCount}</span></div>`).join("")}
      `);
      if (window.PixelArt) window.PixelArt.mountAllIcons(frame);
      frame.querySelector(".shop-logout-link").addEventListener("click", () => { setTab("login"); screenLogin(); });
    }

    function screenDelivery() {
      frame.innerHTML = chrome("Delivery Dashboard", `
        <div class="shop-role-header">Logged in as: delivery@rimacrafts.com <span class="shop-logout-link mono" style="cursor:pointer;"><span class="picon" data-icon="logout" data-size="0.7"></span> Logout</span></div>
        <div class="shop-sidebar-title">PENDING SHIPMENTS</div>
        ${d.shipments.filter(s=>s.status!=="DELIVERED").map(s => `
          <div class="shop-cart-row mono"><span>${s.productName} to ${s.customerName}</span>
          <button class="shop-btn-ghost" data-deliver="${s.id}">Mark Completed</button></div>`).join("") || `<p class="hint mono">none pending</p>`}
        <div class="shop-sidebar-title" style="margin-top:16px;">MY EARNINGS</div>
        <p class="hint mono">Earnings are calculated based on delivered shipments. Total so far: $${d.shipments.filter(s=>s.status==="DELIVERED").reduce((s,x)=>s+x.commission,0).toFixed(2)}</p>
      `);
      if (window.PixelArt) window.PixelArt.mountAllIcons(frame);
      frame.querySelectorAll("[data-deliver]").forEach(btn => btn.addEventListener("click", () => {
        const s = d.shipments.find(s => s.id === Number(btn.dataset.deliver));
        if (s) s.status = "DELIVERED";
        screenDelivery();
      }));
      frame.querySelector(".shop-logout-link").addEventListener("click", () => { setTab("login"); screenLogin(); });
    }

    function screenSupport() {
      frame.innerHTML = chrome("Customer Support Dashboard", `
        <div class="shop-role-header">Logged in as: support@rimacrafts.com <span class="shop-logout-link mono" style="cursor:pointer;"><span class="picon" data-icon="logout" data-size="0.7"></span> Logout</span></div>
        <table class="shop-table mono">
          <thead><tr><th>ID</th><th>Issue Type</th><th>Order ID</th><th>Description</th><th>Status</th></tr></thead>
          <tbody>${d.tickets.map(t => `<tr><td>${t.id}</td><td>${t.issueType.replaceAll("_"," ")}</td><td>${t.orderId}</td><td>${t.description}</td><td>${t.status}</td></tr>`).join("")}</tbody>
        </table>
      `);
      if (window.PixelArt) window.PixelArt.mountAllIcons(frame);
      frame.querySelector(".shop-logout-link").addEventListener("click", () => { setTab("login"); screenLogin(); });
    }

    function setTab(name) {
      document.querySelectorAll("#project-room .room-tab").forEach(b => b.classList.toggle("active", b.dataset.tab === name));
    }
    function renderByTab(name) {
      ({ login: screenLogin, shop: screenShop, admin: screenAdmin, vendor: screenVendor, delivery: screenDelivery, support: screenSupport })[name]();
    }
    document.querySelectorAll("#project-room .room-tab").forEach(btn => btn.addEventListener("click", () => {
      setTab(btn.dataset.tab);
      renderByTab(btn.dataset.tab);
    }));
    screenLogin();
  }
}

/* ================= COUNTER TIMELINE ================= */
function initCounterTimeline() {
  const el = document.getElementById("counter-timeline");
  if (!el || !window.PixelArt) return;
  const items = [
    { when: "Jul to Aug 2025, and June to July 2026", what: "Capgemini, Software Engineer Intern", detail: "Angular, TypeScript, UI/UX, 3D data viz, and Java Spring Boot" },
    { when: "Sep 2025 onward", what: "Association NIA, Think Tank", detail: "Co-writer of a published public policy book on AI in healthcare", link: "https://associationnia.org/publications/?trk=public_post_comment-text" },
    { when: "Sep to Oct 2025", what: "SIST British Education", detail: "Sales, admissions, event coordination, public speaking" },
    { when: "2024 onward", what: "Cardiff Metropolitan University", detail: "B.Sc. Software Engineering" }
  ];
  items.forEach(it => {
    const div = document.createElement("div");
    div.className = "counter-item";
    const cupHolder = document.createElement("div");
    cupHolder.className = "mini-cup";
    const { g, palette } = window.PixelArt.buildCoffeeCupGrid();
    const keys = Object.keys(palette);
    const idxGrid = window.PixelArt.indexGrid(g, keys);
    window.PixelArt.renderPixelArt(cupHolder, idxGrid, window.PixelArt.paletteFor(palette), 5);
    div.appendChild(cupHolder);
    const h4 = document.createElement("h4");
    if (it.link) {
      h4.innerHTML = `<a href="${it.link}" target="_blank" rel="noopener">${it.what}</a>`;
    } else {
      h4.textContent = it.what;
    }
    const p = document.createElement("p"); p.textContent = it.detail;
    const span = document.createElement("span"); span.textContent = it.when;
    div.appendChild(h4); div.appendChild(p); div.appendChild(span);
    if (it.link) {
      const sub = document.createElement("p");
      sub.className = "hint mono";
      sub.style.marginTop = "4px";
      sub.textContent = "This links to NIA's full published research, including the book I co-wrote.";
      div.appendChild(sub);
    }
    el.appendChild(div);
  });
}

/* ================= POEM EXCERPTS (real poems, from her own books) ================= */
function initPoemExcerpts() {
  const el = document.getElementById("poem-excerpts");
  if (!el || !window.POEMS_DATA) return;
  const books = [window.POEMS_DATA.moon, window.POEMS_DATA.roses];
  books.forEach(book => {
    const wrap = document.createElement("div");
    wrap.className = "poem-book-block";
    const h4 = document.createElement("h4");
    h4.textContent = `from ${book.title}`;
    wrap.appendChild(h4);
    book.excerpts.forEach(ex => {
      const details = document.createElement("details");
      details.className = "poem-details";
      const summary = document.createElement("summary");
      summary.className = "mono";
      summary.textContent = ex.label;
      const p = document.createElement("pre");
      p.className = "poem-text";
      p.textContent = ex.text;
      details.appendChild(summary);
      details.appendChild(p);
      wrap.appendChild(details);
    });
    el.appendChild(wrap);
  });
}
