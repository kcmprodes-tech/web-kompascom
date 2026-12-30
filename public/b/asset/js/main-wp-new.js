///////////////////////////////////// HEADER NEW //////////////////////////////////
var burger	= document.getElementById('menu-burger');
	if(!!burger) {
		burger.addEventListener("click", function(e){
			e.preventDefault();
			if(document.body.classList.contains('menuopen')) {
				this.setAttribute('aria-expanded', 'false');
				this.classList.remove('active');
				document.body.classList.remove('menuopen')
			} else {
				this.setAttribute('aria-expanded', 'true');
				this.classList.add('active');
				document.body.classList.add('menuopen')
			}
			//document.body.classList.toggle(active);
		});
	}

// upper
let rut = document.querySelector('.root');
let rcon = document.getElementById('social--article');
let upp = document.querySelector('.header-upper');
if(!!rcon && !!rut && !!upp) {
	let lastScrollTop = 0;
	window.addEventListener("scroll", function() {
		let st = window.pageYOffset || document.documentElement.scrollTop;
		let fsbPoss = rut.offsetTop + rcon.offsetTop + 65;
		// console.log('s'+scrollPos3);
		// console.log('p'+fsbPoss);
		if(st > fsbPoss) {
			upp.classList.add('show');
			if (st > lastScrollTop){
				upp.classList.add('show');
				// console.log('down');
			} else {
				upp.classList.remove('show');
				// console.log('up');
			}
		} else {
			upp.classList.remove('show');
		}
		lastScrollTop = st <= 0 ? 0 : st;
	});

	// window.addEventListener('scroll', function(e){
    //     let isUp = isUpperVisible(rcon);
    //     console.log(isUp)
	// 	if(isUp) {
	// 		upp.classList.add('active');
	// 		// upp.classList.remove('show');
	// 	} else {
	// 		if ((" " + upp.className + " ").replace(/[\n\t]/g, " ").indexOf("active") > -1 ) {
	// 			upp.classList.add('show');
	// 		}
	// 	}
    // });
}

// function isUpperVisible(el) {
// 	var rect = el.getBoundingClientRect();
// 	return (
// 		rect.top >= 0 &&
// 		rect.left >= 0 &&
// 		rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) - 200 &&
// 		rect.right <= (window.innerWidth || document.documentElement.clientWidth)
// 	);
// }

// app icon
// function getOSapp() {
// 	var ios = new RegExp(/ip[honead]{2,4}(?:.*os\s([\w]+)\slike\smac|;\sopera)/i);
// 	var ci = ios.exec(navigator.userAgent);
// 	if (ci) {
// 	return 'icon-ios';
// 	} else {
// 	return 'icon-android';
// 	}
// }
// let ia = document.getElementById('icon-apps');
// if(!!ia) {
// 	ia.classList.add(getOSapp());
// 	// console.log(getOSapp())
// }

////////////////////////////////////// MENU ///////////////////////////////////////

var menu	= gc('.menu', document),
	active	= 'menuopen';
	if(!!menu) {
		menu.addEventListener("click", function(e){
			e.preventDefault();
			document.body.classList.toggle(active);
		});
	}

/////////////////////////////////// SEARCH FUNC ///////////////////////////////////

function cari(){
	var search = gi("searchInput1").value;
	window.location = "https://search.kompas.com/search?q="+search;
}

/// seach baru

let hbox_ =  document.getElementsByClassName('header-search-box')[0];
let btn_close = document.querySelector('.searchBox-close')
if(!!btn_close) {
	btn_close.addEventListener("click", function(e){
		e.preventDefault();

		document.querySelector('.header-search').classList.remove('active')
        if(hbox_) {
            hbox_.classList.remove('cSearch-focus');
        }
        
        if (typeof closeModal === 'function') {
            closeModal();
        }

	});
}

let mns_ = document.getElementById('menu-burger')
if(mns_) {
    mns_.addEventListener("click", function(e){
        e.preventDefault();
        hbox_.classList.add('cSearch-focus');
    
        checkHistory();
        // checkPlaceholder();
    
    });
}



// Get the URL parameters
const urlParams = new URLSearchParams(window.location.search);

// Get the value of the 'q' parameter
const qValue = urlParams.get('q');

const searchInput_cta = document.querySelectorAll('.searchInput-act');
const searchClear_cta = document.querySelectorAll('.searchClear');

if (qValue) {
    searchInput_cta.forEach((input) => {
        input.value = qValue;
    });

    const searchInputs = document.querySelectorAll('.searchInput-act');

    searchInputs.forEach((input) => {
        const parent = input.closest('.searchInput-cta');
        if (parent) {
            const clearBtn = parent.querySelector('.searchClear');
            if (clearBtn) {
                if (input.value.trim() !== '') {
                    clearBtn.classList.add('-active');
                } else {
                    clearBtn.classList.remove('-active');
                }
            }
        }
    });
}




function rmvitemSuggest() {
	let clrItem_ = document.getElementsByClassName('-clearsrcitm');

	if(clrItem_.length>0){

		for( var i=0; i<clrItem_.length; i++){

				clrItem_[i].addEventListener("click", function() {

					this.parentNode.remove();

					if (document.getElementById("searchSuggestLast").getElementsByClassName("searchSuggestItem").length == 0) {
						document.getElementById("searchSuggestLast").innerHTML = '';
					}
					checkHistory();
			} );
		}

	}
}

//Clear this search histories
document.addEventListener("DOMContentLoaded", function(event) {
	rmvitemSuggest()
})


// //Clear search value
let btn_clr = document.querySelector('.-clearSubmit')
let cariTxt_ = document.getElementsByClassName('header-search-input')[0];

if(!!btn_clr){
    btn_clr.addEventListener("click", function(e){
		e.preventDefault();
		this.classList.remove("-active");
		cariTxt_.value = '';

		document.getElementById('searchSuggestBefore').removeAttribute('style')
        document.querySelector('.header-search .icon-search').style.display = 'block';
		clearDiv()
    });
}


let csearchw = document.getElementById("cSearch")
if(csearchw) {
    csearchw.addEventListener('input', (e) => {
    
        onSearchTyping(e, 0)
    
        document.getElementById('enterResult').innerHTML = ''
        document.getElementById('enterResultArticle').innerHTML = ''
    });
    
    csearchw.addEventListener('click',function (){
        //checkPlaceholder();
        toggleClearSearch(this)
    
        document.getElementsByClassName('searchSuggest-box')[0].classList.remove('--hidebeforeFocus');
    });
}

var page1 = document.querySelector('#page1');
var sub_ = document.querySelector('.header-search-box');
var headerSearch = document.querySelector('.header-search');

if(!!sub_) {

    page1.addEventListener("click", function(e){
		// e.preventDefault();

        var onSearching = getParameterByName('q');
        // var searchinput = document.getElementsByName('q')[0];
        var searchinput = document.querySelector('input[name="q"]');
        if (searchinput && searchinput.value.trim() !== '') {
            //searchinput.value = ''
            //searchinput.placeholder = onSearching
            //document.getElementsByClassName("-clearSubmit")[0].classList.remove("-active")
        }else{
            if (sub_) {
                sub_.classList.remove("cSearch-focus");
            }

            if (headerSearch) {
                headerSearch.classList.remove("active");
            }
            let mdl = document.getElementById('kcm-modals');
            if (mdl && (mdl.dataset.modalIgnoreOpeningClick === 'true' || mdl.contains(e.target))) {
                return;
            }

            if (typeof closeModal === 'function') {
                closeModal();
            }
        }

		// document.getElementsByClassName('searchSuggest-box')[0].classList.add('--hidebeforeFocus');
    });
}


// let search_fields = ['Namalengkap'] //key fields to search for in dataset
// let dataS
let historiSearch
let tempBefore = document.getElementById('searchSuggestBefore')


let onSearching = getParameterByName('q')
listHistory()

if(!!onSearching) {
    onSearchEnter(onSearching, 1)
} else {
    if(!!tempBefore) {
        tempBefore.removeAttribute('style')
    }
}

function checkPlaceholder(){
    var searchinput = document.getElementsByName('q')[0];

    if(onSearching !== ''){
        searchinput.value = onSearching
        searchinput.placeholder = document.body.dataset.page === "go" ? "Search people, topics or events" : "Cari tokoh, topik atau peristiwa"

        document.getElementsByClassName("-clearSubmit")[0].classList.add("-active")
        document.querySelector('.header-search .icon-search').style.display = 'none';

    }else{
        searchinput.value = ''
        searchinput.placeholder = onSearching

        document.querySelector('.header-search .icon-search').style.display = 'block';
    }
}



// on enter
function onSearchEnter(key, c) {

    if(key.length>0) {

        document.getElementsByName('q')[0].value = key
        //document.getElementsByName('q')[0].placeholder = key
        document.getElementsByName('q')[0].focus()
        // document.getElementsByClassName('searchSuggest-box')[0].classList.add('--hidebeforeFocus');
        document.getElementsByClassName("-clearSubmit")[0].classList.add("-active")

        document.querySelector('.header-search .icon-search').style.display = 'none';

        clearDiv()

        searchHistory(key)

        document.getElementsByClassName("header-search-box")[0].classList.add("cSearch-focus")
        document.getElementsByClassName("header-search")[0].classList.add("active")
        // Sengaja tidak openModal('modalsSearch') di sini: onSearchEnter() hanya dipanggil
        // saat load untuk memulihkan state dari ?q=, jadi modal search tak perlu langsung
        // terbuka di halaman hasil pencarian. Modal dibuka lewat openModalSearch() (klik user).

        let templateWordEnter = ``
        let templateUtuhEnter = ``
        let cekKataUtuh = false

        if(cekKataUtuh) {
            document.getElementById('enterResult').innerHTML = templateUtuhEnter
        } else {
            document.getElementById('enterResult').innerHTML = templateWordEnter
        }
    }
}
// on typing
function onSearchTyping(e, c) {
    let key = e.target.value
    let hasilArtikel

    if(key.length>0) {
        document.getElementsByClassName("-clearSubmit")[0].classList.add("-active")
        document.querySelector('.header-search .icon-search').style.display = 'none';

        // search!
        if(key.length>1) {

        }else{
            let fsw = document.getElementsByClassName('header-search-box')[0]
            if(fsw) {
                fsw.classList.add('cSearch-focus');
            }
          document.getElementsByClassName("searchSuggest-box")[0].classList.remove("--emptyHistory");
        }

    } else {
			document.getElementsByClassName("-clearSubmit")[0].classList.remove("-active")
			document.getElementById('searchSuggestBefore').removeAttribute('style')
			clearDiv()

            document.querySelector('.header-search .icon-search').style.display = 'block';
    }

		rmvitemSuggest();

}


function checkHistory(){
  document.querySelectorAll('#searchSuggestLast').forEach(el=>{
    if (el.children.length == 0) {
      document.getElementsByClassName('searchSuggest-box')[0].classList.add('--emptyHistory');
    }

    document.getElementsByName('q')[0].focus()
  })
}

