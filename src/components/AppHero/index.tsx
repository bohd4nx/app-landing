import RatingStars from "@/components/RatingStars";
import type { AppHeroProps } from "@/types";
import AppInfo from "./AppInfo";
import StoreButtons from "./StoreButtons";

const rise = (i: number) => ({ "--i": i }) as React.CSSProperties;

const AppHero = ({
	title,
	description,
	storeLinks,
	logo,
	rating,
	ageRating,
	version,
	minimumOS,
	releaseDate,
	screenshot,
}: AppHeroProps) => (
	<section className="grid min-h-svh items-center gap-12 pb-0 pt-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16 xl:gap-24 lg:py-0">
		<div className="flex flex-col items-start lg:py-24">
			<img
				src={logo}
				alt={`${title} icon`}
				fetchPriority="high"
				loading="eager"
				style={rise(0)}
				className="rise mb-8 h-14 w-14 rounded-card border border-line object-cover"
			/>

			<div
				style={rise(1)}
				className="rise mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-2"
			>
				<RatingStars rating={rating.score} />
				<span className="tabular-nums">
					{rating.score} · {rating.count} ratings
				</span>
				<span className="text-ink-3">Age {ageRating}</span>
			</div>

			<h1
				style={rise(2)}
				className="rise mb-6 text-5xl font-medium leading-[1.02] tracking-[-0.035em] text-ink sm:text-6xl lg:text-7xl xl:text-8xl"
			>
				{title}
			</h1>

			<p
				style={rise(3)}
				className="rise mb-8 max-w-lg text-lg leading-relaxed text-ink-2 xl:max-w-xl xl:text-xl"
			>
				{description}
			</p>

			<div style={rise(4)} className="rise mb-10">
				<StoreButtons storeLinks={storeLinks} />
			</div>

			<div style={rise(5)} className="rise">
				<AppInfo
					version={version}
					minimumOS={minimumOS}
					releaseDate={releaseDate}
				/>
			</div>
		</div>

		{screenshot && (
			<div
				style={rise(3)}
				className="rise flex justify-center self-stretch lg:items-end lg:justify-end"
			>
				<div className="w-64 rounded-t-[2.75rem] border border-b-0 border-line bg-ink p-2 pb-0 sm:w-72 lg:w-80 xl:w-96">
					<div className="aspect-[9/14] overflow-hidden rounded-t-[2.25rem]">
						<img
							src={screenshot}
							alt={`${title} screenshot`}
							fetchPriority="high"
							loading="eager"
							className="aspect-[9/19.5] w-full object-cover object-top"
						/>
					</div>
				</div>
			</div>
		)}
	</section>
);

export default AppHero;
