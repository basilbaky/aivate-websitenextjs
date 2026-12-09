document.querySelectorAll(".cu-faq").forEach(function (list) {
            list.addEventListener("toggle", function (event) {
                var item = event.target;
                if (!item.open) return;
                list.querySelectorAll("details").forEach(function (other) {
                    if (other !== item) other.open = false;
                });
            }, true);
        });
