let kgTarget = 'https://video.kompas.com';
let kgFileNamet = 'pfp.html?'
let kgFileName = 'pfp.html?'

// Embed source options. kgPfpEmbed + kgIframePath are resolved in setupFirst()
// once data_kgnow_config is available (config.player === 'pfp').
let kgEmbedDefault = '../../widget/player/'
let kgEmbedPfp = '../../widget/player/'
let kgPfpEmbed = ''
let kgIframePath = kgEmbedDefault
// let kgIframePath = 'https://dummy-kgnow.midazz.com/build/widget/player/v2-player.html?v='+ Math.floor(Math.random() * 10000);
// let kgIframePath = 'https://www'+(getParameterByName('staging')?'-staging':'')+'.kgnow.com/embed/';

/* =========================================================================
 * KGNow embeddable video widget
 * -------------------------------------------------------------------------
 * Bundled into each per-environment entry file (js/widget/source/
 * main-widget-kgnow*.js) via `//=include '../partials/widget.js'`.
 *
 * The entry file declares the environment config consumed here:
 *   kgTarget, kgFileNamet, kgFileName, kgEmbedDefault, kgEmbedPfp
 * (kgPfpEmbed + kgIframePath are then resolved in setupFirst from the config)
 *
 * Sections:
 *   1. Config & state
 *   2. Utilities
 *   3. Setup (theme / version / kanal / autoplay detection)
 *   4. Autoplay & addon config lookup
 *   5. Rendering (getVideo orchestrator + per-slot renderers)
 *   6. Trigger / click handling
 *   7. Slider
 *   8. Sticky & scroll
 *   9. Reaction subsystem (included)
 * ========================================================================= */

/* ------------------------------------------------------------------ *
 * 1. Config & state
 * ------------------------------------------------------------------ */

// URLSearchParams strings per widget slot, populated by buildConfigParams().
let cfgParams = {
	player: '',
	photoCarousel: '',
	carousel: '',
	middle: '',
	thumbnail: '',
	sidebar: '',
	list: '',
	other: '',
	config: '',
	modal: ''
}

// Widget behaviour / runtime state
let isSidebar = 0
let scrollEnabled = 1
let widgetType = ''
let stickyEnabled = 1
let widgetClosed = 0   // set once the user clicks kgnw-close; keeps it hidden on scroll
let widgetVersion = ''
let isMobile = 0
let msgOrigin = '*'
let autoPause = getParameterByName('autopause') ? 1 : ''
let kanalSiteParam = ''
let pageUrlParam = ''  // &pageurl= for the PFP embed — see resolvePageUrlParam()
let autoplayMode = ''
let focusModeLayout = ''
let autoPauseMode = ''      // addon `autopause` ('yes'/'no') for this position
let autoPauseInterval = ''  // addon `interval` — autopause duration in seconds
let isFirstClick = 1
let lozadAttr = ''   // data-kgnw-lozad on the main element (lazy-load images)
let slidesAttr = ''  // data-kgnw-slide on the main element (slides per view)

// Main widget DOM elements
let mainEl = document.querySelector('.kgnw-main');
let middleEl = document.querySelector('.kgnw-middle')

// Slider state
const SLIDER_DISABLED_CLASS = '-disabled';
let slideCount, slidesPerView, sliderMin, sliderMax, slideWidthPct, sliderOffset;

/* ------------------------------------------------------------------ *
 * 2. Utilities
 * ------------------------------------------------------------------ */

function getParameterByName(name, url = window.location.href) {
	name = name.replace(/[\[\]]/g, '\\$&');
	var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
		results = regex.exec(url);
	if (!results) return null;
	if (!results[2]) return '';
	return decodeURIComponent(results[2].replace(/\+/g, ' '));
}

function urlTitle(value){
		return value.toLowerCase().replaceAll(' ','-').replace(/[^a-zA-Z0-9\-]/g, '');
}

function dateFormatJixie(value) {
	value = value.split(" ")[0].split("-");
	var monthText = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

	if (value) {
		return value[2] + ' ' + monthText[parseInt(value[1]) - 1] + ' ' + value[0];
	} else {
		return "";
	}
}

function timeFormatJixie(value) {
		if (value) {
				const timeJixie = value.split(':');
				if (timeJixie[0] == '00') {
						return timeJixie[1] + ':' + timeJixie[2];
				} else {
						return value;
				}
		} else {
				return "";
		}
}

function timeSince(vardate) {
	let date;

	// Apply the filter automatically based on the input type
	if (typeof vardate !== 'object') {
			date = new Date(vardate.replace(/-/g, "/"));
	} else {
			date = new Date(vardate);
	}

	const now = new Date(); // Current time
	const secs = Math.floor((now - date) / 1000); // Time difference in seconds

	const second = 1;
	const minute = 60;
	const hour = 60 * 60;
	const day = 24 * hour;
	const week = 7 * day;
	const month = 30 * day; // Assuming 1 month = 30 days
	const year = 365 * day; // Assuming 1 year = 365 days

	let output;

	if (secs <= 0) {
			output = "now";
	} else if (secs < minute) {
			output = `${secs} detik lalu`;
	} else if (secs < hour) {
			output = `${Math.round(secs / minute)} menit lalu`;
	} else if (secs < day) {
			output = `${Math.round(secs / hour)} jam lalu`;
	} else if (secs < week) {
			output = `${Math.round(secs / day)} hari lalu`;
	} else if (secs < month) {
			output = `${Math.round(secs / week)} minggu lalu`;
	} else if (secs < year) {
			output = `${Math.round(secs / month)} bulan lalu`;
	} else {
			output = `${Math.round(secs / year)} tahun lalu`;
	}

	if (output === '60 menit lalu') {
			output = '1 jam lalu';
	}

	return output;
}

function updateURLParam(originalUrl, updates = {}, newParams = {}) {
    const url = new URL(originalUrl);

    // Update existing parameters
    Object.entries(updates).forEach(([key, value]) => {
        url.searchParams.set(key, value);
    });

    // Add new parameters
    Object.entries(newParams).forEach(([key, value]) => {
        url.searchParams.set(key, value);
    });

    return url.toString();
}

/**
 * Build the `&pageurl=` param for the PFP embed.
 *
 * The PFP player needs the URL of the page it is embedded on: GAM receives it
 * as `description_url`/`url` and derives the `domain` targeting key from it.
 * The player cannot work this out for itself — it sits in a cross-origin iframe
 * (so window.top.location throws) and our iframes are tagged
 * referrerpolicy="strict-origin-when-cross-origin", which means document.referrer
 * inside the frame is only the origin, never the article path. So the host page
 * has to pass it explicitly. The Jixie SDK solves the same problem with its
 * `pageurl_gam` config key.
 *
 * Prefer <link rel="canonical"> over location.href so campaign/tracking query
 * params never leak into ad targeting and GAM reporting stays aggregated per
 * article. Falls back to origin+pathname (query and hash dropped for the same
 * reason).
 */
function resolvePageUrlParam() {
	let pageUrl = ''
	const canonical = document.querySelector('link[rel="canonical"]')
	if(canonical && canonical.href) {
		pageUrl = canonical.href
	} else {
		pageUrl = window.location.origin + window.location.pathname
	}
	return pageUrl ? '&pageurl='+encodeURIComponent(pageUrl) : ''
}

/* ------------------------------------------------------------------ *
 * 3. Setup — theme / version / kanal / autoplay detection
 * ------------------------------------------------------------------ */

