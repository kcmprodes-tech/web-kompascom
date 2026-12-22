////////////////////////////////// SMART BANNER ///////////////////////////////////
/// user agent parser ///
var opt_ = {
	st: '_appSt_24091649',
	ins: '_appIns_24091649',
	cl: '_appCl_24091649',
	daysHidden: 1,
	daysReminder: 1,
	title: 'Kompas.com App',
	desc: 'Baca artikel lebih nyaman dan mudah melalui aplikasi Kompas.com',
	lang: 'us',
	button: 'Dapatkan',
	rating: 4.4,
	icon: {
		ios: 'apple-touch-icon',
		android: 'android-touch-icon'
	},
	appid: {
		ios: '535483055',
		android: 'com.ertanto.kompas.official'
	},
	store: {
		ios: 'di App Store',
		android: 'di Google Play'
	},
	price: {
		ios: 'Dapatkan',
		android: 'Dapatkan'
	}
}

var Smartbanner_ = function(opt_){
	var ua = navigator.userAgent;
	//console.log(opt_.title);
	this.ua = ua;
	this.root = document.getElementsByClassName('root')[0];
	this.bapps = document.getElementById('smartbanner');
	var runningStandAlone = navigator.standalone;
	
	// check kukis close
	var cs = c_Check_(opt_.st);
	var cc = c_Check_(opt_.cl);
	var ci = c_Check_(opt_.ins);

	// check state, if undefined, create with state = 1 (default)
	if(!cs) {
		console.log('check state,'+cs)
		// alert('reset cookies, set cookies 24/09 16:50')
		c_Set_(opt_.st, 1, 365, 24);
	}

    if(!!cc) {
        document.body.classList.remove('bapps-show');
    }
	
	if(!!cc || !!ci) {
		return
	}

	// klo nggak ada class bapps
	if(!this.root) {
		return;
	}
	// klo nggak ada class bapps
	if(!this.bapps) {
		return;
	}

	var android = new RegExp(/(android|webos|palm\sos|qnx|bada|rim\stablet\sos|meego|sailfish|contiki)[\/\s-]?([\w\.]*)/i);		
	var ios = new RegExp(/ip[honead]{2,4}(?:.*os\s([\w]+)\slike\smac|;\sopera)/i);

	// cek device os
	if (ios.exec(this.ua)) {
		this.type = 'ios';
	} else 
	if (android.exec(this.ua)) {
		this.type = 'android';
	} else {
		this.type = 'other';
	}

	// klo tipenya selain ios/android 
	//this.info();
	if(!this.type || this.type=='other' || runningStandAlone) {
		return;
	}

	// generate link
	this.genLink = {
		//ios: 'https://itunes.apple.com/' + opt_.lang + '/app/id' + opt_.appid[this.type] + "?mt=8",
		//android: 'https://play.google.com/store/apps/details?id='+ opt_.appid[this.type] +'&hl=id'
		ios: 'https://apps.apple.com/app/apple-store/id' + opt_.appid[this.type] + "?pt=394335&ct=Mobile%20Web%20Smart%20Banner&mt=8",
		android: 'https://play.google.com/store/apps/details?id='+ opt_.appid[this.type] +'&referrer=utm_source%3Dsmart%2520app%2520banner%26utm_medium%3Dreferral%26utm_campaign%3DKompas.com%2520Mobile%2520Web%2520Smart%2520Banner'
	}
	
	this.create();
	this.show();
}

