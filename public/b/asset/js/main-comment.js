var list = document.getElementsByClassName('commentAvatar');
var w = document.documentElement.clientWidth;
function stringToHslColor(str) {
	var str = str.toUpperCase();
	var range = 360 / 26; // 26 chars
	var csMax = 30; // range saturation 30 - 95
	var clMin = 80; // range lightness 50 - 80
	var hash = 0;
	for (var i = 0; i < str.length; i++) {
		hash = str.charCodeAt(i);
		var int = hash - 64;
		if(i>0) {
			h = (h + ((hash<<5) - hash)) % 360;
			s = s + (int*Math.floor(65 / 26));
			l = l - (int*Math.floor(30 / 26));
		} else {
			var h = Math.floor(range*int);
			var s = csMax;
			var l = clMin;
		}
	}
	//console.log(h+","+s+","+l);
	return 'hsl('+(h)+','+(s)+'%, '+(l)+'%)';
}
function applyHSLColor(element, text) {
	element.style.backgroundColor = stringToHslColor(text);
}
function scrollTo(element, to, duration) {
	if (duration <= 0) return;
	var difference = to - element.scrollTop;
	var perTick = difference / duration * 10;

	setTimeout(function() {
		element.scrollTop = element.scrollTop + perTick;
		if (element.scrollTop == to) return;
		scrollTo(element, to, duration - 10);
	}, 10);
}
function findPos(obj) {
    var curtop = 0;
    if (obj.offsetParent) {
        do {
            curtop += obj.offsetTop;
        } while (obj = obj.offsetParent);
    return [curtop];
    }
}

//console.log(list);
for(var i=0;i<list.length;i++) {
	//console.log(list[i]);
	var t = list[i].getAttribute('data-init')
	applyHSLColor(list[i], t);
}

var btntop	= document.getElementById('comment-buble');
if(btntop) {
	btntop.addEventListener("click", function(e){
		e.preventDefault();
		var h = (w<700?50:100);
		var o = document.getElementById(this.getAttribute('href').substring(1));
		var p = findPos(o);
		//console.log(h);
		scrollTo(document.documentElement, p-100, 200);
	});
}



