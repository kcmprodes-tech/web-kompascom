/**
 * Account page: switches between the four states (guest / free / member1 /
 * memberN), the light/dark theme toggle ("Mode tampilan"), the expandable
 * multi-package card, the close button, and the login bottom sheet that gates
 * Login / Poin / Voucher / Reward / Aktivitas / Transaksi for guests.
 *
 * State is chosen with ?state=guest|free|member1|memberN; without it the page
 * is "free" when a login session is saved, otherwise "guest" (?state=guest also
 * clears the saved session). Theme with ?theme=dark|light, otherwise the
 * saved/system preference.
 */
import "../styles/common.css";
import "../styles/pages/account.css";
import { readSession, clearSession, initials } from "./utils/session.js";
import { fetchEntitlement } from "./utils/entitlement.js";
import { initLoginSheet } from "./components/login-sheet.js";
import { initMyValueSheet } from "./components/myvalue-sheet.js";
import { isMyValueLinked, setMyValueLinked } from "./utils/myvalue.js";

const body = document.body;
const params = new URLSearchParams(window.location.search);

/* ---------- State ---------- */
const STATES = ["guest", "free", "member1", "memberN"];
const paramState = params.get("state");
if (paramState === "guest") clearSession();
let session = readSession();
let state = STATES.includes(paramState) ? paramState : session ? "free" : "guest";

/** same-origin path to go back to after logging in (e.g. checkout, an article) */
const returnTo = (() => {
  const raw = params.get("return");
  if (!raw) return null;
  try {
    const url = new URL(raw, window.location.href);
    return url.origin === window.location.origin ? url.pathname + url.search + url.hash : null;
  } catch {
    return null;
  }
})();

// Not linked to MyValue yet, the first card asks to link the account instead
// of showing points (see .ac-card--connect and utils/myvalue.js).
const CARD_VALUES = {
  guest: { voucher: "Lihat voucher", reward: "Lihat reward" },
  free: { poin: "3.456 Poin", voucher: "Lihat voucher", reward: "Lihat reward" },
  member1: { poin: "242 Poin", voucher: "2 Voucher", reward: "Rp25.000" },
  memberN: { poin: "242 Poin", voucher: "2 Voucher", reward: "Rp25.000" },
};

const MEMBER_CARD = {
  member1: { title: "KOMPAS.com+ MAX Tahunan", sub: "Diperpanjang pada 12 Juni 2024" },
  memberN: { title: "KOMPAS.com+ MAX Tahunan", sub: "Diperpanjang pada 27 Oktober 2026" },
};

function render() {
  body.dataset.state = state;
  const member = state === "member1" || state === "memberN";
  body.dataset.myvalue = state !== "guest" && isMyValueLinked({ member }) ? "linked" : "unlinked";

  for (const [key, text] of Object.entries(CARD_VALUES[state])) {
    const el = document.querySelector(`[data-card="${key}"]`);
    if (el) el.textContent = text;
  }

  const plan = MEMBER_CARD[state];
  if (plan) {
    const title = document.querySelector("[data-member-title]");
    const sub = document.querySelector("[data-member-sub]");
    if (title) title.textContent = plan.title;
    if (sub) sub.textContent = plan.sub;
  }

  if (session) {
    document.querySelector("[data-user-name]").textContent = session.name;
    document.querySelector("[data-user-email]").textContent = session.id;
    document.querySelector("[data-user-initials]").textContent = initials(session.name);
  }
}

render();

