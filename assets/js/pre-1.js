"use strict";

function _typeof(e) {
    "@babel/helpers - typeof";
    return (_typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
        return typeof e
    } : function(e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
    })(e)
}
console.log("CTR_IMG_LAZY_LOADER"), window.CTR_IMG_LAZY_LOADER = new Blazy({
    loadInvisible: !0,
    src: "data-ctr-lazy-src",
    selector: ".ctr-lazy-image, [data-ctr-islazy]",
    breakpoints: [{
        width: 768,
        src: "data-ctr-lazy-mobile-src"
    }, {
        width: 1024,
        src: "data-ctr-lazy-tablet-src"
    }],
    success: function(e) {},
    error: function(e) {
        console.log("load image error", e.getAttribute("data-ctr-lazy-src")), e.setAttribute("src", e.getAttribute("data-ctr-lazy-src"))
    }
}), window.addEventListener("load", function() {
    window.CTR_IMG_LAZY_LOADER.revalidate()
});
for (var props = {
        ifep: {
            ctr__pageConfig: {
                declineUrl: "",
                successUrl: "",
                checkoutUrl: "",
                confirmUrl: "",
                cid: "FEF35240-D456-4AB3-890F-68A6FB65FAC8",
                gtmID: null,
                crmEndpoint: "https://sales-prod.tryemanagecrm.com/api",
                websaleApiUrl: "https://sales-prod.tryemanagecrm.com/api",
                fpUserInfoGetCode: "hjQxSRcBk48Gii/2xmzwb2d08D1sazWO3qzOLwiRwndnSQ3w9zNITw==",
                fpUserInfoPostCode: "hjQxSRcBk48Gii/2xmzwb2d08D1sazWO3qzOLwiRwndnSQ3w9zNITw==",
                sourceConfig: {
                    source: null
                }
            }
        }
    }, ids = Object.keys(props).map(function(e) {
        return "#" + e
    }).join(","), i = 0, len = (els = document.querySelectorAll(ids)).length; i < len; i++) {
    var el = els[i];
    (function(e) {
        console.log("[CRM - config::view]componentController", e);
        try {
            var t = e.addToCartEventName,
                o = e.ctr__pageConfig,
                n = e.ctrwowPackageVersion;
            window.__ctrPageConfiguration = o, n && n.length && (window.__ctrwowPackageVersion = n),
                function(o) {
                    if (o) {
                        var n = window.ctrwowUtils;
                        n.getDependencies(["https://cdnjs.cloudflare.com/ajax/libs/pubsub-js/1.7.0/pubsub.min.js"]).then(function() {
                            var t = document.querySelector(".ctr_wow_body");
                            t.addEventListener("keyup", function e() {
                                n.tracking.pushGtmTrackingEvent(o), t.removeEventListener("keyup", e), window.PubSub && window.PubSub.unsubscribe("show-exit-popup")
                            })
                        })
                    }
                }(t)
        } catch (e) {
            console.log("[CRM - config::view]componentController - ctr__pageConfig::error", window.__ctrPageConfiguration), console.log(e)
        }
    }).bind(el)(props[el.id])
}
for (i = 0, len = (items = document.querySelectorAll("#im05s4")).length; i < len; i++)(function() {
    var e, o = 0,
        n = 0,
        r = 0,
        i = 0,
        a = this,
        l = (a.hasAttribute("detect-swipe-up"), a.getAttribute("swipe-type") || null),
        c = a.getAttribute("overlap-class") || null,
        u = null,
        d = !1;

    function s(e, t) {
        e.forEach(function(e) {
            e.intersectionRatio ? a.classList.add("swipe-hidden") : a.classList.remove("swipe-hidden")
        })
    }

    function f() {
        if (window.ctrwowUtils.getDevice().mobile()) document.querySelector(".float-discount").addEventListener("touchstart", function(e) {
            o = e.changedTouches[0].screenX, r = e.changedTouches[0].screenY, "UP" === l && (document.documentElement.style.overflowY = "hidden")
        }), document.querySelector(".float-discount").addEventListener("touchend", function(e) {
            var t;
            n = e.changedTouches[0].screenX, i = e.changedTouches[0].screenY, "UP" === l && setTimeout(function() {
                document.documentElement.style.overflowY = "auto"
            }, 100), (t = document.querySelector(".swipe-url")) && ("UP" === l && i < r - 10 ? t.click() : "LEFT_RIGHT" === l && 10 <= Math.abs(n - o) && Math.abs(i - r) <= 20 ? t.click() : n < o - 20 && Math.abs(i - r) <= 30 && t.click())
        });
        else {
            var e = a.querySelector(".swipe-group");
            e && e.addEventListener("click", function() {
                var e = a.querySelector(".swipe-url");
                e && e.click()
            })
        }
    }

    function w() {
        var e = a.querySelector(".swipe-group");
        e && e.classList.remove("swipe-hidden")
    }

    function p() {
        for (var e = a.querySelector(".swipe-group"), t = e.getBoundingClientRect(), o = null, n = 0; n < u.length; n++) {
            var r = u[n].getBoundingClientRect();
            if (o = !(t.bottom <= r.top + 2 || t.top >= r.bottom - 2 || t.right <= r.left + 2 || t.left >= r.right - 2)) break
        }
        o ? e.classList.contains("swipe-hidden") || e.classList.add("swipe-hidden") : e.classList.contains("swipe-hidden") && e.classList.remove("swipe-hidden"), d = !1
    }

    function t() {
        var t;
        c ? (u = document.querySelectorAll("." + c), window.addEventListener("scroll", function() {
            d || (requestAnimationFrame(p), d = !0)
        }), window.addEventListener("resize", p), p()) : w(), f(), a.getAttribute("viewport-class") && (e = document.querySelectorAll("." + a.getAttribute("viewport-class")), t = new IntersectionObserver(s, {
            root: null,
            rootMargin: "0px",
            threshold: null
        }), Array.prototype.slice.call(e).forEach(function(e) {
            t.observe(e)
        }))
    }
    window.ctrwowUtils.isBuilderMode() && w(), 2 !== window.__CTRWOW_CONFIG.PAGE_TYPE && t(), window.addEventListener("load", function() {
        2 === window.__CTRWOW_CONFIG.PAGE_TYPE && t()
    })
}).bind(items[i])();
for (props = {
        i1vvuv: {
            "tracking-value": "",
            handleOnClick: ""
        },
        isxq6u: {
            "tracking-value": "",
            handleOnClick: ""
        },
        ioccfm: {
            "tracking-value": "",
            handleOnClick: ""
        },
        ixbh8u: {
            "tracking-value": "",
            handleOnClick: ""
        },
        ihdli4: {
            "tracking-value": "",
            handleOnClick: ""
        },
        icxsld: {
            "tracking-value": "",
            handleOnClick: ""
        },
        it4fg9: {
            "tracking-value": "",
            handleOnClick: ""
        },
        iup77h: {
            "tracking-value": "",
            handleOnClick: ""
        },
        iyru5s: {
            "tracking-value": "",
            handleOnClick: ""
        },
        ia0eow: {
            "tracking-value": "",
            handleOnClick: ""
        },
        i0axi: {
            "tracking-value": "",
            handleOnClick: ""
        }
    }, ids = Object.keys(props).map(function(e) {
        return "#" + e
    }).join(","), i = 0, len = (els = document.querySelectorAll(ids)).length; i < len; i++) {
    el = els[i];
    (function(s) {
        $(this).click(function(e) {
            var t = $("#wrapper"),
                o = $(this).attr("href"),
                n = $(this).attr("target"),
                r = $(this).attr("anchor");
            if (o && o.match(/({\[(\s|\S)*?\]})/g) && e.preventDefault(), !t.length) {
                var i = (s = s || {})["tracking-value"],
                    a = s.handleOnClick;
                if (i && window.ctrwowUtils.tracking.pushGtmTrackingEvent(i), a) try {
                    new Function(a)()
                } catch (e) {
                    console.warn("handleOnClick error: " + e)
                }
                if ("popup" == n && !window.ctrwowUtils.isPreviewMode()) {
                    e.preventDefault(), console.log("link popup click");
                    var l = $('div[ctrLinkContentId="'.concat(this.id, '"] .ctrwow-modal')),
                        c = '<iframe id="iframe" frameBorder="0" width="100%" height="100%" src="'.concat(o, '"></iframe>');
                    if (l) {
                        var u = $(l[0]).find(".ctr_modal_iframe");
                        u.length && $(u[0]).html(c), $(l[0]).addClass("show")
                    }
                    return
                }
                if (void 0 !== $(this).attr("call-to-action") && o && o.includes("ctr_fid")) return e.preventDefault(), console.log("link funnel click"), $(this).removeAttr("href"), void(window.location.href = o);
                if (r && "#" === r[0]) {
                    var d = document.querySelector(r);
                    d && d.scrollIntoView ? d.scrollIntoView({
                        behavior: "smooth"
                    }) : window.location.replace("".concat(o).concat(r)), e.preventDefault()
                }
            }
        })
    }).bind(el)(props[el.id])
}
for (props = {
        icvc: {}
    }, ids = Object.keys(props).map(function(e) {
        return "#" + e
    }).join(","), i = 0, len = (els = document.querySelectorAll(ids)).length; i < len; i++) {
    el = els[i];
    (function(e) {
        var t = e.htmlClass;
        if (console.log("run - onInitPage - onInitPage", t, this, this.tagName), window.ctrwowUtils) {
            var o = window.ctrwowUtils,
                n = function() {
                    setTimeout(function() {
                        return window.ctrwowUtils.addCommonLinkHandler()
                    }, 0), setTimeout(function() {
                        return window.ctrwowUtils.addCommonImageHandler()
                    }, 0), setTimeout(function() {
                        return window.ctrwowUtils.addCommonTextHandler()
                    }, 0)
                };
            if (o.isPreviewMode() || o.isBuilderMode()) return n(), void
            function(e) {
                try {
                    var t = (e || "").split(" ").filter(function(e) {
                            return e.length
                        }),
                        o = this.parentNode.parentNode.parentNode,
                        n = o.classList;
                    console.log("[publishPageUtils] htmlTag", t, e, o, n), t.forEach(function(e) {
                        return n.add(e)
                    })
                } catch (e) {
                    console.log("[onInitPage] e", e)
                }
            }.call(this, t);
            /complete|interactive|loaded/.test(document.readyState) ? n() : document.addEventListener("DOMContentLoaded", n, !1)
        }
    }).bind(el)(props[el.id])
}
for (i = 0, len = (items = document.querySelectorAll("#i887tu")).length; i < len; i++)(function() {
    var e, t = this,
        o = [],
        n = t.getAttribute("url"),
        r = t.getAttribute("box-title");

    function i(e) {
        return new RegExp(/({\[(\s|\S)*?\]})/g).test(e)
    }
    if (r && r.length) document.querySelectorAll('[title="'.concat(r, '"]')).forEach(function(e) {
        o.push(e), e.dataset.title = e.getAttribute("title"), e.removeAttribute("title")
    });
    else if (i(n) || n && (e = n, new RegExp(/[-a-zA-Z0-9@:%_\+.~#?&//=]{2,256}\.[a-z]{2,4}\b(\/[-a-zA-Z0-9@:%_\+.~#?&//=]*)?/gi).test(e))) {
        var a, l = document.querySelectorAll("a");
        if (!l.length) return;
        for (a = 0; a < l.length; a++) {
            var c = new RegExp(n, "gi"),
                u = decodeURI(l[a].href);
            i(n) && (c = new RegExp(n.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&"), "gi")), u.match(c) && !l[a].closest(".sticky-bar") && l[a].hasAttribute("call-to-action") && o.push(l[a])
        }
    }

    function d() {
        o.some(function(e) {
            return t = e.getBoundingClientRect(), o = t.top, n = t.bottom, r = t.width, i = t.height, a = window.innerHeight || document.documentElement.clientHeight, (0 < o || 0 < n) && o < a && 0 < r && 0 < i;
            var t, o, n, r, i, a
        }) ? !t.classList.contains("hidden") && t.classList.add("hidden") : t.classList.contains("hidden") && t.classList.remove("hidden")
    }
    setTimeout(function() {
        d();
        var e = window["__ctrStickyBarScrollEvent__".concat(t.id)] = d;
        window.addEventListener("scroll", e)
    }, 2e3)
}).bind(items[i])();
for (props = {
        ivi51q: {}
    }, ids = Object.keys(props).map(function(e) {
        return "#" + e
    }).join(","), i = 0, len = (els = document.querySelectorAll(ids)).length; i < len; i++) {
    el = els[i];
    (function(e) {
        try {
            if (console.log(e), window.ctrDebug && window.ctrDebug.run(this, "widget-disclaimer-gjs", e)) return !0;
            (function(o) {
                var n = {};

                function r(e) {
                    if (n[e]) return n[e].exports;
                    var t = n[e] = {
                        i: e,
                        l: !1,
                        exports: {}
                    };
                    return o[e].call(t.exports, t, t.exports, r), t.l = !0, t.exports
                }
                return r.m = o, r.c = n, r.d = function(e, t, o) {
                    r.o(e, t) || Object.defineProperty(e, t, {
                        enumerable: !0,
                        get: o
                    })
                }, r.r = function(e) {
                    "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
                        value: "Module"
                    }), Object.defineProperty(e, "__esModule", {
                        value: !0
                    })
                }, r.t = function(t, e) {
                    if (1 & e && (t = r(t)), 8 & e) return t;
                    if (4 & e && "object" == _typeof(t) && t && t.__esModule) return t;
                    var o = Object.create(null);
                    if (r.r(o), Object.defineProperty(o, "default", {
                            enumerable: !0,
                            value: t
                        }), 2 & e && "string" != typeof t)
                        for (var n in t) r.d(o, n, function(e) {
                            return t[e]
                        }.bind(null, n));
                    return o
                }, r.n = function(e) {
                    var t = e && e.__esModule ? function() {
                        return e.default
                    } : function() {
                        return e
                    };
                    return r.d(t, "a", t), t
                }, r.o = function(e, t) {
                    return Object.prototype.hasOwnProperty.call(e, t)
                }, r.p = "", r(r.s = 0)
            })([function(e, t, o) {
                function n(o, e) {
                    var n = o.getAttribute("active-widget-with-param") || "";
                    window.ctrwowUtils.isBuilderMode() || function() {
                        if ("" !== n) {
                            var e = n.split("="),
                                t = window.ctrwowUtils.link.getParameterByName(e[0]);
                            null != t && t.toLowerCase() === e[1].toLowerCase() && (o.style.display = "none")
                        }
                    }()
                }
                o.r(t), o.d(t, "default", function() {
                    return n
                })
            }]).default(this, e)
        } catch (e) {
            console.log("[widget-disclaimer-gjs] controller - exception handler"), console.log(e)
        }
        console.log("[widget-disclaimer-gjs]run controller")
    }).bind(el)(props[el.id])
}
for (props = {
        ibnenl: {
            showDay: !1,
            showHour: !0
        },
        ihezds: {
            showDay: !1,
            showHour: !0
        }
    }, ids = Object.keys(props).map(function(e) {
        return "#" + e
    }).join(","), i = 0, len = (els = document.querySelectorAll(ids)).length; i < len; i++) {
    el = els[i];
    (function(e) {
        try {
            if (console.log(e), window.ctrDebug && window.ctrDebug.run(this, "widget-countdown-gjs", e)) return !0;
            (function(o) {
                var n = {};

                function r(e) {
                    if (n[e]) return n[e].exports;
                    var t = n[e] = {
                        i: e,
                        l: !1,
                        exports: {}
                    };
                    return o[e].call(t.exports, t, t.exports, r), t.l = !0, t.exports
                }
                return r.m = o, r.c = n, r.d = function(e, t, o) {
                    r.o(e, t) || Object.defineProperty(e, t, {
                        enumerable: !0,
                        get: o
                    })
                }, r.r = function(e) {
                    "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
                        value: "Module"
                    }), Object.defineProperty(e, "__esModule", {
                        value: !0
                    })
                }, r.t = function(t, e) {
                    if (1 & e && (t = r(t)), 8 & e) return t;
                    if (4 & e && "object" == _typeof(t) && t && t.__esModule) return t;
                    var o = Object.create(null);
                    if (r.r(o), Object.defineProperty(o, "default", {
                            enumerable: !0,
                            value: t
                        }), 2 & e && "string" != typeof t)
                        for (var n in t) r.d(o, n, function(e) {
                            return t[e]
                        }.bind(null, n));
                    return o
                }, r.n = function(e) {
                    var t = e && e.__esModule ? function() {
                        return e.default
                    } : function() {
                        return e
                    };
                    return r.d(t, "a", t), t
                }, r.o = function(e, t) {
                    return Object.prototype.hasOwnProperty.call(e, t)
                }, r.p = "", r(r.s = 0)
            })([function(e, t, o) {
                function n(r, e) {
                    var i, a = r.querySelector(".ex_day"),
                        l = r.querySelector(".ex_hour"),
                        c = r.querySelector(".ex_minute"),
                        u = r.querySelector(".ex_second"),
                        d = r.querySelector(".ex_milisecond"),
                        s = d ? 7 : 1e3,
                        f = r.querySelector(".ending-message"),
                        w = r.hasAttribute("countinuecount") || !1,
                        p = r.hasAttribute("goalday") || !1,
                        t = r.hasAttribute("trigger") || !1,
                        m = e.flipper;

                    function o() {
                        var e = 24 * (a ? Number(a.textContent) : 0) * 60 * 60 * 1e3 + 60 * (l ? Number(l.textContent) : 0) * 60 * 1e3 + 60 * (c ? Number(c.textContent) : 0) * 1e3 + 1e3 * (u ? Number(u.textContent) : 0),
                            t = Date.parse(new Date),
                            o = new Date(t + e),
                            n = window.localStorage.getItem("ctr__countdown_endtime");
                        p && r.getAttribute("goalday") ? ((o = new Date(r.getAttribute("goalday"))).setDate(o.getDate() + 1), o.setHours(0, 0, 0, 0)) : w && (n && (n = new Date(n), o = t < Date.parse(n) ? n : o), window.localStorage.setItem("ctr__countdown_endtime", o)),
                            function(t) {
                                var o = null,
                                    n = 100;

                                function e() {
                                    n < 1 && (n = 100), --n;
                                    var e = function(e) {
                                        var t = Date.parse(e) - Date.parse(new Date);
                                        t < 0 && (t = 0);
                                        var o = Math.floor(t / 1e3 % 60),
                                            n = Math.floor(t / 1e3 / 60 % 60),
                                            r = Math.floor(t / 36e5 % 24);
                                        return {
                                            total: t,
                                            days: Math.floor(t / 864e5),
                                            hours: r,
                                            minutes: n,
                                            seconds: o
                                        }
                                    }(t);
                                    e.total <= 0 && (n = 0, clearInterval(o), f && !window.hasMutation && (r.querySelector(".countdown").classList.add("hidden"), f.classList.add("show")), window.ctrwowUtils && window.ctrwowUtils.events.emit("countdownComplete")),
                                        function() {
                                            for (var e = arguments.length, t = new Array(e), o = 0; o < e; o++) t[o] = arguments[o];
                                            for (var n = 0, r = t; n < r.length; n++) {
                                                var i = r[n],
                                                    a = i[0],
                                                    l = i[1];
                                                a && (a.textContent = l < 10 ? "0" + l : l)
                                            }
                                        }([c, e.minutes], [u, e.seconds], [l, e.hours], [a, e.days], [d, n])
                                }
                                e(), o = setInterval(e, s)
                            }(o), m && (i = new FlipDown(o.getTime() / 1e3, r.querySelector(".flipdown"))) && i.reinitial()
                    }
                    m ? window.ctrwowUtils.getDependencies(["https://cdn.wowsuite.ai/ctrwow/public-assets/ctr-widgets/flipdown.js"], {
                        delayUntilInteract: !1
                    }).then(function() {
                        console.log("loaded flipper libary"), t ? window.ctrwowUtils.events.on("initCountDownWidget", o) : o()
                    }) : t ? window.ctrwowUtils.events.on("initCountDownWidget", o) : o()
                }
                o.r(t), o.d(t, "default", function() {
                    return n
                })
            }]).default(this, e)
        } catch (e) {
            console.log("[widget-countdown-gjs] controller - exception handler"), console.log(e)
        }
        console.log("[widget-countdown-gjs]run controller")
    }).bind(el)(props[el.id])
}
for (i = 0, len = (items = document.querySelectorAll("#ijuhr1")).length; i < len; i++)(function() {
    try {
        var e;
        try {
            e = {
                dkItems: "1",
                tbItems: "1",
                mbItems: "1",
                dkScrollItems: "1",
                tbScrollItems: "1",
                mbScrollItems: "1",
                sliderMode: "default",
                slideType: "normal",
                dkItemsPerRow: "0",
                tbItemsPerRow: "0",
                mbItemsPerRow: "0",
                arrows: "",
                thumbArrows: "",
                infinite: "true",
                bullets: "true",
                fade: "",
                autoplay: "true",
                adaptiveHeight: "",
                variableWidth: "",
                makeArrowCenter: "true",
                initUnder: "99999",
                initialSlide: "",
                centerPadding: "0",
                centerPaddingMobile: "0",
                slideSpeed: "500",
                autoplaySpeed: "3000",
                bulletsColor: "gray",
                bulletActiveColor: "black",
                bulletsSize: "11px",
                bulletsBorderColor: "transparent",
                dkRows: "1",
                tbRows: "1",
                mbRows: "1",
                dir: "ltr"
            }
        } catch (e) {
            console.log(e)
        }
        if (window.ctrDebug && window.ctrDebug.run(this, "widget-slider", e)) return !0;
        (function(o) {
            var n = {};

            function r(e) {
                if (n[e]) return n[e].exports;
                var t = n[e] = {
                    i: e,
                    l: !1,
                    exports: {}
                };
                return o[e].call(t.exports, t, t.exports, r), t.l = !0, t.exports
            }
            return r.m = o, r.c = n, r.d = function(e, t, o) {
                r.o(e, t) || Object.defineProperty(e, t, {
                    enumerable: !0,
                    get: o
                })
            }, r.r = function(e) {
                "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
                    value: "Module"
                }), Object.defineProperty(e, "__esModule", {
                    value: !0
                })
            }, r.t = function(t, e) {
                if (1 & e && (t = r(t)), 8 & e) return t;
                if (4 & e && "object" == _typeof(t) && t && t.__esModule) return t;
                var o = Object.create(null);
                if (r.r(o), Object.defineProperty(o, "default", {
                        enumerable: !0,
                        value: t
                    }), 2 & e && "string" != typeof t)
                    for (var n in t) r.d(o, n, function(e) {
                        return t[e]
                    }.bind(null, n));
                return o
            }, r.n = function(e) {
                var t = e && e.__esModule ? function() {
                    return e.default
                } : function() {
                    return e
                };
                return r.d(t, "a", t), t
            }, r.o = function(e, t) {
                return Object.prototype.hasOwnProperty.call(e, t)
            }, r.p = "", r(r.s = 0)
        })([function(e, t, o) {
            function n(e, t) {
                var o = parseInt(e.getAttribute("delayTimeInitWidget")),
                    n = e.hasAttribute("initWithEvent");

                function r() {
                    console.log(2), window.sliderTimer && clearTimeout(window.sliderTimer), window.isInitialized || (console.log(3), window.isInitialized = !0, window.ctrwowUtils.getDependencies(["https://cdn.wowsuite.ai/ctrwow/shared/sitecommon/js/widgets/slick-v1.8.0.js", "https://cdn.wowsuite.ai/ctrwow/shared/sitecommon/js/widgets/slider-v2.js"], {
                        isUsedJquery: !0,
                        delayUntilInteract: !1
                    }).then(function() {
                        window.sliderLoaded = !0, console.log(4), $("[data-cslider]").cslider()
                    }))
                }(void 0 === window.delayTimeInitSlider || o > window.delayTimeInitSlider) && (window.delayTimeInitSlider = o), window.ctrwowUtils.isBuilderMode() ? window.isInitialized ? window.sliderLoaded && (console.log(11.1), $(e).find("[data-cslider]").each(function() {
                    $.data(this, "cslider") && $(this).cslider("destroy"), $(this).cslider("initWidget")
                })) : (console.log(11), r()) : window.isAddedEvents || (console.log(1), window.isAddedEvents = !0, window.addEventListener("load", function() {
                    window.isInitialized || (n && ["touchstart", "click", "scroll"].forEach(function(e) {
                        window.addEventListener(e, function() {
                            window.isInitialized || r()
                        }, {
                            once: !0
                        })
                    }), window.delayTimeInitSlider && 0 < window.delayTimeInitSlider ? window.sliderTimer = setTimeout(function() {
                        console.log(1.1), r()
                    }, window.delayTimeInitSlider) : n || function() {
                        if (!window.ctrwowUtils.detectTestPageSpeed.isDetectTestPageSpeed() && window.IntersectionObserver) {
                            var t = !1,
                                o = document.querySelectorAll("[data-cslider]"),
                                n = new IntersectionObserver(function(e) {
                                    e.forEach(function(e) {
                                        window.isInitialized ? t || (t = !0, o.forEach(function(e) {
                                            n.unobserve(e)
                                        })) : 0 < e.intersectionRatio && (console.log(1.2), r())
                                    })
                                });
                            o.forEach(function(e) {
                                n.observe(e)
                            })
                        }
                    }())
                }))
            }
            o.r(t), o.d(t, "default", function() {
                return n
            })
        }]).default(this, e);
        console.log("run controller")
    } catch (e) {
        console.log(e)
    }
}).bind(items[i])();
for (props = {
        ijpfkf: {
            videoThumbnailImage: "https://ctrwowprodstorage.blob.core.windows.net/assets/FEF35240-D456-4AB3-890F-68A6FB65FAC8/6ad07584d55f141fc02e49f2/83eec618-c274-480e-8338-a76b5f8fea29/hero-1.png",
            playButton: !1,
            autoPlay: !0,
            loop: !0,
            mute: !0,
            hideControlBar: !0,
            lazyLoadThumbnail: !0
        },
        iy9mx8: {
            videoThumbnailImage: "https://ctrwowprodstorage.blob.core.windows.net/assets/FEF35240-D456-4AB3-890F-68A6FB65FAC8/6ad07584d55f141fc02e49f2/ddabf0d5-5ffc-46ae-9cdc-1300e03d911b/hero-2.png",
            playButton: !1,
            autoPlay: !0,
            loop: !0,
            mute: !0,
            hideControlBar: !0,
            lazyLoadThumbnail: !0
        },
        i0nuof: {
            videoThumbnailImage: "https://ctrwowprodstorage.blob.core.windows.net/assets/FEF35240-D456-4AB3-890F-68A6FB65FAC8/6ad07584d55f141fc02e49f2/218089ec-bfca-45a3-b686-94e88894f0bd/customizer-04.png",
            playButton: !1,
            autoPlay: !0,
            loop: !0,
            mute: !0,
            hideControlBar: !0,
            lazyLoadThumbnail: !0
        },
        iwi77f: {
            videoThumbnailImage: "https://ctrwowprodstorage.blob.core.windows.net/assets/FEF35240-D456-4AB3-890F-68A6FB65FAC8/6ad07584d55f141fc02e49f2/a49eed30-de45-4141-ad3c-0847c0f94241/design-7.png",
            playButton: !1,
            autoPlay: !0,
            loop: !0,
            mute: !0,
            hideControlBar: !0,
            lazyLoadThumbnail: !0
        },
        it92ny: {
            videoThumbnailImage: "https://ctrwowprodstorage.blob.core.windows.net/assets/FEF35240-D456-4AB3-890F-68A6FB65FAC8/6ad07584d55f141fc02e49f2/983baf7f-4cde-4546-9456-0203f330d547/customizer-02.png",
            playButton: !1,
            autoPlay: !0,
            loop: !0,
            mute: !0,
            hideControlBar: !0,
            lazyLoadThumbnail: !0
        },
        ih8y6k: {
            videoThumbnailImage: "https://ctrwowprodstorage.blob.core.windows.net/assets/FEF35240-D456-4AB3-890F-68A6FB65FAC8/6ad07584d55f141fc02e49f2/1a90f601-84e2-450f-bfb1-250ac54c83df/customizer-03.png",
            playButton: !1,
            autoPlay: !0,
            loop: !0,
            mute: !0,
            hideControlBar: !0,
            lazyLoadThumbnail: !0
        }
    }, ids = Object.keys(props).map(function(e) {
        return "#" + e
    }).join(","), i = 0, len = (els = document.querySelectorAll(ids)).length; i < len; i++) {
    el = els[i];
    (function(e) {
        try {
            if (console.log(e), window.ctrDebug && window.ctrDebug.run(this, "widget-videos-gjs", e)) return !0;
            (function(o) {
                var n = {};

                function r(e) {
                    if (n[e]) return n[e].exports;
                    var t = n[e] = {
                        i: e,
                        l: !1,
                        exports: {}
                    };
                    return o[e].call(t.exports, t, t.exports, r), t.l = !0, t.exports
                }
                return r.m = o, r.c = n, r.d = function(e, t, o) {
                    r.o(e, t) || Object.defineProperty(e, t, {
                        enumerable: !0,
                        get: o
                    })
                }, r.r = function(e) {
                    "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
                        value: "Module"
                    }), Object.defineProperty(e, "__esModule", {
                        value: !0
                    })
                }, r.t = function(t, e) {
                    if (1 & e && (t = r(t)), 8 & e) return t;
                    if (4 & e && "object" == _typeof(t) && t && t.__esModule) return t;
                    var o = Object.create(null);
                    if (r.r(o), Object.defineProperty(o, "default", {
                            enumerable: !0,
                            value: t
                        }), 2 & e && "string" != typeof t)
                        for (var n in t) r.d(o, n, function(e) {
                            return t[e]
                        }.bind(null, n));
                    return o
                }, r.n = function(e) {
                    var t = e && e.__esModule ? function() {
                        return e.default
                    } : function() {
                        return e
                    };
                    return r.d(t, "a", t), t
                }, r.o = function(e, t) {
                    return Object.prototype.hasOwnProperty.call(e, t)
                }, r.p = "", r(r.s = 15)
            })([function(t, e) {
                function o(e) {
                    return t.exports = o = "function" == typeof Symbol && "symbol" == _typeof(Symbol.iterator) ? function(e) {
                        return _typeof(e)
                    } : function(e) {
                        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof(e)
                    }, t.exports.__esModule = !0, t.exports.default = t.exports, o(e)
                }
                t.exports = o, t.exports.__esModule = !0, t.exports.default = t.exports
            }, function(e, t, o) {
                var n = o(11)();
                e.exports = n;
                try {
                    regeneratorRuntime = n
                } catch (e) {
                    "object" == ("undefined" == typeof globalThis ? "undefined" : _typeof(globalThis)) ? globalThis.regeneratorRuntime = n: Function("r", "regeneratorRuntime = r")(n)
                }
            }, function(e, t) {
                e.exports = function(e, t) {
                    this.v = e, this.k = t
                }, e.exports.__esModule = !0, e.exports.default = e.exports
            }, function(d, e, t) {
                var s = t(4);

                function f() {
                    var p, m, e = "function" == typeof Symbol ? Symbol : {},
                        t = e.iterator || "@@iterator",
                        o = e.toStringTag || "@@toStringTag";

                    function n(e, t, o, w) {
                        var n = t && t.prototype instanceof i ? t : i,
                            r = Object.create(n.prototype);
                        return s(r, "_invoke", function(n, r, e) {
                            var i, a, l, c = 0,
                                u = w || [],
                                d = !1,
                                s = {
                                    p: 0,
                                    n: 0,
                                    v: p,
                                    a: f,
                                    f: f.bind(p, 4),
                                    d: function(e, t) {
                                        return i = e, a = 0, l = p, s.n = t, y
                                    }
                                };

                            function f(e, t) {
                                for (a = e, l = t, m = 0; !d && c && !o && m < u.length; m++) {
                                    var o, n = u[m],
                                        r = s.p,
                                        i = n[2];
                                    3 < e ? (o = i === t) && (l = n[(a = n[4]) ? 5 : (a = 3, 3)], n[4] = n[5] = p) : n[0] <= r && ((o = e < 2 && r < n[1]) ? (a = 0, s.v = t, s.n = n[1]) : r < i && (o = e < 3 || n[0] > t || i < t) && (n[4] = e, n[5] = t, s.n = i, a = 0))
                                }
                                if (o || 1 < e) return y;
                                throw d = !0, t
                            }
                            return function(e, t, o) {
                                if (1 < c) throw TypeError("Generator is already running");
                                for (d && 1 === t && f(t, o), a = t, l = o;
                                    (m = a < 2 ? p : l) || !d;) {
                                    i || (a ? a < 3 ? (1 < a && (s.n = -1), f(a, l)) : s.n = l : s.v = l);
                                    try {
                                        if (c = 2, i) {
                                            if (a || (e = "next"), m = i[e]) {
                                                if (!(m = m.call(i, l))) throw TypeError("iterator result is not an object");
                                                if (!m.done) return m;
                                                l = m.value, a < 2 && (a = 0)
                                            } else 1 === a && (m = i.return) && m.call(i), a < 2 && (l = TypeError("The iterator does not provide a '" + e + "' method"), a = 1);
                                            i = p
                                        } else if ((m = (d = s.n < 0) ? l : n.call(r, s)) !== y) break
                                    } catch (e) {
                                        i = p, a = 1, l = e
                                    } finally {
                                        c = 1
                                    }
                                }
                                return {
                                    value: m,
                                    done: d
                                }
                            }
                        }(e, o), !0), r
                    }
                    var y = {};

                    function i() {}

                    function r() {}

                    function a() {}
                    m = Object.getPrototypeOf;
                    var l = [][t] ? m(m([][t]())) : (s(m = {}, t, function() {
                            return this
                        }), m),
                        c = a.prototype = i.prototype = Object.create(l);

                    function u(e) {
                        return Object.setPrototypeOf ? Object.setPrototypeOf(e, a) : (e.__proto__ = a, s(e, o, "GeneratorFunction")), e.prototype = Object.create(c), e
                    }
                    return s(c, "constructor", r.prototype = a), s(a, "constructor", r), s(a, o, r.displayName = "GeneratorFunction"), s(c), s(c, o, "Generator"), s(c, t, function() {
                        return this
                    }), s(c, "toString", function() {
                        return "[object Generator]"
                    }), (d.exports = f = function() {
                        return {
                            w: n,
                            m: u
                        }
                    }, d.exports.__esModule = !0, d.exports.default = d.exports)()
                }
                d.exports = f, d.exports.__esModule = !0, d.exports.default = d.exports
            }, function(r, e) {
                function a(e, t, o, n) {
                    var i = Object.defineProperty;
                    try {
                        i({}, "", {})
                    } catch (e) {
                        i = 0
                    }
                    r.exports = a = function(e, t, o, n) {
                        function r(t, o) {
                            a(e, t, function(e) {
                                return this._invoke(t, o, e)
                            })
                        }
                        t ? i ? i(e, t, {
                            value: o,
                            enumerable: !n,
                            configurable: !n,
                            writable: !n
                        }) : e[t] = o : (r("next", 0), r("throw", 1), r("return", 2))
                    }, r.exports.__esModule = !0, r.exports.default = r.exports, a(e, t, o, n)
                }
                r.exports = a, r.exports.__esModule = !0, r.exports.default = r.exports
            }, function(e, t, o) {
                var i = o(3),
                    a = o(6);
                e.exports = function(e, t, o, n, r) {
                    return new a(i().w(e, t, o, n), r || Promise)
                }, e.exports.__esModule = !0, e.exports.default = e.exports
            }, function(e, t, o) {
                var u = o(2),
                    n = o(4);
                e.exports = function e(l, c) {
                    var r;
                    this.next || (n(e.prototype), n(e.prototype, "function" == typeof Symbol && Symbol.asyncIterator || "@asyncIterator", function() {
                        return this
                    })), n(this, "_invoke", function(o, e, n) {
                        function t() {
                            return new c(function(e, t) {
                                ! function t(e, o, n, r) {
                                    try {
                                        var i = l[e](o),
                                            a = i.value;
                                        return a instanceof u ? c.resolve(a.v).then(function(e) {
                                            t("next", e, n, r)
                                        }, function(e) {
                                            t("throw", e, n, r)
                                        }) : c.resolve(a).then(function(e) {
                                            i.value = e, n(i)
                                        }, function(e) {
                                            return t("throw", e, n, r)
                                        })
                                    } catch (e) {
                                        r(e)
                                    }
                                }(o, n, e, t)
                            })
                        }
                        return r = r ? r.then(t, t) : t()
                    }, !0)
                }, e.exports.__esModule = !0, e.exports.default = e.exports
            }, function(e, t, o) {
                var n = o(9);
                e.exports = function(e, t, o) {
                    return (t = n(t)) in e ? Object.defineProperty(e, t, {
                        value: o,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = o, e
                }, e.exports.__esModule = !0, e.exports.default = e.exports
            }, function(e, t) {
                function c(e, t, o, n, r, i, a) {
                    try {
                        var l = e[i](a),
                            c = l.value
                    } catch (e) {
                        return void o(e)
                    }
                    l.done ? t(c) : Promise.resolve(c).then(n, r)
                }
                e.exports = function(l) {
                    return function() {
                        var e = this,
                            a = arguments;
                        return new Promise(function(t, o) {
                            var n = l.apply(e, a);

                            function r(e) {
                                c(n, t, o, r, i, "next", e)
                            }

                            function i(e) {
                                c(n, t, o, r, i, "throw", e)
                            }
                            r(void 0)
                        })
                    }
                }, e.exports.__esModule = !0, e.exports.default = e.exports
            }, function(e, t, o) {
                var n = o(0).default,
                    r = o(10);
                e.exports = function(e) {
                    var t = r(e, "string");
                    return "symbol" == n(t) ? t : t + ""
                }, e.exports.__esModule = !0, e.exports.default = e.exports
            }, function(e, t, o) {
                var r = o(0).default;
                e.exports = function(e, t) {
                    if ("object" != r(e) || !e) return e;
                    var o = e[Symbol.toPrimitive];
                    if (void 0 !== o) {
                        var n = o.call(e, t || "default");
                        if ("object" != r(n)) return n;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }, e.exports.__esModule = !0, e.exports.default = e.exports
            }, function(t, e, o) {
                var n = o(2),
                    c = o(3),
                    u = o(12),
                    d = o(5),
                    s = o(6),
                    f = o(13),
                    w = o(14);

                function p() {
                    var r = c(),
                        e = r.m(p),
                        o = (Object.getPrototypeOf ? Object.getPrototypeOf(e) : e.__proto__).constructor;

                    function i(e) {
                        var t = "function" == typeof e && e.constructor;
                        return !!t && (t === o || "GeneratorFunction" === (t.displayName || t.name))
                    }
                    var a = {
                        throw: 1,
                        return: 2,
                        break: 3,
                        continue: 3
                    };

                    function l(e) {
                        var r, i;
                        return function(n) {
                            r || (r = {
                                stop: function() {
                                    return i(n.a, 2)
                                },
                                catch: function() {
                                    return n.v
                                },
                                abrupt: function(e, t) {
                                    return i(n.a, a[e], t)
                                },
                                delegateYield: function(e, t, o) {
                                    return r.resultName = t, i(n.d, w(e), o)
                                },
                                finish: function(e) {
                                    return i(n.f, e)
                                }
                            }, i = function(e, t, o) {
                                n.p = r.prev, n.n = r.next;
                                try {
                                    return e(t, o)
                                } finally {
                                    r.next = n.n
                                }
                            }), r.resultName && (r[r.resultName] = n.v, r.resultName = void 0), r.sent = n.v, r.next = n.n;
                            try {
                                return e.call(this, r)
                            } finally {
                                n.p = r.prev, n.n = r.next
                            }
                        }
                    }
                    return (t.exports = p = function() {
                        return {
                            wrap: function(e, t, o, n) {
                                return r.w(l(e), t, o, n && n.reverse())
                            },
                            isGeneratorFunction: i,
                            mark: r.m,
                            awrap: function(e, t) {
                                return new n(e, t)
                            },
                            AsyncIterator: s,
                            async: function(e, t, o, n, r) {
                                return (i(t) ? d : u)(l(e), t, o, n, r)
                            },
                            keys: f,
                            values: w
                        }
                    }, t.exports.__esModule = !0, t.exports.default = t.exports)()
                }
                t.exports = p, t.exports.__esModule = !0, t.exports.default = t.exports
            }, function(e, t, o) {
                var a = o(5);
                e.exports = function(e, t, o, n, r) {
                    var i = a(e, t, o, n, r);
                    return i.next().then(function(e) {
                        return e.done ? e.value : i.next()
                    })
                }, e.exports.__esModule = !0, e.exports.default = e.exports
            }, function(e, t) {
                e.exports = function(e) {
                    var t = Object(e),
                        o = [];
                    for (var n in t) o.unshift(n);
                    return function e() {
                        for (; o.length;)
                            if ((n = o.pop()) in t) return e.value = n, e.done = !1, e;
                        return e.done = !0, e
                    }
                }, e.exports.__esModule = !0, e.exports.default = e.exports
            }, function(e, t, o) {
                var n = o(0).default;
                e.exports = function(e) {
                    if (null != e) {
                        var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"],
                            o = 0;
                        if (t) return t.call(e);
                        if ("function" == typeof e.next) return e;
                        if (!isNaN(e.length)) return {
                            next: function() {
                                return e && o >= e.length && (e = void 0), {
                                    value: e && e[o++],
                                    done: !e
                                }
                            }
                        }
                    }
                    throw new TypeError(n(e) + " is not iterable")
                }, e.exports.__esModule = !0, e.exports.default = e.exports
            }, function(e, t, o) {
                o.r(t), o.d(t, "default", function() {
                    return v
                });
                var n = o(7),
                    r = o.n(n);

                function c(e, t) {
                    var o = document.createElement("script");
                    o.type = "text/javascript", o.src = e, o.defer = !0, document.head.appendChild(o), o.onload = function() {
                        "function" == typeof t && t()
                    }
                }

                function u(e, t) {
                    e.classList.remove("videoPlaying", "videoPausing", "videoEnded"), e.classList.add(t)
                }
                var i = o(8),
                    a = o.n(i),
                    l = o(1),
                    d = o.n(l);

                function s(e, t) {
                    var o = new window.Vimeo.Player(e.querySelector(".img-view").id, {
                            id: t.videoId,
                            autoplay: t.autoPlay,
                            title: !1,
                            sidedock: !1,
                            loop: t.loop,
                            muted: t.autoPlay || t.mute,
                            controls: !t.hideControlBar
                        }),
                        n = e.querySelector(".layer-over-video"),
                        r = e.querySelector(".button-box"),
                        i = e.querySelector(".js-play-video");
                    o.ready().then(function() {
                        e.querySelector(".img-view .tmp-thumb") && e.querySelector(".img-view .tmp-thumb").remove(), window.ctrwowUtils.events.emit("onReadyVideo_" + e.id), i && i.addEventListener("click", function() {
                            o.play()
                        })
                    }), o.on("play", function() {
                        u(e, "videoPlaying"), n && n.classList.add("hide"), window.ctrwowUtils.events.emit("playVideo_" + e.id)
                    }), o.on("pause", function() {
                        u(e, "videoPausing"), window.ctrwowUtils.events.emit("pauseVideo_" + e.id)
                    }), o.on("ended", function() {
                        u(e, "videoEnded"), r && r.classList.add("show"), window.ctrwowUtils.events.emit("endVideo_" + e.id)
                    })
                }

                function f(e, t) {
                    return function() {
                        return a()(d.a.mark(function e(t, o) {
                            return d.a.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        window.Vimeo ? s(t, o) : setTimeout(function() {
                                            f(t, o)
                                        }, 200);
                                    case 1:
                                    case "end":
                                        return e.stop()
                                }
                            }, e)
                        })).apply(this, arguments)
                    }.apply(this, arguments)
                }

                function w(e, t) {
                    var n, o, r;
                    window.YT && window.YT.loaded ? (n = e, o = t, r = window.location.href, window.ctrwowUtils.isBuilderMode() && (r = "https://www.ctrwow.com/", n.querySelector(".img-view .tmp-thumb") && n.querySelector(".img-view .tmp-thumb").remove()), new window.YT.Player(n.querySelector(".w_youtube").id, {
                        videoId: o.videoId,
                        host: "https://www.youtube.com",
                        playerVars: {
                            autoplay: o.autoPlay ? 1 : 0,
                            loop: o.loop ? 1 : 0,
                            mute: o.autoPlay || o.mute ? 1 : 0,
                            controls: o.hideControlBar ? 0 : 1,
                            showinfo: 0,
                            modestbranding: 1,
                            origin: r,
                            enablejsapi: 1
                        },
                        events: {
                            onReady: function(e) {
                                console.log("onPlayerReady"), n.querySelector(".img-view .tmp-thumb") && n.querySelector(".img-view .tmp-thumb").remove(), window.ctrwowUtils.events.emit("onReadyVideo_" + n.id);
                                var t = n.querySelector(".js-play-video");
                                t && t.addEventListener("click", function() {
                                    e.target.playVideo()
                                })
                            },
                            onStateChange: function(e) {
                                var t = n.querySelector(".layer-over-video"),
                                    o = n.querySelector(".button-box");
                                switch (e.data) {
                                    case window.YT.PlayerState.PAUSED:
                                        u(n, "videoPausing"), window.ctrwowUtils.events.emit("pauseVideo_" + n.id);
                                        break;
                                    case window.YT.PlayerState.PLAYING:
                                        u(n, "videoPlaying"), t && t.classList.add("hide"), window.ctrwowUtils.events.emit("playVideo_" + n.id);
                                        break;
                                    case window.YT.PlayerState.ENDED:
                                        u(n, "videoEnded"), o && o.classList.add("show"), window.ctrwowUtils.events.emit("endVideo_" + n.id)
                                }
                            }
                        }
                    })) : setTimeout(function() {
                        w(e, t)
                    }, 200)
                }

                function p(e, t) {
                    switch (console.log("Widget Video"), t.provider) {
                        case "wistia":
                            n = t, r = (o = e).querySelector(".w_wistia"), i = r.getAttribute("class"), a = "".concat(i, " wistia_embed wistia_async_").concat(n.videoId, " videoFoam=true autoPlay=").concat(n.autoPlay, " endVideoBehavior=").concat(n.endVideoBehavior, " playbar=").concat(n.playbar, " playButton=").concat(n.playButton, " controlsVisibleOnLoad=").concat(n.controlsVisibleOnLoad, " settingsControl=").concat(n.settingsControl, " playbackRateControl=").concat(n.playbackRateControl, " volumeControl=").concat(n.volumeControl, " smallPlayButton=").concat(n.smallPlayButton, " fullscreenButton=").concat(n.fullscreenButton, " muted=").concat(n.autoPlay || n.mute, " volume=").concat(n.volumn), l = r.outerHTML.replace(i, a), r.remove(), o.querySelector(".img-view").insertAdjacentHTML("beforeend", l), window.isAppendedWistia || (window._wq = window._wq || [], window._wq.push({
                                id: "_all",
                                onReady: function(e) {
                                    var t = e.container.closest(".js-video-group");
                                    setTimeout(function() {
                                        t.querySelector(".tmp-thumb") && t.querySelector(".tmp-thumb").remove()
                                    }, 1e3), window.ctrwowUtils.events.emit("onReadyVideo_" + t.id);
                                    var o = t.querySelector(".layer-over-video"),
                                        n = t.querySelector(".button-box"),
                                        r = t.querySelector(".js-play-video");
                                    r && r.addEventListener("click", function() {
                                        e.play()
                                    }), e.bind("play", function() {
                                        u(t, "videoPlaying"), o && o.classList.add("hide"), window.ctrwowUtils.events.emit("playVideo_" + t.id)
                                    }), e.bind("pause", function() {
                                        u(t, "videoPausing"), window.ctrwowUtils.events.emit("pauseVideo_" + t.id)
                                    }), e.bind("end", function() {
                                        u(t, "videoEnded"), n && n.classList.add("show"), window.ctrwowUtils.events.emit("endVideo_" + t.id)
                                    })
                                }
                            }), window.isAppendedWistia = !0, c("https://fast.wistia.com/assets/external/E-v1.js"));
                            break;
                        case "vimeo":
                            window.isAppendedVimeoLib ? f(e, t) : (window.isAppendedVimeoLib = !0, c("https://player.vimeo.com/api/player.js", function() {
                                f(e, t)
                            }));
                            break;
                        case "youtube":
                            window.isAppendedYoutubeLib ? w(e, t) : (window.isAppendedYoutubeLib = !0, c("https://www.youtube.com/iframe_api", function() {
                                w(e, t)
                            }));
                            break;
                        default:
                            ! function(t, e) {
                                var o = "";
                                e.hideControlBar || (o += "controls"), e.autoPlay ? o += " autoplay muted" : e.mute && (o += " muted"), e.loop && (o += " loop");
                                var n = '<video preload="metadata" playsinline '.concat(o, ' poster="').concat(e.thumbnail, '" src="').concat(e.videoId, '"></video>');
                                t.querySelector(".img-view").insertAdjacentHTML("beforeend", n);
                                var r = t.querySelector(".img-view video"),
                                    i = t.querySelector(".layer-over-video"),
                                    a = t.querySelector(".button-box");
                                r.addEventListener("loadedmetadata", function() {
                                    t.querySelector(".img-view .tmp-thumb") && t.querySelector(".img-view .tmp-thumb").remove(), window.ctrwowUtils.events.emit("onReadyVideo_" + t.id);
                                    var e = t.querySelector(".js-play-video");
                                    e && e.addEventListener("click", function() {
                                        r.play()
                                    })
                                }), r.addEventListener("pause", function() {
                                    u(t, "videoPausing"), window.ctrwowUtils.events.emit("pauseVideo_" + t.id)
                                }), r.addEventListener("playing", function() {
                                    u(t, "videoPlaying"), i && i.classList.add("hide"), window.ctrwowUtils.events.emit("playVideo_" + t.id)
                                }), r.addEventListener("ended", function() {
                                    u(t, "videoEnded"), a && a.classList.add("show"), window.ctrwowUtils.events.emit("endVideo_" + t.id)
                                })
                            }(e, t)
                    }
                    var o, n, r, i, a, l
                }

                function m(t, e) {
                    var o = Object.keys(t);
                    if (Object.getOwnPropertySymbols) {
                        var n = Object.getOwnPropertySymbols(t);
                        e && (n = n.filter(function(e) {
                            return Object.getOwnPropertyDescriptor(t, e).enumerable
                        })), o.push.apply(o, n)
                    }
                    return o
                }

                function y(t) {
                    for (var e = 1; e < arguments.length; e++) {
                        var o = null != arguments[e] ? arguments[e] : {};
                        e % 2 ? m(Object(o), !0).forEach(function(e) {
                            r()(t, e, o[e])
                        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(o)) : m(Object(o)).forEach(function(e) {
                            Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(o, e))
                        })
                    }
                    return t
                }

                function v(n, e) {
                    var t, o, r, i = {
                            provider: n.getAttribute("provider"),
                            videoId: n.getAttribute("videoid"),
                            thumbnail: n.getAttribute("thumbnail"),
                            playButton: !!e.playButton,
                            autoPlay: !!e.autoPlay,
                            loop: !!e.loop,
                            mute: !!e.mute,
                            endVideoBehavior: e.loop ? "loop" : "default",
                            volumn: e.mute ? 0 : 1,
                            controlsVisibleOnLoad: !1,
                            playbar: !e.hideControlBar,
                            showContentAfterVideoEnd: !!e.showContentAfterVideoEnd,
                            settingsControl: !e.hideControlBar,
                            playbackRateControl: !e.hideControlBar,
                            volumeControl: !e.hideControlBar,
                            smallPlayButton: !e.hideControlBar,
                            fullscreenButton: !e.hideControlBar,
                            hideControlBar: !!e.hideControlBar,
                            timeoutAutoPlay: isNaN(parseInt(n.getAttribute("timeoutAutoPlay"))) ? 0 : parseInt(n.getAttribute("timeoutAutoPlay")),
                            lazyLoadVideo: n.hasAttribute("lazyloadVideo")
                        },
                        a = null;
                    if (i.lazyLoadVideo) {
                        var l = y(y({}, i), {}, {
                            autoPlay: !0
                        });
                        o = l, (r = (t = n).querySelector(".tmp-thumb")) && r.addEventListener("click", function(e) {
                            e.preventDefault(), o.isClicked || (o.isClicked = !0, p(t, o))
                        }), i.autoPlay && (a = setTimeout(function() {
                            n.querySelector(".tmp-thumb") && n.querySelector(".tmp-thumb").click(), a = null
                        }, i.timeoutAutoPlay), ["touchstart", "click", "scroll"].forEach(function(e) {
                            window.addEventListener(e, function() {
                                a && (clearTimeout(a), a = null, n.querySelector(".tmp-thumb") && n.querySelector(".tmp-thumb").click())
                            }, {
                                once: !0
                            })
                        }))
                    } else window.ctrwowUtils.isBuilderMode() ? (function(e) {
                        var t = n.querySelector(".tmp-thumb");
                        if (t) {
                            var o = t.getAttribute("data-ctr-lazy-src");
                            o && (t.setAttribute("src", o), t.setAttribute("alt", "video-thumb"))
                        }
                    }(), p(n, i)) : e.initVideoImmediately && !window.ctrwowUtils.detectTestPageSpeed.isDetectTestPageSpeed() ? p(n, i) : function() {
                        if (!window.ctrwowUtils.detectTestPageSpeed.isDetectTestPageSpeed()) {
                            var t = new IntersectionObserver(function(e) {
                                e.forEach(function(e) {
                                    e.isIntersecting && (p(n, i), t.unobserve(e.target))
                                })
                            }, {
                                rootMargin: "0px 0px 300px 0px"
                            });
                            t.observe(n)
                        }
                    }()
                }
            }]).default(this, e)
        } catch (e) {
            console.log("[widget-videos-gjs] controller - exception handler"), console.log(e)
        }
        console.log("[widget-videos-gjs]run controller")
    }).bind(el)(props[el.id])
}
var els;
for (props = {
        i7mikf: {
            locale: "en-US",
            dateformat: {
                year: "numeric",
                month: "long",
                day: "2-digit"
            },
            daybias: "-7",
            ordinary: !1
        },
        ik7t4k: {
            locale: "en-US",
            dateformat: {
                year: "numeric",
                month: "long",
                day: "2-digit"
            },
            daybias: "-3",
            ordinary: !1
        },
        iweyd5: {
            locale: "en-US",
            dateformat: {
                year: "numeric",
                month: "long",
                day: "2-digit"
            },
            daybias: "-5",
            ordinary: !1
        },
        iudzbl: {
            locale: "en-US",
            dateformat: {
                year: "numeric",
                month: "long",
                day: "2-digit"
            },
            daybias: "-7",
            ordinary: !1
        },
        ijs8pg: {
            locale: "en-US",
            dateformat: {
                year: "numeric",
                month: "long",
                day: "2-digit"
            },
            daybias: "-7",
            ordinary: !1
        }
    }, ids = Object.keys(props).map(function(e) {
        return "#" + e
    }).join(","), i = 0, len = (els = document.querySelectorAll(ids)).length; i < len; i++) {
    el = els[i];
    (function(e) {
        try {
            if (console.log(e), window.ctrDebug && window.ctrDebug.run(this, "widget-datetime-gjs", e)) return !0;
            (function(o) {
                var n = {};

                function r(e) {
                    if (n[e]) return n[e].exports;
                    var t = n[e] = {
                        i: e,
                        l: !1,
                        exports: {}
                    };
                    return o[e].call(t.exports, t, t.exports, r), t.l = !0, t.exports
                }
                return r.m = o, r.c = n, r.d = function(e, t, o) {
                    r.o(e, t) || Object.defineProperty(e, t, {
                        enumerable: !0,
                        get: o
                    })
                }, r.r = function(e) {
                    "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
                        value: "Module"
                    }), Object.defineProperty(e, "__esModule", {
                        value: !0
                    })
                }, r.t = function(t, e) {
                    if (1 & e && (t = r(t)), 8 & e) return t;
                    if (4 & e && "object" == _typeof(t) && t && t.__esModule) return t;
                    var o = Object.create(null);
                    if (r.r(o), Object.defineProperty(o, "default", {
                            enumerable: !0,
                            value: t
                        }), 2 & e && "string" != typeof t)
                        for (var n in t) r.d(o, n, function(e) {
                            return t[e]
                        }.bind(null, n));
                    return o
                }, r.n = function(e) {
                    var t = e && e.__esModule ? function() {
                        return e.default
                    } : function() {
                        return e
                    };
                    return r.d(t, "a", t), t
                }, r.o = function(e, t) {
                    return Object.prototype.hasOwnProperty.call(e, t)
                }, r.p = "", r(r.s = 0)
            })([function(e, t, o) {
                function n(e, l) {
                    var c = e,
                        t = c.getAttribute("daybias-custom"),
                        u = null;
                    if (t && "" !== t) {
                        var o = t.split("\n");
                        for (var n in o) {
                            var r = o[n].split("|");
                            1 < r.length && (null === u && (u = {}), u[r[0].toLowerCase()] = r[1])
                        }
                    }

                    function i(e) {
                        var t = new Date;
                        try {
                            var o = parseInt(l.daybias) || 0,
                                n = l.locale || "en-US",
                                r = l.dateformat,
                                i = r && JSON.parse(r);
                            e && u && (o = parseInt(u[e.toLowerCase()]));
                            var a = new Date;
                            t = new Date(a.setDate(a.getDate() + o)), c.querySelector(".datetime").innerHTML = new Intl.DateTimeFormat(n, i || {}).format(t)
                        } catch (e) {
                            c.querySelector(".datetime").innerHTML = new Intl.DateTimeFormat("en-US").format(t)
                        }
                    }
                    void 0 !== window.widget__datetime__countryCode ? i(window.widget__datetime__countryCode) : i(null), window.addEventListener("load", function() {
                        var e, t;
                        void 0 === window.widget__datetime__countryCode && u && (e = window.ctrwowUtils.getSalesSupportCRMBaseUrl(), t = "".concat(e, "/campaigns/3230959E-5F07-4D75-B387-2469F6AC1D9B/customers/location"), window.ctrwowUtils.callAjax(t, {
                            headers: {
                                X_CID: "584ea331-0cd2-4c48-85d9-737f9dddfa0b"
                            },
                            "Content-Type": "application/json"
                        }).then(function(e) {
                            e && (i(e.countryCode), window.widget__datetime__countryCode = e.countryCode)
                        }))
                    })
                }
                o.r(t), o.d(t, "default", function() {
                    return n
                })
            }]).default(this, e)
        } catch (e) {
            console.log("[widget-datetime-gjs] controller - exception handler"), console.log(e)
        }
        console.log("[widget-datetime-gjs]run controller")
    }).bind(el)(props[el.id])
}
for (i = 0, len = (items = document.querySelectorAll("#i10bsp")).length; i < len; i++)(function() {
    for (var e = {
            i7mikf: {
                locale: "en-US",
                dateformat: '{"year":"numeric","month":"long","day":"2-digit"}',
                daybias: "-3",
                ordinary: !1
            },
            iweyd5: {
                locale: "en-US",
                dateformat: '{"year":"numeric","month":"long","day":"2-digit"}',
                daybias: "-5",
                ordinary: !1
            },
            ijs8pg: {
                locale: "en-US",
                dateformat: '{"year":"numeric","month":"long","day":"2-digit"}',
                daybias: "-7",
                ordinary: !1
            }
        }, t = Object.keys(e).map(function(e) {
            return "#" + e
        }).join(","), o = document.querySelectorAll(t), n = 0, r = o.length; n < r; n++) {
        var i = o[n];
        (function(e) {
            try {
                if (console.log(e), window.ctrDebug && window.ctrDebug.run(this, "widget-datetime-gjs", e)) return !0;
                (function(o) {
                    var n = {};

                    function r(e) {
                        if (n[e]) return n[e].exports;
                        var t = n[e] = {
                            i: e,
                            l: !1,
                            exports: {}
                        };
                        return o[e].call(t.exports, t, t.exports, r), t.l = !0, t.exports
                    }
                    return r.m = o, r.c = n, r.d = function(e, t, o) {
                        r.o(e, t) || Object.defineProperty(e, t, {
                            enumerable: !0,
                            get: o
                        })
                    }, r.r = function(e) {
                        "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
                            value: "Module"
                        }), Object.defineProperty(e, "__esModule", {
                            value: !0
                        })
                    }, r.t = function(t, e) {
                        if (1 & e && (t = r(t)), 8 & e) return t;
                        if (4 & e && "object" == _typeof(t) && t && t.__esModule) return t;
                        var o = Object.create(null);
                        if (r.r(o), Object.defineProperty(o, "default", {
                                enumerable: !0,
                                value: t
                            }), 2 & e && "string" != typeof t)
                            for (var n in t) r.d(o, n, function(e) {
                                return t[e]
                            }.bind(null, n));
                        return o
                    }, r.n = function(e) {
                        var t = e && e.__esModule ? function() {
                            return e.default
                        } : function() {
                            return e
                        };
                        return r.d(t, "a", t), t
                    }, r.o = function(e, t) {
                        return Object.prototype.hasOwnProperty.call(e, t)
                    }, r.p = "", r(r.s = 0)
                })([function(e, t, o) {
                    function n(e, l) {
                        var c = e,
                            t = c.getAttribute("daybias-custom"),
                            u = null;
                        if (t && "" !== t) {
                            var o = t.split("\n");
                            for (var n in o) {
                                var r = o[n].split("|");
                                1 < r.length && (null === u && (u = {}), u[r[0].toLowerCase()] = r[1])
                            }
                        }

                        function i(e) {
                            var t = new Date;
                            try {
                                var o = parseInt(l.daybias) || 0,
                                    n = l.locale || "en-US",
                                    r = l.dateformat,
                                    i = r && JSON.parse(r);
                                e && u && (o = parseInt(u[e.toLowerCase()]));
                                var a = new Date;
                                t = new Date(a.setDate(a.getDate() + o)), c.querySelector(".datetime").innerHTML = new Intl.DateTimeFormat(n, i || {}).format(t)
                            } catch (e) {
                                c.querySelector(".datetime").innerHTML = new Intl.DateTimeFormat("en-US").format(t)
                            }
                        }
                        void 0 !== window.widget__datetime__countryCode ? i(window.widget__datetime__countryCode) : i(null), window.addEventListener("load", function() {
                            var e, t;
                            void 0 === window.widget__datetime__countryCode && u && (e = window.ctrwowUtils.getSalesSupportCRMBaseUrl(), t = "".concat(e, "/campaigns/3230959E-5F07-4D75-B387-2469F6AC1D9B/customers/location"), window.ctrwowUtils.callAjax(t, {
                                headers: {
                                    X_CID: "584ea331-0cd2-4c48-85d9-737f9dddfa0b"
                                },
                                "Content-Type": "application/json"
                            }).then(function(e) {
                                e && (i(e.countryCode), window.widget__datetime__countryCode = e.countryCode)
                            }))
                        })
                    }
                    o.r(t), o.d(t, "default", function() {
                        return n
                    })
                }]).default(this, e)
            } catch (e) {
                console.log("[widget-datetime-gjs] controller - exception handler"), console.log(e)
            }
            console.log("[widget-datetime-gjs]run controller")
        }).bind(i)(e[i.id])
    }
}).bind(items[i])();
var items;
for (i = 0, len = (items = document.querySelectorAll("#incl")).length; i < len; i++)(function() {
    var e;
    (e = document.querySelector(".DMCA_Logo a")) && (e.href += e.href.includes("refurl") ? "" : "&refurl=".concat(location.href))
}).bind(items[i])();;
let gtmLoaded = false;

