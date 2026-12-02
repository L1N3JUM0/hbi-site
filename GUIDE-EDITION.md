# Guide d'édition du site (pour les bénévoles)

Ce guide explique comment modifier le contenu du site du HBI sans toucher au
code, via l'interface d'administration.

## Se connecter

1. Allez sur **`https://l1n3jum0.github.io/hbi-site/admin/`**.
2. Cliquez sur **« Se connecter avec GitHub »**.
3. Autorisez l'application si GitHub vous le demande. Vous arrivez sur le
   tableau de bord, avec ces rubriques à gauche : **Page « Le club »**,
   **Moments marquants & figures du club**, **Photos de la page d'accueil**,
   **Équipes**, **Vie du club** et **Partenaires**.

> Seules les personnes ajoutées comme collaborateurs du dépôt GitHub peuvent
> se connecter (voir "Donner accès à une nouvelle personne" en bas de page).

## Une seule médiathèque pour toutes les photos

Toutes les photos, quel que soit l'endroit où vous les avez ajoutées
(équipe, article, partenaire...), atterrissent dans la **même bibliothèque
partagée**. Quand vous cliquez sur un champ photo, vous pouvez donc soit en
glisser-déposer une nouvelle, soit en choisir une déjà présente — même si
elle a été ajoutée depuis une autre rubrique. Pas besoin de retéléverser
deux fois la même image.

**Pas besoin de préparer vos photos avant de les envoyer.** Une affiche
Canva, une photo prise avec le téléphone (même plusieurs Mo) : le site les
compresse et les redimensionne automatiquement dès l'envoi. Vous n'avez
rien à faire de particulier de votre côté.

**Renommer une photo déjà envoyée.** Si le nom d'un fichier n'est pas très
parlant (ex. `IMG_2481.jpg`), ouvrez la **Bibliothèque de médias**, cliquez
sur la photo puis renommez-la : partout où elle est déjà utilisée sur le
site se met à jour automatiquement avec le nouveau nom, rien ne se casse.

## Ajouter/retirer/réordonner une photo du carrousel de la page d'accueil

1. Cliquez sur **Photos de la page d'accueil**. Toutes les photos du
   carrousel apparaissent dans une seule liste, dans leur ordre de passage.
2. Pour en ajouter une : bouton **« Ajouter »** en bas de la liste,
   glissez-déposez l'image, puis décrivez-la brièvement (champ **«
   Description de la photo »**, utile pour les personnes malvoyantes).
3. Pour en retirer une : la corbeille sur sa ligne.
4. Pour changer l'ordre de passage : attrapez une photo par la poignée à
   gauche de sa ligne et glissez-la à l'endroit voulu dans la liste — pas de
   numéro à saisir.
5. **Enregistrer** : le changement part directement en ligne (voir
   "Publication" ci-dessous).

## Modifier la page « Le club »

1. Cliquez sur **Page « Le club »** puis **Contenu de la page « Le club »**.
2. Modifiez l'histoire, la citation, la présentation du parrain (texte et
   photo) ou les infos pratiques (adresse, téléphone, e-mail, réseaux).
   Pour un texte en plusieurs paragraphes, laissez une ligne complètement
   vide entre deux paragraphes.
3. **Enregistrer** : le changement part directement en ligne.

Vous ne pouvez pas créer ou supprimer cette page : c'est une page unique.

## Ajouter un moment marquant ou une figure du club