// custom behavior depend on widget's type
function setupFirst(response) {
	// Resolve the PFP embed switch from the page config. Done here (not at the
	// entry-file top level) because the widget bundle loads before
	// data_kgnow_config is defined; by getVideo()/setupFirst() it's available.
	kgPfpEmbed = (typeof data_kgnow_config !== 'undefined' && data_kgnow_config.config && data_kgnow_config.config.player === 'pfp') ? 1 : ''
	kgIframePath = kgPfpEmbed ? kgEmbedPfp : kgEmbedDefault

	// Only the PFP embed reads &pageurl=, so don't add noise to the default one.
	if(kgPfpEmbed) {
		pageUrlParam = resolvePageUrlParam()
	}

	if(mainEl) {

		// get version of this widget
		getVersion()

		// another domain from kompascom, force to light mode
		if(getExcludeDomain('kompas.com')) {
			document.body.classList.add('theme-light');
		} else {
			document.body.classList.add('kompascom');
		}

		// get kanal name
		let kgKanal = document.querySelector('meta[name="content_category"]')
		let kgSubKanal = document.querySelector('meta[name="content_subcategory"]')
		if(kgKanal) {
			kanalSiteParam = '&site='+kgKanal.content.toLowerCase().replace(/\s+/g, '');
			if(kgSubKanal) {
				kanalSiteParam += '&section='+kgSubKanal.content.toLowerCase().replace(/\s+/g, '');
			}
		}

		// get type of widget behaviour
		widgetType = mainEl.getAttribute('data-kgnw-type')
		if(widgetType=='sticky-middle' || widgetType=='sticky-side') {
			isMobile = 1
		}
		if(widgetType=='sticky-side') {
			scrollEnabled = 1
		}
		if(widgetType=='sidebar') {
			scrollEnabled = 0
			isSidebar = 1
		}

		// check autoplay from config
		autoplayMode = getFirstAutoplayValue(response, (isSidebar?'detail_sidebar__player_1':'detail_inline_player_1'));

		// check addon layout
		focusModeLayout = getAddonFieldValue(response, 'focusmode');

		// autopause on/off + its duration come from the same addon entry
		autoPauseMode = getAddonFieldValue(response, 'autopause');
		autoPauseInterval = getAddonFieldValue(response, 'interval');

		// PFP embed handles pausing on its own — never send &autopause for it
		if(kgPfpEmbed) {
			autoPauseMode = 'no';
		}
		console.log('[kgnow] addon values →', 'autoplay:', autoplayMode, '| autopause:', autoPauseMode, '| interval:', autoPauseInterval, '| focusmode: ', focusModeLayout);

	}

}

function getExcludeDomain(targetDomain) {
	// Get the current hostname and split it into parts
	let a = location.hostname.split('.');
	// Reverse the array of hostname parts to work from the end
	let b = a.reverse();
	// Get the last two parts of the hostname (e.g., "kompas.com")
	let c = b.splice(0, 2);
	// Reverse the array back to its original order
	let mainDomain = c.reverse().join('.');
	// Check if the main domain is not the target domain and apply the "theme-light" class
	if (mainDomain === 'localhost' || mainDomain === 'midazz.com') {
		mainDomain = 'kompas.com'
	}
	if (mainDomain !== targetDomain) {
		return true
	}
}

function getVersion() {
	let versionAttr = mainEl.getAttribute('data-kgnw-version')
	if(middleEl) {
		middleEl.setAttribute('data-kgnw-version',versionAttr)
	}
	if(versionAttr) {
		const versionPattern = /^\d+\.\d+$/;

		if (versionPattern.test(versionAttr)) {
			// Split the version into major and revision
			const [major, revision] = versionAttr.split('.');

			// Construct the class names
			const majorClass = `--v${major}`;
			widgetVersion = major
			let revisionClass = '';

			if (parseInt(revision) > 0) {
				revisionClass = `--r${revision}`;
			}

			// Add the classes to the div
			mainEl.classList.add(majorClass);
			if (revisionClass) {
				mainEl.classList.add(revisionClass);
			}
		} else {
			console.error('Invalid version format. Expected "number.number" format.');
		}

	}
}

/* ------------------------------------------------------------------ *
 * 4. Autoplay & addon config lookup
 * ------------------------------------------------------------------ */

// Get site from meta tag
function getSiteFromMeta() {
  const metaTag = document.querySelector('meta[name="content_category"]');
  return metaTag ? metaTag.getAttribute('content').toLowerCase() : null;
}

// Get section from meta tag or other source (adjust as needed)
function getSectionFromMeta() {
  // You might need to adjust this based on how section is determined
  const sectionTag = document.querySelector('meta[name="content_section"]');
  return sectionTag ? sectionTag.getAttribute('content').toLowerCase() : null;
}

// Check if current date is within the date range
function isDateInRange(startDate, endDate) {
  // If no date range specified, return false (use regular autoplay)
  if (!startDate || !endDate) {
    return false;
  }

  const now = new Date();
  const start = new Date(startDate);
  const end = new Date(endDate);

  return now >= start && now <= end;
}

// Get autoplay value based on date range
function getAutoplayValue(item) {
  if (isDateInRange(item.start_date, item.end_date)) {
    // Use custome_autoplay if date range is active and custome_autoplay is not empty
    return item.custome_autoplay || item.autoplay;
  } else {
    // Use regular autoplay if no date range or date range is not active
    return item.autoplay;
  }
}

function getAddonFieldValue(data, field) {
  // Defensive checks
  if (!data || !data.addon || !Array.isArray(data.addon)) {
    return null;
  }

  if (data.addon.length === 0) {
    return null;
  }

  const site = getSiteFromMeta();
  const section = getSectionFromMeta();
  const positions = isSidebar ? ['detail_sidebar__player_1'] : ['detail_inline_player_1'];

  for (const position of positions) {
    // FIRST CHECK: Look for exact match with site, section, and current position
    if (site || section) {
      const exactMatch = data.addon.find(item =>
        item.position === position &&
        item.site === (site || '') &&
        item.section === (section || '') &&
        item.status === "1"
      );
      if (exactMatch && typeof exactMatch[field] !== "undefined") {
        return exactMatch[field];
      }
    }

    // SECOND CHECK: Fallback with empty site and section for current position
    const fallbackMatch = data.addon.find(item =>
      item.position === position &&
      item.site === "" &&
      item.section === "" &&
      item.status === "1"
    );
    if (fallbackMatch && typeof fallbackMatch[field] !== "undefined") {
      return fallbackMatch[field];
    }

    // THIRD CHECK: Look for any entry with current position that has specified field
    const anyMatch = data.addon.find(item =>
      item.position === position &&
      typeof item[field] !== "undefined"
    );
    if (anyMatch) {
      return anyMatch[field];
    }
  }

  // Nothing found
  return null;
}

// Get first matching autoplay value with priority logic
function getFirstAutoplayValue(data, position = 'detail_inline_player_1') {
  // Check if data exists and has addon property
  if (!data || !data.addon || !Array.isArray(data.addon)) {
    return null;
  }

  // Check if addon array is empty
  if (data.addon.length === 0) {
    return null;
  }

  // Validate position parameter
  if (!position || typeof position !== 'string') {
    return null;
  }

  const site = getSiteFromMeta();
  const section = getSectionFromMeta();

  // FIRST CHECK: Look for exact match with site, section, and position
  if (site || section) {
    const exactMatch = data.addon.find(item =>
      item.position === position &&
      item.site === (site || '') &&
      item.section === (section || '') &&
      item.status === "1"
    );

    if (exactMatch) {
      return getAutoplayValue(exactMatch);
    }
  }

  // SECOND CHECK: Look for fallback with empty site, empty section, and position only
  const fallbackMatch = data.addon.find(item =>
    item.position === position &&
    item.site === "" &&
    item.section === "" &&
    item.status === "1"
  );

  if (fallbackMatch) {
    return getAutoplayValue(fallbackMatch);
  }

  // If still no match found
  return null;
}

