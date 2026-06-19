const STORE = {
  users: "earnHubUsers",
  videos: "earnHubVideos",
  requests: "earnHubRequests",
  session: "earnHubSession",
  admin: "earnHubAdminSession"
};

const WHATSAPP_NUMBER = "94762041031";
const ADMIN_EMAIL = "admin@earnhub.lk";
const ADMIN_CODE = "1234";

const defaultVideos = [
  {
    id: "v001",
    title: "Data Entry Starter Lesson",
    description: "Learn accurate data entry, basic spreadsheet workflow, file organisation and how to follow client instructions correctly.",
    category: "Data Entry",
    level: "Beginner",
    duration: "38 min",
    price: 1500,
    icon: "⌨️",
    gradient: "linear-gradient(135deg, #071526, #1667f2)"
  },
  {
    id: "v002",
    title: "AI Content Creation Basics",
    description: "Learn prompt writing, content outlines, captions, blog ideas and safe AI-assisted content workflow for small businesses.",
    category: "AI Content",
    level: "Basic",
    duration: "44 min",
    price: 1800,
    icon: "✍️",
    gradient: "linear-gradient(135deg, #0d2138, #16c784)"
  },
  {
    id: "v003",
    title: "Social Media Management Guide",
    description: "Learn post planning, reply handling, content calendar creation and practical page management basics.",
    category: "Social Media",
    level: "Basic",
    duration: "42 min",
    price: 1700,
    icon: "📣",
    gradient: "linear-gradient(135deg, #071526, #15d4ff)"
  },
  {
    id: "v004",
    title: "Graphic Design Basics",
    description: "Understand poster layouts, banner design, colour matching, typography and client-ready visual presentation.",
    category: "Design",
    level: "Beginner",
    duration: "35 min",
    price: 1600,
    icon: "🎨",
    gradient: "linear-gradient(135deg, #1e2f55, #f3c969)"
  },
  {
    id: "v005",
    title: "Freelancing Starter Guide",
    description: "Learn how to choose a service, build a simple portfolio, write proposals and communicate professionally with clients.",
    category: "Freelancing",
    level: "Beginner",
    duration: "51 min",
    price: 2000,
    icon: "🤝",
    gradient: "linear-gradient(135deg, #0a2140, #16c784)"
  },
  {
    id: "v006",
    title: "Website Business Starter Guide",
    description: "Learn website business ideas, local client presentation, simple pricing and delivery workflow for small projects.",
    category: "Website Business",
    level: "Intermediate",
    duration: "48 min",
    price: 2200,
    icon: "🌐",
    gradient: "linear-gradient(135deg, #071526, #0c63d8)"
  },
  {
    id: "v007",
    title: "Online Customer Support Basics",
    description: "Learn polite customer replies, issue logging, follow-up notes and basic online support standards.",
    category: "Customer Support",
    level: "Beginner",
    duration: "33 min",
    price: 1400,
    icon: "🎧",
    gradient: "linear-gradient(135deg, #071526, #15d4ff)"
  },
  {
    id: "v008",
    title: "Digital Marketing Fundamentals",
    description: "Understand target audiences, content flow, simple promotion ideas and small business growth planning.",
    category: "Digital Marketing",
    level: "Basic",
    duration: "46 min",
    price: 1900,
    icon: "📈",
    gradient: "linear-gradient(135deg, #0d2138, #f3c969)"
  }
];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function readStore(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.warn(`Could not read ${key}`, error);
    return fallback;
  }
}

