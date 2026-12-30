/**
 * Riwayat konten, Konten disimpan and Konten disukai (account page ->
 * Aktivitas), ported from the design repo's riwayat_content / riwayat_item /
 * riwayat_script partials. The three pages share this module and differ only
 * in title, time text and the card's simpan / suka button, picked by
 * body[data-page].
 *  - tabs filter the rows by type; an empty tab shows a "Belum ada ..." line
 *  - simpan / suka: click undoes (outline icon), click again restores
 *  - auto-loader: when the spinner scrolls into view the first page is
 *    appended again (dummy data), at most twice
 */
import "../styles/components/site-header.css";
import "../styles/pages/riwayat.css";
import { initHeaderAvatar, initMemberView } from "./site-header.js";

const PAGES = {
  riwayat: { title: "Riwayat konten", time: null, action: null, empty: "Belum ada riwayat %s" },
  disimpan: { title: "Konten disimpan", time: "Disimpan 10 menit lalu", action: "simpan", empty: "Belum ada %s yang disimpan" },
  disukai: { title: "Konten disukai", time: "Disukai 10 menit lalu", action: "suka", empty: "Belum ada %s yang disukai" },
};

const ITEMS = [
  { type: "artikel", label: "Artikel", img: "artikel-1.png", title: "Prabowo Hadiahkan Vas dan Miniatur Candi Borobudur untuk Putin", time: "Dibaca 10 menit lalu", link: "./article-detail.html" },
  { type: "video", label: "Video", img: "video.png", title: 'Trump Klaim Iran "Telepon" AS, Ingin Segera Capai Kesepakatan', time: "Ditonton 10 menit lalu", duration: "01:56", icon: "play-circle-fill", link: "#" },
  { type: "artikel", label: "Artikel", img: "artikel-2.jpg", title: "Imigrasi Tangkap 346 WNA, Paling Banyak dari China", time: "Dibaca 10 menit lalu", link: "./article-detail.html" },
  { type: "podcast", label: "Audio", img: "audio.jpg", title: "Prabowo-Putin Bertemu Empat Mata Selama 3 Jam, Ini yang Dibahas!", time: "Didengar 10 menit lalu", duration: "01:56", icon: "headphones", link: "#" },
  { type: "artikel", label: "Artikel", img: "artikel-3.png", title: "Lulusan Kampus Bergengsi China Kini Incar Kerjaan Pabrik, Ini Alasannya", time: "Dibaca 10 menit lalu", link: "./article-detail.html" },
];

const page = PAGES[document.body.dataset.page] || PAGES.riwayat;

// Guests are stopped by the login sheet on the account page, so no redirect here.
initHeaderAvatar();
initMemberView();

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

function rowHtml(it) {
  const action = page.action
    ? `<button class="rw-item__btn rw-item__btn--${page.action}" type="button" aria-pressed="true" aria-label="${page.action === "simpan" ? "Simpan" : "Sukai"} ${esc(it.title)}" data-rw-action><i aria-hidden="true"></i></button>`
    : "";
  const duration = it.duration
    ? `<span class="rw-item__duration"><i style="--m:url('/assets/riwayat/icons/${it.icon}.svg')" aria-hidden="true"></i>${it.duration}</span>`
    : "";
  return `
    <li class="rw-item" data-type="${it.type}">
      <div class="rw-item__card">
        <div class="rw-item__media"><img src="/assets/riwayat/${it.img}" alt="" loading="lazy" />${duration}</div>
        <div class="rw-item__text">
          <p class="rw-item__label">${it.label}</p>
          <h2 class="rw-item__title"><a class="rw-item__link" href="${it.link}">${esc(it.title)}</a></h2>
          <div class="rw-item__meta">
            <p class="rw-item__time">${page.time || it.time}</p>
            ${action}
            <button class="rw-item__btn rw-item__btn--more" type="button" aria-label="Opsi untuk ${esc(it.title)}"><i aria-hidden="true"></i></button>
          </div>
        </div>
      </div>
    </li>`;
}

document.title = `${page.title} - Kompas.com`;
document.querySelectorAll("[data-rw-title]").forEach((el) => (el.textContent = page.title));

const list = document.querySelector("[data-rw-list]");
const empty = document.querySelector("[data-rw-empty]");
const loader = document.querySelector("[data-rw-loader]");
const tabs = [...document.querySelectorAll("[data-rw-tab]")];
const firstPage = [...ITEMS, ...ITEMS].map(rowHtml).join("");
list.innerHTML = firstPage;

let activeTab = tabs[0];
let pagesLeft = 2;
let loading = false;

function render() {
  const type = activeTab.dataset.type;
  let shown = 0;
  for (const row of list.children) {
    row.hidden = type !== "" && row.dataset.type !== type;
    if (!row.hidden) shown++;
  }
  empty.textContent = page.empty.replace("%s", activeTab.textContent.toLowerCase());
  empty.hidden = shown > 0;
  loader.hidden = shown === 0 || pagesLeft === 0;
}

tabs.forEach((tab) =>
  tab.addEventListener("click", () => {
    activeTab = tab;
    tabs.forEach((t) => t.setAttribute("aria-pressed", String(t === tab)));
    tab.scrollIntoView({ block: "nearest", inline: "nearest" });
    render();
  }),
);

// simpan / suka toggles (delegated, so loaded rows work too)
list.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-rw-action]");
  if (!btn) return;
  btn.setAttribute("aria-pressed", btn.getAttribute("aria-pressed") === "true" ? "false" : "true");
});

const observer = new IntersectionObserver((entries) => {
  if (loading || !entries[entries.length - 1].isIntersecting) return;
  loading = true;
  setTimeout(() => {
    list.insertAdjacentHTML("beforeend", firstPage);
    pagesLeft--;
    loading = false;
    render();
    // re-observe: a spinner that stays visible does not fire again by itself
    observer.unobserve(loader);
    if (pagesLeft > 0) observer.observe(loader);
  }, 1000);
});
observer.observe(loader);
render();
