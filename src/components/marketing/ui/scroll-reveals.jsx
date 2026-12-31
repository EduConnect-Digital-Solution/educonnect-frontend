import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Reveals `[data-reveal]` elements as they scroll into view.
 * Elements are only hidden after JS runs, and only below the fold; without JS or
 * with reduced motion, everything stays visible.
 */
export function ScrollReveals() {
	const { pathname } = useLocation();

	useEffect(() => {
		const targets = Array.from(document.querySelectorAll("[data-reveal]"));
		if (!targets.length || !("IntersectionObserver" in window)) return undefined;
		const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
		if (motion.matches) return undefined;

		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;
				const element = entry.target;
				element.classList.remove("reveal-pending");
				observer.unobserve(element);
			});
		}, { rootMargin: "0px 0px -8% 0px", threshold: 0 });

		// Read positions before writing styles, and never hide content already in view.
		const belowFold = targets.filter((target) => target.getBoundingClientRect().top >= window.innerHeight * 0.92);
		belowFold.forEach((target) => {
			target.classList.add("reveal-pending");
			observer.observe(target);
		});

		const showAll = () => {
			if (!motion.matches) return;
			targets.forEach((target) => {
				target.classList.remove("reveal-pending");
				observer.unobserve(target);
			});
		};
		motion.addEventListener("change", showAll);
		return () => {
			observer.disconnect();
			motion.removeEventListener("change", showAll);
			targets.forEach((target) => target.classList.remove("reveal-pending"));
		};
	}, [pathname]);

	return null;
}