function writeStore(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function createId(prefix = "id") {
  return `${prefix}_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

function money(value) {
  return `LKR ${Number(value || 0).toLocaleString("en-LK")}`;
}

function getVideos() {
  const saved = readStore(STORE.videos, null);
  if (!Array.isArray(saved) || saved.length === 0) {
    writeStore(STORE.videos, defaultVideos);
    return defaultVideos;
  }
  return saved;
}

function getUsers() {
  return readStore(STORE.users, []);
}

function getRequests() {
  return readStore(STORE.requests, []);
}

function currentUser() {
  const email = localStorage.getItem(STORE.session);
  if (!email) return null;
  return getUsers().find((user) => user.email === email) || null;
}

function isAdminLogged() {
  return localStorage.getItem(STORE.admin) === "yes";
}

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function statusLabel(status) {
  if (status === "approved") return `<span class="status-badge status-approved">✅ Approved</span>`;
  if (status === "rejected") return `<span class="status-badge status-rejected">✕ Rejected</span>`;
  return `<span class="status-badge status-pending">⏳ Pending Approval</span>`;
}

function latestRequestFor(videoId, email) {
  return getRequests()
    .filter((req) => req.videoId === videoId && req.email === email)
    .sort((a, b) => b.createdAt - a.createdAt)[0];
}

function showMessage(element, text, isError = false) {
  if (!element) return;
  element.textContent = text;
  element.classList.toggle("error", isError);
}

function renderVideos(searchText = "") {
  const grid = $("#videoGrid");
  if (!grid) return;

  const user = currentUser();
  const query = searchText.trim().toLowerCase();
  const videos = getVideos().filter((video) => {
    const bag = `${video.title} ${video.description} ${video.category} ${video.level}`.toLowerCase();
    return bag.includes(query);
  });

  if (videos.length === 0) {
    grid.innerHTML = `<div class="empty-state">No video matched your search.</div>`;
    return;
  }

  grid.innerHTML = videos.map((video) => {
    const request = user ? latestRequestFor(video.id, user.email) : null;
    const approved = request?.status === "approved";
    const pending = request?.status === "pending";
    const rejected = request?.status === "rejected";
    const lockText = approved
      ? "🔓 Admin has approved this video. You can watch it now."
      : pending
        ? "🔒 Your access request is waiting for admin approval."
        : rejected
          ? "🔒 Your request was rejected. Contact WhatsApp support if needed."
          : "🔒 Admin approval is required to watch this video.";

    const mainButton = approved
      ? `<button class="btn btn-primary watch-video" data-id="${video.id}">Watch Video</button>`
      : `<button class="btn btn-primary request-video" data-id="${video.id}">Request Access</button>`;

    const supportButton = approved
      ? `<button class="btn btn-soft request-video" data-id="${video.id}">Send WhatsApp Again</button>`
      : `<button class="btn btn-soft whatsapp-only" data-id="${video.id}">Ask on WhatsApp</button>`;

    return `
      <article class="video-card reveal visible">
        <div class="video-thumb" style="background:${video.gradient || "linear-gradient(135deg, #071526, #1667f2)"}">
          <span>${video.icon || "🎬"} ${video.category || "Video"}</span>
          <strong>${video.title}</strong>
        </div>
        <h3>${video.title}</h3>
        <p>${video.description}</p>
        <div class="video-meta">
          <span>${video.level || "Beginner"}</span>
          <span>${video.duration || "30 min"}</span>
          <span>${money(video.price)}</span>
        </div>
        ${request ? statusLabel(request.status) : `<span class="status-badge status-pending">Approval Required</span>`}
        <div class="lock-message">${lockText}</div>
        <div class="video-actions">${mainButton}${supportButton}</div>
      </article>
    `;
  }).join("");

  bindVideoButtons();
}

function bindVideoButtons() {
  $$(".request-video").forEach((button) => {
    button.addEventListener("click", () => openRequestModal(button.dataset.id));
  });

  $$(".whatsapp-only").forEach((button) => {
    button.addEventListener("click", () => {
      const video = getVideos().find((item) => item.id === button.dataset.id);
      const message = `Hello Earn Hub, I want more details about the video: ${video?.title || "Video Lesson"}.`;
      window.open(whatsappLink(message), "_blank");
    });
  });

  $$(".watch-video").forEach((button) => {
    button.addEventListener("click", () => openVideoPlayer(button.dataset.id));
  });
}

function openRequestModal(videoId) {
  const modal = $("#requestModal");
  if (!modal) return;

  const video = getVideos().find((item) => item.id === videoId);
  if (!video) return;

  const user = currentUser();
  $("#selectedVideoId").value = video.id;
  $("#modalVideoTitle").textContent = video.title;
  $("#modalVideoDescription").textContent = `${video.description} Price: ${money(video.price)}`;
  $("#requestName").value = user?.name || "";
  $("#requestPhone").value = user?.phone || "";
  $("#requestNote").value = "";
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closeRequestModal() {
  const modal = $("#requestModal");
  if (!modal) return;
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

function openVideoPlayer(videoId) {
  const modal = $("#videoModal");
  if (!modal) return;

  const video = getVideos().find((item) => item.id === videoId);
  const user = currentUser();
  const request = user ? latestRequestFor(videoId, user.email) : null;
  if (!user || request?.status !== "approved") {
    openRequestModal(videoId);
    return;
  }

  $("#playerTitle").textContent = video?.title || "Video Lesson";
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closeVideoPlayer() {
  const modal = $("#videoModal");
  if (!modal) return;
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

function handleRequestSubmit(event) {
  event.preventDefault();
  const user = currentUser();
  if (!user) {
    alert("Please register or login before requesting video access.");
    closeRequestModal();
    location.href = "index.html#account";
    return;
  }

  const videoId = $("#selectedVideoId").value;
  const video = getVideos().find((item) => item.id === videoId);
  if (!video) return;

  const name = $("#requestName").value.trim();
  const phone = $("#requestPhone").value.trim();
  const note = $("#requestNote").value.trim();
  const requests = getRequests();

  requests.push({
    id: createId("req"),
    videoId,
    videoTitle: video.title,
    price: video.price,
    name,
    phone,
    email: user.email,
    note,
    status: "pending",
    createdAt: Date.now(),
    updatedAt: Date.now()
  });
  writeStore(STORE.requests, requests);

  const message = [
    "Hello Earn Hub,",
    "I want to request access to the following individual video.",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${user.email}`,
    `Selected Video: ${video.title}`,
    `Price: ${money(video.price)}`,
    note ? `Note: ${note}` : "Note: No additional note",
    "Please check my payment/confirmation and approve access."
  ].join("\n");

  closeRequestModal();
  renderVideos($("#videoSearch")?.value || "");
  updateCustomerDashboard();
  updateAdminDashboard();
  window.open(whatsappLink(message), "_blank");
}

function handleRegister(event) {
  event.preventDefault();
  const name = $("#registerName").value.trim();
  const phone = $("#registerPhone").value.trim();
  const email = $("#registerEmail").value.trim().toLowerCase();
  const password = $("#registerPassword").value;
  const users = getUsers();

  if (users.some((user) => user.email === email)) {
    showMessage($("#registerMessage"), "An account already exists with this email.", true);
    return;
  }

  users.push({ id: createId("user"), name, phone, email, password, createdAt: Date.now() });
  writeStore(STORE.users, users);
  localStorage.setItem(STORE.session, email);
  showMessage($("#registerMessage"), "Account created successfully. You are now logged in.");
  event.target.reset();
  updateCustomerDashboard();
  renderVideos($("#videoSearch")?.value || "");
}

function handleLogin(event) {
  event.preventDefault();
  const email = $("#loginEmail").value.trim().toLowerCase();
  const password = $("#loginPassword").value;
  const user = getUsers().find((item) => item.email === email && item.password === password);

  if (!user) {
    showMessage($("#loginMessage"), "Email or password is incorrect.", true);
    return;
  }

  localStorage.setItem(STORE.session, email);
  showMessage($("#loginMessage"), "Login successful.");
  event.target.reset();
  updateCustomerDashboard();
  renderVideos($("#videoSearch")?.value || "");
}

function updateCustomerDashboard() {
  const box = $("#customerDashboard");
  if (!box) return;

  const user = currentUser();
  if (!user) {
    box.classList.remove("show");
    return;
  }

  box.classList.add("show");
  $("#customerName").textContent = user.name;
  $("#profileDetails").textContent = `Name: ${user.name} | Phone: ${user.phone} | Email: ${user.email}`;

  const userRequests = getRequests().filter((req) => req.email === user.email).sort((a, b) => b.createdAt - a.createdAt);
  const approved = userRequests.filter((req) => req.status === "approved");
  const pending = userRequests.filter((req) => req.status === "pending");
  $("#myVideoCount").textContent = approved.length;
  $("#pendingCount").textContent = pending.length;
  $("#approvedCount").textContent = approved.length;

  const list = $("#myCoursesList");
  if (!userRequests.length) {
    list.className = "request-list empty-state";
    list.textContent = "No video access requests yet.";
    return;
  }

  list.className = "request-list";
  list.innerHTML = userRequests.map((req) => `
    <article class="request-item">
      <strong>${req.videoTitle}</strong>
      <p>Price: ${money(req.price)} | Requested: ${new Date(req.createdAt).toLocaleDateString("en-LK")}</p>
      ${statusLabel(req.status)}
      <div class="request-actions">
        ${req.status === "approved" ? `<button class="btn btn-primary watch-video" data-id="${req.videoId}">Watch Video</button>` : ""}
        <button class="btn btn-soft customer-whatsapp" data-id="${req.id}">Ask WhatsApp</button>
      </div>
    </article>
  `).join("");

  bindVideoButtons();
  $$(".customer-whatsapp").forEach((button) => {
    button.addEventListener("click", () => {
      const req = getRequests().find((item) => item.id === button.dataset.id);
      if (!req) return;
      const message = `Hello Earn Hub, I want to check my video access request. Video: ${req.videoTitle}. Name: ${req.name}. Phone: ${req.phone}.`;
      window.open(whatsappLink(message), "_blank");
    });
  });
}

function handleAdminLogin(event) {
  event.preventDefault();
  const email = $("#adminEmail").value.trim().toLowerCase();
  const code = $("#adminCode").value.trim();

  if (email !== ADMIN_EMAIL || code !== ADMIN_CODE) {
    showMessage($("#adminLoginMessage"), "Admin email or code is incorrect.", true);
    return;
  }

  localStorage.setItem(STORE.admin, "yes");
  showMessage($("#adminLoginMessage"), "Admin login successful.");
  event.target.reset();
  updateAdminDashboard();
}

function updateAdminDashboard() {
  const panel = $("#adminPanel");
  if (!panel) return;

  const loginBox = $("#adminLoginBox");
  const logged = isAdminLogged();
  panel.classList.toggle("show", logged);
  loginBox?.classList.toggle("compact-logged", logged);
  if (!logged) return;

  const users = getUsers();
  const videos = getVideos();
  const requests = getRequests().sort((a, b) => b.createdAt - a.createdAt);
  const pending = requests.filter((req) => req.status === "pending");
  const approved = requests.filter((req) => req.status === "approved");
  const income = approved.reduce((sum, req) => sum + Number(req.price || 0), 0);

  $("#adminMembers").textContent = users.length;
  $("#adminVideos").textContent = videos.length;
  $("#adminPending").textContent = pending.length;
  $("#adminApproved").textContent = approved.length;
  $("#adminIncome").textContent = money(income);

  const requestBox = $("#adminRequests");
  if (requestBox) {
    if (!requests.length) {
      requestBox.className = "request-list empty-state";
      requestBox.textContent = "No requests yet.";
    } else {
      requestBox.className = "request-list";
      requestBox.innerHTML = requests.map((req) => `
        <article class="request-item ${req.status}">
          <strong>${req.videoTitle}</strong>
          <p>Name: ${req.name} | Phone: ${req.phone} | Email: ${req.email}</p>
          <p>Price: ${money(req.price)} | Note: ${req.note || "No note"}</p>
          ${statusLabel(req.status)}
          <div class="request-actions">
            <button class="btn btn-primary approve-request" data-id="${req.id}" ${req.status === "approved" ? "disabled" : ""}>Approve</button>
            <button class="btn btn-danger reject-request" data-id="${req.id}" ${req.status === "rejected" ? "disabled" : ""}>Reject</button>
            <button class="btn btn-soft admin-whatsapp" data-id="${req.id}">WhatsApp</button>
          </div>
        </article>
      `).join("");
    }
  }

  const videoBox = $("#adminVideoList");
  if (videoBox) {
    videoBox.innerHTML = videos.map((video) => `
      <div class="mini-video-item">
        <div><span>${video.title}</span><small>${money(video.price)} | ${video.level}</small></div>
        <button class="btn btn-danger delete-video" data-id="${video.id}">Delete</button>
      </div>
    `).join("");
  }

  bindAdminButtons();
}

function bindAdminButtons() {
  $$(".approve-request").forEach((button) => {
    button.addEventListener("click", () => changeRequestStatus(button.dataset.id, "approved"));
  });

  $$(".reject-request").forEach((button) => {
    button.addEventListener("click", () => changeRequestStatus(button.dataset.id, "rejected"));
  });

  $$(".admin-whatsapp").forEach((button) => {
    button.addEventListener("click", () => {
      const req = getRequests().find((item) => item.id === button.dataset.id);
      if (!req) return;
      const message = `Hello ${req.name}, this is Earn Hub admin regarding your video access request: ${req.videoTitle}.`;
      window.open(whatsappLink(message), "_blank");
    });
  });

  $$(".delete-video").forEach((button) => {
    button.addEventListener("click", () => deleteVideo(button.dataset.id));
  });
}

function changeRequestStatus(id, status) {
  const requests = getRequests().map((req) => req.id === id ? { ...req, status, updatedAt: Date.now() } : req);
  writeStore(STORE.requests, requests);
  updateAdminDashboard();
  updateCustomerDashboard();
  renderVideos($("#videoSearch")?.value || "");
}

function handleAddVideo(event) {
  event.preventDefault();
  const title = $("#newVideoTitle").value.trim();
  const description = $("#newVideoDescription").value.trim();
  const price = Number($("#newVideoPrice").value || 0);
  const level = $("#newVideoLevel").value.trim();
  const videos = getVideos();

  videos.unshift({
    id: createId("video"),
    title,
    description,
    category: "New Lesson",
    level,
    duration: "New video",
    price,
    icon: "🎬",
    gradient: "linear-gradient(135deg, #071526, #16c784)"
  });

  writeStore(STORE.videos, videos);
  event.target.reset();
  showMessage($("#addVideoMessage"), "New video added successfully.");
  updateAdminDashboard();
  renderVideos($("#videoSearch")?.value || "");
}

function deleteVideo(id) {
  if (!confirm("Do you want to delete this video?")) return;
  const videos = getVideos().filter((video) => video.id !== id);
  writeStore(STORE.videos, videos);
  updateAdminDashboard();
  renderVideos($("#videoSearch")?.value || "");
}

function clearRejectedRequests() {
  const keep = getRequests().filter((req) => req.status !== "rejected");
  writeStore(STORE.requests, keep);
  updateAdminDashboard();
}

function initNavigation() {
  const toggle = $("#menuToggle");
  const links = $("#navLinks");
  toggle?.addEventListener("click", () => {
    toggle.classList.toggle("active");
    links?.classList.toggle("active");
  });

  $$("#navLinks a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle?.classList.remove("active");
      links?.classList.remove("active");
    });
  });
}

