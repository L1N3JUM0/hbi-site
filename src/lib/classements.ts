import { getCollection, type CollectionEntry } from "astro:content";

type Poule = CollectionEntry<"statistiquesPoules">["data"];

export interface ClassementEquipe {
	pouleId: string;
	/** Libellé du calendrier ("U15 Excellence") -- seulement quand l'équipe a
	 * plusieurs poules distinctes, pour les départager ; sinon `undefined`. */
	titre?: string;
	/** Page "Classement" officielle de la poule sur ffhandball.fr. */
	classementUrl: string;
	poule: Poule;
}

/** Même extraction que pouleIdDepuisUrl() dans
 * scripts/import-stats-ffhandball.mjs : l'identifiant de poule est aussi le
 * nom du fichier généré dans src/content/statistiques-poules/. */
function pouleIdDepuisUrl(url: string | undefined): string | null {
	return (url && /\/poule-(\d+)\b/.exec(url)?.[1]) || null;
}

/** Quelle que soit la page FFHandball collée dans le CMS (statistiques,
 * calendrier...), pointe vers l'onglet "Classements" de la poule. */
function urlClassement(url: string): string {
	const base = url.replace(/\/(calendrier-et-resultats|classements|statistiques|actualites)\/?(\?.*)?$/, "").replace(/\/$/, "");
	return `${base}/classements/`;
}

/** Poules de la saison en cours d'une équipe, dédoublonnées : deux calendriers
 * sur la MÊME poule (Seniors masculins) donnent un seul classement, deux
 * poules différentes (U15 masculins) en donnent deux. Liste vide -- et donc
 * rien d'affiché -- sans `statistiquesUrl`, ou si la poule n'a pas (encore)
 * de classement complet valide. */
export async function getClassementsEquipe(
	calendriers: { libelle?: string; statistiquesUrl?: string }[] = [],
): Promise<ClassementEquipe[]> {
	const parPoule = new Map<string, { libelle?: string; statistiquesUrl: string }>();
	for (const c of calendriers) {
		const pouleId = pouleIdDepuisUrl(c.statistiquesUrl);
		if (pouleId && c.statistiquesUrl && !parPoule.has(pouleId)) parPoule.set(pouleId, { libelle: c.libelle, statistiquesUrl: c.statistiquesUrl });
	}
	if (parPoule.size === 0) return [];

	const entrees = new Map((await getCollection("statistiquesPoules")).map((e) => [e.id, e.data]));
	const plusieurs = parPoule.size > 1;
	return [...parPoule].flatMap(([pouleId, { libelle, statistiquesUrl }]) => {
		const poule = entrees.get(pouleId);
		if (!poule || poule.classementComplet.length === 0) return [];
		return [{ pouleId, titre: plusieurs ? libelle || undefined : undefined, classementUrl: urlClassement(statistiquesUrl), poule }];
	});
}
