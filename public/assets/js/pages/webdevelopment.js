document.querySelectorAll("[data-orbit-section]").forEach(function (section) {
            var tabs = Array.prototype.slice.call(section.querySelectorAll(".wd-orbit-step, .wd-orbit-tab"));
            var cards = Array.prototype.slice.call(section.querySelectorAll(".wd-orbit-card"));
            var spokes = Array.prototype.slice.call(section.querySelectorAll(".wd-orbit-spoke"));
            var dots = Array.prototype.slice.call(section.querySelectorAll(".wd-orbit-dot-core"));
            var nodes = Array.prototype.slice.call(section.querySelectorAll(".wd-orbit-node"));
            var segs = Array.prototype.slice.call(section.querySelectorAll(".wd-orbit-seg"));
            var bar = section.querySelector(".wd-orbit-bar");
            if (!tabs.length || !bar) return;
            var index = 0;
            var duration = 4200;
            var started = 0;
            var paused = false;
            var activeFill = null;
            function syncStepper(progress) {
                var p = progress || 0;
                nodes.forEach(function (node, i) {
                    node.classList.toggle("is-done", i < index);
                    node.classList.toggle("is-current", i === index);
                });
                tabs.forEach(function (tab, i) {
                    tab.classList.toggle("is-done", i < index);
                    tab.classList.toggle("is-active", i === index);
                });
                segs.forEach(function (seg, i) {
                    var fill = seg.querySelector(".wd-orbit-seg-fill");
                    if (i < index) {
                        seg.classList.add("is-done");
                        seg.classList.remove("is-active");
                        if (fill) fill.style.width = "100%";
                    } else if (i === index) {
                        seg.classList.remove("is-done");
                        seg.classList.add("is-active");
                        if (fill) {
                            fill.style.width = (p * 100) + "%";
                            activeFill = fill;
                        }
                    } else {
                        seg.classList.remove("is-done", "is-active");
                        if (fill) fill.style.width = "0%";
                    }
                });
                var sliderFill = bar.querySelector(".wd-orbit-slider-fill");
                var sliderThumb = bar.querySelector(".wd-orbit-slider-thumb");
                if (sliderFill || sliderThumb) {
                    var overall = ((index + p) / tabs.length) * 100;
                    if (sliderFill) sliderFill.style.width = overall + "%";
                    if (sliderThumb) sliderThumb.style.left = overall + "%";
                }
            }
            function setActive(next, resetProgress) {
                index = (next + tabs.length) % tabs.length;
                bar.setAttribute("data-active", String(index));
                tabs.forEach(function (tab, i) {
                    var on = i === index;
                    tab.classList.toggle("is-active", on);
                    tab.classList.toggle("is-done", i < index);
                    tab.setAttribute("aria-selected", on ? "true" : "false");
                });
                cards.forEach(function (card) {
                    card.classList.toggle("is-active", card.getAttribute("data-orbit") === String(index));
                });
                spokes.forEach(function (spoke) {
                    spoke.classList.toggle("is-active", spoke.getAttribute("data-orbit") === String(index));
                });
                dots.forEach(function (dot) {
                    dot.classList.toggle("is-active", dot.getAttribute("data-orbit") === String(index));
                });
                syncStepper(0);
                if (resetProgress !== false) started = performance.now();
            }
            function tick(now) {
                if (!paused) {
                    var progress = Math.min(1, (now - started) / duration);
                    syncStepper(progress);
                    if (progress >= 1) setActive(index + 1, true);
                }
                requestAnimationFrame(tick);
            }
            tabs.forEach(function (tab) {
                tab.addEventListener("click", function () {
                    setActive(Number(tab.getAttribute("data-orbit")) || 0, true);
                });
            });
            section.addEventListener("mouseenter", function () { paused = true; });
            section.addEventListener("mouseleave", function () {
                paused = false;
                var width = activeFill ? parseFloat(activeFill.style.width) || 0 : 0;
                started = performance.now() - (width / 100) * duration;
            });
            setActive(0, true);
            requestAnimationFrame(tick);
        });
        document.querySelectorAll(".wd-faq-list").forEach(function (list) {
            function panelHeight(item) {
                var inner = item.querySelector(".wd-faq-panel-inner");
                return inner ? inner.scrollHeight : 0;
            }
            function openItem(item) {
                var panel = item.querySelector(".wd-faq-panel");
                if (!panel) return;
                item.open = true;
                item.classList.add("is-open");
                panel.style.height = "0px";
                panel.offsetHeight;
                panel.style.height = panelHeight(item) + "px";
            }
            function closeItem(item) {
                var panel = item.querySelector(".wd-faq-panel");
                if (!panel) {
                    item.classList.remove("is-open");
                    item.open = false;
                    return;
                }
                panel.style.height = panel.scrollHeight + "px";
                panel.offsetHeight;
                item.classList.remove("is-open");
                panel.style.height = "0px";
                function onEnd(event) {
                    if (event.propertyName !== "height") return;
                    panel.removeEventListener("transitionend", onEnd);
                    if (!item.classList.contains("is-open")) item.open = false;
                }
                panel.addEventListener("transitionend", onEnd);
            }
            list.querySelectorAll("details").forEach(function (item) {
                var summary = item.querySelector("summary");
                var panel = item.querySelector(".wd-faq-panel");
                if (!summary || !panel) return;
                if (item.classList.contains("is-open")) {
                    item.open = true;
                    panel.style.height = panelHeight(item) + "px";
                } else {
                    item.open = false;
                    panel.style.height = "0px";
                }
                summary.addEventListener("click", function (event) {
                    event.preventDefault();
                    var willOpen = !item.classList.contains("is-open");
                    list.querySelectorAll("details.is-open").forEach(function (other) {
                        if (other !== item) closeItem(other);
                    });
                    if (willOpen) openItem(item);
                    else closeItem(item);
                });
            });
            window.addEventListener("resize", function () {
                list.querySelectorAll("details.is-open").forEach(function (item) {
                    var panel = item.querySelector(".wd-faq-panel");
                    if (panel) panel.style.height = panelHeight(item) + "px";
                });
            });
        });