1. Cliquez sur **Moments marquants & figures du club** puis **Nouveau**.
2. Renseignez un titre, une période (une date ou une saison, au choix
   libre), un texte, et une photo si vous en avez une (facultatif — toute
   photo, même verticale ou carrée, s'affichera entière, sans être coupée).
3. Donnez-lui un **« Ordre d'affichage »** (1 = en premier) pour choisir où
   il apparaît par rapport aux autres.
4. **Enregistrer** : il apparaît sur `/le-club`, sous la section du parrain.

Tant qu'aucun moment n'a été ajouté, cette section n'apparaît pas du tout
sur le site — rien à faire de particulier pour ça.

## Modifier une équipe

1. Cliquez sur **Équipes**, puis sur l'équipe à modifier.
2. Changez le texte souhaité (horaires, encadrants, tarif, description...).
3. Pour changer la photo : cliquez sur l'image existante puis sur
   **Choisir un fichier** (ou glissez-déposez une nouvelle photo dessus).
   - **« Photo de l'équipe »** = la photo affichée sur la page d'accueil et
     en haut de la page de l'équipe.
   - **« Galerie de photos »** = les photos qui défilent sur la page
     Équipes ; utilisez le **+** pour en ajouter une, la poubelle pour en
     retirer une.
4. Cliquez sur **Enregistrer** en haut à droite : le changement part
   directement en ligne (voir "Publication" ci-dessous).

## Créer une nouvelle équipe

Une nouvelle catégorie (ex. une U16 qui n'existait pas avant) se crée
directement depuis `/admin`, sans intervention technique.

1. Cliquez sur **Équipes** puis **Nouvelle équipe**.
2. Remplissez au minimum :
   - **Nom de l'équipe** (ex. « U16 masculins »).
   - **Catégorie** : choisissez « Équipe de compétition », sauf s'il s'agit
     d'un créneau découverte/inclusion/transversal.
   - **Identifiant technique** : une version courte du nom, en minuscules et
     avec des tirets, sans espace ni accent (ex. « u16-masculins »). Choisissez-le
     soigneusement : ne le modifiez plus une fois l'équipe créée, il relie les
     résultats de match à cette équipe.
   - **Catégorie d'âge** et **Genre** : voir "Rattacher automatiquement les
     feuilles de match à une nouvelle équipe" ci-dessous — important, sans
     ça les feuilles de match de cette équipe ne se rattacheront pas toutes
     seules. Ces deux champs déterminent aussi automatiquement sa place dans
     la liste des équipes (du plus jeune au plus âgé) : **rien à saisir dans
     « Ordre d'affichage »** dans ce cas, laissez-le vide.
   - **Ordre d'affichage** : à ignorer si vous avez rempli « Catégorie
     d'âge » ci-dessus. Ne sert que pour un créneau qui n'en a pas (Loisirs,
     Découverte, Handensemble, créneau transversal) : un nombre pour choisir
     sa place à la main, ou vide pour qu'il s'affiche en dernier.
   - Horaires, encadrant(s), tarif, description, photo(s) : comme pour une
     équipe existante.
3. **Enregistrer**.

### Rattacher automatiquement les feuilles de match à une nouvelle équipe

Si la nouvelle équipe joue un championnat classé par âge (ce qui est le cas
de la quasi-totalité des équipes du club), remplissez ces deux champs :

- **Catégorie d'âge** : exactement comme elle apparaît dans le nom de la
  compétition sur les feuilles de match FFHandball (ex. `U13`, `U17`), ou
  `senior` pour les seniors.
- **Genre** : Mixte, Féminin ou Masculin.

Avec ces deux informations, le site reconnaît automatiquement à quelle
équipe rattacher une feuille de match déposée dans « Feuilles de match » —
comme pour n'importe quelle équipe existante, sans rien coder. Laissez ces
deux champs vides pour un créneau qui ne joue pas ce type de championnat
(Loisirs, Découverte, Handensemble, créneau transversal) : ses résultats,
s'il y en a, devront être saisis à la main (voir « Ajouter le résultat d'un
match » plus bas).

**Les feuilles de match Loisirs ne sont jamais importées** (règle du club :
elles sont remplies après coup, leurs données ne sont pas fiables). Une
feuille Loisirs déposée est refusée : elle reste dans « Feuilles de match »
avec un message explicite dans le bandeau, supprimez-la simplement.

**Si une feuille de match déposée ne se rattache à aucune équipe** (parce
que la « Catégorie d'âge »/le « Genre » n'ont pas été remplis, ou ne
correspondent pas exactement au texte de la compétition), un bandeau
d'avertissement apparaît en haut de `/equipes` pour le signaler clairement,
avec le nom du fichier concerné : jamais d'échec silencieux. Il suffit alors
de corriger la fiche équipe, ou de choisir l'équipe à la main dans la
rubrique **Résultats** du CMS.

## Archiver une équipe qui s'arrête

Une équipe ne se supprime **jamais** depuis `/admin` (le bouton n'existe pas,
volontairement) : une équipe dissoute ou dont la catégorie n'est pas
reconduite s'**archive** à la place, pour que ses résultats passés restent
consultables sur le site.

1. Cliquez sur **Équipes**, puis sur l'équipe concernée.
2. Passez le champ **Statut** de « Active » à « Archivée ».
3. **Enregistrer**.

L'équipe disparaît alors de la liste principale de `/equipes` (plus
d'horaires, d'encadrants ni de tarif affichés — ça n'a plus de sens pour une
équipe qui ne joue plus), mais reste visible tout en bas de la page, dans une
section repliée **« Équipes des saisons passées »**, avec ses résultats
toujours accessibles. Elle disparaît aussi des calendriers/de l'agenda et de
la page d'inscription (`/rejoindre`).