Smartbanner_.prototype = {
	//constructor: smartbanner,

	info: function(){
		var i = document.createElement('div');
		i.className = 'bapps__log';
		i.innerHTML = this.ua + ' - ' + this.type;
		document.body.append(i);
	},

	useragent: function(){
		var android = new RegExp(/(android|webos|palm\sos|qnx|bada|rim\stablet\sos|meego|sailfish|contiki)[\/\s-]?([\w\.]*)/i);		
		var ios = new RegExp(/ip[honead]{2,4}(?:.*os\s([\w]+)\slike\smac|;\sopera)/i);

		var ci = ios.exec(this.ua);
		var ca = android.exec(this.ua);

		if(!!ci) {
			return ci;
		} else if(!!ca) {
			return ca;
		} else {
			return;
		}
	},

	create: function() {
		var icon;
		//var pr = document.getElementsByClassName('root')[0];
		var rel = document.querySelectorAll('link[rel="'+ opt_.icon[this.type] +'"]')[0];
		var link = this.genLink[this.type];
		// var rate = opt_.rating / 5 * 100;
		//console.log(rate);
		if(!!rel) {
			icon = rel.getAttribute('href');
		}
		
		// var c = document.createElement('div');
		// c.className = 'bapps -' + this.type;
		// c.innerHTML = '<div class="bapps__wrap">' +
		// 			'<div class="bapps__left">' + 
		// 				'<a class="bapps__close" href="javascript:void(0);">&times;</a>' +
		// 				(!!icon?'<div class="bapps__icon" style="background-image:url('+icon+')"></div>':'') + 
		// 			'</div>' + 
		// 			'<div class="bapps__info">' + 
		// 				//'<div class="bapps__title">' + opt_.title + '</div>' + 
		// 				'<div class="bapps__desc">' + opt_.desc + '</div>' + 
		// 				//'<div class="bapps__rating">' +
		// 				//'<span class="bg"></span>' +
		// 				// '<span class="fg"></span>' +
		// 				//'<span class="fg" style="width: '+ Math.floor(rate) +'%"></span>' +
		// 				//'</div>' + 
		// 				//'<div class="bapps__store">' + opt_.price[this.type] + ' ' + opt_.store[this.type] + '</div>' + 
		// 			'</div>' + 
		// 			'<div class="bapps__right">' + 
		// 				'<div class="bapps__btn">' + opt_.button + '</div>' +
		// 			'</div>' + 
		// 			'<a class="bapps__link" href="' + link + '">' +
		// 			'</a>' +
		// 			'</div>';

		if(!!this.root) {
			//pr.append(c);
			//var ca = this.root.getElementsByClassName('content_article')[0];
			//var hd = this.root.getElementsByClassName('header')[0];
			//ca.insertBefore(c, hd);

            // set link value
            let lnk = this.bapps.querySelector('.bapps__link');
            this.bapps.classList.add('-'+this.type);
            if(!!lnk) {
                // console.log(lnk)
                lnk.setAttribute('href',link);
            }

			var btn = this.root.getElementsByClassName('bapps__btn')[0];
			var cls = this.root.getElementsByClassName('bapps__close')[0];
			if(!!btn) {
				btn.addEventListener('click', this.install.bind(this), false);
			}
			
			if(!!cls) {
				cls.addEventListener('click', this.hide.bind(this), false);
			}
		}

	},

	show: function(){
		// document.body.classList.add('bapps-show');
		document.body.classList.remove('bapps-hide');
	},
	
	hide: function(){
		document.body.classList.remove('bapps-show');
		document.body.classList.add('bapps-hide');
		let cstate = c_get_(opt_.st);
		if(!!cstate) {
			if(cstate == 1) {
				c_Set_(opt_.cl, 1, 1, 0.0166667); // 2 jam off // 1.000002 minutes -1
				c_Set_(opt_.st, 2, 365, 24);
			} else if(cstate == 2){
				c_Set_(opt_.cl, 1, 1, 0.0833333); // 24 jam off // 4.999998 min -2
				c_Set_(opt_.st, 3, 365, 24);
			} else if(cstate == 3){
				c_Set_(opt_.cl, 1, 1, 0.25); // 7 hari off // 15 min -3
				c_Set_(opt_.st, 4, 365, 24);
			} else if(cstate == 4){
				c_Set_(opt_.cl, 1, 1, 1); // 30 hari off // i hour -4
				c_Set_(opt_.st, 4, 365, 24);
			} else {
				c_Set_(opt_.st, 1, 365, 24);
			}
			// console.log(cstate)
		}
	},
	
	install: function(){
		//console.log('install')
		document.body.classList.remove('bapps-show');
		document.body.classList.add('bapps-hide');
		c_Set_(opt_.st, 4, 365, 24);
		// c_Set_(opt_.ins, 1, opt_.daysReminder, 24);
	}
}

var y_ = new Smartbanner_(opt_);

/// liftdown 
/// kukis
function c_Set_(cname, cvalue, exdays, exhours) {
    var d = new Date();
    d.setTime(d.getTime() + (exdays*exhours*60*60*1000));
    var expires = "expires=" + d.toGMTString();
    // document.cookie = cname + "=" + cvalue + ";" + expires + "; path=/; domain=kompas.com; SameSite=None; Secure"; // live setting
    // document.cookie = cname + "=" + cvalue + ";" + expires + "; path=/; SameSite=None;"; // dummy setting
    document.cookie = cname + "=" + cvalue + ";" + expires + "; path=/;"; // localhost setting
    //console.log(expires)
}
function c_get_(cname) {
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
function c_Check_(cname) {
    var c = c_get_(cname);
    if (c != "") {
        return true
    } else {
		//console.log('f'+cname+c)
        return false
    }
}