// comment Modal
function commentModal(el, mode) {
	commentOpenModal(el);
	if(!!mode) {
		let dmt = document.querySelector('#kcm-modals [data-modal-target="comment-delete"] [data-item-id]')
		if(!!dmt) {
			console.log(dmt)
			dmt.setAttribute('data-item-id', mode)
		}
	}

	document.body.classList.remove('modals_sc');
	clearModalsAlert();
}
function clearCommentFormFocus() {
	let active = document.activeElement;
	if (active && active.matches && active.matches('.commentTextarea')) {
		active.blur();
	}
	document.querySelectorAll('.commentForm.--focus, .commentForm-box.--focus').forEach(function (el) {
		el.classList.remove('--focus');
	});
}
function closeModal_sc() {
	clearCommentFormFocus();
	let mdl = document.getElementById('kcm-modals');
	if (!!mdl) {
		let fc = mdl.firstElementChild;
		let activeModal = fc && fc.querySelector('.modalContent');
		if (activeModal && activeModal.classList.contains('--slideUp')) {
			activeModal.classList.remove('show');
			activeModal.classList.add('hide');
			let closeVersion = mdl.dataset.modalVersion || '0';
			setTimeout(function () {
				// a newer modal opened during the close animation — don't clobber it
				if ((mdl.dataset.modalVersion || '0') !== closeVersion) return;
				mdl.removeAttribute('class');
				document.body.classList.remove('modals','--modalsComment', 'modals_sc');
				while (fc.firstChild) {
					fc.removeChild(fc.firstChild);
				}
			}, 450);
			return;
		}
		mdl.removeAttribute('class');
		document.body.classList.remove('modals','--modalsComment', 'modals_sc');
		while (fc.firstChild) {
			fc.removeChild(fc.firstChild);
		}
	}
}
function closeModalDiscard(closeAllModal) {
	let mdl2 = document.getElementById('kcm-modals2');
	if (!!mdl2) {
		document.body.classList.remove('modals2');
		let fc = mdl2.firstElementChild;
		while (fc.firstChild) {
			fc.removeChild(fc.firstChild);
		}
	}
	if(closeAllModal) {
		closeModal_sc()
	} else {
		let md = document.querySelector('#kcm-modals');
		md.querySelector('.commentTextarea').focus();
		// md.classList.add('box');
	}
}
function clearModalsContent(el) {
    while (el.firstChild) {
        el.removeChild(el.firstChild);
    }		 
}
// GO by Kompas.com memakai <html lang="en">
function commentText(id, en) {
	return document.documentElement.lang === 'en' ? en : id;
}
function setStickerListState(list, toggle, expanded, limit) {
	var items = list.querySelectorAll('.commentSticker-item');
	var label = toggle.querySelector('span');

	items.forEach(function(item, index) {
		item.classList.toggle('is-hidden', !expanded && index >= limit);
	});

	toggle.dataset.expanded = expanded ? 'true' : 'false';
	toggle.classList.toggle('--expanded', expanded);
	toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');

	if (label) {
		label.textContent = expanded ? commentText('Lihat Lebih Sedikit', 'Show Less') : commentText('Lihat Semua', 'Show All');
	}
}
function toggleStickerList(el) {
	var toggle = el && el.closest ? el.closest('.commentSticker-toggle') : null;
	var wrap = toggle ? toggle.closest('.commentSticker-wrap') : null;
	var list = wrap ? wrap.querySelector('.commentSticker-list.--all_sticker, .commentsticker-list.--all_sticker') : null;
	var expanded = toggle && toggle.dataset.expanded === 'true';

	if (!toggle || !list) {
		return false;
	}

	// batas harus sama dengan saat init (initStickerListLimit); dulu di-hardcode 12
	// sehingga saat ditutup item ke-9..12 tetap tampil dan daftar terlihat tidak menutup
	setStickerListState(list, toggle, !expanded, Number(toggle.dataset.limit) || 8);
	return false;
}
function initStickerListLimit(scope) {
	var limit = 8;
	var root = scope || document;
	var stickerLists = root.querySelectorAll('.commentSticker-list.--all_sticker, .commentsticker-list.--all_sticker');

	if (!stickerLists.length) {
		return;
	}

	stickerLists.forEach(function(list) {
		var items = list.querySelectorAll('.commentSticker-item');
		var toggle = list.parentElement.querySelector('.commentSticker-toggle');
		var label;

		if (!toggle && items.length > limit) {
			toggle = document.createElement('button');
			toggle.type = 'button';
			toggle.className = 'commentSticker-toggle';
			toggle.innerHTML = '<span>' + commentText('Lihat Semua', 'Show All') + '</span><i class="icoBase icoArrow-down"></i>';
			toggle.setAttribute('aria-expanded', 'false');
			toggle.setAttribute('onclick', 'return toggleStickerList(this);');
			list.insertAdjacentElement('afterend', toggle);
		}

		if (!toggle) {
			return;
		}

		label = toggle.querySelector('span');
		toggle.dataset.limit = limit;

		if (items.length <= limit) {
			toggle.hidden = true;
			setStickerListState(list, toggle, false, limit);
			return;
		}

		toggle.hidden = false;
		setStickerListState(list, toggle, toggle.dataset.expanded === 'true', limit);
		toggle.setAttribute('onclick', 'return toggleStickerList(this);');

		toggle.onclick = function(e) {
			e.preventDefault();
			e.stopPropagation();
			toggleStickerList(this);
			return false;
		};
	});
}
initStickerListLimit(document);
function updateCommentStickerSnapState(snap) {
	var wrap = snap ? snap.closest('.commentSticker-wrap') : null;
	var maxScroll;
	var fadeRight;

	if (!snap || !wrap) {
		return;
	}

	maxScroll = snap.scrollWidth - snap.clientWidth;
	fadeRight = wrap.clientWidth - (snap.offsetLeft + snap.clientWidth);
	wrap.classList.toggle('--snap-ready', maxScroll > 1);
	wrap.classList.toggle('--snap-end', maxScroll <= 1 || snap.scrollLeft >= maxScroll - 1);
	wrap.style.setProperty('--comment-sticker-fade-right', fadeRight + 'px');
}
function initCommentStickerSnap(scope) {
	var root = scope || document;
	var snaps = root.querySelectorAll('.commentSticker-snap');

	snaps.forEach(function(snap) {
		if (snap.dataset.snapInit === 'true') {
			updateCommentStickerSnapState(snap);
			return;
		}

		snap.dataset.snapInit = 'true';
		updateCommentStickerSnapState(snap);
		snap.addEventListener('scroll', function() {
			updateCommentStickerSnapState(snap);
		}, { passive: true });
	});
}
initCommentStickerSnap(document);
window.addEventListener('resize', function() {
	initCommentStickerSnap(document);
});
function addSticker(el) {
	return selectCommentSticker(el);
}
function commentOpenModal(el) {
	let active = 'modals'
	let activeComment = '--modalsComment'
	let tar = document.querySelector('[data-modal-target=' + el + ']')
	let mdl = document.getElementById('kcm-modals');
	if (!!mdl) {
		if (!!tar) {
			// guard against opening-click bubbling + stale close callbacks
			// (mirrors openModal in modal.js / reactionGift in reaction.js)
			mdl.dataset.modalIgnoreOpeningClick = 'true';
			mdl.dataset.modalVersion = String((parseInt(mdl.dataset.modalVersion || '0', 10) || 0) + 1);
			setTimeout(function () {
				delete mdl.dataset.modalIgnoreOpeningClick;
			}, 400);

			// clear first
			let fc = mdl.firstElementChild;
			clearModalsContent(fc);

			// add body class and clone element
			document.body.classList.add(active, activeComment);
			let ox = tar.cloneNode(true);
			fc.appendChild(ox);
			if (ox.classList.contains('--slideUp')) {
				requestAnimationFrame(function () {
					void ox.offsetWidth;
					setTimeout(function () {
						ox.classList.add('show');
					}, 20);
				});
			}
			initStickerListLimit(fc);
		} else {
			console.log('unknown modal target');
			return;
		}

		// dismiss modals
		if (mdl.dataset.modalBound !== 'true') {
			mdl.dataset.modalBound = 'true';
			mdl.addEventListener('click', function (e) {
				console.log(e.target)
				if (e.target.matches('[data-modal-button=dismiss]') || e.target.closest('[data-modal-button=dismiss-slideDown]')) {
					closeModal_sc();
				}
				// close when clicking on overlay (outside modalContent),
				// but only for modals that explicitly opt-in via data-modal-close="outside"
				var closable = mdl.querySelector('.modalContent[data-modal-close="outside"]');
				if (closable && !e.target.closest('.modalContent')) {
					closeModal_sc();
				}
			});
		}
	} else {
		console.log('template modals not found');
		return;
	}
}


