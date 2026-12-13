interface SectionProps {
	id: string;
	title: string;
	/** Title above the content instead of beside it. */
	stacked?: boolean;
	/** Controls on the title's right edge; stacked sections only. */
	action?: React.ReactNode;
	children: React.ReactNode;
}

const BASE = "scroll-mt-8 border-t border-line py-16 md:py-24";

export function Section({
	id,
	title,
	stacked = false,
	action,
	children,
}: SectionProps) {
	const headingId = `${id}-title`;
	const heading = (
		<h2
			id={headingId}
			className="text-3xl font-medium tracking-tight text-ink md:text-4xl xl:text-5xl"
		>
			{title}
		</h2>
	);

	if (stacked) {
		return (
			<section id={id} aria-labelledby={headingId} className={BASE}>
				<div className="mb-12 flex items-end justify-between gap-6">
					<div className="max-w-2xl">{heading}</div>
					{action}
				</div>
				{children}
			</section>
		);
	}

	return (
		<section
			id={id}
			aria-labelledby={headingId}
			className={`${BASE} lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-16`}
		>
			<div className="mb-10 lg:mb-0 lg:max-w-xs">{heading}</div>
			<div>{children}</div>
		</section>
	);
}
