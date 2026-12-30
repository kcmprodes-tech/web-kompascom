//////////////////////////////////// WEBVIEW ////////////////////////////////////
(function () {
    var mode = document.documentElement.getAttribute("data-app-mode");
    if (mode === "compact") {
        document.documentElement.classList.add("is-webview");
    }
})();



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

// directory header
let dirInput = document.getElementById('dir-search-input');
let dirDismiss = document.getElementById('dir-search-clear');
if(!!dirInput && !!dirDismiss) {
    if(dirInput.value!='') {
        dirDismiss.style.visibility = 'visible';
        dirInput.focus();
    }
    dirInput.addEventListener('input', function(e){
        let carii = dirInput.value; 
        if(carii.length>0) {
            dirDismiss.style.visibility = 'visible'
        } else {
            dirDismiss.style.visibility = 'hidden'
        }
    });
    dirDismiss.addEventListener('click', function(e){
        dirInput.value = '';
        dirInput.focus();
        this.style.visibility = 'hidden';
    });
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
// anchor animate
let ancOffset = 170;

// anchor listicle
let anchorInline = document.querySelector('.anchor-inline');
if(!!anchorInline) {
    anchorInline.querySelectorAll('.anchor-nav-link')[0].classList.add('active');
}
document.querySelectorAll('.anchor-nav-link').forEach(function(item){
    // console.log(item.getAttribute('href')+' '+ (findPoss(getHrefId(item))-100-1));
    
    item.addEventListener('click', function (e) {
        e.preventDefault();
        anchorInline.querySelectorAll('.anchor-nav-link')[0].classList.remove('active');
		let elPos = findPoss(getHrefId(this));
		// console.log(elPos);
		scrollTooo(document.documentElement, elPos-ancOffset+1, 300);

    });
});

// function
function getHrefId(el) {
    return document.getElementById(el.getAttribute('href').substring(1));
}
function scrollTooo(element, to, duration) {
	if (duration <= 0) return;
	var difference = to - element.scrollTop;
	var perTick = difference / duration * 10;

	setTimeout(function() {
		element.scrollTop = element.scrollTop + perTick;
		if (element.scrollTop == to) return;
		scrollTooo(element, to, duration - 10);
	}, 10);
}
function findPoss(obj) {
    var curtop = 0;
    if (obj.offsetParent) {
        do {
            curtop += obj.offsetTop;
        } while (obj = obj.offsetParent);
    return [curtop];
    }
}

// anchor TOC
let anchorTOC = document.querySelectorAll('.WTOCContent .scrollTo');
if(!!anchorTOC) {
    anchorTOC.forEach(function(item){
        item.addEventListener('click', function(e){
            e.preventDefault();
            let elPosTOC = findPoss(getHrefId(this));
            // console.log(elPosTOC);
            scrollTooo(document.documentElement, elPosTOC-ancOffset+1, 300);
        });
    });
}

// table of content toggle button
var wto = document.querySelector('.WTOC');
if(!!wto) {
    var wtoclose = wto.querySelector('.WTOCClose');
    if(!!wtoclose) {
        wtoclose.onclick = function () {
            // console.log('clicked!');
            wto.classList.toggle('active');
        }
        
        if ((" " + wto.className + " ").replace(/[\n\t]/g, " ").indexOf("active") > -1) {
            wtoclose.innerHTML = "Tutup";
        } else {
            wtoclose.innerHTML = "Buka";
        }
        document.addEventListener('click', function (event) {
            if (!event.target.matches('.WTOCClose')) return;
            event.preventDefault();
            if (wtoclose.innerHTML == "Tutup") {
                wtoclose.innerHTML = "Buka";
            } else {
                wtoclose.innerHTML = "Tutup";
            }
        
        }, false);
    }
}

///////////////////////////////////// SNAPSCROLL //////////////////////////////////////
const slider_snap = document.querySelectorAll("[data-slider]");

slider_snap.forEach(sliderItem => {
  const track = sliderItem.querySelector("[data-slider-track]");
  const prev = sliderItem.querySelector("[data-slider-prev]");
  const next = sliderItem.querySelector("[data-slider-next]");


  if (track && prev && next) {
    prev.addEventListener("click", () => {
      next.removeAttribute("disabled");
      
      console.log('box clicked');

      track.scrollTo({
        left: track.scrollLeft - track.firstElementChild.offsetWidth,
        behavior: "smooth"
      });
    });
  
    next.addEventListener("click", () => {
      prev.removeAttribute("disabled");
  
      track.scrollTo({
        left: track.scrollLeft + track.firstElementChild.offsetWidth,
        behavior: "smooth"
      });
    });
  
    track.addEventListener("scroll", () => {
      const trackScrollWidth = track.scrollWidth;
      const trackOuterWidth = track.clientWidth;
  
      prev.removeAttribute("disabled");
      next.removeAttribute("disabled");
  
      if (track.scrollLeft <= 0) {
        prev.setAttribute("disabled", "");
      }
  
      if (track.scrollLeft === trackScrollWidth - trackOuterWidth) {
        next.setAttribute("disabled", "");
      }
    });
  }
});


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

/////////////////////////////////// SHARE FUNC ///////////////////////////////////

function fb_share(title,url,e) {
    u = url;
    t = title;
    window.open('http://www.facebook.com/sharer.php?u='+encodeURIComponent(u)+'&t='+encodeURIComponent(t),'sharer','toolbar=0,status=0,width=626,height=436');return false;
}

function tweet_share(status,e) {
    u = status;
    window.open('https://twitter.com/intent/tweet?text='+encodeURIComponent(u),'sharer','toolbar=0,status=0,width=626,height=436');return false;
}

// floating share
var fs = gc('.floating-share--nav', document),
	fsb = gi('social--article'),
	fstc = 'scrolling',
	fbn	= gi('js-banner-sticky');
	if(!!fbn) {
		var	fbns = gc('.banner1', fbn);
	}

	if(!!fsb) {
		if(!!fs) {
			window.addEventListener("scroll", function() {
				var scrollPos2 = window.pageYOffset;
				var fsbPos = fsb.offsetTop;
				//console.log('s'+scrollPos2);
				//console.log('p'+fsbPos);
				if(scrollPos2 > fsbPos) {
					if(!!fbn) {
						fbns.classList.add(fstc);
					}
					fs.classList.add(fstc);
				} else {
					if(!!fbn) {
						fbns.classList.remove(fstc);
					}
					fs.classList.remove(fstc);
				}
			});
		}
	} else {
		if(!!fs) {
			var pt10 = gc('.pt105', document);
			if (!!pt10) {
				pt10.style.paddingTop = '50px';
			}
			fs.classList.add(fstc);
		}
		if(!!fbn) {
			if(!!fs) {
				fbns.classList.add(fstc);
			}
		}
	}

// social overlay
let wSocOverlay = document.getElementById('wSocial-overlay');
if(!!wSocOverlay) {
    // close body
    document.addEventListener('click', function(e){
        // console.log(e.target)
		let trgLink = document.querySelector('[data-overlay=share]');
		let trgBox = wSocOverlay.querySelector('.wSocial-box');
		let trgLay = wSocOverlay.querySelector('.wSocial-overlay');	
		let trgSha = wSocOverlay.querySelectorAll('.wSocial-overlay .floating-share a');	
		if(!!trgSha) {
			trgSha.forEach(function(item){
				if(item.contains(e.target)) {
					trgLay.classList.remove('show');
				}
			});
		}
		if(!!trgBox) {
			if(trgBox.contains(e.target) || trgLink.contains(e.target)) {
			} else {
				// console.log('oke');
				trgLay.classList.remove('show');
			}
		}
    });
    // close button
    wSocOverlay.addEventListener('click', function(e){
		if(e.target.matches('.wSocial-close')) {
			let clsParent = e.target.closest('.wSocial-overlay');
            if(!!clsParent) {
				clsParent.classList.remove('show');
            }
        }
    });
    // trigger
    let wSocLink = document.querySelector('[data-overlay=share]');
    if(!!wSocLink) {
		wSocLink.addEventListener('click', function(e){
			e.preventDefault();
			// console.log(wSocLink)
            // cek clone box
            let cloneBox = wSocOverlay.querySelector('.wSocial-overlay');
            if(!!cloneBox) {
                cloneBox.classList.add('show');
            }
        });
    }
}

// share ke Instagram Story
//
// Menyalakan tombol "IG Story" di share_modal (hook: data-share="Instagram").
// Mobile-only karena file ini cuma ikut bundel js/mobile — tidak ada pipeline JS
// di desktop.
//
// Metodenya disamakan dengan engine kuiz persona
// (hbs/global/_v2/components/kuiz_persona_engine.handlebars): gambar disiapkan
// LEBIH DULU, share dipanggil langsung di dalam gesture user.
//
// KENAPA BEGITU — ini inti masalahnya. navigator.share() hanya boleh dipanggil
// di dalam gesture user. Kalau filenya baru dibuat SESUDAH klik (fetch + File =
// async), gesture-nya sudah kedaluwarsa dan share ditolak NotAllowedError. Jadi
// gambarnya di-fetch saat modal share DIBUKA, bukan saat tombol ditekan; waktu
// tombolnya diklik, File-nya tinggal dipakai tanpa await apa pun di depannya.
//
// Urutan jalur:
//   1. File siap + Web Share Level 2 → navigator.share({files}). Share sheet OS
//      terbuka DENGAN gambarnya terlampir, user pilih Instagram lalu "Stories".
//      Wajib HTTPS (atau localhost) — di http:// biasa navigator.share tidak ada.
//   2. File belum siap / Web Share tidak ada → tunggu prefetch-nya, lalu unduh
//      gambarnya supaya bisa diunggah manual ke Story.
//   3. Fetch-nya sendiri gagal (CORS, protokol file://) → buka gambarnya di tab
//      baru supaya tetap bisa disimpan lewat tekan-lama.
//
// TIDAK ada deep link `instagram://story-camera` di sini — skema itu membuka
// kamera Story dalam keadaan KOSONG karena tidak ada gambar yang bisa dititipkan
// lewat URL. Menaruh gambar langsung ke composer Story butuh
// `instagram-stories://share` + Facebook App ID + akses pasteboard/Intent native,
// yang tidak bisa dilakukan dari browser.
//
// Sumber gambar, diambil dari yang pertama ketemu:
//   1. data-share-image terdekat (tombolnya sendiri, atau .socmedList — diisi
//      parameter `story_image` di partial share_modal)
//   2. thumbnail artikel di modal yang sama (.shareModal-thumb img)

(function () {
	'use strict';

	var storyFile = null;
	var storyPending = null;
	var storySrc = null;

	// closest() sekaligus menangani dua kasus: atribut di tombolnya sendiri, atau
	// di .socmedList (dari parameter `story_image`). Yang terdekat menang.
	function imageSrc(btn) {
		var holder = btn.closest('[data-share-image]');
		if (holder) {
			var val = holder.getAttribute('data-share-image');
			if (val) return val;
		}

		var modal = btn.closest('.shareModal');
		var img = modal && modal.querySelector('.shareModal-thumb img');
		if (!img) return '';

		// currentSrc menghormati srcset/lazyload; src dipakai kalau belum resolve.
		return img.currentSrc || img.getAttribute('src') || '';
	}

	function fileNameFor(type) {
		var ext = 'jpg';
		if (type === 'image/png') ext = 'png';
		else if (type === 'image/webp') ext = 'webp';
		return 'kompas-story.' + ext;
	}

	function toast(msg) {
		// reactionToast datang dari partials/reaction.js di bundel yang sama.
		// Dicek dulu supaya halaman tanpa markup toast tidak ikut error.
		if (typeof reactionToast === 'function') reactionToast(msg);
	}

	// Unduh gambar ke perangkat.
	function downloadStory(file) {
		var url = URL.createObjectURL(file);
		var a = document.createElement('a');
		a.href = url;
		a.download = file.name;
		document.body.appendChild(a);
		a.click();
		a.remove();
		setTimeout(function () {
			URL.revokeObjectURL(url);
		}, 4000);
	}

	// Siapkan File-nya di latar belakang. Idempoten per-src: dipanggil berkali-kali
	// untuk gambar yang sama tidak mengunduh ulang.
	function prepareStory(src) {
		if (!src) return Promise.resolve(null);
		if (storySrc === src && (storyFile || storyPending)) {
			return storyPending || Promise.resolve(storyFile);
		}

		storySrc = src;
		storyFile = null;
		storyPending = fetch(src)
			.then(function (res) {
				if (!res.ok) throw new Error('fetch gagal: ' + res.status);
				return res.blob();
			})
			.then(function (blob) {
				var f = new File([blob], fileNameFor(blob.type), { type: blob.type });
				storyFile = f;
				return f;
			})
			.catch(function (err) {
				// Paling sering: protokol file:// (origin null) atau gambar dari
				// domain lain tanpa header CORS.
				if (window.console) console.warn('[ig-story] gambar gagal disiapkan:', err);
				return null;
			});

		return storyPending;
	}

	// Jalur cadangan: unduh gambarnya; kalau itu pun gagal, buka gambarnya.
	function fallbackSave(src, btn) {
		if (btn.dataset && btn.dataset.busy) return;
		if (btn.dataset) btn.dataset.busy = '1';
		btn.classList.add('is-sharing');

		prepareStory(src)
			.then(function (f) {
				if (!f) throw new Error('gambar story tidak tersedia');
				downloadStory(f);
				toast('Gambar Story tersimpan. Buka Instagram lalu pilih dari galeri.');
			})
			.catch(function () {
				// Cadangan terakhir — tidak butuh fetch sama sekali, jadi tetap jalan
				// saat blob-nya memang tidak pernah bisa dibaca.
				window.open(src, '_blank', 'noopener');
			})
			.then(function () {
				if (btn.dataset) delete btn.dataset.busy;
				btn.classList.remove('is-sharing');
			});
	}

	function shareToStory(btn) {
		var src = imageSrc(btn);
		if (!src) {
			toast('Gambar untuk dibagikan tidak ditemukan.');
			return;
		}

		// Jalur utama. TIDAK boleh ada await/then sebelum navigator.share() —
		// begitu ada, gesture user-nya hangus dan share ditolak.
		if (
			storyFile &&
			storySrc === src &&
			navigator.canShare &&
			navigator.canShare({ files: [storyFile] })
		) {
			navigator.share({ files: [storyFile] }).catch(function (err) {
				if (err && err.name === 'AbortError') return; // dibatalkan user
				if (window.console) console.warn('[ig-story] share gagal:', err);
				fallbackSave(src, btn);
			});
			return;
		}

		fallbackSave(src, btn);
	}

	// Prefetch dipicu saat modal share muncul. openModal() (js/mobile/modal.js)
	// menempelkan SALINAN markup modal ke #kcm-modals, jadi kemunculan salinan itu
	// yang diamati — bukan markup sumber yang selamanya `hidden`.
	function watchModal() {
		var mdl = document.getElementById('kcm-modals');
		if (!mdl || typeof MutationObserver !== 'function') return;

		new MutationObserver(function () {
			var holder = mdl.querySelector('[data-share-image]');
			if (holder) prepareStory(holder.getAttribute('data-share-image'));
		}).observe(mdl, { childList: true, subtree: true });
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', watchModal, { once: true });
	} else {
		watchModal();
	}

	// Delegasi di document, BUKAN listener yang dipasang ke tiap tombol saat load:
	// tombol yang diklik user adalah salinan hasil cloneNode(true), dan cloneNode
	// tidak ikut membawa event listener.
	document.addEventListener('click', function (e) {
		if (!e.target || !e.target.closest) return;

		var btn = e.target.closest('[data-share]');
		if (!btn) return;
		if ((btn.getAttribute('data-share') || '').toLowerCase() !== 'instagram') return;

		e.preventDefault();
		shareToStory(btn);
	});
})();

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

//////////////////////////// SCROLL BUTTON SIDE ///////////////////////////////////

let scSide = document.querySelectorAll('[data-scroll=side]');

if(!!scSide) {

    scSide.forEach(function(item, index){

        let asParent = item.firstElementChild;
    
        if(!!asParent) {

            let sclen = asParent.children.length;
            if(sclen > 3) {

                // arrow
                let sdRight = createArrow(item, 0, 'right');
                let sdLeft = createArrow(item, 0, 'left');
            
                let maxSideWidth = asParent.scrollWidth;
                let sideViewport = document.documentElement.clientWidth;
            
                // console.log(wid);
                // console.log(sideViewport);
                
                // click function
                sdRight.addEventListener('click', function(e){
                    e.preventDefault();
                    sideScroll(asParent, 'right', 25, sideViewport, 25);
                });
            
                sdLeft.addEventListener('click', function(e){
                    e.preventDefault();
                    sideScroll(asParent, 'left', 25, sideViewport, 25);
                });
            
                // cek setiap saat apakah posisi scroll udah mentok apa belum
                asParent.addEventListener('scroll', function(e){
            
                    horizontal = e.currentTarget.scrollLeft;
            
                    // if mentok kanan
                    if(horizontal >= (maxSideWidth - sideViewport - 10)) {
                        sdRight.classList.add('-disabled')
                    } else {
                        sdRight.classList.remove('-disabled')
                    }
            
                    // if mentok kiri
                    if(horizontal >= 10) {
                        sdLeft.classList.remove('-disabled')
                    } else {
                        sdLeft.classList.add('-disabled')
                    }
                });
            }
    
        }
    });

}

function createArrow(node_dest, current_pos, direction) {
    let dis = '-disabled';
	let a = document.createElement('a');
	a.className = 'info-banner-arrow -'+ direction +((current_pos==0 && direction=='left') ? ' '+dis : '' );
	a.href = '#';

	let span = document.createElement('span');
	span.className = 'icon-arrow icon-arrow-'+ direction;
	a.appendChild(span);

	return node_dest.appendChild(a);
}

function sideScroll(element, direction, speed, width, step){
    scrollAmount = 0;
    var slideTimer = setInterval(function(){
        if(direction == 'left'){
            element.scrollLeft -= step;
        } else {
            element.scrollLeft += step;
        }
        scrollAmount += step;
        if(scrollAmount >= width){
            window.clearInterval(slideTimer);
        }
    }, speed);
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

///////////////////////////////////// COPY ////////////////////////////////////////
// copy button
let cpy = document.querySelectorAll('[data-copy]');
if(!!cpy) {
    cpy.forEach(function(item){
        // console.log(item)
        item.addEventListener('click', function(e){
            let cpForm = item.getAttribute('data-form');
            if(!!cpForm) {
                cpyText(cpForm)

                item.classList.add('copied');
                
                setTimeout(function(){
                    item.classList.remove('copied');
                }, 1500);
            }
    
        });
    })
}

function cpyText(el) {
    /* Get the text field */
    var copyText = document.getElementById(el);
  
    /* Select the text field */
    copyText.select();
    copyText.setSelectionRange(0, 99999); /* For mobile devices */
  
    /* Copy the text inside the text field */
    navigator.clipboard.writeText(copyText.value);

    /* Alert the copied text */
    // alert("Copied the text: " + copyText.value);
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

////////////////////////////////// TAB Standing FUNC ///////////////////////////////////
// function openTab(evt, name){
//   var i, tabcontent, tablinks;
//   tabcontent = document.getElementsByClassName("standing-side-item");

//   for(i=0; i < tabcontent.length; i++){
//     tabcontent[i].style.display = 'none';
//   }

//   tablinks = document.getElementsByClassName("standing-menu-item");
//   for (i = 0; i < tablinks.length; i++) {
//     tablinks[i].className = tablinks[i].className.replace(" active", "");
//   }

//   document.getElementById(name).style.display = "block";
//   evt.currentTarget.className += " active";

// }
  
////////////////////////////////// VIDEO KGMEDIA ////////////////////////////////////

let	pbz	= document.getElementById('videoKG-main');
let	pbc	= document.querySelector('.videoKG-share');
let	pbm	= document.querySelector('[data-toggle=minimize]');
if(!!pbm) {
	pbm.addEventListener('click', function(e){
		e.preventDefault();
		if ( (" " + document.body.className + " ").replace(/[\n\t]/g, " ").indexOf(" videoKG-minimize ") > -1 ) {
			document.body.classList.remove('videoKG-minimize');
		} else {
			document.body.classList.add('videoKG-minimize');
		}
		// this.classList.toggle('active');
		//console.log(gH);
	});
}

if(!!pbz || !!pbc) {
	window.addEventListener('scroll',function() {
		let svKg = window.pageYOffset;
		// sticky
		if(!!pbz) {
			let bnt = pbz.getBoundingClientRect().top+svKg-50
			if(svKg > bnt) {
				document.body.classList.add('videoKG-sticky');
			} else {
				document.body.classList.remove('videoKG-sticky');
				document.body.classList.remove('videoKG-minimize');
			}
		}
		// info bar
		let bnc;
		if(!!pbc) {
			bnc = pbc.getBoundingClientRect().top+svKg-(window.innerWidth * 9/16)
		} else {
			bnc = pbz.getBoundingClientRect().top+svKg
		}
		// console.log(svKg)
		// console.log(bnc)
		if(svKg > bnc) {
			document.body.classList.add('videoKG-sticky-bar');
		} else {
			document.body.classList.remove('videoKG-sticky-bar');
		}
	}, false);
}


////////////////////////////////// TAGGING ////////////////////////////////////
document.addEventListener("DOMContentLoaded", () => {

    const isGo = document.body.dataset.page === "go";
    const txtMore = isGo ? "View All" : "Selengkapnya";
    const txtLess = isGo ? "Show Less" : "sembunyikan";

    // Ukuran di bawah dihitung dari layout. Kalau CSS penuh dimuat async, pengukuran
    // pertama bisa terjadi sebelum CSS diterapkan (chip belum ber-padding), jadi
    // nilainya salah. ResizeObserver menghitung ulang saat ukuran berubah. Yang
    // diamati selalu elemen yang ukurannya TIDAK diubah script ini (daftar tag /
    // chip), bukan wadah yang max-height-nya diatur di sini — supaya tidak loop.
    // Dengan CSS blocking hasilnya sama dengan sebelumnya.
    // Lihat docs/cwv/lcp/render-blocking-css.md (FE-8).
    const hasRO = "ResizeObserver" in window;

    const tagParent = document.querySelector(".mob-tagging");

    if (tagParent) {
        const tagWrap = tagParent.querySelector(".mob-tagging__items");
        if (tagWrap) {
            let tagMore = null;
            let opened = false;

            const checkTagWrap = () => {
                if (opened) return;
                const tooTall = tagWrap.offsetHeight > 78;
                if (tooTall && !tagMore) {
                    tagMore = document.createElement("button");
                    tagMore.className = "mob-tagging__more";
                    tagMore.textContent = txtMore;
                    tagParent.appendChild(tagMore);

                    tagMore.addEventListener("click", () => {
                        opened = true;
                        taggingMore(tagParent, tagMore);
                    });
                } else if (tagMore) {
                    tagMore.hidden = !tooTall;
                }
            };

            checkTagWrap();
            if (hasRO) new ResizeObserver(checkTagWrap).observe(tagWrap);
        }
    }

    function taggingMore(parent, btn) {
        parent.style.maxHeight = "100%";
        btn.classList.add("-hide");
        return false;
    }


    document.querySelectorAll(".tagsCloud-tag.--tag-readmore").forEach((el) => {
        const lines = Number(el.dataset.limitLines || 2);
        let collapsedHeight = 0;
        let fullHeight = 0;

        const measure = () => {
            const firstLi = el.querySelector("li");
            if (!firstLi) return false;
            const liHeight = firstLi.offsetHeight + 12; // tinggi chip + gap
            collapsedHeight = liHeight * lines;
            fullHeight = el.scrollHeight;
            return true;
        };

        const setMax = (px) => {
            const v = px + "px";
            if (el.style.maxHeight !== v) el.style.maxHeight = v;
        };

        const init = () => {
            const firstLi = el.querySelector("li");
            if (!firstLi) return;

            el.style.height = "auto";
            el.style.maxHeight = "none";

            measure();

            if (fullHeight > collapsedHeight) {
                let btn = el.querySelector(".toggle-btn");
                if (!btn) {
                    btn = document.createElement("span");
                    btn.className = "toggle-btn";
                    btn.textContent = isGo ? txtMore : "selengkapnya";
                    el.appendChild(btn);

                    el.classList.add("--wmore");
                    el.classList.add("--collapsed");
                    el.style.maxHeight = collapsedHeight + "px";

                    btn.addEventListener("click", () => {
                        if (el.classList.contains("--collapsed")) {
                            el.classList.remove("--collapsed");
                            el.classList.add("--expanded");
                            el.style.maxHeight = (fullHeight + 80) + "px";
                            btn.textContent = txtLess;
                        } else {
                            el.style.maxHeight = collapsedHeight + "px";
                            btn.textContent = isGo ? txtMore : "selengkapnya";

                            setTimeout(() => {
                                el.classList.remove("--expanded");
                                el.classList.add("--collapsed");
                            }, 100);
                        }
                    });
                } else {
                    if (el.classList.contains("--collapsed")) {
                        el.style.maxHeight = collapsedHeight + "px";
                    }
                }
            }

            // Hitung ulang saat tinggi chip berubah (CSS/font baru diterapkan, rotasi layar).
            if (hasRO) {
                new ResizeObserver(() => {
                    if (!el.classList.contains("--wmore") || !measure()) return;
                    if (el.classList.contains("--collapsed")) setMax(collapsedHeight);
                    else if (el.classList.contains("--expanded")) setMax(fullHeight + 80);
                }).observe(firstLi);
            }
        };

        requestAnimationFrame(init);
    });

});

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

//////////////////////////////////// ELLIPSIS ////////////////////////////////////



const ELLIPSIS = "...";
// Halaman GO (English): label tombol versi English, sama seperti toggle tag.
const LABEL_IS_GO = document.body.dataset.page === "go";
const LABEL_MORE = LABEL_IS_GO ? " Show More" : " selengkapnya";
const LABEL_LESS = LABEL_IS_GO ? " Show Less" : " sembunyikan";
const DEFAULT_LIMIT_LINES = 3;

// --- helpers
const nextFrame = () => new Promise(r => requestAnimationFrame(r));
const waitFonts = () =>
(document.fonts && document.fonts.ready) ? document.fonts.ready
	: new Promise(r => window.addEventListener('load', r, {once:true}));

const getLimitLines = (el, fallback = DEFAULT_LIMIT_LINES) => {
	const raw = el.getAttribute("data-limit-lines");
	if (raw == null || raw.trim() === "") return fallback;

	const parsed = parseInt(raw, 10);
	return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

const clampOnce = (el) => {
	const lines = getLimitLines(el);
	const original = el.dataset.original || "";
	const textSpan = el.querySelector(".clamp-text");
	const btn = el.querySelector(".toggle-btn");

	if (!original) { 
		textSpan.textContent = ""; btn.style.display="none"; return; 
	}

	el.classList.remove("--expanded");
	textSpan.textContent = original;
	btn.textContent = "";
	btn.style.display = "inline";

	// Count max visible lines (data-limit-lines, default 3)
	const cs = getComputedStyle(el);
	let lh = parseFloat(cs.lineHeight);
	if (isNaN(lh)) lh = (parseFloat(cs.fontSize)||16)*1.2;
	const maxH = Math.ceil(lh * lines);

	// jika muat penuh -> tombol tak perlu
	if (el.scrollHeight <= maxH) {
		textSpan.textContent = original;
		btn.style.display = "none";
		return;
	}

	// binary search jumlah karakter maksimum yang muat + ellipsis + tombol
	let lo = 0, hi = original.length, best = 0;
	const fits = len => {
		const cand = original.slice(0, len).trimEnd();
		textSpan.textContent = cand + ELLIPSIS + " ";
		btn.textContent = LABEL_MORE.trim();
		return el.scrollHeight <= maxH;
	};

	while (lo <= hi) {
		const mid = (lo + hi) >> 1;
		if (fits(mid)) { best = mid; lo = mid + 1; }
		else { hi = mid - 1; }
	}
	textSpan.textContent = original.slice(0, best).trimEnd() + ELLIPSIS + " ";
	btn.textContent = LABEL_MORE.trim();
};

const initOne = async (el) => {
	// simpan teks asli (gabungkan text node & .more-text jika ada)
	if (!el.dataset.original) {
		let raw = "";
		el.childNodes.forEach(n => { if (n.nodeType === 3) raw += n.textContent; });
		const more = el.querySelector(".more-text");
		if (more) raw += more.textContent;
		el.dataset.original = (raw || "").trim();
	}

	// rebuild
	el.classList.add("--hide");
	const full = el.dataset.original;
	el.innerHTML = `<span class="clamp-text"></span><span class="toggle-btn"></span>`;
	const textSpan = el.querySelector(".clamp-text");
	const btn = el.querySelector(".toggle-btn");

	// tunggu font/layout siap (2 frame untuk aman)
	await waitFonts();
	await nextFrame(); await nextFrame();

	// clamp pertama
	clampOnce(el);
	el.classList.remove("--hide");
	el.classList.add("--ready");

	// toggle
	btn.addEventListener("click", (e) => {
		e.preventDefault();
		if (el.classList.contains("--expanded")) {
			el.classList.remove("--expanded");
			clampOnce(el);
		} else {
			el.classList.add("--expanded");
			textSpan.textContent = full;
			btn.textContent = LABEL_LESS.trim();
		}
	});

	// re-clamp on resize/zoom/container size change
	const ro = new ResizeObserver(() => {
		if (!el.classList.contains("--expanded")) clampOnce(el);
	});
	ro.observe(el);

	// re-clamp when fonts finish loading (Safari, late font swap)
	if (document.fonts && document.fonts.addEventListener) {
		document.fonts.addEventListener('loadingdone', () => {
		if (!el.classList.contains("--expanded")) clampOnce(el);
		});
	}
};

// init all
document.addEventListener("DOMContentLoaded", () => {
	document.querySelectorAll(".--read-more").forEach(initOne);
});

//////////////////////////////////// PINCH ZOOM ////////////////////////////////////
(function () {
	"use strict";

	const DEFAULTS = {
		minScale: 1,
		maxScale: 4,
		doubleTapScale: 2.5,
		doubleTapDelay: 300,
		doubleTapDistance: 32,
		animateMs: 220,
	};

	const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

	const getDistance = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);

	const getMidpoint = (a, b) => ({
		x: (a.clientX + b.clientX) / 2,
		y: (a.clientY + b.clientY) / 2,
	});

	const getOptions = (viewport) => {
		const wrap = viewport.closest("[data-pinch-zoom-wrap]") || viewport.parentElement;
		const source = wrap || viewport;
		const max = parseFloat(source.getAttribute("data-pinch-max"));
		const min = parseFloat(source.getAttribute("data-pinch-min"));
		const doubleTap = parseFloat(source.getAttribute("data-pinch-double-tap"));

		return {
			minScale: Number.isFinite(min) && min > 0 ? min : DEFAULTS.minScale,
			maxScale: Number.isFinite(max) && max > 1 ? max : DEFAULTS.maxScale,
			doubleTapScale: Number.isFinite(doubleTap) && doubleTap > 1 ? doubleTap : DEFAULTS.doubleTapScale,
			doubleTapDelay: DEFAULTS.doubleTapDelay,
			doubleTapDistance: DEFAULTS.doubleTapDistance,
			animateMs: DEFAULTS.animateMs,
		};
	};

	const applyTransform = (img, scale, x, y, animate, animateMs) => {
		img.style.transition = animate ? `transform ${animateMs}ms ease` : "none";
		img.style.transform = `matrix(${scale}, 0, 0, ${scale}, ${x}, ${y})`;
	};

	const constrain = (viewport, img, scale, x, y) => {
		const vw = viewport.clientWidth;
		const vh = viewport.clientHeight;
		const w = img.offsetWidth * scale;
		const h = img.offsetHeight * scale;

		let nx = x;
		let ny = y;

		if (w <= vw) nx = (vw - w) / 2;
		else nx = clamp(nx, vw - w, 0);

		if (h <= vh) ny = (vh - h) / 2;
		else ny = clamp(ny, vh - h, 0);

		return { x: nx, y: ny };
	};

	const createPinchZoom = (viewport) => {
		const img = viewport.querySelector("img");
		if (!img || viewport.dataset.pinchZoomReady === "true") return null;

		viewport.dataset.pinchZoomReady = "true";
		viewport.classList.add("pinch-zoom-viewport");
		viewport.style.touchAction = "pan-y";

		const opts = getOptions(viewport);
		const state = { scale: 1, x: 0, y: 0 };
		let pinchStart = null;
		let panStart = null;
		let lastTap = 0;
		let lastTapX = 0;
		let lastTapY = 0;
		let mousePan = null;

		const wrap = viewport.closest("[data-pinch-zoom-wrap]");
		const siblings = wrap
			? wrap.querySelectorAll('[data-pinch-zoom="true"]')
			: [];
		let stackResetTimer = null;

		const clearStackReset = () => {
			if (!stackResetTimer) return;
			clearTimeout(stackResetTimer);
			stackResetTimer = null;
		};

		const setStackRaised = (raised) => {
			siblings.forEach((el) => el.classList.remove("is-zoomed-top"));

			if (raised) {
				viewport.classList.add("is-zoomed-top");
				if (wrap) wrap.classList.add("has-pinch-zoom-active");
				return;
			}

			viewport.classList.remove("is-zoomed-top");

			const active = wrap && wrap.querySelector(".pinch-zoom-viewport.is-zoomed");
			if (active) active.classList.add("is-zoomed-top");
			else if (wrap) wrap.classList.remove("has-pinch-zoom-active");
		};

		const finishZoomOutClasses = () => {
			clearStackReset();
			if (state.scale > 1.01) return;
			viewport.classList.remove("is-zoomed");
			setStackRaised(false);
		};

		const deferZoomOutClasses = () => {
			clearStackReset();

			const onTransitionEnd = (e) => {
				if (e.target !== img || e.propertyName !== "transform") return;
				img.removeEventListener("transitionend", onTransitionEnd);
				finishZoomOutClasses();
			};

			img.addEventListener("transitionend", onTransitionEnd);
			stackResetTimer = setTimeout(() => {
				img.removeEventListener("transitionend", onTransitionEnd);
				finishZoomOutClasses();
			}, opts.animateMs + 50);
		};

		const updateZoomClasses = (animate) => {
			const isZoomed = state.scale > 1.01;
			const wasZoomed = viewport.classList.contains("is-zoomed");

			viewport.style.touchAction = isZoomed ? "none" : "pan-y";

			if (isZoomed) {
				clearStackReset();
				viewport.classList.add("is-zoomed");
				setStackRaised(true);
				return;
			}

			if (wasZoomed && animate) {
				deferZoomOutClasses();
				return;
			}

			finishZoomOutClasses();
		};

		const render = (animate) => {
			applyTransform(img, state.scale, state.x, state.y, animate, opts.animateMs);
			updateZoomClasses(animate);
		};

		const reset = (animate) => {
			state.scale = 1;
			state.x = 0;
			state.y = 0;
			render(animate);
		};

		const zoomToPoint = (targetScale, focalX, focalY, animate) => {
			const rect = viewport.getBoundingClientRect();
			const fx = focalX - rect.left;
			const fy = focalY - rect.top;
			const ratio = targetScale / state.scale;

			state.x = fx - (fx - state.x) * ratio;
			state.y = fy - (fy - state.y) * ratio;
			state.scale = targetScale;

			const next = constrain(viewport, img, state.scale, state.x, state.y);
			state.x = next.x;
			state.y = next.y;
			render(animate);
		};

		const onResize = () => {
			if (state.scale <= 1) {
				reset(false);
				return;
			}

			const next = constrain(viewport, img, state.scale, state.x, state.y);
			state.x = next.x;
			state.y = next.y;
			render(false);
		};

		viewport.addEventListener("touchstart", (e) => {
			if (e.touches.length === 2) {
				e.preventDefault();
				setStackRaised(true);
				pinchStart = {
					dist: getDistance(e.touches[0], e.touches[1]),
					mid: getMidpoint(e.touches[0], e.touches[1]),
					scale: state.scale,
					x: state.x,
					y: state.y,
				};
				panStart = null;
				return;
			}

			if (e.touches.length === 1 && state.scale > 1) {
				panStart = {
					x: state.x,
					y: state.y,
					touchX: e.touches[0].clientX,
					touchY: e.touches[0].clientY,
				};
			}
		}, { passive: false });

		viewport.addEventListener("touchmove", (e) => {
			if (e.touches.length === 2 && pinchStart) {
				e.preventDefault();

				const dist = getDistance(e.touches[0], e.touches[1]);
				const mid = getMidpoint(e.touches[0], e.touches[1]);
				const rect = viewport.getBoundingClientRect();
				const mx = mid.x - rect.left;
				const my = mid.y - rect.top;
				const startMx = pinchStart.mid.x - rect.left;
				const startMy = pinchStart.mid.y - rect.top;
				const newScale = clamp(
					pinchStart.scale * (dist / pinchStart.dist),
					opts.minScale,
					opts.maxScale
				);
				const ratio = newScale / pinchStart.scale;

				let nx = startMx - (startMx - pinchStart.x) * ratio;
				let ny = startMy - (startMy - pinchStart.y) * ratio;
				nx += mx - startMx;
				ny += my - startMy;

				state.scale = newScale;
				const next = constrain(viewport, img, state.scale, nx, ny);
				state.x = next.x;
				state.y = next.y;
				render(false);
				return;
			}

			if (e.touches.length === 1 && panStart && state.scale > 1) {
				e.preventDefault();
				const dx = e.touches[0].clientX - panStart.touchX;
				const dy = e.touches[0].clientY - panStart.touchY;
				const next = constrain(
					viewport,
					img,
					state.scale,
					panStart.x + dx,
					panStart.y + dy
				);
				state.x = next.x;
				state.y = next.y;
				render(false);
			}
		}, { passive: false });

		viewport.addEventListener("touchend", (e) => {
			if (e.touches.length === 1 && state.scale > 1) {
				pinchStart = null;
				panStart = {
					x: state.x,
					y: state.y,
					touchX: e.touches[0].clientX,
					touchY: e.touches[0].clientY,
				};
				return;
			}

			if (e.touches.length !== 0) return;

			pinchStart = null;
			panStart = null;

			const touch = e.changedTouches[0];
			if (!touch) return;

			const now = Date.now();
			const dt = now - lastTap;
			const dist = Math.hypot(touch.clientX - lastTapX, touch.clientY - lastTapY);

			if (dt < opts.doubleTapDelay && dist < opts.doubleTapDistance) {
				e.preventDefault();
				if (state.scale > 1.01) reset(true);
				else zoomToPoint(opts.doubleTapScale, touch.clientX, touch.clientY, true);
				lastTap = 0;
				return;
			}

			lastTap = now;
			lastTapX = touch.clientX;
			lastTapY = touch.clientY;
		}, { passive: false });

		viewport.addEventListener("dblclick", (e) => {
			if (state.scale > 1.01) reset(true);
			else zoomToPoint(opts.doubleTapScale, e.clientX, e.clientY, true);
		});

		viewport.addEventListener("wheel", (e) => {
			if (!e.ctrlKey && state.scale <= 1) return;
			e.preventDefault();
			const delta = e.deltaY < 0 ? 1.08 : 0.92;
			zoomToPoint(clamp(state.scale * delta, opts.minScale, opts.maxScale), e.clientX, e.clientY, false);
		}, { passive: false });

		viewport.addEventListener("mousedown", (e) => {
			if (state.scale <= 1) return;
			mousePan = { x: state.x, y: state.y, mx: e.clientX, my: e.clientY };
			viewport.classList.add("is-dragging");
		});

		window.addEventListener("mousemove", (e) => {
			if (!mousePan) return;
			const dx = e.clientX - mousePan.mx;
			const dy = e.clientY - mousePan.my;
			const next = constrain(viewport, img, state.scale, mousePan.x + dx, mousePan.y + dy);
			state.x = next.x;
			state.y = next.y;
			render(false);
		});

		window.addEventListener("mouseup", () => {
			if (!mousePan) return;
			mousePan = null;
			viewport.classList.remove("is-dragging");
		});

		if (img.complete) onResize();
		else img.addEventListener("load", onResize, { once: true });

		window.addEventListener("resize", onResize);

		return { reset: () => reset(true) };
	};

	const initAll = (root) => {
		const scope = root && typeof root.querySelectorAll === "function" ? root : document;
		scope.querySelectorAll('[data-pinch-zoom="true"]').forEach(createPinchZoom);
	};

	window.initPinchZoom = initAll;
})();

//////////////////////////////////// STICKY ELEMENT ////////////////////////////////////
(function () {
	"use strict";

	const getViewportHeight = () => window.innerHeight || document.documentElement.clientHeight || 0;

	const getScrollTop = () => window.pageYOffset || document.documentElement.scrollTop || 0;

	const getHideAfter = (el, viewportHeight) => {
		const raw = el.getAttribute("data-sticky-hide-after");
		if (raw == null || raw.trim() === "") return viewportHeight;

		const parsed = parseInt(raw, 10);
		return Number.isFinite(parsed) && parsed > 0 ? parsed : viewportHeight;
	};

	const getCustomOffset = (el) => {
		const raw = el.getAttribute("data-sticky-offset");
		if (raw == null || raw.trim() === "") return 0;

		const parsed = parseInt(raw, 10);
		return Number.isFinite(parsed) ? parsed : 0;
	};

	const createStickyElement = (el) => {
		if (el.dataset.stickyReady === "true") return null;
		el.dataset.stickyReady = "true";

		const contentEl = el.previousElementSibling;
		const contentArticle = el.closest(".contentArticle");
		let ticking = false;

		const update = () => {
			ticking = false;
			const viewportHeight = getViewportHeight();
			const scrollTop = getScrollTop();
			let isPassed = false;

			el.classList.toggle("is-hide", scrollTop < getHideAfter(el, viewportHeight));

			if (contentEl) {
				const contentRect = contentEl.getBoundingClientRect();
				const marginTop = parseFloat(getComputedStyle(el).marginTop) || 0;
				const elHeight = el.offsetHeight;
				const customOffset = getCustomOffset(el);

				// Natural top = content bottom + margin gap (e.g. my-16)
				// Pass when natural bottom aligns with viewport bottom (+ optional px tweak)
				const naturalTop = contentRect.bottom + marginTop;
				isPassed = naturalTop + elHeight <= viewportHeight + customOffset;
			} else {
				const rect = el.getBoundingClientRect();
				isPassed = rect.top <= viewportHeight;
			}

			el.classList.toggle("is-passed", isPassed);
		};

		const requestUpdate = () => {
			if (ticking) return;
			ticking = true;
			window.requestAnimationFrame(update);
		};

		const bindImageLoads = (container) => {
			if (!container) return;

			container.querySelectorAll("img").forEach((img) => {
				if (img.dataset.stickyImageBound === "true") return;
				img.dataset.stickyImageBound = "true";
				img.addEventListener("load", requestUpdate);
				img.addEventListener("error", requestUpdate);
			});
		};

		const observeLayout = (target) => {
			if (!target || !("ResizeObserver" in window)) return;

			const ro = new ResizeObserver(requestUpdate);
			ro.observe(target);
		};

		bindImageLoads(contentEl);
		bindImageLoads(contentArticle);
		observeLayout(contentEl);
		observeLayout(contentArticle);

		window.addEventListener("scroll", requestUpdate, { passive: true });
		window.addEventListener("resize", requestUpdate);
		window.addEventListener("orientationchange", requestUpdate);
		window.addEventListener("load", requestUpdate);

		if ("ResizeObserver" in window) {
			const ro = new ResizeObserver(requestUpdate);
			ro.observe(el);
		}

		requestUpdate();

		return { refresh: requestUpdate };
	};

	const initAll = (root) => {
		const scope = root && typeof root.querySelectorAll === "function" ? root : document;
		scope.querySelectorAll("[data-sticky]").forEach(createStickyElement);
	};

	window.initStickyElement = initAll;
})();

//////////////////////////////////// AUTHOR LINK (kolom) ////////////////////////////////////
// Kartu yang sudah dibungkus tautan artikel menyimpan URL profil di area penulis.
(function () {
	document.addEventListener('click', function (event) {
		if (event.defaultPrevented || !(event.target instanceof Element)) return;

		const author = event.target.closest('.articlePost-author[data-author-url]');
		if (!author || !author.dataset.authorUrl || author.contains(event.target.closest('a[href]'))) return;

		event.preventDefault();
		event.stopPropagation();
		window.location.assign(author.dataset.authorUrl);
	}, true);
})();

//////////////////////////////////// FORM INPUT V2 ////////////////////////////////////
function initFormInputV2() {
    var wrapSelector = '.--form_v2 .formInput-wrap';
    var fieldSelector = wrapSelector + ' input, ' + wrapSelector + ' textarea';

    function getClearBtn(wrap) {
        if (!wrap) return null;

        var buttons = wrap.querySelectorAll('.formInput-btn');
        for (var i = 0; i < buttons.length; i++) {
            if (buttons[i].querySelector('.icoX')) {
                return buttons[i];
            }
        }

        return null;
    }

    function toggleClearBtn(field) {
        if (!field || !field.closest('.--form_v2')) return;

        var wrap = field.closest('.formInput-wrap');
        var clearBtn = getClearBtn(wrap);

        if (!clearBtn) return;

        if (field.value && field.value.trim() !== '') {
            clearBtn.style.display = 'block';
        } else {
            clearBtn.style.display = 'none';
        }
    }

    function syncWrap(wrap) {
        if (!wrap || !wrap.matches(wrapSelector)) return;

        var field = wrap.querySelector('input, textarea');
        if (field) {
            toggleClearBtn(field);
        }
    }

    function syncFormInputV2(root) {
        var scope = root && root.nodeType === 1 ? root : document;

        if (scope.matches && scope.matches(wrapSelector)) {
            syncWrap(scope);
        }

        if (scope.querySelectorAll) {
            scope.querySelectorAll(wrapSelector).forEach(syncWrap);
        }
    }

    function dispatchFieldEvent(field, type) {
        try {
            field.dispatchEvent(new Event(type, { bubbles: true }));
        } catch (err) {
            if (document.createEvent) {
                var evt = document.createEvent('Event');
                evt.initEvent(type, true, true);
                field.dispatchEvent(evt);
            }
        }
    }

    document.addEventListener('input', function(e) {
        if (e.target && e.target.matches(fieldSelector)) {
            toggleClearBtn(e.target);
        }
    });

    document.addEventListener('focusin', function(e) {
        if (e.target && e.target.matches(fieldSelector)) {
            toggleClearBtn(e.target);
        }
    });

    window.clearField = function(el) {
        var wrap = el.closest('.formInput-wrap');
        if (!wrap) return;

        var field = wrap.querySelector('input, textarea');
        if (!field) return;

        field.value = '';
        if (field.id === 'customAmount') {
            field.dataset.raw = '';
        }

        el.style.display = 'none';
        dispatchFieldEvent(field, 'input');
        dispatchFieldEvent(field, 'blur');
    };

    window.syncFormInputV2 = syncFormInputV2;

    if ('MutationObserver' in window && document.body) {
        var formInputObserver = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'childList') {
                    mutation.addedNodes.forEach(function(node) {
                        if (node.nodeType === 1) {
                            syncFormInputV2(node);
                        }
                    });
                    return;
                }

                if (mutation.type !== 'attributes') return;

                var target = mutation.target;
                if (!target || target.nodeType !== 1) return;

                if (target.matches(wrapSelector)) {
                    syncWrap(target);
                    return;
                }

                if (target.querySelector(wrapSelector)) {
                    syncFormInputV2(target);
                }
            });
        });

        formInputObserver.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['style', 'class', 'hidden', 'open']
        });
    }

    syncFormInputV2(document);
}