function commentModalDiscard(el) {
	let mdl = document.getElementById('kcm-modals');
	if (!!mdl) {
		let mdcv = mdl.querySelector('.commentTextarea').value;
		if(mdcv.length > 0) {
			openModal_discard(el);
		} else {
			closeModal_sc();
		}
	}
}

function openModal_discard(el) {
	let active = 'modals2'
	// let active_sc = 'modals_sc'
	let tar = document.querySelector('[data-modal-target=' + el + ']')
	let mdl = document.getElementById('kcm-modals2');

	if (!!mdl) {
		if (!!tar) {
			// clear first
			let fc = mdl.firstElementChild;
			clearModalsContent(fc);

			// add body class and clone element
			document.body.classList.add(active);
			let ox = tar.cloneNode(true);
			fc.appendChild(ox);
		} else {
			console.log('unknown modal target');
			return;
		}

		// dismiss modals
		mdl.addEventListener('click', function (e) {
			// console.log(e.target)
			if (e.target.matches('[data-modal-button=dismiss]')) {
				closeModal_sc();
			}
		});
	} else {
		console.log('template modals not found');
		return;
	}
}

function commentModalForm(el, mode, cmid, user) {
	openModal_sc(el);

	textareaAuto();

	var kcmCheckTxt_ = document.querySelector('#kcm-modals .commentTextarea')

	var textLn =  kcmCheckTxt_.value.length;
	let form_ = kcmCheckTxt_.closest('.commentForm');
	let checkBtn_ = form_.querySelector('.comment__button.send');

	if(textLn == '0') {
		form_.classList.remove('-valActive')
		checkBtn_.disabled = true;
	}else{
		form_.classList.add('-valActive')
		checkBtn_.disabled = false;
	}

	let md = document.querySelector('#kcm-modals');
	let btnCancel = md.querySelector('.comment__button.cancel');

	if(!!md) {
		let mdc = md.querySelector('.commentTextarea');
		if(!!mdc) {
			mdc.focus();
			if(mode=='reply') {
				mdc.value = '';
				if(btnCancel) {
					btnCancel.setAttribute('onclick','commentModalDiscard("comment-cancel")')
				}
				
				let mt = md.querySelector('.commentTo')
				if(!!mt) {
					mt.innerHTML = user
				}
			}
			if(mode=='edit') {
				
				md.classList.add(mode);
				if(btnCancel) {
					btnCancel.setAttribute('onclick','commentModalDiscard("comment-cancel")')
				}
			}

			if (document.querySelector("#kcm-modalsAlert")) {
				if (document.querySelector("#kcm-modalsAlert").classList.contains("-active") == true) {
					document.getElementById('kcm-modalsAlert').classList.remove('-active');
					document.querySelector('#kcm-modalsAlert .modalComment-inner').innerHTML = '';
				}
			}

		}
	}
}