function clearDiv() {
    listHistory()
    document.getElementById('autoFillArtikel').innerHTML = ''
    document.getElementById('enterResult').innerHTML = ''
    document.getElementById('enterResultArticle').innerHTML = ''

    document.getElementById("autoFillArtikel").classList.remove('--Fillarticle');
    document.getElementsByClassName("searchSuggest-box")[0].classList.remove("--isResult");

    checkHistory()
}

function toggleClearSearch(el) {
    // console.log(el.value)
    if(el.value.length>0) {
        document.getElementsByClassName("-clearSubmit")[0].classList.add('-active');
        document.querySelector('.header-search .icon-search').style.display = 'none';
    } else {
        document.getElementsByClassName("-clearSubmit")[0].classList.remove('-active');
        document.querySelector('.header-search .icon-search').style.display = 'block';
    }
}

function listHistory() {
    let listCoLayout = ``
    let currentHist = getHistory('_searchSuggest');
    let cSuggLast = document.getElementById('searchSuggestLast');
    let fcSearchw = document.getElementById('fcSearch')
    let fcSearch
    if(fcSearchw) {
        fcSearch = fcSearchw.getAttribute('action');
    }
    let fUrl = window.location.origin;


    if(!!currentHist) {
        let listCo = currentHist.split(",").reverse();

        if(listCo.length>0) {
            listCoLayout += `
            <div class="searchSuggest">
            <div class="searchCaption">
              Pencarian terakhir
            </div>
            <ul class="searchSuggestList">
            `
            listCo.slice(0, 10).forEach(function(item){
                listCoLayout += `
                <li class="searchSuggestItem">
                    <a href="${fcSearch}?q=${item}" class="searchFillItem">
                            <div class="searchFillIcon"></div>
                            <div class="searchFillCtn">
                                    <div class="searchFillTxt">${item}</div>
                            </div>
                    </a>
                    <button class="searchButton searchButtonClear -clearsrcitm" aria-label="Clear search histories" onClick="deleteNameCookie('${item}')">
                </li>
                `
            })
            listCoLayout += `</ul></div>`
            if(!!cSuggLast) {
                cSuggLast.innerHTML = listCoLayout
            }
        }
    }
}

function searchHistory(item) {
    let currentHist = getHistory('_searchSuggest');

    if(!!currentHist) {
        // update
        let listCo = currentHist.split(",")
        if(listCo.length>0) {
            for (var i=0; i<listCo.length; i++) {
                if (item == listCo[i]) {
                    listCo.splice(i, 1);
                }
            }
            listCo.push(item);
        }
        setHistory('_searchSuggest', listCo.join(","), 365);
        //console.log(listCo)
    } else {
        setHistory('_searchSuggest', item, 365);
    }
}

// referensi
// https://stackoverflow.com/questions/45615509/search-through-json-with-keywords

function search(keyword, data, search_fields){

    if(keyword.length<1) // skip if input is empty
        return

    var results = []

    for(var i in data){ // iterate through dataset
        for(var u=0;u<search_fields.length;u++){ // iterate through each key in dataset

            var rel = getRelevance(data[i][search_fields[u]],keyword) // check if there are matches
            if(rel==0) // no matches...
                continue // ...skip

            results.push({relevance:rel,entry:data[i]}) // matches found, add to results and store relevance
        }
    }

    results.sort(compareRelevance) // sort by relevance

    for(i=0;i<results.length;i++){
        results[i] = results[i].entry // remove relevance since it is no longer needed
    }


    return results
}

function getRelevance(value,keyword){
    value = value.toLowerCase() // lowercase to make search not case sensitive
    keyword = keyword.toLowerCase()

    var index = value.indexOf(keyword) // index of the keyword
    var word_index = value.indexOf(' '+keyword) // index of the keyword if it is not on the first index, but a word

    if(index==0) // value starts with keyword (eg. for 'Dani California' -> searched 'Dan')
        return 3 // highest relevance
    else if(word_index!=-1) // value doesnt start with keyword, but has the same word somewhere else (eg. 'Dani California' -> searched 'Cali')
        return 2 // medium relevance
    else if(index!=-1) // value contains keyword somewhere (eg. 'Dani California' -> searched 'forn')
        return 1 // low relevance
    else
        return 0 // no matches, no relevance
}

function compareRelevance(a, b) {
  return b.relevance - a.relevance
}

function getParameterByName(name, url = window.location.href) {
    name = name.replace(/[\[\]]/g, '\\$&');
    var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
        results = regex.exec(url);
    if (!results) return null;
    if (!results[2]) return '';
    return decodeURIComponent(results[2].replace(/\+/g, ' '));
}
function getParameterValue(param) {
    let paramValue = getParameterByName(param)
    let paramValidate = parseInt(paramValue)
    if(isNaN(paramValidate)) {
        paramValidate = 0
    }
    return paramValidate
}

function hasWhiteSpace(s) {
    return /\s/g.test(s);
}

function setHistory(cname, cvalue, exdays) {
    let sanitizedValues;

    if (typeof cvalue === "string") {
        cvalue = cvalue.split(",");
    }

    if (!Array.isArray(cvalue)) {
        console.error("cvalue must be an array or a comma-separated string");
        return;
    }

    sanitizedValues = cvalue.map(value =>
        encodeURIComponent(value.trim().replace(/[^a-zA-Z0-9-_ ]/g, ""))
    );

    const cvalue_ = sanitizedValues.join(",");

    var d = new Date();
    d.setTime(d.getTime() + (exdays*24*60*60*1000));
    var expires = "expires=" + d.toGMTString();
    // document.cookie = cname + "=" + cvalue + ";" + expires + "; path=/; domain=kompas.com; SameSite=None; Secure";
    // document.cookie = cname + "=" + cvalue + ";" + expires + "; path=/; SameSite=None;";
    document.cookie = `${cname}=${cvalue_}; ${expires}; path=/; SameSite=Lax; Secure`;
}


function removeHistory(cname) {
    document.cookie = cname+'=; Max-Age=-99999999;';
}

function getHistory(cname) {
    var name = cname + "=";
    var decodedCookie = decodeURIComponent(document.cookie);
    var ca = decodedCookie.split(';');


    for(var i = 0; i < ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0) == ' ') {
            c = c.substring(1);
        }
        if (c.indexOf(name) == 0) {
            return c.substring(name.length, c.length);
        }
    }
    return "";

}

const escapeRegExpMatch = function(s) {
    return s.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
};

const isExactMatch = (str, match) => {
  return new RegExp(`\\b${escapeRegExpMatch(match.toLowerCase())}\\b`).test(str.toLowerCase())
}


function deleteNameCookie(item) {
  let currentHist = getHistory('_searchSuggest');
  // update
  let listCo = currentHist.split(",")
  if(listCo.length>0) {
      for (var i=0; i<listCo.length; i++) {
          if (listCo[i] === item) {
              listCo.splice(i, 1);
              i--;
          }
      }
  }

  setHistory('_searchSuggest', listCo.join(","), 365);
}




// Toggle filter UI visibility
const filterButton = document.getElementById('filterButton');
const filterContainer = document.getElementById('filterContainer');
const FILTER_MODAL_COOKIE = '_modalsFilterClosed';

function dismissFilterModal() {
    if (!filterContainer) {
        return;
    }

    // Cookie hanya untuk filter yang auto-open (mis. data-visual/peta-public).
    // Filter search (data-auto-open="false") tak perlu diingat; kalau ikut menulis
    // cookie, filter peta-public jadi tidak terbuka otomatis selama 3 hari.
    if (filterContainer.dataset.autoOpen !== 'false') {
        setHistory(FILTER_MODAL_COOKIE, '1', 3);
    }
    filterContainer.classList.remove('active');
}

if (filterButton && filterContainer) {
    // Halaman bisa mematikan auto-open ini lewat data-auto-open="false" pada
    // #filterContainer (mis. go/search-result). Tanpa atribut itu perilakunya sama.
    if (getHistory(FILTER_MODAL_COOKIE) !== '1' && filterContainer.dataset.autoOpen !== 'false') {
        filterContainer.classList.add('active');
    }

    filterButton.addEventListener('click', () => {
        filterContainer.classList.toggle('active');
    });

    // Tombol close (ikon X) di header modal filter
    filterContainer.querySelectorAll('[data-filter-dismiss]').forEach((btn) => {
        btn.addEventListener('click', dismissFilterModal);
    });

    // Close modal when clicking on the overlay
    filterContainer.addEventListener('click', (event) => {
        if (event.target === filterContainer) {
            dismissFilterModal();
        }
    });
}


// Show/Hide custom date range
const customTimeRadio = document.getElementById('custom-time');
const customDateRange = document.getElementById('custom-date-range');
const timeRadios = document.getElementsByName('time');
if (!!customTimeRadio) {
    timeRadios.forEach(radio => {
        radio.addEventListener('change', function () {
            if (customTimeRadio.checked) {
                customDateRange.style.display = 'flex';
            } else {
                customDateRange.style.display = 'none';
            }
        });
    });
};


// Get the date inputs
const startDateInput = document.getElementById('start-date');
const endDateInput = document.getElementById('end-date');

// Function to get today's date in the format YYYY-MM-DD
function getTodayDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}



if (!!startDateInput && !!endDateInput) {
    const today = getTodayDate();

    startDateInput.max = today;
    endDateInput.max = today;


    startDateInput.addEventListener('change', () => {
        const startDate = startDateInput.value;

        if (startDate) {
            endDateInput.min = startDate;

            if (endDateInput.value && new Date(endDateInput.value) < new Date(startDate)) {
                endDateInput.value = '';
            }
        }
    });

    // Add event listener for the end date
    endDateInput.addEventListener('change', () => {
        const endDate = endDateInput.value;

        if (endDate) {
            startDateInput.max = endDate;

            if (startDateInput.value && new Date(startDateInput.value) > new Date(endDate)) {
                startDateInput.value = '';
            }
        }
    });
}



// Function to open the modal
function openModalSearch() {
    if (typeof openModal === 'function') {
        openModal('modalsSearch');
    }
}

function closeModalSearch() {
    if (typeof closeModal === 'function') {
        closeModal();
    }
}