/* ------------------------------------------------------------------ *
 * 5. Rendering
 * ------------------------------------------------------------------ */

// Entry point — called by the host once video data is fetched.
function getVideo(response) {
	setupFirst(response)
	buildConfigParams()

	const items = response.items

	// Attributes read from the main element (shared by several renderers).
	lozadAttr = mainEl.getAttribute('data-kgnw-lozad')
	slidesAttr = mainEl.getAttribute('data-kgnw-slide')
	slidesPerView = Number(slidesAttr ? slidesAttr : 4)

	renderMainWidget(items)
	renderMiddleWidget(items)
	renderModal(items)
	renderPhotoCarousel(items)
	renderThumbnail(items)
}

// Build the per-slot URLSearchParams strings from the CMS config object.
function buildConfigParams() {
	if(data_kgnow_config) {
		cfgParams.sidebar = new URLSearchParams(data_kgnow_config.sidebar).toString();
		cfgParams.carousel = new URLSearchParams(data_kgnow_config.carousel).toString();
		cfgParams.photoCarousel = new URLSearchParams(data_kgnow_config.photo_carousel).toString();
		cfgParams.config = new URLSearchParams(data_kgnow_config.config).toString();
		cfgParams.modal = new URLSearchParams(data_kgnow_config.modal).toString();
		cfgParams.player = new URLSearchParams(data_kgnow_config.player).toString();
		cfgParams.thumbnail = new URLSearchParams(data_kgnow_config.thumbnail).toString();
		cfgParams.other = new URLSearchParams(data_kgnow_config.other).toString();
		cfgParams.middle = new URLSearchParams(data_kgnow_config.middle).toString();
		if(isSidebar) {
			cfgParams.list = cfgParams.sidebar
		} else {
			cfgParams.list = cfgParams.carousel
		}
	}
}

// Build the related-videos list markup.
function renderVideoList(items) {
	let listHtml = '';
	let isPlay = true;
	let videoItems = items.slice(0, (isSidebar?5:16) )
	videoItems.forEach(function(item, index) {
		if(isSidebar && index==0) {
			return
		}
		if ((widgetType === "sticky-middle" || widgetType === "sidebar") && index === 0) {
			// Skip index 0 for sticky-middle and sidebar
			return;
		}
		listHtml += `<div id="rVideo-item-${item.video_id}" class="kgnw-list-item ${(isPlay && !isSidebar)?'--playing':''}" data-video-index="${index}"${(slidesAttr?'style="width: calc(100% / '+slidesAttr+')"':'')}>
			<a href="${kgTarget}/watch/${item.video_id}/${urlTitle(item.title)}?${cfgParams.config}&${cfgParams.list}" target="_blank" class="kgnw-list-link">
				<div class="kgnw-list-img">
					<div class="kgnw-list-duration">
						${timeFormatJixie(item.length)}
					</div>
					<img ${lozadAttr?'class="lozad" data-src':"src"}="${item.thumbnail}" alt="${item.title}" loading="lazy">
				</div>
				<div class="kgnw-list-box">
					<div class="kgnw-list-title">${item.title}</div>
					<div class="kgnw-list-info">
						<div class="kgnw-list-subtitle${getExcludeDomain('kompas.com')?' --kgnow':''}">
							<span>${getExcludeDomain('kompas.com')?'KGNow!':'Video'}</span>
						</div>
						<div class="kgnw-list-date">${timeSince(item.date_publish)}</div>
					</div>
				</div>
			</a>
		</div>`
		isPlay = false
	})
	return listHtml
}

// Render the main player + related list, and wire up sticky behaviour.
function renderMainWidget(items) {
	if(!mainEl) {
		return
	}

	// disable sticky
	if(mainEl.getAttribute('data-kgnw-sticky') === 'false' || autoplayMode === 'none') {
		stickyEnabled = 0;
	}

	mainEl.classList.add('kgnw-ready')
	mainEl.classList.add('kgnw-inline')
	if(isSidebar) {
		mainEl.classList.add('kgnw-sidebar')
	}
	if(isMobile) {
		mainEl.classList.add('kgnw-mobile')
	}

	let mainHtml = ``
	let mainVideoId = (widgetType=='sticky-middle'?items[1].video_id:items[0].video_id)
	let mainVideoTitle = (widgetType=='sticky-middle'?items[1].title:items[0].title)
	mainHtml += `
		<div class="kgnw-player">
			<button class="kgnw-close" type="button"><span>Hide</span></button>
			<iframe
				id="iframe-kgnw-main"
				width="100%"
				height="274"
				src="${kgIframePath}${kgFileNamet}${mainVideoId}?${cfgParams.player}${cfgParams.player?'&':''}${cfgParams.config}${(middleEl&&isMobile&&!kgPfpEmbed)?'&thumbnail=on':''}${(autoPauseMode==='yes' && autoPauseInterval)?'&autopause='+autoPauseInterval:''}${kgPfpEmbed?(middleEl?'&autoplay=off':(autoplayMode!=='none'?'&autoplay=on&mute=on':'&autoplay=off')):''}${kgPfpEmbed?'&widget=1':''}${kanalSiteParam?kanalSiteParam:''}${pageUrlParam?pageUrlParam:''}"
				title="${mainVideoTitle}"
				frameborder="0"
				scrolling="no"
				allow="encrypted-media; autoplay; fullscreen"
				referrerpolicy="strict-origin-when-cross-origin"
			>
			</iframe> `
			if(widgetVersion=='2' && widgetType=='sidebar') {
			mainHtml += `
			<button type="button" class="kgnw-main-trigger" data-video-id="${mainVideoId}" data-video-title="${mainVideoTitle}"></button> `
			}
			mainHtml += `
		</div>
		`
	if(widgetVersion=='2') {
		mainHtml += `
			<div class="kgnw-player-title"><span>${mainVideoTitle}</span></div>
		`
	}

	let sliderHtml = `
	<div class="kgnw-list">
		${renderVideoList(items)}
	</div>
	`
	if(isSidebar) {
		sliderHtml += `
		<div class="kgnw-other">
		<a href="${kgTarget}?${cfgParams.other}&${cfgParams.config}" target="_blank">${mainEl.getAttribute('data-kgnw-lang') === 'en' ? 'See All' : 'Lihat Semua'}</a>
		</div>
		`
	}

	// append to Main slot
	mainEl.innerHTML = mainHtml
	let mainIframe = document.getElementById('iframe-kgnw-main');

	let sliderEl = document.querySelector(".kgnw-slider")
	if(sliderEl) {
		sliderEl.innerHTML = sliderHtml
		if(widgetType=='big-carousel') {
			renderSlider(slidesPerView)
		}
	}

	if(!!mainEl && (widgetType=='sidebar' || widgetType=='big-carousel' || widgetType=='sticky-side')) {
		kgSetSticky(mainEl, mainIframe, items[0])
	}
}

