import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { AppMark } from "./app-icon";
import { COLORS } from "./colors";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const FONT_DIR = "node_modules/geist/dist/fonts/geist-sans";
// satori reads static files only, not variable fonts or woff2.
let _fonts: Promise<Buffer[]> | undefined;
const loadOgFonts = () =>
	(_fonts ??= Promise.all(
		["Regular", "Medium"].map((face) =>
			readFile(join(process.cwd(), FONT_DIR, `Geist-${face}.ttf`)),
		),
	));

// satori decodes PNG and JPEG only, while the screenshots are WebP.
async function toPngDataUri(src: string) {
	const source = src.startsWith("/")
		? await readFile(join(process.cwd(), "public", src))
		: Buffer.from(await (await fetch(src)).arrayBuffer());
	const png = await sharp(source).resize({ width: 620 }).png().toBuffer();
	return `data:image/png;base64,${png.toString("base64")}`;
}

interface OgProps {
	name: string;
	title: string;
	subtitle: string;
	/** Path under public/ or a URL. */
	screenshot?: string;
}

export async function renderOgImage({
	name,
	title,
	subtitle,
	screenshot,
}: OgProps) {
	const [regular, medium] = await loadOgFonts();
	const phone = screenshot
		? await toPngDataUri(screenshot).catch((error) => {
				console.error(`OG screenshot skipped: ${screenshot}`, error);
				return null;
			})
		: null;

	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				flexDirection: "column",
				justifyContent: "center",
				padding: "0 80px",
				background: COLORS.bg,
				color: COLORS.ink,
				fontFamily: "Geist",
			}}
		>
			<div
				style={{
					display: "flex",
					alignItems: "center",
					gap: 20,
					marginBottom: 40,
				}}
			>
				<AppMark size={64} rounded />
				<div style={{ fontSize: 30, color: COLORS.inkMuted }}>{name}</div>
			</div>
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					maxWidth: phone ? 640 : 900,
					gap: 24,
				}}
			>
				<div
					style={{
						fontSize: phone ? 88 : 80,
						fontWeight: 500,
						lineHeight: 1.02,
						letterSpacing: -3,
					}}
				>
					{title}
				</div>
				<div style={{ fontSize: 30, lineHeight: 1.4, color: COLORS.inkMuted }}>
					{subtitle}
				</div>
			</div>
			{phone && (
				<div
					style={{
						position: "absolute",
						right: 88,
						top: 84,
						width: 330,
						height: 560,
						display: "flex",
						padding: "10px 10px 0",
						borderRadius: "52px 52px 0 0",
						background: COLORS.ink,
						overflow: "hidden",
					}}
				>
					<img
						src={phone}
						alt=""
						width={310}
						height={672}
						style={{ borderRadius: "44px 44px 0 0", objectFit: "cover" }}
					/>
				</div>
			)}
		</div>,
		{
			...OG_SIZE,
			fonts: [
				{ name: "Geist", data: regular, weight: 400 },
				{ name: "Geist", data: medium, weight: 500 },
			],
		},
	);
}