function openModal_sc(el) {
	let active = 'modals'
	let active_sc = 'modals_sc'
	let tar = document.querySelector(`[data-modal-target="${el}"]`)
	let mdl = document.getElementById('kcm-modals');

	if (!!mdl) {
		if (!!tar) {
			// clear first
			let fc = mdl.firstElementChild;
			clearModalsContent(fc);

			// add body class and clone element
			document.body.classList.add(active, active_sc);
			let ox = tar.cloneNode(true);
			fc.appendChild(ox);
			initStickerListLimit(fc);
		} else {
			console.log('unknown modal target');
			return;
		}

		// dismiss modals
		mdl.addEventListener('click', function (e) {
			// console.log(e.target)
			if (e.target.matches('[data-modal-button=dismiss]')) {
				closeModal_sc();
			}
			// close when clicking on overlay (outside modalContent),
			// but only for modals that explicitly opt-in via data-modal-close="outside"
			var closable = mdl.querySelector('.modalContent[data-modal-close="outside"]');
			if (closable && !e.target.closest('.modalContent')) {
				closeModal_sc();
			}

			// copy text
			if (e.target.matches('[data-form=copyLinkUrl]')) {
				e.preventDefault()
				copyLink('copyLinkUrl', e)
			}
		});
	} else {
		console.log('template modals not found');
		return;
	}
}


var boundCommentTextareas = new WeakSet();

function textareaAuto(){

	let textareas = document.querySelectorAll('.commentTextarea');

	function setCommentFormFocusState(textarea, isFocused) {
		let form_ = textarea.closest('.commentForm');
		let formBox_ = textarea.closest('.commentForm-box');
		let inlineStickerModal_ = formBox_ ? formBox_.querySelector('.commentStickerModalInline') : null;

		if (form_) {
			form_.classList.toggle('--focus', isFocused);
		}

		if (formBox_) {
			formBox_.classList.toggle('--focus', isFocused);
		}

		if (!isFocused && inlineStickerModal_) {
			inlineStickerModal_.hidden = true;
		}
	}

	for (let j of textareas) {
	j.classList.add('txtstuff');
	}

	for(let i of textareas) {
	(function(i) {
		// Penanda bind disimpan di WeakSet, bukan data-attribute: textarea di modal
		// adalah clone (innerHTML) dari form halaman, jadi data-attribute ikut
		// tersalin dan clone-nya keliru dianggap sudah punya listener.
		if (boundCommentTextareas.has(i)) {
			return;
		}

		boundCommentTextareas.add(i);

		i.addEventListener('focus', function() {
			setCommentFormFocusState(i, true);
		});

		i.addEventListener('blur', function(e) {
			var formBox = i.closest('.commentForm-box');
			if (formBox && e.relatedTarget && formBox.contains(e.relatedTarget)) {
				return;
			}
			setCommentFormFocusState(i, false);
		});

		i.addEventListener('input', function() {
			i.style.resize = 'none';
			// reset ke 0 (bukan auto: auto ikut rows bawaan = 2 baris) supaya scrollHeight
			// hanya mengukur isi teks; min-height di CSS menjaga 1 baris tetap 40px
			// transition: all di textarea membuat scrollHeight terbaca dari tinggi lama → matikan saat mengukur
			i.style.transition = 'none';
			i.style.height = '0px';
			let cs_ = getComputedStyle(i);
			let border_ = cs_.boxSizing === 'border-box' ? (parseFloat(cs_.borderTopWidth) + parseFloat(cs_.borderBottomWidth)) : -(parseFloat(cs_.paddingTop) + parseFloat(cs_.paddingBottom));
			i.style.height = (i.scrollHeight + border_) + 'px';
			i.offsetHeight; // flush supaya tinggi baru terpasang tanpa animasi
			i.style.transition = '';


			var textLn =  i.value.length;
			let form_ = i.closest('.commentForm');
			let checkBtn_ = form_.querySelector('.comment__button.send')

			if(textLn == '0') {
				form_.classList.remove('-valActive')
				checkBtn_.disabled = true;
			}else{
				form_.classList.add('-valActive')
				checkBtn_.disabled = false;
			}
		});
	})(i);
	}
}
textareaAuto();


