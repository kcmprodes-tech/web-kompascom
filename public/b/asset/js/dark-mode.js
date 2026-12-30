////////////////////////////////// DARK MDOE //////////////////////////////////////
let darkBtn = document.querySelectorAll(".js-darkToggle");
let darkWrap = document.querySelector(".js-darkWrapper");
let darkScheme = window.matchMedia("(prefers-color-scheme: dark)");
// console.log(darkScheme)

// tema dikunci: <body class="theme-light -theme-lock"> (atau theme-dark).
// tombol "Atur mode" tetap tampil tapi disabled; cookie _mode & pesan iframe diabaikan.
let darkLocked = document.body.classList.contains("-theme-lock");

if(darkLocked) {
    let disableDarkTriggers = function() {
        document.querySelectorAll(".js-darkWrapper").forEach(function(item){
            item.classList.add("-active");
        });
        document.querySelectorAll(".js-darkSetter").forEach(function(item){
            if(item.tagName === "BUTTON") {
                item.disabled = true;
            } else {
                item.setAttribute("tabindex", "-1");
            }
            item.setAttribute("aria-disabled", "true");
            item.style.opacity = "0.4";
            item.style.cursor = "not-allowed";
        });
    };
    // navpanel mobile dirender setelah script ini
    if(document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", disableDarkTriggers);
    } else {
        disableDarkTriggers();
    }
    // link navpanel (<a href="#">) jangan lompat ke atas
    document.addEventListener("click", function(e){
        if(e.target.closest(".js-darkSetter")) {
            e.preventDefault();
        }
    });
}

// wrapper exist?
if(!!darkWrap && !darkLocked) {
    darkWrap.classList.add('-active');

    // check localstorage
    checkTheme();

    // google optimize
    // document.getElementById('menu-darkmode').addEventListener('click', function(e){
    //     e.preventDefault()
    //     toggleDarkSetting(document.querySelector('.js-darkWrapper'));
    // })

    // atur (delegated — works for .js-darkSetter added after this script loads)
    document.addEventListener("click", function(e){
        let setter = e.target.closest(".js-darkSetter");

        if(!!setter && !!darkWrap) {
            e.preventDefault();
            toggleDarkSetting(darkWrap);
            return;
        }

        // close setting from bg back
        if(document.body.classList.contains("-dark-sheet") && !!darkWrap) {
            if(!darkWrap.contains(e.target) && !e.target.closest(".js-darkSetter")) {
                toggleDarkSetting(darkWrap);
            }
        }
    });
    
    // toggle action
    if(!!darkBtn) {
        darkBtn.forEach(function(item, index){
            item.addEventListener('click', function(){

                // close setting
                toggleDarkSetting(darkWrap);

                // mobile: don't touch .sso__option (it doesn't exist here).
                // close the open nav panel (#navpanel) toggled via body.menuopen
                document.body.classList.remove('menuopen');
                let burger = document.getElementById('menu-burger');
                if(!!burger) {
                    burger.classList.remove('active');
                    burger.setAttribute('aria-expanded', 'false');
                }

                // check scheme
                setTheme(item);
                
            });
        });
    }
// } else {
//     // if wrapper doesn't exist, set light theme
//     document.body.classList.toggle("theme-light");
}

function checkTheme() {
    // let currentTheme = localStorage.getItem("theme");

    // check value from cookies
    let currentTheme = getDarkCookies('_mode');

    // check current active scheme
    if (currentTheme == "dark" || currentTheme == "light") {
        // update okt 2023, reset first
        // check body if has class theme-dark it means in default was dark mode 
        if (document.body.classList.contains('theme-dark')) {
            document.body.classList.remove("theme-dark");
        }
        // get value from data-dark attribute
        let okn = document.querySelector(".js-darkToggle[data-dark='"+currentTheme+"']");
        if(!!okn) {
            okn.classList.add('-active');
        }
        document.body.classList.toggle("theme-"+currentTheme);
    } else {
        // if value doesn't contain dark/light, it means theme scheme set up to system
        // update okt 2023
        // check body if has class theme-dark it means in default was dark mode 
        if (document.body.classList.contains('theme-dark')) {
            let okd = document.querySelector(".js-darkToggle[data-dark='dark']");
            if(!!okd) {
                okd.classList.add('-active');
            }
        } else {
            let okn = document.querySelector(".js-darkToggle[data-dark='system']");
            if(!!okn) {
                okn.classList.add('-active');
            }
        }
    }    
}

function setTheme(el) {
    if(!!el) {

        // normilize first, remove all theme
        document.body.classList.remove("theme-dark");
        document.body.classList.remove("theme-light");

        // set button up to scheme's value
        document.querySelectorAll(".js-darkToggle").forEach(function(item, index){
            item.classList.remove('-active');
        }); 
        el.classList.add('-active');

        // get data attribute from button
        let dataBtn = el.getAttribute('data-dark');

        // akses iframe
        let iframeMsg = document.querySelectorAll(".darkMsg");
        if(!!iframeMsg) {
            iframeMsg.forEach(function(item){
                item.contentWindow.postMessage(dataBtn, "*");            
            })
        }

        // set cookies
        if(dataBtn == 'dark' || dataBtn == 'light') {
            document.body.classList.add("theme-"+dataBtn);
            // localStorage.setItem("theme", dataBtn);
            setDarkCookies('_mode', dataBtn, 365);

        } else {
            // localStorage.removeItem("theme");
            setDarkCookies('_mode', dataBtn, 365);
        }
        
    }
}

function toggleDarkSetting(el) {
	// console.log(el);
	if(!!el) {
		if ( (" " + el.className + " ").replace(/[\n\t]/g, " ").indexOf("-setting") > -1 ) {
			el.classList.remove('-setting');
			document.body.classList.remove('-dark-sheet');
		} else {
			el.classList.add('-setting');
			document.body.classList.add('-dark-sheet');
		}
	}
}
function setDarkCookies(cname, cvalue, exdays) {
    var d = new Date();
    d.setTime(d.getTime() + (exdays*24*60*60*1000));
    var expires = "expires=" + d.toGMTString();
    document.cookie = cname + "=" + cvalue + ";" + expires + "; path=/; domain=kompas.com; SameSite=None; Secure";
    // document.cookie = cname + "=" + cvalue + ";" + expires + "; path=/; SameSite=None;";
    // document.cookie = cname + "=" + cvalue + ";" + expires + "; path=/;";
}
function getDarkCookies(cname) {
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

window.addEventListener("message", function(event){
    // console.log(event.data)
    if (darkLocked) return;
    if (typeof event.data === "string") {
        if(event.data == 'system') {
            document.body.classList.remove("theme-dark");
            document.body.classList.remove("theme-light");
        }
        if(event.data == 'dark' || event.data == 'light') {
            document.body.classList.remove("theme-dark");
            document.body.classList.remove("theme-light");
            document.body.classList.add("theme-"+event.data);
        }
    }
});

