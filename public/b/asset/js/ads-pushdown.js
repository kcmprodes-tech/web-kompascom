////////////////////////////// ADS : PUSHDOWN //////////////////////////////////////
var closePushdown = document.querySelector('.ol_close_ad');
var pushdownBanner = document.querySelector('.pushdown-banner');
// var pushdown = document.querySelector('.pushdown');
// var pushdownHide = document.querySelector('.pushdown-hide');
// var kcmread  = document.querySelector('.kcm--read ');

//pushdownScroll 
function pushdownScroll() {   
    var sb = 0;
    var sbp = document.querySelector('.bapps-top');
    if(!!sbp) {
        var sbt = sbp.offsetHeight;
        if(!!sbt) {
            sb = sbt;
        }
    }
    // console.log(sb)
    var pd_height = 480 + 30 + sb; // sb means height smartbanner-top
    var st = document.documentElement.scrollTop || document.body.scrollTop || window.pageYOffset || window.scrollY;
    // console.log(st);
    if (st >= pd_height) {
        document.body.classList.add("ol_scroll");
    } else {
        document.body.classList.remove("ol_scroll");
    }
    //sticky header kompascom
    // if (kcmread != null) {
    //     var a = document.querySelector('.breadcum-new');
    //     var b = document.querySelector('.read__title');
    //     var c = document.querySelector('.read__date');
    //     var d = document.querySelector('#social--article');
    //     var e = document.querySelector('#js-banner-sticky');
    //     if (st > pd_height + (a?a.offsetHeight:0) + (b?b.offsetHeight:0) + (c?c.offsetHeight:0) + (d?d.offsetHeight:0) + (e?e.offsetHeight:0) + 50) {
    //         document.body.classList.add("ol_scroll_bar");            
    //     } else {
    //         document.body.classList.remove("ol_scroll_bar");
    //     }
    // }      
}
if(!!pushdownBanner) {
    window.addEventListener("scroll", pushdownScroll);
}
 
//close pushdown
if (closePushdown != null) {
    closePushdown.addEventListener("click", function(){
        window.removeEventListener("scroll", pushdownScroll); 
        pushdownBanner.style.display = "none";
        pushdownBanner.classList.remove("pushdown-banner");
        pushdownBanner.classList.add("pushdown-hide");
        document.body.classList.remove("ol_scroll");
        // document.body.classList.remove("pushdown");
    });
}

// apps promo delay function
let apr = document.querySelector('.ol_promo');
if(!!apr) {
    let asw = parseInt(apr.dataset.oltimer);
    // console.log(asw)
    if(asw > 0) {
        let apt = setInterval(function(){
            asw--;
            // console.log(asw);
            if(asw == 0) {
                apr.classList.add('show');
                clearInterval(apt);
            }
        }, 1000);
    } else {
        apr.classList.add('show');
    }
}

///////////////////////////////// ADS : HORAD /////////////////////////////////////
////=include '../partials/ads-horad.js'