function addEmoji(el, text) {
	if (window.event && typeof window.event.preventDefault === 'function') {
		window.event.preventDefault();
		window.event.stopPropagation();
	}

	let parent = el.parentElement; 
	let commentForm = parent.closest('.commentForm-box');

	commentForm.classList.add('-active');
	commentForm.querySelector('.commentTextarea').focus();

	let textarea = commentForm.querySelector('.commentTextarea');
	let start_position = textarea.selectionStart;
	let end_position = textarea.selectionEnd;


	textarea.value = `${textarea.value.substring(
		0,
		start_position
	)}${text}${textarea.value.substring(
		end_position,
		textarea.value.length
	)}`;

	textarea.selectionStart = textarea.selectionEnd = start_position + text.length;
	textarea.dispatchEvent(new Event('input', { bubbles: true }));
	return false;
};


function replyComment_(el){
	let parent = el.parentElement; 
	let commentItem = parent.closest('.commentItem');
	let reply_form = commentItem.querySelector('.reply_form');

	if (reply_form.style.display === "none") {
    reply_form.style.display = "block";
  } else {
    reply_form.style.display = "none";
  }
}


// toast
function alertToast(msg, link) {
	// console.log(btn)
	let ts = document.querySelector('[data-toast]')
	if (ts) {
		// btn.setAttribute('disabled','disabled')
		ts.firstElementChild.innerHTML = msg
		ts.classList.remove('-hide')
		ts.classList.add('-show')
		let tsk = ts.getElementsByTagName('a')[0]
		let sec
		if (tsk) {
			if (link) {
				sec = 25 // 5 sec
				tsk.innerHTML = commentText('Lihat', 'View')
				tsk.href = link
			} else {
				sec = 15 // 3 sec
				tsk.innerHTML = commentText('Oke', 'OK')
				tsk.href = '#'
			}
			tsk.addEventListener('click', function (e) {
				e.preventDefault()
				if(link) {
					window.location.href=link
				} else {
					ts.classList.add('-hide')
				}
				// console.log('i')
			})
		}
		alertToastAutoDismiss(ts, sec)
	}
}


function alertToastAutoDismiss(el, sec) {
	let i = 1
	let pl = setInterval(() => {
		i++
		if (i == sec) {
			el.classList.remove('-show')
			el.classList.add('-hide')
		}
		if (i == (sec+1)) {
			el.classList.remove('-hide')
			// btn.removeAttribute('disabled')
			clearInterval(pl)
		}
	}, 200);
}


function commentDelete(msg, el) {
	commentItemDelete(el)
	alertToast(msg);
	closeModal_sc();
}

function getSelectedStickerMarkup(item) {
	// console.log('[selectCommentSticker] getSelectedStickerMarkup:item', item);

	if (!item) {
		// console.log('[selectCommentSticker] getSelectedStickerMarkup:empty item');
		return '';
	}

	var image = item.querySelector('img');

	if (!image) {
		// console.log('[selectCommentSticker] getSelectedStickerMarkup:no image');
		return '';
	}

	return '<div class="commentSticker-item">' +
		'<div class="img-ratio-1">' +
		'<img src="' + image.getAttribute('src') + '" alt="' + (image.getAttribute('alt') || 'Sticker') + '">' +
		'</div>' +
		'</div>';
}