// Render the in-article ("middle") player and its sticky-middle handlers.
function renderMiddleWidget(items) {
	if(!middleEl) {
		return
	}

	middleEl.classList.add('kgnw-middle-ready')
	let middleHtml = `
	<div class="kgnw-middle-player">
		<iframe
			id="iframe-kgnw-middle"
			width="100%"
			height="274"
			src="${kgIframePath}${kgFileNamet}${items[0].video_id}?${cfgParams.middle}${cfgParams.middle?'&':''}${cfgParams.config}${(autoPauseMode==='yes' && autoPauseInterval)?'&autopause='+autoPauseInterval:''}${kgPfpEmbed?(autoplayMode!=='none'?'&autoplay=on&mute=on':'&autoplay=off'):''}${kgPfpEmbed?'&widget=1':''}${kanalSiteParam?kanalSiteParam:''}${pageUrlParam?pageUrlParam:''}"
			title="${items[0].title}"
			frameborder="0"
			scrolling="no"
			allow="encrypted-media; autoplay; fullscreen"
			referrerpolicy="strict-origin-when-cross-origin"
		>
		</iframe>`
		if(widgetVersion=='2') {
			middleHtml += `
		<button type="button" class="kgnw-middle-trigger" data-video-title="${items[0].title}" data-video-id="${items[0].video_id}"></button> `
		}
		middleHtml += `
		<div class="kgnw-middle-close"></div>
	</div>
	`
	if(widgetVersion=='2') {
		middleHtml += `
			<div class="kgnw-middle-bigtitle"><span>${items[0].title}</span></div>
		`
	}
	middleEl.innerHTML = middleHtml
	let middleIframe = document.getElementById('iframe-kgnw-middle');

	if(widgetType=='sticky-middle') {
		document.body.classList.add('--kgnw-middle')
		if(stickyEnabled==1) {
			window.addEventListener('scroll', stickyKGnowMiddle);
			scrollKGNowListener();
		}

		// trigger (open) + close handling for the sticky-middle player
		document.addEventListener("click", function(e){
			let trigger = document.querySelector('.kgnw-middle-trigger');
			if(!!trigger) {
				if(trigger.contains(e.target)) {
					handleTriggerClick(middleIframe, items[0])
				}
			}
			let closeEl = document.querySelector('.kgnw-middle-close');
			if(!!closeEl) {
				if(closeEl.contains(e.target)) {
					if(widgetVersion=='2') {
						middleIframe.contentWindow.postMessage('closeModal', msgOrigin);
						if(autoplayMode==='none') {
							middleIframe.contentWindow.postMessage('autoplayNone', msgOrigin);
						}
						isFirstClick = ''
					}
					document.body.classList.remove('--kgnw-sticky-show');
					document.body.classList.remove('--kgnw-sticky');
					window.removeEventListener('scroll', stickyKGnowMiddle);
				}
			}
		});
	}
}

// Render the fullscreen modal player (v2 only).
function renderModal(items) {
	if(widgetVersion!='2') {
		return
	}

	let modalHtml = `
	<div class="kgnw-modal${isMobile?' -mobile':''}">
		<div class="kgnw-modal-wrap">
			<div class="kgnw-modal-header">
				<div class="kgnw-modal-logo">
					<img src="https://asset.kompas.com/data/2017/mobile/images/logogram-kompascom-new.png" alt="kompascom">
				</div>
				<button type="button" class="kgnw-modal-button" data-video-id="${items[0].video_id}"><span class="kgnw-modal-close"></span></button>
			</div>
			<div class="kgnw-modal-player" data-video-id="${items[0].video_id}">
			</div>
			`
		if(getExcludeDomain('kompas.com')) {
			modalHtml += `
				<div class="kgnw-modal-gate">
					<div class="kgnw-modal-promo">Masih banyak video menarik lainnya di KGNow!</div>
					<a href="https://www.kgnow.com/" target="_blank" class="kgnw-modal-cta"><span>Kunjungi KGNow</span></a>
				</div>
			`
		}
	modalHtml += `
			<div class="kgnw-modal-title"><a href="${kgTarget}/watch/${items[0].video_id}/${urlTitle(items[0].title)}?${cfgParams.config+cfgParams.modal}"><span>${items[0].title}</span></a></div>
			<div class="kgnw-modal-reaction">
				<div class="reaction">
					<div class="reactionList display-flex">
						<button data-video-id="${items[0].video_id}" class="button reactionItem kgnwLike" aria-label="Like Video" onclick="kgLike(this, 'video.${items[0].video_id}', 'video', 'kgnow', '${isMobile?'mobile':'desktop'}')">
							<span class="icoBase icoLike"></span>
							<span class="reactionTxt"></span>
						</button>
						<button data-video-id="${items[0].video_id}" class="button reactionItem kgnwDislike" aria-label="Dislike Video" onclick="kgDislike(this, 'video.${items[0].video_id}', 'video', 'kgnow', '${isMobile?'mobile':'desktop'}')">
							<span class="icoBase icoDislike"></span>
						</button>
						<button data-video-id="${items[0].video_id}" class="button buttonShare reactionItem kgnwShare" aria-label="Share Video" onclick="kgShareReaction('${kgTarget}/watch/${items[0].video_id}','${items[0].title}')">
							<span class="icoBase icoShare"></span>
						</button>
					</div>
				</div>
				<a class="kgnw-modal-other" href="https://video.kompas.com/"><span>Video lainnya</span></a>
			</div>
		</div>
		<div class="kgnw-modal-adswrap">
		</div>
	</div>
	`
	document.body.insertAdjacentHTML("beforeend", modalHtml)

	if(KgNow.user){
		getReactionState(`video.${items[0].video_id}`, 'video', 'kgnow', 'desktop');
	}

	let modalCloseBtn = document.querySelector('.kgnw-modal-button');

	if(modalCloseBtn) {
		modalCloseBtn.addEventListener('click', function() {
			if(widgetType=='sticky-middle') {
				let bikm = document.getElementById('iframe-kgnw-middle')
				if(bikm) {
					bikm.contentWindow.postMessage('closeModal', msgOrigin);
					if(autoplayMode==='none') {
						bikm.contentWindow.postMessage('autoplayNone', msgOrigin);
					}
					isFirstClick = ''
				}
			}
			if(widgetType=='sticky-side' || widgetType=='sidebar' || widgetType=='big-carousel') {
				let bkimn = document.getElementById('iframe-kgnw-main')
				if(bkimn) {
					bkimn.contentWindow.postMessage('closeModal', msgOrigin);
					if(autoplayMode==='none') {
						bkimn.contentWindow.postMessage('autoplayNone', msgOrigin);
					}
					isFirstClick = ''
				}
			}
			// closing the modal disables all sticky behaviour for the session
			stickyEnabled = 0;
			widgetClosed = 1;
			// mobile (sticky-middle) teardown
			window.removeEventListener('scroll', stickyKGnowMiddle);
			document.body.classList.remove('--kgnw-sticky');
			document.body.classList.remove('--kgnw-sticky-show');
			// desktop teardown: dock the widget inline so it stops floating/sticking
			if(mainEl) {
				mainEl.classList.add('kgnw-inline');
			}
			document.body.classList.remove('kgnw-modal-active')
		});
	}
}

// Render the photo-carousel video slot.
function renderPhotoCarousel(items) {
	let photoCarouselEl = document.querySelector(".photoCarousel-item.video")
	if(photoCarouselEl) {
		photoCarouselEl.innerHTML = `
		<a target="_blank" href="${kgTarget}/watch/${items[1].video_id+'/'+urlTitle(items[1].title)}?${cfgParams.photoCarousel}${cfgParams.photoCarousel?'&':''}${cfgParams.config}" tabindex="0">
			<div class="photoCarousel-img">
				<img src="${items[1].thumbnail}" alt="${items[1].title}">
			</div>
			<div class="photoCarousel-duration">
				${timeFormatJixie(items[1].length)}
			</div>
		</a>
		`
	}
}

