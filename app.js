const STORE_KEY = "simpleVibeStartups";

function slugify(text) {
  return text
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06ff\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function normalizeServices(services) {
  if (!Array.isArray(services)) return [];

  return services
    .map((service) => {
      if (typeof service === "string") {
        const title = service.trim();
        return title
          ? {
              title,
              description: "",
              image: "",
              price: ""
            }
          : null;
      }

      if (service && typeof service === "object") {
        const title = (service.title || "").toString().trim();
        const description = (service.description || "").toString().trim();
        const image = (service.image || "").toString().trim();
        const price = (service.price || "").toString().trim();
        if (!title && !description && !image && !price) return null;
        return {
          title: title || "Service",
          description,
          image,
          price
        };
      }

      return null;
    })
    .filter(Boolean);
}

function getStartups() {
  const raw = localStorage.getItem(STORE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      return parsed.map((item) => ({ ...item, services: normalizeServices(item.services) }));
    } catch (e) {
      return [];
    }
  }

  const seed = [
    {
      id: "sv-seed-1",
      founderName: "Simple Vibe Team",
      founderEmail: "hello@simplevibe.com",
      name: "Pulse Kitchen",
      category: "FoodTech",
      description: "A modern order and operations solution for small and mid-size restaurants.",
      contact: "mailto:hello@simplevibe.com",
      logo: "assets/logo.svg",
      services: [
        {
          title: "Smart POS",
          description: "A fast billing and inventory station for small restaurants.",
          image: "",
          price: "$29/mo"
        },
        {
          title: "Online Ordering Setup",
          description: "Launch delivery and pickup flows with branded pages.",
          image: "",
          price: ""
        },
        {
          title: "Kitchen Dashboard",
          description: "Live queue management for kitchen teams.",
          image: "",
          price: "$19/mo"
        }
      ],
      status: "approved",
      slug: "pulse-kitchen",
      createdAt: new Date().toISOString()
    }
  ];
  saveStartups(seed);
  return seed;
}

function saveStartups(data) {
  localStorage.setItem(STORE_KEY, JSON.stringify(data));
}

function showNotice(container, message, type = "") {
  container.innerHTML = `<div class="notice ${type}">${message}</div>`;
}

function renderStartupCard(item, mode = "marketplace") {
  const statusText =
    item.status === "approved" ? "Approved" : item.status === "rejected" ? "Rejected" : "Pending Review";

  const services = normalizeServices(item.services);
  const servicePreview = services.slice(0, 3).map((s) => `<li>${s.title}</li>`).join("");
  const createdAtText = item.createdAt ? new Date(item.createdAt).toLocaleString() : "N/A";

  const base = `
    <article class="panel startup-card">
      <div class="startup-top">
        <div>
          <h3>${item.name}</h3>
          <p class="muted">${item.category}</p>
        </div>
        <span class="badge ${item.status}">${statusText}</span>
      </div>
      <p>${item.description}</p>
      <ul class="service-list">${servicePreview || "<li>No services listed yet</li>"}</ul>
  `;

  if (mode === "admin") {
    const serviceCards = services.length
      ? services
          .map(
            (service) => `
              <article class="admin-service-card">
                <img class="admin-service-image" src="${service.image || item.logo || "assets/logo.svg"}" alt="${service.title || "Service"}" />
                <div class="admin-service-body">
                  <div class="admin-service-head">
                    <h5>${service.title || "Service"}</h5>
                    ${service.price ? `<span class="price-tag">${service.price}</span>` : ""}
                  </div>
                  <p>${service.description || "No description provided."}</p>
                </div>
              </article>
            `
          )
          .join("")
      : '<div class="notice">No services listed yet.</div>';

    const ownerDetails = `
      <div class="admin-owner-box">
        <div class="admin-startup-head">
          <img class="admin-startup-logo" src="${item.logo || "assets/logo.svg"}" alt="${item.name}" />
          <div>
            <h4>${item.name}</h4>
            <p><strong>Category:</strong> ${item.category || "N/A"}</p>
          </div>
        </div>
        <p><strong>Startup Description:</strong> ${item.description || "N/A"}</p>
      </div>
      <div class="admin-owner-box">
        <h4>Owner Details</h4>
        <div class="admin-detail-grid">
          <p><strong>Founder Name:</strong> ${item.founderName || "N/A"}</p>
          <p><strong>Founder Email:</strong> ${item.founderEmail || "N/A"}</p>
          <p><strong>Contact Link:</strong> <a href="${item.contact}" target="_blank" rel="noopener noreferrer">${item.contact || "N/A"}</a></p>
          <p><strong>Submitted At:</strong> ${createdAtText}</p>
          <p><strong>Public Slug:</strong> ${item.slug || "N/A"}</p>
          <p><strong>Public Page:</strong> <a href="startup.html?slug=${item.slug}">startup.html?slug=${item.slug}</a></p>
        </div>
      </div>
      <div class="admin-owner-box">
        <h4>Service Details</h4>
        <div class="admin-service-grid">${serviceCards}</div>
      </div>
      <div class="admin-owner-box">
        <h4>Quick Contact</h4>
        <div class="inline-actions">
          <a class="btn btn-small" href="${item.contact}" target="_blank" rel="noopener noreferrer">Contact Startup</a>
          ${item.status === "approved" ? `<a class="btn btn-small btn-secondary" href="startup.html?slug=${item.slug}">Open Public Page</a>` : ""}
        </div>
      </div>
    `;

    return `
      ${base}
      ${ownerDetails}
      <div class="inline-actions">
        <button class="btn btn-small" data-action="approve" data-id="${item.id}">Approve</button>
        <button class="btn btn-small btn-danger" data-action="reject" data-id="${item.id}">Reject</button>
        ${item.status === "approved" ? `<a class="btn btn-small btn-secondary" href="startup.html?slug=${item.slug}">View Page</a>` : ""}
      </div>
      </article>
    `;
  }

  return `
    ${base}
    <div class="inline-actions">
      <a class="btn btn-small" href="startup.html?slug=${item.slug}">Public Profile</a>
      <a class="btn btn-small btn-secondary" href="${item.contact}" target="_blank" rel="noopener noreferrer">Contact</a>
    </div>
    </article>
  `;
}

