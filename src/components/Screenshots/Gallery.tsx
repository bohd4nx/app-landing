"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Section from "@/components/Section";
import type { GalleryProps } from "@/types";

const arrowClass =
	"control flex h-10 w-10 items-center justify-center disabled:pointer-events-none disabled:opacity-40";

const Gallery = ({ images, onOpen }: GalleryProps) => {
	const scroller = useRef<HTMLDivElement>(null);
	const [edge, setEdge] = useState({ start: true, end: false });

	const update = useCallback(() => {
		const el = scroller.current;
		if (!el) return;
		setEdge({
			start: el.scrollLeft <= 4,
			end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
		});
	}, []);

	useEffect(() => {
		update();
		window.addEventListener("resize", update);
		return () => window.removeEventListener("resize", update);
	}, [update]);

	const scrollBy = (dir: 1 | -1) => {
		const el = scroller.current;
		if (el)
			el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
	};

	return (
		<Section
			id="screenshots"
			title="See it in use"
			wide
			action={
				<div className="hidden gap-2 sm:flex">
					<button
						type="button"
						aria-label="Previous screenshots"
						disabled={edge.start}
						onClick={() => scrollBy(-1)}
						className={arrowClass}
					>
						<FiChevronLeft size={18} strokeWidth={1.5} />
					</button>
					<button
						type="button"
						aria-label="Next screenshots"
						disabled={edge.end}
						onClick={() => scrollBy(1)}
						className={arrowClass}
					>
						<FiChevronRight size={18} strokeWidth={1.5} />
					</button>
				</div>
			}
		>
			<div
				ref={scroller}
				onScroll={update}
				className="scroll-thin -mx-5 snap-x snap-mandatory scroll-px-5 overflow-x-auto px-5 pb-4 md:-mx-8 md:scroll-px-8 md:px-8"
			>
				<div className="flex gap-4">
					{images.map((src, index) => (
						<button
							// biome-ignore lint/suspicious/noArrayIndexKey: screenshot list has no stable id
							key={index}
							type="button"
							onClick={() => onOpen(index)}
							aria-label={`Open screenshot ${index + 1}`}
							className="shrink-0 snap-start rounded-card transition-opacity duration-150 hover:opacity-85"
						>
							<img
								src={src}
								alt={`Screenshot ${index + 1}`}
								loading={index < 3 ? "eager" : "lazy"}
								className="aspect-[9/19.5] w-44 rounded-card border border-line object-cover md:w-52"
							/>
						</button>
					))}
				</div>
			</div>
		</Section>
	);
};

export default memo(Gallery);
