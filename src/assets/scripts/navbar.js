function navbarSetup() {
	const toggleBtn = document.getElementById("toggleBtn");
	const closeBtn = document.getElementById("closeBtn");
	const header = document.getElementById("header");
	const sidenav = document.getElementById("modal");
	const body = document.querySelector("body");

	if (!toggleBtn || !closeBtn || !header || !sidenav || !body) return;
	if (sidenav.dataset.navBound === "true") return;
	sidenav.dataset.navBound = "true";

	let prevScrollpos = window.scrollY;

	toggleBtn.addEventListener("click", () => { openMenu(); });
	closeBtn.addEventListener("click", () => { closeMenu(); });

	sidenav.addEventListener("keydown", (event) => {
		if (event.key === "Escape") {
			closeMenu();
			return;
		}
		if (event.key === "Tab") {
			const focusable = [...sidenav.querySelectorAll(
				'a[href], button:not([disabled])'
			)].filter((el) => !el.closest("[inert]"));
			if (!focusable.length) return;
			const first = focusable[0];
			const last = focusable[focusable.length - 1];
			if (event.shiftKey) {
				if (document.activeElement === first) {
					event.preventDefault();
					last.focus();
				}
			} else {
				if (document.activeElement === last) {
					event.preventDefault();
					first.focus();
				}
			}
		}
	});

	window.addEventListener("load", () => {
		addRemoveHeaderClassOnScroll(window.scrollY);
	});

	window.addEventListener("scroll", () => {
		const currentScrollPos = window.scrollY;
		if (prevScrollpos > currentScrollPos || window.scrollY < 80) {
			header.style.top = "0";
		} else {
			header.style.top = "-80px";
		}
		addRemoveHeaderClassOnScroll(currentScrollPos);
		prevScrollpos = currentScrollPos;
	});

	function addRemoveHeaderClassOnScroll(scroll) {
		if (scroll > 150) {
			header.classList.add("active");
		} else {
			header.classList.remove("active");
		}
	}

	function setBackgroundInert(shouldInert) {
		[...document.body.children].forEach((el) => {
			if (el.id !== "modal") {
				if (shouldInert) el.setAttribute("inert", "");
				else el.removeAttribute("inert");
			}
		});
	}

	function openMenu() {
		const isOpened = toggleBtn.getAttribute("aria-expanded") === "true";
		if (isOpened) {
			closeMenu();
			return;
		}
		toggleBtn.setAttribute("aria-expanded", "true");
		sidenav.removeAttribute("inert");
		sidenav.setAttribute("aria-modal", "true");
		sidenav.setAttribute("data-state", "opened");
		sidenav.setAttribute("aria-hidden", "false");
		body.style.overflow = "hidden";
		setBackgroundInert(true);
		if (window.innerWidth > 768) {
			addOverlay();
		}
		closeBtn.focus();
	}

	function closeMenu() {
		toggleBtn.setAttribute("aria-expanded", "false");
		sidenav.setAttribute("data-state", "closed");
		body.style.overflow = "";
		setBackgroundInert(false);
		if (window.innerWidth > 768) {
			removeOverlay();
		}
		toggleBtn.focus();
		sidenav.setAttribute("aria-hidden", "true");
		sidenav.setAttribute("aria-modal", "false");
		sidenav.setAttribute("inert", "");
	}

	function addOverlay() {
		const overlay = document.createElement("div");
		overlay.classList.add("overlay");
		overlay.setAttribute("id", "overlay");
		overlay.addEventListener("click", () => { closeMenu(); });
		body.appendChild(overlay);
	}

	function removeOverlay() {
		const overlay = document.getElementById("overlay");
		if (overlay) overlay.remove();
	}

	const currentPageURL = window.location.href;

	document.querySelectorAll(".nav-item a").forEach((link) => {
		if (link.href === currentPageURL) {
			link.setAttribute("aria-current", "page");
			link.closest(".nav-item")?.classList.add("active");
		}
	});

	const dropdownToggles = document.querySelectorAll(".dropdown__toggle");

	dropdownToggles.forEach((toggle) => {
		toggle.addEventListener("click", function (e) {
			e.preventDefault();
			const item = this.parentElement;
			const menu = item.querySelector(".dropdown__menu");
			const isExpanded = item.classList.toggle("dropdown--open");
			this.setAttribute("aria-expanded", isExpanded ? "true" : "false");
			if (!menu) return;
			if (isExpanded) menu.removeAttribute("inert");
			else menu.setAttribute("inert", "");
		});
	});
}
navbarSetup();
document.addEventListener("astro:after-swap", navbarSetup);
