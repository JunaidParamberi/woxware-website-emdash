// Scroll reveals for the home page, built on Motion (the Framer Motion library).
//
//   data-reveal          the element fades and rises in once it scrolls into view
//   data-reveal="group"  its direct children do the same, one after another
//   data-reveal="stair"  its children grow up from the bottom, one after another
//   data-reveal="photo"  the image opens out from a smaller frame
//   data-words           a heading whose words (see Words.tsx) rise in one by one
//   data-pixels          the pixel marks inside pop in, in a loose order
//
// Only elements still below the fold are hidden, so nothing that is already on
// screen flickers. With Reduce Motion on, nothing is touched.
import { animate, inView, scroll, stagger } from "motion";

const EASE = [0.2, 0.7, 0.3, 1] as const;

function hide(els: Element[], y: number) {
	for (const el of els) {
		const s = (el as HTMLElement).style;
		s.opacity = "0";
		s.transform = `translateY(${y}px)`;
	}
}

export function startReveals() {
	if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
		for (const h of document.querySelectorAll("[data-words]")) h.classList.add("in");
		return;
	}
	const fold = innerHeight * 0.92;
	startAccordions();

	// Headings: the stylesheet holds the words down until the heading gets .in.
	for (const h of document.querySelectorAll<HTMLElement>("[data-words]")) {
		inView(h, () => h.classList.add("in"), { amount: 0.4 });
	}

	// Pixel marks pop in. Their order is shuffled so it feels hand placed.
	for (const box of document.querySelectorAll<HTMLElement>("[data-pixels]")) {
		const px = Array.from(box.children) as HTMLElement[];
		for (const p of px) { p.style.transform = "scale(0)"; p.style.transformOrigin = "center"; }
		box.classList.add("live");
		inView(box, () => {
			px.forEach((p, i) =>
				animate(p, { transform: ["scale(0)", "scale(1)"] }, { type: "spring", stiffness: 380, damping: 18, delay: 0.15 + ((i * 7) % px.length) * 0.035 }),
			);
		});
	}

	// Photos open out from a smaller frame.
	for (const img of document.querySelectorAll<HTMLElement>('[data-reveal="photo"]')) {
		if (img.getBoundingClientRect().top < fold) continue;
		img.style.clipPath = "inset(10% 10% 10% 10% round 14px)";
		img.style.transform = "scale(1.06)";
		inView(img, () => {
			animate(img, { clipPath: ["inset(10% 10% 10% 10% round 14px)", "inset(0% 0% 0% 0% round 14px)"], transform: ["scale(1.06)", "scale(1)"] }, { duration: 1.1, ease: EASE });
		}, { amount: 0.25 });
	}

	// A thin line under the header shows how far down the page you are.
	const bar = document.querySelector<HTMLElement>(".wxprog");
	if (bar) scroll((p: number) => { bar.style.transform = `scaleX(${p})`; });

	// Cards light up where the pointer is.
	addEventListener("pointermove", (e) => {
		const card = (e.target as Element).closest?.<HTMLElement>(".app, .price");
		if (!card) return;
		const r = card.getBoundingClientRect();
		card.style.setProperty("--mx", `${e.clientX - r.left}px`);
		card.style.setProperty("--my", `${e.clientY - r.top}px`);
	}, { passive: true });

	for (const el of document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-reveal="photo"])')) {
		if (el.getBoundingClientRect().top < fold) continue;
		const kind = el.dataset.reveal;
		const targets = kind === "group" || kind === "stair" ? Array.from(el.children) : [el];
		const y = kind === "stair" ? 48 : 22;
		hide(targets, y);

		inView(
			el,
			() => {
				animate(
					targets,
					{ opacity: [0, 1], transform: [`translateY(${y}px)`, "translateY(0px)"] },
					{
						duration: kind === "stair" ? 0.7 : 0.6,
						ease: EASE,
						delay: targets.length > 1 ? stagger(kind === "stair" ? 0.09 : 0.06) : 0,
					},
				).finished.then(() => {
					// Hand the elements back to the stylesheet so hover effects work.
					for (const t of targets) {
						(t as HTMLElement).style.removeProperty("opacity");
						(t as HTMLElement).style.removeProperty("transform");
					}
				});
			},
			{ amount: 0.15 },
		);
	}
}

// Q&A answers open and close smoothly instead of jumping.
function startAccordions() {
	for (const d of document.querySelectorAll<HTMLDetailsElement>(".wx details")) {
		const sum = d.querySelector("summary");
		const body = sum?.nextElementSibling as HTMLElement | null;
		if (!sum || !body) continue;
		let turn = 0;
		let run: { stop: () => void } | null = null;
		sum.addEventListener("click", (e) => {
			e.preventDefault();
			run?.stop();
			const mine = ++turn;
			const from = d.offsetHeight;
			d.style.overflow = "hidden";
			const done = () => {
				if (mine !== turn) return;
				d.style.removeProperty("height");
				d.style.removeProperty("overflow");
				run = null;
			};
			if (!d.open || d.dataset.closing) {
				delete d.dataset.closing;
				d.open = true;
				d.style.removeProperty("height");
				const to = d.offsetHeight;
				d.style.height = `${from}px`;
				const a = animate(d, { height: [`${from}px`, `${to}px`] }, { duration: 0.45, ease: EASE });
				run = a;
				animate(body, { opacity: [0, 1], transform: ["translateY(-6px)", "translateY(0px)"] }, { duration: 0.4, delay: 0.06, ease: EASE });
				a.finished.then(done);
			} else {
				d.dataset.closing = "1";
				const to = sum.offsetHeight + (d.offsetHeight - d.clientHeight);
				const a = animate(d, { height: [`${from}px`, `${to}px`] }, { duration: 0.35, ease: EASE });
				run = a;
				animate(body, { opacity: [1, 0] }, { duration: 0.2 });
				a.finished.then(() => {
					if (mine !== turn) return;
					d.open = false;
					delete d.dataset.closing;
					body.style.removeProperty("opacity");
					body.style.removeProperty("transform");
					done();
				});
			}
		});
	}
}