/* ---------- Subscription from the backend (unless a demo ?state is forced) ---------- */
const PLAN_NAME = { lite: "LITE", max: "MAX", one: "ONE" };
async function syncSubscription() {
  if (paramState || !session) return;
  const ent = await fetchEntitlement();
  if (ent.status !== "active") return;
  const until = new Date(ent.expiresAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  MEMBER_CARD.member1 = {
    title: `KOMPAS.com+ ${PLAN_NAME[ent.plan]} ${ent.period === "yearly" ? "Tahunan" : "Bulanan"}`,
    sub: `Diperpanjang pada ${until}`,
  };
  state = "member1";
  render();
}
syncSubscription();

/* ---------- Expandable multi-package card ---------- */
const memberCard = document.querySelector(".ac-member");
if (memberCard && state === "memberN") {
  memberCard.dataset.expanded = "true";
  const toggleLabel = memberCard.querySelector("[data-toggle-label]");
  const toggleChev = memberCard.querySelector(".ac-member__toggle-chev");

  const setExpanded = (open) => {
    memberCard.dataset.expanded = open ? "true" : "false";
    if (toggleLabel) toggleLabel.textContent = open ? "Tutup" : "Lihat paket";
    if (toggleChev) toggleChev.style.transform = open ? "" : "rotate(180deg)";
  };

  memberCard.querySelector(".ac-member__summary")?.addEventListener("click", () => {
    setExpanded(memberCard.dataset.expanded !== "true");
  });
  memberCard.querySelector(".ac-member__toggle")?.addEventListener("click", () => setExpanded(false));
}

/* ---------- Theme (Mode tampilan): Otomatis / Mode terang / Mode gelap ---------- */
// Saved choice is "system" | "light" | "dark"; "system" follows the device setting.
const THEME_KEY = "kompas-account-theme";
const modeMenu = document.querySelector("[data-mode-menu]");
const modeLabel = document.querySelector("[data-mode-label]");
const modeOptions = [...document.querySelectorAll("[data-mode]")];
const darkQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

let saved;
try {
  saved = localStorage.getItem(THEME_KEY);
} catch {
  saved = null;
}
let mode = ["system", "light", "dark"].includes(params.get("theme")) ? params.get("theme") : saved || "system";

function applyMode() {
  const dark = mode === "dark" || (mode === "system" && darkQuery?.matches);
  body.dataset.theme = dark ? "dark" : "light";
  modeOptions.forEach((opt) => {
    const active = opt.dataset.mode === mode;
    opt.setAttribute("aria-pressed", String(active));
    if (active && modeLabel) modeLabel.textContent = opt.dataset.value;
  });
}
applyMode();
darkQuery?.addEventListener("change", () => mode === "system" && applyMode());

modeOptions.forEach((opt) =>
  opt.addEventListener("click", () => {
    mode = opt.dataset.mode;
    try {
      localStorage.setItem(THEME_KEY, mode);
    } catch {
      /* ignore */
    }
    applyMode();
    modeMenu.open = false;
    modeMenu.querySelector("summary").focus({ preventScroll: true });
  }),
);

if (modeMenu) {
  // near the bottom of the screen: scroll so the whole menu shows
  modeMenu.addEventListener("toggle", () => {
    if (modeMenu.open) modeMenu.querySelector(".ac-mode__menu").scrollIntoView({ block: "nearest" });
  });
  // close on outside click / Esc
  document.addEventListener("click", (e) => {
    if (modeMenu.open && !modeMenu.contains(e.target)) modeMenu.open = false;
  });
  modeMenu.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !modeMenu.open) return;
    modeMenu.open = false;
    modeMenu.querySelector("summary").focus({ preventScroll: true });
  });
}

/* ---------- Close: go back to the previous page ---------- */
document.querySelector(".ac-close")?.addEventListener("click", (event) => {
  event.preventDefault();
  const cameFromApp = document.referrer && new URL(document.referrer).origin === window.location.origin;
  if (cameFromApp || window.history.length > 1) {
    window.history.back();
  } else {
    window.location.href = "./index.html";
  }
});

/* ---------- Login bottom sheet (components/login-sheet.js) ---------- */
const login = initLoginSheet({
  onLogin(user) {
    session = user;
    state = "free";
    render();
    window.scrollTo(0, 0);
  },
  afterSuccess() {
    if (returnTo) {
      window.location.href = returnTo;
      return true;
    }
    syncSubscription();
    return false;
  },
});

/* ---------- MyValue card: guests log in through the MyValue sheet first ---------- */
const myValueSheet = initMyValueSheet({ next: "./myvalue-connect.html" });
document.querySelector("[data-myvalue-connect]")?.addEventListener("click", (event) => {
  if (state !== "guest") return; // logged in: straight to "Hubungkan akun MyValue"
  event.preventDefault();
  myValueSheet.open();
});

// members start linked without a saved flag; keep that for the MyValue Poin page
document.querySelector(".ac-card--poin")?.addEventListener("click", () => setMyValueLinked(true));

/* Guests are asked to log in before using gated entries */
document.addEventListener("click", (event) => {
  const gated = event.target.closest("[data-auth]");
  if (!gated || state !== "guest") return;
  event.preventDefault();
  login.open();
});

/* ---------- Arriving from a flow that needs an account (e.g. checkout) ---------- */
if (returnTo) {
  if (session) window.location.replace(returnTo);
  else if (state === "guest") login.open();
}