function initLogin() {
  const form = document.getElementById("login-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const role = data.get("role");

    if (role === "admin") {
      window.location.href = "admin-dashboard.html";
      return;
    }
    if (role === "founder") {
      window.location.href = "founder-dashboard.html";
      return;
    }
    window.location.href = "marketplace.html";
  });
}

function initRegister() {
  const form = document.getElementById("register-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);

    localStorage.setItem(
      "simpleVibeFounderDraft",
      JSON.stringify({
        founderName: data.get("name"),
        founderEmail: data.get("email"),
        startupName: data.get("startupName"),
        category: data.get("category")
      })
    );

    window.location.href = "founder-dashboard.html";
  });
}

function createServiceEntry(service = {}) {
  const wrap = document.createElement("article");
  wrap.className = "service-entry";
  wrap.innerHTML = `
    <div class="service-entry-head">
      <h4>Service Item</h4>
      <button type="button" class="btn btn-small btn-danger" data-action="remove-service">Remove</button>
    </div>
    <div class="service-input-grid">
      <label>
        Title
        <input name="serviceTitle" type="text" value="${service.title || ""}" placeholder="Website Package" />
      </label>
      <label>
        Price (Optional)
        <input name="servicePrice" type="text" value="${service.price || ""}" placeholder="$1200 or 2500 EGP" />
      </label>
      <label>
        Service Image (URL)
        <input name="serviceImage" type="url" value="${service.image || ""}" placeholder="https://..." />
      </label>
      <label class="full-row">
        Description
        <textarea name="serviceDescription" rows="3" placeholder="Short service description">${service.description || ""}</textarea>
      </label>
    </div>
  `;
  return wrap;
}

function initFounderDashboard() {
  const form = document.getElementById("startup-form");
  const statusBox = document.getElementById("founder-status");
  const servicesBuilder = document.getElementById("services-builder");
  const addServiceBtn = document.getElementById("add-service-btn");
  if (!form || !statusBox || !servicesBuilder || !addServiceBtn) return;

  const addEntry = (service) => {
    servicesBuilder.appendChild(createServiceEntry(service));
  };

  addServiceBtn.addEventListener("click", () => addEntry());

  servicesBuilder.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;
    if (target.dataset.action !== "remove-service") return;

    const parent = target.closest(".service-entry");
    if (parent) {
      parent.remove();
    }

    if (!servicesBuilder.children.length) {
      addEntry();
    }
  });

  if (!servicesBuilder.children.length) {
    addEntry();
  }

  const draftRaw = localStorage.getItem("simpleVibeFounderDraft");
  const draft = draftRaw ? JSON.parse(draftRaw) : null;

  if (draft) {
    form.elements.name.value = draft.startupName || "";
    form.elements.category.value = draft.category || "";
  }

  const data = getStartups();
  const lastItem = data[data.length - 1];
  if (lastItem && draft && lastItem.founderEmail === draft.founderEmail) {
    const link = `${location.origin}${location.pathname.replace("founder-dashboard.html", "") || "/"}startup.html?slug=${lastItem.slug}`;
    statusBox.innerHTML = `
      <div class="notice ${lastItem.status === "approved" ? "ok" : lastItem.status === "rejected" ? "error" : ""}">
        Current status: ${lastItem.status === "approved" ? "Approved" : lastItem.status === "rejected" ? "Rejected" : "Pending Review"}
      </div>
      ${lastItem.status === "approved" ? `<p>Your public page link: <a href="startup.html?slug=${lastItem.slug}">${link}</a></p>` : ""}
    `;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = fd.get("name").toString().trim();

    const titles = fd.getAll("serviceTitle").map((v) => v.toString().trim());
    const descriptions = fd.getAll("serviceDescription").map((v) => v.toString().trim());
    const images = fd.getAll("serviceImage").map((v) => v.toString().trim());
    const prices = fd.getAll("servicePrice").map((v) => v.toString().trim());

    const services = titles
      .map((title, i) => ({
        title: title || `Service ${i + 1}`,
        description: descriptions[i] || "",
        image: images[i] || "",
        price: prices[i] || ""
      }))
      .filter((service) => service.title || service.description || service.image || service.price);

    if (!services.length) {
      showNotice(statusBox, "Add at least one service before submitting.", "error");
      return;
    }

    const startup = {
      id: `sv-${Date.now()}`,
      founderName: draft?.founderName || "Founder",
      founderEmail: draft?.founderEmail || "founder@email.com",
      name,
      category: fd.get("category").toString().trim(),
      description: fd.get("description").toString().trim(),
      contact: fd.get("contact").toString().trim(),
      logo: fd.get("logo").toString().trim() || "assets/logo.svg",
      services,
      status: "pending",
      slug: slugify(name) || `startup-${Date.now()}`,
      createdAt: new Date().toISOString()
    };

    const list = getStartups();
    list.push(startup);
    saveStartups(list);

    showNotice(statusBox, "Startup submitted successfully. It is now pending admin review.");
    form.reset();
    servicesBuilder.innerHTML = "";
    addEntry();
  });
}