function getCommentStickerTargetList() {
	var commentList = document.querySelector('.commentList');

	// console.log('[selectCommentSticker] target list', commentList);

	return commentList;
}

function prependCommentStickerToList(markup) {
	var commentList = getCommentStickerTargetList();
	var div;

	if (!commentList || !markup) {
		// console.log('[selectCommentSticker] prepend skipped', {
		// 	hasCommentList: !!commentList,
		// 	hasMarkup: !!markup
		// });
		return;
	}

	div = document.createElement('div');
	div.className = 'commentItem';
	div.innerHTML =
		'<div class="commentAvatar" data-init="KH" style="background-color: rgb(140, 217, 140);"></div>' +
		'<div class="commentRow commentTopbar">' +
			'<div class="commentUser">Khoirul Huda</div>' +
			'<div class="commentDate">Baru saja</div>' +
		'</div>' +
		'<div class="commentRow clearfix">' +
			'<div class="commentContent">' +
				'<div class="commentContent-inner moderation">' + markup + '</div>' +
			'</div>' +
		'</div>';

	if (commentList.firstElementChild) {
		commentList.firstElementChild.insertAdjacentElement('beforebegin', div);
	} else {
		commentList.appendChild(div);
	}

	// console.log('[selectCommentSticker] prepend success', div);
}

function getWidgetCommentRedirectUrl(el) {
	var widget = el && el.closest ? el.closest('#widget-comment-bottom') : null;
	var link = widget ? widget.querySelector('a[href*="comment/index.html"]') : null;
	var redirectUrl = '';

	if (widget) {
		redirectUrl = link ? link.getAttribute('href') : '../comment/index.html';
	}

	if (!redirectUrl && window.__commentStickerOrigin === 'widget-comment-bottom') {
		redirectUrl = window.__commentStickerRedirectUrl || '../comment/index.html';
	}

	// console.log('[selectCommentSticker] redirect url', redirectUrl);

	return redirectUrl;
}

function buildStickerRedirectUrl(baseUrl, item) {
	var image = item ? item.querySelector('img') : null;
	var separator;
	var stickerSrc;
	var stickerAlt;

	if (!baseUrl || !image) {
		// console.log('[selectCommentSticker] build redirect skipped', {
		// 	baseUrl: baseUrl,
		// 	hasImage: !!image
		// });
		return baseUrl;
	}

	stickerSrc = encodeURIComponent(image.getAttribute('src') || '');
	stickerAlt = encodeURIComponent(image.getAttribute('alt') || 'Sticker');
	separator = baseUrl.indexOf('?') > -1 ? '&' : '?';

	return baseUrl + separator + 'comment_sticker=' + stickerSrc + '&comment_sticker_alt=' + stickerAlt;
}

function closeSelectedStickerModal(stickerItem) {
	if (stickerItem && stickerItem.closest('.commentStickerModalInline') && typeof closeInlineStickerModal === 'function') {
		console.log('[selectCommentSticker] close inline sticker modal');
		closeInlineStickerModal(stickerItem);
		return;
	}

	// console.log('[selectCommentSticker] close slide modal');
	closeModal_sc();
}

function selectCommentSticker(el) {
	var stickerItem = el && el.closest ? el.closest('.commentSticker-item') : null;
	var markup = getSelectedStickerMarkup(stickerItem);
	var redirectUrl = getWidgetCommentRedirectUrl(stickerItem);

	// console.log('[selectCommentSticker] start', {
	// 	el: el,
	// 	stickerItem: stickerItem,
	// 	markup: markup,
	// 	redirectUrl: redirectUrl,
	// 	origin: window.__commentStickerOrigin
	// });

	if (!markup) {
		// console.log('[selectCommentSticker] stop: empty markup');
		return false;
	}

	if (redirectUrl) {
		window.location.href = buildStickerRedirectUrl(redirectUrl, stickerItem);
		window.__commentStickerOrigin = '';
		window.__commentStickerRedirectUrl = '';
		return false;
	}

	window.__lastSelectedCommentStickerMarkup = markup;
	// console.log('[selectCommentSticker] set last markup', window.__lastSelectedCommentStickerMarkup);
	prependCommentStickerToList(markup);
	window.__commentStickerOrigin = '';
	window.__commentStickerRedirectUrl = '';
	closeSelectedStickerModal(stickerItem);
	return false;
}
function selectcommentSticker(el) {
	return selectCommentSticker(el);
}
window.getSelectedStickerMarkup = getSelectedStickerMarkup;
window.prependCommentStickerToList = prependCommentStickerToList;
window.selectCommentSticker = selectCommentSticker;
window.selectcommentSticker = selectcommentSticker;