// Render the standalone thumbnail slot (image or embedded iframe).
function renderThumbnail(items) {
	let thumbEl = document.querySelector(".kgnw-thumb")
	if(!thumbEl) {
		return
	}

	let thumbIframeAttr = thumbEl.getAttribute('data-kgnw-iframe')
	let thumbSizeAttr = mainEl.getAttribute('data-kgnw-thumb')
	if(thumbSizeAttr) {
		thumbEl.classList.add('-'+thumbSizeAttr)
	}
	if(thumbIframeAttr) {
		thumbEl.innerHTML = `
		<div class="kgnw-thumb-embed">
			<iframe
				width="100%"
				height="274"
				src="${kgIframePath}${items[2].video_id}?${cfgParams.thumbnail}${cfgParams.thumbnail?'&':''}${cfgParams.config}&thumbnail=on"
				title="${items[2].title}"
				frameborder="0"
				scrolling="no"
				allow="encrypted-media; autoplay; fullscreen"
				referrerpolicy="strict-origin-when-cross-origin"
			>
			</iframe>
		</div>
		`
	} else {
		thumbEl.innerHTML = `
		<div class="kgnw-thumb-img">
			<a href="${kgTarget}/watch/${items[2].video_id}/${urlTitle(items[2].title)}?${cfgParams.thumbnail}${cfgParams.thumbnail?'&':''}${cfgParams.config}" target="_blank" class="kgnw-thumb-link">
				<span class="icon-kgplay"></span>
				<img ${lozadAttr?'class="lozad" data-src':"src"}="${items[2].thumbnail}" alt="${items[2].title}" loading="lazy">
			</a>
		</div>
		`
	}
	thumbEl.innerHTML += `
		<div class="kgnw-thumb-box">
			<div class="kgnw-thumb-title">
				<a href="${kgTarget}/watch/${items[2].video_id}/${urlTitle(items[2].title)}?${cfgParams.thumbnail}${cfgParams.thumbnail?'&':''}${cfgParams.config}" target="_blank" class="kgnw-thumb-link">${items[2].title}</a>
			</div>
			<div class="kgnw-thumb-date">${timeSince(items[2].date_publish)}</div>
		</div>
	`
}

/* ------------------------------------------------------------------ *
 * 6. Trigger / click handling
 * ------------------------------------------------------------------ */

// Shared handler for the "open" trigger on both the middle and main players.
// Focus-mode layout opens the in-page modal; otherwise opens the watch page.
function handleTriggerClick(iframe, item) {
	if(focusModeLayout==='1') {
		if(widgetVersion=='2') {
			if(kgPfpEmbed && autoplayMode==='none' && isFirstClick) {
				// PFP embed opened via focus-mode: play with sound and drop the widget flag
				const pfpUrl = new URL(iframe.src);
				pfpUrl.searchParams.set('autoplay', 'on');
				pfpUrl.searchParams.set('mute', 'off');
				pfpUrl.searchParams.delete('widget');
				pfpUrl.searchParams.delete('autopause');
				iframe.src = pfpUrl.toString();
				iframe.onload = function() {
					iframe.contentWindow.postMessage('openModal', msgOrigin);
					document.body.click();
				}
			} else if(autoplayMode==='none' && isFirstClick) {
				// Send both messages to iframe
				iframe.src = updateURLParam(iframe.src,
					{ position: 'detail_autoplay_on_sound_on' },
					{ sound: 'on' })
				iframe.onload = function() {
					iframe.contentWindow.postMessage('openModal', msgOrigin);
					document.body.click();
				}
			} else {
				iframe.contentWindow.postMessage('openModal', msgOrigin);
			}
		}
		document.body.classList.add('kgnw-modal-active')
	} else {
		openWatchPage(iframe, item)
	}
}

// Open the watch page in a new tab, carrying over the iframe's query string.
function openWatchPage(iframe, item) {
	let targetUrl = '';
	let iframeSrc = '';
	if(iframe) {
		iframeSrc = iframe.getAttribute('src') || iframe.src || '';
	}
	if(item) {
		const videoId = item.video_id;
		const title = item.title || '';
		const slug = urlTitle(title);
		targetUrl = `${kgTarget}/watch/${videoId}/${slug}`;
		if(iframeSrc) {
			const queryStart = iframeSrc.indexOf('?');
			if(queryStart !== -1 && queryStart + 1 < iframeSrc.length) {
				let iframeQuery = iframeSrc.substring(queryStart + 1);
				// `pageurl` only exists for the PFP embed's ad request. It is
				// meaningless on the watch page and would put a long encoded URL
				// in the address bar, so drop it. Split/filter rather than
				// URLSearchParams so the remaining params keep their original
				// encoding byte for byte.
				if(iframeQuery.indexOf('pageurl=') !== -1) {
					iframeQuery = iframeQuery
						.split('&')
						.filter(function(p) { return p.indexOf('pageurl=') !== 0 })
						.join('&');
				}
				if(iframeQuery) {
					targetUrl += `?${iframeQuery}`;
				}
			}
		}
	}
	if(targetUrl) {
		window.open(targetUrl, '_blank', 'noopener,noreferrer');
	} else if(iframeSrc) {
		window.open(iframeSrc, '_blank', 'noopener,noreferrer');
	}
}

/* ------------------------------------------------------------------ *
 * 7. Slider (big-carousel)
 * ------------------------------------------------------------------ */

function renderSlider(slidesPerView) {
	sliderMin = 0
	sliderMax = slidesPerView
	slideWidthPct = -100/slidesPerView
	sliderOffset = 0

	let listEl = document.querySelector('.kgnw-list');
	let wrapEl = listEl.parentElement

	if(!!listEl) {
		let itemEls = listEl.querySelectorAll('.kgnw-list-item');
		slideCount = itemEls.length;

		if(slideCount>slidesPerView) {
			let left = kgCreateArrow(wrapEl, 'left');
			let right = kgCreateArrow(wrapEl, 'right');
			left.addEventListener('click', function(e){
				e.preventDefault();
				kgSlideIt(1, listEl); // 1 = left
			})
			right.addEventListener('click', function(e){
				e.preventDefault();
				kgSlideIt(2, listEl); // 2 = right
			})
		}
	}
}

function kgSlideIt(dir, listEl) {
	let wrapEl = listEl.parentElement
	let leftBtn = wrapEl.querySelector('.kgnw-arrow.-left');
	let rightBtn = wrapEl.querySelector('.kgnw-arrow.-right');
	if(!!leftBtn && !!rightBtn) {
		leftBtn.classList.remove(SLIDER_DISABLED_CLASS);
		rightBtn.classList.remove(SLIDER_DISABLED_CLASS);
	}
	let delta;
	let translate = 0;
	let prev = 1;

	let diffRight = slideCount - sliderMax;
	let diffLeft = sliderMax - slidesPerView;

	// left side
	if(dir===prev) {

		if(diffLeft < slidesPerView) {
			if(diffLeft==2) {
				delta = -2
			} else {
				delta = -1
			}
		} else {
			delta = -slidesPerView
		}
		sliderMax += delta;
	} else {

		if(diffRight < slidesPerView) {
			if(diffRight==2) {
				delta = 2
			} else {
				delta = 1
			}
		} else {
			delta = slidesPerView
		}
		sliderMax += delta;
	}

	sliderMin += delta;

	if(sliderMin<1) {
		leftBtn.classList.add(SLIDER_DISABLED_CLASS);
	}
	if(sliderMin>=(slideCount-slidesPerView)) {
		rightBtn.classList.add(SLIDER_DISABLED_CLASS);
	}
	translate = sliderOffset + (slideWidthPct * delta);
	sliderOffset = translate;

	listEl.style.transition = "transform .4s ease-in-out";
	listEl.style.transform = 'translateX(' + translate + '%)';
}

