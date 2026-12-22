/*
    Dynamic Navbar Priority — file JS utama (mobile)
    Spec : docs/features/dynamic-navbar-priority-spec.md

    cookie helper, deteksi session (idle 30 menit), signal click navbar, signal
    read article, hitung FINAL SCORE, tentukan urutan navbar, dan reorder
    navbar.

    METODE SCORE (menggantikan aturan 'beku 1 activity' versi sebelumnya) :

        final score = (click menu * 0.25) + (click read * 0.1) + default score

    default score dibaca dari markup lewat data-nav-score :
      - position 'fix'      → item ber-data-priority, TIDAK di-score dan tidak
                              pernah bergeser (selalu di depan)
      - position 'promo'    → data-nav-score="5"
      - position 'dynamic'  → tanpa atribut, memakai CONFIG.DEFAULT_SCORE (3)

    Yang bergeser BUKAN lagi satu item saja: seluruh zona ter-score diurutkan
    dari final score tertinggi ke terendah, dan MAX_ORDER_ITEMS teratas disimpan
    ke cookie sebagai urutan navbar. Skor seri → jatuh ke urutan default
    editorial (data-nav-index).

    Aturan kunci : urutan navbar TIDAK berubah selama session berjalan. Signal
    click/read dikumpulkan dulu (nambah score), urutan barunya baru dihitung
    pada session berikutnya (setelah idle > 30 menit).

    DUA COOKIE, sengaja dipisah :
      - 'kmp_nav_v1'    → urutan + session. Kadaluarsanya disimpan absolut di
                          field 'e' dan hanya diperpanjang kalau ada VALUE UPDATE,
                          yaitu 'a' / 'p' / 'r' berubah. Heartbeat session
                          (last_active_at) menulis ulang cookie dengan sisa umur
                          yang sama, jadi tidak ikut memperpanjang masa berlaku.
      - 'kmp_nav_score' → akumulasi score per channel { b, m, r, f, t }. Hanya
                          ditulis kalau memang ada signal baru.

    Urutan akhir : [FIX / PRIORITY] [ZONA SCORE terurut] [SISA DEFAULT]
*/
(function () {
    'use strict';

    /* Semua angka & selector dikumpulkan di satu tempat supaya configurable
       dan tidak tersebar sebagai magic number. Bobot W_CLICK_MENU >
       W_CLICK_READ karena click navbar dianggap sinyal minat yang lebih
       eksplisit daripada read. */
    var CONFIG = {
        COOKIE_NAME: 'kmp_nav_v1',
        SCORE_COOKIE_NAME: 'kmp_nav_score',
        SCHEMA_VERSION: 1,
        USER_COOKIE_NAME: 'kmps_usrid',
        REQUIRE_USER_COOKIE: true,
        /* Registrable domain tempat cookie navbar di-share. Host yang cocok
           (persis atau subdomain-nya) menulis cookie dengan Domain=<base>,
           sehingga www / tekno / bola / m memakai SATU cookie yang sama.
           Host di luar daftar (localhost, IP, preview) tetap host-only. */
        COOKIE_DOMAINS: ['kompas.com'],
        COOKIE_MAX_AGE: 60 * 60 * 24 * 30,
        SESSION_IDLE_MINUTES: 30,
        MAX_ORDER_ITEMS: 6,
        MAX_PRIORITY_MEMO: 12,
        MAX_SCORE_ENTRIES: 24,
        DEFAULT_SCORE: 3,
        W_CLICK_MENU: 0.25,
        W_CLICK_READ: 0.1,
        NAV_SELECTOR: '.navmenu[data-kanal="wp"] .navmenu-block',
        ITEM_SELECTOR: '.navmenu-item'
    };
    var SESSION_IDLE_MS = CONFIG.SESSION_IDLE_MINUTES * 60 * 1000;
    var COOKIE_MAX_AGE_MS = CONFIG.COOKIE_MAX_AGE * 1000;
    var readRecorded = false;   // penjaga: maksimum satu READ per page load
    var lastError = null;       // error terakhir dari initialize(), untuk debugging

    /* Satu pintu untuk timestamp, biar gampang di-stub saat testing. */
    function now() {
        return Date.now();
    }

    /* Bikin session baru. Counters TIDAK lagi ada di sini — score sudah pindah
       ke cookie 'kmp_nav_score' yang umurnya lintas session. */
    function createSession(timestamp) {
        return {
            id: String(timestamp) + '-' + Math.random().toString(36).slice(2, 8),
            last_active_at: timestamp
        };
    }

    /* Ambil nilai cookie berdasarkan nama; string kosong bila tidak ada. */
    function readCookie(name) {
        var match = document.cookie.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]*)'));

        return match ? match[1] : '';
    }

    /* Registrable domain untuk atribut Domain= cookie, '' bila host sekarang
       tidak ada di CONFIG.COOKIE_DOMAINS. Dihitung sekali per page load. */
    var cookieDomainCache = null;

    function cookieDomain() {
        var host;
        var base;
        var i;

        if (cookieDomainCache === null) {
            host = String(window.location.hostname || '').toLowerCase();
            cookieDomainCache = '';

            for (i = 0; i < CONFIG.COOKIE_DOMAINS.length; i++) {
                base = CONFIG.COOKIE_DOMAINS[i];

                if (host === base || host.slice(-(base.length + 1)) === '.' + base) {
                    cookieDomainCache = base;
                    break;
                }
            }
        }

        return cookieDomainCache;
    }

    /* Atribut cookie yang dipakai bersama oleh penulisan dan penghapusan.
       Path & Domain WAJIB sama persis, kalau tidak browser menganggapnya
       cookie lain dan yang lama tidak ikut terhapus. */
    function cookieAttributes(maxAge) {
        var domain = cookieDomain();
        var attributes = '; Path=/' +
            '; SameSite=Lax' +
            '; Max-Age=' + maxAge;

        if (domain) {
            attributes += '; Domain=' + domain;
        }

        if (window.location.protocol === 'https:') {
            attributes += '; Secure';
        }

        return attributes;
    }

    /* Tulis satu cookie: Path=/, SameSite=Lax, Max-Age, Secure khusus HTTPS,
       plus Domain=<registrable domain> supaya cookie di-share lintas subdomain
       (www / tekno / bola / m). Tanpa Domain cookie-nya host-only dan tiap
       subdomain menyimpan skornya sendiri-sendiri.

       'expiresAt' adalah timestamp kadaluarsa ABSOLUT; Max-Age-nya dihitung dari
       situ, jadi aturan "masa berlaku hanya diperpanjang kalau ada value update"
       tetap jalan walau atributnya relatif.

       Kalau value-nya sama persis dengan yang sudah ada, penulisan dilewati —
       tidak ada gunanya menyentuh cookie yang tidak berubah. Return true bila
       benar-benar ditulis. */
    function writeCookie(name, value, expiresAt) {
        var maxAge = Math.floor((expiresAt - now()) / 1000);
        var cookie;

        if (value === readCookie(name)) {
            return false;
        }

        /* Jaga-jaga: Max-Age 0/negatif justru MENGHAPUS cookie. */
        if (!(maxAge > 0)) {
            maxAge = CONFIG.COOKIE_MAX_AGE;
        }

        cookie = name + '=' + value + cookieAttributes(maxAge);

        document.cookie = cookie;

        return true;
    }

    /* Migrasi dari cookie host-only (versi sebelum Domain= dipasang). Salinan
       host-only milik subdomain ini dibuang supaya tidak ada DUA cookie bernama
       sama: document.cookie tidak membedakan keduanya, pembaca cuma dapat yang
       muncul duluan — persis penyebab kmp_nav_score beda antar subdomain.

       Nilainya diselamatkan dulu; kalau setelah penghapusan tidak ada sisa,
       berarti salinan tadi satu-satunya dan ditulis ulang sebagai cookie domain.
       Kalau ada sisa, itu cookie domain yang sudah ada dan dia yang menang. */
    function migrateHostOnlyCookie(name) {
        var value = readCookie(name);

        if (!value || !cookieDomain()) {
            return;
        }

        document.cookie = name + '=; Path=/; Max-Age=0' +
            (window.location.protocol === 'https:' ? '; Secure' : '');

        if (!readCookie(name)) {
            document.cookie = name + '=' + value +
                cookieAttributes(CONFIG.COOKIE_MAX_AGE);
        }
    }

    /* Sekali per page load, sebelum cookie dibaca siapa pun. */
    function migrateHostOnlyCookies() {
        migrateHostOnlyCookie(CONFIG.COOKIE_NAME);
        migrateHostOnlyCookie(CONFIG.SCORE_COOKIE_NAME);
    }

    /* Samakan bentuk slug channel (lowercase, hanya a-z 0-9 -). Wajib dipakai
       di setiap pintu masuk data supaya key cookie dan key DOM tidak beda. */
    function normalizeChannel(channel) {
        return String(channel || '').toLowerCase().replace(/[^a-z0-9-]/g, '');
    }

    /* Bersihkan array slug: normalisasi, buang duplikat & nilai kosong, potong
       di 'limit'. Dipakai untuk 'a' (batas MAX_ORDER_ITEMS) dan untuk memo
       priority 'p' (batas MAX_PRIORITY_MEMO). */
    function normalizeSlugList(list, limit) {
        var result = [];
        var seen = {};

        if (!Array.isArray(list)) {
            return result;
        }

        for (var i = 0; i < list.length; i++) {
            var slug = normalizeChannel(list[i]);

            if (slug && !seen[slug]) {
                result.push(slug);
                seen[slug] = true;
            }

            if (result.length >= limit) {
                break;
            }
        }

        return result;
    }

    /* Urutan navbar hasil scoring — inilah satu-satunya tempat batas
       MAX_ORDER_ITEMS ditegakkan untuk data yang masuk/keluar cookie. */
    function normalizeOrder(channels) {
        return normalizeSlugList(channels, CONFIG.MAX_ORDER_ITEMS);
    }

    /* Bulatkan score ke 2 desimal. 0.25 dan 0.1 kalau ditumpuk bisa
       menghasilkan ekor float (3.0000000000000004) yang bikin perbandingan
       score jadi tidak stabil. */
    function roundScore(value) {
        return Math.round(value * 100) / 100;
    }

    /* RUMUS FINAL SCORE (lihat header file) :
       final = default score + (click menu * 0.25) + (click read * 0.1) */
    function finalScore(base, clickMenu, clickRead) {
        var safeBase = Number(base) > 0 ? Number(base) : CONFIG.DEFAULT_SCORE;

        return roundScore(
            safeBase +
            (Math.max(0, Number(clickMenu) || 0) * CONFIG.W_CLICK_MENU) +
            (Math.max(0, Number(clickRead) || 0) * CONFIG.W_CLICK_READ)
        );
    }

    /* ------------------------------------------------------------------ *
       COOKIE 1 : 'kmp_nav_v1' — urutan navbar + session
     * ------------------------------------------------------------------ */

    /* Bentuk state ke struktur baku { s, a, p, r, e, session }. Dipakai baik
       saat baca maupun tulis cookie, jadi data cacat/parsial tidak pernah
       menyebar. Session yang hilang atau bukan object diganti session baru.

       a = urutan navbar hasil scoring (maks MAX_ORDER_ITEMS)
       p = memo channel fix/priority, untuk halaman yang tidak punya navbar
       r = 1 bila urutan perlu dihitung ulang di halaman ber-navbar berikutnya
       e = timestamp kadaluarsa absolut cookie ini */
    function normalizeState(rawState) {
        var session = rawState && rawState.session;

        return {
            s: CONFIG.SCHEMA_VERSION,
            a: normalizeOrder(rawState && rawState.a),
            p: normalizeSlugList(rawState && rawState.p, CONFIG.MAX_PRIORITY_MEMO),
            r: rawState && rawState.r ? 1 : 0,
            e: Math.max(0, Number(rawState && rawState.e) || 0),
            /* Cookie hilang / session rusak → last_active_at 0, BUKAN session baru
               berisi 'now'. Kalau diisi 'now', startOrResumeSession() akan
               menganggapnya session yang masih jalan sehingga urutan tidak pernah
               dihitung (flag r tidak pernah menyala) pada kunjungan pertama. */
            session: session && typeof session === 'object' ? {
                id: String(session.id || ''),
                last_active_at: Math.max(0, Number(session.last_active_at) || 0)
            } : { id: '', last_active_at: 0 }
        };
    }

    /* Payload mentah dari cookie, atau null kalau tidak ada / rusak / schema
       version tidak cocok. Dipisah dari readState() karena writeState() perlu
       tahu bedanya 'cookie belum ada' vs 'cookie ada tapi kosong'. */
    function readRawStatePayload() {
        var raw = readCookie(CONFIG.COOKIE_NAME);
        var parsed;

        if (!raw) {
            return null;
        }

        try {
            parsed = JSON.parse(decodeURIComponent(raw));
        } catch (error) {
            return null;
        }

        return parsed && parsed.s === CONFIG.SCHEMA_VERSION ? parsed : null;
    }

    /* Baca + validasi cookie urutan. Cookie hilang atau rusak → state kosong
       (navbar default), bukan throw. */
    function readState() {
        return normalizeState(readRawStatePayload());
    }

    /* Tanda tangan bagian state yang DIANGGAP VALUE. Hanya perubahan di sini
       yang memperpanjang masa berlaku cookie; heartbeat session tidak. */
    function stateSignature(state) {
        return JSON.stringify([state.a, state.p, state.r]);
    }

    /* Tulis state ke cookie 'kmp_nav_v1'.

       - value berubah (a/p/r)  → masa berlaku diperpanjang 30 hari dari sekarang
       - hanya heartbeat session → ditulis ulang dengan sisa umur yang sama
         (Max-Age dihitung dari 'e'), jadi umurnya tidak ikut molor
       - cookie belum ada / 'e' sudah lewat → set 30 hari dari sekarang

       Selalu lewat normalizeState dulu — jangan simpan email, token, atau
       riwayat URL di sini. */
    function writeState(state) {
        var safeState = normalizeState(state);
        var previous = readRawStatePayload();
        var previousState = previous ? normalizeState(previous) : null;
        var timestamp = now();
        var valueChanged = !previousState || stateSignature(previousState) !== stateSignature(safeState);
        var expiresAt = previousState ? previousState.e : 0;
        var value;

        if (valueChanged || !expiresAt || expiresAt <= timestamp) {
            expiresAt = timestamp + COOKIE_MAX_AGE_MS;
        }

        safeState.e = expiresAt;

        value = encodeURIComponent(JSON.stringify({
            s: CONFIG.SCHEMA_VERSION,
            a: safeState.a,
            p: safeState.p,
            r: safeState.r,
            e: safeState.e,
            session: safeState.session
        }));

        writeCookie(CONFIG.COOKIE_NAME, value, expiresAt);

        return safeState;
    }

    /* ------------------------------------------------------------------ *
       COOKIE 2 : 'kmp_nav_score' — akumulasi score per channel
     * ------------------------------------------------------------------ */

    /* Satu entry score. Semua angka dipaksa aman (non-negatif, bukan NaN) —
       cookie bisa diedit user, jadi nilainya tidak boleh dipercaya apa adanya.
       b = default score, m = click menu, r = click read, f = final score,
       t = timestamp signal terakhir. */
    function normalizeScoreEntry(entry) {
        var base = Math.max(0, Number(entry && entry.b) || 0) || CONFIG.DEFAULT_SCORE;
        var clickMenu = Math.max(0, Number(entry && entry.m) || 0);
        var clickRead = Math.max(0, Number(entry && entry.r) || 0);

        return {
            b: base,
            m: clickMenu,
            r: clickRead,
            f: finalScore(base, clickMenu, clickRead),
            t: Math.max(0, Number(entry && entry.t) || 0)
        };
    }

    /* Bersihkan seluruh map score. Channel tanpa signal (click & read = 0)
       dibuang supaya cookie tetap ringkas, lalu sisanya dipotong di
       MAX_SCORE_ENTRIES dengan menyimpan score tertinggi (seri → paling baru). */
    function normalizeScores(rawScores) {
        var source = rawScores && rawScores.c && typeof rawScores.c === 'object' ? rawScores.c : {};
        var kept = [];
        var result = {};

        Object.keys(source).forEach(function (key) {
            var channel = normalizeChannel(key);
            var entry = normalizeScoreEntry(source[key]);

            if (channel && (entry.m > 0 || entry.r > 0)) {
                kept.push({ channel: channel, entry: entry });
            }
        });

        kept.sort(function (a, b) {
            if (b.entry.f !== a.entry.f) {
                return b.entry.f - a.entry.f;
            }

            return b.entry.t - a.entry.t;
        });

        kept.slice(0, CONFIG.MAX_SCORE_ENTRIES).forEach(function (item) {
            result[item.channel] = item.entry;
        });

        return { s: CONFIG.SCHEMA_VERSION, c: result };
    }

    /* Baca + validasi cookie score. Rusak / schema beda → mulai dari kosong. */
    function readScores() {
        var raw = readCookie(CONFIG.SCORE_COOKIE_NAME);
        var parsed;

        if (!raw) {
            return normalizeScores(null);
        }

        try {
            parsed = JSON.parse(decodeURIComponent(raw));
        } catch (error) {
            return normalizeScores(null);
        }

        if (!parsed || parsed.s !== CONFIG.SCHEMA_VERSION) {
            return normalizeScores(null);
        }

        return normalizeScores(parsed);
    }

    /* Tulis cookie score. Cookie ini hanya disentuh saat ada signal baru, jadi
       masa berlakunya memang selalu diperpanjang di sini (value update).
       writeCookie() tetap melewati penulisan bila hasil serialisasinya sama. */
    function writeScores(scores) {
        var safeScores = normalizeScores(scores);
        var value = encodeURIComponent(JSON.stringify(safeScores));

        writeCookie(CONFIG.SCORE_COOKIE_NAME, value, now() + COOKIE_MAX_AGE_MS);

        return safeScores;
    }

    /* Catat satu signal ke map score.
       type 'click' → click menu (+0.25), type 'read' → click read (+0.1).
       Langkahnya persis alur di spec: ambil entry channel, kalau belum ada
       mulai dari default score, tambah counter, lalu update final score. */
    function addSignal(scores, channel, type, timestamp, base) {
        var normalizedChannel = normalizeChannel(channel);
        var entry;

        if (!normalizedChannel) {
            return scores;
        }

        entry = normalizeScoreEntry(scores.c[normalizedChannel]);

        /* Default score paling sahih dibaca dari markup; kalau signal datang
           dari halaman tanpa navbar (READ di artikel), pakai nilai yang sudah
           tersimpan. */
        if (Number(base) > 0) {
            entry.b = Number(base);
        }

        if (type === 'read') {
            entry.r += 1;
        } else {
            entry.m += 1;
        }

        entry.t = timestamp;
        entry.f = finalScore(entry.b, entry.m, entry.r);
        scores.c[normalizedChannel] = entry;

        return scores;
    }

    /* ------------------------------------------------------------------ *
       GERBANG KELAYAKAN & DOM
     * ------------------------------------------------------------------ */

    /* GERBANG KELAYAKAN — siapa yang berhak dapat navbar dinamis.

       CONFIG.REQUIRE_USER_COOKIE:
         true  → hanya pengunjung yang punya cookie 'kmps_usrid' (sudah login).
                 Yang lain memakai urutan navbar apa adanya dari markup: tidak
                 ada reorder priority, tidak ada scoring, tidak ada signal yang
                 dikumpulkan, dan cookie 'kmp_nav_v1' / 'kmp_nav_score' tidak
                 pernah ditulis.
         false → SEMUA pengunjung dapat, login atau tidak.

       Nilai ini harus disamakan dengan konstanta REQUIRE_USER_COOKIE di inline
       pre-paint (hbs/mobile/partials/layout/header_2021.handlebars) — kalau beda,
       urutan sebelum dan sesudah script utama bisa berbeda dan navbar berkedip. */
    function isEligible() {
        if (!CONFIG.REQUIRE_USER_COOKIE) {
            return true;
        }

        return !!readCookie(CONFIG.USER_COOKIE_NAME);
    }

    /* Apakah navmenu yang dipersonalisasi ada di halaman ini? Halaman artikel
       mobile TIDAK punya navmenu sama sekali, jadi di sana DOM bukan sumber
       kebenaran soal priority maupun kandidat score. */
    function hasNav() {
        return !!document.querySelector(CONFIG.NAV_SELECTOR);
    }

    /* Daftar slug channel priority (position 'fix'), dibaca dari DOM (bukan
       hardcode). Dipakai untuk memblokir priority masuk zona score dan menolak
       signal-nya. */
    function getPriorityChannels() {
        var items = document.querySelectorAll(CONFIG.NAV_SELECTOR + ' ' + CONFIG.ITEM_SELECTOR + '[data-priority][data-channel]');
        var channels = {};

        for (var i = 0; i < items.length; i++) {
            channels[items[i].getAttribute('data-channel')] = true;
        }

        return channels;
    }

    /* Daftar priority EFEKTIF, plus memo-nya di cookie (state.p).

       Kalau nav ada di halaman ini → DOM adalah sumber kebenaran, dan hasilnya
       diingat ke state.p. Kalau nav TIDAK ada (halaman artikel mobile) → pakai
       memo tersebut.

       Tanpa ini, di halaman tanpa nav daftar priority terbaca kosong sehingga
       filter priority mati: channel priority bisa ikut mengumpulkan score
       padahal reorder tidak akan pernah memakainya (spec §4 & §11). */
    function getEffectivePriorityChannels(state) {
        var channels = {};
        var memo;
        var i;

        if (hasNav()) {
            channels = getPriorityChannels();
            state.p = normalizeSlugList(Object.keys(channels), CONFIG.MAX_PRIORITY_MEMO);

            return channels;
        }

        memo = normalizeSlugList(state && state.p, CONFIG.MAX_PRIORITY_MEMO);

        for (i = 0; i < memo.length; i++) {
            channels[memo[i]] = true;
        }

        return channels;
    }

    /* Default score satu node navbar. Item tanpa data-nav-score = position
       'dynamic' → CONFIG.DEFAULT_SCORE. */
    function baseScoreOf(element) {
        var attribute = Number(element.getAttribute('data-nav-score'));

        return attribute > 0 ? attribute : CONFIG.DEFAULT_SCORE;
    }

    /* Urutan default editorial satu node, dipakai sebagai tie-breaker saat
       score seri. Dibaca dari data-nav-index yang dirender Handlebars — BUKAN
       dari posisi DOM saat ini, karena DOM sudah lebih dulu disusun ulang oleh
       inline pre-paint. */
    function defaultIndexOf(element, fallbackIndex) {
        var attribute = element.getAttribute('data-nav-index');

        if (attribute !== null && attribute !== '' && isFinite(Number(attribute))) {
            return Number(attribute);
        }

        return 1000 + fallbackIndex;
    }

    /* Kandidat = semua channel yang ikut diurutkan by score: child langsung
       .navmenu-item di block navmenu utama yang punya data-channel dan bukan
       fix/priority. Cukup dibaca dari block pertama — block sticky memakai
       markup yang sama. */
    function collectCandidates() {
        var block = document.querySelector(CONFIG.NAV_SELECTOR);
        var candidates = [];
        var seen = {};
        var children;
        var i;

        if (!block) {
            return candidates;
        }

        children = Array.prototype.slice.call(block.children);

        for (i = 0; i < children.length; i++) {
            var item = children[i];
            var channel;

            if (!item.classList || !item.classList.contains('navmenu-item')) {
                continue;
            }

            channel = normalizeChannel(item.getAttribute('data-channel'));

            if (!channel || seen[channel] || item.hasAttribute('data-priority')) {
                continue;
            }

            seen[channel] = true;
            candidates.push({
                channel: channel,
                base: baseScoreOf(item),
                index: defaultIndexOf(item, i)
            });
        }

        return candidates;
    }

    /* Hitung urutan navbar dari kandidat DOM + score cookie.

       final score tiap kandidat dihitung ulang di sini (default score diambil
       dari markup, jadi selalu ikut kalau redaksi mengubah position promo /
       dynamic), lalu diurutkan menurun. Seri → urutan default editorial, supaya
       channel tanpa signal tidak pernah bertukar tempat tanpa alasan.

       Hasilnya dipotong di MAX_ORDER_ITEMS: itulah channel yang 'moving' —
       bukan cuma satu, tapi sebanyak itu, sesuai urutan score tertinggi. */
    function computeOrder(candidates, scores) {
        var safeScores = normalizeScores(scores);
        var ranked = [];
        var i;

        for (i = 0; i < candidates.length; i++) {
            var candidate = candidates[i];
            var entry = safeScores.c[candidate.channel];

            ranked.push({
                channel: candidate.channel,
                index: candidate.index,
                score: finalScore(candidate.base, entry ? entry.m : 0, entry ? entry.r : 0)
            });
        }

        ranked.sort(function (a, b) {
            if (b.score !== a.score) {
                return b.score - a.score;
            }

            return a.index - b.index;
        });

        return normalizeOrder(ranked.map(function (item) {
            return item.channel;
        }));
    }

    /* Pindai satu block navmenu: pisahkan priority vs default, bangun index
       slug → node, dan urutkan priority ascending. Child yang bukan
       .navmenu-item (mis. wrapper subkanal) dilewati dan dibiarkan di tempat. */
    function collectBlockItems(block) {
        var children = Array.prototype.slice.call(block.children);
        var priorityItems = [];
        var defaultItems = [];
        var itemByChannel = {};

        for (var i = 0; i < children.length; i++) {
            if (!children[i].classList || !children[i].classList.contains('navmenu-item')) {
                continue;
            }

            var channel = children[i].getAttribute('data-channel');

            if (channel) {
                itemByChannel[channel] = children[i];
            }

            if (children[i].hasAttribute('data-priority')) {
                priorityItems.push(children[i]);
            } else {
                defaultItems.push(children[i]);
            }
        }

        priorityItems.sort(function (a, b) {
            return Number(a.getAttribute('data-priority')) - Number(b.getAttribute('data-priority'));
        });

        return {
            priorityItems: priorityItems,
            defaultItems: defaultItems,
            itemByChannel: itemByChannel
        };
    }

    /* Susun ulang satu block jadi [priority][zona score][sisa default].
       Memindahkan node existing pakai insertBefore/appendChild — bukan
       cloneNode atau rebuild innerHTML — supaya event & submenu tetap utuh.
       Map 'inserted' menjaga satu node tidak dipindah dua kali. */
    function reorderBlock(block, orderedChannels) {
        var state = collectBlockItems(block);
        var inserted = {};
        var cursor = 0;

        orderedChannels = normalizeOrder(orderedChannels);

        for (var p = 0; p < state.priorityItems.length; p++) {
            block.insertBefore(state.priorityItems[p], block.children[cursor] || null);
            inserted[state.priorityItems[p].getAttribute('data-channel')] = true;
            cursor++;
        }

        for (var c = 0; c < orderedChannels.length; c++) {
            var channel = orderedChannels[c];
            var item = state.itemByChannel[channel];

            if (item && !item.hasAttribute('data-priority') && !inserted[channel]) {
                block.insertBefore(item, block.children[cursor] || null);
                inserted[channel] = true;
                cursor++;
            }
        }

        for (var d = 0; d < state.defaultItems.length; d++) {
            var defaultChannel = state.defaultItems[d].getAttribute('data-channel');

            if (!defaultChannel || !inserted[defaultChannel]) {
                block.appendChild(state.defaultItems[d]);
                if (defaultChannel) {
                    inserted[defaultChannel] = true;
                }
            }
        }
    }

    /* Terapkan reorder ke semua block navmenu utama di halaman (bisa lebih
       dari satu, mis. header normal + header sticky). */
    function reorderAll(orderedChannels) {
        var blocks = document.querySelectorAll(CONFIG.NAV_SELECTOR);

        for (var i = 0; i < blocks.length; i++) {
            reorderBlock(blocks[i], orderedChannels || []);
        }
    }

    /* Pengganti Element.closest() berbasis class — ditulis manual demi
       kompatibilitas browser lama yang masih disasar mobile. */
    function closestByClass(target, className) {
        while (target && target !== document) {
            if (target.classList && target.classList.contains(className)) {
                return target;
            }
            target = target.parentNode;
        }

        return null;
    }

    /* Naik ke atas mencari .navmenu[data-kanal="wp"]. Dipakai supaya click di
       navmenu kanal lain tidak ikut tercatat sebagai signal. */
    function closestWpNav(target) {
        while (target && target !== document) {
            if (
                target.classList &&
                target.classList.contains('navmenu') &&
                target.getAttribute('data-kanal') === 'wp'
            ) {
                return target;
            }
            target = target.parentNode;
        }

        return null;
    }

    /* Inti aturan session. Dua cabang:
       - belum ada session / idle > 30 menit → session baru, dan tandai r = 1
         supaya urutan navbar dihitung ulang di halaman ber-navbar berikutnya
       - masih dalam session sama            → hanya perbarui last_active_at,
         urutan TIDAK dihitung ulang
       Inilah sebabnya urutan navbar terasa stabil selama satu session. */
    function startOrResumeSession(state, timestamp) {
        var lastActive = Number(state.session && state.session.last_active_at) || 0;

        if (!state.session || !lastActive || (timestamp - lastActive) > SESSION_IDLE_MS) {
            state.session = createSession(timestamp);
            state.r = 1;

            return state;
        }

        state.session.last_active_at = timestamp;

        return state;
    }

    /* Ambil nilai dari GTM dataLayer — sumber channel paling akurat untuk READ.
       Dipush di <head> oleh hbs/mobile/partials/layout/head_datalayer.handlebars,
       jadi sudah tersedia saat script ini jalan. Isinya array hasil push dan
       script lain (GTM, ads) ikut push ke array yang sama, karena itu dipindai
       dari BELAKANG supaya push terbaru yang menang. */
    function getDataLayerValue(key) {
        var layer = window.dataLayer;

        if (!Array.isArray(layer)) {
            return '';
        }

        for (var i = layer.length - 1; i >= 0; i--) {
            if (layer[i] && typeof layer[i] === 'object' && layer[i][key]) {
                return String(layer[i][key]);
            }
        }

        return '';
    }

    /* Ambil isi <meta name="..."> — sumber channel cadangan untuk deteksi read. */
    function getMetaContent(name) {
        var meta = document.querySelector('meta[name="' + name + '"]');

        return meta ? meta.getAttribute('content') : '';
    }

    /* Ubah label channel manusiawi ('Kilas Daerah') jadi slug ('kilas-daerah'),
       karena content_category isinya label, bukan slug. Ini yang membuat label
       dua kata cocok dengan data-channel di nav. */
    function slugFromLabel(label) {
        return String(label || '')
            .toLowerCase()
            .replace(/&/g, ' ')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
    }

    /* Tentukan channel READ untuk halaman ini. READ hanya sah di Article Detail
       Page — penandanya class 'kcm--read' di <body>, bukan parsing URL. Halaman
       kanal, tag, search, home, dan listing otomatis tidak lolos.

       Urutan sumber channel (spec §6 & §21 — paling authoritative dulu):
       1. dataLayer content_category / content_subcategory — label artikel dari
          db/read.json, slug hasilnya paling cocok dengan data-channel di nav
       2. <meta content_category / content_subcategory> — cadangan
       3. body[data-kanal] — paling akhir, karena slug folder tidak selalu sama
          dengan slug nav (mis. 'kilasdaerah' vs nav 'kilas-daerah')
       Kalau semua gagal, kembalikan '' → jangan catat READ. */
    function getArticleReadChannel() {
        var isArticleDetail = document.body && document.body.classList && document.body.classList.contains('kcm--read');
        var channel;

        if (!isArticleDetail) {
            return '';
        }

        channel = getDataLayerValue('content_category') ||
            getDataLayerValue('content_subcategory') ||
            getMetaContent('content_category') ||
            getMetaContent('content_subcategory') ||
            document.body.getAttribute('data-kanal');

        return normalizeChannel(slugFromLabel(channel));
    }

    /* Catat READ (+0.1) maksimum sekali per page load (dijaga flag
       readRecorded), supaya script yang dijalankan ulang tidak menggandakan
       score. Channel priority ditolak — position 'fix' tidak pernah di-score.
       Return true bila score memang berubah, supaya pemanggilnya tahu perlu
       menulis cookie score atau tidak. */
    function recordArticleRead(state, scores, timestamp) {
        var priorityChannels;
        var channel;

        if (readRecorded) {
            return false;
        }

        channel = getArticleReadChannel();

        if (!channel) {
            return false;
        }

        priorityChannels = getEffectivePriorityChannels(state);

        if (priorityChannels[channel]) {
            return false;
        }

        readRecorded = true;
        addSignal(scores, channel, 'read', timestamp, 0);

        return true;
    }

    /* Buang channel priority dari 'a'. Slot seperti itu tidak akan pernah dipakai
       reorder, jadi kalau sempat lolos — mis. cookie lama dari markup yang
       berbeda — dibersihkan begitu user sampai di halaman yang punya nav, yaitu
       tempat daftar priority bisa dipercaya. */
    function dropPriorityFromOrder(state, priorityChannels) {
        var cleaned = [];
        var i;

        for (i = 0; i < state.a.length; i++) {
            if (!priorityChannels[state.a[i]]) {
                cleaned.push(state.a[i]);
            }
        }

        state.a = cleaned;
    }

    /* Alur satu page load: baca dua cookie → tentukan session (start / resume)
       → hitung ulang urutan bila session baru DAN halaman ini punya navbar →
       terapkan urutan → catat READ bila halaman artikel → simpan balik.
       Reorder dilakukan SEBELUM read dicatat, jadi signal halaman ini baru
       berpengaruh di session berikutnya. */
    function initialize() {
        if (!isEligible()) {
            return;
        }

        var timestamp = now();
        var state = startOrResumeSession(readState(), timestamp);
        var scores = readScores();

        /* Semua yang menyentuh DOM dibungkus try/catch: markup halaman bisa
           menyimpang (partial lain, ads, script pihak ketiga), dan kalau ada yang
           throw di sini cookie tidak akan pernah tertulis — session jadi mulai
           dari nol terus dan score tidak pernah terkumpul. Errornya disimpan di
           lastError supaya bisa dicek dari console (spec §22). */
        try {
            /* Segarkan memo priority di tiap page load yang punya nav — supaya
               halaman tanpa nav (artikel) selalu punya daftar yang bisa dipakai,
               termasuk pada session pertama yang belum sempat mengirim signal. */
            var priorityChannels = getEffectivePriorityChannels(state);

            if (hasNav()) {
                /* Urutan hanya boleh dihitung ulang di halaman yang punya navbar —
                   di situlah default score & urutan default editorial bisa dibaca.
                   Kalau session baru dimulai di halaman artikel, flag r tetap 1 dan
                   perhitungannya menyusul di halaman ber-navbar berikutnya. */
                if (state.r) {
                    state.a = computeOrder(collectCandidates(), scores);
                    state.r = 0;
                }

                dropPriorityFromOrder(state, priorityChannels);
            }

            reorderAll(state.a);

            if (recordArticleRead(state, scores, timestamp)) {
                writeScores(scores);
            }
        } catch (error) {
            lastError = error;
        }

        writeState(state);
    }

    /* Simpan signal click (+0.25) ke cookie score. Sengaja tidak memanggil
       reorder — navbar tidak boleh berubah di depan mata user saat session masih
       berjalan; urutan barunya dipakai di session berikutnya. */
    function saveClickedChannel(channel, base) {
        if (!isEligible()) {
            return;
        }

        var timestamp = now();
        var state = startOrResumeSession(readState(), timestamp);
        var scores = readScores();
        var normalizedChannel = normalizeChannel(channel);
        var priorityChannels = getEffectivePriorityChannels(state);

        if (!normalizedChannel || priorityChannels[normalizedChannel]) {
            return;
        }

        addSignal(scores, normalizedChannel, 'click', timestamp, base);
        writeScores(scores);
        writeState(state);
    }

    /* Delegated click handler di document: hanya .navmenu-link di dalam navmenu
       utama yang dihitung, dan hanya item non-priority yang punya data-channel.
       Delegasi dipakai supaya item hasil reorder tetap ter-cover tanpa rebind. */
    function handleClick(event) {
        var link = closestByClass(event.target, 'navmenu-link');
        var item;

        if (!link || !closestWpNav(link)) {
            return;
        }

        item = closestByClass(link, 'navmenu-item');

        if (item && item.getAttribute('data-channel') && !item.hasAttribute('data-priority')) {
            saveClickedChannel(item.getAttribute('data-channel'), baseScoreOf(item));
        }
    }

    /* Bootstrap. 'nav-preparing' dilepas di finally supaya navbar tidak pernah
       stuck visibility:hidden walau initialize() gagal. */
    try {
        if (isEligible()) {
            migrateHostOnlyCookies();
            initialize();
            document.addEventListener('click', handleClick, false);
        }
    } finally {
        document.documentElement.classList.remove('nav-preparing');
    }

    /* Expose sebagian fungsi untuk debugging manual di console dan untuk
       pemeriksaan QA (lihat daftar test case di spec). */
    window.DynamicNavbarMobile = {
        config: CONFIG,
        initialize: initialize,
        lastError: function () { return lastError; },
        isEligible: isEligible,
        cookieDomain: cookieDomain,
        readState: readState,
        writeState: writeState,
        readScores: readScores,
        writeScores: writeScores,
        finalScore: finalScore,
        collectCandidates: collectCandidates,
        computeOrder: computeOrder,
        reorderAll: reorderAll,
        saveClickedChannel: saveClickedChannel,
        getArticleReadChannel: getArticleReadChannel
    };
})();