function initTabs() {
  $$(".tab-btn").forEach((button) => {
    button.addEventListener("click", () => {
      $$(".tab-btn").forEach((btn) => btn.classList.remove("active"));
      $$(".tab-panel").forEach((panel) => panel.classList.remove("active"));
      button.classList.add("active");
      $(`#${button.dataset.tab}`)?.classList.add("active");
    });
  });
}

function initReveal() {
  const items = $$(".reveal");
  if (!items.length || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((item) => observer.observe(item));
}

function botReply(message) {
  const text = message.toLowerCase();
  if (text.includes("access") || text.includes("video") || text.includes("watch")) {
    return "Choose one video and click Request Access. Then send the WhatsApp message. After admin approval, that single video will unlock in your dashboard.";
  }
  if (text.includes("income") || text.includes("money") || text.includes("guarantee")) {
    return "Earn Hub does not guarantee income. It provides learning guidance. Your results depend on practice, time, skill level and available opportunities.";
  }
  if (text.includes("whatsapp") || text.includes("payment") || text.includes("confirm")) {
    return "All confirmation is handled manually through WhatsApp: 0762041031. This demo does not include card payments or payment gateways.";
  }
  if (text.includes("admin") || text.includes("approval") || text.includes("approve")) {
    return "Admin uses the separate admin.html page to review requests. Admin can approve or reject each selected video request one by one.";
  }
  if (text.includes("mobile") || text.includes("phone")) {
    return "Yes. Earn Hub is mobile-first and works on phones, tablets, laptops and desktop screens.";
  }
  return "I can help with video access, WhatsApp confirmation, admin approval, online work categories and safe income expectations. Ask your question clearly.";
}

function addChatMessage(text, type = "bot") {
  const body = $("#chatBody");
  if (!body) return;
  const div = document.createElement("div");
  div.className = type === "user" ? "user-message" : "bot-message";
  div.textContent = text;
  body.appendChild(div);
  body.scrollTop = body.scrollHeight;
}

function initChatbot() {
  const fab = $("#chatFab");
  const widget = $("#chatWidget");
  if (!fab || !widget) return;

  fab.addEventListener("click", () => {
    widget.classList.toggle("show");
    widget.setAttribute("aria-hidden", widget.classList.contains("show") ? "false" : "true");
  });

  $("#chatClose")?.addEventListener("click", () => {
    widget.classList.remove("show");
    widget.setAttribute("aria-hidden", "true");
  });

  $$("[data-chat]").forEach((button) => {
    button.addEventListener("click", () => {
      const text = button.dataset.chat;
      addChatMessage(text, "user");
      setTimeout(() => addChatMessage(botReply(text)), 250);
    });
  });

  $("#chatForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = $("#chatInput");
    const text = input.value.trim();
    if (!text) return;
    addChatMessage(text, "user");
    input.value = "";
    setTimeout(() => addChatMessage(botReply(text)), 300);
  });
}

