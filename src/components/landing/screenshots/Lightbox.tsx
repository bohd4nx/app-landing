"use client";

import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { swapToPlaceholder } from "@/components/ui/safe-image";

interface LightboxProps {
	images: string[];
	/** Index of the opened image, or null while closed. */
	openAt: number | null;
	onClose: () => void;
}

interface NavButtonProps {
	label: string;
	position: string;
	offset?: number;
	onClick: () => void;
	children: React.ReactNode;
}

const slide = {
	enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0, scale: 0.97 }),
	center: { x: 0, opacity: 1, scale: 1 },
	exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0, scale: 0.97 }),
};

function NavButton({
	label,
	position,
	offset = 0,
	onClick,
	children,
}: NavButtonProps) {
	return (
		<motion.button
			type="button"
			aria-label={label}
			onClick={(e) => {
				e.stopPropagation();
				onClick();
			}}
			initial={{ opacity: 0, x: offset }}
			animate={{ opacity: 1, x: 0 }}
			exit={{ opacity: 0, x: offset }}
			transition={{ duration: 0.2 }}
			className={`control absolute z-10 rounded-full p-3 ${position}`}
		>
			{children}
		</motion.button>
	);
}

export function Lightbox({ images, openAt, onClose }: LightboxProps) {
	const t = useTranslations("screenshots");
	const [index, setIndex] = useState(0);
	const [direction, setDirection] = useState(0);
	const isOpen = openAt !== null;
	const opener = useRef<HTMLElement | null>(null);

	// showModal traps focus and makes the page behind inert.
	const openModal = useCallback((dialog: HTMLDialogElement | null) => {
		if (!dialog || dialog.open) return;
		opener.current = document.activeElement as HTMLElement | null;
		dialog.showModal();
	}, []);

	useEffect(() => {
		if (openAt !== null) setIndex(openAt);
	}, [openAt]);

	useEffect(() => {
		document.documentElement.style.overflow = isOpen ? "hidden" : "";
		return () => {
			document.documentElement.style.overflow = "";
		};
	}, [isOpen]);

	const changeImage = useCallback(
		(delta: number) => {
			setDirection(delta);
			setIndex((i) => (i + delta + images.length) % images.length);
		},
		[images.length],
	);

	useEffect(() => {
		if (!isOpen) return;
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "ArrowLeft") changeImage(-1);
			else if (e.key === "ArrowRight") changeImage(1);
		};
		document.addEventListener("keydown", handleKeyDown);
		return () => document.removeEventListener("keydown", handleKeyDown);
	}, [changeImage, isOpen]);

	return (
		<AnimatePresence onExitComplete={() => opener.current?.focus()}>
			{isOpen && (
				<motion.dialog
					ref={openModal}
					aria-label={t("lightbox.label")}
					onCancel={(e) => {
						e.preventDefault();
						onClose();
					}}
					onClose={onClose}
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.2 }}
					onClick={onClose}
					className="fixed inset-0 flex h-full max-h-none w-full max-w-none items-center justify-center bg-bg/90 text-ink backdrop:bg-transparent"
				>
					<NavButton
						label={t("lightbox.close")}
						position="right-4 top-4"
						onClick={onClose}
					>
						<FiX size={20} />
					</NavButton>
					<NavButton
						label={t("lightbox.previous")}
						position="left-4 top-1/2 -translate-y-1/2"
						offset={-20}
						onClick={() => changeImage(-1)}
					>
						<FiChevronLeft size={20} />
					</NavButton>
					<NavButton
						label={t("lightbox.next")}
						position="right-4 top-1/2 -translate-y-1/2"
						offset={20}
						onClick={() => changeImage(1)}
					>
						<FiChevronRight size={20} />
					</NavButton>

					<AnimatePresence mode="popLayout" custom={direction} initial={false}>
						<motion.img
							key={index}
							custom={direction}
							variants={slide}
							initial="enter"
							animate="center"
							exit="exit"
							transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
							src={images[index]}
							alt={t("alt", { n: index + 1 })}
							onClick={(e) => e.stopPropagation()}
							onError={(e) => swapToPlaceholder(e.currentTarget)}
							className="max-h-[95vh] max-w-[95vw] rounded-card object-contain md:max-h-[90vh] md:max-w-[85vw]"
						/>
					</AnimatePresence>

					<div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
						{images.map((src, i) => (
							<button
								key={src}
								type="button"
								aria-label={t("lightbox.goTo", { n: i + 1 })}
								onClick={(e) => {
									e.stopPropagation();
									setDirection(i > index ? 1 : -1);
									setIndex(i);
								}}
								className={`h-2 w-2 rounded-full transition-colors ${
									i === index ? "bg-ink" : "bg-ink-3 hover:bg-ink-2"
								}`}
							/>
						))}
					</div>
				</motion.dialog>
			)}
		</AnimatePresence>
	);
}
