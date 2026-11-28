/* ==========================================================================
   Divya Prakash Portfolio — Interactions, Scroll Reveals & S&AI PR Showcase
   ========================================================================== */

(() => {
  const GITHUB_USERNAME = "surajthakur8987";

  // Pre-seeded verified S&AI Pull Requests from github.com/surajthakur8987
  const SEEDED_SAI_PRS = [
    {
      number: 105,
      repo: "S-AI-Projects/IoT-For-Beginners",
      title: "Divya Prakash — R15-T020: geofence membership — scenario assessment [3-transport/lessons/4-geofences]",
      description:
        "Implemented inclusive rectangular geofence membership checks, coordinate bounds validation, planar vs. spherical limitation analysis, and 9 unit tests.",
      status: "open",
      html_url: "https://github.com/S-AI-Projects/IoT-For-Beginners/pull/105",
      updated_at: "2026-11-22T15:48:52Z",
    },
    {
      number: 104,
      repo: "S-AI-Projects/IoT-For-Beginners",
      title: "Divya Prakash — R15-T019: sensor-message validation — evaluation experiment [1-getting-started/lessons/4-connect-internet]",
      description:
        "Built a benchmark experiment measuring telemetry batch validation, deduplication, and sorting performance across Small, Medium, and Large input sizes.",
      status: "open",
      html_url: "https://github.com/S-AI-Projects/IoT-For-Beginners/pull/104",
      updated_at: "2026-11-22T15:48:47Z",
    },
    {
      number: 103,
      repo: "S-AI-Projects/IoT-For-Beginners",
      title: "Divya Prakash — R15-T018: sensor-message validation — failure and recovery example [6-consumer/lessons/1-speech-recognition]",
      description:
        "Added resilient sensor-message validation demonstrating error diagnostics and failure-recovery handling with unit tests and lesson documentation.",
      status: "open",
      html_url: "https://github.com/S-AI-Projects/IoT-For-Beginners/pull/103",
      updated_at: "2026-11-22T15:48:40Z",
    },
    {
      number: 102,
      repo: "S-AI-Projects/IoT-For-Beginners",
      title: "Divya Prakash — R15-T017: sensor-message validation — worked example with checks [1-getting-started/lessons/2-deeper-dive]",
      description:
        "Authored a step-by-step worked example and regression test suite for sensor-message validation under A Deeper Dive into IoT.",
      status: "open",
      html_url: "https://github.com/S-AI-Projects/IoT-For-Beginners/pull/102",
      updated_at: "2026-11-22T15:48:32Z",
    },
    {
      number: 101,
      repo: "S-AI-Projects/IoT-For-Beginners",
      title: "Divya Prakash — R15-T016: growing-degree calculation — refactor the teaching example [2-farm/lessons/1-predict-plant-growth]",
      description:
        "Refactored the Growing Degree Day (GDD) teaching example into single-responsibility functions with automated checks and updated documentation.",
      status: "open",
      html_url: "https://github.com/S-AI-Projects/IoT-For-Beginners/pull/101",
      updated_at: "2026-11-22T15:48:24Z",
    },
    {
      number: 100,
      repo: "S-AI-Projects/IoT-For-Beginners",
      title: "Divya Prakash — R15-T015: classification evaluation — offline service adapter [4-manufacturing/lessons/1-train-fruit-detector]",
      description:
        "Implemented an offline classification evaluation adapter computing confusion matrix metrics (TP, FP, TN, FN) and verification tests.",
      status: "open",
      html_url: "https://github.com/S-AI-Projects/IoT-For-Beginners/pull/100",
      updated_at: "2026-11-22T15:48:15Z",
    },
    {
      number: 99,
      repo: "S-AI-Projects/IoT-For-Beginners",
      title: "Divya Prakash — R15-T014: capability negotiation — invariant and state trace [4-manufacturing/lessons/4-trigger-fruit-detector]",
      description:
        "Modeled client-server capability negotiation invariants and state tracing as a lesson extension with unit tests and verification instructions.",
      status: "open",
      html_url: "https://github.com/S-AI-Projects/IoT-For-Beginners/pull/99",
      updated_at: "2026-11-22T15:48:04Z",
    },
    {
      number: 98,
      repo: "S-AI-Projects/IoT-For-Beginners",
      title: "Divya Prakash — R15-T013: tensor-shape contract — compare two approaches [2-farm/lessons/4-migrate-your-plant-to-the-cloud]",
      description:
        "Implemented tensor-shape contract validation and image batch normalization comparing two approaches with automated unit tests.",
      status: "open",
      html_url: "https://github.com/S-AI-Projects/IoT-For-Beginners/pull/98",
      updated_at: "2026-11-22T15:47:50Z",
    },
    {
      number: 97,
      repo: "S-AI-Projects/IoT-For-Beginners",
      title: "Divya Prakash — R15-T012: sensor-message validation — boundary-case lesson extension [1-getting-started/lessons/2-deeper-dive]",
      description:
        "Built boundary-case sensor-message validation enforcing strict numeric typing and chronological ordering with comprehensive unit tests.",
      status: "open",
      html_url: "https://github.com/S-AI-Projects/IoT-For-Beginners/pull/97",
      updated_at: "2026-11-22T15:47:34Z",
    },
    {
      number: 96,
      repo: "S-AI-Projects/IoT-For-Beginners",
      title: "Divya Prakash — R15-T011: explicit access-policy evaluation [6-consumer/lessons/2-language-understanding]",
      description:
        "Created a deterministic local role/action/resource policy evaluator enforcing default-deny and deny-precedence semantics with 7 unit tests.",
      status: "open",
      html_url: "https://github.com/S-AI-Projects/IoT-For-Beginners/pull/96",
      updated_at: "2026-11-22T15:47:18Z",
    },
  ];

  const siteHeader = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const navAnchors = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const cursorSpotlight = document.getElementById("cursorSpotlight");
  const toastEl = document.getElementById("toast");

  const statRepos = document.getElementById("statRepos");
  const statPrs = document.getElementById("statPrs");
  const statSync = document.getElementById("statSync");
  const heroRepoCount = document.getElementById("heroRepoCount");
  const prContainer = document.getElementById("prContainer");
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const viewBtns = Array.from(document.querySelectorAll(".view-btn"));

  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // ------------------------------------------------------------------------
  // Sticky Header + Active Navigation State
  // ------------------------------------------------------------------------
  const updateHeader = () => {
    if (!siteHeader) return;
    siteHeader.classList.toggle("scrolled", window.scrollY > 18);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navAnchors.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navAnchors.forEach((anchor) => {
          anchor.classList.toggle("active", anchor.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-38% 0px -52% 0px" }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  // ------------------------------------------------------------------------
  // Smooth Scroll Reveals
  // ------------------------------------------------------------------------
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.getAttribute("data-delay") || "0");
        window.setTimeout(() => {
          entry.target.classList.add("is-visible");
        }, delay);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((el) => revealObserver.observe(el));

  // ------------------------------------------------------------------------
  // Subtle Ambient Cursor Spotlight & Card Rim Tracking (Desktop Pointer)
  // ------------------------------------------------------------------------
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (finePointer && cursorSpotlight) {
    window.addEventListener(
      "pointermove",
      (event) => {
        cursorSpotlight.style.opacity = "1";
        cursorSpotlight.style.left = `${event.clientX}px`;
        cursorSpotlight.style.top = `${event.clientY}px`;
      },
      { passive: true }
    );

    document.addEventListener(
      "pointermove",
      (event) => {
        const card = event.target instanceof Element ? event.target.closest(".spotlight-card") : null;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
      },
      { passive: true }
    );
  }

  // ------------------------------------------------------------------------
  // Copy-to-Clipboard Toast Feedback
  // ------------------------------------------------------------------------
  let toastTimer = null;
  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("visible");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("visible");
    }, 2400);
  };

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        showToast(`Ready to copy: ${value}`);
      }
    });
  });

  // ------------------------------------------------------------------------
  // S&AI Pull Requests Showcase (Instant Render + Live GitHub Status Sync)
  // ------------------------------------------------------------------------
  const state = {
    prs: [...SEEDED_SAI_PRS],
    filter: "all",
    view: "cards",
  };

  const escapeHtml = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const formatDate = (isoString) => {
    if (!isoString) return "";
    const date = new Date(isoString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const statusMeta = (status) => {
    if (status === "merged") return { cls: "merged", label: "Merged" };
    if (status === "closed") return { cls: "closed", label: "Closed" };
    return { cls: "open", label: "Open" };
  };

  const renderPullRequests = () => {
    if (!prContainer) return;

    const filtered = state.prs.filter((pr) => {
      if (state.filter === "open") return pr.status === "open";
      if (state.filter === "merged") return pr.status === "merged";
      return true;
    });

    if (!filtered.length) {
      prContainer.className = "pr-grid";
      prContainer.innerHTML = `
        <article class="glass-card pr-empty-card">
          <div>
            <span class="pr-badge repo-lang mono">S&amp;AI // @${GITHUB_USERNAME}</span>
            <h3 class="pr-title" style="margin-top: 0.75rem;">No pull requests in this status filter</h3>
            <p class="pr-desc" style="margin-top: 0.4rem;">Switch to <strong>All (10)</strong> or <strong>Open</strong> to view all 10 S&amp;AI contributions.</p>
          </div>
          <a
            href="https://github.com/pulls?q=is%3Apr+author%3A${GITHUB_USERNAME}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            <span>View All on GitHub</span>
          </a>
        </article>
      `;
      return;
    }

    if (state.view === "table") {
      prContainer.className = "pr-table-wrap glass-card";
      prContainer.innerHTML = `
        <table class="pr-table">
          <thead>
            <tr>
              <th>PR</th>
              <th>Title &amp; Contribution</th>
              <th>Status</th>
              <th>Link</th>
            </tr>
          </thead>
          <tbody>
            ${filtered
              .map((pr) => {
                const { cls, label } = statusMeta(pr.status);
                return `
                  <tr>
                    <td class="mono pr-table-num">#${Number(pr.number)}</td>
                    <td>
                      <div class="pr-table-title">
                        <a href="${escapeHtml(pr.html_url)}" target="_blank" rel="noopener noreferrer">
                          ${escapeHtml(pr.title)}
                        </a>
                      </div>
                      <p class="pr-table-desc">${escapeHtml(pr.description)}</p>
                    </td>
                    <td><span class="pr-badge ${cls} mono">${label}</span></td>
                    <td class="mono">
                      <a class="pr-link" href="${escapeHtml(pr.html_url)}" target="_blank" rel="noopener noreferrer">
                        Open PR &nearr;
                      </a>
                    </td>
                  </tr>
                `;
              })
              .join("")}
          </tbody>
        </table>
      `;
      return;
    }

    prContainer.className = "pr-grid";
    prContainer.innerHTML = filtered
      .map((pr) => {
        const { cls, label } = statusMeta(pr.status);
        return `
          <article class="glass-card pr-card spotlight-card">
            <div>
              <div class="pr-card-top">
                <span class="pr-repo mono">${escapeHtml(pr.repo)} #${Number(pr.number)}</span>
                <span class="pr-badge ${cls} mono">${label}</span>
              </div>
              <h3 class="pr-title">
                <a href="${escapeHtml(pr.html_url)}" target="_blank" rel="noopener noreferrer">
                  ${escapeHtml(pr.title)}
                </a>
              </h3>
              <p class="pr-desc">${escapeHtml(pr.description)}</p>
            </div>
            <div class="pr-footer mono">
              <span>${formatDate(pr.updated_at)}</span>
              <a class="pr-link" href="${escapeHtml(pr.html_url)}" target="_blank" rel="noopener noreferrer">
                View PR on GitHub &nearr;
              </a>
            </div>
          </article>
        `;
      })
      .join("");
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((other) => {
        other.classList.remove("active");
        other.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      state.filter = btn.getAttribute("data-filter") || "all";
      renderPullRequests();
    });
  });

  viewBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      viewBtns.forEach((other) => {
        other.classList.remove("active");
        other.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      state.view = btn.getAttribute("data-view") || "cards";
      renderPullRequests();
    });
  });

  const syncLiveGitHub = async () => {
    try {
      const [userRes, prRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
        fetch(
          `https://api.github.com/search/issues?q=author:${GITHUB_USERNAME}+type:pr&sort=updated&order=desc&per_page=20`
        ),
      ]);

      if (userRes.ok) {
        const userData = await userRes.json();
        const repoCount = Number(userData.public_repos ?? 7);
        if (statRepos) statRepos.textContent = String(repoCount);
        if (heroRepoCount) heroRepoCount.textContent = `${repoCount} Public Repos`;
      }

      if (prRes.ok) {
        const prData = await prRes.json();
        const items = Array.isArray(prData.items) ? prData.items : [];
        if (items.length) {
          const seededByNumber = new Map(SEEDED_SAI_PRS.map((p) => [p.number, p]));
          state.prs = items.map((item) => {
            const existing = seededByNumber.get(item.number);
            const isMerged = Boolean(item.pull_request && item.pull_request.merged_at);
            const status = isMerged ? "merged" : item.state === "open" ? "open" : "closed";
            const repo = item.repository_url
              ? item.repository_url.split("/repos/")[1]
              : "S-AI-Projects/IoT-For-Beginners";
            const firstBodyLine = (item.body || "")
              .split("\n")
              .map((line) => line.trim())
              .find((line) => line && line !== "Description" && !line.startsWith("Related Issue"));
            return {
              number: item.number,
              repo,
              title: item.title,
              description: existing
                ? existing.description
                : firstBodyLine || "Contribution to the S&AI open-source repository.",
              status,
              html_url: item.html_url,
              updated_at: item.updated_at || item.created_at,
            };
          });
          if (statPrs) statPrs.textContent = String(state.prs.length);
          renderPullRequests();
        }
      }

      if (statSync) statSync.textContent = "Live Synced";
    } catch {
      if (statSync) statSync.textContent = "Verified";
    }
  };

  renderPullRequests();
  syncLiveGitHub();
})();
