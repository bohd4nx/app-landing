import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { SafeImage } from "@/components/ui/safe-image";
import { SocialLinks } from "@/components/ui/social-links";
import { StoreButtons } from "@/components/ui/store-buttons";
import { getAppInfo } from "@/lib/app";
import { LEGAL_LINKS, NAV_LINKS } from "@/lib/config/nav";
import { SITE } from "@/lib/config/site";
import { FooterColumn, FooterLinks } from "./FooterColumn";

export async function SiteFooter() {
	const [app, t] = await Promise.all([getAppInfo(), getTranslations("layout")]);

	return (
		<footer className="border-t border-line px-5 pb-8 pt-12 md:px-8 md:pt-16">
			<div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-x-12">
				<div className="col-span-2 flex flex-col gap-5 md:col-span-1">
					<Link href="/" className="flex items-center gap-3">
						<SafeImage
							src={app.logo}
							alt={t("footer.logoAlt", { name: app.name })}
							width={40}
							height={40}
							loading="lazy"
							className="h-10 w-10 rounded-control border border-line object-cover"
						/>
						<span className="text-base font-medium tracking-tight text-ink">
							{app.name}
						</span>
					</Link>
					<p className="max-w-xs text-sm leading-relaxed text-ink-2">
						{app.description}
					</p>
					<StoreButtons storeLinks={app.storeLinks} compact />
				</div>

				<FooterLinks
					title={t("footer.product")}
					links={NAV_LINKS.map(({ id, href }) => ({
						label: t(`nav.${id}`),
						href,
					}))}
				/>
				<FooterLinks
					title={t("footer.legal")}
					links={LEGAL_LINKS.map(({ id, href }) => ({
						label: t(`footer.${id}`),
						href,
					}))}
				/>

				{SITE.social.length > 0 && (
					<FooterColumn
						title={t("footer.follow")}
						className="col-span-2 md:col-span-1 md:items-end"
					>
						<div className="flex flex-wrap gap-2 md:justify-end">
							<SocialLinks items={SITE.social} />
						</div>
					</FooterColumn>
				)}
			</div>

			<p className="meta mt-12">
				{t("footer.rights", {
					year: new Date().getFullYear(),
					name: app.name,
				})}
			</p>
		</footer>
	);
}
