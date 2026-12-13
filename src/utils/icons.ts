import "server-only";
import type { IconType } from "react-icons";
import * as fa from "react-icons/fa";
import * as fi from "react-icons/fi";
import * as ri from "react-icons/ri";

// Names follow react-icons: a pack prefix and the icon, like FiStar or RiGithubFill.
// For another pack, import it here and add its prefix.
const PACKS: Record<string, Record<string, IconType>> = {
	Fa: fa as unknown as Record<string, IconType>,
	Fi: fi as unknown as Record<string, IconType>,
	Ri: ri as unknown as Record<string, IconType>,
};

export function getIcon(name: string): IconType {
	const prefix = name.match(/^[A-Z][a-z]+\d*/)?.[0] ?? "";
	const icon = PACKS[prefix]?.[name];
	if (!icon) {
		throw new Error(
			`Unknown icon "${name}": use a react-icons name from ${Object.keys(PACKS).join(", ")}`,
		);
	}
	return icon;
}