///////////////////////////////////// SCROLL //////////////////////////////////////
// Header yang menyembunyikan diri saat scroll turun (.scroll) dan muncul lagi saat scroll naik (.scrollup).
// Elemennya dicari saat event scroll, bukan sekali saat script dimuat: script bisa berjalan sebelum
// header ada di DOM (urutan load / header dirender belakangan). Dulu pengecekan sekali di awal itu
// membuat listener tidak pernah dipasang dan class scroll/scrollup tidak pernah muncul, walau
// elemennya sudah ada saat DOM diperiksa belakangan. Halaman tanpa header ini tetap tidak
// melakukan apa-apa (sama seperti sebelumnya), karena handler langsung keluar.
(function () {
	let dhtt = null;
	let heder = null;
	let hinit = null;
	let mbgss = null;
	let lastScrollTopNow = 0;
	const SCROLL_TOP_OFFSET = 60;
	const SCROLL_DIRECTION_THRESHOLD = 20;

	// Elemen yang sudah ketemu disimpan; yang belum dicari lagi di scroll berikutnya.
	const resolveHeaderEls = function () {
		dhtt = dhtt || document.querySelector('[data-header-scroll]');
		heder = heder || document.querySelector('.header-block');
		hinit = hinit || document.querySelector('.header-new.init');
		mbgss = mbgss || document.getElementById('menu-burger');
		return !!heder && !!dhtt;
	};

	window.addEventListener("scroll", function () {
		if (!resolveHeaderEls()) return;

		let sct = window.pageYOffset || document.documentElement.scrollTop;

		if (sct > SCROLL_TOP_OFFSET) {
			if(hinit) {
				document.body.classList.remove('init');
			}

			const delta = sct - lastScrollTopNow;
			if (Math.abs(delta) >= SCROLL_DIRECTION_THRESHOLD) {
				if (delta > 0) {
					document.body.classList.add('scroll');
					document.body.classList.remove('scrollup');
				} else {
					document.body.classList.remove('scroll');
					document.body.classList.add('scrollup');
				}
				lastScrollTopNow = sct <= 0 ? 0 : sct;
			}
		} else {
			if(hinit) {
				document.body.classList.add('init');
			}
			document.body.classList.remove('scroll');
			document.body.classList.remove('scrollup');
			lastScrollTopNow = sct <= 0 ? 0 : sct;
		}

		document.body.classList.remove('--navpanel-active');
		document.body.classList.remove('menuopen');
		if (!!mbgss) {
			mbgss.classList.remove('active')
		}
	});
})();

var btntop = document.getElementById('bttButton');
if (!!btntop) {
	btntop.addEventListener("click", function (e) {
		e.preventDefault();
		//console.log('t')
		scrollTo(document.documentElement, 0, 400);
	});
}

function scrollTo(element, to, duration) {
	if (duration <= 0) return;
	var difference = to - element.scrollTop;
	var perTick = difference / duration * 10;

	setTimeout(function () {
		element.scrollTop = element.scrollTop + perTick;
		if (element.scrollTop == to) return;
		scrollTo(element, to, duration - 10);
	}, 10);
}

// active scroll left (generic, for any container with data-active="scroll")
const scrollContainers = document.querySelectorAll('[data-active="scroll"]');

scrollContainers.forEach(function (container) {
	// find first direct/descendant child marked as active
	const activeItem = container.querySelector('.active');
	if (!activeItem) return;

	// current visible range
	const containerWidth = container.clientWidth;
	const scrollLeft = container.scrollLeft || 0;
	const visibleLeft = scrollLeft;
	const visibleRight = visibleLeft + containerWidth;

	const itemLeft = activeItem.offsetLeft;
	const itemRight = itemLeft + activeItem.offsetWidth;

	// If active item is already fully in view on first load, do nothing
	if (itemLeft >= visibleLeft && itemRight <= visibleRight) {
		return;
	}

	// Otherwise, scroll so the active item starts with a 16px gutter from the left edge
	const gutter = 16;
	container.scrollLeft = Math.max(0, itemLeft - gutter);
});


// if(!!msb) {
// 	fas.push(msb);
// }
// if(!!das) {
// 	fas.push(das);
// }
// if(!!fas) {
// 	fas.forEach(function(item, index){
// 		let	sadt		= gc('.active', item)
// 		let padd 		= item.getAttribute('data-padding')
// 		if(!!padd) {
// 			paddl = padd
// 		}
// 		if(sadt) {
// 			var	sw		= sadt.clientWidth,
// 				sv		= sadt.getBoundingClientRect()['x'] - paddl
// 		} else {
// 			var sw		= 0,
// 				sv		= 0
// 		}

// 		if(knl){
// 			let compStyles = window.getComputedStyle(knl);

// 			let pdd_r = parseFloat(compStyles.getPropertyValue('padding-right'));
// 			let pdd_l = parseFloat(compStyles.getPropertyValue('padding-left'));

// 			item.scrollLeft = sv - sw - (pdd_r + pdd_l) - 16//gap



// 		}else{
// 			item.scrollLeft = sv - sw
// 		}
// 	});
// }
// console.log(fas)



window.addEventListener('scroll', function () {
	const toast = document.querySelector('.widgetRefreshtoast');
	const startEl = document.getElementById('rstartRefreshtoast');
	const endEl = document.getElementById('rendRefreshtoast');

	if (!toast || !startEl || !endEl) return;

	const startRect = startEl.getBoundingClientRect();
	const endRect = endEl.getBoundingClientRect();
	const windowHeight = window.innerHeight || document.documentElement.clientHeight;

	const hasPassedStart = startRect.top <= windowHeight;

	const hasPassedEnd = endRect.top <= 0;

	if (hasPassedStart && !hasPassedEnd) {
		toast.classList.add('--show');
	} else {
		toast.classList.remove('--show');
	}
});


function scrollToTopThenReload(element) {
	event.preventDefault();

	if ('scrollRestoration' in history) {
		history.scrollRestoration = 'manual';
	}

	window.scrollTo({ top: 0, behavior: 'smooth' });

	setTimeout(() => {
		window.location.href = element.href;
	}, 700);
}
///////////////////////////////// STICKY BANNER ///////////////////////////////////

//window.addEventListener('load',function() {
	var bn 	= gi('js-banner-sticky'),
		bcz	= gi('sticky-ads-button')
		bs	= 'banner--sticky'
		bss	= 'sticky-stop'
	
	if(!!bn) {
		var	bnbn	= gc('.banner1', bn)
			//bnbnh	= bnbn.clientHeight
		
		if(!!bcz) {
			bcz.addEventListener('click', function(e){
				e.preventDefault();
				bn.classList.add(bss);
			});
		}
		//setTimeout(function(){
		//	bn.style.height = bnbnh+'px';
		//}, 2000);

		window.addEventListener('scroll',function() {
			var scrollPos = window.pageYOffset;
			var	pbn	= gc('.pushdown-banner', document)
			var hld = gc('.banner-sticky-holder', document);
			var bnt = bn.getBoundingClientRect().top+scrollPos
			// console.log(pbn)
			if(!!hld) {
				var ps = hld.getBoundingClientRect().top+scrollPos;
				// console.log(bnt)
				// console.log(ps)
				// console.log(scrollPos)
			} else {
				var ps = 800;
			} 
			var bnH = bn.clientHeight
			var bts = ps-(bnt-(!!pbn?(pbn.clientHeight-bnH):-bnH))
			// console.log(bts)
			if(scrollPos > bts) {
				bn.classList.add(bs);
			} else {
				bn.classList.remove(bs);
				// if(scrollPos > 180) {
				// 	bn.classList.remove(bss);
				// }
			}
		}, false);
	}
//});

let ht = document.getElementById('sticky-ads-close');
let ha = document.getElementById('sticky-mobile-r');

if(!!ht) {
    ht.addEventListener('click', function(e){
        if(!!ha) {
            e.preventDefault();
            ha.style.display='none';
            return false;
        }
    });
}

// new
let nq = document.getElementById('newhorad');
if(!!nq) {
    let nh = nq.getElementsByTagName('button')[0];
    if(!!nh) {
        nh.addEventListener('click', function(e){
            if(!!nq) {
                e.preventDefault();
                nq.classList.toggle('-hide')
                return false;
            }
        });
    }
}

//////////////////////////////////// SCROLL HEADLINE ////////////////////////////////////
function isElementInViewport(el) {
	var rect = el.getBoundingClientRect();
	return (
		rect.top >= 0 &&
		rect.left >= 0 &&
		rect.bottom <= (window.innerHeight || document. documentElement.clientHeight) &&
		rect.right <= (window.innerWidth || document. documentElement.clientWidth)
	);
}

function getIndex(el) {
	var p = el.className;
	var res = p.split(" ");
	var ix = res[1];
	return ix;
}

var ss 			= gc('.scroll', document);
if(!!ss) {
	var	slideItemm	= '.slideshow';
	var itm 		= ss.querySelectorAll(slideItemm);
	
	ss.addEventListener('scroll',function() {
		itm.forEach(function(el) {
			var sss = isElementInViewport(el);
			if(sss) {
				el.classList.add('active');

				var ix = getIndex(el)
				var lk = document.querySelectorAll(".dot > .item"+ix)[0];
				lk.classList.add('active');
				// console.log(ix);
				// console.log(lk);
			} else {
				el.classList.remove('active');
				
				var ix = getIndex(el)
				var lk = document.querySelectorAll(".dot > .item"+ix)[0];
				lk.classList.remove('active');
			}
		});
	}, false);
}