**Ne remettez jamais à zéro les champs horaires/encadrants/tarif** d'une
équipe archivée : ils ne s'affichent plus nulle part, inutile de les vider.

## Ajouter ou changer le calendrier d'une équipe

Chaque saison, la fédération publie de nouveaux calendriers (nouvelles
adresses de flux), catégorie par catégorie, au fil de l'automne. Mettre à
jour cette adresse se fait entièrement depuis `/admin`, sans intervention
technique.

1. Cliquez sur **Équipes**, puis sur l'équipe concernée.
2. Repérez le champ **« Calendriers de compétition »**.
3. Sur le site de la FFHandball, ouvrez la page de la compétition de cette
   équipe, puis cliquez sur le bouton **« Ajouter les matchs à votre
   calendrier »** : il propose un lien qui se termine par `.ics`. Copiez ce
   lien.
4. Dans le champ **« Lien du calendrier (.ics) »**, collez ce lien
   (créez une entrée avec le **+** si l'équipe n'en avait pas encore).
   Laissez **« Repère de cette équipe dans le flux »** à sa valeur par
   défaut (« Handball Islois »).
5. **Enregistrer**. Le nouveau calendrier apparaît sur `/agenda` et sur la
   fiche de l'équipe dans les minutes qui suivent (le site se reconstruit
   automatiquement).

**Cas particulier : deux équipes du club dans la même poule** (ex. Seniors
masculins 1 et 2). Créez alors une entrée de calendrier par équipe, avec le
**même lien .ics**, mais un **« Repère de cette équipe dans le flux »**
différent pour chacune (le texte exact qui les distingue sur ffhandball.fr,
ex. « Handball Islois 1 » / « Handball Islois 2 ») et un **« Numéro »**
(1, 2...) pour les distinguer sur l'agenda du site.