function kgCreateArrow(target, direction) {
	let btn = document.createElement('button');
	btn.className = 'kgnw-arrow -'+ direction +(direction=='left' ? ' '+SLIDER_DISABLED_CLASS : '' );
	btn.type = 'button'
	btn.style.display = 'flex'

	let span = document.createElement('span');
	span.className = 'kgnw-arrow-icon -'+ direction;
	btn.appendChild(span);

	return target.appendChild(btn);
}

/* ------------------------------------------------------------------ *
 * 8. Sticky & scroll
 * ------------------------------------------------------------------ */

function kgSetInline(el){
	let qa = kgIsVisible(el);
	if(qa) {
			el.classList.add('kgnw-inline');
			if(isSidebar) {
				el.classList.remove('kgnw-hide');
			}
			scrollEnabled = 1
	} else {
			if(scrollEnabled==1) {
				el.classList.remove('kgnw-inline');
			}
	}
}

function kgSetSticky(el, iframe, item) {
	if(!!el) {

		let triggerBtn = document.querySelector('.kgnw-main-trigger');
		if(widgetType=='sticky-side' || widgetType=='sidebar' || widgetType=='big-carousel') {
			document.body.classList.add('--kgnw-main')
		}

		if(!!triggerBtn) {
			triggerBtn.addEventListener('click', function(e){
				handleTriggerClick(iframe, item)
			});
		}

		// close kgplayer
		let closeBtn = el.getElementsByClassName('kgnw-close')[0];
		if(!!closeBtn) {
			closeBtn.addEventListener('click', function(e){
				// PFP embed: tell the player to close (mute + pause), like the modal close
				if(kgPfpEmbed && iframe) {
					iframe.contentWindow.postMessage('closeModal', msgOrigin);
				}
				// user-initiated close: keep it hidden regardless of scroll
				widgetClosed = 1;
				el.classList.add('kgnw-hide');
				el.classList.add('kgnw-inline');
			});
		}

		window.addEventListener('scroll', function(){
			if(stickyEnabled==1 && !widgetClosed) {
				kgSetInline(el)
			}
		});
	}
}

function kgIsVisible(el) {
	let wel = mainEl.clientWidth;
	let rto = 9 / 16 * wel;
	let kgtop = rto;
	let kgbottom = rto;
	let rect = el.getBoundingClientRect();
	return (
		rect.top >= 0 - kgbottom &&
		rect.left >= 0 &&
		rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) + kgtop &&
		rect.right <= (window.innerWidth || document.documentElement.clientWidth)
	);
}

function stickyKGnowMiddle() {
	let ehPos = middleEl.getBoundingClientRect().top + middleEl.clientHeight + 100;
	let ehPos2 = middleEl.getBoundingClientRect().top + middleEl.clientHeight;

	if(ehPos2 > 0) {
		document.body.classList.remove('--kgnw-sticky');
	} else {
		document.body.classList.add('--kgnw-sticky');
	}
	if(ehPos > 0) {
		document.body.classList.remove('--kgnw-sticky-show');
	} else {
		document.body.classList.add('--kgnw-sticky-show');
	}

}

function scrollKGNowListener() {
	let lastScrollTopNow = 0;
	window.addEventListener("scroll", function() {
		let sct = window.pageYOffset || document.documentElement.scrollTop;

		// tribun
		let htn
		let htel = document.getElementsByClassName('theader')[0]
		if(htel) {
			htn = htel.clientHeight
			document.body.setAttribute('style','--h-tribun: '+htn+'px; --h-tribun-min: -'+htn+'px')
		}

		if(sct > 500) {
			document.body.classList.add('scroll');
			if (sct > lastScrollTopNow){
				document.body.classList.add('scroll');
				document.body.classList.remove('scrollup');
			} else {
				document.body.classList.remove('scroll');
				document.body.classList.add('scrollup');
			}
		} else {
			document.body.classList.remove('scroll');
			document.body.classList.remove('scrollup');
		}

		lastScrollTopNow = sct <= 0 ? 0 : sct;

	});
}

/* ------------------------------------------------------------------ *
 * 9. Reaction subsystem
 * ------------------------------------------------------------------ */

/* =========================================================================
 * KGNow widget — Reaction / social subsystem
 * -------------------------------------------------------------------------
 * Like / dislike / bookmark / share handling for the widget modal.
 * Included into widget.js via `//=include './reaction.js'`.
 *
 * External dependencies (provided by the host page, not this bundle):
 *   - reactionToast(msg, link)  — toast notification
 *   - reactionShare(id)         — opens the share modal
 * ========================================================================= */

// Selector prefix scoping reaction buttons to the widget modal.
const MODAL_SELECTOR = '.kgnw-modal ';

// Guards against concurrent reaction requests (one in-flight at a time).
let reactionInProgress = false;

class Helper {
	static getCookie(name) {
			var name = name + '=';
			var cookies = decodeURIComponent(document.cookie).split(';');
			for (var i = 0; i < cookies.length; i++) {
					var c = cookies[i];
					while (c.charAt(0) == ' ') {
							c = c.substring(1);
					}
					if (c.indexOf(name) == 0) {
							return c.substring(name.length, c.length);
					}
			}
	}
	static setCookie(cname, cvalue, minutes) {
			return new Promise(resolve => {
					var d = new Date();
					d.setTime(d.getTime() + (minutes * 60 * 1000));
					var expires = "expires=" + d.toUTCString();
					document.cookie = cname + "=" + cvalue + ";" + expires;
					resolve(true);
			});
	}
	static formData(obj) {
			let formData = [];
			for (var property in obj) {
					let encodedKey = encodeURIComponent(property);
					let encodedValue = encodeURIComponent(obj[property]);
					formData.push(encodedKey + "=" + encodedValue);
			}
			return formData.join("&");
	}
}

class KgNow {
	static get user() {
			return Helper.getCookie('kmps_usrid');
	}
	static get loginPage() {
			return "https://account.kompas.com/login/a29tcGFz/" + btoa(window.location.href);
	}
	static get savedPage() {
			return "https://activity.kompas.com/saved";
	}
	static get likedPage() {
			return "https://activity.kompas.com/liked";
	}
}

class Reaction {

	baseApiUrl = "https://api.kompas.com/2021/reaction/";
	action = '';

	constructor(guid, type, publisher, platform) {
			this.guid = guid;
			this.type = type;
			this.publisher = publisher;
			this.platform = platform;
			this.cookieName = 'reaction:' + this.guid.replaceAll(".", ":");
	}

	listBookmark() {
			const endPoint = this.baseApiUrl +
					`bookmark/list?kmps_usrid=${KgNow.user}&guid=${this.guid}&type=${this.type}`;
			return new Promise(function(resolve, reject) {
					const xmlhttp = new XMLHttpRequest();
					xmlhttp.onreadystatechange = function() {
							if (this.readyState == 4 && this.status == 200) {
									resolve(JSON.parse(this.responseText))
							}
					};
					xmlhttp.open("GET", endPoint, true);
					xmlhttp.send();
			});
	}

