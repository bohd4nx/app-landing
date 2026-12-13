"use client";

import { useCallback, useState } from "react";
import { Gallery } from "./Gallery";
import { Lightbox } from "./Lightbox";

export function Screenshots({ images }: { images: string[] }) {
	const [openAt, setOpenAt] = useState<number | null>(null);
	const close = useCallback(() => setOpenAt(null), []);

	return (
		<>
			<Gallery images={images} onOpen={setOpenAt} />
			<Lightbox images={images} openAt={openAt} onClose={close} />
		</>
	);
}
