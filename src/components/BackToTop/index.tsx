"use client";

import { useEffect, useState } from "react";
import { FiChevronUp } from "react-icons/fi";

const BackToTop = () => {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		let timer: ReturnType<typeof setTimeout> | undefined;
		const onScroll = () => {
			if (timer) return;
			timer = setTimeout(() => {
				setVisible(window.scrollY > 300);
				timer = undefined;
			}, 100);
		};
		window.addEventListener("scroll", onScroll);
		onScroll();
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	return (
		<button
			type="button"
			onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
			aria-label="Back to top"
			tabIndex={visible ? 0 : -1}
			className={`control fixed bottom-4 right-4 z-40 flex h-10 w-10 items-center justify-center transition-[opacity,transform,background-color] duration-200 md:bottom-8 md:right-8 ${
				visible
					? "translate-y-0 opacity-100"
					: "pointer-events-none translate-y-2 opacity-0"
			}`}
		>
			<FiChevronUp size={18} strokeWidth={1.5} />
		</button>
	);
};

export default BackToTop;