function loadGTM() {
    if (gtmLoaded) return;
    gtmLoaded = true;
    if (window.ctrwowUtils.link.getParameterByName('ext_scripts') !== 'false') {
        (function(w, d, s, l, i) {
            w[l] = w[l] || [];
            w[l].push({
                'gtm.start': new Date().getTime(),
                event: 'gtm.js'
            });
            var f = d.getElementsByTagName(s)[0],
                j = d.createElement(s),
                dl = l != 'dataLayer' ? '&l=' + l : '';
            j.async = true;
            j.src =
                'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
            f.parentNode.insertBefore(j, f);
        })(window, document, 'script', 'dataLayer', 'GTM-WTVTDDQ3');
    }
}

function initGTM() {
    if (window.__CTRWOW_CONFIG.pageType === 1 || window.__CTRWOW_CONFIG.pageType === 2 || window.__CTRWOW_CONFIG.pageType === 5) {
        ['scroll', 'click', 'mousemove', 'touchstart'].forEach(evt => {
            window.addEventListener(evt, loadGTM, {
                once: true
            });
        });
        setTimeout(loadGTM, 10000);
    } else {
        loadGTM();
    }

}
initGTM();;;

function removeWebp() {  
    const elmWebp = document.querySelectorAll(".revert-img picture source[type='image/webp']");  
    elmWebp.forEach(item => {    
        item.remove();  
    })
}
removeWebp()
window.addEventListener("load", () => {

});