/////////////////////////////// AVATAR BG COLOR ///////////////////////////////////
function strToHSL(str) {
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
function applyHSL(el, txt) {
	el.style.backgroundColor = strToHSL(txt);
}

// apply it!
window.addEventListener('load',function() {
    let dAva = document.querySelectorAll('[data-avatar=bg]');
    if(!!dAva) {
        for(var i=0;i<dAva.length;i++) {
            //console.log(dAva[i]);
            var t = dAva[i].getAttribute('data-init');
            if(!!t) {
                applyHSL(dAva[i], t);
            }
        }
    }
});

// avatar progress
let avaCircle = document.querySelector('[data-sso-progress]') 
if(avaCircle) {
		let av = document.querySelectorAll('.kgid-profile-avatar');
		if(av && avaCircle.dataset.ssoProgress < 100) {
				av.forEach(function(item){
						item.classList.add('-circle')
						item.style.setProperty("--cl-prgss", (avaCircle.dataset.ssoProgress * 3.6)+'deg');
						//item.style.background = `conic-gradient(rgba(21, 131, 204, 1) ${avaCircle.dataset.ssoProgress * 3.6}deg, rgba(39, 39, 39, 1) 0deg)`;
				})
		}
}

//////////////////////////////////// MODAL ////////////////////////////////////
function animateReactionModalIn(modal) {
	if (!modal || !modal.classList.contains('--slideUp')) return;
	modal.classList.remove('hide');
	requestAnimationFrame(function () {
		void modal.offsetWidth;
		setTimeout(function () {
			modal.classList.add('show');
		}, 20);
	});
}

function animateReactionModalOut(modal, done) {
	if (!modal || !modal.classList.contains('--slideUp')) {
		if (typeof done === 'function') done();
		return;
	}

	modal.classList.remove('show');

	let finished = false;
	const cleanup = () => {
		if (finished) return;
		finished = true;
		if (typeof done === 'function') done();
	};

	modal.addEventListener('transitionend', cleanup, { once: true });
	setTimeout(cleanup, 500);
}

function closeModal() {
	let mdl = document.getElementById('kcm-modals');
	if (!!mdl) {
		if (mdl.dataset.modalIgnoreOpeningClick === 'true') return;
		let fc = mdl.querySelector('.modals__content') || mdl.firstElementChild;
		let activeModal = fc.querySelector('.modalContent');
		let closeVersion = mdl.dataset.modalVersion || '0';
		let finishClose = function () {
			if ((mdl.dataset.modalVersion || '0') !== closeVersion) return;
			if (activeModal && activeModal.parentNode !== fc) return;
			if (activeModal && fc.querySelector('.modalContent') !== activeModal) return;
			document.body.classList.remove('modals', '--modalsComment', 'modals_sc', 'w-overlay');
			while (fc.firstChild) {
				fc.removeChild(fc.firstChild);
			}
		};
		animateReactionModalOut(activeModal, finishClose);
	}
}

function clearModalsContent(el) {
	while (el.firstChild) {
		el.removeChild(el.firstChild);
	}
}

(function patchLegacyModalHelpers() {
	function getModalRoot() {
		return document.getElementById('kcm-modals');
	}

	function armOpeningGuard() {
		let mdl = getModalRoot();
		if (!mdl) return;

		mdl.dataset.modalIgnoreOpeningClick = 'true';
		setTimeout(function () {
			delete mdl.dataset.modalIgnoreOpeningClick;
		}, 300);
	}

	function patch() {
		if (typeof window.modalOpen === 'function' && !window.modalOpen.__guarded) {
			const originalModalOpen = window.modalOpen;

			window.modalOpen = function () {
				if (window.event && typeof window.event.stopPropagation === 'function') {
					window.event.stopPropagation();
				}

				armOpeningGuard();
				return originalModalOpen.apply(this, arguments);
			};
			window.modalOpen.__guarded = true;
		}

		if (typeof window.dismissModals === 'function' && !window.dismissModals.__guarded) {
			const originalDismissModals = window.dismissModals;

			window.dismissModals = function () {
				let mdl = getModalRoot();
				if (mdl && mdl.dataset.modalIgnoreOpeningClick === 'true') return;

				return originalDismissModals.apply(this, arguments);
			};
			window.dismissModals.__guarded = true;
		}
	}

	patch();
	document.addEventListener('DOMContentLoaded', patch);
})();

function openModal(el) {
	let active = 'modals'
	let tar = document.querySelector('[data-modal-target=' + el + ']')
	let mdl = document.getElementById('kcm-modals');
	if (!!mdl) {
		if (!tar) {
			console.log('unknown modal target');
			return;
		}
		mdl.dataset.modalIgnoreOpeningClick = 'true';
		mdl.dataset.modalVersion = String((parseInt(mdl.dataset.modalVersion || '0', 10) || 0) + 1);
		setTimeout(function () {
			delete mdl.dataset.modalIgnoreOpeningClick;
		}, 400);
		let fc = mdl.querySelector('.modals__content') || mdl.firstElementChild;
		clearModalsContent(fc);

		document.body.classList.add(active);
		let ox = tar.cloneNode(true);
		fc.appendChild(ox);
		if (typeof window.syncFormInputV2 === 'function') {
			window.syncFormInputV2(ox);
		}
		animateReactionModalIn(ox);

		if (!mdl.dataset.modalBound) {
			mdl.addEventListener('click', function (e) {
				if (mdl.dataset.modalIgnoreOpeningClick === 'true') {
					return;
				}
				let dismissButton = e.target.closest('[data-modal-button=dismiss]');
				let shareButton = e.target.closest('.socmedButton');
				let copyButton = e.target.closest('[data-form=copyLinkUrl]');
				let shareModal = e.target.closest('.modalContent[data-modal-target="reaction-share"]');

				if (dismissButton) {
					if (dismissButton.closest('.modalContent[data-modal-target="reaction-share"]') && typeof reactionOpenShareFollowup === 'function') {
						reactionOpenShareFollowup();
						return;
					}

					closeModal();
					return;
				}

				var closable = mdl.querySelector('.modalContent[data-modal-close="outside"]');
				if (closable && !e.target.closest('.modalContent')) {
					closeModal();
				}

				if (copyButton && typeof copyLink === 'function') {
					e.preventDefault()
					copyLink('copyLinkUrl', e)
					return;
				}

				if (shareButton && shareModal && typeof reactionOpenShareFollowup === 'function') {
					//e.preventDefault();
					console.log('ini share button nya');
					reactionOpenShareFollowup();
				}
			});
			mdl.dataset.modalBound = 'true';
		}
	} else {
		console.log('template modals not found');
		return;
	}

	let ss = mdl.querySelector('.modalScroll');
	if (!!ss && typeof getIndex === 'function') {
		ss.addEventListener('scroll', function () {
			var hlitem = ss.querySelectorAll('.slideshow'),
				hlwidth = hlitem[0].offsetWidth;
			initleft = hlwidth;
			hlitem.forEach(function (el) {
				const observer = new window.IntersectionObserver(([entry]) => {
					if (entry.isIntersecting) {
						el.classList.add('active');
						var ix = getIndex(el)
						var lk = mdl.querySelectorAll(".dot > .item" + ix)[0];
						lk.classList.add('active');
						return
					}
					el.classList.remove('active');

					var ix = getIndex(el)
					var lk = mdl.querySelectorAll(".dot > .item" + ix)[0];
					if (!!lk) {
						lk.classList.remove('active');
					}
				}, {
					root: null,
					threshold: 0.1,
				})
				observer.observe(el);
			});
		}, false);
	}
}

// .modalBody-inner baru jadi area scroll (is-scroll, lihat _modal.scss) kalau isinya melebihi tingginya.
// Pasangan: js/desktop/partials/modal-scroll.js — jaga isinya tetap sama.
(function () {
    const ro = new ResizeObserver(entries => entries.forEach(({ target }) => {
        const inner = target.closest('.modalBody-inner');
        inner.classList.toggle('is-scroll', inner.scrollHeight - inner.clientHeight > 1);
    }));
    const watch = root => root.querySelectorAll('.modalBody-inner, .modalBody-inner > *').forEach(el => ro.observe(el));

    watch(document);
    // modal di-clone ke #kcm-modals saat dibuka / isinya diganti lewat JS
    new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && watch(n.parentElement || n))))
        .observe(document.body, { childList: true, subtree: true });
})();

////////////////////////////////// REACTION ////////////////////////////////////
function reactionShare(el) {
	openModal(el)
}

function reactionGetShareFollowupTarget() {
	let searchParams = new URLSearchParams(window.location.search);
	let campaign = searchParams.get('utm_campaign');
	return campaign ? 'reaction-share-campaign' : 'reaction-share-thanks';
}

function reactionOpenShareFollowup() {
	closeModal();
	console.log('open share followup');
	openModal(reactionGetShareFollowupTarget());
}

function reactionAutoOpenCampaignModal() {
	let searchParams = new URLSearchParams(window.location.search);
	let campaign = searchParams.get('utm_campaign');
	if (campaign !== 'traffic_share' || window.__reactionCampaignAutoOpened) {
		return;
	}

	let target = document.querySelector('[data-modal-target="reaction-share-campaign"]');
	if (!target) {
		return;
	}

	window.__reactionCampaignAutoOpened = true;
	openModal('reaction-share-campaign');
}

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', reactionAutoOpenCampaignModal, { once: true });
} else {
	setTimeout(reactionAutoOpenCampaignModal, 0);
}

function copyLink(id, e) {
    let cTxt = document.getElementById(id);
	let trigger = e && e.target ? e.target : e;
  
    cTxt.select();
    cTxt.setSelectionRange(0, 99999); 
  
    navigator.clipboard.writeText(cTxt.value);

	if (trigger && trigger.classList) {
		trigger.classList.add('-tooltip');
	}
	
	setTimeout(function(){
		if (trigger && trigger.classList) {
			trigger.classList.remove('-tooltip');
		}
	}, 1500);
}

// toast
function reactionToast(msg, link) {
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
				tsk.innerHTML = reactionIsGo() ? 'View' : 'Lihat'
				tsk.href = link
			} else {
				sec = 15 // 3 sec
				tsk.innerHTML = reactionIsGo() ? 'View' : 'Oke'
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
		reactionAutoDismiss(ts, sec)
	}
}

// Halaman GO (English): teks toast like/bookmark diganti versi English.
function reactionIsGo() {
	return document.body.dataset.page === 'go'
}

function reactionLike(msg, msgdel, link) {
	const likes = document.querySelectorAll('.buttonLike');
	for (const like of likes) {
		if (like.classList.contains('-active')) {
			like.classList.remove('-active')
			if(msgdel) {
				reactionToast(reactionIsGo() ? 'Removed from liked articles' : msgdel);
			}
		} else {
			like.classList.add('-active')
			const icos = document.querySelectorAll('.icoLike');
			for (const ico of icos) {
				ico.classList.add('animate', 'animateheadshake')
			}
			reactionToast(reactionIsGo() ? 'Added to liked articles' : msg, link);
		}
	}
	const dlikes = document.querySelectorAll('.buttonDislike');
	for (const dlike of dlikes) {
		dlike.classList.remove('-active')
	}
}

function reactionDislike(msg, link) {
	const dlikes = document.querySelectorAll('.buttonDislike');
	for (const dlike of dlikes) {
		if (dlike.classList.contains('-active')) {
			dlike.classList.remove('-active')
		} else {
			dlike.classList.add('-active')
			const ariaLabel = dlike.getAttribute('aria-label');
			if(ariaLabel == 'Feedback') {
				reactionToast(msg);
			}
		}
	}
	const likes = document.querySelectorAll('.buttonLike');
	for (const like of likes) {
		if (like.classList.contains('-active')) {
			reactionToast(msg, link);
		}
		like.classList.remove('-active')
	}
	const icos = document.querySelectorAll('.icoLike');
	for (const ico of icos) {
		ico.classList.remove('animate', 'animateheadshake')
	}
}


function reactionBookmark(msg, msgdel, link, elem) {
	if (elem.classList.contains('-active')) {
		reactionToast(reactionIsGo() ? 'Removed from saved articles' : msgdel);
	} else {
		reactionToast(reactionIsGo() ? 'Added to saved articles' : msg, link);
	}
    let prRead = 'reactionList'
    let prEl = elem.parentElement
    let bmarks
    // tombol di luar .reactionList (mis. bar chapter novel) ikut tersinkron lewat [data-reaction-sync]
    let reactionSync = '.' + prRead + ' .buttonBookmark, .buttonBookmark[data-reaction-sync]'
    if ((" " + prEl.className + " ").replace(/[\n\t]/g, " ").indexOf(prRead) > -1 || elem.hasAttribute('data-reaction-sync')) {
        console.log(prEl)
        bmarks = document.querySelectorAll(reactionSync);
    } else {
        bmarks = prEl.querySelectorAll('.buttonBookmark');
    }
	for (let bmark of bmarks) {
		bmark.classList.toggle('-active')
	}
}

