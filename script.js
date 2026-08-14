const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

const toast = (message) => {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2500);
};

$("#menuToggle").addEventListener("click", () => {
  $("#navLinks").classList.toggle("open");
});

$$(".nav-links a").forEach(link => {
  link.addEventListener("click", () => $("#navLinks").classList.remove("open"));
});

$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  $("#themeToggle").textContent = document.body.classList.contains("dark") ? "☀" : "☾";
});

$$(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    $$(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    $$(".match-card").forEach(card => {
      card.style.display = filter === "all" || card.dataset.league === filter ? "" : "none";
    });
  });
});

$$(".details-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    toast(`تم اختيار: ${btn.dataset.match} — هذه نسخة تجريبية.`);
  });
});

$("#showAllMatches").addEventListener("click", () => {
  $$(".filter").forEach(b => b.classList.remove("active"));
  document.querySelector('.filter[data-filter="all"]').classList.add("active");
  $$(".match-card").forEach(card => card.style.display = "");
  toast("تم عرض كل المباريات.");
});

$("#loadNews").addEventListener("click", () => {
  toast("سيتم إضافة أخبار أكثر في النسخة القادمة.");
});

$$(".read-btn").forEach(btn => {
  btn.addEventListener("click", () => toast("صفحة الخبر التفصيلية — نسخة تجريبية."));
});

$("#subscribeForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = $("#emailInput").value.trim();
  if (email) {
    toast("تم تسجيل البريد في النموذج التجريبي بنجاح.");
    e.target.reset();
  }
});

const searchModal = $("#searchModal");
$("#openSearch").addEventListener("click", () => {
  searchModal.classList.add("show");
  searchModal.setAttribute("aria-hidden", "false");
  $("#siteSearch").focus();
});
$("#closeSearch").addEventListener("click", closeSearch);
searchModal.addEventListener("click", (e) => {
  if (e.target === searchModal) closeSearch();
});
function closeSearch() {
  searchModal.classList.remove("show");
  searchModal.setAttribute("aria-hidden", "true");
}

const searchable = [
  "الأهلي والزمالك — المباريات",
  "برشلونة وريال مدريد — المباريات",
  "ليفربول ومانشستر سيتي — المباريات",
  "ترتيب الفرق — الدوري",
  "محمد صلاح — اللاعبون",
  "أخبار كرة القدم — الأخبار"
];

$("#siteSearch").addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  const results = q ? searchable.filter(x => x.toLowerCase().includes(q)) : [];
  $("#searchResults").innerHTML = results.length
    ? results.map(x => `<div style="padding:9px 0;border-bottom:1px solid var(--line)">${x}</div>`).join("")
    : q ? "لا توجد نتائج مطابقة." : "اكتب كلمة للبحث.";
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeSearch();
});