function initForms() {
  $("#registerPanel")?.addEventListener("submit", handleRegister);
  $("#loginPanel")?.addEventListener("submit", handleLogin);
  $("#requestForm")?.addEventListener("submit", handleRequestSubmit);
  $("#adminLoginForm")?.addEventListener("submit", handleAdminLogin);
  $("#addVideoForm")?.addEventListener("submit", handleAddVideo);
  $("#clearRejectedBtn")?.addEventListener("click", clearRejectedRequests);

  $("#logoutBtn")?.addEventListener("click", () => {
    localStorage.removeItem(STORE.session);
    updateCustomerDashboard();
    renderVideos($("#videoSearch")?.value || "");
  });

  $("#adminLogoutBtn")?.addEventListener("click", () => {
    localStorage.removeItem(STORE.admin);
    updateAdminDashboard();
  });

  $("#contactForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    showMessage($("#contactMessage"), "Message prepared. In a real website this must be sent through a backend/contact service.");
    event.target.reset();
  });
}

function initModal() {
  $("#closeModal")?.addEventListener("click", closeRequestModal);
  $("#closeVideoModal")?.addEventListener("click", closeVideoPlayer);

  $("#requestModal")?.addEventListener("click", (event) => {
    if (event.target.id === "requestModal") closeRequestModal();
  });

  $("#videoModal")?.addEventListener("click", (event) => {
    if (event.target.id === "videoModal") closeVideoPlayer();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeRequestModal();
      closeVideoPlayer();
    }
  });
}

function initSearch() {
  const search = $("#videoSearch");
  search?.addEventListener("input", () => renderVideos(search.value));
}

function initWhatsapp() {
  const btn = $("#mainWhatsappBtn");
  if (btn) {
    btn.href = whatsappLink("Hello Earn Hub, I want details about video access and digital work guidance.");
  }
}

function initYear() {
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
}

function initDemoData() {
  getVideos();
}

document.addEventListener("DOMContentLoaded", () => {
  initDemoData();
  initNavigation();
  initTabs();
  initReveal();
  initForms();
  initModal();
  initSearch();
  initWhatsapp();
  initChatbot();
  initYear();
  renderVideos();
  updateCustomerDashboard();
  updateAdminDashboard();
});