function reactionAutoDismiss(el, sec) {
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

function reactionDelay(el, sec) {
	let i = 1000 * sec

    setTimeout(function() {
        openModal(el);

        let mdl = document.getElementById('kcm-modals');

        if (!!mdl) {
            // Redundant listener removed as it's handled by global delegates
            /*
            mdl.addEventListener('click', function (e) {
                if (e.target.matches('[data-modal-button=dismiss-this]')) {
                    e.target.closest('.modalContent').remove();
                }
            });
            */
        } else {
            console.log('template modals not found');
            return;
        }
    }, i)
}

//popup setting article
function reactionMeatball(el) {
	elem = el.nextElementSibling;
	elemActive = elem.classList.contains('-active');

	//hide other popup
	hideMeatball()
	if (elemActive == false) {
		elem.classList.toggle('-active');
	}
}
//hide popup setting article
function hideMeatball() {
	var pop = document.querySelectorAll('.listPop');
	pop.forEach((item) => {
		item.classList.remove('-active');
	})
}

//stop showing recommendation article/ tidak tertarik
function hideThisArt(el) {
	elem = el.parentElement.parentElement.parentElement.querySelector('.wSpec-stop');

	elem.classList.add('-active');
}
//show recommendation article/ tertarik
function showThisArt(el) {
	elem = el.parentElement;

	elem.classList.remove('-active');
}

//tab article index
function openTab(evt, cityName) {
	var i, tabCont, tabBtn, tabContStand, tabBtnStand;

	tabCont = document.getElementsByClassName("listCol");
	if(!!tabCont) {
		for (i = 0; i < tabCont.length; i++) {
			tabCont[i].style.display = "none";
		}
	}

	tabContStand = document.getElementsByClassName("standing-side-item");
	if(!!tabContStand) {
		for (i = 0; i < tabContStand.length; i++) {
			tabContStand[i].style.display = "none";
		}
	}

	tabBtn = document.getElementsByClassName("listTab__menu");
	if(!!tabBtn) {
		for (i = 0; i < tabBtn.length; i++) {
			tabBtn[i].className = tabBtn[i].className.replace(" -active", "");
		}
	}
	
	tabBtnStand = document.getElementsByClassName("standing-menu-item");
	if(!!tabBtnStand) {
		for (i = 0; i < tabBtnStand.length; i++) {
			tabBtnStand[i].className = tabBtnStand[i].className.replace(" active", "");
		}
	}
	
	document.getElementById(cityName).style.display = "block";

	if(!!tabCont) {
		evt.currentTarget.className += " -active";
	}

	if(!!tabContStand) {
		evt.currentTarget.className += " active";
	}
}

// toggle dropdown
document.addEventListener("click", function(e){
	// console.log(e.target)
	let dx = document.querySelectorAll('[data-dropdown]')
	if(dx) {
			dx.forEach(function(el){
					if(el.contains(e.target)) {
							// console.log(el)
							el.parentElement.classList.toggle('-active')
					} else {
							el.parentElement.classList.remove('-active')
					}
			})
	}
})
// let tdd = document.querySelectorAll('[data-dropdown]')
// if(!!tdd) {
// 	tdd.forEach((el) => {
// 		el.addEventListener('click', function(){
// 			el.parentElement.classList.toggle('-active')
// 		})
// 		document.addEventListener("click", function(e){
// 			// console.log(e.target)
// 			if(el.contains(e.target)) {
// 				// console.log(tdd)
// 			} else {
// 				el.parentElement.classList.remove('-active')
// 			}
// 		});
// 	});
// }


function toggleOthers(e) {
    var ls = e.nextElementSibling;
    var lq = document.querySelectorAll('.cReport__other');
    //console.log(lq);
    lq.forEach(function(item){
        item.classList.remove('show');
    });
    if(!!ls) {
        ls.classList.add('show');
        ls.children[0].focus();
        //console.log(ls.children);
    }
}



function getTopModal(container) {
  const list = container.querySelectorAll('.modalContent');
  return list.length ? list[list.length - 1] : null; // terakhir = paling atas
}

function isTopModal(modal) {
  const container = modal.closest('.modals__content');
  return getTopModal(container) === modal;
}


function closeModalOne(modalEl) {
  if (!modalEl) return;
  const container = modalEl.closest('.modals__content');
  if (!container) return;
  const returnModalTarget = modalEl.getAttribute('data-return-modal');
  let didCleanup = false;

  // sticker modal ditutup → form komentar tidak lagi focus
  if (modalEl.classList.contains('commentStickerModal')) {
    const active = document.activeElement;
    if (active && active.matches('.commentTextarea')) active.blur();
    document.querySelectorAll('.commentForm.--focus, .commentForm-box.--focus').forEach(function (el) {
      el.classList.remove('--focus');
    });
  }

  // anim slide-down
  modalEl.classList.remove('show');
  modalEl.classList.add('hide');

  const cleanup = () => {
    if (didCleanup) return;
    didCleanup = true;

    modalEl.remove();

    // clean class body
    const remaining = container.querySelectorAll('.modalContent');
    if (remaining.length === 0) {
      document.body.classList.remove('modals','--modalsComment','modals_sc','w-overlay');
    }

    if (returnModalTarget) {
      reactionGift(returnModalTarget);
    }
  };

  modalEl.addEventListener('transitionend', cleanup, { once: true });
  setTimeout(cleanup, 700); // fallback
}


function bindModalDelegatesOnce() {
	const mdl = document.getElementById('kcm-modals');
	if (!mdl || mdl._boundCloseOnce) return;

	const container = mdl.querySelector('.modals__content');

	mdl.addEventListener('click', function (e) {
		if (mdl.dataset.modalIgnoreOpeningClick === 'true') return;

		const btn = e.target.closest(
		'[data-modal-button="dismiss-this"],' +
		'[data-modal-button="dismiss"],' +
		'[data-modal-button="dismiss-slideDown"],' +
		'.modalDismiss,.modalDismiss-this'
		);
		if (!btn) return;

		const m = btn.closest('.modalContent');
		if (!m) return;

		closeModalOne(m);
	});

	// klik overlay
	mdl.addEventListener('click', function (e) {
		if (mdl.dataset.modalIgnoreOpeningClick === 'true') return;
		if (e.target !== mdl) return;
		const top = getTopModal(container);
		if (top && top.getAttribute('data-modal-close') === 'outside') closeModalOne(top);
	});

	mdl._boundCloseOnce = true;
}


	function attachSwipeToClose(modal, opts = {}) {
		const THRESHOLD   = opts.threshold   ?? 80;   // px min
		const MAX_FADE    = opts.maxFade     ?? 0.5;  // opacity minimum
		const HEADER_ONLY = opts.headerOnly  ?? true; // default: header only

		const scrollArea = modal.querySelector('.modalBody') || modal;
		const startEl = HEADER_ONLY ? modal.querySelector('.modalHeader') || modal : modal;

		let startY = 0, curY = 0, dragging = false, moved = false;

		const getY = (e) => (e.touches ? e.touches[0].clientY : e.clientY);

		const onStart = (e) => {
			// hanya top-most swipe
			if (!isTopModal(modal)) return;

			if (scrollArea.scrollTop > 0) return;

			dragging = true; moved = false;
			startY = getY(e); curY = startY;

			// disable transition & text selection saat drag
			modal.style.transition = 'none';
			document.body.style.userSelect = 'none';
		};

		const onMove = (e) => {
			if (!dragging) return;
			curY = getY(e);
			const diff = curY - startY;
			if (diff <= 0) return;

			moved = true;
			modal.style.transform = `translateY(${diff}px)`;
			modal.style.opacity = String(Math.max(1 - diff / 200, MAX_FADE));

			e.preventDefault?.();
		};

		const onEnd = () => {
			if (!dragging) return;
			dragging = false;

			document.body.style.userSelect = '';
			const diff = curY - startY;

			modal.style.transition = 'transform .35s ease, opacity .35s ease';

			if (moved && diff > THRESHOLD) {
			// Close slide-down
			modal.classList.remove('show');
			modal.classList.add('hide');
			modal.style.transform = 'translateY(100%)';
			modal.style.opacity = '0';

			const removeAfter = () => {
				window.removeEventListener('mousemove', onMove);
				window.removeEventListener('mouseup', onEnd);
				startEl.removeEventListener('touchstart', onStart);
				modal.removeEventListener('touchmove', onMoveWrapped);
				modal.removeEventListener('touchend', onEnd);

				closeModalOne(modal);
			};
			modal.addEventListener('transitionend', removeAfter, { once: true });
			setTimeout(removeAfter, 600); // fallback
			} else {
			modal.style.transform = '';
			modal.style.opacity = '';
			}
		};

		const onMoveWrapped = (e) => onMove(e);

		// Touch (start HEADER_ONLY)
		startEl.addEventListener('touchstart', onStart, { passive: true });
		// Move/end
		modal.addEventListener('touchmove', onMoveWrapped, { passive: false });
		modal.addEventListener('touchend', onEnd, { passive: true });

		// Mouse (desktop)
		startEl.addEventListener('mousedown', onStart);
		window.addEventListener('mousemove', onMove);
		window.addEventListener('mouseup', onEnd);
	}

	function reactionQuestion(el) {
		bindModalDelegatesOnce();

		if (!document.body.classList.contains('modals')) {
			document.body.classList.add('modals');
		}

		const mdl = document.getElementById('kcm-modals');
		if (!mdl) { console.log('template modals not found'); return; }

		const container = mdl.querySelector('.modals__content');
		if (!container) { console.log('modals__content not found'); return; }

		const tar = document.querySelector('[data-modal-target="' + el + '"]');
		if (!tar) { console.log('unknown modal target:', el); return; }

		container.querySelectorAll('[data-modal-target="modal-gift"]').forEach(n => n.remove());

		// clone & append
		const clone = tar.cloneNode(true);
		if (!clone.classList.contains('modalContent')) clone.classList.add('modalContent');
		clone.classList.remove('show','hide');
		container.appendChild(clone);
		if (typeof window.syncFormInputV2 === 'function') {
			window.syncFormInputV2(clone);
		}

		// swipe-down: header only
		attachSwipeToClose(clone, { threshold: 80, maxFade: 0.5, headerOnly: true });

		// trigger slide-up
		requestAnimationFrame(() => {
			void clone.offsetWidth; // force reflow
			setTimeout(() => clone.classList.add('show'), 150);
		});
	}

	function reactionGift(el) {
		bindModalDelegatesOnce();

		const mdl = document.getElementById('kcm-modals');
		if (!mdl) { console.log('template modals not found'); return; }

		const container = mdl.querySelector('.modals__content');
		if (!container) { console.log('modals__content not found'); return; }

		const tar = document.querySelector('[data-modal-target="' + el + '"]');
		if (!tar) { console.log('unknown modal target:', el); return; }

		mdl.dataset.modalIgnoreOpeningClick = 'true';
		mdl.dataset.modalVersion = String((parseInt(mdl.dataset.modalVersion || '0', 10) || 0) + 1);
		setTimeout(function () {
			delete mdl.dataset.modalIgnoreOpeningClick;
		}, 400);

		while (container.firstChild) {
			container.removeChild(container.firstChild);
		}

		if (!document.body.classList.contains('modals')) {
			document.body.classList.add('modals');
		}

		const clone = tar.cloneNode(true);
		if (!clone.classList.contains('modalContent')) clone.classList.add('modalContent');
		clone.classList.remove('show', 'hide');
		container.appendChild(clone);
		if (typeof window.syncFormInputV2 === 'function') {
			window.syncFormInputV2(clone);
		}

		attachSwipeToClose(clone, { threshold: 80, maxFade: 0.5, headerOnly: true });

		requestAnimationFrame(() => {
			void clone.offsetWidth;
			setTimeout(() => clone.classList.add('show'), 200);
		});
	}




// Helper
function onReady(fn) {
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", fn, { once: true });
    } else {
        fn();
    }
}

