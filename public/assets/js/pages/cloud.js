(function () {
            var nodes = document.querySelectorAll(".wd-global .wd-count");
            if (!nodes.length) return;
            var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            function finish(el) {
                el.textContent = el.getAttribute("data-count");
            }
            function run(el) {
                if (el.dataset.done) return;
                el.dataset.done = "1";
                var target = parseInt(el.getAttribute("data-count"), 10) || 0;
                if (reduce) {
                    finish(el);
                    return;
                }
                var start = performance.now();
                function tick(now) {
                    var progress = Math.min(1, (now - start) / 1200);
                    var eased = 1 - Math.pow(1 - progress, 3);
                    el.textContent = String(Math.round(target * eased));
                    if (progress < 1) requestAnimationFrame(tick);
                }
                requestAnimationFrame(tick);
            }
            if (!("IntersectionObserver" in window)) {
                nodes.forEach(finish);
                return;
            }
            var watcher = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    run(entry.target);
                    watcher.unobserve(entry.target);
                });
            }, { threshold: 0.5 });
            nodes.forEach(function (el) { watcher.observe(el); });
        })();