	async getState() {
			let endPoint = this.baseApiUrl + `?guid=${this.guid}&type=${this.type}`;
			if (KgNow.user) {
					endPoint = endPoint + `&kmps_usrid=${KgNow.user}`;
			}
			return new Promise(function(resolve, reject) {
					const xmlhttp = new XMLHttpRequest();
					xmlhttp.onreadystatechange = function() {
							if (this.readyState == 4 && this.status == 200) {
									resolve(JSON.parse(this.responseText))
							}
					};
					xmlhttp.open("GET", endPoint, true);
					xmlhttp.send();
			});
	}

	async setState(action) {

			this.action = action;

			let obj = {};
			obj.kmps_usrid = KgNow.user;
			obj.guid = this.guid;
			obj.type = this.type;
			obj.publisher = this.publisher;

			let endPoint = '';

			switch (action) {
					case 'bookmark':
							endPoint = this.baseApiUrl + 'bookmark/add';
							obj.platform = this.platform;
							break;
					case 'unbookmark':
							endPoint = this.baseApiUrl + 'bookmark/delete';
							break;
					case 'like':
							endPoint = this.baseApiUrl + 'like/add';
							obj.platform = this.platform;
							break;
					case 'unlike':
							endPoint = this.baseApiUrl + 'like/delete';
							break;
					case 'dislike':
							endPoint = this.baseApiUrl + 'dislike/add';
							obj.platform = this.platform;
							break;
					case 'undislike':
							endPoint = this.baseApiUrl + 'dislike/delete';
							break;
			}

			const formData = Helper.formData(obj);

			return new Promise(function(resolve, reject) {
					const xmlhttp = new XMLHttpRequest();
					xmlhttp.onreadystatechange = function() {
							if (this.readyState == 4) {
									if (this.status == 200 || this.status == 201) {
											resolve(JSON.parse(this.responseText));
									} else if (this.status == 400) {
											let resp = JSON.parse(this.responseText);
											if (resp.hasOwnProperty('message') &&
													(typeof resp.message == 'string') &&
													(resp.message == "Data already exist" ||
															resp.message == "Data doesn't exists")) {
											resolve(resp);
											}
									}
							}
					};
					xmlhttp.open("POST", endPoint, true);
					xmlhttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded;charset=UTF-8");
					xmlhttp.send(formData);
			});
	}

	async setCookie() {

			let cookie = Helper.getCookie(this.cookieName);
			let obj;

			if (cookie) {
					obj = JSON.parse(cookie);
			} else {
					const resp = await this.getState().then(function(resp) {
							obj = {
									'liked': resp.liked,
									'disliked': resp.disliked,
									'saved': resp.saved,
									'total_liked': resp.total_liked
							}
					});
			}

			switch (this.action) {
					case 'bookmark':
							obj.saved = true;
							break;

					case 'unbookmark':
							obj.saved = false;
							break;

					case 'like':
							obj.liked = true;
							obj.disliked = false;
							break;

					case 'unlike':
							obj.liked = false;
							break;

					case 'dislike':
							obj.disliked = true;
							obj.liked = false;
							break;

					case 'undislike':
							obj.disliked = false;
							break;

			}

			if (KgNow.user) {
					obj.kmps_usrid = KgNow.user;
			}

			Helper.setCookie(this.cookieName, JSON.stringify(obj), 10);
	}

	toast() {
			switch (this.action) {
					case 'bookmark':
							reactionToast('Video berhasil disimpan', KgNow.savedPage);
							break;

					case 'unbookmark':
							reactionToast('Video dihapus dari list yang disimpan');
							break;

					case 'like':
							reactionToast('Video tersimpan di list yang disukai', KgNow.likedPage);
							break;

					case 'unlike':
							reactionToast('Video dihapus dari list yang disukai');
							break;

					case 'dislike':
							reactionToast('Video dihapus dari list yang disukai');
							break;
			}
	}

	toggle() {

			let buttonBookmarks = document.querySelectorAll(MODAL_SELECTOR + '.reactionItem.kgnwBookmark');
			let buttonLikes = document.querySelectorAll(MODAL_SELECTOR + '.reactionItem.kgnwLike');
			let buttonDislikes = document.querySelectorAll(MODAL_SELECTOR + '.reactionItem.kgnwDislike');

			switch (this.action) {
					case 'bookmark':
							for (const buttonBookmark of buttonBookmarks) {
									buttonBookmark.classList.add('-active');
							}
							break;

					case 'unbookmark':
							for (const buttonBookmark of buttonBookmarks) {
									buttonBookmark.classList.remove('-active');
							}
							break;

					case 'like':
							for (const buttonLike of buttonLikes) {
									buttonLike.classList.add('-active');
							}
							for (const buttonDislike of buttonDislikes) {
									buttonDislike.classList.remove('-active');
							}
							break;

					case 'unlike':
							for (const buttonLike of buttonLikes) {
									buttonLike.classList.remove('-active');
							}
							break;

					case 'dislike':
							for (const buttonDislike of buttonDislikes) {
									buttonDislike.classList.add('-active');
							}
							for (const buttonLike of buttonLikes) {
									buttonLike.classList.remove('-active');
							}
							break;

					case 'undislike':
							for (const buttonDislike of buttonDislikes) {
									buttonDislike.classList.remove('-active');
							}
							break;
			}
	}
}

function kgBookmark(element, guid, type, publisher, platform) {

	const reaction = new Reaction(guid, type, publisher, platform);

	if (KgNow.user) {

			if (!reactionInProgress) {

					reactionInProgress = true;

					if (element.classList.contains('-active')) {
							reaction.setState('unbookmark').then(function(resp) {
									reaction.toast();
									reaction.toggle();
									reaction.setCookie();
									setTimeout(() => {
											reactionInProgress = false;
									}, "1000");
							});
					} else {
							reaction.setState('bookmark').then(function(resp) {
									reaction.toast();
									reaction.toggle();
									reaction.setCookie();
									setTimeout(() => {
											reactionInProgress = false;
									}, "1000");
							});
					}
			}

	} else {
			let sso_query_params = '?source=kompascom&medium=interaction&campaign=save'
			localStorage.setItem('reaction_bookmark_temp', reaction.cookieName)
			window.location.href = KgNow.loginPage + sso_query_params;
	}
}

function kgLike(element, guid, type, publisher, platform) {

	const reaction = new Reaction(guid, type, publisher, platform);

	if (KgNow.user) {

			if (!reactionInProgress) {

					reactionInProgress = true;

					if (element.classList.contains('-active')) {
							reaction.setState('unlike').then(function(resp) {
									reaction.toast();
									reaction.toggle();
									reaction.setCookie();
									setTotalLiked(false);
									setTimeout(() => {
											reactionInProgress = false;
									}, "1000");
							});
					} else {
							reaction.setState('like').then(function(resp) {
									reaction.toast();
									reaction.toggle();
									reaction.setCookie();
									setTotalLiked(true);
									setTimeout(() => {
											reactionInProgress = false;
									}, "1000");
							});
					}

			}

	} else {
			let sso_query_params = '?source=kompascom&medium=interaction&campaign=like'
			localStorage.setItem('reaction_like_temp', reaction.cookieName)
			window.location.href = KgNow.loginPage + sso_query_params;
	}
}

