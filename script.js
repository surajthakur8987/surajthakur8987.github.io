/* ==========================================================================
   Divya Prakash Portfolio — Interactions, Scroll Reveals & Live GitHub Feed
   ========================================================================== */

(() => {
  const GITHUB_USERNAME = "surajthakur8987";

  const siteHeader = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const navAnchors = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const cursorSpotlight = document.getElementById("cursorSpotlight");
  const toastEl = document.getElementById("toast");

  const statRepos = document.getElementById("statRepos");
  const statPrs = document.getElementById("statPrs");
  const statFollowers = document.getElementById("statFollowers");
  const statSync = document.getElementById("statSync");
  const heroRepoCount = document.getElementById("heroRepoCount");
  const prContainer = document.getElementById("prContainer");
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));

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
  // Live GitHub Pull Requests & Repositories Feed
  // ------------------------------------------------------------------------
  const state = {
    prs: [],
    repos: [],
    filter: "all",
    error: false,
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

  const repoNameFromUrl = (repoApiUrl) => {
    if (!repoApiUrl) return "github/repository";
    const parts = repoApiUrl.split("/repos/");
    return parts[1] || "github/repository";
  };

  const renderFeed = () => {
    if (!prContainer) return;

    if (state.filter === "repos") {
      if (!state.repos.length) {
        prContainer.innerHTML = renderEmptyState("repos");
        return;
      }

      prContainer.innerHTML = state.repos
        .map((repo) => {
          const lang = repo.language || "Code";
          const desc = repo.description || "Repository hosted on GitHub.";
          return `
            <article class="glass-card pr-card spotlight-card">
              <div>
                <div class="pr-card-top">
                  <span class="pr-repo mono">${escapeHtml(repo.full_name)}</span>
                  <span class="pr-badge repo-lang mono">${escapeHtml(lang)}</span>
                </div>
                <h3 class="pr-title">
                  <a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer">
                    ${escapeHtml(repo.name)}
                  </a>
                </h3>
                <p class="pr-desc">${escapeHtml(desc)}</p>
              </div>
              <div class="pr-footer mono">
                <span>★ ${Number(repo.stargazers_count || 0)} &middot; Updated ${formatDate(repo.updated_at)}</span>
                <a class="pr-link" href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer">
                  View Repo &nearr;
                </a>
              </div>
            </article>
          `;
        })
        .join("");
      return;
    }

    const filteredPrs = state.prs.filter((pr) => {
      if (state.filter === "open") return pr.state === "open";
      if (state.filter === "closed") return pr.state === "closed";
      return true;
    });

    if (!filteredPrs.length) {
      prContainer.innerHTML = renderEmptyState(state.filter);
      return;
    }

    prContainer.innerHTML = filteredPrs
      .map((pr) => {
        const repoName = repoNameFromUrl(pr.repository_url);
        const isMerged = Boolean(pr.pull_request && pr.pull_request.merged_at);
        const statusClass = isMerged ? "merged" : pr.state === "open" ? "open" : "closed";
        const statusLabel = isMerged ? "Merged" : pr.state === "open" ? "Open" : "Closed";
        const summary = pr.body
          ? pr.body.replace(/[#>*`]/g, "").trim().slice(0, 130) + (pr.body.length > 130 ? "…" : "")
          : "Pull request submitted via GitHub collaboration workflow.";

        return `
          <article class="glass-card pr-card spotlight-card">
            <div>
              <div class="pr-card-top">
                <span class="pr-repo mono">${escapeHtml(repoName)} #${Number(pr.number)}</span>
                <span class="pr-badge ${statusClass} mono">${statusLabel}</span>
              </div>
              <h3 class="pr-title">
                <a href="${escapeHtml(pr.html_url)}" target="_blank" rel="noopener noreferrer">
                  ${escapeHtml(pr.title)}
                </a>
              </h3>
              <p class="pr-desc">${escapeHtml(summary)}</p>
            </div>
            <div class="pr-footer mono">
              <span>${formatDate(pr.updated_at || pr.created_at)}</span>
              <a class="pr-link" href="${escapeHtml(pr.html_url)}" target="_blank" rel="noopener noreferrer">
                Inspect PR &nearr;
              </a>
            </div>
          </article>
        `;
      })
      .join("");
  };

  const renderEmptyState = (mode) => {
    const heading =
      state.error
        ? "GitHub API temporarily unreachable"
        : mode === "repos"
        ? "No public repositories found yet"
        : `No ${mode === "all" ? "" : mode + " "}public pull requests found yet`;

    const body =
      state.error
        ? "Could not reach api.github.com right now. You can inspect all live contributions directly on GitHub."
        : "Public pull requests authored by @surajthakur8987 appear here automatically as soon as they are opened or merged on GitHub. Switch to Repositories to browse active codebases.";

    return `
      <article class="glass-card pr-empty-card">
        <div>
          <span class="pr-badge repo-lang mono">GitHub // @${GITHUB_USERNAME}</span>
          <h3 class="pr-title" style="margin-top: 0.75rem;">${escapeHtml(heading)}</h3>
          <p class="pr-desc" style="margin-top: 0.4rem; max-width: 62ch;">${escapeHtml(body)}</p>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
          <a
            href="https://github.com/pulls?q=is%3Apr+author%3A${GITHUB_USERNAME}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            <span>Check PRs on GitHub</span>
          </a>
          <a
            href="https://github.com/${GITHUB_USERNAME}?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-glass"
          >
            <span>Browse Repositories</span>
          </a>
        </div>
      </article>
    `;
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
      renderFeed();
    });
  });

  const loadGitHubData = async () => {
    try {
      const [userRes, prRes, repoRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
        fetch(
          `https://api.github.com/search/issues?q=author:${GITHUB_USERNAME}+type:pr&sort=updated&order=desc&per_page=8`
        ),
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`),
      ]);

      if (!userRes.ok) throw new Error("GitHub user request failed");
      const userData = await userRes.json();

      if (statRepos) statRepos.textContent = String(userData.public_repos ?? 0);
      if (statFollowers) statFollowers.textContent = String(userData.followers ?? 0);
      if (heroRepoCount) {
        heroRepoCount.textContent = `${userData.public_repos ?? 0} Public Repos`;
      }

      if (prRes.ok) {
        const prData = await prRes.json();
        state.prs = Array.isArray(prData.items) ? prData.items : [];
        if (statPrs) statPrs.textContent = String(prData.total_count ?? state.prs.length);
      } else if (statPrs) {
        statPrs.textContent = "0";
      }

      if (repoRes.ok) {
        const repoData = await repoRes.json();
        state.repos = Array.isArray(repoData) ? repoData : [];
      }

      if (statSync) statSync.textContent = "Live Synced";

      // If user has 0 PRs right now but has public repos, keep All PRs view clear or let user switch cleanly
      renderFeed();
    } catch {
      state.error = true;
      if (statRepos) statRepos.textContent = "GitHub";
      if (statPrs) statPrs.textContent = "Live";
      if (statFollowers) statFollowers.textContent = "Profile";
      if (statSync) statSync.textContent = "Offline Fallback";
      renderFeed();
    }
  };

  loadGitHubData();
})();