initFormInputV2();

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

// Halaman GO (English): ajakan Kompas.com+ di bawah iklan (partial gate_kgplus) versi English.
document.addEventListener("DOMContentLoaded", () => {
	if (document.body.dataset.page !== "go") return;

	document.querySelectorAll(".gate-kgplus span").forEach((span) => {
		const link = span.querySelector("a");
		if (!link) return;
		span.firstChild.textContent = "Read news without ads. ";
		link.textContent = "Join Kompas.com+";
	});
});

////////////////////////////////// AIML NEXT ////////////////////////////////////
let el = gc('.js-aimlNext', document);
let ah = gc('.js-aimlNext-holder', document);

if(!!el && !!ah) {
    window.addEventListener('scroll', scrollListenerAIMLNext);

	// close function
	document.addEventListener("click", function(e){
		let cls = gc('.js-aimlNext-close', document);
		if(!!cls) {
			if(cls.contains(e.target)) {
				//console.log('e')
				el.classList.remove('-active');
				window.removeEventListener('scroll', scrollListenerAIMLNext);
			}
		}
	});
	// if(!!cls) {
	// 	cls.addEventListener('click', function(e){
	// 		e.preventDefault();
	// 		el.classList.remove('-active');
	// 		window.removeEventListener('scroll', scrollListenerAIMLNext);
	// 	});
	// }

}
function scrollListenerAIMLNext() {

	// cek ads height ?
	let smar = document.getElementById('sticky-mobile-r')
	if(!!smar) {
		let hsmar = smar.clientHeight
		if(hsmar>0) {
			el.style.bottom = "calc(" + hsmar + "px + 24px + 10px)" 
		}
	}

	// cek btn close horad
	// let smar = document.querySelector('#tombolclosehorad img')
	// if(!!smar) {
	// 	let hsmar = document.documentElement.clientHeight - smar.getBoundingClientRect().top
	// 	if(!!hsmar) {
	// 		el.style.bottom = "calc(" + hsmar + "px + 24px - 10px)"
	// 	}
	// }
	
	// scroll mothod
	// let scrollPos = window.pageYOffset || document.documentElement.scrollTop;
	// let ahPos = ah.offsetTop;
	let ahPos = ah.getBoundingClientRect().top - document.documentElement.clientHeight + 150;
	// console.log(scrollPos + ' ' + ahPos);
	// if(scrollPos > ahPos) {
	if(ahPos > 0) {
		el.classList.remove('-active');
	} else {
		el.classList.add('-active');
		//window.removeEventListener('scroll', scrollListener);
	}

}