function initAdminDashboard() {
  const listEl = document.getElementById("admin-list");
  if (!listEl) return;

  function render() {
    const list = getStartups();
    if (!list.length) {
      listEl.innerHTML = '<div class="notice">No startup requests yet.</div>';
      return;
    }
    listEl.innerHTML = list.map((item) => renderStartupCard(item, "admin")).join("");
  }

  listEl.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;

    const action = target.dataset.action;
    const id = target.dataset.id;
    if (!action || !id) return;

    const list = getStartups();
    const current = list.find((item) => item.id === id);
    if (!current) return;

    current.status = action === "approve" ? "approved" : "rejected";
    saveStartups(list);
    render();
  });

  render();
}

function initMarketplace() {
  const listEl = document.getElementById("marketplace-list");
  if (!listEl) return;

  const approved = getStartups().filter((item) => item.status === "approved");

  if (!approved.length) {
    listEl.innerHTML = '<div class="notice">No approved startups are available yet.</div>';
    return;
  }

  listEl.innerHTML = approved.map((item) => renderStartupCard(item, "marketplace")).join("");
}

function initStartupPublicPage() {
  const profileEl = document.getElementById("startup-profile");
  if (!profileEl) return;

  const params = new URLSearchParams(location.search);
  const slug = params.get("slug");
  if (!slug) {
    showNotice(profileEl, "This page is currently unavailable.", "error");
    return;
  }

  const startup = getStartups().find((item) => item.slug === slug && item.status === "approved");
  if (!startup) {
    showNotice(profileEl, "This link does not exist or the startup is not approved yet.", "error");
    return;
  }

  const serviceCards = normalizeServices(startup.services)
    .map(
      (service) => `
      <article class="service-card">
        <img class="service-card-image" src="${service.image || startup.logo || "assets/logo.svg"}" alt="${service.title}" />
        <div class="service-card-body">
          <div class="service-card-top">
            <h4>${service.title}</h4>
            ${service.price ? `<span class="price-tag">${service.price}</span>` : ""}
          </div>
          <p>${service.description || "No description provided yet."}</p>
        </div>
      </article>
    `
    )
    .join("");

  profileEl.innerHTML = `
    <article class="panel">
      <div class="public-header">
        <img class="public-logo" src="${startup.logo}" alt="${startup.name}" />
        <div>
          <h1>${startup.name}</h1>
          <p class="muted">${startup.category}</p>
        </div>
      </div>
      <p>${startup.description}</p>
      <h3>Services / Products</h3>
      <section class="service-cards-grid">${serviceCards}</section>
      <div class="inline-actions">
        <a class="btn" href="${startup.contact}" target="_blank" rel="noopener noreferrer">Contact Now</a>
        <a class="btn btn-secondary" href="marketplace.html">Back to Marketplace</a>
      </div>
    </article>
  `;
}

function initRevealDelay() {
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach((el, i) => {
    el.style.animationDelay = `${i * 0.12}s`;
  });

  const staggers = document.querySelectorAll(".stagger");
  staggers.forEach((container) => {
    const children = Array.from(container.children);
    children.forEach((child, i) => {
      child.style.animationDelay = `${i * 0.1}s`;
    });
  });
}

function initMobileNav() {
  const nav = document.querySelector(".top-nav");
  const toggle = document.querySelector(".nav-toggle");
  if (!nav || !toggle) return;

  const closeMenu = () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768) closeMenu();
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) closeMenu();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initRevealDelay();
  initLogin();
  initRegister();
  initFounderDashboard();
  initAdminDashboard();
  initMarketplace();
  initStartupPublicPage();
});