**Le calendrier de la saison n'est pas encore publié par la fédération ?**
Laissez le champ vide, ou laissez l'ancienne adresse si elle fonctionne
encore : une équipe sans calendrier valide n'apparaît simplement pas dans
l'agenda, sans erreur ni bloc vide sur le site. Revenez compléter le champ
dès que la fédération publie le nouveau calendrier (voir "Changement de
saison" ci-dessous).

### Inscrire une équipe en coupe (Coupe de France...)

En coupe, le club présente **une seule équipe par catégorie**, composée des
joueurs de toute la catégorie — équipes 1 et 2 confondues pour les Seniors
masculins. On ajoute donc **un seul calendrier de coupe par catégorie**, en
plus du (ou des) calendrier(s) de championnat déjà présents.

1. **Trouver le lien .ics de la coupe.** Sur ffhandball.fr, menu
   **Compétitions** → onglet **« Coupe de France »** → choisissez la coupe
   (ex. « Coupe de France départementale féminine 2026-2027 »). Sur la page
   de la compétition, cliquez sur **« Ajouter les matchs à votre
   calendrier »**, choisissez **Handball Islois** et copiez le lien qui se
   termine par `.ics`.
   *Astuce :* le lien a la forme
   `https://competition-calendar.ffhandball.fr/c-NUMÉRO/s-3577.ics`, où
   `NUMÉRO` est le nombre à la fin du nom de la compétition dans l'adresse
   de sa page (ex. `…/coupe-de-france-departementale-feminine-2026-2027-33243/`
   → `c-33243`).
2. Dans le CMS, ouvrez **Équipes** → la fiche de la catégorie concernée
   (ex. « Seniors féminines »).
3. Dans **« Calendriers de compétition »**, cliquez sur **Ajouter**, sans
   toucher aux calendriers de championnat existants.
4. Remplissez le nouveau calendrier :
   - **Lien du calendrier (.ics)** : le lien copié à l'étape 1 ;
   - **Repère** : laissez **« Handball Islois »** (valeur par défaut) ;
   - **Libellé** : laissez **vide**, y compris pour les Seniors masculins.
     Ne mettez ni « 1 » ni « 2 » : c'est l'équipe de toute la catégorie ;
   - **Lien du classement** et **Lien des statistiques** : laissez vides
     (une coupe n'a pas de classement) ;
   - **Calendrier de coupe** : **cochez la case**. C'est indispensable :
     sans elle, le site prendrait la coupe pour une équipe de plus et
     brouillerait la distinction équipe 1 / équipe 2 sur les feuilles de
     match.
5. **Enregistrer.** Quelques minutes plus tard :
   - les matchs de coupe apparaissent sur `/agenda` avec un petit badge
     tricolore **« Coupe de France »**, et un mini drapeau sur la fiche
     équipe et dans le bloc « Ce week-end » de l'accueil ;
   - un bouton **« Ajouter la Coupe de France à mon agenda »** apparaît sur
     la fiche équipe ;
   - les feuilles de match de coupe sont récupérées comme les autres. Pour
     les Seniors masculins, leurs résultats sont regroupés à part sous
     **« Coupe de France »**, ni dans « Équipe 1 » ni dans « Équipe 2 ».
6. **Une fois l'équipe éliminée**, vous pouvez supprimer ce calendrier de la
   fiche (les résultats déjà importés restent), ou le laisser : il n'aura
   simplement plus de match à venir. À chaque nouvelle saison, la coupe a un
   nouveau lien .ics : remplacez-le comme pour un championnat.

## Ajouter un événement du club (loto, assemblée générale...)

Un événement du club s'affiche sur `/agenda`, dans la même liste que les
matchs, à sa place chronologique. Il se reconnaît d'un coup d'œil : carte
**blanche** avec le badge « Événement du club » (les matchs sont sur fond
bleu ou marine).

1. Cliquez sur **Événements du club**, puis sur **Nouvel événement**.
2. Renseignez le **Titre** et la **Date et heure** (heure de France).
3. Facultatif : **Lieu**, **Description**, et **Lien** (par exemple le lien
   HelloAsso pour réserver un loto — il s'affiche sous la forme d'un bouton
   « Plus d'infos »).
4. **Enregistrer**. L'événement apparaît sur `/agenda` dans les minutes qui
   suivent.

Inutile de supprimer un événement une fois passé : il quitte l'agenda tout
seul au premier rebuild après son heure de début.

## Signaler un match reporté

Les matchs de `/agenda` viennent du calendrier de la fédération : on ne les
modifie pas directement. La rubrique **Matchs reportés** sert à *décrire* le
match concerné, pour que le site le retrouve et le marque « Reporté ».

1. Repérez le match sur `/agenda` : notez l'équipe, l'adversaire, la date et
   si le HBI recevait.
2. Cliquez sur **Matchs reportés**, puis **Nouveau match reporté**.
3. Renseignez **Équipe**, **Adversaire** (recopié tel qu'affiché sur
   `/agenda`), **Le HBI recevait** et **Date d'origine du match**.
   Le **Libellé** ne sert que pour les Seniors masculins (1 ou 2).
4. Laissez **Nouvelle date et heure** vide si elle n'est pas connue : la carte
   indique « Nouvelle date à venir ». Sinon, renseignez-la sans attendre la
   fédération.
5. **Enregistrer**.

Sur `/agenda`, le match porte un badge « Reporté » et sa date d'origine
apparaît barrée. Il reste en haut de la liste tant qu'il n'est pas
replanifié — même une fois la date d'origine passée. Il apparaît aussi, avec
la mention « Reporté », dans la fiche de l'équipe sur `/equipes`, et sur la
page d'accueil (bandeau « Prochaine journée ») seulement s'il a une nouvelle
date proche.

**Quand la fédération publie la nouvelle date**, il n'y a rien à faire : le
site détecte que le match est réapparu dans son calendrier à une autre date,
ignore l'entrée devenue inutile et affiche le match normalement. Vous pouvez
supprimer l'entrée pour ranger la liste, mais ce n'est jamais nécessaire.
Une entrée sans nouvelle date est aussi ignorée automatiquement à la fin de
la saison.

**Le match apparaît deux fois sur `/agenda` ?** Cela veut dire que le site
n'a pas retrouvé le match dans le calendrier de la fédération — presque
toujours une faute dans **Adversaire**, ou un **Le HBI recevait** à l'envers.
Corrigez l'entrée : le doublon disparaît. (Le site préfère afficher un doublon
visible plutôt que de faire disparaître un match par erreur.)

**Limites.** Le derby entre deux équipes du club n'est pas pris en charge.
Et les personnes abonnées directement au calendrier de la fédération (boutons
« S'abonner ») ne verront pas la mention « Reporté » : ce calendrier n'est pas
le nôtre.

## Ajouter le résultat d'un match

**En temps normal, il n'y a rien à faire.** Le site récupère tout seul les
feuilles de match des équipes dont le calendrier FFHandball est renseigné
dans leur fiche (champ « Calendriers de compétition ») : chaque nuit à 6h,
et aussi le samedi vers 23h et le dimanche vers 22h pour les matchs du
week-end. Le résultat, le graphique d'évolution du score et les
statistiques apparaissent seuls, dès que la fédération a publié la feuille
(en général quelques heures après le match).

Quelques cas particuliers, gérés automatiquement :

- **Forfait** : le résultat est créé seul si la fédération indique
  clairement quelle équipe a déclaré forfait ; sinon, le bandeau le signale
  et c'est à vous de saisir le résultat (voir « En secours » plus bas).
- **Match reporté ou pas encore joué** : rien ne se passe tant que la
  fédération n'affiche pas de score, sans aucune alerte.
- **Feuille jamais publiée** : si le score est affiché mais que la feuille
  reste introuvable 21 jours après, le bandeau vous demande de la déposer à
  la main (étapes ci-dessous).
- **Loisirs et tournois ETF** : jamais récupérés automatiquement.

**Le dépôt manuel reste possible en secours** : pour un match absent des
calendriers (certaines coupes, finalités, matchs amicaux), ou quand le
bandeau le demande. Tout le reste (résultat, graphique d'évolution du
score, statistiques) est ajouté seul à partir du PDF déposé.

### 1. Récupérer le PDF sur le site de la FFHandball

1. Sur le site de la FFHandball (celui utilisé pour le calendrier et le
   classement — pour les équipes concernées, accessible depuis le bouton
   « Voir le classement » sur `/agenda`), ouvrez la page de la rencontre du
   HBI qui vient de se jouer.
2. Téléchargez la **feuille de match (PDF)** de cette rencontre — le bouton
   s'appelle en général « Feuille de match » ou une icône PDF à côté du
   score.
3. Enregistrez le fichier sur votre ordinateur ou votre téléphone (son nom
   n'a pas d'importance, ex. `VAGEXGV.pdf`).

### 2. Le déposer sur le site

1. Connectez-vous sur `/admin` (voir "Se connecter" en haut de ce guide) et
   cliquez sur **Feuilles de match**.
2. Cliquez sur **Nouvelle feuille de match**, puis glissez-déposez le PDF
   téléchargé à l'étape précédente dans le champ **« Feuille de match
   (PDF) »**.
3. **Enregistrer**. C'est tout : pas de score à recopier, pas d'équipe à
   choisir, le site s'en charge.

### 3. Le résultat apparaît sur le site

Le dépôt du PDF déclenche une reconstruction automatique du site, comme
pour n'importe quel autre changement (voir "Publication" plus bas) —
**comptez quelques minutes**. Une fois terminé, le match apparaît dans le
bloc **Résultats** (replié par défaut, à dérouler) de la fiche de l'équipe
concernée sur `/equipes`, avec le graphique d'évolution du score, les
statistiques d'équipe et les meilleur·e·s buteur·se·s.

**La feuille disparaît ensuite d'elle-même de « Feuilles de match ».**
C'est normal : le PDF contient les numéros de licence de tou·te·s les
joueur·se·s, le site n'en garde que le résultat (visible et corrigeable
dans la rubrique **Résultats**) et supprime le PDF. Pour corriger un
résultat, c'est donc dans **Résultats** qu'il faut aller ; pour remplacer
une feuille erronée, déposez simplement la bonne : elle remplace
l'ancienne.

Si le match n'apparaît toujours pas après une dizaine de minutes, il est
possible que le PDF n'ait pas pu être lu automatiquement (feuille
scannée au lieu d'un export du site FFHandball, format inhabituel...) :
un bandeau apparaît alors en haut de `/equipes` pour le signaler
clairement, avec le nom du fichier concerné. Dans ce cas, la feuille reste
dans « Feuilles de match » : supprimez-la une fois le problème réglé (ou
déposez-en une autre).

**Seuls les matchs de la saison en cours (septembre à juin) apparaissent
dans le bloc Résultats.** C'est volontaire : l'effectif d'une équipe change
d'une saison à l'autre, un ancien résultat n'a plus le même sens. Les
saisons précédentes ne sont pas perdues : elles restent consultables juste
en dessous, dans un second bloc replié **« Saisons précédentes »**.

**En secours**, si vous n'avez pas pu récupérer la feuille de match, vous
pouvez saisir un résultat à la main : rubrique **Résultats** → **Nouveau
résultat**, en renseignant l'équipe, la date, l'adversaire et le score
(pas de graphique ni de statistiques détaillées dans ce cas, faute de
feuille de match à analyser).

**Si plusieurs équipes du club sont engagées dans la même catégorie**
(actuellement les Seniors masculins), un badge « Équipe 1 »/« Équipe 2 »
s'affiche automatiquement sur chaque résultat pour les distinguer. Pour un
résultat saisi à la main dans ce cas, renseignez le champ **« Numéro
d'équipe »** (1, 2...) ; laissez-le vide pour toute autre équipe.

### Un match perdu par forfait

Un forfait (le HBI ou l'adversaire ne s'est pas présenté) ne donne lieu à
aucune feuille de match : il faut le saisir à la main, mais sans score ni
statistiques puisque le match n'a pas eu lieu.

1. Repérez la date et l'adversaire exacts de ce match sur `/agenda` (il y
   figurait avant d'être déclaré forfait) — ça évite de les ressaisir de
   mémoire.
2. Rubrique **Résultats** → **Nouveau résultat**. Renseignez l'équipe, la
   date et l'adversaire comme d'habitude.
3. Dans le champ **« Forfait »**, indiquez qui a déclaré forfait (le
   Handball Islois, ou l'adversaire).
4. Laissez les champs de score vides.
5. **Enregistrer**. Le match apparaît dans la liste des résultats à sa
   date, avec une mention « Forfait » claire à la place du score — compté
   comme une défaite ou une victoire selon le camp qui a déclaré forfait.

*Note technique (pour la personne qui gère le site) : les statistiques
individuelles des joueur·se·s sont affichées en nominatif ou pseudonymisées
selon l'équipe (champ `affichageStats` dans `src/content/equipes/`,
volontairement absent de l'interface `/admin` vu l'enjeu de confidentialité
pour les catégories jeunes) — voir CLAUDE.md et le code pour le détail des
règles.*

## Changement de saison

La saison de handball va de septembre à juin. Chaque année, entre la fin
d'une saison et la rentrée de septembre, quelques gestes sont à faire côté
site. Rien de tout ça n'est urgent le jour même : les calendriers sortent
progressivement au fil de l'automne, catégorie par catégorie, et le site
reste propre entre-temps (voir "Pendant l'été" plus bas).

### Ce qui se met à jour tout seul, sans rien faire

- **Les résultats de la saison écoulée passent en archive automatiquement.**
  Dès le 1er juillet, le bloc « Résultats » de chaque équipe sur `/equipes`
  bascule tout seul dans « Saisons précédentes ». Rien à faire.
- **Le sous-titre de la page Équipes** (« ... pour la saison XXXX-XXXX »)
  se met aussi à jour tout seul au 1er juillet.
- **Une équipe qui n'a pas changé** (même catégorie, mêmes horaires) n'a
  besoin d'aucune intervention avant la reprise.

### Ce qu'il faut faire, dans l'ordre

1. **Vérifier les horaires, encadrant(s) et tarifs de chaque équipe** dès
   qu'ils sont connus pour la nouvelle saison (voir "Modifier une équipe").
   Rien de particulier : les champs restent les mêmes d'une saison à
   l'autre.

2. **Créer une fiche pour chaque nouvelle catégorie** (ex. une U16 qui
   n'existait pas la saison précédente) — voir "Créer une nouvelle équipe"
   ci-dessus. Pensez à bien renseigner **Catégorie d'âge** et **Genre** pour
   que les feuilles de match de cette nouvelle équipe se rattachent toutes
   seules dès la première déposée.

3. **Archiver les équipes qui s'arrêtent** (catégorie non reconduite,
   équipe dissoute...) — voir "Archiver une équipe qui s'arrête" ci-dessus.
   Ne les supprimez jamais.

4. **Une catégorie qui change de forme** (ex. un U13 mixte qui devient deux
   équipes, U13 féminines et U13 masculins — déjà vu au club) se traite comme
   une combinaison des deux gestes précédents : archivez l'ancienne fiche
   « U13 mixtes », et créez deux nouvelles fiches « U13 féminines » et « U13
   masculins » avec leurs propres identifiants techniques. Les résultats
   déjà enregistrés sous l'ancienne équipe restent attachés à elle et
   consultables dans ses archives ; seuls les résultats à partir de la
   nouvelle saison iront sur les nouvelles fiches.

5. **Mettre à jour le calendrier de chaque équipe dès qu'il est publié par
   la fédération** — voir "Ajouter ou changer le calendrier d'une équipe"
   ci-dessus. Les calendriers sortent catégorie par catégorie au fil de
   l'automne : pas besoin d'attendre que tous soient prêts, mettez à jour au
   fur et à mesure. Tant qu'une équipe n'a pas encore son nouveau calendrier,
   elle n'apparaît simplement pas dans l'agenda (ou garde l'ancien s'il
   fonctionne encore) — jamais d'erreur ni de bloc vide.

6. **Pour une catégorie qui a plusieurs équipes du club engagées dans des
   compétitions différentes** (ex. U15 masculins Excellence et
   Départemental) : revérifiez le champ **Libellé** de CHAQUE calendrier
   concerné une fois les nouveaux calendriers en place. Ce champ sert aussi
   de mot-clé pour rattacher automatiquement les feuilles de match à la
   bonne équipe (voir son aide dans le CMS) — mais le nom des compétitions
   change chaque saison (« Excellence » peut devenir « Région »,
   « Départemental » devenir « Interdépartemental »...), donc un libellé qui
   fonctionnait l'an dernier peut ne plus correspondre à rien cette saison.
   Deux pièges à vérifier :
   - **Chaque calendrier concerné doit avoir SON PROPRE libellé rempli** —
     s'il n'y en a qu'un seul de rempli sur les deux (ou plus), la
     distinction ne fonctionne pour AUCUNE des deux équipes, silencieusement
     (déjà arrivé : 16 résultats U15 masculins sont restés sans distinction
     tout un été sans qu'aucune alerte ne le signale, avant qu'un second
     libellé soit ajouté fin septembre 2026). Si ce piège se reproduit,
     `/import-erreurs` le signale maintenant directement sur la fiche
     équipe concernée — plus besoin d'attendre de le remarquer par hasard.
   - **Le mot choisi doit apparaître tel quel** (accents/majuscules ignorés,
     mais pas les espaces) **dans le texte de la compétition sur les
     feuilles de match de la nouvelle saison** — vérifiez sur une première
     feuille déposée si possible, plutôt que de réutiliser le mot de l'an
     dernier sans le revérifier.

### Pendant l'été (aucun match, calendriers pas encore publiés)

Le site n'a besoin d'aucune intervention pendant la trêve : sans match à
venir, `/agenda` affiche simplement « Aucun match ni événement à venir pour le moment »
et le bandeau de la page d'accueil (« Prochaine journée ») ne s'affiche pas
du tout. Aucun message d'erreur, aucun bloc vide disgracieux. Vous pouvez
donc traiter les points ci-dessus à votre rythme au fil de l'été et de
l'automne.

### Ce qui reste technique (à transmettre à la personne qui gère le site)

Tout le changement de saison se fait maintenant depuis `/admin`. Un seul cas
reste hors de portée du CMS et demande de contacter la personne qui gère le
site techniquement :

- **Un texte figé dans le code** qui citerait une saison ou une catégorie en
  dur ailleurs que dans les fiches équipes (rare : à ce jour, tout le texte
  visible du site dépend soit du contenu du CMS, soit est calculé
  automatiquement depuis la date).

## Publier un article dans « Vie du club »

1. Cliquez sur **Vie du club**, puis sur **Nouvel article** (ou un article
   existant pour le modifier).
2. Remplissez le titre, la date, la photo de couverture et un court
   extrait.
3. Écrivez le texte de l'article dans le champ **Contenu**. Vous pouvez
   ajouter des photos dans le texte avec le bouton image de la barre
   d'outils.
4. Dans **« Identifiant technique de l'adresse »**, choisissez un texte
   court en minuscules avec des tirets (ex : `tournoi-de-noel`). Ne le
   modifiez plus une fois l'article publié et partagé.
5. **Enregistrer** : le changement part directement en ligne (voir
   "Publication" ci-dessous).

## Ajouter un partenaire

Les partenaires défilent dans le bandeau « Ils soutiennent le HBI » au-dessus
du pied de page de **toutes** les pages, et sont tous listés sur la page
**/partenaires** (par ordre alphabétique, automatiquement : il n'y a rien à
classer).

1. Cliquez sur **Partenaires** puis **Nouveau partenaire**.
2. Renseignez le **nom** et déposez le **logo**.
   - Format conseillé : **PNG à fond transparent** ou **SVG**, d'au moins
     **600 px de large**. Évitez une photo de carte de visite ou une capture
     d'écran : le logo sera flou ou entouré d'un cadre.
   - Le site ajuste tout seul la taille d'affichage (un logo très large et un
     logo carré paraissent de taille équivalente) : inutile de les retoucher.
3. **Site web** (facultatif) : si le partenaire en a un, le logo y renvoie.
4. **Post Instagram du club** (facultatif) : l'adresse du post qui présente le
   partenaire (`https://www.instagram.com/p/…`). Elle sert de lien de repli
   quand il n'y a pas de site web. Sans site ni post, le logo s'affiche sans
   lien.
5. **Partenaire actif** : laissez coché pour l'afficher. En fin de saison,
   **décochez** la case pour masquer un ancien partenaire sans le supprimer
   (vous pourrez le réactiver l'an prochain).
6. **Enregistrer** : le changement part directement en ligne (voir
   "Publication" ci-dessous).

## Publication

Cliquer sur **Enregistrer** publie directement le changement sur le site en
ligne (quelques minutes pour que le site se reconstruise) — il n'y a pas
d'étape de relecture intermédiaire. C'est un choix assumé tant que seules
les deux administratrices ont accès au CMS ; réfléchissez avant de cliquer.

*Note technique (pour la personne qui gère le site) : si l'accès au CMS est
un jour élargi à des bénévoles non techniques, réactiver la relecture avant
publication en ajoutant `publish_mode: editorial_workflow` dans
`public/admin/config.yml` (juste avant `site_url`).*

## Donner accès à une nouvelle personne

L'accès à `/admin` passe par un compte GitHub ajouté comme collaborateur du
dépôt. Pour en ajouter un :

1. Allez sur `https://github.com/L1N3JUM0/hbi-site/settings/access`.
2. Cliquez sur **Add people**.
3. Entrez le nom d'utilisateur GitHub (ou l'e-mail) de la personne, puis
   validez l'invitation.
4. La personne doit accepter l'invitation reçue par e-mail/notification
   GitHub. Une fois acceptée, elle peut se connecter sur `/admin` avec son
   compte GitHub.

Pour retirer l'accès à quelqu'un, même page, à côté de son nom → **Remove**.
