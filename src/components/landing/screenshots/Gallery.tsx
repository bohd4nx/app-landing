"use client";

import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { SafeImage } from "@/components/ui/safe-image";
import { Section } from "@/components/ui/section";

interface GalleryProps {
	images: string[];
	onOpen: (index: number) => void;
}

const arrowClass =
	"control flex h-10 w-10 items-center justify-center disabled:pointer-events-none disabled:opacity-40";

export function Gallery({ images, onOpen }: GalleryProps) {
	const t = useTranslations("screenshots");
	const scroller = useRef<HTMLDivElement>(null);
	const [edge, setEdge] = useState({ start: true, end: false });

	const updateScrollEdges = useCallback(() => {
		const el = scroller.current;
		if (!el) return;
		setEdge({
			start: el.scrollLeft <= 4,
			end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
		});
	}, []);

	useEffect(() => {
		updateScrollEdges();
		window.addEventListener("resize", updateScrollEdges);
		return () => window.removeEventListener("resize", updateScrollEdges);
	}, [updateScrollEdges]);

	const scrollGallery = (dir: 1 | -1) => {
		const el = scroller.current;
		if (el)
			el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
	};

	return (
		<Section
			id="screenshots"
			title={t("title")}
			stacked
			action={
				<div className="hidden gap-2 sm:flex">
					<button
						type="button"
						aria-label={t("previous")}
						disabled={edge.start}
						onClick={() => scrollGallery(-1)}
						className={arrowClass}
					>
						<FiChevronLeft size={18} strokeWidth={1.5} />
					</button>
					<button
						type="button"
						aria-label={t("next")}
						disabled={edge.end}
						onClick={() => scrollGallery(1)}
						className={arrowClass}
					>
						<FiChevronRight size={18} strokeWidth={1.5} />
					</button>
				</div>
			}
		>
			<div
				ref={scroller}
				onScroll={updateScrollEdges}
				className="scroll-thin -mx-5 snap-x snap-mandatory scroll-px-5 overflow-x-auto px-5 pb-4 md:-mx-8 md:scroll-px-8 md:px-8"
			>
				<div className="flex gap-4">
					{images.map((src, index) => (
						<button
							key={src}
							type="button"
							onClick={() => onOpen(index)}
							aria-label={t("open", { n: index + 1 })}
							className="shrink-0 snap-start rounded-card transition-opacity duration-150 hover:opacity-85"
						>
							<SafeImage
								src={src}
								alt={t("alt", { n: index + 1 })}
								width={540}
								height={1170}
								loading={index < 3 ? "eager" : "lazy"}
								decoding="async"
								className="aspect-[9/19.5] w-44 rounded-card border border-line object-cover md:w-52 xl:w-60"
							/>
						</button>
					))}
				</div>
			</div>
		</Section>
	);
}
