// MOTORVAULT V3 — shared interactions
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const searchPanel = document.querySelector(".search-panel");
const searchOpen = document.querySelector(".search-toggle");
const searchClose = document.querySelector(".search-close");

function setSearch(open) {
  if (!searchPanel) return;
  searchPanel.classList.toggle("open", open);
  searchPanel.setAttribute("aria-hidden", String(!open));
  document.body.classList.toggle("search-open", open);
  if (open) searchPanel.querySelector("input")?.focus();
}
searchOpen?.addEventListener("click", () => setSearch(true));
searchClose?.addEventListener("click", () => setSearch(false));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") setSearch(false);
});

// Journal filters and search
const journalGrid = document.querySelector("#journal-grid");
if (journalGrid) {
  const cards = [...journalGrid.querySelectorAll(".journal-card")];
  const filterButtons = [...document.querySelectorAll(".filter-button")];
  const searchInput = document.querySelector("#journal-search");
  const emptyState = document.querySelector("#empty-state");
  let activeFilter = "all";

  function updateJournal() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const categoryMatch = activeFilter === "all" || card.dataset.category === activeFilter;
      const searchMatch = !query || `${card.dataset.search} ${card.textContent}`.toLowerCase().includes(query);
      const show = categoryMatch && searchMatch;
      card.hidden = !show;
      if (show) visible++;
    });
    if (emptyState) emptyState.hidden = visible > 0;
  }

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      filterButtons.forEach(item => item.classList.toggle("active", item === button));
      updateJournal();
    });
  });
  searchInput?.addEventListener("input", updateJournal);
}

// Save-story interaction: stores only the visitor's chosen story IDs in this browser.
const savedStories = new Set(JSON.parse(localStorage.getItem("motorvault-saved-stories") || "[]"));
document.querySelectorAll(".save-story").forEach(button => {
  const card = button.closest(".journal-card");
  const storyId = card?.id || card?.querySelector("h2")?.textContent.trim().toLowerCase().replaceAll(" ", "-");
  if (!storyId) return;
  const refresh = () => {
    const saved = savedStories.has(storyId);
    button.textContent = saved ? "✓ SAVED" : "＋ SAVE STORY";
    button.setAttribute("aria-pressed", String(saved));
  };
  refresh();
  button.addEventListener("click", () => {
    if (savedStories.has(storyId)) savedStories.delete(storyId);
    else savedStories.add(storyId);
    localStorage.setItem("motorvault-saved-stories", JSON.stringify([...savedStories]));
    refresh();
  });
});
