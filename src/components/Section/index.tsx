import type { SectionProps } from "@/types";

const Section = ({
	id,
	title,
	wide = false,
	action,
	children,
}: SectionProps) => {
	const heading = (
		<h2 className="text-3xl font-medium tracking-tight text-ink md:text-4xl xl:text-5xl">
			{title}
		</h2>
	);

	return (
		<section
			id={id}
			className={`scroll-mt-8 border-t border-line py-16 md:py-24 ${
				wide
					? ""
					: "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-16"
			}`}
		>
			{wide ? (
				<div className="mb-12 flex items-end justify-between gap-6">
					<div className="max-w-2xl">{heading}</div>
					{action}
				</div>
			) : (
				<div className="mb-10 lg:mb-0 lg:max-w-xs">{heading}</div>
			)}
			<div>{children}</div>
		</section>
	);
};

export default Section;