function initIcoBaseGif(root = document) {
    root.querySelectorAll('.icoBase[data-gif]').forEach(el => {
        const lightGif = el.dataset.gif;
        const darkGif  = el.dataset.gifDark;

        if (!lightGif && !darkGif) return;

        if (lightGif) {
            el.style.setProperty('--gif-url', `url('${lightGif}')`);
        }

        if (darkGif) {
            el.style.setProperty('--gif-url-dark', `url('${darkGif}')`);
        }
    });
}

function initReactionBottom(root = document) {
    const container = root.getElementById
        ? root.getElementById("reaction-bottom")
        : document.getElementById("reaction-bottom");

    if (!container) return;

    const box = container.querySelector(".reaction.-bottom.--new");
    if (!box) return;

    const icon = box.querySelector(".icoGift");
    if (!icon) return;

    const lightGif = icon.dataset.gif?.trim();
    const darkGif  = icon.dataset.gifDark?.trim();

    const hasGif = Boolean(lightGif || darkGif);

    if (icon.dataset.reactionInit === "1") return;
    icon.dataset.reactionInit = "1";
    container.classList.add("js-reaction-init");

    let hasPlayed = false;

    function isDarkTheme() {
        const body = document.body;

        if (body.classList.contains("theme-dark")) return true;
        if (body.classList.contains("theme-light")) return false;

        if (window.matchMedia) {
            return window.matchMedia("(prefers-color-scheme: dark)").matches;
        }

        return false;
    }

    function getGifUrl(restart = false) {
        let base = isDarkTheme() ? (darkGif || lightGif) : lightGif;
        if (!base) return "";
        if (restart) base += `?t=${Date.now()}`;
        return base;
    }

    function triggerOnscreenOnce() {
        if (hasPlayed) return;

        if (hasGif) {
            const url = getGifUrl(true);
            if (url) {
                icon.style.backgroundImage = `url("${url}")`;
            }
        }

        container.classList.add("--onscreen");
        box.classList.add("--onscreen");
        icon.classList.add("gif-played");
        hasPlayed = true;
    }

    function updateGifAfterThemeChange() {
        if (!hasPlayed) return;

        if (hasGif) {
            const url = getGifUrl(false);
            if (url) {
                icon.style.backgroundImage = `url("${url}")`;
            }
        }

        if (hasGif) {
            if (isDarkTheme()) {
                icon.classList.add("gif-dark");
                icon.classList.remove("gif-light");
            } else {
                icon.classList.add("gif-light");
                icon.classList.remove("gif-dark");
            }
        }
    }

    // === Intersection Observer ===
    const io = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                triggerOnscreenOnce();
                obs.unobserve(entry.target);
            });
        },
        { threshold: 0.05 }
    );

    io.observe(container);

    // Cek kalau sudah onscreen sejak awal
    const rect = container.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < vh && rect.bottom > 0) {
        triggerOnscreenOnce();
        io.unobserve(container);
    }

    new MutationObserver(() => {
        updateGifAfterThemeChange();
    }).observe(document.body, { attributes: true, attributeFilter: ["class"] });

    if (window.matchMedia) {
        const mq = window.matchMedia("(prefers-color-scheme: dark)");
        const reloadIconTheme = () => updateGifAfterThemeChange();

        if (mq.addEventListener) mq.addEventListener("change", reloadIconTheme);
        else if (mq.addListener) mq.addListener(reloadIconTheme);
    }
}

// Nunggu elemen + isi di-inject dulu
function watchReactionBottom() {
    const tryInit = () => initReactionBottom(document);

    tryInit();

    const mo = new MutationObserver(() => {
        tryInit();
        const icon = document.querySelector(
            "#reaction-bottom .reaction.-bottom.--new .icoGift"
        );
        if (icon && icon.dataset.reactionInit === "1") {
            mo.disconnect();
        }
    });

    mo.observe(document.body, {
        childList: true,
        subtree: true,
    });
}

// onReady(() => {
//     initIcoBaseGif(document);
//     watchReactionBottom();
// });

// optional buat dipanggil manual setelah AJAX
// window.initIcoBaseGif     = initIcoBaseGif;
// window.initReactionBottom = initReactionBottom;
window.reactionGift       = reactionGift;
window.reactionQuestion   = reactionQuestion;
window.reactionShare      = reactionShare;
window.reactionLike       = reactionLike;
window.reactionDislike    = reactionDislike;
window.reactionBookmark   = reactionBookmark;
window.copyLink           = copyLink;
window.openTab            = openTab;
window.reactionMeatball   = reactionMeatball;
window.hideThisArt        = hideThisArt;
window.showThisArt        = showThisArt;
window.toggleOthers       = toggleOthers;

////////////////////////////////////// TABS ///////////////////////////////////////
////////////////////////////////////// TABS ///////////////////////////////////////
document.addEventListener('click', function(e) {
    const trigger = e.target.closest('[data-tab="menu"] a, [data-tab="menu"] button');
    if (!trigger) return;

    e.preventDefault();

    const targetId = trigger.getAttribute('data-href');
    if (!targetId) return;

    const menu = trigger.closest('[data-tab="menu"]');
    if (!menu) return;

    // cari scope terdekat, prioritas modal content
    const scope =
        trigger.closest('.modalContent') ||
        trigger.closest('[data-tab-scope]') ||
        menu.parentElement ||
        document;

    const menuItems = menu.querySelectorAll('a, button');
    menuItems.forEach(item => {
        item.classList.remove('--active');
    });
    trigger.classList.add('--active');

    const panels = scope.querySelectorAll('[data-tab="content"]');
    panels.forEach(panel => {
        panel.classList.remove('--active');
    });

    const target = scope.querySelector(`#${targetId}`);
    if (target) {
        target.classList.add('--active');
    }

    const zz = trigger.clientWidth;
    const aw = trigger.getBoundingClientRect().x;
    const skj = aw - (zz / 2) + 12;

    if (typeof trigger.parentElement.scroll === 'function') {
        trigger.parentElement.scroll({
            left: skj > 0 ? skj : 0,
            top: 0,
            behavior: 'smooth'
        });
    }
});

// tab aiml
var aitb = document.querySelectorAll('[data-aiml="tabmenu"]');
var aitc = document.querySelectorAll('[data-aiml="tabcontent"]');
if(!!aitb && !!aitc) {
    aitb.forEach(function(item){
        item.addEventListener('click', function(e){

            // menu
            e.preventDefault()
            for(var j=0;j<aitb.length;j++) {
                aitb[j].classList.remove('-active');
            }
            item.classList.add('-active');

            // content
            aitc.forEach(function(item2){
                item2.classList.add('aiml-hide')
                let trs = item.getAttribute('data-href')
                console.log(trs)
                if(item2.classList.contains(trs)) {
                    item2.classList.remove('aiml-hide')   
                }
            })
        })
    })
}

////////////////////////////////// COOKIES FUNC ///////////////////////////////////
/// kukis
function c_Set(cname, cvalue, exdays, exhours) {
    var d = new Date();
    d.setTime(d.getTime() + (exdays*exhours*60*60*1000));
    var expires = "expires=" + d.toGMTString();
    document.cookie = cname + "=" + cvalue + ";" + expires + "; path=/; domain=kompas.com; SameSite=None; Secure"; // live setting
    // document.cookie = cname + "=" + cvalue + ";" + expires + "; path=/; SameSite=None;"; // dummy setting
    // document.cookie = cname + "=" + cvalue + ";" + expires + "; path=/;"; // localhost setting
    //console.log(expires)
}
function c_get(cname) {
    var name = cname + "=";
    var decodedCookie = decodeURIComponent(document.cookie);
    var ca = decodedCookie.split(';');
    for(var i = 0; i < ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0) == ' ') {
            c = c.substring(1);
        }
        if (c.indexOf(name) == 0) {
            return c.substring(name.length, c.length);
        }
    }
    return "";
}
function c_Check(cname) {
    var c = c_get(cname);
    if (c != "") {
        return true
    } else {
		//console.log('f'+cname+c)
        return false
    }
}

////////////////////////////////// SMART BANNER NEW ///////////////////////////////////
let getUA = navigator.userAgent;

function cekUserAgent(ua) {
    let ratingBanner = document.querySelector('.newBanner-rating');
    // let android = new RegExp(/(android|webos|palm\sos|qnx|bada|rim\stablet\sos|meego|sailfish|contiki)[\/\s-]?([\w\.]*)/i);		
    let ios = new RegExp(/ip[honead]{2,4}(?:.*os\s([\w]+)\slike\smac|;\sopera)/i);

    if(!!ratingBanner) {
        if(ios.exec(ua) !== null) {
            return ratingBanner.innerHTML = 
            `   <span class="newBanner-rating-title">App Store</span>
                <span class="newBanner-rating-star -ios"></span>
                <span class="newBanner-rating-title">4.2</span>
            `;
        } else {
            return ratingBanner.innerHTML = `
                <span class="newBanner-rating-title">Play Store</span>
                <span class="newBanner-rating-star -android"></span>
                <span class="newBanner-rating-title">4.5</span>
            `;
        }
    }
}

