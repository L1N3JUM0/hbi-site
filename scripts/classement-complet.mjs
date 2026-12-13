/**
 * Classement COMPLET d'une poule (toutes les équipes, pas seulement le HBI),
 * construit à partir du JSON brut déjà conservé dans
 * src/content/stats-brutes-ffhandball/. Isolé du script d'import pour être
 * rejoué sur les bruts existants sans aucune requête vers ffhandball.fr.
 */

/** Codes de `dernieresRencontres` côté fédération : 1 victoire, 0 nul,
 * -1 défaite. Tout autre code est ignoré plutôt que deviné. */
const FORME = { 1: "V", 0: "N", "-1": "D" };

/** "1;1;-1;0;1" -> ["V","V","D","N","V"] ; vide si absent. L'ordre de la
 * fédération est conservé tel quel (non vérifié : ancien->récent ou
 * l'inverse). */
export function formeDepuisRencontres(dernieresRencontres) {
	return String(dernieresRencontres ?? "")
		.split(";")
		.map((code) => FORME[code.trim()])
		.filter(Boolean);
}

export function classementComplet(classementBrut, { hbiStructureId, equipeNumeroDepuisLibelle }) {
	return [...classementBrut]
		.sort((a, b) => Number(a.place) - Number(b.place))
		.map((c) => {
			const estHbi = c.ext_structureId === hbiStructureId;
			return {
				place: Number(c.place),
				equipe: c.equipe_libelle,
				estHbi,
				// Numéro d'équipe utile seulement pour départager nos propres équipes.
				...(estHbi ? { equipeNumero: equipeNumeroDepuisLibelle(c.equipe_libelle) } : {}),
				point: Number(c.point),
				joue: Number(c.joue),
				gagne: Number(c.gagne),
				nul: Number(c.nul),
				perdu: Number(c.perdu),
				butPlus: Number(c.butPlus),
				butMoins: Number(c.butMoins),
				diff: Number(c.diff),
				forme: formeDepuisRencontres(c.dernieresRencontres),
			};
		});
}