function commentItemDelete(el) {
	let sp = el.getAttribute('data-item-id')
	console.log(sp)
	if(!!sp) {
		let dell = document.getElementById(sp)
		if(!!dell) {
			dell.remove()
		}
	}
}

function commentSubmit(el, msg, mode, cmid) {
	alertToast(msg);
	closeModal_sc();

	if(mode=='edit') {
		if(!!cmid) {
			let itm = document.getElementById(cmid)
			if(!!itm) {
				itm.querySelector('.commentContent-inner').classList.add('edited')
			}
		}
	}
}

let mfm = document.getElementById('mainForm_comment')
if(!!mfm) {
	mfm.onclick = function(el){
		let parent = el.srcElement.parentElement; 
		let commentForm = parent.closest('.commentMain');
	
		commentForm.classList.add('-active');
	}
}

// window.addEventListener('resize', function() {
// 	// console.log(window.innerHeight)
//   console.log(window.visualViewport.height)
// }, true);
// visualViewport.addEventListener('resize', () => {
//   const h = event.target.height
//   console.log(h)
// 	let m =	document.querySelector('#kcm-modals .modalContent-row')
// 	if(!!m) {
// 		console.log(m)
// 		m.style.top = "calc(" + h + "px - "+ m.clientHeight +"px)"
// 		// if(h<(h-m.clientHeight)) {
// 		// 	m.style.top = "calc(" + h + "px)"
// 		// } else {
// 		// }
// 		// m.style.bottom = "calc(" + window.clientHeight + "px - "+ h +"px)"
// 	}
// });

function commentLike(el) {
	let p = el.parentElement.parentElement
	if (el.classList.contains('-active')) {
		el.classList.remove('-active')
	} else {
		el.classList.add('-active')
	}
	let cl = p.querySelector('.commentDislike')
	if(!!cl) {
		cl.classList.remove('-active')
	}
}

function commentDislike(el) {
	let p = el.parentElement.parentElement
	if (el.classList.contains('-active')) {
		el.classList.remove('-active')
	} else {
		el.classList.add('-active')
	}
	let cl = p.querySelector('.commentLike')
	if(!!cl) {
		cl.classList.remove('-active')
	}
}



function modalComment(el){
	let mdl = document.getElementById('kcm-modalsComment');
	let mform = document.getElementById('mainForm_comment');

	document.body.classList.remove('scrollup');

	if (!!mdl) {
		if (mdl.classList.contains('-active')) {
			mdl.classList.remove('-active')
			document.body.classList.remove('modals_sc');
		} else {
			mdl.classList.add('-active')
			document.body.classList.add('modals_sc');

			mform.focus();
		}
	}
}


var commentCheckTxt_ = document.querySelectorAll('.commentTextarea');

if(!!commentCheckTxt_) {
		updateD()
}


function updateD() {
	commentCheckTxt_.forEach(function(elem) {
		elem.addEventListener('input', () => {
			var textLn =  elem.value.length;

			let form_ = elem.closest('.commentForm');
			let kcmCheckBtn_ = form_.querySelector('.comment__button.send')

			if(textLn == '0') {
				form_.classList.remove('-valActive')
				kcmCheckBtn_.disabled = true;
			}else{
				form_.classList.add('-valActive')
				kcmCheckBtn_.disabled = false;
			}
		})
	});
}



let commentmeatball_ = document.querySelectorAll('.commentButton-meatball');
let mdAlert = document.querySelector('#kcm-modalsAlert .modalComment-inner');