// video kgnow sticky middle
let rmn = gc('.rVideo-middle-nosticky', document);

let ahw = gc('.rVideo-middle', document);
let ahm = gc('.rVideo-middle-sticky', document);

if(!!ahw && !!ahm && !rmn) {
    window.addEventListener('scroll', scrollListenerKGnow);

	// close function
	document.addEventListener("click", function(e){
		let clz = gc('.rVideo-middle-close', document);
		if(!!clz) {
			if(clz.contains(e.target)) {
				//console.log('e')
				document.body.classList.remove('-kgnow-active');
				document.body.classList.remove('-kgnow');
				window.removeEventListener('scroll', scrollListenerKGnow);
			}
		}
	});

}

function scrollListenerKGnow() {
	// let scrollPos = window.pageYOffset || document.documentElement.scrollTop;
	let ehPos = ahw.getBoundingClientRect().top + ahw.clientHeight - 50 + 100;
	let ehPos2 = ahw.getBoundingClientRect().top + ahw.clientHeight - 50;
	// console.log(scrollPos + ' ' + ehPos);
	// if(scrollPos > ehPos) {
	if(ehPos2 > 0) {
		document.body.classList.remove('-kgnow');
	} else {
		document.body.classList.add('-kgnow');
	}
	if(ehPos > 0) {
		document.body.classList.remove('-kgnow-active');
	} else {
		document.body.classList.add('-kgnow-active');
		//window.removeEventListener('scroll', scrollListener);
	}

}

