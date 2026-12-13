import { getTranslations } from "next-intl/server";
import { FaRegStar, FaStar, FaStarHalfAlt } from "react-icons/fa";

const starClass = "h-3.5 w-3.5 text-ink";

export async function RatingStars({
	rating,
	max = 5,
}: {
	rating: number;
	max?: number;
}) {
	const t = await getTranslations("common");
	const full = Math.floor(rating);
	const hasHalf = rating % 1 >= 0.5;

	return (
		<div
			role="img"
			aria-label={t("ratingStars", { score: rating, max })}
			className="flex items-center gap-0.5"
		>
			{Array.from({ length: max }, (_, i) => {
				const pos = i + 1;
				if (pos <= full) return <FaStar key={pos} className={starClass} />;
				if (pos === full + 1 && hasHalf)
					return <FaStarHalfAlt key={pos} className={starClass} />;
				return <FaRegStar key={pos} className={`${starClass} text-ink-3`} />;
			})}
		</div>
	);
}
