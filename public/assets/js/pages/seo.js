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