if(!!commentmeatball_) {
	commentmeatball_.forEach(function(elem) {
			elem.addEventListener("click", function() {

				let wrap_ = document.querySelector('#kcm-modalsAlert')

				var fc = mdAlert;
				var ox = elem.nextElementSibling.cloneNode(true);

				if(fc) {
					fc.insertAdjacentHTML('beforeend', `<div class="modalCommentOverlay" onclick="dismissClose()"></div>`);
					fc.appendChild(ox);
				}

				if(wrap_) {
					wrap_.classList.add('-active')
				}
				
			});
	});
}




// let commentSubmitBtn = document.querySelectorAll('.comment__button.send');
// if(!!commentSubmitBtn) {
// 	commentSubmitBtn.forEach(function(elem) {
// 			elem.addEventListener("click", function() {
// 				alertToast('Komentar berhasil ditambahkan');
// 			});
// 	});
// }

function modalsCommentClose() {
	var md = document.getElementById('kcm-modalsComment');
	if(!!md) {
			document.body.classList.remove('modals', 'modals_sc');
			md.classList.remove('-active')
	}
}


function clearModalsAlert() {
	var md = document.querySelector('#kcm-modalsAlert .modalComment-inner');

	if(md) {
		while (md.firstChild) {
			md.removeChild(md.firstChild);
	
			if (document.querySelector("#kcm-modalsAlert").classList.contains("-active") == true) {
				document.getElementById('kcm-modalsAlert').classList.remove('-active');
				document.querySelector('#kcm-modalsAlert .modalComment-inner').innerHTML = '';
			}
		}		 
	}
}


function dismissClose() {
	var md = document.getElementById('kcm-modalsAlert');

	if(!!md) {
			document.body.classList.remove('modals');
			var fc = md.firstElementChild;

			md.classList.remove('-active')

			clearModalsContent(fc);
	}
}


 setInterval(function() {
	let parent = document.querySelector('.commentBox-wrap');

	if(!!parent) {
		let slide = parent.querySelectorAll('.commentItem');

		for (var i = 0; i < slide.length; i++) {
			var x = slide[i];
			x.classList.toggle('sliding-now');
		}

		setTimeout(function() {
			parent.appendChild(slide[0]);
		}, 1500);
	}

}, 1500);


function commentCancelMain(el, itemid, mode){

	let mdl = document.getElementById('kcm-modalsComment');
	if (!!mdl) {
		let mdcv = mdl.querySelector('.commentTextarea').value;
		if(mdcv.length > 0) {
			openModal_discard(el);
			document.body.classList.add('modals');
		}
	}


	let dmt = document.querySelectorAll('#kcm-modals2 [data-modal-target="comment-cancel"] .button')

	if(!!dmt) {
		dmt.forEach(function(item){					

			if(dmt[0]){
				dmt[0].setAttribute('onclick','closeModalDiscard_main(this)')
			}

			if(dmt[1]){
				dmt[1].setAttribute('onclick','closeModalDiscard_main(this, true)')
			}
		})
	}
};

function closeModalDiscard_main(el, del) {
	// close modal
	let mdl2 = document.getElementById('kcm-modals2');
	if (!!mdl2) {
		document.body.classList.remove('modals2', 'modals');
		let fc = mdl2.firstElementChild;
		while (fc.firstChild) {
			fc.removeChild(fc.firstChild);
		}
	}


	let mnFm = document.querySelector('#mainForm_comment')
	let parent = mnFm.parentElement; 
	let commentForm = parent.closest('.commentForm-box');
	let cForm = commentForm.querySelector('.commentForm');
	let checkBtn_ = commentForm.querySelector('.comment__button.send');


	if(del) { // buang
		document.querySelector('#mainForm_comment').value = '';

		checkBtn_.disabled = true;
		commentForm.classList.remove('-active');
		cForm.classList.remove('-valActive');
	} else {
		document.querySelector('#mainForm_comment').focus()
	}
}
function setActionState(el, status) {
	if (!el) return;
	let textarea = el.closest('form').getElementsByTagName('textarea')[0];

	if(status==='loading') {
		el.classList.add(status)
		if(textarea) {
			textarea.setAttribute('readonly', 'readonly');
		}
	}
	if(status==='done') {
		el.classList.remove('loading')
		if(textarea) {
			textarea.removeAttribute('readonly');
		}
	}
}
