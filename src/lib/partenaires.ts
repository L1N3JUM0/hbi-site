import { getCollection } from "astro:content";

/**
 * Partenaires à afficher (champ `actif`), classés par ordre alphabétique sur
 * le nom, insensible aux accents et à la casse. Pas de champ "ordre" saisi à
 * la main dans le CMS : voir le commentaire de `partenaires` dans
 * content.config.ts.
 */
export async function getPartenairesActifs() {
	const tous = await getCollection("partenaires");
	return tous
		.filter((p) => p.data.actif !== false)
		.sort((a, b) => a.data.nom.localeCompare(b.data.nom, "fr", { sensitivity: "base" }));
}