let rupt = document.querySelector('.root');
let hder = document.querySelector('.header-block')
let mbgs = document.getElementById('menu-burger')

if(!!rupt && !!hder && !rmn) {
	let lastScrollTopNow = 0;
	window.addEventListener("scroll", function() {
		let sct = window.pageYOffset || document.documentElement.scrollTop;

		let fsbPoss = rupt.offsetTop + hder.clientHeight;
		if(sct > fsbPoss) {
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

		document.body.classList.remove('menuopen');
		if(!!mbgs) {
			mbgs.classList.remove('active')
		}
	});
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

//////////////////////////////// PHOTO RESTRUCTURE ////////////////////////////////

var ph	= gca('.photo, .photo-infographic'),
	phi	= gca('.photo-infographic')
	phs	= gca('.photoArticle__img')
if(!!phi) {
	var philen = phi.length
	for(i=0;i<philen;i++) {
		phi[i].removeAttribute('style');
		phi[i].classList.add('photo')
	}
}
if(!!ph) {
	var phLen = ph.length
	for(i=0;i<phLen;i++) {

		let ql = ph[i].querySelector('img').parentNode;
		// 	ph[i].innerHTML = '';
		// 	ph[i].removeAttribute('style');
			// console.log(ql);
			photoWrap(ql, true);
			createIcon(ql, true)
			// createIconStyle(ql)

		// var cl = ph[i].firstElementChild.tagName;
		
		// if(cl=='IMG') {
		// 	//console.log(cl);
		// 	photoWrap(ph[i], true);
		// 	createIconStyle(ph[i])
		// } else {
		// 	var ct = ph[i].firstElementChild;

		// 	photoWrap(ct, true);
		// 	createIconStyle(ct)

			var s = ql.firstElementChild;
			var sw = ql.lastElementChild;
			ph[i].innerHTML = '';
			//ph[i].removeAttribute('style');
			ph[i].appendChild(s);
			ph[i].appendChild(sw);

			checkInfograph(ph[i])
		// }
	}
}
// if(!!phs) {
// 	phsLen = phs.length
// 	for(i=0;i<phsLen;i++) {
// 		createIconStyle(phs[i]);
// 	}
// }

function photoWrap(ph, text) {
	// get element into variables
	var	pI		= gc('img', ph),
		pA		= gc('.author', ph),
		pAcnt	= gc('.author', ph).textContent 	// save data author
	
	// delete all element inside .photo except caption
	//ph.removeAttribute('style');
	ph.removeChild(pI);				// delete image element
	ph.removeChild(pA);				// delete author element

	// get caption content into variable
	var pC		= ph.textContent;

	// delete ALL element
	ph.innerHTML = '';
	
	// create new structure
	var dk = ce('div');
	dk.className = 'wrap-photo';
	dk.appendChild(pI);
	ph.appendChild(dk);

	/* dihapus karena popup */
	// var yo = ce('div');
	// yo.className = 'btn-i';
	// dk.appendChild(yo);
	// yo.addEventListener("click", function(e){
	// 	var t = this.parentElement.nextSibling;
	// 	var h = t.clientHeight;
	// 	var o = t.children[0].clientHeight + t.children[1].clientHeight;
	// 	if(h>0) {
	// 		t.style.height = 0;
	// 		//t.classList.remove('open')
	// 	} else {
	// 		t.style.height = o+'px';
	// 		//t.classList.add('open')
	// 	}
	// });
	
	// var xp = ce('a');
	// xp.href = 'javascript:void(0)';
	// yo.appendChild(xp);
	
	// var lw = ce('span');
	// lw.className = 'icon-i';
	// xp.appendChild(lw);
	
	var lo = ce('div');
	lo.className = 'wrap-caption';
	
	var po = ce('div');
	po.className = 'author';
	po.innerHTML = pAcnt;
	lo.appendChild(po);
	
	var wq = ce('div');
	wq.className = 'fotocaption';
	wq.innerHTML = pC;
	lo.appendChild(wq);
	
	ph.appendChild(lo);
	//console.log(ph[i])
	
}

function createIcon(dk, text) {
	// popup //
	// keren
	var txt = document.body.dataset.page === 'go' ? 'View Photo' : 'Lihat Foto';
	var ia = ce('div');
	ia.className = 'photo__icon';
	dk.appendChild(ia);
	
	var ib = ce('span');
	ib.className = 'icon-expand';
	ia.appendChild(ib);
	if(!!text) {
		ia.append(txt);
	}
	// popup //
}

function checkInfograph(par) {
	if ( (" " + par.className + " ").replace(/[\n\t]/g, " ").indexOf("photo-infographic") > -1 ) {
		let s = par.querySelector('.photo__icon');
		if(!!s) {
			s.innerHTML = '<span class="icon-zoom"></span> Perbesar';
		}
	}
}

// function createIconStyle(item) {
// 	let phstyle = item.getAttribute('data-photostyle');
// 	if(!!phstyle) {
// 		// let elemImg = item.querySelectorAll('img')[0];
// 		var txtIc = 'Cari Style';
// 		// var txtTi = 'Jadikan foto ini sebagai inspirasi gayamu';
// 		// var txtLe = 'Kamu bisa mencari produk seperti yang ada di foto ini, dengan mengklik tombol ini.';
// 		// var txtX = '×';
// 		var aw = ce('div');
// 		aw.className = 'photo__icon photo__icon__style';
// 		aw.onclick = function(){
// 			location.href = phstyle;
// 			// console.log(phstyle)
// 			return false;
// 		};
		
// 		var xb = ce('span');
// 		xb.className = 'icon-stylecrush';
// 		aw.appendChild(xb);
// 		aw.append(txtIc);
		
// 		// let crTtips = document.createElement('div');
// 		// crTtips.className = 'photo__tooltips';
		
// 		// let crTtipsB = document.createElement('div');
// 		// crTtipsB.className = 'photo__tooltips__box';				
// 		// let crTtipsH = document.createElement('div');
// 		// crTtipsH.className = 'photo__tooltips__header';
// 		// crTtipsH.append(txtTi);
// 		// let crTtipsL = document.createElement('div');
// 		// crTtipsL.className = 'photo__tooltips__lead';
// 		// crTtipsL.append(txtLe);
// 		// let crTtipsX = document.createElement('a');
// 		// crTtipsX.href = '#';
// 		// crTtipsX.className = 'photo__tooltips__close';
// 		// crTtipsX.append(txtX);
// 		// crTtipsX.onclick = function(e){
// 		// 	e.preventDefault();
// 		// 	crTtips.classList.add('-hide');
// 		// 	// console.log(phstyle)
// 		// 	return false;
// 		// };

// 		// crTtipsB.append(crTtipsH);
// 		// crTtipsB.append(crTtipsL);
// 		// crTtipsB.append(crTtipsX);
// 		// crTtips.append(crTtipsB);
		
// 		// item.append(crTtips);
// 		// var pq = item.parentNode;
// 		// pq.insertBefore(crTtips, item);

// 		item.appendChild(aw);
// 		// if(elemImg) {
// 		// 	let elemWraps = elemImg.parentNode;
// 		// 	// console.log(elemWraps);
// 		// 	if (!!elemWraps) {
// 		// 	}
// 		// }
// 	}
// }

//////////////////////////////// MODALS VID ////////////////////////////////

function videoWatch_modal(el) {
	openModal_vid(el)
}


function openModal_vid(el) {
	let active = 'modals-open'
	let tar = document.querySelector('[data-modal-target=' + el + ']')
	let mdl = document.getElementById('kg-video');
	if (!!mdl) {
		if (!!tar) {
			// clear first
			let fc = mdl.firstElementChild;
			clearModals_vidContent(fc);

			// add body class and clone element
			document.body.classList.add(active);
			document.body.classList.add("bapps-passed", "ol_scroll", "videoKG-sticky", "videoKG-sticky-bar");

			let ox = tar.cloneNode(true);
			fc.appendChild(ox);
		} else {
			console.log('unknown modal target');
			return;
		}

		// dismiss modals
		mdl.addEventListener('click', function (e) {
			// console.log(e)
			if (e.target.matches('[data-modal-button=dismiss]')) {
				closeModal_vid();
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

function closeModal_vid() {
	let mdl = document.getElementById('kg-video');
	if (!!mdl) {
		document.body.classList.remove("modals-open", "bapps-passed", "ol_scroll", "videoKG-sticky", "videoKG-sticky-bar");
		let fc = mdl.firstElementChild;
		while (fc.firstChild) {
			fc.removeChild(fc.firstChild);
		}
	}
}

function clearModals_vidContent(el) {
	while (el.firstChild) {
		el.removeChild(el.firstChild);
	}		
}


function showMore(e){
	e.parentElement.classList.add("commentReply-open");
	e.parentNode.querySelector('.comment_e span').classList.remove('hidden');
	e.parentNode.querySelector('.LessLink').classList.remove('hidden');
	e.classList.add("hidden");
}

function showLess(e){
	e.parentElement.classList.remove("commentReply-open");
	e.parentNode.querySelector('.comment_e span').classList.add('hidden');
	e.parentNode.querySelector('.MoreLink').classList.remove('hidden');
	e.classList.add("hidden");
}

var len = 100;
var shrinkables = document.getElementsByClassName('comment_ellipsis')[0];
if(!!shrinkables) {
	if (shrinkables.length > 0) {
		for (var i = 0; i < shrinkables.length; i++){
			var fullText = shrinkables[i].innerHTML;
					
			if(fullText.length > len){
				var trunc = fullText.substring(0, len).replace(/\w+$/, '');
				var remainder = "";
				remainder = fullText.substring(len, fullText.length);
				shrinkables[i].innerHTML = '<div class="comment_e">' + trunc + fullText.length + '<span class="hidden" class="">'+ remainder +'</span></div>&nbsp;<button class="button MoreLink" onclick="showMore(this);">Selengkapnya</button><button class="hidden button LessLink" onclick="showLess(this);">Sembunyikan</button>';
			}
		}
	}
}

function func(e) {
	e.parentElement.classList.toggle("commentReply-open");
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

//////////////////////////////////// AVATAR BASE ON INITIAL ////////////////////////////////////
var listAvatar = document.querySelectorAll('[data-avatar-initial]');

function stringToHslColor2(str) {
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
function applyHSLColor2(element, text) {
	element.style.backgroundColor = stringToHslColor2(text);
}

for(var i=0;i<listAvatar.length;i++) {
	
	var t = listAvatar[i].getAttribute('data-avatar-initial')
	applyHSLColor2(listAvatar[i], t);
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

//////////////////////////////////// AUTO HEIGHT ////////////////////////////////////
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


// Core adjuster
function autoResizeTextarea(el) {
  if (!(el instanceof HTMLTextAreaElement)) return;

  const cs = window.getComputedStyle(el);
  let maxH = parseInt(cs.maxHeight, 10);
  if (Number.isNaN(maxH)) maxH = Infinity;

  el.style.height = 'auto';

  const padding = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
  const h = el.scrollHeight - padding;

  if (h > maxH) {
    el.style.height = maxH + 'px';
    el.style.overflowY = 'auto';
  } else {
    el.style.height = h + 'px';
    el.style.overflowY = 'hidden';
  }
}

function initAutoTextarea(root = document) {
  root.querySelectorAll('textarea.auto-height').forEach((ta) => {
    if (ta._autoHeightBound) {
      autoResizeTextarea(ta);
      return;
    }
    ta._autoHeightBound = true;

    ta.addEventListener('input', () => autoResizeTextarea(ta));

    requestAnimationFrame(() => autoResizeTextarea(ta));
  });
}

document.addEventListener('input', (e) => {
    const t = e.target;
    if (t && t.matches && t.matches('textarea.auto-height')) {
        autoResizeTextarea(t);
    }
}, true);

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initAutoTextarea());
} else {
    initAutoTextarea();
}
//////////////////////////////////// ARTICLE ////////////////////////////////////
function initTextCollapse(root = document) {
    const collapseEls = root.querySelectorAll(".textCollapse");
    if (!collapseEls.length) return;

    collapseEls.forEach((collapseEl) => {
        if (collapseEl.dataset.collapseInit === "1") return;
        collapseEl.dataset.collapseInit = "1";

        const firstP = collapseEl.querySelector("p");
        if (firstP) firstP.style.marginTop = "0";

        const lineCount = Number(collapseEl.dataset.count_line) || 4;

        // CSS tidak bisa baca data-count_line sendiri (attr() bertipe belum didukung browser),
        // jadi jumlah baris dioper ke CSS lewat custom property
        collapseEl.style.setProperty("--lines", String(lineCount));

        // Ukur tinggi hasil clamp N baris, bukan lineHeight * N. Kalau dihitung manual,
        // margin antar <p>/<ul> tidak ikut terhitung sehingga potongan jatuh di tengah baris
        // (makin kelihatan pada data-count_line besar, mis. 10).
        const measure = () => {
            const prevMaxHeight = collapseEl.style.maxHeight;
            const prevClamp = collapseEl.style.webkitLineClamp;

            collapseEl.style.maxHeight = "none";

            collapseEl.style.webkitLineClamp = String(lineCount);
            const clampedHeight = collapseEl.getBoundingClientRect().height;

            collapseEl.style.webkitLineClamp = "unset";
            const fullHeight = collapseEl.getBoundingClientRect().height;

            collapseEl.style.webkitLineClamp = prevClamp;
            collapseEl.style.maxHeight = prevMaxHeight;

            return { clampedHeight: clampedHeight, fullHeight: fullHeight };
        };

        const initCollapse = () => {
            const measured = measure();
            const clampedHeight = measured.clampedHeight;
            const fullHeight = measured.fullHeight;

            let collapsedHeight = Math.ceil(clampedHeight);

            if (fullHeight <= clampedHeight + 1) {
                // line-clamp tidak memotong apa pun: teksnya memang muat, atau browser
                // tidak mendukung clamp. Cek ulang pakai hitungan lineHeight sebagai cadangan.
                const style = window.getComputedStyle(collapseEl);
                let lineHeight = parseFloat(style.lineHeight);

                if (isNaN(lineHeight) || style.lineHeight === "normal") {
                    lineHeight = parseFloat(style.fontSize) * 1.35;
                }

                const fallbackHeight = lineHeight * lineCount;
                if (fullHeight <= fallbackHeight + 1) return;

                collapsedHeight = Math.ceil(fallbackHeight);
            }

            collapseEl.dataset.collapseHeight = String(collapsedHeight);

            collapseEl.style.overflow = "hidden";
            collapseEl.style.maxHeight = collapsedHeight + "px";

            let btn = collapseEl.nextElementSibling;
            if (!btn || !btn.classList.contains("textToggleBtn")) {
                btn = document.createElement("button");
                btn.className = "textToggleBtn";
                btn.textContent = "Lihat Selengkapnya";
                collapseEl.insertAdjacentElement("afterend", btn);
            }

            btn.addEventListener("click", () => {
                const isExpanded = collapseEl.classList.toggle("expanded");

                if (isExpanded) {
                    collapseEl.style.maxHeight = collapseEl.scrollHeight + "px";
                    btn.textContent = "Tutup";
                } else {
                    const collapsed = Number(collapseEl.dataset.collapseHeight || collapsedHeight);
                    collapseEl.style.maxHeight = collapsed + "px";
                    btn.textContent = "Lihat Selengkapnya";
                }
            });
        };

        requestAnimationFrame(() => {
            requestAnimationFrame(initCollapse);
        });
    });
}

// Helper ready yang aman untuk async script
function onReady(fn) {
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", fn);
    } else {
        fn();
    }
}

onReady(() => {
    initTextCollapse();
});

window.initTextCollapse = initTextCollapse;
//////////////////////////////////// SLIDER COMMENT ////////////////////////////////////
// komentar
(function() {
	// Animation duration in milliseconds (applies to both slide and fade)
	const ANIMATION_DURATION = 500;

	// Time each slide stays active in milliseconds (auto-rotation interval)
	// Using single variable to ensure perfect synchronization between fade and slide
	const SLIDE_INTERVAL = 5000;

	// Track initialized elements to avoid double initialization
	const initializedElements = new WeakSet();

	// Store all carousel instances for synchronization
	const carouselInstances = [];
	
	// Store all carousel navigation functions for bullet sync (grouped by parent)
	const carouselNavInstances = new Map();
	
	// Track which carousels are currently hovered (for global pause)
	const hoveredCarousels = new Set();

	function getCarouselChildren(element) {
			return Array.from(element.children).filter(function(child) {
					return child.nodeType === 1; // Only element nodes
			});
	}

	function getCarouselGroupInfo(element) {
			// Get parent container for grouping - traverse up to find data-carousel-group
			let parentContainer = element.parentElement;
			let parentId = null;
			
			// Traverse up the DOM tree to find element with data-carousel-group attribute
			while (parentContainer && parentContainer !== document.body) {
					parentId = parentContainer.getAttribute('data-carousel-group');
					if (parentId) {
							break; // Found data-carousel-group, use it
					}
					parentContainer = parentContainer.parentElement;
			}
			
			// If no data-carousel-group found, use the immediate parent or body
			if (!parentContainer || parentContainer === document.body) {
					parentContainer = element.parentElement || document.body;
			}
			
			// If still no parentId, generate one
			if (!parentId) {
					// Use existing ID if available, otherwise generate and store a unique ID
					parentId = parentContainer.id || 'carousel-group-' + Math.random().toString(36).substr(2, 9);
					if (!parentContainer.id) {
							parentContainer.setAttribute('data-carousel-group', parentId);
					}
			}

			return {
					parentContainer: parentContainer,
					parentId: parentId
			};
	}

	function normalizeCarouselFillers(slideElements) {
			const groups = new Map();

			slideElements.forEach(function(element) {
					if (initializedElements.has(element)) return;

					const groupInfo = getCarouselGroupInfo(element);
					const childrenCount = getCarouselChildren(element).length;

					if (!groups.has(groupInfo.parentId)) {
							groups.set(groupInfo.parentId, {
									maxCount: 0,
									elements: []
							});
					}

					const group = groups.get(groupInfo.parentId);
					group.maxCount = Math.max(group.maxCount, childrenCount);
					group.elements.push(element);
			});

			groups.forEach(function(group) {
					group.elements.forEach(function(element) {
							if (element.getAttribute('data-carousel-fill') !== 'blank') return;

							let childrenCount = normalizeIndexedCarouselChildren(element, group.maxCount);
							while (childrenCount < group.maxCount) {
									element.appendChild(createCarouselPlaceholder());
									childrenCount++;
							}
					});
			});
	}

	function createCarouselPlaceholder() {
			const placeholder = document.createElement('span');
			placeholder.setAttribute('data-carousel-placeholder', 'true');
			placeholder.setAttribute('aria-hidden', 'true');
			return placeholder;
	}

	function getCarouselIndex(child) {
			const value = child.getAttribute('data-carousel-index');
			if (value === null) return null;

			const index = parseInt(value, 10);
			if (isNaN(index) || index < 0) return null;

			return index;
	}

	function normalizeIndexedCarouselChildren(element, targetCount) {
			const children = getCarouselChildren(element);
			const hasIndexedChild = children.some(function(child) {
					return getCarouselIndex(child) !== null;
			});

			if (!hasIndexedChild) return children.length;

			const slots = new Array(targetCount).fill(null);
			const unindexedChildren = [];

			children.forEach(function(child) {
					const index = getCarouselIndex(child);
					if (index !== null && index < targetCount && !slots[index]) {
							slots[index] = child;
							return;
					}

					unindexedChildren.push(child);
			});

			unindexedChildren.forEach(function(child) {
					const emptyIndex = slots.indexOf(null);
					if (emptyIndex >= 0) {
							slots[emptyIndex] = child;
					}
			});

			const fragment = document.createDocumentFragment();
			slots.forEach(function(child) {
					fragment.appendChild(child || createCarouselPlaceholder());
			});

			element.appendChild(fragment);
			return targetCount;
	}

	// Initialize slider animations for all elements with data-carousel attribute
	function initSliders() {
			const slideElements = document.querySelectorAll('[data-carousel]');
			normalizeCarouselFillers(slideElements);
			
			slideElements.forEach(function(element) {
			// Skip if already initialized
			if (initializedElements.has(element)) return;
			
			const slideType = element.getAttribute('data-carousel');
			if (!slideType) return;
			
			const children = getCarouselChildren(element);
			
			// Only apply carousel when there's more than one child item
			if (children.length <= 1) {
					return; // Skip initialization if only one or no children
			}
			
			// Mark as initialized
			initializedElements.add(element);
			
			// Initialize carousel (we know children.length > 1 at this point)
			initCarousel(element, children, slideType);
			});
	}

	// Helper function to detect transition end event (shared utility)
	function whichTransitionEvent() {
			var t;
			var el = document.createElement('fakeelement');
			var transitions = {
					'transition': 'transitionend',
					'OTransition': 'oTransitionEnd',
					'MozTransition': 'transitionend',
					'WebkitTransition': 'webkitTransitionEnd'
			};
			for (t in transitions) {
					if (el.style[t] !== undefined) {
							return transitions[t];
					}
			}
	}

	// Initialize carousel for elements with multiple children
	function initCarousel(element, children, slideType) {
			let currentIndex = 0;
			let isAnimating = false;
			let bulletsContainer = null;
			let bullets = [];
			const groupInfo = getCarouselGroupInfo(element);
			const parentId = groupInfo.parentId;
			
			// Initialize parent group array if it doesn't exist
			if (!carouselNavInstances.has(parentId)) {
					carouselNavInstances.set(parentId, []);
			}
			
			// Set up transition styles
			const transitionDuration = (ANIMATION_DURATION / 1000) + 's';
			
			if (slideType === 'fade') {
			// Store original count for consistency (fade doesn't clone, so it's just children.length)
			element._originalCount = children.length;
			
			element.style.position = 'relative';
			element.style.minHeight = children[0].offsetHeight + 'px';
			children.forEach(function(child, index) {
					child.style.transition = 'opacity ' + transitionDuration + ' ease-in-out';
					child.style.position = index === 0 ? 'relative' : 'absolute';
					child.style.top = '0';
					child.style.left = '0';
					child.style.width = '100%';
					child.style.opacity = index === 0 ? '1' : '0';
					child.style.pointerEvents = index === 0 ? 'auto' : 'none';
			});
			} else {
			// slide type - infinite loop carousel (based on slider-dev.js logic)
			const originalChildrenCount = children.length;
			
			// Clone first item and append as last item for infinite loop
			const firstChildClone = children[0].cloneNode(true);
			firstChildClone.classList.add('slider-clone');
			element.appendChild(firstChildClone);
			
			// Get updated children list (including clone)
			const allChildren = Array.from(element.children).filter(function(child) {
					return child.nodeType === 1; // Only element nodes
			});
			const totalItems = allChildren.length; // original + clone
			
			// Create wrapper track for smooth translation
			const track = document.createElement('div');
			track.className = 'slider-track';
			track.style.cssText = 'display: flex; width: ' + (totalItems * 100) + '%; transition: transform ' + transitionDuration + ' ease-in-out;';
			
			// Move all children into track
			allChildren.forEach(function(child, index) {
					child.style.width = (100 / totalItems) + '%';
					child.style.flexShrink = '0';
					child.style.position = 'relative';
					track.appendChild(child);
			});
			
			// Clear element and add track
			element.innerHTML = '';
			element.style.position = 'relative';
			element.style.overflow = 'hidden';
			element.appendChild(track);
			
			// Set initial position (showing first item)
			track.style.transform = 'translateX(0)';
			
			// Calculate step size (percentage per slide)
			const stepSize = 100 / totalItems;
			
			// Create bullet navigation container
			bulletsContainer = document.createElement('div');
			bulletsContainer.className = 'slider-bullets';
			//bulletsContainer.style.cssText = 'position: absolute; bottom: 15px; left: 50%; transform: translateX(-50%); display: flex; gap: 8px; z-index: 10;';
			
					// Create bullets (only for original items, not clone)
			for (let i = 0; i < originalChildrenCount; i++) {
					const bullet = document.createElement('button');
					bullet.className = 'slider-bullet';
					bullet.setAttribute('data-slide-index', i);
					bullet.setAttribute('aria-label', 'Go to slide ' + (i + 1));
					//bullet.style.cssText = 'width: 10px; height: 10px; border-radius: 50%; border: none; background: rgba(255, 255, 255, 0.5); cursor: pointer; padding: 0; transition: background 0.3s ease;';
					if (i === 0) {
					bullet.classList.add('active');
					}
					
					bullet.addEventListener('click', function() {
					// Sync all carousels in the same parent group
					const groupCarousels = carouselNavInstances.get(parentId) || [];
					groupCarousels.forEach(function(navFn) {
							if (navFn && typeof navFn === 'function') {
							navFn(i);
							}
					});
					});
					
					bulletsContainer.appendChild(bullet);
					bullets.push(bullet);
			}
			
			element.parentNode.appendChild(bulletsContainer);
			
			// Store track and counts for later use
			element._sliderTrack = track;
			element._originalCount = originalChildrenCount;
			element._totalItems = totalItems;
			element._stepSize = stepSize;
			element._transitionEvent = whichTransitionEvent();
			}
			
			// Function to update active bullet
			function updateBullets(activeIndex) {
			if (bullets.length > 0) {
					bullets.forEach(function(bullet, index) {
					if (index === activeIndex) {
							bullet.classList.add('active');
					} else {
							bullet.classList.remove('active');
					}
					});
			}
			}
			
			// Function to update active class on items
			function updateActiveClass(activeIndex) {
			if (slideType === 'fade') {
					// For fade: update active class on children
					children.forEach(function(child, index) {
					if (index === activeIndex) {
							child.classList.add('active');
					} else {
							child.classList.remove('active');
					}
					});
			} else {
					// For slide: update active class on original children (not clone)
					const track = element._sliderTrack;
					const originalCount = element._originalCount;
					const trackChildren = Array.from(track.children);
					
					trackChildren.forEach(function(child, index) {
					// Skip clone item (it's at the last position)
					if (index < originalCount) {
							if (index === activeIndex) {
							child.classList.add('active');
							} else {
							child.classList.remove('active');
							}
					} else {
							// Clone should never have active class
							child.classList.remove('active');
					}
					});
			}
			}
			
			// Shared function to handle fade transition (reduces duplication)
			function handleFadeTransition(targetIndex, prevIdx) {
					children[prevIdx].style.opacity = '0';
					children[prevIdx].style.pointerEvents = 'none';
					children[prevIdx].style.position = 'absolute';
					children[targetIndex].style.position = 'relative';
					children[targetIndex].style.opacity = '1';
					children[targetIndex].style.pointerEvents = 'auto';
					
					// Update active class
					updateActiveClass(targetIndex);
					
					setTimeout(function() {
							isAnimating = false;
					}, ANIMATION_DURATION);
			}
			
			// Shared function to handle slide transition (reduces duplication)
			function handleSlideTransition(targetIndex, prevIdx, isCycle) {
					const track = element._sliderTrack;
					const stepSize = element._stepSize || (100 / (element._originalCount + 1));
					let translateX;
					
					if (isCycle) {
							// Animate to clone position (last position = originalCount * stepSize)
							translateX = -(element._originalCount * stepSize);
					} else {
							// Normal transition to target position
							translateX = -(targetIndex * stepSize);
					}
					
					// Apply transition and move
					track.style.transition = 'transform ' + transitionDuration + ' ease-in-out';
					track.style.transform = 'translateX(' + translateX + '%)';
					
					// Listen for transition end (slider-dev.js pattern)
					const transitionEvent = element._transitionEvent;
					const transitionHandler = function() {
							track.removeEventListener(transitionEvent, transitionHandler);
							
							if (isCycle) {
									// We just showed the clone, instantly jump to first real item without transition
									track.style.transition = 'none';
									track.style.transform = 'translateX(0)';
							}
							
							// Update active class
							updateActiveClass(targetIndex);
							
							isAnimating = false;
							updateBullets(targetIndex);
					};
					
					if (transitionEvent) {
							track.addEventListener(transitionEvent, transitionHandler, { once: true });
					} else {
							// Fallback to setTimeout if transition event not supported
							setTimeout(transitionHandler, ANIMATION_DURATION);
					}
			}
			
			// Function to go to specific slide
			function goToSlide(targetIndex) {
			const originalCount = element._originalCount || children.length;
			if (isAnimating || targetIndex === currentIndex || targetIndex < 0 || targetIndex >= originalCount) return;
			isAnimating = true;
			
			const prevIndex = currentIndex;
			currentIndex = targetIndex;
			
			if (slideType === 'fade') {
					handleFadeTransition(currentIndex, prevIndex);
			} else {
					// Slide transition - using slider-dev.js pattern
					const cycle = (currentIndex === 0 && prevIndex === originalCount - 1);
					handleSlideTransition(currentIndex, prevIndex, cycle);
			}
			
			// Reset auto-rotation timer
			stopAutoRotate();
			startAutoRotate();
			}
			
			// Store goToSlide function in parent group for bullet sync
			const groupCarousels = carouselNavInstances.get(parentId) || [];
			groupCarousels.push(goToSlide);
			carouselNavInstances.set(parentId, groupCarousels);
			
			// Store reference on element for cleanup if needed
			element._goToSlide = goToSlide;
			
			// Auto-rotate carousel
			function nextSlide() {
			const originalCount = element._originalCount || children.length;
			if (isAnimating || originalCount <= 1) return;
			isAnimating = true;
			
			const prevIndex = currentIndex;
			currentIndex = (currentIndex + 1) % originalCount;
			
			if (slideType === 'fade') {
					handleFadeTransition(currentIndex, prevIndex);
			} else {
					// Slide transition - infinite loop using slider-dev.js pattern
					const cycle = (currentIndex === 0 && prevIndex === originalCount - 1);
					handleSlideTransition(currentIndex, prevIndex, cycle);
			}
			}
			
			// Synchronized step function (called by master timer)
			// All carousels advance together to stay perfectly in sync
			function synchronizedStep() {
			if (!isAnimating) {
					nextSlide();
			}
			}
			
			// Start auto-rotation (register with master timer)
			function startAutoRotate() {
			// Register this carousel's step function
			if (!carouselInstances.includes(synchronizedStep)) {
					carouselInstances.push(synchronizedStep);
			}
			
			// Start master timer if not already running and no carousels are hovered
			if (!window._masterCarouselTimer && hoveredCarousels.size === 0) {
					window._masterCarouselTimer = setInterval(function() {
					// Check if a comment textarea is focused
					const isTextareaFocused = document.activeElement && 
											  document.activeElement.classList.contains('commentTextarea') && 
											  document.activeElement.classList.contains('txtstuff');
					
					// Only advance if no carousels are hovered and textarea is not focused
					if (hoveredCarousels.size === 0 && !isTextareaFocused) {
							carouselInstances.forEach(function(stepFn) {
							stepFn();
							});
					}
					}, SLIDE_INTERVAL);
			}
			}
			
			function stopAutoRotate() {
			// Mark this carousel as hovered (use element reference)
			hoveredCarousels.add(element);
			
			// Stop master timer to pause all carousels globally
			if (window._masterCarouselTimer) {
					clearInterval(window._masterCarouselTimer);
					window._masterCarouselTimer = null;
			}
			}
			
			function resumeAutoRotate() {
			// Remove this carousel from hovered set
			hoveredCarousels.delete(element);
			
			// Restart master timer only if no carousels are hovered
			if (hoveredCarousels.size === 0 && carouselInstances.length > 0) {
					startAutoRotate();
			}
			}
			
			startAutoRotate();
			
			// Pause all carousels on hover, resume when not hovered
			element.addEventListener('mouseenter', stopAutoRotate);
			element.addEventListener('mouseleave', resumeAutoRotate);
			
			// Store cleanup function
			element._sliderCleanup = stopAutoRotate;
			element._synchronizedStep = synchronizedStep;
			
		// Add swipe/drag logic for slide type
		if (slideType === 'slide') {
				let isDragging = false;
				let isScrolling = false;
				let startX = 0;
				let startY = 0;
				let currentTranslate = 0;
				let prevTranslate = 0;
				let sliderWidth = 0;
				const track = element._sliderTrack;

				function getPositionX(event) {
						return event.type.includes('mouse') ? event.pageX : event.touches[0].clientX;
				}
				function getPositionY(event) {
						return event.type.includes('mouse') ? event.pageY : event.touches[0].clientY;
				}

				function touchStart(event) {
						// Ignore if we are clicking on interactive elements
						const tag = event.target.tagName.toLowerCase();
						if (tag === 'textarea' || tag === 'input' || tag === 'button' || tag === 'a' ||
								event.target.closest('.comment__button') || 
								event.target.closest('.commentSticker-item') ||
								event.target.closest('.slider-bullet')) {
								return;
						}
						
						isDragging = true;
						isScrolling = false;
						startX = getPositionX(event);
						startY = getPositionY(event);
						sliderWidth = element.offsetWidth || 1; // Cache width
						
						// Stop animation and any auto rotation
						stopAutoRotate();
						isAnimating = false;
						track.style.transition = 'none'; // Remove transition for 1:1 dragging
						
						// Calculate current translation from active index
						const stepSize = element._stepSize || (100 / (element._originalCount + 1));
						prevTranslate = -(currentIndex * stepSize);
						currentTranslate = prevTranslate;
				}

				function touchMove(event) {
						if (!isDragging) return;
						
						const currentX = getPositionX(event);
						const currentY = getPositionY(event);
						const diffX = currentX - startX;
						const diffY = currentY - startY;
						
						// Determine if user is scrolling vertically or swiping horizontally
						if (isScrolling === false) {
								if (Math.abs(diffY) > Math.abs(diffX) && Math.abs(diffY) > 5) {
										isScrolling = true;
								}
						}

						if (isScrolling) {
								isDragging = false;
								resumeAutoRotate();
								return;
						}
						
						// Prevent default scrolling and text selection if moving horizontally
						if (event.cancelable !== false) {
								event.preventDefault();
						}
						
						// Calculate translation percentage (relative to container width)
						const movePercentage = (diffX / sliderWidth) * 100;
						currentTranslate = prevTranslate + movePercentage;
						
						// Apply translation
						track.style.transform = 'translateX(' + currentTranslate + '%)';
				}

				function touchEnd() {
						if (!isDragging) return;
						isDragging = false;
						if (isScrolling) return;
						
						const movedBy = currentTranslate - prevTranslate;
						
						// Threshold to trigger slide change
						const threshold = 10;
						const originalCount = element._originalCount;
						let newIndex = currentIndex;
						
						if (movedBy < -threshold) {
								newIndex = (currentIndex + 1) % originalCount;
						} else if (movedBy > threshold) {
								newIndex = (currentIndex - 1 + originalCount) % originalCount;
						}

						// Sync all carousels in the same parent group
						const groupCarousels = carouselNavInstances.get(parentId) || [];
						
						if (newIndex === currentIndex) {
								// Snap back locally if index didn't change (goToSlide might skip it)
								handleSlideTransition(currentIndex, currentIndex, false);
						} else {
								// Navigate entire group to new index
								groupCarousels.forEach(function(navFn) {
										if (navFn && typeof navFn === 'function') {
												navFn(newIndex);
										}
								});
						}
						
						resumeAutoRotate();
				}

				element.addEventListener('touchstart', touchStart, { passive: true });
				element.addEventListener('touchmove', touchMove, { passive: false });
				element.addEventListener('touchend', touchEnd);
				element.addEventListener('mousedown', touchStart);
				element.addEventListener('mousemove', touchMove);
				element.addEventListener('mouseup', touchEnd);
				element.addEventListener('mouseleave', function(e) {
						if (isDragging) touchEnd();
						resumeAutoRotate();
				});
				element.addEventListener('dragstart', function(e) { e.preventDefault(); });
		}
			
			// Initialize active bullet
			if (slideType === 'slide') {
			updateBullets(0);
			}
			
			// Set initial active class on items (use function for consistency)
			updateActiveClass(0);
			
			// Add 'ready' class as callback after carousel is fully rendered
			element.classList.add('ready');
	}

	// Initialize when DOM is ready
	function startInit() {
			// Small delay to ensure all elements are rendered
			setTimeout(function() {
			initSliders();
			}, 100);
	}

	if (document.readyState === 'loading') {
			document.addEventListener('DOMContentLoaded', startInit);
	} else {
			startInit();
	}

	// Also re-initialize on window load in case elements are added dynamically
	window.addEventListener('load', function() {
			setTimeout(initSliders, 200);
	});
})();

//////////////////////////////////// SLIDER SWIPER ////////////////////////////////////

/**
 * SwiperFactory (Data-Attribute Driven)
 * ===================================
 * Tujuan:
 * - Membuat inisialisasi Swiper yang fleksibel lewat data-attribute.
 * - Bisa dipakai berulang untuk banyak slider dalam satu halaman.
 * - Aman dipanggil berkali-kali (anti double-init).
 *
 * Struktur HTML Minimum
 * ---------------------
 * <div data-swiper data-slides-per-view="2.3" data-space-between="12">
 *   <div class="swiper">
 *     <div class="swiper-wrapper">
 *       <div class="swiper-slide">...</div>
 *       <div class="swiper-slide">...</div>
 *     </div>
 *
 *     <!-- Optional UI (aktif jika data-pagination / data-navigation / data-scrollbar true) -->
 *     <div class="swiper-pagination" data-swiper-pagination></div>
 *     <button class="swiper-button-prev" data-swiper-prev type="button" aria-label="Prev"></button>
 *     <button class="swiper-button-next" data-swiper-next type="button" aria-label="Next"></button>
 *     <div class="swiper-scrollbar" data-swiper-scrollbar></div>
 *   </div>
 * </div>
 *

 * Data Attributes yang Didukung
 * -----------------------------
 * Angka:
 * - data-slides-per-view="1" | "2.3" | "auto"
 * - data-space-between="16"
 * - data-speed="600"
 * - data-initial-slide="1" (1-based slide number; swiper uses zero-based indexes)
 * - data-autoplay="3500" (delay ms)
 * - data-slide-width="255" (px) | "40%" | "calc(33%)"
 * - data-container-padding="-24" (px) -> adjusts slidesOffsetBefore/After so the slider matches a row with matching padding
 *
 * Boolean (true/false):
 * - data-loop="true"
 * - data-centered-slides="false"
 * - data-free-mode="true"
 * - data-watch-slides-progress="true"
 *
 * Toggle fitur UI:
 * - data-pagination="true"   -> butuh elemen pagination: [data-swiper-pagination] atau .swiper-pagination
 * - data-navigation="true"   -> butuh tombol prev/next: [data-swiper-prev]/[data-swiper-next] atau class bawaan
 * - data-scrollbar="true"    -> butuh elemen scrollbar: [data-swiper-scrollbar] atau .swiper-scrollbar
 *
 * Efek:
 * - data-effect="slide" | "fade" | "coverflow" | dll
 *
 * Breakpoints (JSON String)
 * -------------------------
 * - data-breakpoints='{
 *     "768":  { "slidesPerView": 2, "spaceBetween": 20 },
 *     "1024": { "slidesPerView": 3, "spaceBetween": 24 }
 *   }'
 *
 * Catatan Penting: "2.3 tapi tidak muncul half"
 * ---------------------------------------------
 * Jika fractional slidesPerView (mis: 2.3) tidak menampilkan potongan slide,
 * biasanya ada CSS yang override lebar slide:
 * - Jangan set: .swiper-slide { width: 100% }
 * - Aman: .swiper { width: 100%; } dan .swiper-slide { width: auto; }
 *
 * Re-init Saat Konten Muncul Setelah Render (Modal/Tab/AJAX)
 * ----------------------------------------------------------
 * Jika slider muncul setelah DOMContentLoaded (contoh: modal dibuka, tab aktif, AJAX render),
 * panggil init pada container yang relevan:
 *
 *   const modalEl = document.querySelector('#myModal');
 *   SwiperFactory.initAll(modalEl);
 *
 * Jika butuh reset total saat re-render:
 *   SwiperFactory.destroyAll(modalEl);
 *   SwiperFactory.initAll(modalEl);
 *
 * Debug Cepat
 * -----------
 * - Inspect salah satu .swiper-slide, harus ada style width: xxxpx (dari Swiper).
 * - Jika width tidak berubah atau selalu 100%, cek CSS override.
 */

// window.Swiper tersedia.
// import Swiper from 'swiper'; + modules sesuai kebutuhan
(function () {
  const DEFAULTS = {
    slidesPerView: 1,
    spaceBetween: 0,
    loop: false,
    rewind: false,
    speed: 400,
    centeredSlides: false,
    effect: 'slide',
    watchOverflow: true,
  };

  function toBool(v) {
    if (v === '' || v === 'true' || v === true) return true;
    if (v === 'false' || v === false) return false;
    return Boolean(v);
  }

  function toNumStrict(v) {
    if (v == null) return undefined;
    const s = String(v).trim();
    if (!s) return undefined;
    if (s.includes('{{') || s.includes('}}')) return undefined;
    const n = Number(s);
    return Number.isFinite(n) ? n : undefined;
  }

  function isEl(x) {
    return x && x.nodeType === 1;
  }

  function getSlides(root) {
    const wrapper = root.querySelector('.swiper-wrapper');
    if (!wrapper) return [];
    return Array.from(wrapper.querySelectorAll(':scope > .swiper-slide'));
  }

  function cleanupDuplicates(root) {
    root.querySelectorAll('.swiper-slide-duplicate').forEach(n => n.remove());
  }

  function cleanupWrapperInline(root) {
    const wrapper = root.querySelector('.swiper-wrapper');
    if (!wrapper) return;
    wrapper.style.transform = '';
    wrapper.style.transitionDuration = '';
  }

  function getCssVarPx(root, varName) {
    const v = getComputedStyle(root).getPropertyValue(varName).trim();
    const px = parseFloat(v);
    return Number.isFinite(px) ? px : 0;
  }

  // Hanya baca --slider-row yang sudah ada; jangan set dari JS.
  function ensureSliderRow(root) {
    const inline = root.style.getPropertyValue('--slider-row').trim();
    if (inline && parseFloat(inline) > 0) return parseFloat(inline);

    const computed = getCssVarPx(root, '--slider-row');
    if (computed > 0) return computed;

    return 0;
  }

function readDataset(root) {
  const ds = root.dataset;
  const cfg = { ...DEFAULTS };

  // slidesPerView
  if (ds.slidesPerView != null) {
    const raw = String(ds.slidesPerView).trim();
    if (raw === 'auto') cfg.slidesPerView = 'auto';
    else {
      const n = toNumStrict(raw);
      if (n != null) cfg.slidesPerView = n;
    }
  }

  // spaceBetween
  const sb = toNumStrict(ds.spaceBetween) ?? 0;
  cfg.spaceBetween = sb;

  // ✅ karena padding sudah kamu handle via CSS: .swiper { padding: 0 var(--slider-row); }
  // stop kanan jangan ikut margin-right terakhir (spaceBetween)
  cfg.slidesOffsetBefore = toNumStrict(ds.slidesOffsetBefore) ?? 0;
  cfg.slidesOffsetAfter = toNumStrict(ds.slidesOffsetAfter) ?? -sb;

  // centered
  if (ds.centeredSlides != null) cfg.centeredSlides = toBool(ds.centeredSlides);

  // loop/rewind/speed/effect
  if (ds.loop != null) cfg.loop = toBool(ds.loop);
  if (ds.rewind != null) cfg.rewind = toBool(ds.rewind);
  const sp = toNumStrict(ds.speed);
  if (sp != null) cfg.speed = sp;
  if (ds.effect) cfg.effect = ds.effect;
  if (ds.sync) cfg.controller = { control: [] };

  // autoplay
  if (ds.autoplay != null) {
    const b = toBool(ds.autoplay);
    if (b) cfg.autoplay = { delay: toNumStrict(ds.autoplay) ?? 3000, disableOnInteraction: false };
    else cfg.autoplay = false;
  }

  // slide width (270px)
  if (ds.slideWidth) cfg.__slideWidth = String(ds.slideWidth).trim();

  return cfg;
}

  function bindControls(root, cfg) {
    const swiperEl = root.querySelector('.swiper');
    if (!swiperEl) return null;

    const ds = root.dataset;
    const paginationEl = root.querySelector('[data-swiper-pagination]') || root.querySelector('.swiper-pagination');
    const prevEl = root.querySelector('[data-swiper-prev]') || root.querySelector('.swiper-button-prev');
    const nextEl = root.querySelector('[data-swiper-next]') || root.querySelector('.swiper-button-next');

    if (ds.pagination != null && toBool(ds.pagination) && paginationEl) {
      cfg.pagination = { el: paginationEl, clickable: true };
    }
    if (ds.navigation != null && toBool(ds.navigation) && prevEl && nextEl) {
      cfg.navigation = { prevEl, nextEl };
    }

    return swiperEl;
  }

  // Match untuk slidesPerView numeric + padding row
  // slideWidth = ((W - 2P) - gap*(spv-1)) / spv
  function precalcEqualSlides(root, cfg, P) {
    const swiperEl = root.querySelector('.swiper');
    const slides = getSlides(root);
    if (!swiperEl || !slides.length) return false;

    const spv = cfg.slidesPerView;
    if (typeof spv !== 'number' || spv <= 0) return false;

    const W = swiperEl.clientWidth;
    if (!W) return false;

    const gap = cfg.spaceBetween ?? 0;
    const contentWidth = W - (2 * P);
    const slideWidth = (contentWidth - (gap * (spv - 1))) / spv;

    slides.forEach(slide => {
      slide.style.width = `${slideWidth}px`;
      slide.style.flexShrink = '0';
    });

    cfg.slidesPerView = 'auto';
    return true;
  }

  function normalize(cfg, slideCount) {
    if (slideCount <= 0) return { ...cfg, __skip: true };

    if (cfg.rewind) cfg.loop = false;

    if (slideCount === 1) {
      cfg.loop = false;
      cfg.rewind = false;
      cfg.autoplay = false;
      delete cfg.navigation;
      delete cfg.pagination;
      return cfg;
    }

    if (cfg.loop && typeof cfg.slidesPerView === 'number') {
      if (slideCount <= Math.ceil(cfg.slidesPerView)) cfg.loop = false;
    }

    cfg.parallax = true;
    return cfg;
  }

  function syncEdgeClasses(root, instance) {
    if (!root || !instance) return;

    root.classList.toggle('is-beginning', !!instance.isBeginning);
    root.classList.toggle('is-end', !!instance.isEnd);
  }

  function initOne(root) {
    if (!isEl(root)) return null;
    if (root.__swiperInstance) return root.__swiperInstance;
    if (root.dataset.swiperInited === '1') return null;
    if (typeof window.Swiper === 'undefined') return null;

    const swiperEl = root.classList.contains('swiper') ? root : root.querySelector('.swiper');
    const wrapperEl = root.classList.contains('swiper-wrapper') ? root : root.querySelector('.swiper-wrapper');
    if (!swiperEl || !wrapperEl) return null;

    // hide dulu biar tidak flash
    root.classList.remove('is-ready');

    // bersihin sisa loop lama
    cleanupDuplicates(root);
    cleanupWrapperInline(root);

    const slides = getSlides(root);
    if (!slides.length) return null;

    let cfg = readDataset(root);
    cfg = normalize(cfg, slides.length);
    if (cfg.__skip) return null;

    // baca --slider-row dari template/CSS
    const P = ensureSliderRow(root);

    // Karena padding sudah dikerjakan CSS: .swiper { padding: 0 var(--slider-row); }
    // Jangan dobel offset
    if (root.dataset.slidesOffsetBefore == null) {
      cfg.slidesOffsetBefore = 0;
    }
    if (root.dataset.slidesOffsetAfter == null) {
      cfg.slidesOffsetAfter = 0;
    }

    // hitung width jika slidesPerView numeric (mis "3")
    precalcEqualSlides(root, cfg, P);

    const el = bindControls(root, cfg);
    if (!el) return null;

    // Init tanpa flash: init:false -> prepare -> init()
    cfg.init = false;

    const instance = new Swiper(el, cfg);
    instance.on('init slideChange reachBeginning reachEnd fromEdge resize update lock unlock', () => {
      syncEdgeClasses(root, instance);
    });

    // init + set posisi awal + reveal
    instance.init();

    const startIndex = Number.isFinite(cfg.initialSlide) ? cfg.initialSlide : 0;
    if (instance.params.loop && typeof instance.slideToLoop === 'function') {
      instance.slideToLoop(startIndex, 0, false);
    } else {
      instance.slideTo(startIndex, 0, false);
    }
    syncEdgeClasses(root, instance);

    root.__swiperInstance = instance;
    root.dataset.swiperInited = '1';

    // tampilkan setelah benar-benar siap
    requestAnimationFrame(() => root.classList.add('is-ready'));

    return instance;
  }

  function initAll(scope = document) {
    const base = isEl(scope) ? scope : document;
    const roots = base.querySelectorAll('[data-swiper]');
    const instances = [];
    roots.forEach(root => {
      const inst = initOne(root);
      if (inst) instances.push(inst);
    });

    // sync swipers by data-sync group
    const groups = {};
    base.querySelectorAll('[data-sync]').forEach(root => {
      const inst = root.__swiperInstance;
      const syncGroup = root.dataset.sync;
      if (inst && syncGroup) {
        if (!groups[syncGroup]) groups[syncGroup] = [];
        if (!groups[syncGroup].includes(inst)) groups[syncGroup].push(inst);
      }
    });

    Object.keys(groups).forEach(groupName => {
      const groupInsts = groups[groupName];
      if (groupInsts.length > 1) {
        groupInsts.forEach(inst => {
          if (inst.__synced) return;
          inst.__synced = true;

          // Sync via events
          inst.on('slideChange', () => {
            const index = inst.activeIndex;
            groupInsts.forEach(other => {
              if (other !== inst && other.activeIndex !== index) {
                other.slideTo(index);
              }
            });
          });

          // Also try standard controller if available
          if (inst.controller) {
            inst.controller.control = groupInsts.filter(i => i !== inst);
          }
        });
      }
    });

    return instances;
  }

  function destroyAll(scope = document) {
    const base = isEl(scope) ? scope : document;
    base.querySelectorAll('[data-swiper]').forEach(root => {
      if (root.__swiperInstance) {
        root.__swiperInstance.destroy(true, true);
        root.__swiperInstance = null;
      }
      root.dataset.swiperInited = '0';
      cleanupDuplicates(root);
      cleanupWrapperInline(root);
      root.classList.remove('is-ready');
    });
  }

  function initCommentSwipers(scope = document) {
    if (typeof window.Swiper === 'undefined') return;

    function destroySwiper(el) {
      if (!el) return;
      const instance = el.swiper || el.__swiperInstance;
      if (instance) {
        instance.destroy(true, true);
        el.__swiperInstance = null;
        el.dataset.swiperInited = '0';
      }
    }

    function getSlideKey(slide, index) {
      return slide.dataset.commentSlideKey || String(index);
    }

    function getOriginalSlides(wrapper) {
      const slides = Array.from(wrapper.children).filter(slide => !slide.classList.contains('swiper-slide-duplicate'));
      const seenKeys = {};

      return slides.filter((slide, index) => {
        const key = getSlideKey(slide, index);
        if (seenKeys[key]) return false;
        seenKeys[key] = true;
        return true;
      });
    }

    function alignSecondarySlides(mainEl, secondaryEl) {
      if (!mainEl || !secondaryEl) return;

      const mainWrapper = mainEl.querySelector('.swiper-wrapper');
      const secondaryWrapper = secondaryEl.querySelector('.swiper-wrapper');
      if (!mainWrapper || !secondaryWrapper) return;

      const mainKeys = getOriginalSlides(mainWrapper).map(getSlideKey);
      const secondarySlides = getOriginalSlides(secondaryWrapper);
      const slidesByKey = {};

      secondarySlides.forEach((slide, index) => {
        const key = getSlideKey(slide, index);
        slide.dataset.commentSlideKey = key;
        if (!slidesByKey[key]) slidesByKey[key] = slide;
      });

      secondaryWrapper.innerHTML = '';
      mainKeys.forEach(key => {
        let slide = slidesByKey[key];
        if (!slide) {
          slide = document.createElement('div');
          slide.className = 'swiper-slide';
          slide.dataset.commentSlideKey = key;
          slide.dataset.commentSlideEmpty = 'true';
        }
        secondaryWrapper.appendChild(slide);
      });
    }

    function setSecondaryActiveClass(swiper, index) {
      if (!swiper || !swiper.slides) return;
      const wrapper = swiper.wrapperEl || swiper.el.querySelector('.swiper-wrapper');
      const slides = wrapper ? getOriginalSlides(wrapper) : [];
      const isSingleSlide = slides.length <= 1;

      swiper.el.classList.toggle('is-single-slide', isSingleSlide);

      swiper.slides.forEach(slide => {
        slide.classList.remove('is-comment-sync-active');
        slide.style.opacity = isSingleSlide ? '1' : '0';
        slide.style.visibility = isSingleSlide ? 'visible' : 'hidden';
        slide.style.pointerEvents = isSingleSlide && slide.dataset.commentSlideEmpty !== 'true' ? 'auto' : 'none';
      });
      if (isSingleSlide) return;

      const activeSlide = Array.from(swiper.slides).find(slide => {
        const slideIndex = Number(slide.getAttribute('data-swiper-slide-index') || Array.prototype.indexOf.call(swiper.slides, slide));
        return !slide.classList.contains('swiper-slide-duplicate') && slideIndex === index;
      }) || swiper.slides[swiper.activeIndex];
      if (activeSlide) {
        activeSlide.classList.add('is-comment-sync-active');
        activeSlide.style.opacity = '1';
        activeSlide.style.visibility = 'visible';
        activeSlide.style.pointerEvents = activeSlide.dataset.commentSlideEmpty === 'true' ? 'none' : 'auto';
      }
    }

    function enableMainSwipe(swiper) {
      if (!swiper) return;
      swiper.allowTouchMove = true;
      swiper.params.allowTouchMove = true;
      swiper.params.simulateTouch = true;
      swiper.params.grabCursor = true;
      swiper.params.touchRatio = 1;
      swiper.params.touchAngle = 45;
      swiper.params.threshold = 5;
      if (typeof swiper.setGrabCursor === 'function') swiper.setGrabCursor();
    }

    function initCommentSwiperGroup(scope) {
      const base = scope && scope.querySelector ? scope : document;
      const mainEl = base.querySelector('.commentMain-swiper');
      const headEl = base.querySelector('.commentHead-swiper');
      const moreEl = base.querySelector('.commentMore-swiper');
      if (!mainEl) return;

      destroySwiper(headEl);
      destroySwiper(moreEl);
      alignSecondarySlides(mainEl, headEl);
      alignSecondarySlides(mainEl, moreEl);

      const secondaryConfig = {
        slidesPerView: 1,
        spaceBetween: 0,
        effect: 'fade',
        fadeEffect: {
          crossFade: true
        },
        allowTouchMove: false,
        speed: 500,
        observer: true,
        observeParents: true
      };

      const headSwiper = headEl ? new Swiper(headEl, secondaryConfig) : null;
      const moreSwiper = moreEl ? new Swiper(moreEl, secondaryConfig) : null;
      let mainSwiper = mainEl.swiper || mainEl.__swiperInstance;
      const mainAutoplayRaw = mainEl.dataset.autoplay;
      const mainAutoplayEnabled = mainAutoplayRaw != null && toBool(mainAutoplayRaw);
      const mainAutoplayDelay = toNumStrict(mainAutoplayRaw) ?? 4000;

      if (!mainSwiper) {
        mainSwiper = new Swiper(mainEl, {
          slidesPerView: 1,
          spaceBetween: 16,
          effect: 'slide',
          loop: true,
          allowTouchMove: true,
          simulateTouch: true,
          grabCursor: true,
          touchRatio: 1,
          touchAngle: 45,
          threshold: 5,
          autoplay: mainAutoplayEnabled ? {
            delay: mainAutoplayDelay,
            disableOnInteraction: false
          } : false,
          speed: 500,
          observer: true,
          observeParents: true,
          pagination: {
            el: mainEl.querySelector('.swiper-pagination') || '.swiper-pagination',
            clickable: true
          }
        });
        mainEl.__swiperInstance = mainSwiper;
        mainEl.dataset.swiperInited = '1';
      }

      enableMainSwipe(mainSwiper);

      function syncSecondarySwipers(speed) {
        const activeIndex = Number.isFinite(mainSwiper.realIndex) ? mainSwiper.realIndex : mainSwiper.activeIndex;
        if (headSwiper && headSwiper.realIndex !== activeIndex) headSwiper.slideTo(activeIndex, speed);
        if (moreSwiper && moreSwiper.realIndex !== activeIndex) moreSwiper.slideTo(activeIndex, speed);
        setSecondaryActiveClass(headSwiper, activeIndex);
        setSecondaryActiveClass(moreSwiper, activeIndex);
      }

      mainSwiper.on('slideChange', () => syncSecondarySwipers(500));
      mainSwiper.on('transitionStart', () => syncSecondarySwipers(500));
      syncSecondarySwipers(0);

      mainEl.dataset.swiperSynced = 'true';
      if (headEl) {
        headEl.__swiperInstance = headSwiper;
        headEl.dataset.swiperInited = '1';
      }
      if (moreEl) {
        moreEl.__swiperInstance = moreSwiper;
        moreEl.dataset.swiperInited = '1';
      }
    }

    const base = isEl(scope) ? scope : document;
    const commentScopes = base.matches && base.matches('.commentWrap.--comment_v2')
      ? [base]
      : base.querySelectorAll('.commentWrap.--comment_v2');
    if (commentScopes.length) {
      commentScopes.forEach(initCommentSwiperGroup);
    } else {
      initCommentSwiperGroup(base);
    }
  }

  function initAppendedCommentSwiper(scope = document) {
    const base = isEl(scope) ? scope : document;

    requestAnimationFrame(() => {
      initCommentSwipers(base);
    });
  }

  window.SwiperFactory = { initAll, initOne, destroyAll, initCommentSwipers };
  window.initAppendedCommentSwiper = initAppendedCommentSwiper;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initAll();
      initCommentSwipers();
    });
  } else {
    initAll();
    initCommentSwipers();
  }

  // Recalc saat resize (biar "3 per view" tetap match)
  let t;
  window.addEventListener('resize', () => {
    clearTimeout(t);
    t = setTimeout(() => {
      document.querySelectorAll('[data-swiper]').forEach(root => {
        const inst = root.__swiperInstance;
        if (!inst) return;

        // hanya recalc untuk dataset spv numeric
        const raw = (root.dataset.slidesPerView || '').trim();
        const spvNum = toNumStrict(raw);
        if (spvNum == null) return;

        // baca ulang row & hitung width
        const sb = toNumStrict(root.dataset.spaceBetween) ?? 0;
        const P = ensureSliderRow(root);

        // hitung ulang width
        const cfg = { slidesPerView: spvNum, spaceBetween: sb };
        precalcEqualSlides(root, cfg, P);

        inst.params.slidesPerView = 'auto';
        inst.params.spaceBetween = sb;
        inst.update();
      });
    }, 120);
  });
})();

//////////////////////////////////// BOX FIXED VISIBILITY TOGGLE ////////////////////////////////////
// box fixed visibility toggle
function initFooterVisibilityToggle() {
	const footerMain = document.querySelector('.footer');
	const boxFixed = document.querySelector('.boxFixed');
	if (!footerMain || !boxFixed) return;
	// Bar bermodifier --sticky sudah mengatur dirinya lewat CSS sticky;
	// menyembunyikannya di sini malah membuatnya hilang saat di-scroll.
	if (boxFixed.classList.contains('--sticky')) return;

	let lastScrollY = window.scrollY || window.pageYOffset || 0;
	const HIDE_THRESHOLD = 0.6;
	const SHOW_THRESHOLD = 0.5;

	const updateHiddenState = function (visibleRatio) {
		const currentScrollY = window.scrollY || window.pageYOffset || 0;
		const isScrollingDown = currentScrollY > lastScrollY;
		const isScrollingUp = currentScrollY < lastScrollY;
		lastScrollY = currentScrollY;

		const isHidden = boxFixed.classList.contains('is-hidden');

		if (!isHidden && isScrollingDown && visibleRatio >= HIDE_THRESHOLD) {
			boxFixed.classList.add('is-hidden');
			return;
		}

		if (isHidden && isScrollingUp && visibleRatio < SHOW_THRESHOLD) {
			boxFixed.classList.remove('is-hidden');
		}
	};

	if ('IntersectionObserver' in window) {
			const observer = new IntersectionObserver(function (entries) {
					const entry = entries[0];
					const viewportHeight = entry && entry.rootBounds ? entry.rootBounds.height : window.innerHeight;
					const visibleHeight = entry && entry.intersectionRect ? entry.intersectionRect.height : 0;
					const visibleRatio = viewportHeight > 0 ? (visibleHeight / viewportHeight) : 0;
					updateHiddenState(visibleRatio);
			}, { threshold: [0, 0.5, 0.6, 1] });
			observer.observe(footerMain);
			return;
	}

	const onScroll = function () {
			const rect = footerMain.getBoundingClientRect();
			const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 0;
			const visibleHeight = Math.max(0, Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0));
			const visibleRatio = viewportHeight > 0 ? (visibleHeight / viewportHeight) : 0;
			updateHiddenState(visibleRatio);
	};

	window.addEventListener('scroll', onScroll, { passive: true });
	window.addEventListener('resize', onScroll);
	onScroll();
}

document.addEventListener('DOMContentLoaded', initFooterVisibilityToggle);
// .boxFixed.--sticky : tandai kapan bar-nya sedang menempel di dasar viewport.
// CSS tidak bisa membedakan sticky yang "stuck" dari yang sudah lepas, padahal
// tampilannya beda — menempel pakai bayangan, lepas pakai garis pemisah.
// Kembaran initBoxFixedStuckState() di js/desktop/source/main.js.
//
// Tidak bergantung pada struktur parent (#page1 > .content_article > bar maupun
// #page1 > main.mainContent > .content_article > bar): yang dibaca hanya
// getBoundingClientRect() bar terhadap dasar viewport.
//  - Bar yang belum ada saat DOMContentLoaded (dirender JS belakangan) ditangkap
//    MutationObserver — hanya sampai bar pertama ketemu atau 5 detik setelah
//    `load`, supaya halaman tanpa bar tidak dipantau terus.
//  - Satu set bar, satu listener scroll/resize, satu ResizeObserver: aman kalau
//    ada lebih dari satu bar atau fungsi terpanggil lagi.
//  - Dasar viewport = min(innerHeight, clientHeight): sticky menempel di atas
//    scrollbar horizontal, sedangkan innerHeight ikut menghitungnya.
function initBoxFixedStuckState() {
	if (initBoxFixedStuckState.done) return;
	initBoxFixedStuckState.done = true;

	const SELECTOR = '.boxFixed.--sticky';
	const bars = new Set();
	let ticking = false;
	let listening = false;
	let resizeObserver = null;
	let mutationObserver = null;

	const update = function () {
		ticking = false;
		const limit = Math.min(window.innerHeight, document.documentElement.clientHeight || window.innerHeight);
		const list = Array.from(bars);
		// baca dulu semua, tulis kemudian: tidak ada layout thrashing
		const rects = list.map(function (bar) { return bar.getBoundingClientRect(); });
		list.forEach(function (bar, i) {
			if (!bar.isConnected) {
				bars.delete(bar);
				if (resizeObserver) resizeObserver.unobserve(bar);
				return;
			}
			const rect = rects[i];
			// Bar display:none (mis. plus/checkout sebelum ditampilkan) berukuran 0: bukan "stuck".
			const rendered = rect.width > 0 || rect.height > 0;
			// Menempel selama sisi bawahnya masih di dasar viewport atau lebih bawah.
			bar.classList.toggle('--stuck', rendered && Math.round(rect.bottom) >= limit - 1);
		});
	};
	const onScroll = function () {
		if (ticking) return;
		ticking = true;
		window.requestAnimationFrame(update);
	};

	const watch = function (bar) {
		if (bars.has(bar)) return;
		bars.add(bar);

		if (!listening) {
			listening = true;
			// rAF hanya untuk scroll yang beruntun; resize dan perubahan ukuran
			// elemen jarang terjadi, jadi dihitung langsung supaya tidak ada jeda.
			window.addEventListener('scroll', onScroll, { passive: true });
			window.addEventListener('resize', update);
			// Bar yang awalnya display:none (mis. plus/checkout) baru punya ukuran
			// setelah ditampilkan JS halaman, dan itu tidak memicu scroll/resize.
			// Tinggi dokumen berubah (konten bertambah/berkurang) juga mengubah
			// stuck tanpa scroll — dipantau lewat <html>.
			if ('ResizeObserver' in window) {
				resizeObserver = new ResizeObserver(update);
				resizeObserver.observe(document.documentElement);
			}
		}
		if (resizeObserver) resizeObserver.observe(bar);
	};

	const scan = function (root) {
		let found = false;
		if (root.matches && root.matches(SELECTOR)) {
			watch(root);
			found = true;
		}
		if (root.querySelectorAll) {
			root.querySelectorAll(SELECTOR).forEach(function (bar) {
				watch(bar);
				found = true;
			});
		}
		return found;
	};

	const stopWaiting = function () {
		if (!mutationObserver) return;
		mutationObserver.disconnect();
		mutationObserver = null;
	};

	scan(document);

	// Belum ada bar: tunggu yang dirender belakangan (hanya sampai ketemu / 5 detik setelah load).
	if (!bars.size && 'MutationObserver' in window) {
		mutationObserver = new MutationObserver(function (mutations) {
			let found = false;
			mutations.forEach(function (m) {
				m.addedNodes.forEach(function (node) {
					if (node.nodeType === 1 && scan(node)) found = true;
				});
			});
			if (found) {
				stopWaiting();
				update();
			}
		});
		mutationObserver.observe(document.documentElement, { childList: true, subtree: true });
		window.addEventListener('load', function () { window.setTimeout(stopWaiting, 5000); }, { once: true });
	}

	update();
}

// Script bisa termuat setelah DOMContentLoaded (async/dinamis): jangan tunggu event yang sudah lewat.
if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', initBoxFixedStuckState);
} else {
	initBoxFixedStuckState();
}

//////////////////////////////////// COUNTDOWN PAYMENT ////////////////////////////////////
// countdown
function initPaymentCountdown(countdownEl) {
	const rawValue = (countdownEl.getAttribute('data-countdown') || '').trim();
	const rawDate = (countdownEl.getAttribute('data-date') || '').trim();
	const parts = rawValue.split(':').map((val) => parseInt(val, 10));
	let remaining = 0;
	let hasDateTarget = false;

	if (rawDate) {
			const [datePartRaw, timePartRaw] = rawDate.split(' ');
			const dateParts = (datePartRaw || '').split('-').map((val) => parseInt(val, 10));
			const timeParts = (timePartRaw || '00:00').split(':').map((val) => parseInt(val, 10));
			if (dateParts.length === 3) {
					const [day, month, year] = dateParts;
					const hours = Number.isNaN(timeParts[0]) ? 0 : timeParts[0];
					const minutes = Number.isNaN(timeParts[1]) ? 0 : timeParts[1];
					const targetDate = new Date(year, month - 1, day, hours, minutes, 0, 0);
					const diffMs = targetDate.getTime() - Date.now();
					remaining = Math.max(0, Math.floor(diffMs / 1000));
					hasDateTarget = true;
			}
	}

	if (!hasDateTarget) {
			if (parts.length === 3) {
					remaining = (parts[0] * 3600) + (parts[1] * 60) + parts[2];
			} else if (parts.length === 2) {
					remaining = (parts[0] * 3600) + (parts[1] * 60);
			} else if (parts.length === 1) {
					remaining = Number.isNaN(parts[0]) ? 0 : parts[0];
			}
	}

	const formatTime = (totalSeconds) => {
			const days = Math.floor(totalSeconds / 86400);
			const hours = Math.floor(totalSeconds / 3600);
			const minutes = Math.floor((totalSeconds % 3600) / 60);
			const seconds = totalSeconds % 60;
			const hourInDay = Math.floor((totalSeconds % 86400) / 3600);

			if (totalSeconds >= 86400) {
					return `${days}d ${String(hourInDay).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
			}
			if (totalSeconds >= 3600) {
					return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
			}
			return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
	};

	let timerId = null;
	const tick = () => {
			countdownEl.textContent = formatTime(remaining);
			if (remaining <= 0) {
					clearInterval(timerId);
			} else {
					remaining -= 1;
			}
	};

	tick();
	timerId = setInterval(tick, 1000);
}

document.querySelectorAll('[data-countdown]').forEach(initPaymentCountdown);

// //////////////////////////////////// ACCORDION ////////////////////////////////////
(function () {
    // NOTE:
    // data-accordion-mode="single"   → hanya 1 item terbuka
    // data-accordion-mode="multiple" → bisa buka/tutup item bebas (default)

    function getAccordionBody(toggle) {
        return document.getElementById(toggle.getAttribute('aria-controls'));
    }

    function openAccordion(toggle, body) {
        body.hidden = false;

        body.style.height = '0px';
        body.style.opacity = '0';

        requestAnimationFrame(() => {
            body.classList.add('is-open');
            toggle.classList.add('is-open');

            body.style.height = `${body.scrollHeight}px`;
            body.style.opacity = '1';

            toggle.setAttribute('aria-expanded', 'true');
            body.setAttribute('aria-hidden', 'false');
        });

        body.addEventListener('transitionend', function handler(e) {
            if (e.propertyName !== 'height') return;

            body.style.height = 'auto';
            body.style.opacity = '';
            body.removeEventListener('transitionend', handler);
        });
    }

    function closeAccordion(toggle, body) {
        body.style.height = `${body.scrollHeight}px`;
        body.style.opacity = '1';

        body.offsetHeight;

        // langsung remove is-open agar di mode single class-nya bergantian
        toggle.classList.remove('is-open');
        body.classList.remove('is-open');

        body.style.height = '0px';
        body.style.opacity = '0';

        toggle.setAttribute('aria-expanded', 'false');
        body.setAttribute('aria-hidden', 'true');

        body.addEventListener('transitionend', function handler(e) {
            if (e.propertyName !== 'height') return;

            body.hidden = true;
            body.style.height = '';
            body.style.opacity = '';

            body.removeEventListener('transitionend', handler);
        });
    }

    function setAccordionState(toggle, isOpen) {
        const body = getAccordionBody(toggle);
        if (!body) return;

        const currentlyOpen = toggle.getAttribute('aria-expanded') === 'true';

        if (currentlyOpen === isOpen) return;

        if (isOpen) {
            openAccordion(toggle, body);
        } else {
            closeAccordion(toggle, body);
        }
    }

    document.querySelectorAll('.accordionToggle').forEach(toggle => {
        const body = getAccordionBody(toggle);
        if (!body) return;

        const isOpen = toggle.getAttribute('aria-expanded') === 'true';

        toggle.classList.toggle('is-open', isOpen);
        body.classList.toggle('is-open', isOpen);

        body.hidden = !isOpen;
        body.style.height = isOpen ? 'auto' : '';
        body.setAttribute('aria-hidden', String(!isOpen));
    });

    document.addEventListener('click', function (e) {
        const toggle = e.target.closest('.accordionToggle');
        if (!toggle) return;

        const accordion = toggle.closest('.accordionBox');
        const mode = accordion?.dataset.accordionMode || 'multiple';
        const willOpen = toggle.getAttribute('aria-expanded') !== 'true';

        if (mode === 'single' && willOpen) {
            accordion.querySelectorAll('.accordionToggle').forEach(item => {
                if (item !== toggle) {
                    setAccordionState(item, false);
                }
            });
        }

        setAccordionState(toggle, willOpen);
    });
})();

//////////////////////////////////// TOOLTIP ////////////////////////////////////
// Tooltip — mobile shows [data-type="tooltips"] on tap/click (desktop uses hover).
(function () {
    'use strict';

    function initTooltips() {
        var triggers = document.querySelectorAll('[data-type="tooltips"]');
        if (!triggers.length) return;

        function closeAll(except) {
            document.querySelectorAll('.tooltips.tooltips--show').forEach(function (tip) {
                if (tip !== except) tip.classList.remove('tooltips--show');
            });
        }

        triggers.forEach(function (trigger) {
            if (trigger.__tooltipReady) return;
            trigger.__tooltipReady = true;

            var text = trigger.getAttribute('data-text') || '';
            var placement = trigger.getAttribute('data-placement') || 'bottom';

            var tip = document.createElement('div');
            tip.className = 'tooltips tooltips--' + placement;
            tip.innerHTML = '<span>' + text + '</span>';
            trigger.appendChild(tip);

            trigger.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                var willShow = !tip.classList.contains('tooltips--show');
                closeAll(tip);
                tip.classList.toggle('tooltips--show', willShow);
            });
        });

        // Tap outside closes any open tooltip.
        document.addEventListener('click', function () {
            closeAll(null);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTooltips);
    } else {
        initTooltips();
    }
})();

