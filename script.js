
"use strict";

document.addEventListener("DOMContentLoaded", () => {

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const year = document.getElementById("year");

  const profileImage = document.getElementById("profileImage");
  const imageFallback = document.getElementById("imageFallback");

  // CURRENT YEAR
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // MOBILE NAVIGATION
  const closeMenu = () => {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  };

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", event => {
      if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  // ACTIVE NAVIGATION HIGHLIGHT
  const navAnchors = [
    ...document.querySelectorAll('.nav-links a[href^="#"]')
  ];

  const sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        navAnchors.forEach(anchor => {

          const active =
            anchor.getAttribute("href") === `#${entry.target.id}`;

          anchor.classList.toggle("current", active);

          if (active) {
            anchor.setAttribute("aria-current", "location");
          } else {
            anchor.removeAttribute("aria-current");
          }

        });

      });

    }, {
      rootMargin: "-38% 0px -52% 0px"
    });

    sections.forEach(section => observer.observe(section));
  }

  // ROTATING HERO TEXT
  const rotatingText = document.getElementById("rotatingText");

  const focusAreas = [
    "industrial automation",
    "UAV systems",
    "cloud software"
  ];

  if (
    rotatingText &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {

    let index = 0;

    window.setInterval(() => {

      index = (index + 1) % focusAreas.length;

      rotatingText.style.opacity = "0";

      window.setTimeout(() => {
        rotatingText.textContent = focusAreas[index];
        rotatingText.style.opacity = "1";
      }, 180);

    }, 2600);
  }

  // PROFILE IMAGE FALLBACK
  if (profileImage && imageFallback) {

    const showFallback = () => {
      profileImage.style.display = "none";
      imageFallback.style.display = "flex";
    };

    profileImage.addEventListener("error", showFallback);

    profileImage.addEventListener("load", () => {
      profileImage.style.display = "block";
      imageFallback.style.display = "none";
    });

    if (profileImage.complete && profileImage.naturalWidth === 0) {
      showFallback();
    }
  }

  // GITHUB REPOSITORIES
  const USERNAME = "Anmol758";
  const repoGrid = document.getElementById("repoGrid");

  const makeElement = (tag, className, text) => {
    const element = document.createElement(tag);

    if (className) element.className = className;

    if (text !== undefined) element.textContent = text;

    return element;
  };

  const renderRepositories = repositories => {

    if (!repoGrid) return;

    repoGrid.replaceChildren();

    const selected = repositories
      .filter(repo => !repo.fork)
      .sort((a, b) =>
        (b.stargazers_count - a.stargazers_count) ||
        (new Date(b.pushed_at) - new Date(a.pushed_at))
      )
      .slice(0, 6);

    if (!selected.length) {
      repoGrid.append(
        makeElement("p", "repo-loading", "No public repositories found yet.")
      );
      return;
    }

    selected.forEach(repo => {

      const card = makeElement("a", "repo-card");

      card.href = repo.html_url;
      card.target = "_blank";
      card.rel = "noopener noreferrer";

      const title = makeElement("h4", "", repo.name);

      const description = makeElement(
        "p",
        "",
        repo.description || "No description added yet."
      );

      const meta = makeElement("div", "repo-meta");

      if (repo.language) {
        meta.append(makeElement("span", "", repo.language));
      }

      meta.append(
        makeElement("span", "", `★ ${repo.stargazers_count}`)
      );

      const updated = repo.pushed_at
        ? new Date(repo.pushed_at).toLocaleDateString(
            "en-IN",
            { month: "short", year: "numeric" }
          )
        : "Date unavailable";

      meta.append(makeElement("span", "", `Updated ${updated}`));

      card.append(title, description, meta);

      repoGrid.append(card);

    });
  };

  if (repoGrid) {

    fetch(
      `https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`,
      {
        headers: {
          Accept: "application/vnd.github+json"
        }
      }
    )

    .then(response => {
      if (!response.ok) {
        throw new Error(`GitHub API returned ${response.status}`);
      }

      return response.json();
    })

    .then(renderRepositories)

    .catch(() => {

      repoGrid.replaceChildren(
        makeElement(
          "p",
          "repo-loading",
          "Repositories are temporarily unavailable. Visit my GitHub profile to explore my work."
        )
      );

    });
  }

});