function kgDislike(element, guid, type, publisher, platform) {

	const reaction = new Reaction(guid, type, publisher, platform);

	if (KgNow.user) {

			if (!reactionInProgress) {

					reactionInProgress = true;

					if (element.classList.contains('-active')) {
							reaction.setState('undislike').then(function(resp) {
									reaction.toggle();
									reaction.setCookie();
									setTimeout(() => {
											reactionInProgress = false;
									}, "1000");
							});
					} else {
							reaction.setState('dislike').then(function(resp) {
									reaction.toast();
									reaction.toggle();
									reaction.setCookie();
									setTotalLiked(false);
									setTimeout(() => {
											reactionInProgress = false;
									}, "1000");
							});
					}

			}

	} else {
			let sso_query_params = '?source=kompascom&medium=interaction&campaign=dislike'
			localStorage.setItem('reaction_dislike_temp', reaction.cookieName)
			window.location.href = KgNow.loginPage + sso_query_params;
	}
}

function setTotalLiked(state) {
	let buttonLikes = document.querySelectorAll(MODAL_SELECTOR + '.reactionItem.kgnwLike > .reactionTxt');
	for (const buttonLike of buttonLikes) {
			if (state == true) {
					buttonLike.innerHTML = parseInt((buttonLike.innerHTML ? buttonLike.innerHTML : 0), 10) + 1;
			} else {
					var value = parseInt((buttonLike.innerHTML ? buttonLike.innerHTML : 0), 10) - 1;
					buttonLike.innerHTML = (value > 0) ? value : '';
			}
	}
}

function checkReactionTemp(reaction) {

	if (KgNow.user) {

			const bookmarkTemp = localStorage.getItem('reaction_bookmark_temp');
			const likeTemp = localStorage.getItem('reaction_like_temp');
			const dislikeTemp = localStorage.getItem('reaction_dislike_temp');

			if (bookmarkTemp && bookmarkTemp == reaction.cookieName) {

					localStorage.removeItem('reaction_bookmark_temp');

					reaction.setState('bookmark').then(function(resp) {
							reaction.toast();
							reaction.toggle();
							reaction.setCookie();
					});


			} else if (likeTemp && likeTemp == reaction.cookieName) {

					localStorage.removeItem('reaction_like_temp');

					reaction.setState('like').then(function(resp) {
							reaction.toast();
							reaction.toggle();
							reaction.setCookie();
					});

			} else if (dislikeTemp && dislikeTemp == reaction.cookieName) {

					localStorage.removeItem('reaction_dislike_temp');

					reaction.setState('dislike').then(function(resp) {
							reaction.toast();
							reaction.toggle();
							reaction.setCookie();
					});

			}
	}
}

async function getReactionState(guid, type, publisher, platform) {

	const reaction = new Reaction(guid, type, publisher, platform);

	checkReactionTemp(reaction);

	let cookieReaction = Helper.getCookie(reaction.cookieName);
	let dataReaction;
	let get_api = false;

	if (cookieReaction) {
			dataReaction = JSON.parse(cookieReaction);
			if (KgNow.user && dataReaction.kmps_usrid != KgNow.user) { // jika login &  user tidak sama
					get_api = true;
			}
			if (KgNow.user == '' && typeof dataReaction.kmps_usrid !==
					'undefined') { // jika tidak login & masih ada user lain
					get_api = true;
			}
	}

	if (!cookieReaction || get_api) {
			const resp = await reaction.getState().then(function(resp) {
					dataReaction = {
							'liked': resp.liked,
							'disliked': resp.disliked,
							'saved': resp.saved,
							'total_liked': resp.total_liked
					}

					if (KgNow.user) {
							dataReaction.kmps_usrid = KgNow.user;
					}

					Helper.setCookie(reaction.cookieName, JSON.stringify(dataReaction), 10);
			});
	}

	const totalLikes = document.querySelectorAll(MODAL_SELECTOR + '.reactionItem.kgnwLike > .reactionTxt');

	for (const totalLike of totalLikes) {
			if (dataReaction.total_liked) {
					totalLike.innerHTML = dataReaction.total_liked;
			}
	}

	if (typeof dataReaction.kmps_usrid !== 'undefined' && dataReaction.kmps_usrid == KgNow.user) {
			if (dataReaction.liked == true) {
					const buttonLikes = document.querySelectorAll(MODAL_SELECTOR + '.reactionItem.kgnwLike');
					for (const buttonLike of buttonLikes) {
							buttonLike.classList.add('-active');
					}
					if (dataReaction.total_liked == 0) {
							for (const totalLike of totalLikes) {
									totalLike.innerHTML = 1
							}
					}
			}

			if (dataReaction.disliked == true) {
					const buttonDislikes = document.querySelectorAll(MODAL_SELECTOR + '.reactionItem.kgnwDislike');
					for (const buttonDislike of buttonDislikes) {
							buttonDislike.classList.add('-active');
					}
			}

			if (dataReaction.saved == true) {
					const buttonBookmarks = document.querySelectorAll(MODAL_SELECTOR + '.reactionItem.kgnwBookmark');
					for (const buttonBookmark of buttonBookmarks) {
							buttonBookmark.classList.add('-active');
					}
			}
	}
}

function kgShareReaction(link, title) {
	let slug = title.replace(/[^\w\s]/gi, '').replace(/\s+/g, '-').toLowerCase()
	let url = link + '/' + slug

	const modals = document.querySelector(".reactionModal");

	let utm_campaign = '';

	let copy_link = url;

	if(modals) {
		let cpl = modals.querySelector('#copyLinkUrl')
		if(cpl) {
			cpl.value = copy_link;
		}
		let mtt = modals.querySelector('.modalTitle')
		if(mtt) {
			mtt.innerHTML = title;
		}
		let smdt = modals.querySelector('.socmedTitle')
		if(smdt) {
			smdt.innerHTML = 'Bagikan video ini melalui';
		}
		let mfb = modals.querySelector(".buttonFacebook")
			if(mfb) {
				mfb.setAttribute("href",
					`https://www.facebook.com/dialog/share?app_id=324557847592228&href=${url}?utm_source=Facebook&utm_medium=Referral&utm_campaign=${utm_campaign}`
			);
		}
		let mtx = modals.querySelector(".buttonX")
		if(mtx) {
			mtx.setAttribute("href",
					`https://twitter.com/intent/tweet?url=${encodeURIComponent(url+'?utm_source=Twitter&utm_medium=Referral&utm_campaign='+utm_campaign)}`
			);
		}
		let mtw = modals.querySelector(".buttonTwitter")
		if(mtw) {
			mtw.setAttribute("href",
					`https://twitter.com/intent/tweet?url=${encodeURIComponent(url+'?utm_source=Twitter&utm_medium=Referral&utm_campaign='+utm_campaign)}`
			);
		}
		let mwa = modals.querySelector(".buttonWhatsapp")
		if(mwa) {
			mwa.setAttribute("href",
					`https://wa.me/?text=${encodeURIComponent(url+'?utm_source=Whatsapp&utm_medium=Referral&utm_campaign='+utm_campaign)}`
			);
		}
		let mln = modals.querySelector(".buttonLine")
		if(mln) {
			mln.setAttribute("href",
					`https://line.me/R/msg/text/?${url}?utm_source=Line&utm_medium=Referral&utm_campaign=${utm_campaign}`
			);
		}
		let mtg = modals.querySelector(".buttonTelegram")
		if(mtg) {
			mtg.setAttribute("href",
					`https://t.me/share/url?url=${encodeURIComponent(url+'?utm_source=Telegram&utm_medium=Referral&utm_campaign='+utm_campaign)}`
			);
		}

		//openModal('reaction-share');
		reactionShare('reaction-share')

	}

}