cekUserAgent(getUA);
//////////////////////////////////// FORM DROPDOWN ////////////////////////////////////
function initFormDropdown() {
    function getDropdowns() {
        return document.querySelectorAll('[data-form-dropdown]');
    }

    function isNavigableOption(option) {
        if (!option || option.tagName !== 'A') return false;

        var href = option.getAttribute('href');
        if (!href || href === '#') return false;
        if (href.indexOf('javascript:') === 0) return false;

        return true;
    }

    function isLockedOption(option) {
        if (!option || option.tagName !== 'A') return false;

        var href = option.getAttribute('href');
        if (href && href.indexOf('javascript:') === 0 && option.hasAttribute('onclick')) return true;

        return false;
    }

    function syncOptionLabel(option, dropdown) {
        if (!option) return;

        var label = option.textContent.trim();
        var value = dropdown && dropdown.querySelector('[data-form-dropdown-value]');

        if (value) {
            value.textContent = label;
        }

        if (window.activeFilterTrigger) {
            var triggerValue = window.activeFilterTrigger.querySelector('[data-form-dropdown-value], .formDropdown-value');
            if (triggerValue) {
                triggerValue.textContent = label;
            }
        }
    }

    function closeDropdown(dropdown) {
        if (!dropdown) return;
        dropdown.open = false;
    }

    function closeOthers(current) {
        getDropdowns().forEach(function(dropdown) {
            if (dropdown !== current) {
                closeDropdown(dropdown);
            }
        });
    }

    function resetSearch(dropdown) {
        if (!dropdown) return;

        var searchInput = dropdown.querySelector('[data-form-dropdown-search]');
        if (searchInput) {
            searchInput.value = '';
        }

        dropdown.querySelectorAll('[data-form-dropdown-option]').forEach(function(option) {
            option.style.display = '';
        });
    }

    function filterOptions(dropdown, keyword) {
        if (!dropdown) return;

        var normalizedKeyword = (keyword || '').trim().toLowerCase();

        dropdown.querySelectorAll('[data-form-dropdown-option]').forEach(function(option) {
            var optionText = option.textContent.trim().toLowerCase();

            if (option.hasAttribute('data-form-dropdown-default')) {
                option.style.display = '';
                return;
            }

            option.style.display = normalizedKeyword !== '' && optionText.indexOf(normalizedKeyword) === -1 ? 'none' : '';
        });
    }

    document.addEventListener('input', function(event) {
        if (!event.target.matches('[data-form-dropdown-search]')) return;
        filterOptions(event.target.closest('[data-form-dropdown]'), event.target.value);
    });

    document.addEventListener('focusin', function(event) {
        if (!event.target.matches('[data-form-dropdown-search]')) return;
        event.stopPropagation();
    });

    document.addEventListener('click', function(event) {
        var summary = event.target.closest('summary');
        if (summary) {
            var summaryDropdown = summary.parentNode;

            if (summaryDropdown && summaryDropdown.matches('[data-form-dropdown]')) {
                event.preventDefault();
                event.stopPropagation();

                var willOpen = !summaryDropdown.open;
                closeOthers(summaryDropdown);
                summaryDropdown.open = willOpen;

                if (willOpen) {
                    var summarySearchInput = summaryDropdown.querySelector('[data-form-dropdown-search]');
                    if (summarySearchInput) {
                        window.setTimeout(function() {
                            summarySearchInput.focus();
                        }, 0);
                    }
                } else {
                    resetSearch(summaryDropdown);
                }
                return;
            }
        }

        var option = event.target.closest('[data-form-dropdown-option]');
        if (option) {
            var dropdown = option.closest('[data-form-dropdown]');

            if (isLockedOption(option)) {
                // Locked item: let onclick fire (paywall), don't change active state
                if (dropdown) {
                    closeDropdown(dropdown);
                    resetSearch(dropdown);
                }
                return;
            }

            if (isNavigableOption(option)) {
                syncOptionLabel(option, dropdown);
                if (dropdown) {
                    resetSearch(dropdown);
                }
                return;
            }

            event.preventDefault();
            event.stopPropagation();

            if (!dropdown) return;

            syncOptionLabel(option, dropdown);

            dropdown.querySelectorAll('[data-form-dropdown-option]').forEach(function(item) {
                item.classList.toggle('is-active', item === option);
            });

            closeDropdown(dropdown);
            resetSearch(dropdown);
            return;
        }

        if (event.target.closest('[data-form-dropdown]')) {
            return;
        }

        getDropdowns().forEach(function(dropdown) {
            closeDropdown(dropdown);
            resetSearch(dropdown);
        });
    });

    document.addEventListener('keydown', function(event) {
        if (event.key !== 'Escape') return;

        getDropdowns().forEach(function(dropdown) {
            closeDropdown(dropdown);
            resetSearch(dropdown);
        });
    });
}

initFormDropdown();

///////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////// FORM COUNT ////////////////////////////////////
// .formCount — penghitung karakter global, mis. "120/300 karakter" di bawah textarea.
// Field menunjuk penghitungnya lewat aria-describedby. Markup cukup angkanya
// (<span data-form-count-value>0</span>); teks "/300 karakter" ditambahkan di sini dari
// maxlength field, jadi batasnya hanya ditulis sekali. Dokumentasi: docs/design.md § Form.
// Pasangan: js/desktop/partials/form-count.js — jaga isinya tetap sama.
(function () {
    // bundle yang meng-include main.js (mis. main-en-article) bisa ikut termuat: pasang sekali saja
    if (window.__formCountReady) return;
    window.__formCountReady = true;

    // penghitung milik field = id di aria-describedby yang elemennya .formCount
    const counterOf = field => {
        const ids = (field.getAttribute('aria-describedby') || '').split(/\s+/);
        for (let i = 0; i < ids.length; i++) {
            const el = ids[i] && document.getElementById(ids[i]);
            if (el && el.classList.contains('formCount')) return el;
        }
        return null;
    };
    // tulis hanya bila berubah, supaya MutationObserver di bawah tidak menerima mutasi sia-sia
    const setText = (el, text) => {
        if (el.textContent !== text) el.textContent = text;
    };
    const update = field => {
        const counter = counterOf(field);
        const value = counter && counter.querySelector('[data-form-count-value]');
        if (!value) return;
        setText(value, String(field.value.length));
        // "/<maxlength> karakter" dibuat sekali; tanpa maxlength cukup " karakter"
        let max = counter.querySelector('[data-form-count-max]');
        if (!max) {
            max = document.createElement('span');
            max.setAttribute('data-form-count-max', '');
            value.after(max);
        }
        setText(max, (field.maxLength > 0 ? '/' + field.maxLength : '') + ' karakter');
    };
    const updateCounter = counter => {
        const field = document.querySelector('[aria-describedby~="' + counter.id + '"]');
        if (field) update(field);
    };
    // field / penghitung di dalam node (termasuk node itu sendiri)
    const scan = root => {
        if (root.nodeType !== 1) return;
        if (root.matches('[aria-describedby]')) update(root);
        root.querySelectorAll('[aria-describedby]').forEach(update);
        if (root.matches('.formCount[id]')) updateCounter(root);
        root.querySelectorAll('.formCount[id]').forEach(updateCounter);
    };

    // 1. mengetik — satu handler di document
    document.addEventListener('input', e => {
        if (e.target.matches('[aria-describedby]')) update(e.target);
    });

    // 2. nilai diisi lewat JS / AJAX (field.value = …, jQuery .val()) tidak memicu input:
    //    setter value dibungkus, nilai tetap ditulis setter asli lalu penghitungnya diperbarui
    [window.HTMLInputElement, window.HTMLTextAreaElement].forEach(Type => {
        const desc = Type && Object.getOwnPropertyDescriptor(Type.prototype, 'value');
        if (!desc || !desc.set || !desc.configurable) return;
        Object.defineProperty(Type.prototype, 'value', {
            configurable: true,
            enumerable: desc.enumerable,
            get: desc.get,
            set(v) {
                desc.set.call(this, v);
                if (this.hasAttribute('aria-describedby')) update(this);
            }
        });
    });

    // 3. markup dari AJAX (innerHTML, jQuery .html()/.append()) dan isi textarea yang diganti
    //    (textContent / defaultValue)
    new MutationObserver(list => list.forEach(m => {
        if (m.target.tagName === 'TEXTAREA') update(m.target);
        m.addedNodes.forEach(scan);
    })).observe(document.body, { childList: true, subtree: true });

    // 4. form.reset() — nilai awal terpasang sesudah event reset selesai
    document.addEventListener('reset', e => {
        setTimeout(() => scan(e.target), 0);
    });

    // 5. isian awal (mis. mode edit profil) langsung terhitung saat halaman dimuat
    document.querySelectorAll('.formCount[id]').forEach(updateCounter);
})();

///////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////// FUNCTION /////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////

function ce(el) {
	return document.createElement(el);
}

function gi(el) {
	return document.getElementById(el);
}

function gc(el, d) {
	return d.querySelectorAll(el)[0];
}

function gca(el) {
	return document.querySelectorAll(el);
}

function insertAfter(referenceNode, newNode) {
    referenceNode.parentNode.insertBefore(newNode, referenceNode.nextSibling);
}

//////////////////////////////////// SCROLL HEADLINE OBSERVER ////////////////////////////////////
function getIndex(el) {
	var p = el.className;
	var res = p.split(" ");
	var ix = res[1];
	return ix;
}

var ss = gc('.obscroll', document);
if (!!ss) {
	sliderScroll(".obscroll", ".slideshow", ".-prev", ".-next", ".hlScrollDot");
}

document.querySelectorAll('.articleScroll').forEach(function(articleScroll) {
	var articleItems = articleScroll.querySelectorAll('.slideshow');
	var articleWrap = articleScroll.closest('.articleScrollWrap');
	var articleDot = articleWrap ? articleWrap.querySelector('.articleScrollDot') : null;

	if (articleDot && articleItems.length <= 1) {
		articleDot.style.display = 'none';
	}
});

function sliderScroll(content, item, btnleft, btnright, dot) {
	//scroll headline
	var hlitem = ss.querySelectorAll(item);
	var hlwidth = hlitem[0].offsetWidth;
	var hlleft = gc(btnleft, document);
	var hlright = gc(btnright, document);
	var hldot = gc(dot, document);

	function pauseAllVideos() {
        hlitem.forEach(function (slide) {
            const iframe = slide.querySelector("iframe");
            if (iframe) {
                iframe.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
            }
        });
    }

	if (hlitem.length > 1) {
		//console.log(hlitem.length);
		// let widthtotal = (hlitem[0].offsetWidth * hlitem.length) - ss[0].clientWidth
		let widthtotal = (hlitem[0].offsetWidth * hlitem.length) - document.querySelectorAll(content)[0].clientWidth
		// console.log(widthtotal);

		if(hlright) {
			hlright.addEventListener('click', function () {
				pauseAllVideos();
				ss.scrollBy({
					// scrollLeft: "+=" + hlwidth,
					left: hlwidth,
					behavior: 'smooth'
				})
			});
		}

		if(hlleft) {
			hlleft.addEventListener('click', function () {
				pauseAllVideos(); 
				ss.scrollBy({
					// scrollLeft: "-=" + hlwidth,
					left: -hlwidth,
					behavior: 'smooth'
				})
			});
		}

		ss.addEventListener('scroll', function () {
			pauseAllVideos();
			//console.log(ss.scrollLeft)
			if (ss.scrollLeft > 0) {
				hlleft.style.display = 'block';
				hlright.style.display = 'block';
			}
			if (ss.scrollLeft == 0) {
				hlright.style.display = 'block';
				hlleft.style.display = 'none';
			}
			if (ss.scrollLeft >= (widthtotal)) {
				hlright.style.display = 'none';
			}

			//add active on dot
			hlitem.forEach(function (el) {
				const observer = new window.IntersectionObserver(([entry]) => {
					if (entry.isIntersecting) {
	
						el.classList.add('active');
						var ix = getIndex(el)
						var lk = document.querySelectorAll(".dot > .item" + ix)[0];
						lk.classList.add('active');
						// console.log('ENTER' + ix)
						return
					}
					el.classList.remove('active');
	
					var ix = getIndex(el)
					var lk = document.querySelectorAll(".dot > .item" + ix)[0];
					lk.classList.remove('active');
					// console.log('LEAVE' + ix)
				}, {
					root: null,
					threshold: 0.1, // set offset 0.1 means trigger if atleast 10% of element in viewport
				})
				observer.observe(el);
			});
		}, false);
	} else {
		if(hldot) {
			hldot.style.display = 'none';
		}
		if(hlleft) {
			hlleft.style.display = 'none';
		}
		if(hlright) {
			hlright.style.display = 'none';
		}
	}
}

//////////////////////////////////// ICON PLUS ////////////////////////////////////
// session user, for icon plus
(function () {
	const sessionKey = "_sessionIcoPlusActive";
	const sessionTimestampKey = "sessionTimestamp";
	const expirationTime = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
	const currentTime = Date.now();
	const menuPlus = document.getElementById("menu-plus");

	if (!menuPlus) return; // Stop if the element is not found

	// Check if session exists and if it's expired
	const storedTimestamp = localStorage.getItem(sessionTimestampKey);

	if (!storedTimestamp || (currentTime - storedTimestamp > expirationTime)) {
			// If no session or expired, reset everything
			localStorage.removeItem(sessionKey);
			localStorage.removeItem(sessionTimestampKey);
	}
	
	// If session does not exist, start a new one
	if (!localStorage.getItem(sessionKey)) {
			localStorage.setItem(sessionKey, "true");
			localStorage.setItem(sessionTimestampKey, currentTime.toString());
			menuPlus.classList.add("active"); // Restore default class
	// } else {
	//     // If session exists, remove "active" class
	//     menuPlus.classList.remove("active");
	}

	// When user leaves, remove session (restore default state on next visit)
	window.addEventListener("beforeunload", function () {
			setTimeout(() => {
					localStorage.removeItem(sessionKey);
			}, 500);
	});

})();
//////////////////////////////////// SELECT DATE FILTER ////////////////////////////////////

const formDate = document.querySelector('.formDate');
if (!!formDate) {
    const formDate_wrapper = formDate.closest('.formDate-w');

    const fStart = document.getElementById('fstart');
    const rStart = document.getElementById('sdate');

    const fEnd = document.getElementById('fend');
    const rEnd = document.getElementById('edate');

    // Fungsi format ke DD/MM/YYYY
    function formatDate(dateStr) {
        const [yyyy, mm, dd] = dateStr.split('-');
        return `${dd}/${mm}/${yyyy}`;
    }

    if (fStart && rStart) {
        fStart.addEventListener('click', () => realStart.click());
        rStart.addEventListener('change', () => {
            if (rStart.value) {
                fStart.value = formatDate(rStart.value);
            }
        });
    }
    if (fEnd && rEnd) {
        fEnd.addEventListener('click', () => rEnd.click());
        rEnd.addEventListener('change', () => {
            if (rEnd.value) {
                fEnd.value = formatDate(rEnd.value);
            }
        });
    }
}

//////////////////////////////////// LIVING ASSISTANCE ////////////////////////////////////

//////////////////////////////////// LIVING ASSISTANCE ////////////////////////////////////
$(function () {
	const BOX_SEL    = '.widgetBox';
	const SCROLL_SEL = '.widgetBox-scroll';
	const ITEM_SEL   = '.widgetBox-item';
	const LINK_SEL   = '.widgetBox-box[data-widget]';
	const COOKIE_NAME = '_la_widget_order_living_assistance';
	const COOKIE_DAYS = 180;

	// Cookie utils
	function setCookie(name, value, days) {
		const d = new Date();
		d.setTime(d.getTime() + (days * 24 * 60 * 60 * 1000));
		document.cookie = `${name}=${encodeURIComponent(JSON.stringify(value))};expires=${d.toUTCString()};path=/;SameSite=Lax`;
	}
	function getCookie(name) {
		const m = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
		if (!m) return null;
		try { return JSON.parse(decodeURIComponent(m[2])); } catch { return null; }
	}

	// Read items
	function collectItems(scrollEl) {
		return Array.from(scrollEl.querySelectorAll(ITEM_SEL)).map((el, i) => {
			const linkEl = el.querySelector(LINK_SEL);
			const key = linkEl ? linkEl.getAttribute('data-widget') : null;
			const isSingle = !!(linkEl && linkEl.classList.contains('--single'));
			const ord = parseInt(el.getAttribute('data-order') || '9999', 10);
			return {
				el,
				key,
				isSingle,
				dataOrder: isNaN(ord) ? 9999 : ord,
				domIndex: i
			};
		});
	}

	function getDefaultKeyOrder(scrollEl) {
		return collectItems(scrollEl)
			.filter(x => !!x.key && !x.isSingle)
			.sort((a, b) => (a.dataOrder - b.dataOrder) || (a.domIndex - b.domIndex))
			.map(x => x.key);
	}

	// Apply order (jaga posisi --single tetap di index DOM aslinya)
	function applyOrderFromCookieOrDefault(scrollEl, cookieKeys) {
		const items = collectItems(scrollEl);

		const reorderables = items.filter(x => !!x.key && !x.isSingle);
		const fixeds = items.filter(x => x.isSingle || !x.key)
			.sort((a, b) => a.domIndex - b.domIndex);

		const byKey = new Map(reorderables.map(x => [x.key, x]));

		const orderedByCookie = [];
		if (Array.isArray(cookieKeys) && cookieKeys.length) {
			cookieKeys.forEach(k => {
				const it = byKey.get(k);
				if (it) { orderedByCookie.push(it); byKey.delete(k); }
			});
		}

		const leftover = Array.from(byKey.values())
			.sort((a, b) => (a.dataOrder - b.dataOrder) || (a.domIndex - b.domIndex));

		const reorderQueue = [...orderedByCookie, ...leftover];

		const slots = new Array(items.length);
		fixeds.forEach(fx => { slots[fx.domIndex] = fx; });

		let qi = 0;
		for (let pos = 0; pos < slots.length; pos++) {
			if (!slots[pos]) slots[pos] = reorderQueue[qi++] || null;
		}

		const frag = document.createDocumentFragment();
		slots.forEach(x => { if (x) frag.appendChild(x.el); });

		scrollEl.appendChild(frag);
		scrollEl.scrollLeft = 0;
		scrollEl.style.scrollBehavior = 'auto';
	}

	// Init per box
	document.querySelectorAll(BOX_SEL).forEach(boxEl => {
		const scrollEl = boxEl.querySelector(SCROLL_SEL);
		if (!scrollEl) return;

		// semua box pakai cookie yang sama
		const COOKIE = COOKIE_NAME;

		const saved = getCookie(COOKIE);
		if (saved && Array.isArray(saved) && saved.length) {
			applyOrderFromCookieOrDefault(scrollEl, saved);
		} else {
			const defOrder = getDefaultKeyOrder(scrollEl);
			setCookie(COOKIE, defOrder, COOKIE_DAYS);
		}

		// simpan preferensi sebelum navigasi (tanpa ubah DOM)
		['pointerdown', 'mousedown'].forEach(evt => {
			scrollEl.addEventListener(evt, function (e) {
				const link = e.target.closest(LINK_SEL);
				if (!link || link.classList.contains('--single')) return;

				const key = link.getAttribute('data-widget');
				if (!key) return;

				const visible = Array.from(
					scrollEl.querySelectorAll(`${ITEM_SEL} ${LINK_SEL}:not(.--single)`)
				)
					.map(a => a.getAttribute('data-widget'))
					.filter(Boolean);

				const next = visible.filter(k => k !== key);
				next.unshift(key);

				setCookie(COOKIE, next, COOKIE_DAYS);
			}, true);
		});

		// saat kembali (BFCache)
		window.addEventListener('pageshow', function (ev) {
			const nav = performance.getEntriesByType('navigation')[0];
			if (!(ev.persisted || (nav && nav.type === 'back_forward'))) return;

			const s2 = getCookie(COOKIE);
			if (s2 && Array.isArray(s2) && s2.length) {
				requestAnimationFrame(() => applyOrderFromCookieOrDefault(scrollEl, s2));
			}
		});
	});
});



function startLaTicker(selector = '.la-ticker', interval = 2000, speed = 420) {
  $(selector).each(function () {
    const $ticker = $(this);
    const $slides = () => $ticker.children('.la-ticker-slide');
    const total = $slides().length;

    $ticker.toggleClass('la-ticker--single', total === 1);
    $ticker.toggleClass('la-ticker--dual', total === 2);

    if (total === 0) return;
    if (total === 1) {
      $slides().addClass('is-active');
      return;
    }

    $ticker.find('.la-ticker-slide').css('transition-duration', `${speed}ms`);

    let index = 0;
    let busy = false;
    let timer = null;

    function setInitial() {
      const $all = $slides();
      $all.removeClass('is-active is-exit is-enter');
      $all.eq(0).addClass('is-active');
      index = 0;
    }

    function tick() {
      if (busy) return;
      busy = true;

      const $all = $slides();
      const total = $all.length;

      const $current = $all.eq(index);
      const nextIndex = (index + 1) % total;
      const $next = $all.eq(nextIndex);

      $next.removeClass('is-active is-exit is-enter');
      $next.css({ opacity: 0, transform: 'translate3d(0,100%,0)' });

      $next[0].offsetHeight;

 
      $current.removeClass('is-active').addClass('is-exit');
      $next.css({ opacity: '', transform: '' }).addClass('is-enter');

      window.setTimeout(() => {
        $current.removeClass('is-exit');
        $next.removeClass('is-enter').addClass('is-active');

        index = nextIndex;
        busy = false;
      }, speed);
    }

    function play() {
      if (timer) clearInterval(timer);
      timer = setInterval(tick, interval);
      $ticker.data('laTickerTimer', timer);
    }

    function stop() {
      const t = $ticker.data('laTickerTimer');
      if (t) clearInterval(t);
      $ticker.removeData('laTickerTimer');
    }

    // $ticker.on('mouseenter', stop);
    // $ticker.on('mouseleave', play);

    setInitial();
    play();
  });
}

startLaTicker('.la-ticker', 2000, 420);
startLaTicker('.la-ticker-matchday', 7500, 400);

