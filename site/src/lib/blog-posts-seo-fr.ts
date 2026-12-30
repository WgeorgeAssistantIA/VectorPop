import type { BlogPost } from "./blog-posts";

// Articles FR du cluster "vectoriser une image" (calendrier SEO, voir memoire
// vectorpop-calendrier-seo-30-articles). Les liens internes s'ecrivent
// [ancre](/chemin) dans les textes ; blog.$slug.tsx les transforme en <Link>.
type Draft = Omit<BlogPost, "readingTime">;

export const seoFrDrafts: Draft[] = [
  {
    slug: "comment-vectoriser-une-image-guide-complet",
    title: "Comment vectoriser une image ? Guide complet pour obtenir un SVG propre",
    metaTitle:
      "Comment vectoriser une image : 4 méthodes comparées — VectorPop",
    description:
      "Vectoriser transforme des pixels en courbes éditables. Comparez 4 méthodes (Illustrator, Inkscape, outils en ligne, logiciel local), les réglages clés et les pièges à éviter.",
    date: "2026-10-01",
    author: "Équipe VectorPop",
    lang: "fr",
    content: [
      {
        type: "p",
        text: "Vectoriser une image consiste à convertir une image faite de pixels (PNG, JPG) en fichier vectoriel (SVG, PDF, EPS) décrit par des courbes et des formes mathématiques. Le résultat s'agrandit à l'infini sans perdre en netteté, s'imprime proprement sur n'importe quel support et reste modifiable couleur par couleur.",
      },
      {
        type: "p",
        text: "La question arrive toujours au même moment : un imprimeur, un brodeur ou un fabricant d'enseignes réclame « le fichier vectoriel » et vous n'avez qu'une image récupérée sur un site, dans un mail ou dans un vieux dossier. Ce guide explique ce que fait réellement la vectorisation, quelles images s'y prêtent, quelles méthodes existent et comment obtenir un SVG propre plutôt qu'un résultat plein de points inutiles.",
      },
      { type: "h2", text: "Que se passe-t-il quand on vectorise une image ?" },
      {
        type: "p",
        text: "Une image PNG ou JPG est une grille de pixels : chaque case a une position et une couleur, et il n'y en a qu'un nombre fixe. Quand vous agrandissez l'image, le logiciel ne crée aucun détail supplémentaire, il grossit les carrés ou floute entre eux. C'est la raison pour laquelle un logo agrandi devient flou ou en escalier. Si le sujet vous parle, nous l'avons détaillé dans l'article sur [le passage d'un logo PNG en SVG](/blog/convertir-logo-png-en-svg).",
      },
      {
        type: "p",
        text: "Un [fichier vectoriel](/blog/qu-est-ce-qu-un-fichier-vectoriel), lui, ne mémorise pas des pixels mais des instructions : tracer cette courbe, remplir cette forme de cette couleur. À l'agrandissement, ces instructions sont simplement recalculées à la nouvelle taille. Le même SVG reste net sur une carte de visite et sur une bâche de quatre mètres.",
      },
      {
        type: "p",
        text: "Vectoriser, ou « tracer », revient à reconstruire ces instructions à partir des pixels. Le logiciel repère les frontières entre zones de couleur, puis les redessine sous forme de courbes. Il faut bien comprendre que c'est une estimation, pas une récupération : le fichier d'origine n'existe plus, le logiciel devine à quoi il ressemblait. Plus l'image de départ est propre, plus la devinette est juste.",
      },
      {
        type: "p",
        text: "Un mot sur les formats de sortie, car ils prêtent à confusion. Le SVG est un format ouvert, lisible par les navigateurs web et par la plupart des logiciels de dessin ou de découpe. Le PDF vectoriel est très utilisé en imprimerie, et l'EPS reste demandé par quelques professionnels attachés à leurs habitudes. Ces trois formats ont un point commun : ils décrivent des tracés. À l'inverse, un PDF qui contient simplement une image collée n'est pas vectoriel, même si son extension le laisse croire.",
      },
      {
        type: "p",
        text: "Autre idée reçue : vectoriser n'améliore pas une image. Le tracé reproduit ce qu'il voit, y compris les défauts. Une lettre légèrement tordue dans le PNG sera tordue dans le SVG, un contour bruité restera bruité si vous ne le nettoyez pas. La vectorisation donne de la liberté de taille et de modification, pas de la qualité qui n'existait pas au départ. C'est pourquoi le travail de préparation compte autant que le tracé lui-même.",
      },
      { type: "h2", text: "Quelles images se vectorisent bien, et lesquelles non ?" },
      {
        type: "p",
        text: "La vectorisation automatique n'est pas magique, elle est excellente sur certains types d'images et décevante sur d'autres. Savoir de quel côté se trouve votre image évite de perdre une heure sur un réglage impossible.",
      },
      {
        type: "ul",
        items: [
          "Très bien : logos en aplats, icônes, pictogrammes, tampons, signatures, dessins au trait, illustrations simples, lettrages.",
          "Correctement : logos avec dégradés légers ou ombres discrètes, à condition d'autoriser davantage de couleurs au tracé.",
          "Mal : les photographies. Un tracé de photo donne un effet d'affiche et un fichier souvent bien plus lourd que l'original, sans intérêt pratique.",
        ],
      },
      {
        type: "p",
        text: "Le critère décisif est la qualité de la source. Un logo de 200 pixels de large, enregistré en JPG très compressé, contient des petits halos autour des lettres : le tracé les reproduira fidèlement, et vous obtiendrez des contours tremblants. Partez toujours de la version la plus grande et la plus nette que vous possédez, de préférence un PNG plutôt qu'un JPG, comme l'explique notre guide pour [convertir un JPG en SVG](/blog/convertir-jpg-en-svg).",
      },
      {
        type: "p",
        text: "Une dernière précaution concerne le fond. Un fond blanc n'est pas transparent : si vous le laissez, il sera tracé comme un grand rectangle blanc derrière votre logo. Supprimez-le avant ou pendant la vectorisation, surtout si le logo doit finir sur un support coloré.",
      },
      { type: "h2", text: "Les quatre méthodes pour vectoriser une image" },
      {
        type: "h3",
        text: "1. Inkscape, gratuit mais exigeant",
      },
      {
        type: "p",
        text: "Inkscape propose la fonction Chemin > Vectoriser le bitmap. Elle est gratuite, puissante et permet de régler seuils et nombre de passes. Le prix à payer est la prise en main : l'interface est dense, et il faut comprendre ce que font les modes de détection de contours avant d'obtenir un résultat propre. Pour un usage régulier et un peu de temps devant soi, c'est une très bonne option.",
      },
      {
        type: "h3",
        text: "2. Illustrator et sa « Vectorisation de l'image »",
      },
      {
        type: "p",
        text: "Adobe Illustrator intègre une fonction Image Trace avec des préréglages (logo, dessin au trait, photo). Le résultat est de qualité, mais il suppose un abonnement Creative Cloud, ce qui est disproportionné quand on a besoin de vectoriser un logo deux ou trois fois par an.",
      },
      {
        type: "h3",
        text: "3. Un convertisseur en ligne",
      },
      {
        type: "p",
        text: "Des dizaines de sites proposent de déposer un PNG ou un JPG et de récupérer un SVG en quelques secondes. C'est rapide et sans installation. En contrepartie, votre image part sur un serveur tiers, les réglages sont souvent limités et les résultats gratuits portent parfois des restrictions. Nous revenons sur ce point plus bas.",
      },
      {
        type: "h3",
        text: "4. Un logiciel local dédié",
      },
      {
        type: "p",
        text: "Un outil installé sur l'ordinateur traite l'image sans la transmettre à personne et fonctionne hors connexion. [VectorPop](/) appartient à cette catégorie : vous déposez un PNG ou un JPG, choisissez un preset (logo plat, logo détaillé, dessin au trait noir et blanc), l'aperçu se met à jour pendant que vous bougez les curseurs, puis vous exportez en SVG. Il existe pour Windows, Linux et [Android](/blog/vectorpop-disponible-sur-android).",
      },
      {
        type: "p",
        text: "Quelques situations concrètes aident à choisir. Pour un tampon ou une signature scannée, le mode noir et blanc donne le meilleur résultat : une seule couleur, des contours francs, un fichier léger. Pour un logo à trois couleurs, un preset en aplats suffit presque toujours. Pour un logo avec dégradé ou effet de relief, comptez davantage de couleurs et acceptez un fichier plus lourd. Dans tous les cas, mieux vaut tester deux ou trois réglages que de chercher d'emblée le réglage parfait.",
      },
      { type: "h2", text: "Les réglages qui font un SVG propre" },
      {
        type: "p",
        text: "Quel que soit l'outil, quatre réglages décident de la qualité. Les comprendre prend cinq minutes et évite l'essentiel des échecs.",
      },
      {
        type: "ul",
        items: [
          "Nombre de couleurs : trop peu, et les dégradés se transforment en bandes visibles ; trop, et le fichier se remplit de formes presque identiques.",
          "Débruitage : il gomme les petits défauts laissés par la compression JPG. Si votre tracé paraît « poussiéreux », augmentez-le.",
          "Lissage des angles : une valeur basse donne des courbes plus douces, une valeur haute conserve les angles francs, utile pour des lettres anguleuses.",
          "Détail minimal : il ignore les taches plus petites qu'une taille donnée, ce qui élimine les points parasites.",
        ],
      },
      {
        type: "p",
        text: "Le vrai gain de temps vient de la possibilité de voir le résultat avant d'exporter. Un outil qui oblige à enregistrer le fichier pour découvrir que le réglage était mauvais transforme deux minutes de travail en vingt. Un aperçu en temps réel permet d'ajuster, de comparer et de s'arrêter au bon moment, sans produire un SVG de 50 000 nœuds que personne ne pourra modifier.",
      },
      {
        type: "p",
        text: "Contrôlez enfin le résultat en zoomant à 400 % sur les lettres et les angles. Si les contours restent nets, que les aplats sont uniformes et que le nombre de formes est raisonnable, le SVG est prêt pour l'impression, la découpe ou la broderie. S'il ne l'est pas, un nouveau passage avec moins de couleurs règle la majorité des cas.",
      },
      {
        type: "p",
        text: "Un dernier critère mérite d'être pesé : la fréquence. Un graphiste qui vectorise tous les jours rentabilisera un abonnement ou une formation à Illustrator. Un artisan, un commerçant, un organisateur d'événements ou un auto-entrepreneur qui a besoin d'un logo vectoriel une ou deux fois par an a davantage intérêt à un outil simple, rapide à apprendre et payé une fois. C'est ce raisonnement, plus que la technique, qui oriente le bon choix.",
      },
      { type: "h2", text: "Vectorisation en ligne ou en local : que choisir ?" },
      {
        type: "p",
        text: "Pour une image sans importance, un convertisseur en ligne fait très bien l'affaire. La question se pose autrement pour le logo d'un client, une marque non encore dévoilée ou un visuel confidentiel : vous l'envoyez sur un serveur dont vous ne maîtrisez ni la localisation, ni la durée de conservation, ni les conditions d'usage. Beaucoup de professionnels préfèrent éviter cette conversation avec leurs clients.",
      },
      {
        type: "p",
        text: "Le traitement local supprime le problème à la racine : l'image ne quitte pas votre ordinateur. Il apporte aussi un confort concret, puisqu'il fonctionne sans connexion et sans file d'attente. Côté coût, le modèle diffère aussi : les services en ligne fonctionnent souvent à l'abonnement mensuel, alors que beaucoup de besoins de vectorisation sont ponctuels. VectorPop est gratuit pour démarrer, avec 5 exports SVG inclus, puis la version Pro coûte 39 € en paiement unique, sans abonnement.",
      },
      {
        type: "p",
        text: "Si votre résultat vectorisé présente des zones abîmées, un autre outil de la gamme, [VectoFix](/vectofix), répare localement les tracés qui ont perdu du détail. Et si votre vectorisation sert à l'impression, notre article sur [les raisons pour lesquelles les imprimeurs exigent du vectoriel](/blog/pourquoi-imprimeurs-demandent-fichier-vectoriel) précise les formats à fournir.",
      },
      {
        type: "p",
        text: "Pour résumer la logique de décision : vérifiez d'abord que votre image est un logo ou un dessin simple, cherchez la meilleure source, supprimez le fond, tracez avec peu de couleurs, contrôlez en zoomant, puis testez le fichier dans le logiciel final (imprimeur, découpe, site web). Cette routine de cinq étapes fonctionne avec n'importe quel outil.",
      },
      { type: "h2", text: "Conclusion : par où commencer ?" },
      {
        type: "p",
        text: "Vectoriser une image revient à reconstruire des courbes à partir de pixels, avec un très bon résultat sur les logos, icônes et dessins simples, et un intérêt limité sur les photos. Partez de la meilleure source possible, retirez le fond, limitez le nombre de couleurs, vérifiez en zoomant, et choisissez un outil adapté à votre fréquence d'usage : Inkscape si vous avez du temps, un abonnement Adobe si vous en avez déjà un, un outil local si vous voulez simplement un SVG propre sans envoyer votre fichier en ligne.",
      },
      {
        type: "p",
        text: "Vous avez un logo à convertir maintenant ? [Essayez VectorPop gratuitement](/) : les 5 premiers exports SVG sont inclus et tout se passe sur votre machine.",
      },
      { type: "p", text: "Vous hésitez encore entre un service web et un logiciel ? Notre comparatif [en ligne ou hors ligne sur ordinateur](/blog/vectoriser-en-ligne-ou-sur-ordinateur) passe en revue les critères, cas par cas." },
      { type: "p", text: "Pour aller plus loin : toute la conversion en cinq étapes ordonnées, avec des mesures sur quatre types d'image, est dans [PNG vers SVG : la méthode complète](/blog/png-vers-svg-methode-complete)." },
    ],
    faq: [
      {
        q: "Que signifie vectoriser une image ?",
        a: "C'est convertir une image en pixels, comme un PNG ou un JPG, en un fichier vectoriel décrit par des courbes et des formes, qui peut être agrandi à n'importe quelle taille sans perdre en netteté.",
      },
      {
        q: "Toutes les images peuvent-elles être vectorisées ?",
        a: "Pas aussi bien les unes que les autres. Les logos, icônes et illustrations simples en aplats donnent des résultats propres. Les photos et les images pleines de dégradés sont plus difficiles, et le résultat est une approximation plutôt qu'une copie exacte.",
      },
      {
        q: "Vaut-il mieux vectoriser en ligne ou sur son ordinateur ?",
        a: "Les outils en ligne sont rapides pour un travail ponctuel. Un outil installé sur votre ordinateur traite l'image sans l'envoyer à personne et fonctionne hors ligne, ce qui compte pour des logos de clients et des fichiers confidentiels.",
      },
      {
        q: "Quels réglages comptent le plus pour un SVG propre ?",
        a: "Le type de préréglage (logo en aplats ou image détaillée), le nombre de couleurs et le filtrage des petites taches. Un aperçu en direct permet de vérifier le résultat avant d'exporter.",
      },
      {
        q: "VectorPop est-il gratuit ?",
        a: "Vous pouvez l'essayer gratuitement : les 5 premiers exports SVG sont inclus sur les installations récentes et tout est traité sur votre propre machine. La version Pro est un paiement unique de 39 €.",
      },
    ],
  },
  {
    slug: "convertir-jpg-en-svg",
    title: "Comment convertir un JPG en SVG sans perdre en qualité ?",
    metaTitle:
      "Convertir un JPG en SVG : pas à pas, résultat propre — VectorPop",
    description:
      "La compression JPG ajoute du bruit qui abîme le tracé. Réduisez les artefacts, choisissez le bon préréglage et obtenez un SVG propre (ce qui marche, et les limites).",
    date: "2026-10-01",
    author: "Équipe VectorPop",
    lang: "fr",
    content: [
      {
        type: "p",
        text: "Convertir un JPG en SVG signifie transformer une image faite de pixels compressés en fichier vectoriel composé de courbes. La conversion est possible et donne d'excellents résultats sur les logos, icônes et dessins simples, à condition de compenser un défaut propre au JPG : la compression qui abîme les contours.",
      },
      {
        type: "p",
        text: "Dans la pratique, le JPG est souvent le seul fichier disponible : un logo reçu par mail, enregistré depuis un site, photographié sur un document. Le convertir en SVG demande un peu de méthode. Cet article explique pourquoi le JPG pose problème, comment le préparer, quels réglages adopter et comment vérifier que le résultat est exploitable pour l'impression ou la découpe.",
      },
      { type: "h2", text: "Quels JPG peuvent donner un SVG utilisable ?" },
      {
        type: "p",
        text: "Tous les JPG peuvent être convertis, mais tous ne donnent pas un SVG utilisable. Les logos, les icônes et les dessins en aplats sont de bons candidats. Les photos, non. Pour donner des chiffres, nous avons passé un dessin de cinq couleurs et trois photos dans le moteur de VectorPop.",
      },
      { type: "h3", text: "Peut-on convertir un JPG multicolore en formes SVG séparées ?" },
      {
        type: "p",
        text: "Oui, si les couleurs sont en aplats. Notre dessin de test, de 800 pixels, avait cinq couleurs ; une fois enregistré en JPG, il contenait 13 993 nuances différentes, à cause des bords lissés et de la compression. Avec le préréglage « Logo couleur détaillé », le SVG contient cinq formes, une par couleur. Avec « Logo plat (couleur) », la même image donne 16 formes en 9 couleurs. Essayez les deux et comparez les aperçus.",
      },
      {
        type: "p",
        text: "Un point à connaître avant la découpe : ces formes sont des objets séparés, mais elles sont empilées, et non emboîtées comme un puzzle. Dans notre test, le fond blanc couvre toute l'image et le disque bleu continue sous les autres couleurs. Pour un écran ou une impression, cela ne pose pas de problème. Pour du vinyle en plusieurs couches, il faudra peut-être évider les couleurs du dessous dans Inkscape, comme expliqué dans [nettoyer un vecteur avant la découpe vinyle](/vectofix/blog/nettoyer-un-vecteur-avant-la-decoupe-vinyle).",
      },
      { type: "h3", text: "Peut-on convertir une photo JPG en SVG détaillé ?" },
      {
        type: "p",
        text: "Techniquement oui, mais le résultat est une image stylisée, faite de taches de couleur, et le fichier est lourd. Nos trois photos, réduites à 1 000 pixels au maximum, ont donné des SVG environ 10 à 16 fois plus lourds que le JPG. L'une d'elles est passée de 67 Ko à 1 072 Ko, avec 1 185 formes. Gardez le JPG si vous voulez une photo fidèle ; ne la vectorisez que pour un effet d'affiche, ou détourez d'abord une silhouette.",
      },
      { type: "h2", text: "Pourquoi le JPG est-il plus difficile à vectoriser qu'un PNG ?" },
      {
        type: "p",
        text: "Le format JPG compresse l'image en supprimant des informations jugées peu visibles. Cette compression s'appelle « avec perte » : à chaque enregistrement, elle laisse de petits défauts, des halos et des variations de couleur autour des contours, appelés artefacts. À l'œil, sur un écran, on ne les voit presque pas. Un logiciel de tracé, lui, les voit très bien.",
      },
      {
        type: "p",
        text: "Pour un logo en aplats, par exemple une lettre rouge sur fond blanc, le JPG contient en réalité des dizaines de nuances de rouge et de rose autour de la lettre. Un tracé naïf fera de chacune de ces nuances une forme distincte : vous obtiendrez un SVG lourd, aux contours tremblants, avec des centaines de petits fragments invisibles à l'œil mais pénibles à modifier.",
      },
      {
        type: "p",
        text: "Le PNG, lui, est sans perte : ses contours sont francs, ses couleurs exactes. Si vous avez le choix entre un PNG et un JPG du même logo, prenez le PNG. Pour une comparaison détaillée des deux formats et de leurs usages, notre article sur [SVG ou PNG](/blog/svg-vs-png-lequel-choisir) pose les bases. Et si vous n'avez qu'un PNG, le guide pour [convertir un logo PNG en SVG](/blog/convertir-logo-png-en-svg) s'applique directement.",
      },
      { type: "h2", text: "Préparer le JPG avant de le convertir" },
      {
        type: "p",
        text: "Une bonne partie du résultat se joue avant le tracé. Chaque minute passée à améliorer la source économise plusieurs minutes de retouche ensuite.",
      },
      {
        type: "ul",
        items: [
          "Cherchez la plus grande version : un fichier de 2 000 pixels de large donne un tracé bien plus propre qu'un fichier de 300 pixels agrandi.",
          "Ne ré-enregistrez pas le JPG : chaque enregistrement ajoute de la compression. Travaillez sur une copie de l'original.",
          "Recadrez serré : retirez les marges inutiles, mais gardez un petit espace autour du logo pour ne pas couper les contours.",
          "Évitez les captures d'écran de captures : une image déjà redimensionnée plusieurs fois a perdu ses contours nets.",
        ],
      },
      {
        type: "p",
        text: "Si le logo a un fond uni, notez sa couleur. Dans la plupart des cas, vous voudrez le supprimer pour que le SVG ait un fond transparent, sinon le fond sera tracé comme une forme à part entière. Un détourage automatique ou un réglage dédié le fait en un clic.",
      },
      {
        type: "p",
        text: "Il arrive qu'aucune version meilleure n'existe. Dans ce cas, deux solutions de dépannage : agrandir légèrement l'image avec un lissage avant le tracé, ce qui donne au logiciel davantage de points de référence, ou repasser sur les lettres les plus abîmées après vectorisation. Aucune n'est idéale, mais elles valent mieux qu'un tracé direct d'une image minuscule. Gardez à l'esprit qu'un logo vectorisé à partir d'une très mauvaise source reste une approximation : relisez soigneusement les lettres et les chiffres, qui sont les premiers à se déformer.",
      },
      {
        type: "p",
        text: "Vérifiez aussi la cohérence des angles. Sur un JPG compressé, les coins d'un carré ou d'un E majuscule ont tendance à s'arrondir. Si votre logo comporte des angles francs, réglez le lissage des angles vers une valeur plus haute, et contrôlez en zoomant que les coins restent nets. Un coin arrondi par erreur se remarque immédiatement une fois imprimé en grand.",
      },
      { type: "h2", text: "Les réglages qui compensent la compression" },
      {
        type: "p",
        text: "Face à un JPG, trois réglages font la différence, et ils se comprennent mieux avec un exemple. Imaginons un logo bleu et blanc, de 600 pixels, avec des halos de compression autour des lettres.",
      },
      {
        type: "h3",
        text: "Le débruitage",
      },
      {
        type: "p",
        text: "Il lisse les petites variations avant le tracé. C'est le réglage le plus important pour un JPG : augmentez-le jusqu'à ce que les halos disparaissent, sans aller jusqu'à arrondir les angles des lettres. Si le tracé paraît « poussiéreux », ce curseur est le premier levier.",
      },
      {
        type: "h3",
        text: "Le nombre de couleurs",
      },
      {
        type: "p",
        text: "Pour un logo à deux couleurs, limiter le tracé à deux ou trois couleurs fusionne toutes les nuances parasites. À l'inverse, un logo avec un dégradé demande davantage de couleurs, sinon le dégradé se découpe en bandes. L'astuce consiste à partir bas et à monter progressivement en surveillant l'aperçu.",
      },
      {
        type: "h3",
        text: "Le détail minimal",
      },
      {
        type: "p",
        text: "Ce réglage ignore les taches inférieures à une certaine taille. Il supprime les petits points isolés que la compression a semés autour du motif, et il allège sensiblement le fichier final. Un SVG propre d'un logo simple pèse en général quelques kilo-octets ; s'il en pèse plusieurs centaines, c'est qu'il contient des fragments inutiles.",
      },
      {
        type: "p",
        text: "Un exemple chiffré illustre l'enjeu. Un logo de deux couleurs, enregistré en JPG de qualité moyenne, peut contenir plus de deux cents nuances différentes une fois analysé pixel par pixel. Sans débruitage, un tracé fidèle produira autant de formes que de nuances ; avec un débruitage et un nombre de couleurs bien réglés, le même logo se réduit à deux ou trois formes principales. Le fichier passe alors de plusieurs centaines de kilo-octets à quelques kilo-octets, et il redevient modifiable.",
      },
      {
        type: "p",
        text: "Retenez aussi que ces réglages dépendent de l'image. Il n'existe pas de valeur universelle : un logo fin et anguleux supporte mal un débruitage fort, qui arrondit les pointes, alors qu'un logo aux formes rondes l'accepte volontiers. C'est la raison pour laquelle l'aperçu en direct est précieux : vous voyez immédiatement l'effet de chaque curseur sur vos propres lettres.",
      },
      {
        type: "p",
        text: "Pourquoi ne pas simplement renommer le fichier en .svg ? Parce qu'un SVG n'est pas un JPG déguisé : changer l'extension ne change pas le contenu. Certains convertisseurs gratuits se contentent d'ailleurs d'insérer le JPG dans une enveloppe SVG : le fichier s'ouvre bien, mais l'image reste faite de pixels et redevient floue à l'agrandissement. Un vrai SVG vectoriel se reconnaît à son poids modeste et au fait qu'on peut sélectionner chaque forme séparément dans un logiciel de dessin.",
      },
      { type: "h2", text: "Convertir un JPG en SVG : la méthode pas à pas" },
      {
        type: "p",
        text: "Voici la démarche applicable avec n'importe quel outil de vectorisation, qu'il s'agisse d'Inkscape, d'Illustrator ou d'un logiciel dédié.",
      },
      {
        type: "ul",
        items: [
          "1. Ouvrez la plus grande version du JPG et choisissez le preset adapté : logo plat, logo détaillé ou dessin au trait.",
          "2. Activez la suppression du fond si le logo doit être transparent.",
          "3. Réglez le débruitage et le nombre de couleurs en regardant l'aperçu, pas en devinant.",
          "4. Zoomez à 400 % sur les lettres et les angles pour vérifier les contours.",
          "5. Exportez en SVG, puis ouvrez le fichier dans un navigateur pour confirmer qu'il s'affiche correctement.",
        ],
      },
      {
        type: "p",
        text: "Dans [VectorPop](/), cette démarche tient en quelques gestes : vous déposez le JPG, choisissez un preset, l'aperçu se met à jour en direct et vous exportez en SVG. Tout le traitement a lieu sur votre ordinateur, ce qui compte quand le logo appartient à un client. Le détail du fonctionnement général est décrit dans notre [guide pour vectoriser une image](/blog/comment-vectoriser-une-image-guide-complet).",
      },
      {
        type: "p",
        text: "Pour vérifier rapidement si votre JPG est un bon candidat, posez-vous trois questions. Les couleurs sont-elles en aplats plutôt qu'en dégradés continus ? Les contours sont-ils nets quand vous zoomez ? Le motif tient-il en une poignée de couleurs ? Si vous répondez oui trois fois, la vectorisation donnera un résultat propre. Si vous répondez non, cherchez une meilleure source ou envisagez de redessiner l'élément.",
      },
      {
        type: "p",
        text: "Dans le cas particulier d'un logo photographié ou scanné, comme une enseigne ou un document papier, redressez et recadrez d'abord l'image, augmentez le contraste, puis vectorisez en mode noir et blanc ou à deux ou trois couleurs. Ces étapes préparatoires ont plus d'effet sur la qualité du résultat que n'importe quel réglage du tracé.",
      },
      { type: "h2", text: "JPG de photo, JPG de logo : ne pas confondre" },
      {
        type: "p",
        text: "Un JPG peut contenir un logo, mais aussi une photographie. Les deux cas n'ont rien à voir. Un logo se vectorise bien parce qu'il est constitué de zones de couleur nettes. Une photo contient des milliers de nuances continues : la vectoriser produit un effet d'affiche, un fichier souvent plusieurs fois plus lourd que le JPG d'origine et, la plupart du temps, aucun bénéfice pratique.",
      },
      {
        type: "p",
        text: "Si votre but est d'imprimer une photo en grand, la bonne réponse n'est pas la vectorisation mais une image source en haute résolution. Si votre but est d'extraire un motif d'une photo, par exemple la silhouette d'un objet, détourez d'abord puis vectorisez la silhouette seule, qui redevient une forme simple.",
      },
      {
        type: "p",
        text: "Une fois le SVG obtenu, deux contrôles évitent les mauvaises surprises : vérifiez le nombre de formes (un logo simple n'en demande que quelques dizaines) et testez le fichier dans le logiciel de votre imprimeur ou de votre machine de découpe. Pour les cas où un tracé a perdu des détails, [VectoFix](/vectofix) permet de les réparer localement.",
      },
      {
        type: "p",
        text: "Une dernière précision sur les usages. Un SVG tiré d'un JPG se glisse sans difficulté dans un site web, un document, un logiciel de découpe ou un devis. Il reste léger, adaptatif et recolorable en changeant une valeur. C'est ce qui justifie l'effort initial : une fois le fichier propre obtenu, vous n'avez plus à vous soucier de la taille ni de la résolution, quel que soit le support.",
      },
      {
        type: "p",
        text: "Pour les usages en ligne, pensez aussi au poids : un SVG propre est léger, s'affiche net sur les écrans haute densité et peut être recoloré en une ligne de code. C'est un bon format pour le logo de votre site, à condition qu'il ne contienne pas des milliers de formes issues d'un tracé mal réglé.",
      },
      { type: "h2", text: "Conclusion : un JPG propre vaut mieux qu'un réglage miracle" },
      {
        type: "p",
        text: "Convertir un JPG en SVG fonctionne très bien pour les logos et dessins simples, à condition de partir de la meilleure source, de débruiter pour effacer les artefacts de compression, de limiter le nombre de couleurs et de vérifier le tracé en zoomant. Pour une photo, mieux vaut garder le raster.",
      },
      {
        type: "p",
        text: "Pour passer à l'action, [téléchargez VectorPop](/) : 5 exports SVG gratuits, un aperçu en temps réel et aucun fichier envoyé sur internet. Si votre imprimeur vous réclame un fichier précis, lisez aussi [pourquoi les imprimeurs exigent du vectoriel](/blog/pourquoi-imprimeurs-demandent-fichier-vectoriel).",
      },
      { type: "p", text: "Pour aller plus loin : toute la conversion en cinq étapes ordonnées, avec des mesures sur quatre types d'image, est dans [PNG vers SVG : la méthode complète](/blog/png-vers-svg-methode-complete)." },
    ],
    faq: [
      {
        q: "Pourquoi un JPG est-il plus difficile à vectoriser qu'un PNG ?",
        a: "La compression JPG ajoute des artefacts autour des bords et floute les couleurs. Un outil de vectorisation les traite comme de vraies formes : le résultat peut donc paraître bruité sans préparation de l'image ni ajustement des réglages.",
      },
      {
        q: "Peut-on convertir un JPG multicolore en formes SVG séparées ?",
        a: "Oui, quand les couleurs sont en aplats. Dans notre test, un dessin de cinq couleurs enregistré en JPG a donné cinq formes, une par couleur, avec le bon préréglage. Ces formes sont empilées : il faut parfois évider les couleurs du dessous avant une découpe vinyle.",
      },
      {
        q: "Peut-on convertir une photo enregistrée en JPG en SVG propre ?",
        a: "On peut la convertir, mais le résultat est une approximation faite de zones de couleur, pas une photographie. Un JPG de logo ou d'icône se convertit bien mieux qu'un JPG de photo.",
      },
      {
        q: "Convertir un JPG en SVG améliore-t-il sa qualité ?",
        a: "Non. La vectorisation trace ce qui est déjà dans l'image. Une source nette et en haute résolution donne un SVG propre, une source floue donne un SVG flou.",
      },
      {
        q: "Comment obtenir le meilleur résultat à partir d'un JPG ?",
        a: "Partez de la version la plus grande et la plus propre dont vous disposez, ajustez les réglages qui compensent la compression, et vérifiez l'aperçu avant d'exporter.",
      },
      {
        q: "Dois-je envoyer mon JPG sur un site ?",
        a: "Pas nécessairement. Un outil qui fonctionne sur votre ordinateur, comme VectorPop, convertit le fichier en local : l'image ne quitte jamais votre machine.",
      },
    ],
  },
  {
    slug: "pourquoi-imprimeurs-demandent-fichier-vectoriel",
    title: "Pourquoi les imprimeurs demandent-ils un fichier vectoriel ?",
    metaTitle:
      "Pourquoi l'imprimeur veut du vectoriel (et quoi envoyer) — VectorPop",
    description:
      "Votre imprimeur refuse votre PNG ? Sérigraphie, broderie et enseignes exigent du vectoriel. Voici pourquoi, quels formats envoyer (SVG, PDF, EPS) et comment en obtenir un depuis un logo en image.",
    date: "2026-10-01",
    author: "Équipe VectorPop",
    lang: "fr",
    content: [
      {
        type: "p",
        text: "Les imprimeurs demandent un fichier vectoriel parce qu'il s'adapte à n'importe quelle taille sans perdre en netteté, qu'il est compris directement par leurs machines (impression, découpe, gravure, broderie) et qu'il permet de maîtriser précisément les couleurs. Un PNG ou un JPG, composé de pixels, ne garantit rien de tout cela.",
      },
      {
        type: "p",
        text: "Si vous avez déjà reçu la réponse « merci de nous fournir le fichier vectoriel », vous avez sans doute eu l'impression qu'on compliquait une commande simple. Ce n'est pas le cas : c'est une contrainte technique, pas une exigence de principe. Voici ce qu'elle recouvre, selon le type de support, et comment la satisfaire rapidement quand on ne possède plus que l'image.",
      },
      { type: "h2", text: "La netteté : un logo doit supporter toutes les tailles" },
      {
        type: "p",
        text: "Un logo sert sur une carte de visite, puis sur un polo, puis sur une vitrophanie, puis sur une bâche. Une image composée de pixels a une résolution fixe : à 5 centimètres, elle est correcte, à 2 mètres elle est floue ou en escalier. C'est la raison profonde de la demande, que nous détaillons dans l'article sur [le passage d'un logo PNG en SVG](/blog/convertir-logo-png-en-svg).",
      },
      {
        type: "p",
        text: "Le [fichier vectoriel](/blog/qu-est-ce-qu-un-fichier-vectoriel) est décrit par des courbes : l'imprimeur le dimensionne à la taille finale, et les contours sont recalculés. Le même fichier sert donc pour toutes vos commandes, sans qu'il soit nécessaire de demander une version « grande taille » à chaque fois. Un seul fichier propre vous fait gagner des allers-retours pendant des années.",
      },
      {
        type: "p",
        text: "Il existe bien une parade, qui consiste à fournir un PNG de très haute résolution. Elle fonctionne pour des tailles modestes, mais elle alourdit les fichiers et ne règle rien pour un usage grand format ou pour les machines qui exigent des tracés. Pour comprendre en détail la différence entre les deux familles, voyez [SVG ou PNG](/blog/svg-vs-png-lequel-choisir).",
      },
      {
        type: "p",
        text: "Le sujet revient souvent chez les artisans et les petites entreprises, qui découvrent la contrainte au moment de la commande. Un logo créé sur un outil en ligne gratuit, un visuel généré par une IA ou une image récupérée sur un réseau social n'est presque jamais livré en vectoriel : ce sont des PNG ou des JPG. La demande du professionnel n'est donc pas un caprice, elle révèle simplement un décalage entre ce que l'on possède et ce que la machine sait lire.",
      },
      { type: "h2", text: "Les machines ont besoin de tracés, pas de pixels" },
      {
        type: "p",
        text: "Une partie des métiers ne travaille pas avec des images mais avec des trajectoires. Une machine de découpe vinyle suit un contour avec une lame ; un graveur laser suit un chemin ; une machine à broder convertit des formes en points. Aucune de ces machines ne sait suivre « un groupe de pixels ».",
      },
      {
        type: "ul",
        items: [
          "Découpe vinyle et enseignes : la lame suit directement les courbes du fichier. Sans tracé, il faut d'abord vectoriser.",
          "Gravure et découpe laser : le chemin vectoriel détermine la trajectoire du faisceau, avec des épaisseurs de trait maîtrisées.",
          "Broderie : les formes pleines deviennent des zones de points, les contours des lignes de piqûre. Un tracé propre limite les fils parasites.",
          "Marquage textile et sérigraphie : chaque couleur est une forme séparée qui devient un écran ou un film, d'où l'intérêt d'un nombre de couleurs limité.",
        ],
      },
      {
        type: "p",
        text: "Dans tous ces cas, si vous fournissez un PNG, le professionnel doit vectoriser lui-même. Il le fait parfois, mais il facture ce temps, et le résultat n'est pas toujours celui que vous auriez choisi. Mieux vaut arriver avec un fichier déjà propre.",
      },
      {
        type: "p",
        text: "Prenons un cas courant : une association commande des polos brodés avec son logo. Le brodeur reçoit un PNG de 400 pixels. Pour programmer la machine, il doit reconstruire le motif forme par forme, ce qui prend du temps et peut modifier les proportions. Avec un SVG propre, il charge le fichier, ajuste la taille et lance la conversion en points. Le délai raccourcit, le résultat est fidèle, et le devis est souvent plus bas.",
      },
      { type: "h2", text: "Couleurs et formats : le vectoriel évite les mauvaises surprises" },
      {
        type: "p",
        text: "Un fichier vectoriel contient des aplats de couleur définis, que l'imprimeur peut remplacer par une teinte précise du nuancier (un Pantone par exemple), alors qu'un PNG renferme des centaines de nuances approximatives. Pour la sérigraphie, la broderie ou le marquage, cette maîtrise évite qu'une même couleur de logo apparaisse légèrement différente d'un support à l'autre.",
      },
      {
        type: "p",
        text: "Côté formats, vous rencontrerez surtout trois sigles. Le SVG est le format ouvert, lisible par les navigateurs, Inkscape et la plupart des logiciels de découpe. Le PDF vectoriel est très répandu en imprimerie. L'EPS reste demandé par certains professionnels plus anciens. Le point commun est que ce sont des formats à tracés : si votre PDF contient simplement une image collée, il n'est pas vectoriel pour autant, c'est un piège fréquent.",
      },
      {
        type: "p",
        text: "Vérifiez toujours auprès de votre imprimeur le format exact attendu. Dans la majorité des cas, un SVG propre ou un PDF vectoriel convient. Notre article sur la [vectorisation d'une image](/blog/comment-vectoriser-une-image-guide-complet) décrit les formats d'export courants.",
      },
      {
        type: "p",
        text: "La question du fond mérite une mention. Beaucoup de logos fournis en PNG ont un fond blanc plein, qui deviendrait un rectangle imprimé si l'imprimeur le conservait. Un fichier vectoriel propre est transparent par défaut : seules les formes du logo existent, le support apparaît autour. Cette transparence permet de poser le même logo sur du textile noir, une vitrine ou un carton kraft sans retouche.",
      },
      {
        type: "p",
        text: "Un point de vigilance concerne la propriété du logo. Si le logo a été conçu par un tiers, vérifiez que vous avez le droit de le modifier et de le reproduire avant de le vectoriser. Dans la grande majorité des cas, le logo de votre propre entreprise vous appartient, mais certaines commandes de graphisme prévoient une cession de droits limitée. Un échange rapide avec le créateur évite les mauvaises surprises.",
      },
      { type: "h2", text: "Comment obtenir un fichier vectoriel quand on n'a qu'un PNG ?" },
      {
        type: "p",
        text: "Trois solutions s'offrent à vous. La première consiste à retrouver le fichier d'origine auprès du graphiste ou de l'agence qui a créé le logo : c'est la meilleure option, mais elle est souvent impossible. La deuxième est de refaire le logo à la main dans un logiciel de dessin, ce qui est long et coûteux. La troisième est la vectorisation automatique : un logiciel analyse l'image et redessine ses contours en courbes.",
      },
      {
        type: "p",
        text: "Cette troisième voie fonctionne très bien pour les logos en aplats, les icônes, les tampons ou les dessins au trait, parce que ces images ont des frontières nettes. Elle est moins adaptée aux photos. Partez de la meilleure version disponible, retirez le fond, limitez le nombre de couleurs et vérifiez le résultat en zoomant.",
      },
      {
        type: "p",
        text: "Avec [VectorPop](/), vous déposez le PNG ou le JPG, choisissez un preset, voyez l'aperçu en direct et exportez en SVG, avec la version Pro en PDF vectoriel. Le traitement a lieu sur votre ordinateur : le logo de votre client ne transite sur aucun serveur. Si votre source est un JPG, lisez d'abord comment [convertir un JPG en SVG](/blog/convertir-jpg-en-svg).",
      },
      {
        type: "p",
        text: "Pensez enfin à nommer clairement vos fichiers : nom-du-logo-couleur.svg, nom-du-logo-noir.svg, nom-du-logo-blanc.svg. Un imprimeur qui reçoit plusieurs versions bien identifiées travaille plus vite et se trompe moins. Conservez-les dans un dossier unique, sauvegardé : c'est votre kit de marque minimal, et il vous servira pour chaque prestataire à venir.",
      },
      { type: "h2", text: "Ce qu'il faut vérifier avant d'envoyer le fichier" },
      {
        type: "p",
        text: "Un fichier vectoriel n'est pas automatiquement un bon fichier. Quelques contrôles de deux minutes évitent un aller-retour avec l'imprimeur, et parfois une reprise de commande.",
      },
      {
        type: "ul",
        items: [
          "Fond : le SVG doit être transparent, sans rectangle blanc parasite derrière le logo.",
          "Nombre de formes : un logo simple compte quelques dizaines de formes, pas des milliers. Un fichier lourd signale un tracé à refaire avec moins de couleurs.",
          "Contours : zoomez à 400 % ; les bords doivent rester nets, sans tremblement ni petits points isolés.",
          "Couleurs : un logo à trois couleurs doit en contenir trois, pas quinze nuances voisines.",
          "Texte : si le logo contient des lettres, elles doivent être converties en tracés, pas laissées en police, sinon la machine de l'imprimeur peut les remplacer.",
        ],
      },
      {
        type: "p",
        text: "Si le tracé a perdu du détail à certains endroits, [VectoFix](/vectofix) permet de réparer localement les zones abîmées sans tout refaire. Dans le doute, envoyez à l'imprimeur un aperçu du SVG et demandez-lui de confirmer avant de lancer la production.",
      },
      {
        type: "p",
        text: "Prévoyez deux variantes de votre logo : une version en couleurs et une version monochrome (noir ou blanc). Les imprimeurs en ont souvent besoin pour des supports qui n'acceptent qu'une couleur, comme la gravure, le tampon ou le flocage. Les produire une fois pour toutes, au même moment que le fichier principal, vous fera gagner du temps à chaque future commande.",
      },
      {
        type: "p",
        text: "Au fond, la demande de votre imprimeur est un service rendu : elle garantit que le logo sera reproduit fidèlement, dans les bonnes dimensions et au bon moment. En préparant votre fichier à l'avance, vous gardez la main sur le résultat et vous évitez les surcoûts de reprise de logo.",
      },
      { type: "h2", text: "Conclusion : un bon fichier vectoriel se prépare une seule fois" },
      {
        type: "p",
        text: "Les imprimeurs demandent du vectoriel pour trois raisons très concrètes : la netteté à toutes les tailles, la compatibilité avec leurs machines et la maîtrise des couleurs. Le bon réflexe est de disposer, une fois pour toutes, d'une version SVG propre de votre logo, que vous pourrez transmettre à n'importe quel prestataire, de la carte de visite à l'enseigne.",
      },
      {
        type: "p",
        text: "Vous n'avez qu'un PNG ? [Essayez VectorPop gratuitement](/) : 5 exports SVG inclus, aucun envoi en ligne, et une version Pro à 39 € en paiement unique si vous en avez besoin plus souvent. Un logo confidentiel ? Voyez comment [vectoriser un logo sans l'envoyer sur Internet](/blog/vectoriser-sans-envoyer-sur-internet). Votre logo devient flou à l'agrandissement ? Lisez [pourquoi, et comment obtenir un logo net](/blog/logo-flou-a-l-agrandissement).",
      },
      { type: "p", text: "Pour aller plus loin : pour un logo destiné à une bâche ou une enseigne, voyez [comment convertir un logo PNG en SVG pour l'impression grand format](/vectofix/blog/convertir-un-logo-png-en-svg-pour-l-impression-grand-format) et les contrôles à faire avant l'envoi." },
      { type: "p", text: "Pour aller plus loin : si le fichier doit finir sur une bâche ou un autre grand format, voyez [logo pour une bâche ou un grand format : préparer le fichier](/blog/logo-pour-une-bache-grand-format)." },
    ],
    faq: [
      {
        q: "Pourquoi les imprimeurs demandent-ils un fichier vectoriel ?",
        a: "Un fichier vectoriel s'agrandit à n'importe quelle taille sans perdre en netteté, et les machines de découpe, de gravure ou de broderie suivent ses tracés. Une image en pixels devient floue quand on l'agrandit.",
      },
      {
        q: "Tous les imprimeurs acceptent-ils le SVG ?",
        a: "Pas toujours. Les imprimeurs n'attendent pas tous les mêmes formats : demandez le format exact souhaité. Dans la plupart des cas, un SVG propre ou un PDF vectoriel convient.",
      },
      {
        q: "Puis-je envoyer un PNG à la place d'un fichier vectoriel ?",
        a: "Parfois, pour de petits tirages en haute résolution, mais un PNG ne s'agrandit pas proprement. Si l'imprimeur demande du vectoriel, un PNG sera souvent refusé ou demandera une reprise.",
      },
      {
        q: "Comment obtenir un fichier vectoriel quand je n'ai qu'un PNG ?",
        a: "Vectorisez-le : un outil de vectorisation convertit le PNG en SVG. Plus le PNG est propre et grand, meilleur est le résultat.",
      },
      {
        q: "Le logo de mon client est-il en sécurité si je le convertis avec VectorPop ?",
        a: "VectorPop traite le fichier sur votre ordinateur et ne l'envoie pas sur Internet : un logo confidentiel reste sur votre machine.",
      },
    ],
  },
  {
    slug: "vectoriser-sans-envoyer-sur-internet",
    title: "Vectoriser un logo sans l'envoyer sur Internet",
    metaTitle:
      "Vectoriser un logo sans l'envoyer sur Internet — VectorPop",
    description:
      "Pourquoi certains logos ne doivent pas quitter votre ordinateur, comment vérifier qu'un outil travaille en local et comment vectoriser hors connexion.",
    image: { src: "/images/blog/vectorpop-vectoriser-sans-envoyer-fr.png", alt: "Schéma : une image PNG en pixels devient un SVG lisse sur votre ordinateur, sans aucun envoi sur Internet" },
    date: "2026-10-14",
    author: "Équipe VectorPop",
    lang: "fr",
    content: [
      {
        type: "p",
        text: "Pour vectoriser sans envoyer le fichier sur Internet, utilisez un logiciel installé qui traite l'image sur votre ordinateur. VectorPop fonctionne ainsi : pas de compte, pas d'envoi de vos images, et il marche hors connexion. Vérifiez toujours la politique de confidentialité de l'outil que vous choisissez.",
      },
      { type: "h2", text: "Pourquoi éviter l'envoi ?" },
      {
        type: "p",
        text: "Un logo de client non encore lancé, un document interne, une maquette : envoyer le fichier à un service tiers, c'est le confier. Même un service sérieux conserve parfois les fichiers un temps : lisez ses conditions.",
      },
      { type: "h2", text: "Comment vérifier qu'un outil est local ?" },
      {
        type: "ul",
        items: [
          "Il s'installe et fonctionne sans connexion",
          "Sa politique de confidentialité dit où sont traités les fichiers",
          "Vous pouvez le tester en coupant le réseau",
        ],
      },
      { type: "h2", text: "Comment faire avec VectorPop ?" },
      {
        type: "p",
        text: "Installez-le, ouvrez le logo, vectorisez, exportez : tout se passe sur la machine. Si vous partez d'un PNG, le [guide complet pour vectoriser une image](/blog/comment-vectoriser-une-image-guide-complet) détaille la méthode. Pour les données personnelles, consultez la [CNIL](https://www.cnil.fr).",
      },
      { type: "h2", text: "Limites" },
      {
        type: "p",
        text: "Un outil local ne protège pas d'une fuite depuis votre propre ordinateur : protégez vos fichiers.",
      },
      { type: "h2", text: "Conclusion" },
      {
        type: "p",
        text: "Pour un fichier sensible, le local évite la question. Pour préparer le fichier destiné à l'imprimeur, lisez [pourquoi les imprimeurs demandent un fichier vectoriel](/blog/pourquoi-imprimeurs-demandent-fichier-vectoriel).",
      },
      {
        type: "p",
        text: "Vous n'avez qu'un PNG ? [Essayez VectorPop gratuitement](/) : 5 exports SVG inclus, aucun envoi en ligne, et une version Pro à 39 € en paiement unique si vous en avez besoin plus souvent.",
      },
      { type: "p", text: "À lire aussi : [vectoriser en ligne ou sur ordinateur, que choisir ?](/blog/vectoriser-en-ligne-ou-sur-ordinateur), avec les critères de décision et le test pour vérifier qu'un SVG est un vrai vectoriel." },
    ],
    faq: [
      {
        q: "VectorPop envoie-t-il mes images ?",
        a: "Non, le traitement est local.",
      },
      {
        q: "Fonctionne-t-il hors ligne ?",
        a: "Oui.",
      },
      {
        q: "Faut-il un compte ?",
        a: "Non.",
      },
    ],
  },
  {
    slug: "logo-flou-a-l-agrandissement",
    title: "Logo flou à l'agrandissement : pourquoi, et comment obtenir un logo net",
    metaTitle:
      "Logo flou quand on l'agrandit : causes et solutions — VectorPop",
    description:
      "Votre logo devient flou ou pixelisé dès qu'on l'agrandit ? Pourquoi un PNG ne peut pas grandir, comment vérifier votre fichier et les 3 solutions pour un logo net.",
    image: { src: "/images/blog/vectorpop-logo-flou-agrandissement-fr.jpg", alt: "Le même logo agrandi 15 fois : à gauche un PNG de 28 × 28 pixels devenu flou, à droite sa version SVG vectorielle restée nette" },
    date: "2026-10-21",
    author: "Équipe VectorPop",
    lang: "fr",
    content: [
      {
        type: "p",
        text: "Un logo devient flou à l'agrandissement parce qu'il est enregistré en pixels (PNG, JPG) : une image de 300 pixels de large contient 300 pixels, pas un de plus. Quand on l'agrandit, le logiciel étire ces pixels et invente des couleurs intermédiaires, d'où des bords mous ou en escalier. Pour obtenir un logo net à toute taille, il faut un fichier vectoriel (SVG, AI, EPS ou PDF vectoriel) : soit l'original du créateur, soit une version vectorisée du PNG.",
      },
      {
        type: "p",
        text: "Le problème apparaît presque toujours au pire moment : le logo est parfait sur le site, puis l'imprimeur, le brodeur ou le fabricant de la bâche répond qu'il est « inutilisable ». Cet article explique d'où vient le flou, comment savoir en deux minutes quel fichier vous avez réellement, et quelle solution choisir selon votre situation.",
      },
      { type: "h2", text: "Pourquoi un logo devient-il flou quand on l'agrandit ?" },
      {
        type: "p",
        text: "Une image PNG ou JPG est une grille de petits carrés de couleur, les pixels. Chacun a une position et une couleur fixes. À sa taille d'origine, l'œil ne les distingue pas. Mais si vous doublez la taille, chaque pixel doit couvrir quatre fois plus de surface : le logiciel n'a aucune information nouvelle, il calcule des couleurs de transition entre les pixels voisins. C'est ce qu'on appelle l'interpolation, et c'est elle qui rend les contours flous.",
      },
      {
        type: "p",
        text: "Un ordre de grandeur aide à comprendre l'écart. Imprimé à 10 cm de large en qualité standard (300 points par pouce), un logo demande environ 1 200 pixels de large. Le même logo de 300 pixels étiré sur une bâche de 2 mètres, c'est un pixel pour presque 7 millimètres : chaque carré devient visible à l'œil nu.",
      },
      {
        type: "p",
        text: "Le JPG ajoute un défaut de plus : sa compression crée des petites taches et des halos autour des contours nets, exactement là où un logo en a le plus. Agrandi, un JPG de logo cumule donc le flou et les artefacts. Pour la différence entre les formats, voyez [SVG ou PNG : de quel format avez-vous vraiment besoin](/blog/svg-vs-png-lequel-choisir).",
      },
      { type: "h2", text: "Comment savoir si votre logo est un vrai fichier vectoriel ?" },
      {
        type: "p",
        text: "Un fichier vectoriel ne contient pas de pixels mais des formes décrites par des points et des courbes. Le logiciel les redessine à chaque taille, c'est pourquoi le contour reste net à 2 cm comme à 2 mètres. Trois vérifications simples :",
      },
      {
        type: "ul",
        items: [
          "L'extension : .svg, .ai, .eps ou .pdf peuvent être vectoriels ; .png, .jpg, .webp et .gif ne le sont jamais.",
          "Le test du zoom : ouvrez le fichier et zoomez à 800 %. Si les bords restent lisses, c'est du vectoriel ; s'ils deviennent des marches d'escalier ou du flou, ce sont des pixels.",
          "Le piège du faux SVG : un fichier .svg peut simplement contenir une image PNG. Ouvrez-le dans un éditeur de texte : si vous voyez une balise <image> suivie d'une longue suite de caractères, c'est un PNG emballé, pas un vrai vectoriel. Même chose pour un PDF qui contient seulement une photo du logo.",
        ],
      },
      {
        type: "p",
        text: "Renommer un PNG en .svg ne change rien au contenu : c'est l'erreur la plus fréquente, et l'imprimeur la repère tout de suite. C'est aussi pour cela qu'il insiste, comme expliqué dans [pourquoi les imprimeurs demandent un fichier vectoriel](/blog/pourquoi-imprimeurs-demandent-fichier-vectoriel).",
      },
      { type: "h2", text: "Quelles sont les solutions pour obtenir un logo net ?" },
      {
        type: "p",
        text: "Il en existe trois, de la plus fiable à la plus rapide. Le bon choix dépend de ce que vous avez sous la main.",
      },
      { type: "h3", text: "1. Récupérer le fichier source" },
      {
        type: "p",
        text: "Si le logo a été créé par un graphiste, une agence ou un imprimeur, il existe presque toujours un original vectoriel (.ai, .eps, .svg ou .pdf). Demandez-le : c'est gratuit, immédiat et parfaitement fidèle. Pensez aussi à vos anciens échanges de mails et aux dossiers de livraison du graphiste.",
      },
      { type: "h3", text: "2. Vectoriser le PNG" },
      {
        type: "p",
        text: "Si vous n'avez que l'image, un logiciel de vectorisation retrace automatiquement les contours en courbes. Sur un logo simple (aplats de couleur, texte lisible, formes nettes), le résultat est généralement bon en quelques secondes. La méthode complète est détaillée dans [comment convertir un logo PNG en SVG](/blog/convertir-logo-png-en-svg).",
      },
      { type: "h3", text: "3. Faire redessiner le logo" },
      {
        type: "p",
        text: "Si le logo est minuscule, très compressé, ou plein de détails fins, un graphiste peut le redessiner à la main. C'est plus long et payant, mais c'est la seule façon de retrouver des détails que le fichier ne contient plus.",
      },
      { type: "h2", text: "Comment vectoriser son logo pour qu'il reste net ?" },
      {
        type: "p",
        text: "Quelques réflexes font la différence entre un SVG propre et un SVG approximatif :",
      },
      {
        type: "ul",
        items: [
          "Partez de la plus grande version disponible : un logo récupéré en 1 000 pixels donnera toujours un meilleur tracé que sa miniature de 100 pixels.",
          "Retirez le fond s'il est uni, pour ne pas vectoriser un rectangle blanc autour du logo.",
          "Choisissez le réglage adapté au type de logo : aplats de couleur, logo détaillé ou noir et blanc. Un réglage pour photo sur un logo simple produit des milliers de formes inutiles.",
          "Vérifiez le résultat au zoom, surtout les lettres fines, les petits textes et les angles.",
          "Exportez en SVG, puis en PDF ou EPS seulement si votre prestataire le demande.",
        ],
      },
      {
        type: "p",
        text: "VectorPop a été conçu pour ce cas précis. Vous déposez le PNG, choisissez « Logo plat (couleur) », « Logo couleur détaillé » ou « Noir & blanc / trait », le fond uni peut être retiré automatiquement, et l'aperçu montre le résultat avant l'export. Tout se passe sur votre ordinateur, sans envoyer le logo en ligne : voyez [vectoriser un logo sans l'envoyer sur Internet](/blog/vectoriser-sans-envoyer-sur-internet).",
      },
      { type: "h2", text: "Et les agrandisseurs d'image à l'IA ?" },
      {
        type: "p",
        text: "Les outils d'agrandissement par IA produisent un PNG plus grand en inventant des détails plausibles. Pour une photo destinée à un écran, le résultat peut être bluffant. Pour un logo, c'est plus risqué : les lettres peuvent être légèrement déformées, les couleurs modifiées, les angles arrondis. Et surtout, le fichier obtenu reste une image en pixels : plus grande, mais toujours limitée à sa taille, et toujours refusée pour la découpe, la broderie ou la sérigraphie, qui ont besoin de contours.",
      },
      {
        type: "p",
        text: "Un agrandisseur peut dépanner pour une utilisation ponctuelle à l'écran. Pour un logo qui sera imprimé, découpé ou décliné à plusieurs tailles, le vectoriel reste la bonne réponse.",
      },
      { type: "h2", text: "Que faire si le logo est minuscule ou très compressé ?" },
      {
        type: "p",
        text: "C'est la vraie limite de la vectorisation : elle redessine ce qu'elle voit, elle n'invente pas ce qui manque. Un logo de 50 pixels de large ne contient pas assez d'information pour que les lettres fines restent séparées. Attendez-vous alors à des lettres fusionnées, des bords irréguliers ou des petits détails disparus.",
      },
      {
        type: "ul",
        items: [
          "Cherchez d'abord une version plus grande : site web de l'entreprise, signature de mail, document PDF, réseaux sociaux.",
          "Vectorisez quand même pour obtenir une base, puis faites corriger les zones abîmées.",
          "Si le logo doit être fidèle au détail près (marque déposée, impression haut de gamme), confiez le redessin à un graphiste.",
        ],
      },
      {
        type: "p",
        text: "Pour les zones abîmées d'un tracé, [VectoFix](/vectofix), de la même équipe, compare le SVG à l'image d'origine, montre en rouge ce qui a été perdu et retrace uniquement les zones que vous peignez.",
      },
      { type: "h2", text: "Conclusion : le flou vient des pixels, la netteté vient des formes" },
      {
        type: "p",
        text: "Un logo flou n'est pas un logo raté : c'est un logo enregistré dans un format qui ne peut pas grandir. Vérifiez d'abord ce que vous avez réellement, demandez l'original s'il existe, sinon vectorisez à partir de la plus grande version possible. Pour une vue d'ensemble de la méthode, le [guide complet pour vectoriser une image](/blog/comment-vectoriser-une-image-guide-complet) reprend chaque étape, et le tutoriel [vectoriser un logo PNG pas à pas](/blog/vectoriser-un-logo-png-pas-a-pas) détaille les réglages un par un.",
      },
      {
        type: "p",
        text: "Vous n'avez qu'un PNG ? [Essayez VectorPop gratuitement](/) : 5 exports SVG inclus, traitement local sur Windows, Linux ou Android, et une version Pro à 39 € en paiement unique si vous en avez besoin plus souvent.",
      },
      {
        type: "p",
        text: "Un fond blanc autour du logo gêne la mise en page ? Voyez [comment retirer le fond blanc d'un logo](/blog/retirer-le-fond-blanc-d-un-logo) et obtenir un SVG transparent.",
      },
      {
        type: "p",
        text: "Vous n'avez que ce petit fichier et il faut un SVG ? Voyez [comment vectoriser un logo basse résolution sans perdre les détails](/vectofix/blog/vectoriser-un-logo-basse-resolution-sans-perdre-les-details), avec nos mesures de 64 à 400 pixels."
      },
      { type: "p", text: "Pour aller plus loin : si le fichier doit finir sur une bâche ou un autre grand format, voyez [logo pour une bâche ou un grand format : préparer le fichier](/blog/logo-pour-une-bache-grand-format)." },
    ],
    faq: [
      {
        q: "Pourquoi mon logo est-il flou quand je l'agrandis ?",
        a: "Parce qu'il est enregistré en pixels (PNG, JPG). Agrandir étire ces pixels sans créer de détail, ce qui rend les contours flous ou en escalier.",
      },
      {
        q: "Comment rendre un logo net à toutes les tailles ?",
        a: "En utilisant un fichier vectoriel (SVG, AI, EPS ou PDF vectoriel) : récupérez l'original auprès du créateur, ou vectorisez le PNG.",
      },
      {
        q: "Renommer mon PNG en .svg suffit-il ?",
        a: "Non. Le contenu reste une image en pixels ; seule une vectorisation transforme les pixels en formes.",
      },
      {
        q: "Un agrandisseur d'image à l'IA peut-il remplacer la vectorisation ?",
        a: "Pour un usage ponctuel à l'écran, parfois. Pour l'impression, la découpe ou la broderie, non : le résultat reste en pixels et peut déformer les lettres.",
      },
      {
        q: "Peut-on vectoriser un logo très petit ?",
        a: "Oui, mais avec des limites : la vectorisation ne retrouve pas les détails absents. Partez de la plus grande version possible, ou faites redessiner le logo.",
      },
    ],
  },
  {
    slug: "vectoriser-un-logo-png-pas-a-pas",
    title: "Vectoriser un logo PNG pas à pas : les réglages qui comptent",
    metaTitle:
      "Vectoriser un logo PNG pas à pas (tutoriel) — VectorPop",
    description:
      "Tutoriel concret pour transformer un logo PNG en SVG propre : choisir le fichier, le préréglage, les couleurs et le fond, contrôler les lettres au zoom, puis exporter et vérifier.",
    date: "2026-10-28",
    author: "Équipe VectorPop",
    lang: "fr",
    content: [
      {
        type: "p",
        text: "Pour vectoriser un logo PNG : partez de la plus grande version du fichier, ouvrez-la dans un vectoriseur, choisissez un préréglage « logo en aplats », réduisez le nombre de couleurs tant que le logo reste fidèle, enlevez le fond blanc, vérifiez les lettres et les angles en zoomant fort, puis exportez en SVG et ouvrez le fichier dans un logiciel de dessin pour le contrôler. Pour un logo simple, cela prend quelques minutes.",
      },
      {
        type: "p",
        text: "Les tutoriels qu'on trouve en ligne décrivent surtout un logiciel précis (Inkscape, Illustrator, Canva) ou renvoient vers un graphiste. Ce guide suit les étapes dans VectorPop, avec les noms exacts des réglages, mais la logique vaut pour n'importe quel outil : un bon fichier de départ, peu de couleurs, un contrôle visuel au zoom. Si vous voulez d'abord comprendre ce que fait la vectorisation, lisez [comment convertir un logo PNG en SVG](/blog/convertir-logo-png-en-svg).",
      },
      { type: "h2", text: "Quel fichier choisir avant de commencer ?" },
      {
        type: "p",
        text: "La qualité du SVG dépend d'abord de l'image de départ. Un vectoriseur redessine les frontières de couleur qu'il voit : si les bords sont flous ou entourés de taches de compression, il les redessine aussi. Prenez donc le temps de retrouver la meilleure version du logo.",
      },
      {
        type: "ul",
        items: [
          "La plus grande possible : site web de l'entreprise, PDF d'une plaquette, signature de mail, page de réseau social. Une capture d'écran de 150 pixels donnera un tracé approximatif.",
          "De préférence un PNG plutôt qu'un JPG : le JPG ajoute des halos autour des contours, exactement là où un logo est le plus exigeant.",
          "Le logo seul : si l'image contient du texte autour ou une photo, rognez-la avant de vectoriser (bouton « Rogner la sélection » dans VectorPop : tracez un rectangle sur l'image d'origine).",
        ],
      },
      {
        type: "p",
        text: "Inutile en revanche de chercher un fichier géant : VectorPop travaille sur 2 048 pixels au maximum pour le côté le plus long, et réduit les images plus grandes avant le tracé. Pour un logo, c'est largement suffisant. Si vous n'avez qu'une version minuscule et floue, commencez par [pourquoi un logo devient flou à l'agrandissement](/blog/logo-flou-a-l-agrandissement) : il explique ce qu'on peut récupérer et ce qu'on ne peut pas.",
      },
      { type: "h2", text: "Comment ouvrir l'image et choisir le bon préréglage ?" },
      {
        type: "p",
        text: "Glissez le fichier dans la fenêtre, cliquez sur la zone d'accueil pour le choisir, ou collez une image copiée avec Ctrl+V. VectorPop accepte les formats PNG, JPEG, BMP et WebP. Le tracé démarre tout seul et l'aperçu SVG s'affiche à côté de l'original.",
      },
      {
        type: "p",
        text: "Choisissez ensuite le préréglage, qui donne un point de départ à tous les curseurs :",
      },
      {
        type: "ul",
        items: [
          "« Logo plat (couleur) » : pour un logo en quelques couleurs unies, le cas le plus courant. Couleurs à 6, anti-parasites à 4, coins à 60.",
          "« Logo couleur détaillé » : pour un logo avec dégradés, ombres ou petits détails. Plus de couleurs (8), un filtrage plus léger (2) et des courbes plus souples (coins à 40).",
          "« Noir & blanc / trait » : pour un logo monochrome, un tampon ou une signature. L'image est seuillée en deux couleurs nettes.",
        ],
      },
      {
        type: "p",
        text: "En cas de doute, le bouton « Aide réglages » propose des recettes selon la situation (logo plat, icône brillante, logo sur fond uni à retirer…) et les applique en un clic. Ensuite, chaque mouvement de curseur relance l'aperçu automatiquement, environ une demi-seconde après que vous l'avez lâché : vous voyez l'effet de chaque réglage avant d'exporter quoi que ce soit.",
      },
      { type: "h2", text: "Comment régler les couleurs et enlever le fond ?" },
      {
        type: "p",
        text: "C'est l'étape qui décide si le SVG sera propre ou encombré. Un logo de trois couleurs ne doit pas sortir avec quarante teintes presque identiques, qui deviennent autant de formes à manipuler.",
      },
      {
        type: "ul",
        items: [
          "« Couleurs » (de 1 à 8) : c'est un niveau de précision, pas un nombre exact de teintes. Baissez-le tant que le logo reste fidèle ; remontez-le si des nuances disparaissent ou si un dégradé se transforme en bandes.",
          "« Fusion couleurs » et « Seuil fusion » : regroupent les teintes très proches pour obtenir des aplats francs et un fichier plus léger. Montez le seuil si vous voyez encore des variantes de la même couleur.",
          "« Contours nets » : supprime les liserés de pixels intermédiaires le long des bords (l'anticrénelage), qui sinon deviennent de fines bandes de couleur autour de chaque lettre.",
          "« Affiner couleurs » : recale chaque aplat sur la couleur réelle de l'original, utile quand le bleu de la marque ressort légèrement faux.",
        ],
      },
      {
        type: "p",
        text: "Pour le fond, cochez « Enlever le fond » : VectorPop détecte la couleur unie des quatre coins de l'image et la rend transparente. Si des bords blancs restent autour du logo, montez « Tol. fond » ; si des parties claires du logo disparaissent, baissez-le. Un fond photo ou en dégradé demande le « Détourage IA », plus lent et réservé à la version Pro pour l'export. Et si vous préférez un fond blanc dans le fichier final, l'option « Fond blanc à l'export » l'ajoute au moment d'enregistrer.",
      },
      { type: "h2", text: "Comment vérifier les lettres et les détails ?" },
      {
        type: "p",
        text: "Un SVG peut sembler parfait en petit et décevoir une fois imprimé. Le contrôle se fait donc au zoom : molette pour zoomer, glisser pour vous déplacer, double-clic pour revenir à l'image entière, et le bouton plein écran pour inspecter de près. Regardez en priorité :",
      },
      {
        type: "ul",
        items: [
          "Les lettres : intérieurs des « a », « e » et « o » bien ouverts, empattements et points des « i » présents.",
          "Les angles : un coin qui devrait être net ne doit pas être arrondi, une courbe ne doit pas être en escalier.",
          "Les traits fins : un filet ou un contour fin doit rester continu.",
        ],
      },
      {
        type: "p",
        text: "Trois curseurs corrigent la plupart des défauts. Des petits points parasites apparaissent ? Montez « Anti-parasites ». Un détail fin a disparu ? Baissez-le, ou passez au préréglage détaillé. Des bords en escalier ? Baissez « Coins » vers 20 à 40 pour des courbes plus douces ; montez-le au contraire si des angles vifs sont arrondis. Le bouton « Comparer » ouvre enfin une vue avant/après à glissière qui superpose l'original et le SVG : c'est le moyen le plus rapide de repérer une lettre déformée.",
      },
      {
        type: "p",
        text: "Sous l'aperçu, VectorPop affiche aussi le nombre de tracés et le poids du SVG. Si le fichier est très lourd pour un logo simple, baissez « Couleurs », cochez « Fusion couleurs » et montez « Seuil fusion » : un logo propre tient généralement en peu de formes.",
      },
      { type: "h2", text: "Comment exporter le SVG et le contrôler ?" },
      {
        type: "p",
        text: "Cliquez sur « Exporter… » et choisissez le format SVG. Le SVG reste net à toutes les tailles ; VectorPop vous demande seulement sa taille « native », celle à laquelle il s'ouvrira par défaut. Dans la version gratuite, vous disposez de 5 exports SVG au total pour essayer, et copier le code SVG dans le presse-papiers compte comme un export. L'export en PDF vectoriel ou en PNG haute définition fait partie de la version Pro.",
      },
      {
        type: "p",
        text: "Ouvrez ensuite le fichier dans un logiciel de dessin, par exemple [Inkscape](https://inkscape.org), qui est gratuit. Cliquez sur une lettre ou sur un élément : il doit s'agir d'une forme que vous pouvez sélectionner, déplacer ou recolorer, et non d'une image intégrée. Agrandissez-le fortement : les bords doivent rester nets. Si c'est le cas, le fichier est prêt pour l'imprimeur, le brodeur ou le site web. Pour savoir ce que les professionnels attendent exactement, voyez [pourquoi les imprimeurs demandent un fichier vectoriel](/blog/pourquoi-imprimeurs-demandent-fichier-vectoriel).",
      },
      { type: "h2", text: "Et si le résultat n'est pas parfait ?" },
      {
        type: "p",
        text: "Une source floue ou très compressée donnera toujours un SVG imparfait : la vectorisation reconstruit des formes, elle ne retrouve pas les détails absents. Plusieurs options existent avant de tout recommencer.",
      },
      {
        type: "ul",
        items: [
          "« Finition IA (×4) » redessine une petite image ou un JPG compressé en quatre fois plus grand avant le tracé, pour des bords plus francs.",
          "« Optimiser (plus long) » teste plusieurs réglages, compare chaque rendu à l'original et garde le plus fidèle.",
          "« Supprimer un aplat » retire d'un clic un élément du SVG, par exemple un rond de fond.",
        ],
      },
      {
        type: "p",
        text: "Ces trois fonctions s'essaient gratuitement dans l'aperçu ; l'export d'un rendu qui les utilise demande la version Pro, mais vous pouvez toujours exporter une version sans elles. Si seules quelques zones sont abîmées, [VectoFix](/vectofix), de la même équipe, compare le SVG à l'image d'origine, montre ce qui a été perdu et retrace uniquement les zones que vous peignez ; voyez aussi [comment corriger les petites formes et artefacts d'un SVG](/vectofix/blog/corriger-les-petites-formes-et-artefacts-dans-un-svg). Enfin, pour un logo qui doit être fidèle au détail près, un redessin par un graphiste reste la solution la plus sûre.",
      },
      { type: "h2", text: "Conclusion : un bon fichier, peu de couleurs, un contrôle au zoom" },
      {
        type: "p",
        text: "Vectoriser un logo PNG tient en cinq gestes : choisir la meilleure source, partir du bon préréglage, réduire les couleurs et enlever le fond, vérifier les lettres au zoom, puis exporter et ouvrir le SVG pour le contrôler. Le traitement se fait sur votre ordinateur, ce qui compte pour un logo client, comme l'explique [vectoriser un logo sans l'envoyer sur Internet](/blog/vectoriser-sans-envoyer-sur-internet). Pour les autres types d'images, le [guide complet pour vectoriser une image](/blog/comment-vectoriser-une-image-guide-complet) reprend la méthode.",
      },
      {
        type: "p",
        text: "Vous avez un logo à convertir ? [Essayez VectorPop gratuitement](/) : 5 exports SVG inclus, sur Windows, Linux ou Android, et une version Pro à 39 € en paiement unique si vous en avez besoin plus souvent.",
      },
      { type: "p", text: "Pour aller plus loin : [que choisir entre un convertisseur en ligne et un logiciel installé](/blog/vectoriser-en-ligne-ou-sur-ordinateur) selon la confidentialité et la fréquence de vos conversions." },
      { type: "p", text: "Votre logo est destiné à une machine de découpe ? Les réglages propres au vinyle (nombre de couleurs, couches superposées, petites pièces) sont dans [logo pour la découpe vinyle avec une Cricut](/blog/logo-pour-decoupe-vinyle-cricut)." },
      { type: "p", text: "Votre logo a un fond blanc à retirer ? La fonction « Enlever le fond », sa tolérance et son piège (le blanc voulu à l'intérieur du logo disparaît aussi) sont détaillés dans [retirer le fond blanc d'un logo](/blog/retirer-le-fond-blanc-d-un-logo)." },
      { type: "p", text: "Pour aller plus loin : si le fichier doit finir sur une bâche ou un autre grand format, voyez [logo pour une bâche ou un grand format : préparer le fichier](/blog/logo-pour-une-bache-grand-format)." },
      { type: "p", text: "Pour aller plus loin : toute la conversion en cinq étapes ordonnées, avec des mesures sur quatre types d'image, est dans [PNG vers SVG : la méthode complète](/blog/png-vers-svg-methode-complete)." },
      {"type": "p", "text": "À lire aussi : pour savoir si le fond est vraiment parti, et d'où vient un carré blanc ou noir, voyez [obtenir et vérifier un fond transparent en SVG](/blog/fond-transparent-svg)."},
    ],
    faq: [
      {
        q: "Quel préréglage choisir pour un logo ?",
        a: "« Logo plat (couleur) » pour un logo en quelques couleurs unies, « Logo couleur détaillé » s'il comporte des dégradés ou des ombres, « Noir & blanc / trait » pour un logo monochrome ou un tampon.",
      },
      {
        q: "Combien de couleurs garder ?",
        a: "Le moins possible tant que le logo reste fidèle. Moins de couleurs donne un SVG plus léger, avec moins de formes à manipuler.",
      },
      {
        q: "Comment enlever le fond blanc du logo ?",
        a: "Cochez « Enlever le fond » : le fond uni détecté dans les coins devient transparent. Ajustez « Tol. fond » si des bords blancs restent.",
      },
      {
        q: "Le logo reste-t-il sur mon ordinateur ?",
        a: "Oui. Tout le traitement est fait localement, aucune image n'est envoyée sur un serveur.",
      },
      {
        q: "Puis-je modifier le SVG ensuite ?",
        a: "Oui, dans Inkscape, Illustrator ou Figma : chaque zone de couleur est une forme que vous pouvez sélectionner, déplacer ou recolorer.",
      },
    ],
  },
  {
    slug: "vectoriser-en-ligne-ou-sur-ordinateur",
    title: "Vectoriser un PNG en SVG en ligne ou hors ligne sur ordinateur (sans Illustrator) : que choisir ?",
    metaTitle: "Vectoriser un PNG en SVG : en ligne ou hors ligne ? — VectorPop",
    description: "Confidentialité, couleur, fréquence, vrai vectoriel : les critères pour choisir entre un convertisseur PNG vers SVG en ligne et un logiciel installé, sans Illustrator.",
    image: {
      src: "/images/blog/vectorpop-en-ligne-ou-ordinateur-fr.jpg",
      alt: "Trois questions pour décider : le fichier est-il confidentiel, vectorisez-vous souvent, avez-vous besoin de réglages ? Si oui, logiciel installé ; si non aux trois, un convertisseur en ligne suffit"
    },
    date: "2026-11-06",
    author: "Équipe VectorPop",
    lang: "fr",
    content: [
      {
        type: "p",
        text: "Pour convertir un PNG en SVG, en couleur ou en noir et blanc, sans Adobe Illustrator : choisissez un convertisseur en ligne pour un fichier peu sensible et un besoin ponctuel, et un logiciel installé pour des logos confidentiels, un usage régulier ou le travail sans connexion. Le critère décisif est souvent la confidentialité : avec la plupart des services en ligne, le fichier quitte votre ordinateur."
      },
      {
        type: "p",
        text: "Aucune des deux solutions n'est meilleure dans l'absolu. Une conversion d'icône pour un exposé n'a pas les mêmes exigences que le logo d'un client à livrer à un imprimeur. Cet article vous donne les critères pour trancher, et deux vérifications que presque personne ne fait avant de se fier à un convertisseur."
      },
      {
        type: "h2",
        text: "Que se passe-t-il vraiment avec un convertisseur en ligne ?"
      },
      {
        type: "p",
        text: "« En ligne » recouvre deux fonctionnements très différents. Dans le premier, le plus courant, votre image est envoyée sur un serveur, traitée là-bas, puis le SVG vous revient. Le fichier a donc été copié ailleurs, le temps de la conversion au moins. Certains services annoncent une suppression au bout d'une heure, d'autres ne disent rien de précis."
      },
      {
        type: "p",
        text: "Dans le second, le traitement se fait dans votre navigateur : la page charge le programme, et l'image reste sur votre machine. C'est une bonne nouvelle pour la confidentialité, à condition de le vérifier plutôt que de le croire. Le test est simple : chargez la page, coupez votre connexion, puis lancez la conversion avec un fichier sans importance. Si elle aboutit, le traitement est local. Les plus à l'aise peuvent aussi ouvrir l'onglet Réseau des outils de développement et regarder si le fichier part."
      },
      {
        type: "h2",
        text: "Quelles sont les forces et les limites d'un outil en ligne ?"
      },
      {
        type: "ul",
        items: [
          "Forces : rien à installer, résultat en quelques secondes, utilisable depuis n'importe quel ordinateur, souvent gratuit pour un essai.",
          "Limites : envoi du fichier à un tiers dans la plupart des cas, plafonds de taille ou de nombre de conversions, peu de réglages, connexion obligatoire, et un service qui peut changer ses conditions ou disparaître."
        ]
      },
      {
        type: "p",
        text: "Pour une icône, un pictogramme ou une image sans valeur, ces limites ne gênent pas. Elles deviennent réelles quand vous recommencez dix fois pour ajuster un résultat, ou quand le fichier appartient à quelqu'un d'autre."
      },
      {
        type: "h2",
        text: "Quelles sont les forces et les limites d'un logiciel installé ?"
      },
      {
        type: "ul",
        items: [
          "Forces : le fichier reste chez vous, le logiciel marche sans connexion, vous pouvez refaire autant d'essais que nécessaire sans rien renvoyer, et vous gardez la main sur les réglages.",
          "Limites : une installation, des mises à jour, un temps de prise en main variable, et parfois des fonctions payantes."
        ]
      },
      {
        type: "p",
        text: "Se passer d'Illustrator ne pose aucun problème. Inkscape est gratuit et fait la vectorisation d'images ; c'est un éditeur complet, donc puissant, mais il faut apprendre où sont les réglages. [VectorPop](/) fait une seule chose : vous déposez l'image, vous choisissez un préréglage, vous exportez le SVG. Notre [tutoriel pas à pas](/blog/vectoriser-un-logo-png-pas-a-pas) montre le parcours complet, et le [guide complet pour vectoriser une image](/blog/comment-vectoriser-une-image-guide-complet) compare les méthodes."
      },
      {
        type: "p",
        text: "Un point d'honnêteté sur le « hors ligne » : un logiciel local n'est pas forcément coupé d'Internet à 100 %. Dans VectorPop, la vectorisation ne demande aucune connexion et n'envoie pas vos images, mais activer une licence Pro passe par Internet, comme le premier téléchargement du module IA facultatif. Regardez ce point chez tout éditeur : ce qui compte, c'est que l'image, elle, ne parte pas."
      },
      {
        type: "h2",
        text: "Peut-on convertir un PNG en SVG avec Photoshop ?"
      },
      {
        type: "p",
        text: "Pas vraiment. Photoshop travaille sur des pixels, et son export ne redessine pas votre image en tracés. Un PNG réenregistré en SVG contient toujours une image en pixels : l'extension change, mais le logo reste flou quand on l'agrandit. C'est ce que rappellent aussi les experts de la [communauté Adobe](https://community.adobe.com/questions-712/photoshop-2024-convert-png-to-svg-1165203)."
      },
      {
        type: "p",
        text: "De plus, le format SVG a été retiré de la fenêtre « Exporter sous » avec Photoshop 22.5, en août 2021. Une option des préférences permettait de retrouver l'ancien export, mais les [témoignages d'utilisateurs](https://community.adobe.com/questions-712/p-how-to-export-to-svg-from-photoshop-1126771) se contredisent : elle marche encore chez certains, elle a disparu chez d'autres. Même quand elle est là, elle n'est utile que pour des formes ou des textes déjà vectoriels, pas pour un PNG."
      },
      {
        type: "p",
        text: "Photoshop garde un rôle avant la conversion : recadrer, nettoyer le fond, renforcer le contraste. Enregistrez ensuite l'image en PNG, puis passez-la dans un outil qui trace réellement les contours : Illustrator si vous l'avez déjà, Inkscape gratuitement, ou VectorPop. Pour un logo, suivez notre article [convertir un logo PNG en SVG](/blog/convertir-logo-png-en-svg)."
      },
      {
        type: "h2",
        text: "Quels critères pour décider ?"
      },
      {
        type: "h3",
        text: "La confidentialité"
      },
      {
        type: "p",
        text: "Un logo de client, une marque pas encore annoncée, un document interne : ces fichiers ne vous appartiennent pas toujours, et un contrat peut vous interdire de les confier à un tiers. Dans ce cas, le local règle la question, comme le détaille notre article sur la façon de [vectoriser sans envoyer le fichier sur Internet](/blog/vectoriser-sans-envoyer-sur-internet). Si vous tenez à un service en ligne, lisez sa politique de confidentialité avant l'envoi : où vont les fichiers, combien de temps, à quoi servent-ils ?"
      },
      {
        type: "h3",
        text: "La fréquence"
      },
      {
        type: "p",
        text: "Une conversion par an ne justifie rien d'installer. Si vous vectorisez chaque semaine, les limites des outils gratuits et les allers-retours finissent par coûter plus de temps qu'une installation unique."
      },
      {
        type: "h3",
        text: "Le résultat attendu"
      },
      {
        type: "p",
        text: "Tous les outils ne se valent pas sur la couleur : certains ne produisent que du noir et blanc, d'autres réduisent fortement la palette. Vérifiez ce point si votre logo a plusieurs teintes. Regardez aussi si vous pouvez agir sur le nombre de couleurs et le nettoyage des petites taches, car un tracé parfait du premier coup est rare."
      },
      {
        type: "h3",
        text: "Le coût dans la durée"
      },
      {
        type: "p",
        text: "Comparez le bon modèle : un service au mois ou à l'usage contre un achat unique. Un abonnement se justifie pour un usage intensif, moins pour un besoin qui revient par vagues. VectorPop, par exemple, inclut 5 exports SVG gratuits, puis coûte 39 € une fois, sans abonnement."
      },
      {
        type: "h2",
        text: "Comment vérifier que le SVG obtenu est un vrai vectoriel ?"
      },
      {
        type: "p",
        text: "C'est le piège le moins connu, et il touche surtout les convertisseurs les plus simples : un fichier peut porter l'extension .svg et contenir une simple image en pixels, enveloppée dans du code. Il pèse lourd, reste flou à l'agrandissement, et votre imprimeur le refusera. Deux contrôles prennent une minute :"
      },
      {
        type: "ul",
        items: [
          "Zoomez à 800 % : les bords doivent rester nets. S'ils deviennent des marches ou du flou, ce n'est pas du vectoriel.",
          "Ouvrez le fichier dans un éditeur de texte comme le Bloc-notes : vous devez voir des balises path. Une balise image suivie d'une longue suite de caractères signale un PNG caché."
        ]
      },
      {
        type: "p",
        text: "Le même test vaut pour une conversion depuis un JPG, avec ses défauts propres, décrits dans notre guide pour [convertir un JPG en SVG](/blog/convertir-jpg-en-svg)."
      },
      {
        type: "h2",
        text: "Comment comparer sans prendre de risque ?"
      },
      {
        type: "p",
        text: "Prenez un logo non sensible, ou une version de test, et passez-le dans l'outil en ligne et dans un logiciel installé. Regardez ensuite les mêmes points : la fidélité des courbes au zoom, les couleurs conservées, le nombre de petites formes parasites, et le temps qu'il vous a fallu pour obtenir un résultat utilisable. Vous saurez alors quel outil garder pour vos vrais fichiers."
      },
      {
        type: "p",
        text: "Voici le choix que nous conseillerions selon le cas :"
      },
      {
        type: "ul",
        items: [
          "Une icône pour une présentation, une seule fois : un outil en ligne.",
          "Le logo d'un client ou une marque non publiée : un logiciel installé, sans discussion.",
          "Des logos chaque semaine : un logiciel installé, pour les réglages et le coût.",
          "Un PC sans droits d'installation et un fichier sans enjeu : un outil en ligne, en vérifiant le résultat.",
          "Un chantier sans connexion : un logiciel installé, seule option possible."
        ]
      },
      {
        type: "h2",
        text: "Conclusion : la confidentialité d'abord"
      },
      {
        type: "p",
        text: "Posez-vous les questions dans cet ordre : le fichier peut-il sortir de mon ordinateur, à quelle fréquence vais-je recommencer, puis quel budget. Si vous cherchez une solution installée sans passer par Illustrator, [essayez VectorPop gratuitement](/) : 5 exports SVG inclus, traitement local sur Windows, Linux ou Android, et une version Pro à 39 € en paiement unique."
      },
      {"type": "p", "text": "Pour aller plus loin : lancer une IA de vectorisation en local demande une carte graphique NVIDIA, c'est pourquoi la plupart des gens passent par une démo en ligne. Voyez nos mesures dans [IA image vers SVG contre vectorisation classique](/blog/ia-image-vers-svg-vs-vectorisation-classique)."},
    ],
    faq: [
      {
        q: "Un convertisseur PNG vers SVG en ligne est-il sûr ?",
        a: "Pour un fichier sans enjeu, oui dans la plupart des cas. Pour un fichier sensible, lisez la politique de confidentialité ou testez si le traitement se fait dans le navigateur en coupant la connexion après le chargement de la page."
      },
      {
        q: "Photoshop peut-il convertir un PNG en SVG ?",
        a: "Non, pas en vrai vectoriel. Photoshop ne trace pas les contours : un PNG réenregistré en SVG reste une image en pixels. Le SVG a aussi été retiré de « Exporter sous » en août 2021. Préparez l'image dans Photoshop si besoin, puis vectorisez-la avec Illustrator, Inkscape ou VectorPop."
      },
      {
        q: "Peut-on vectoriser un PNG sans Illustrator ?",
        a: "Oui. Inkscape le fait gratuitement, VectorPop le fait en quelques clics, et de nombreux convertisseurs en ligne proposent la même opération."
      },
      {
        q: "Peut-on vectoriser hors ligne ?",
        a: "Oui, avec un logiciel installé. Certains outils de navigateur continuent aussi de fonctionner une fois la page chargée, mais il faut le vérifier."
      },
      {
        q: "Peut-on obtenir un SVG en couleur ?",
        a: "Oui, à condition que l'outil gère la couleur : certains ne produisent que du noir et blanc. VectorPop propose des préréglages couleur et un préréglage noir et blanc."
      },
      {
        q: "Comment savoir si mon SVG contient une image cachée ?",
        a: "Ouvrez-le dans un éditeur de texte. Une balise image avec une longue suite de caractères indique un PNG enveloppé, alors que de vraies balises path indiquent du vectoriel."
      }
    ]
  },
  {
    slug: "logo-pour-decoupe-vinyle-cricut",
    title: "Logo pour la découpe vinyle (Cricut et autres) : vectoriser pour couper",
    metaTitle: "Logo pour découpe vinyle Cricut : vectoriser pour couper — VectorPop",
    description: "Peu de couleurs, peu de formes, des parties assez épaisses : comment vectoriser un logo pour une Cricut ou une Silhouette, avec des mesures réelles sur les réglages qui comptent.",
    image: {
      src: "/images/blog/vectorpop-logo-decoupe-vinyle-fr.jpg",
      alt: "Le même logo de 3 couleurs vectorisé trois fois : JPEG abîmé avec réglages par défaut, 9 couleurs et 99 formes ; JPEG abîmé avec Seuil fusion 40 et Anti-parasites 10, 3 couleurs et 70 formes ; PNG net de 600 pixels, 3 couleurs et 3 formes"
    },
    date: "2026-11-09",
    author: "Équipe VectorPop",
    lang: "fr",
    content: [
      { type: "p", text: "Pour découper un logo en vinyle avec une Cricut, une Silhouette ou une autre machine, il faut un SVG simple : autant de couleurs que de feuilles de vinyle, le moins de formes possible, et des parties assez épaisses pour survivre à l'échenillage. Le meilleur réglage reste la source : un PNG net et assez grand donne d'emblée un fichier propre, alors qu'un JPEG compressé multiplie les couleurs parasites et les petits morceaux. Vectorisez en aplats, fusionnez les teintes proches, filtrez les parasites, puis coupez un petit essai." },
      { type: "p", text: "Cet article part du logo et va jusqu'au fichier prêt à couper. Les chiffres viennent d'un test réel : le logo de démonstration de VectorPop (un éclair sur fond violet, 3 couleurs) vectorisé dans plusieurs conditions. Si votre SVG existe déjà et pose problème à la découpe, l'article [SVG pour Cricut : problèmes de vectorisation courants](/vectofix/blog/svg-pour-cricut-problemes-de-vectorisation-courants) est plus adapté." },
      { type: "h2", text: "Pourquoi une machine de découpe a-t-elle besoin d'un SVG ?" },
      { type: "p", text: "Une machine de découpe ne lit pas des pixels : elle promène une lame le long de contours. Un fichier vectoriel lui donne exactement cela, des tracés fermés qu'elle suit un par un. Un PNG importé tel quel oblige le logiciel de la machine à deviner les contours lui-même, avec beaucoup moins de contrôle que vous n'en avez au moment de vectoriser." },
      { type: "p", text: "Le SVG a un second avantage : il garde la même netteté à toutes les tailles. Le même fichier sert pour un autocollant de 5 cm et pour un lettrage de vitrine de 60 cm, ce qui n'est pas le cas d'un PNG agrandi, comme le montre [l'exemple du logo flou à l'agrandissement](/blog/logo-flou-a-l-agrandissement). Pour les formats acceptés par votre logiciel, vérifiez l'[aide Cricut](https://help.cricut.com) ou la documentation de votre machine : ils varient selon les logiciels et les versions." },
      { type: "h2", text: "Combien de couleurs garder, et comment ?" },
      { type: "p", text: "En découpe vinyle, une couleur égale une feuille, et en général un calque dans le logiciel de la machine. Un logo de 3 couleurs doit donc donner un SVG de 3 couleurs, pas 9. C'est là que la qualité de la source pèse le plus. Sur notre test, avec le préréglage « Logo plat (couleur) » et les réglages par défaut :" },
      { type: "ul", items: ["PNG net de 600 pixels : 3 couleurs, 3 formes. Le fichier est prêt à couper.", "Le même logo enregistré en JPEG très compressé : 9 couleurs et 99 formes. La compression a créé des teintes intermédiaires (des mauves pâles autour de l'éclair) que la vectorisation a fidèlement conservées."] },
      { type: "p", text: "Le réflexe serait de baisser le curseur « Couleurs ». Mauvaise idée : il règle la précision de la détection, pas le nombre exact de couleurs du résultat. À 2 ou 3 sur le PNG net, le blanc et le cyan de l'éclair ont fusionné en un seul bleu clair : le logo a perdu une vraie couleur. Le bon outil est « Fusion couleurs » avec le curseur « Seuil fusion » : passé de 24 (la valeur par défaut) à 40 sur le JPEG abîmé, il a ramené le résultat aux 3 vraies couleurs du logo, sans en sacrifier aucune. Au-delà, à 60, rien n'a changé." },
      { type: "p", text: "Pour un logo d'une seule couleur, le plus simple est le préréglage « Noir & blanc / trait » : il ne produit qu'un seul calque, quelle que soit la source. Sur notre JPEG abîmé, il a donné une seule couleur là où le préréglage couleur en trouvait 9." },
      { type: "h2", text: "Comment éviter les dizaines de petits morceaux ?" },
      { type: "p", text: "Une fois les couleurs réglées, reste le nombre de formes. Sur le JPEG abîmé, même ramené à 3 couleurs, le SVG contenait encore 85 formes : des fragments le long des bords, des points isolés dans le fond. Chacune est une pièce que la lame découpe et que vous devrez retirer à la pince. Le curseur « Anti-parasites » supprime les formes plus petites qu'un seuil : passé de 4 à 10, il a ramené le fichier à 70 formes. C'est mieux, mais on reste loin des 3 formes obtenues avec une bonne source." },
      { type: "p", text: "Conclusion du test : aucun réglage ne rattrape complètement une mauvaise image. Avant de toucher aux curseurs, cherchez la plus grande version du logo dont vous disposez, en PNG plutôt qu'en JPEG ; notre guide pour [convertir un JPG en SVG](/blog/convertir-jpg-en-svg) explique pourquoi. Les réglages servent ensuite à finir le travail, pas à le sauver." },
      { type: "p", text: "Si quelques formes indésirables subsistent, la version Pro de VectorPop permet de cliquer sur un aplat pour le supprimer (« Supprimer un aplat »). Pour un nettoyage plus poussé, union des morceaux, épaississement, simplification, la méthode pas à pas dans Inkscape est détaillée dans [comment nettoyer un vecteur avant la découpe vinyle](/vectofix/blog/nettoyer-un-vecteur-avant-la-decoupe-vinyle)." },
      { type: "h2", text: "Que faire des couleurs superposées ?" },
      { type: "p", text: "C'est le point que presque personne n'explique. VectorPop, comme beaucoup de vectoriseurs, produit des couleurs « empilées » : la couleur du fond est une forme pleine, et les autres couleurs sont posées par-dessus. Sur notre test, la forme violette passe entièrement sous l'éclair blanc et sous son contour cyan. À l'écran, on ne voit aucune différence. À la découpe, la feuille violette sera coupée en un seul bloc, sans trou à l'emplacement de l'éclair." },
      { type: "p", text: "Ce n'est pas forcément un défaut. Pour du vinyle superposé, où l'on pose les couleurs l'une sur l'autre, c'est même ce qu'on veut : le léger recouvrement évite qu'un jour apparaisse entre deux couleurs. En revanche, si vous voulez poser les couleurs côte à côte, sans épaisseur supplémentaire, il faut évider la couche du dessous avec l'outil de découpe de formes du logiciel de votre machine (Slice dans Cricut Design Space). Les deux approches sont comparées dans [l'article sur les SVG pour Cricut](/vectofix/blog/svg-pour-cricut-problemes-de-vectorisation-courants)." },
      { type: "h2", text: "Comment préparer le fichier avant la première découpe ?" },
      { type: "p", text: "Une fois le SVG exporté, quelques vérifications évitent de gâcher une feuille de vinyle :" },
      { type: "ul", items: ["Comptez les calques à l'import : il doit y en avoir autant que de couleurs prévues. S'il y en a plus, revenez à « Seuil fusion ».", "Mettez le logo à sa taille finale avant de juger les détails. Un trait qui paraît correct à l'écran peut être trop fin une fois réduit à 4 cm de large, et se déchirer à l'échenillage.", "Repérez les petites lettres et les pointes fines : sur un petit format, mieux vaut les épaissir ou simplifier le logo que d'espérer que la lame les respecte.", "Coupez un essai de petite taille sur une chute de vinyle avant la pièce définitive."] },
      { type: "p", text: "Pour les étapes de vectorisation elles-mêmes, avec les libellés exacts de l'interface, voyez [vectoriser un logo PNG pas à pas](/blog/vectoriser-un-logo-png-pas-a-pas). Un dernier point, qui n'a rien de technique : si le logo n'est pas le vôtre, une marque déposée ne se reproduit pas librement pour la vendre. Pour un usage commercial, demandez l'autorisation de son titulaire." },
      { type: "h2", text: "Quel outil utiliser pour vectoriser un logo à découper ?" },
      { type: "p", text: "Le logiciel de votre machine sait souvent transformer une image en contours, et cela suffit pour une forme d'une seule couleur bien contrastée. Pour un logo en plusieurs couleurs, un vectoriseur dédié donne plus de contrôle sur le nombre de couleurs, la fusion des teintes et le filtrage des parasites, c'est-à-dire précisément les trois réglages qui comptent en découpe." },
      { type: "p", text: "[VectorPop](/) fait ce travail sur votre ordinateur, sans envoyer l'image en ligne : 5 exports SVG gratuits, puis 39 € une fois pour la version Pro, sans abonnement. Le test de cet article a été fait avec la version courante et le logo de démonstration fourni avec le logiciel ; vos chiffres varieront selon votre logo, mais l'ordre de grandeur, une bonne source qui vaut mieux que tous les réglages, se vérifie à chaque fois." },
      { type: "h2", text: "Conclusion" },
      { type: "p", text: "Un bon fichier de découpe vinyle se joue en trois temps : partir de la meilleure source possible, régler la fusion des couleurs plutôt que le nombre de couleurs, filtrer les parasites. Vérifiez ensuite les couches superposées et la taille des détails, puis coupez un essai. Simple, épais, testé : c'est la règle qui épargne le plus de vinyle. Le même logo doit aussi être brodé ? Les contraintes changent : voyez [logo pour la broderie](/blog/logo-pour-la-broderie)." },
      { type: "p", text: "Pour aller plus loin : si votre logo doit aussi devenir un tampon, le cas du noir et blanc pur, avec ses pièges d'encre claire et de petits textes, est traité dans [logo pour un tampon](/blog/logo-pour-tampon)." },
      {"type": "p", "text": "Pour aller plus loin : pour un laser, qui grave ou coupe selon votre logiciel, les mêmes calques empilés posent la question du fond et des doublons. Les mesures sont dans [SVG pour la découpe laser et la gravure](/blog/logo-pour-gravure-laser)."},
    ],
    faq: [
      { q: "Quel format de fichier utiliser pour une Cricut ?", a: "Le SVG est le format vectoriel le plus courant pour la découpe. Les formats acceptés dépendent du logiciel de la machine et de sa version : vérifiez-les dans l'aide de votre fabricant." },
      { q: "Pourquoi mon SVG a-t-il plus de couleurs que mon logo ?", a: "Souvent parce que la source est un JPEG compressé : la compression crée des teintes intermédiaires que la vectorisation conserve. Partez d'un PNG net ou fusionnez les teintes proches (« Fusion couleurs », « Seuil fusion »)." },
      { q: "Faut-il baisser le nombre de couleurs pour avoir moins de calques ?", a: "Pas en premier. Dans notre test, baisser le curseur « Couleurs » a fusionné deux vraies couleurs du logo. Monter le seuil de fusion a supprimé les fausses teintes en gardant les vraies." },
      { q: "Pourquoi la couleur du fond est-elle découpée en un seul bloc ?", a: "Parce que les couleurs sont empilées : la forme du dessous passe sous les autres. C'est pratique pour du vinyle superposé ; pour poser les couleurs côte à côte, évidez-la dans le logiciel de la machine." },
      { q: "Peut-on découper une photo en vinyle ?", a: "Pas telle quelle : une photo contient des milliers de nuances. Il faut d'abord la simplifier en quelques aplats, et le résultat sera une interprétation graphique, pas une reproduction fidèle." },
    ]
  },
  {
    slug: "logo-pour-la-broderie",
    title: "Logo pour la broderie : préparer un fichier vectoriel simple",
    metaTitle: "Logo pour la broderie : préparer un fichier vectoriel — VectorPop",
    description: "Peu de couleurs, formes franches, détails assez gros : comment simplifier et vectoriser un logo avant de le confier à un brodeur, avec une mesure réelle sur les couleurs qu'un ombré fait apparaître.",
    image: {
      src: "/images/blog/vectorpop-logo-broderie-fr.jpg",
      alt: "Le même logo avec un ombré de gauche à droite vectorisé deux fois : réglages par défaut, 14 couleurs et 18 formes ; Seuil fusion 40, 7 couleurs et 9 formes. Chaque couleur est un changement de fil"
    },
    date: "2026-11-13",
    author: "Équipe VectorPop",
    lang: "fr",
    content: [
      { type: "p", text: "Pour la broderie, simplifiez : le moins de couleurs possible, des formes franches, aucun trait plus fin qu'un fil. Vectorisez le logo en aplats, fusionnez les teintes voisines, supprimez les taches, puis envoyez le SVG à votre brodeur, qui le numérise avec son propre logiciel. VectorPop prépare le dessin ; il ne produit pas le fichier que lit la machine." },
      { type: "p", text: "Un SVG propre ne fait pas la broderie à votre place, mais il évite au brodeur de nettoyer votre fichier avant de commencer. Cet article explique ce qu'il faut simplifier, ce que fait réellement le brodeur, et ce qu'un ombré ou un dégradé change au nombre de couleurs, avec une mesure faite sur le logo de démonstration de VectorPop." },
      { type: "h2", text: "Pourquoi un logo doit-il être simplifié pour la broderie ?" },
      { type: "p", text: "Une imprimante dépose des points minuscules ; une aiguille pose un fil qui a une largeur et une épaisseur. Un détail plus fin que le fil ne se brode pas, quelle que soit sa netteté à l'écran. Et chaque couleur est en principe un changement de fil, donc du temps de machine, ce qui explique que beaucoup d'ateliers limitent le nombre de couleurs ou facturent en conséquence." },
      { type: "p", text: "Les ateliers publient des minimums. [Custom Ink](https://www.customink.com/help_center/embroidery-design-tips) recommande par exemple un texte d'au moins 0,25 pouce de haut (environ 6,35 mm) et des traits d'au moins 0,05 pouce (environ 1,27 mm), et précise que les dégradés ne se brodent pas. D'autres ateliers donnent des chiffres un peu différents : ce sont des ordres de grandeur, pas une norme. Demandez les consignes de votre brodeur avant de simplifier." },
      { type: "h2", text: "Que fait le brodeur de votre fichier ?" },
      { type: "p", text: "Il numérise le logo : il le convertit en fichier de points en choisissant le type de point pour chaque zone, l'ordre de broderie, la densité et la direction des fils. Ce travail se fait dans un logiciel de broderie, souvent à la main pour un logo détaillé, parfois en partie automatiquement pour des formes simples. Le résultat est un fichier propre à la machine, dans un format de broderie, que VectorPop ne produit pas." },
      { type: "p", text: "Votre SVG sert de modèle. Plus il est simple, plus la numérisation est rapide et fidèle. Un fichier plein de petites taches oblige à les supprimer une à une ; un logo en trois aplats nets se numérise presque tel quel. Précisez aussi la taille finale et le support (polo, casquette, sac) : une casquette tolère moins de détails qu'un sweat." },
      { type: "h2", text: "Combien de couleurs garder, et que change un ombré ?" },
      { type: "p", text: "Le moins possible. Nous l'avons mesuré sur le logo de démonstration de VectorPop (un éclair sur fond violet, 3 couleurs), rendu à 600 pixels, avec le préréglage « Logo plat (couleur) » et les réglages par défaut :" },
      { type: "ul", items: ["Source nette : 3 couleurs, 4 formes. Rien à nettoyer.", "Même logo avec un ombré (assombri progressivement de gauche à droite, comme un effet d'ombre doux) : 14 couleurs et 18 formes. Le violet, le blanc et le cyan se sont découpés en bandes de teintes presque identiques.", "Même source, « Seuil fusion » passé de 24 à 40 : 7 couleurs et 9 formes.", "« Seuil fusion » à 60 : 7 couleurs et 8 formes, presque pas de gain en plus.", "Préréglage « Noir & blanc / trait » : une seule couleur, un seul tracé."] },
      { type: "p", text: "Deux enseignements. Un dégradé, même discret, se transforme en une série de couleurs que le brodeur devra regrouper, et le « Seuil fusion » aide beaucoup sans tout régler : il reste 7 couleurs pour un logo qui en compte réellement 3. Mieux vaut donc supprimer l'ombré à la source, en repartant du logo d'origine en aplats, que de compter sur les réglages. Si votre logo existe en version « une couleur » ou « deux couleurs », c'est la meilleure base pour la broderie." },
      { type: "p", text: "Attention à ne pas baisser le curseur « Couleurs » pour réduire le nombre de fils : il règle la précision de la détection, pas le nombre de couleurs du résultat, et peut fusionner deux vraies couleurs, comme nous l'avons constaté sur le même logo dans [l'article sur la découpe vinyle](/blog/logo-pour-decoupe-vinyle-cricut)." },
      { type: "h2", text: "Comment vectoriser le logo en pratique ?" },
      { type: "ul", items: ["Partez de la meilleure source : un PNG net et assez grand, pas une capture ni un JPEG compressé. La compression crée des teintes parasites que la vectorisation reproduit fidèlement, voir [convertir un JPG en SVG](/blog/convertir-jpg-en-svg).", "Choisissez le préréglage « Logo plat (couleur) », ou « Noir & blanc / trait » pour un logo d'une seule couleur.", "Cochez « Fusion couleurs » et montez « Seuil fusion » jusqu'à retrouver les vraies couleurs du logo.", "Montez « Anti-parasites » pour supprimer les petites taches ; en Pro, « Supprimer un aplat » permet de cliquer sur une forme pour l'enlever.", "Regardez le résultat à la taille finale de la broderie : un trait qui paraît correct à l'écran peut être trop fin une fois ramené à quelques centimètres."] },
      { type: "p", text: "Les étapes détaillées, avec les libellés exacts de l'interface, sont dans [vectoriser un logo PNG pas à pas](/blog/vectoriser-un-logo-png-pas-a-pas). Pour une mesure précise des formes trop fines à une taille donnée, l'article VectoFix [préparer un SVG pour la broderie](/vectofix/blog/preparer-un-svg-pour-la-broderie-eviter-les-micro-formes) compte, sur un vrai tracé, les zones plus étroites que 1,27 mm." },
      { type: "h2", text: "Que simplifier dans le dessin lui-même ?" },
      { type: "ul", items: ["Les traits très fins : épaississez-les ou supprimez-les, dans un éditeur vectoriel.", "Les petits textes : agrandissez-les ou retirez-les ; une ligne de texte en minuscules ne se brode pas à 6 cm de large.", "Les dégradés et les ombres : remplacez-les par des aplats.", "Les détails qui se touchent : un petit espace entre deux formes peut disparaître sous les points."] },
      { type: "p", text: "Prévoyez au besoin une version simplifiée du logo, réservée à la broderie, à côté de la version complète utilisée pour l'impression. Pour comprendre pourquoi les professionnels demandent un fichier vectoriel plutôt qu'une image, lisez [pourquoi les imprimeurs demandent un fichier vectoriel](/blog/pourquoi-imprimeurs-demandent-fichier-vectoriel)." },
      { type: "h2", text: "Quel outil utiliser pour préparer le logo ?" },
      { type: "p", text: "Un éditeur vectoriel peut tout faire, mais demande de la pratique. Pour transformer rapidement un PNG en aplats propres et contrôler la fusion des couleurs, [VectorPop](/) fonctionne sur votre ordinateur, sans envoyer le logo en ligne : 5 exports SVG gratuits, puis 39 € une fois pour la version Pro, sans abonnement. Il ne numérise pas pour la broderie : cette étape se fait chez le brodeur, avec son logiciel." },
      { type: "h2", text: "Conclusion" },
      { type: "p", text: "Pour la broderie, le bon fichier est un fichier simple : peu de couleurs, formes franches, détails assez gros. Vectorisez en aplats depuis une source propre, fusionnez les teintes, supprimez les taches, vérifiez à la taille finale, puis demandez ses consignes au brodeur avant de lui envoyer le SVG." },
      { type: "p", text: "Pour aller plus loin : un tampon n'a qu'une encre, comme une broderie a ses contraintes de finesse. Les mesures du préréglage noir et blanc (encre claire, petits textes, anneaux) sont dans [logo pour un tampon](/blog/logo-pour-tampon)." },
    ],
    faq: [
      { q: "VectorPop numérise-t-il pour la broderie ?", a: "Non. Il produit un SVG propre ; la numérisation, qui produit le fichier de points lu par la machine, se fait chez le brodeur avec son logiciel." },
      { q: "Combien de couleurs pour un logo brodé ?", a: "Le moins possible : chaque couleur est en principe un changement de fil. Dans notre test, un ombré léger a fait passer un logo de 3 à 14 couleurs avec les réglages par défaut." },
      { q: "Un dégradé peut-il être brodé ?", a: "Pas fidèlement : les ateliers conseillent des aplats. Remplacez le dégradé par quelques couleurs franches avant de vectoriser." },
      { q: "Un petit texte se brode-t-il ?", a: "Seulement s'il est assez grand et gras : un atelier recommande au moins 6 mm de haut. Demandez la limite à votre brodeur." },
      { q: "Quel format envoyer au brodeur ?", a: "Le SVG est un bon point de départ, mais demandez-lui ses consignes : certains acceptent aussi le PNG net, l'EPS ou le PDF." },
    ]
  },
  {
    slug: "retirer-le-fond-blanc-d-un-logo",
    title: "Retirer le fond blanc d'un logo (et obtenir un fond transparent)",
    metaTitle: "Retirer le fond blanc d'un logo : fond transparent en SVG — VectorPop",
    description: "Un logo sur fond blanc posé sur une couleur fait un carré blanc. Comment retirer un fond uni, quelle tolérance choisir (mesures réelles) et ce qui arrive au blanc voulu à l'intérieur du logo.",
    image: {
      src: "/images/blog/vectorpop-retirer-fond-blanc-fr.jpg",
      alt: "Le même logo posé sur un fond orange, trois fois : PNG sans retrait (carré blanc), JPEG qualité 30 avec tolérance 8 (résidus blancs), même JPEG avec tolérance 60 (bord net, mais l'éclair blanc est devenu un trou)"
    },
    date: "2026-11-16",
    author: "Équipe VectorPop",
    lang: "fr",
    content: [
      { type: "p", text: "Pour retirer un fond blanc, cochez « Enlever le fond » dans VectorPop et réglez « Tol. fond » : tout ce qui est proche de la couleur des quatre coins devient transparent avant la vectorisation. La fonction est dans la version gratuite. Une limite à connaître : elle efface cette couleur partout dans l'image, y compris un blanc voulu à l'intérieur du logo." },
      { type: "p", text: "Cet article explique quoi régler, ce que fait réellement la fonction (nous l'avons mesurée sur le logo de démonstration de VectorPop) et que faire quand le fond n'est pas uni." },
      { type: "h2", text: "Pourquoi un fond blanc pose-t-il problème ?" },
      { type: "p", text: "Un logo enregistré en PNG ou en JPEG sur fond blanc n'a pas de transparence : le blanc est une couleur comme une autre. Posé sur une photo, un tee-shirt, un site au fond coloré ou un document, il apparaît dans un rectangle blanc." },
      { type: "p", text: "Vectoriser le logo sans retirer le fond ne règle rien : le blanc est tracé comme un aplat de plus. Sur notre logo de démonstration, le résultat compte 4 tracés dont 2 blancs ; avec le fond retiré, il n'en reste que 2, le violet et le cyan. Un SVG gère très bien la transparence : une zone sans tracé est simplement vide, et le navigateur ou le logiciel de mise en page montre ce qu'il y a derrière." },
      { type: "h2", text: "Comment retirer un fond uni dans VectorPop ?" },
      { type: "ul", items: ["Ouvrez le logo dans VectorPop et choisissez le préréglage « Logo plat (couleur) ». L'application propose aussi une recette « Logo sur fond uni à retirer » qui règle ces options pour vous.", "Cochez « Enlever le fond ».", "Réglez « Tol. fond » (de 0 à 120, 32 par défaut) en regardant l'aperçu, qui se met à jour tout seul.", "Exportez en SVG."] },
      { type: "p", text: "La suppression de fond par couleur fait partie de ce que le palier gratuit garde, dans la limite de ses exports SVG. Les étapes générales de la vectorisation, avec les libellés exacts de l'interface, sont dans [vectoriser un logo PNG pas à pas](/blog/vectoriser-un-logo-png-pas-a-pas)." },
      { type: "h2", text: "Comment la fonction décide-t-elle ce qui est du fond ?" },
      { type: "p", text: "Elle prend la couleur des quatre coins de l'image (leur valeur médiane), puis rend transparent tout pixel dont la couleur est à une distance inférieure ou égale à la tolérance de cette couleur, la distance étant calculée sur les trois canaux rouge, vert et bleu. Tout cela se passe avant le tracé. Deux conséquences pratiques :" },
      { type: "ul", items: ["Les quatre coins doivent être du fond. Si le logo touche un coin (image rognée au ras) ou si le fond est un dégradé, la couleur estimée est fausse.", "Le test est global : tout pixel proche de la couleur du fond disparaît, qu'il touche le bord de l'image ou non."] },
      { type: "h2", text: "Quelle tolérance choisir ?" },
      { type: "p", text: "Nous avons mesuré sur le logo de démonstration (un éclair blanc cerclé de cyan sur un carré violet, rendu à 600 pixels sur fond blanc), avec le préréglage « Logo plat (couleur) » :" },
      { type: "ul", items: ["PNG net : de 0 à 120, le résultat est le même, 2 tracés et des coins transparents. Aucune tolérance particulière n'est nécessaire.", "Même logo enregistré en JPEG qualité 30 : tolérance 8, 182 tracés et des résidus blancs autour du logo ; tolérance 32 (la valeur par défaut), 47 tracés ; tolérance 60, 4 tracés et un bord net."] },
      { type: "p", text: "La compression JPEG sème des nuances de blanc cassé et de gris le long des bords ; la tolérance sert à les rattraper. Partez de 32, montez si des résidus restent, baissez si le logo perd ses teintes claires." },
      { type: "p", text: "Attention au sens inverse : une couleur claire du logo, proche du fond, disparaît aussi. Un gris très clair (235, 235, 235) est à une distance d'environ 35 du blanc pur : il survit à 32 et disparaît à 60." },
      { type: "h2", text: "Et le blanc voulu à l'intérieur du logo ?" },
      { type: "p", text: "C'est le piège principal. Dans notre logo, l'éclair est blanc : 4,75 % de l'image est du blanc entouré de couleur, contre 11,1 % de blanc de fond. Avec « Enlever le fond », l'éclair part avec le fond et laisse un trou, par lequel on voit ce qu'il y a derrière (de l'orange sur notre image). La fonction n'a pas d'option pour protéger ce blanc, et même une tolérance de 0 efface un blanc pur." },
      { type: "p", text: "Une parade que nous avons testée : donner à ce blanc une teinte très légèrement différente dans le fichier source, par exemple (250, 250, 250) au lieu de (255, 255, 255), puis baisser la tolérance à 8 ou moins. Dans notre essai, à 4 et à 8, l'éclair est resté (4,7 % de l'image encore claire et opaque) et le fond est parti (11 % de transparence) ; à 32, il a disparu. Le prix à payer : retoucher la source dans un éditeur d'images, et seulement sur une source nette, car sur un JPEG compressé une tolérance aussi basse laisse des résidus (voir plus haut)." },
      { type: "h2", text: "Et si le fond n'est pas uni ?" },
      { type: "p", text: "Photo, dégradé, ombre portée : la méthode par couleur ne suffit pas. VectorPop propose alors le « Détourage IA », conçu pour les fonds complexes. Il demande de télécharger un module d'environ 120 Mo (une seule fois), il est plus lent et exclu de l'aperçu automatique : il faut lancer « Vectoriser » soi-même. C'est une fonction Pro, que l'on peut tout de même essayer dans l'aperçu ; le verrou ne tombe qu'à l'export." },
      { type: "p", text: "Autre outil Pro, « Supprimer un aplat » : on clique une forme du SVG pour la retirer, ce qui convient à un fond qui est une forme distincte. Vérifiez le résultat : les couleurs étant empilées, une forme pleine peut rester dessous. Sur notre logo, un clic sur le fond a retiré les deux zones blanches (fond et éclair) mais n'a pas rendu les coins transparents, car le carré violet occupe toute l'image. Ce n'est donc pas un substitut à « Enlever le fond » pour un logo sur fond blanc." },
      { type: "h2", text: "Comment vérifier le résultat ?" },
      { type: "p", text: "Posez le logo sur une couleur franche, pas sur un fond blanc : un blanc de visionneuse masque les résidus blancs. Zoomez sur les bords et sur les zones claires à l'intérieur du logo. Si vous avez au contraire besoin d'un fond blanc voulu pour imprimer, la case « Fond blanc à l'export » ajoute un fond blanc aux fichiers SVG, PNG et PDF au lieu de la transparence." },
      { type: "p", text: "Pour d'autres usages où un fond de trop coûte cher, voir [logo pour découpe vinyle](/blog/logo-pour-decoupe-vinyle-cricut) (une forme de plus à découper) et [logo pour la broderie](/blog/logo-pour-la-broderie). Si la source est floue ou trop petite, commencez par [logo flou à l'agrandissement](/blog/logo-flou-a-l-agrandissement), et pour la méthode générale, le [guide complet de vectorisation](/blog/comment-vectoriser-une-image-guide-complet)." },
      { type: "h2", text: "Conclusion" },
      { type: "p", text: "Fond uni : « Enlever le fond » avec une tolérance autour de 32, plus haute pour un JPEG, plus basse si le logo contient des teintes claires. Blanc voulu à l'intérieur : teintez-le légèrement dans la source et baissez la tolérance. Fond complexe : outils Pro. Contrôlez toujours sur une couleur franche. Pour essayer sur votre logo, [VectorPop](/) fonctionne sur votre ordinateur, sans envoyer l'image sur Internet." },
      { type: "p", text: "Pour aller plus loin : pour un tampon, le fond n'est pas à effacer, c'est le seuil noir et blanc qui fait le tri. Voyez [logo pour un tampon](/blog/logo-pour-tampon)." },
      {"type": "p", "text": "Votre SVG existe déjà et affiche encore du blanc ou du noir ? Les causes possibles, testées une par une, sont dans [fond transparent en SVG](/blog/fond-transparent-svg)."},
    ],
    faq: [
      { q: "Peut-on retirer un fond blanc gratuitement ?", a: "Oui : « Enlever le fond » fait partie de la version gratuite de VectorPop, dans la limite des exports SVG du palier gratuit." },
      { q: "Pourquoi des résidus blancs restent-ils autour du logo ?", a: "À cause des nuances créées par la compression JPEG et le crénelage. Montez « Tol. fond » : dans notre test, 8 laisse des résidus, 32 en laisse peu et 60 les retire." },
      { q: "Pourquoi le blanc de mon logo disparaît-il aussi ?", a: "Parce que le test est global : tout pixel proche de la couleur du fond devient transparent, même au milieu du logo. Teintez légèrement ce blanc dans la source et baissez la tolérance." },
      { q: "Le SVG gère-t-il la transparence ?", a: "Oui. Une zone sans tracé est vide : le navigateur ou le logiciel de mise en page montre ce qu'il y a derrière." },
      { q: "Que faire d'un fond photo ou dégradé ?", a: "Utilisez le « Détourage IA » (fonction Pro, que l'on peut essayer dans l'aperçu) : la méthode par couleur ne convient qu'aux fonds unis." },
    ]
  },
  {
    slug: "logo-pour-une-bache-grand-format",
    title: "Logo pour une bâche ou un grand format : préparer le fichier",
    metaTitle: "Logo pour une bâche ou un grand format : préparer le fichier — VectorPop",
    description: "Bâche, roll-up, enseigne : pourquoi un PNG ne tient pas en grand format, ce qu'il faut demander à l'imprimeur et comment exporter un fichier vectoriel propre depuis VectorPop.",
    date: "2026-11-23",
    author: "Équipe VectorPop",
    lang: "fr",
    content: [
      { type: "p", text: "Pour une bâche ou tout autre grand format, partez du logo le plus grand dont vous disposez, vectorisez-le en aplats, contrôlez les courbes à fort zoom, exportez un SVG (ou un PDF vectoriel avec la version Pro) et demandez à l'imprimeur, avant d'envoyer quoi que ce soit, le format, le mode de couleur et la taille qu'il attend. Le fichier vectoriel se redessine à la taille voulue ; le reste se règle avec l'imprimeur." },
      { type: "p", text: "Cet article suit l'ordre du travail : pourquoi un PNG ne suffit pas (avec un calcul que vous pouvez refaire), ce qu'il faut demander à l'imprimeur, comment préparer le logo, ce que VectorPop exporte exactement, et comment contrôler le fichier avant l'envoi." },
      { type: "h2", text: "Pourquoi un PNG ne tient-il pas sur une bâche ?" },
      { type: "p", text: "Un PNG est une grille de pixels : sa netteté dépend du nombre de pixels par unité de longueur une fois imprimé, ce que l'on appelle la résolution (en points ou pixels par pouce, « ppp »). Le calcul est simple : pixels de l'image ÷ largeur imprimée en pouces. Prenons un logo de 600 pixels de large (une taille courante pour un PNG récupéré sur un site) imprimé sur une bâche de 3 mètres, soit environ 118 pouces : cela donne un peu plus de 5 ppp. Chaque pixel mesure alors 5 millimètres, et les bords du logo ressemblent à un escalier." },
      { type: "p", text: "À l'inverse, pour atteindre 100 ppp sur 3 mètres, il faudrait une image d'environ 11 800 pixels de large. Ce chiffre de 100 ppp n'est qu'un exemple de calcul, pas une exigence : la résolution attendue dépend du support et de la distance de lecture, et c'est l'imprimeur qui la fixe. Retenez l'ordre de grandeur : le grand format réclame des dizaines de fois plus de pixels que ce que contient un logo de site web." },
      { type: "p", text: "Un fichier vectoriel contourne le problème. Il ne contient pas de pixels mais des courbes décrites par des coordonnées : l'imprimeur peut les tracer à n'importe quelle taille, et le bord reste net. Pour comprendre pourquoi les imprimeurs l'exigent, lisez [pourquoi les imprimeurs demandent un fichier vectoriel](/blog/pourquoi-imprimeurs-demandent-fichier-vectoriel) ; pour voir le défaut d'un agrandissement, [logo flou à l'agrandissement](/blog/logo-flou-a-l-agrandissement)." },
      { type: "h2", text: "Que demander à l'imprimeur avant de commencer ?" },
      { type: "p", text: "Les exigences varient d'un imprimeur à l'autre et d'un support à l'autre : ne les supposez pas, demandez-les. Cinq questions couvrent l'essentiel :" },
      { type: "ul", items: ["Quel format de fichier acceptez-vous ? SVG, PDF vectoriel, EPS ou autre. Un imprimeur qui n'accepte que l'EPS ou l'AI ne lira pas directement un SVG.", "Quel mode de couleur ? Beaucoup d'imprimeurs travaillent en CMJN (cyan, magenta, jaune, noir), alors que les logos d'écran sont en RVB. Les couleurs imprimées peuvent différer de celles de l'écran : demandez comment ils veulent les couleurs de marque spécifiées (référence, valeurs).", "Quelle taille finale, et faut-il un fond perdu ? Le fond perdu est la marge de décor qui dépasse du format pour éviter un liseré blanc à la découpe ; sa valeur dépend du support.", "Le texte doit-il être converti en courbes ? Dans un logo vectorisé à partir d'une image, les lettres sont déjà des tracés : aucune police à fournir. Gardez malgré tout la police d'origine si vous devez un jour modifier le texte.", "Pouvez-vous fournir une épreuve ? Pour un grand tirage, un échantillon ou une épreuve couleur évite de découvrir un défaut sur la bâche finie."] },
      { type: "p", text: "Notez les réponses par écrit : elles décident du format d'export et de la façon de vérifier le fichier." },
      { type: "h2", text: "Comment préparer le logo avant de vectoriser ?" },
      { type: "ul", items: ["Partez de la plus grande source. Le logo d'origine (fichier du graphiste, ancien document) vaut mieux qu'une capture du site. Un PNG vaut mieux qu'un JPEG, dont la compression sème des teintes parasites autour des bords.", "Vectorisez en aplats. Pour un logo, le préréglage « Logo plat (couleur) » donne peu de couleurs et des formes nettes. Les étapes, avec les libellés exacts de l'interface, sont dans [vectoriser un logo PNG pas à pas](/blog/vectoriser-un-logo-png-pas-a-pas).", "Réglez le fond. Une bâche est souvent sur fond de couleur : un logo à fond blanc plaqué dessus donnerait un rectangle blanc. Voyez [retirer le fond blanc d'un logo](/blog/retirer-le-fond-blanc-d-un-logo) pour rendre le fond transparent sans perdre le blanc voulu à l'intérieur du logo.", "Gardez les couleurs de marque. Vérifiez que les teintes du SVG correspondent à celles du logo d'origine ; l'équivalence avec les références de l'imprimeur se règle ensuite avec lui."] },
      { type: "h2", text: "Que fait VectorPop à l'export, et que ne fait-il pas ?" },
      { type: "p", text: "Voici ce que le logiciel produit, d'après son fonctionnement :" },
      { type: "ul", items: ["SVG : au moment de l'export, VectorPop demande la « Taille du SVG » (côté long, avec des préréglages ou une valeur libre, ou « Taille d'origine »). Cette taille ne change que les dimensions déclarées dans le fichier : le tracé n'est pas refait, la netteté reste la même quelle que soit la valeur.", "PDF vectoriel : fonction de la version Pro. Le PDF est écrit à la taille intrinsèque du SVG, exprimée en points (1 point = 1/72 de pouce), c'est-à-dire pas à l'échelle réelle de votre bâche : l'imprimeur le met à l'échelle, ce qui ne dégrade rien puisque les tracés sont des courbes.", "PNG haute définition : également Pro, jusqu'à la taille que vous choisissez ; il reste une image de pixels, donc peu adapté à un grand format.", "Pas de CMJN : VectorPop travaille en couleurs d'écran (RVB). Si l'imprimeur exige du CMJN ou des tons directs, la conversion se fait chez lui ou dans un logiciel de mise en page.", "Pas de fond perdu ni de mise en page : VectorPop vectorise le logo, il ne compose pas la bâche. Placez le logo dans le gabarit fourni par l'imprimeur."] },
      { type: "p", text: "Côté tarifs : l'export SVG est gratuit dans la limite de 5 exports au total pour les nouvelles installations (3 par jour pour celles qui datent d'avant la version 2.0.0) ; le PDF vectoriel et le PNG haute définition demandent la version Pro, à 39 € une fois, sans abonnement. Si l'imprimeur accepte le SVG, le gratuit suffit pour un premier fichier ; sinon, l'aperçu vous permet d'essayer le tracé avant de décider." },
      { type: "h2", text: "Comment contrôler le fichier avant de l'envoyer ?" },
      { type: "ul", items: ["Zoomez fort : 400 % ou plus sur les angles, les lettres fines et les courbes. Un défaut invisible à l'écran à taille normale s'étale sur plusieurs millimètres sur une bâche de 2 ou 3 mètres.", "Comparez à l'original : le bouton « Comparer » de VectorPop ouvre une comparaison avant/après à glissière (original contre SVG) ; cherchez les détails perdus ou les morceaux parasites.", "Ouvrez le SVG ailleurs : dans un navigateur ou un autre logiciel de dessin, pour vérifier qu'il s'affiche pareil hors de VectorPop.", "Comptez les couleurs : un logo à 3 couleurs doit donner un fichier à 3 couleurs ; davantage signale des teintes parasites, souvent venues d'un JPEG.", "Demandez l'épreuve : pour un tirage important, c'est la seule vérification qui inclut les couleurs réelles."] },
      { type: "p", text: "Pour savoir de combien un tracé agrandi s'écarte de l'original, nous avons mesuré le cas d'un logo de démonstration porté à 2 mètres : l'article [convertir un logo PNG en SVG pour l'impression grand format](/vectofix/blog/convertir-un-logo-png-en-svg-pour-l-impression-grand-format) donne les écarts selon la résolution du PNG de départ. L'écart maximal passe d'environ 17,5 mm avec un PNG de 150 pixels à environ 2 mm avec un PNG de 2 400 pixels : partir d'une bonne source compte plus que n'importe quel réglage." },
      { type: "h2", text: "Conclusion" },
      { type: "p", text: "En grand format, deux choses décident du résultat : un fichier vectoriel issu de la meilleure source possible, et un accord préalable avec l'imprimeur sur le format, le mode de couleur et la taille. Faites le calcul des pixels si vous hésitez encore, vectorisez en aplats, exportez en SVG ou en PDF vectoriel, contrôlez à fort zoom, et demandez une épreuve pour un gros tirage. Pour essayer, [VectorPop](/) vectorise sur votre ordinateur, sans envoyer l'image en ligne." },
    ],
    faq: [
      { q: "Un PNG suffit-il pour une bâche ?", a: "En général non. Un PNG de 600 pixels de large imprimé sur 3 mètres tombe à environ 5 pixels par pouce : les bords paraissent en escalier. Un fichier vectoriel se redessine à la taille voulue." },
      { q: "Quel format de fichier envoyer à l'imprimeur ?", a: "Celui qu'il demande. Le SVG et le PDF vectoriel sont courants, mais certains imprimeurs veulent de l'EPS ou de l'AI : posez la question avant d'exporter." },
      { q: "VectorPop exporte-t-il en CMJN ?", a: "Non, VectorPop travaille en couleurs d'écran (RVB). Si l'imprimeur exige du CMJN ou des tons directs, la conversion se fait chez lui ou dans un logiciel de mise en page." },
      { q: "Le PDF de VectorPop est-il à l'échelle de la bâche ?", a: "Non : il est écrit à la taille intrinsèque du SVG, en points. Comme il est vectoriel, l'imprimeur peut l'agrandir à la taille voulue sans perte de netteté." },
      { q: "Peut-on exporter en gratuit pour un grand format ?", a: "L'export SVG est gratuit dans la limite de 5 exports au total (nouvelles installations). Le PDF vectoriel et le PNG haute définition demandent la version Pro, à 39 € une fois." },
    ]
  },
  {
    slug: "qu-est-ce-qu-un-fichier-vectoriel",
    title: "Qu'est-ce qu'un fichier vectoriel ? Explication simple",
    metaTitle: "Fichier vectoriel : définition simple et test — VectorPop",
    description: "Ce que contient vraiment un fichier vectoriel (SVG, PDF, EPS, AI), ce qui le distingue d'un PNG, et comment vérifier en une minute que le vôtre en est un.",
    image: {
      src: "/images/blog/vectorpop-fichier-vectoriel-fr.jpg",
      alt: "Le même dessin enregistré de deux façons : à gauche une grille de 24 × 24 cases de couleur, à droite un cercle et un triangle définis par leurs points, avec les deux lignes de code SVG correspondantes",
    },
    date: "2026-11-25",
    author: "Équipe VectorPop",
    lang: "fr",
    content: [
      { type: "p", text: "Un fichier vectoriel décrit une image par des formes (points, lignes, courbes, couleurs) au lieu d'une grille de pixels. Le logiciel qui l'ouvre redessine ces formes à la taille demandée : le résultat reste net sur une carte de visite comme sur une enseigne. Les formats les plus courants sont le SVG, le PDF, l'EPS et l'AI, mais l'extension ne suffit pas : un fichier .svg ou .pdf peut très bien ne contenir qu'une image." },
      { type: "p", text: "Plutôt que de rester sur la théorie, cet article ouvre un vrai fichier vectoriel pour montrer ce qu'il y a dedans, donne des poids mesurés, puis explique comment vérifier que le vôtre en est vraiment un avant de l'envoyer à un prestataire." },
      { type: "h2", text: "Que contient réellement un fichier vectoriel ?" },
      { type: "p", text: "Du texte, dans le cas du SVG. Voici le dessin de l'image ci-dessus, un triangle blanc dans un disque violet. Il tient en deux instructions :" },
      { type: "ul", items: ["<circle cx=\"50\" cy=\"50\" r=\"45\" fill=\"#6D28D9\"/>", "<path d=\"M35 30 L75 50 L35 70 Z\" fill=\"#FFFFFF\"/>"] },
      { type: "p", text: "La première dit : un cercle centré au point (50, 50), de rayon 45, rempli de violet. La seconde : aller au point (35, 30), tracer une ligne jusqu'à (75, 50), puis jusqu'à (35, 70), fermer la forme, la remplir de blanc. Avec la balise d'en-tête qui les entoure, le fichier complet pèse 172 octets. Remplacez 45 par 30 dans un éditeur de texte, enregistrez, et le disque rétrécit : c'est ce que l'on veut dire quand on dit qu'un vectoriel reste modifiable." },
      { type: "p", text: "Un logo réel suit le même principe avec davantage de points. Notre logo de démonstration, tracé par VectorPop à partir d'un PNG de 600 pixels (préréglage « Logo plat »), donne 4 tracés en 3 couleurs, décrits par environ 260 segments. Toute l'image est là : il n'y a aucun pixel dans le fichier." },
      { type: "h2", text: "Quelle est la différence avec une image en pixels ?" },
      { type: "p", text: "Une image matricielle (PNG, JPG, WebP) est un quadrillage. En 24 × 24 pixels, notre dessin devient 576 cases, chacune avec sa couleur ; le cercle et le triangle n'existent plus en tant que tels, il ne reste que des cases violettes, blanches et intermédiaires. Agrandir l'image revient à agrandir les cases, d'où le flou ou l'effet d'escalier expliqué dans [logo flou à l'agrandissement](/blog/logo-flou-a-l-agrandissement)." },
      { type: "p", text: "Pour un vectoriel, changer de taille ne touche pas aux formes. Nous l'avons vérifié en demandant à VectorPop de redimensionner le logo tracé à 10 000 pixels : les tracés sont restés strictement identiques, seules les dimensions annoncées en tête de fichier ont changé, pour 26 octets de plus." },
      { type: "p", text: "Le poids mérite une nuance, car « un vectoriel est toujours plus léger » est faux. Nos mesures :" },
      { type: "ul", items: ["Dessin simple (disque et triangle) : 172 octets en SVG, contre environ 29 Ko en PNG de 1 000 pixels et 165 Ko en PNG de 4 000 pixels.", "Logo tracé automatiquement : 18,7 Ko en SVG, contre 19,7 Ko pour le PNG de 600 pixels dont il est issu. Presque égalité ; l'écart se creuse en grand, le même logo en PNG de 4 000 pixels pesant 193 Ko.", "Paysage détaillé (un fond d'écran réduit à 1 000 pixels) : 81 Ko en JPG, mais 968 Ko une fois vectorisé, avec 934 tracés et 459 couleurs. Douze fois plus lourd, pour un résultat moins fidèle."] },
      { type: "p", text: "Le vectoriel gagne donc quand l'image se résume à quelques formes, et perd quand elle est faite de nuances. Pour choisir selon l'usage, voyez [SVG ou PNG : de quel format avez-vous besoin](/blog/svg-vs-png-lequel-choisir)." },
      { type: "h2", text: "Quels sont les formats de fichiers vectoriels ?" },
      { type: "ul", items: ["SVG : le format vectoriel du web, écrit en XML, donc lisible dans un éditeur de texte. Les navigateurs, Inkscape, Figma ou Illustrator l'ouvrent.", "PDF : un conteneur. Il peut renfermer des tracés, du texte, des images, ou les trois sur la même page. Très répandu en imprimerie.", "EPS : plus ancien, encore demandé par certains imprimeurs et ateliers.", "AI : le format de travail d'Adobe Illustrator."] },
      { type: "p", text: "À l'inverse, PNG, JPG, WebP, GIF et BMP sont matriciels. VectorPop exporte en SVG, et en PDF vectoriel avec la version Pro ; il ne produit ni EPS ni AI. Si un prestataire les exige, la conversion se fait dans un logiciel de dessin à partir du SVG ou du PDF. Le plus simple reste de lui demander ce qu'il accepte : nous expliquons ses raisons dans [pourquoi les imprimeurs demandent un fichier vectoriel](/blog/pourquoi-imprimeurs-demandent-fichier-vectoriel)." },
      { type: "h2", text: "Comment vérifier qu'un fichier est vraiment vectoriel ?" },
      { type: "p", text: "Renommer logo.png en logo.svg ne convertit rien, et certains convertisseurs se contentent d'envelopper l'image dans un fichier SVG. L'éditeur de CorelDRAW le rappelle : une extension EPS, SVG ou PDF [ne garantit pas un contenu vectoriel](https://learn.corel.com/tutorials/what-is-a-vector-file/). C'est prévu par le format lui-même : le SVG possède une balise image faite pour [afficher des fichiers matriciels](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/image). Trois tests rapides :" },
      { type: "ul", items: ["Le zoom, pour tous les formats : agrandissez à 800 % ou plus sur un bord courbe. Un bord qui reste net est un tracé ; un bord qui se brouille ou montre des carrés est une image. À 100 %, les deux se ressemblent.", "L'éditeur de texte, pour un SVG : ouvrez-le avec le Bloc-notes. Des balises path, circle, rect ou polygon signalent des formes ; une balise image suivie d'une longue suite de caractères signale un PNG caché.", "La sélection, pour un PDF, un EPS ou un SVG : ouvrez le fichier dans un logiciel de dessin comme Inkscape et cliquez sur une lettre du logo. Si vous pouvez la sélectionner et changer sa couleur, c'est un tracé ; si tout le logo se sélectionne comme un rectangle unique, commencez par dégrouper, et s'il n'y a rien à dégrouper, c'est sans doute une image."] },
      { type: "p", text: "Nous avons fabriqué le faux pour comparer. Le PNG de 600 pixels de notre logo, enveloppé dans un SVG : 0 tracé, 1 image, et 26,4 Ko, soit un tiers de plus que le PNG lui-même. Il s'ouvre partout et porte la bonne extension, mais il devient flou comme l'original. Même expérience en PDF : le PNG collé donne 1 image et 0 dessin vectoriel, alors que le PDF exporté par VectorPop contient 0 image et 8 dessins vectoriels." },
      { type: "p", text: "Un fichier peut aussi être mixte : des lettres en tracés et un pictogramme en image, par exemple. Zoomez donc sur chaque élément, pas seulement sur le premier qui vous tombe sous les yeux." },
      { type: "h2", text: "Quand un fichier vectoriel n'est-il pas le bon choix ?" },
      { type: "p", text: "Pour une photo, une capture d'écran, une texture ou une illustration peinte, gardez un format en pixels. La mesure du paysage le montre : il faut des centaines de formes pour approcher les nuances, et le fichier gonfle. Autre cas, les plateformes qui refusent le SVG : prévoyez alors un PNG exporté à la bonne taille depuis votre fichier vectoriel, qui reste l'original à conserver." },
      { type: "p", text: "Et un fichier vectoriel n'est pas automatiquement un bon fichier. Un tracé peut être net et pourtant truffé de morceaux parasites ou de points inutiles ; l'article [trop de nœuds dans un SVG](/vectofix/blog/trop-de-noeuds-svg-probleme-machines-de-decoupe) montre pourquoi cela gêne les machines de découpe." },
      { type: "h2", text: "Comment obtenir un fichier vectoriel ?" },
      { type: "ul", items: ["Retrouver l'original : demandez au graphiste ou à l'agence le fichier source (AI, EPS, SVG, PDF). C'est toujours la meilleure version, car rien n'a été deviné.", "Le dessiner : dans Inkscape, Illustrator ou un autre logiciel vectoriel. Adapté aux formes simples, long pour un logo complexe.", "Vectoriser une image existante : le logiciel repère les contours et les redessine en courbes. C'est une reconstruction, pas une récupération : plus l'image de départ est propre, plus elle est juste."] },
      { type: "p", text: "Pour la troisième voie, le [guide complet pour vectoriser une image](/blog/comment-vectoriser-une-image-guide-complet) compare les méthodes, et [vectoriser un logo PNG pas à pas](/blog/vectoriser-un-logo-png-pas-a-pas) détaille les réglages. [VectorPop](/) fait ce travail sur votre ordinateur, sans envoyer l'image en ligne : 5 exports SVG gratuits au total, puis 39 € une seule fois pour la version Pro." },
      { type: "h2", text: "Conclusion" },
      { type: "p", text: "Un fichier vectoriel contient des formes, une image matricielle contient des cases de couleur : tout le reste en découle, de la netteté à la découpe. Retenez surtout que l'extension ne prouve rien. Avant d'envoyer un « fichier vectoriel », zoomez à 800 % et, pour un SVG, jetez un œil au texte : une minute suffit pour éviter un aller-retour avec l'imprimeur." },
    ],
    faq: [
      { q: "Un SVG est-il toujours vectoriel ?", a: "Non. Le SVG est un format vectoriel, mais il peut contenir une image PNG ou JPG enveloppée. Ouvrez-le dans un éditeur de texte : des balises path, circle ou rect signalent des formes, une balise image signale des pixels." },
      { q: "Un PDF est-il un fichier vectoriel ?", a: "Il peut l'être. Un PDF est un conteneur qui accepte tracés, texte et images. Zoomez à 800 % : si les bords restent nets, l'élément est vectoriel ; s'ils se brouillent, c'est une image." },
      { q: "Un JPG ou un PNG peut-il être vectoriel ?", a: "Non, ce sont des formats en pixels. Renommer le fichier n'y change rien : il faut le vectoriser, c'est-à-dire redessiner ses contours en courbes." },
      { q: "Un fichier vectoriel est-il toujours plus léger ?", a: "Non. Un dessin simple pèse très peu (172 octets dans notre exemple), mais un paysage vectorisé est passé de 81 Ko en JPG à 968 Ko en SVG." },
      { q: "Comment ouvrir un fichier vectoriel sans Illustrator ?", a: "Un SVG s'affiche dans n'importe quel navigateur récent et se modifie gratuitement avec Inkscape, qui ouvre aussi les PDF." },
    ],
  },
  {
    slug: "logo-pour-tampon",
    title: "Logo pour un tampon : préparer un fichier noir et blanc net",
    metaTitle: "Logo pour tampon : fichier SVG noir et blanc net — VectorPop",
    description: "Un tampon n'imprime qu'une couleur : comment vectoriser un logo en noir et blanc, éviter l'encre claire qui disparaît, contrôler petits textes et traits fins.",
    image: {
      src: "/images/blog/vectorpop-logo-tampon-fr.jpg",
      alt: "Le même tampon rond vectorisé avec le préréglage Noir et blanc : encre claire en source, SVG vide avec le contraste à 0, tampon retrouvé avec le contraste à +50",
    },
    date: "2026-12-02",
    author: "Équipe VectorPop",
    lang: "fr",
    content: [
      { type: "p", text: "Un tampon n'imprime qu'une couleur, sans dégradé ni demi-teinte : le fichier à fournir est un dessin noir et blanc net, sans petits détails. Avec VectorPop, on utilise le préréglage « Noir & blanc / trait ». Mais ce sont ses limites qui comptent plus que ses réglages : la frontière entre noir et blanc est fixe, les traits fins ne sont pas épaissis, et les petits textes s'abîment si l'image de départ est trop petite." },
      { type: "p", text: "Plutôt que de répéter des conseils génériques, nous avons passé un tampon rond de test dans le préréglage (600 pixels, un double anneau, deux lignes de texte, un filet fin et une mention en petit) et mesuré ce qui tient, ce qui disparaît et ce qu'il faut vérifier avant d'envoyer le SVG à un fabricant." },
      { type: "h2", text: "Pourquoi un tampon demande-t-il du noir et blanc pur ?" },
      { type: "p", text: "L'encre d'un tampon dépose une seule teinte : une zone est encrée ou elle ne l'est pas. Un dégradé, une ombre ou un gris clair n'ont donc aucun sens, et un logo en couleurs doit être ramené à une seule couleur avant la fabrication. La couleur de l'encre se choisit en général à part, par l'encreur ou à la commande (à confirmer auprès de votre fabricant) : le fichier, lui, est noir." },
      { type: "p", text: "Le préréglage « Noir & blanc / trait » est fait pour cela. Il trace en mode binaire : l'image est d'abord convertie en niveaux de gris, puis chaque pixel devient noir ou blanc avant le tracé. Sur notre tampon de test, le SVG obtenu ne contient qu'une couleur (#000000), 25 tracés et pèse environ 23 Ko. Si votre logo est en couleurs ou très détaillé, le [guide pour vectoriser une image](/blog/comment-vectoriser-une-image-guide-complet) explique la démarche générale ; ici, on traite le cas à une seule encre." },
      { type: "h2", text: "Pourquoi une encre claire donne-t-elle un SVG vide ?" },
      { type: "p", text: "Le seuil entre noir et blanc est fixé à 128 sur 255 et n'a pas de curseur. Un pixel plus foncé devient noir, un pixel plus clair disparaît. Seule compte la luminosité de la couleur, pas sa teinte : un rouge franc (200, 30, 30, soit un gris d'environ 81) passe sans problème, un bleu clair (80, 120, 255, gris d'environ 123) aussi, mais un orange vif (255, 140, 0, gris d'environ 158) a donné un SVG vide, sans aucun tracé." },
      { type: "p", text: "Le basculement est brutal. Nous avons refait le même tampon avec une encre de plus en plus pâle, sur un fond gris papier (niveau 235) :" },
      { type: "ul", items: ["Encre au niveau 60, 120 ou 128 : 25 tracés, le tampon est complet.", "Encre au niveau 140 ou 170 : 0 tracé, un fichier de 174 octets qui ne contient rien."] },
      { type: "p", text: "Ce cas n'a rien de théorique : la photo d'un tampon à l'encre bleu pâle, ou un scan trop clair, tombe facilement du mauvais côté. Le curseur « Contraste » (de −50 à +50, dans les retouches d'image) peut rattraper la situation : sur l'encre au niveau 140, +50 redonne 24 tracés et le tampon revient, comme sur l'image ci-dessus. Le rattrapage a pourtant ses limites. Sur une page de texte de test, +50 retrouvait l'encre au niveau 150 (16 tracés), seulement 5 tracés au niveau 160, et rien à 170. Et dans notre essai sur le tampon, le petit tiret de « LYON - 2026 » avait disparu à +50. Si l'encre est vraiment pâle, mieux vaut refaire la photo ou le scan avec plus de contraste que compter sur le curseur." },
      { type: "p", text: "À l'inverse, le seuil est une bonne protection contre le bruit. Une source JPEG très compressée (qualité 30), sur un fond gris papier avec une encre foncée, a donné 25 tracés, comme la source propre, que le curseur « Anti-parasites » soit à 0, 4 ou 10. Le grain léger est absorbé avant même le tracé." },
      { type: "h2", text: "Quelle épaisseur de trait, et VectorPop peut-il épaissir ?" },
      { type: "p", text: "Le tracé reproduit l'épaisseur de la source, il ne l'augmente pas. Sur une page de lignes de 1 à 8 pixels (image de 600 pixels), chaque ligne est ressortie avec exactement sa largeur d'origine, que « Anti-parasites » soit à 0, 2, 4 ou 8 : ce curseur supprime les petites taches, pas les traits fins. Il n'existe pas de réglage « épaissir » dans VectorPop." },
      { type: "p", text: "Ce qui compte pour le fabricant, c'est l'épaisseur réelle sur le tampon, pas en pixels. Elle se calcule : largeur du tampon en millimètres, divisée par la largeur de l'image en pixels, multipliée par l'épaisseur du trait en pixels. Exemple : un trait de 2 pixels dans une image de 600 pixels, pour un tampon de 40 mm de large, fait environ 0,13 mm. Ce chiffre illustre le calcul, ce n'est pas un seuil : le minimum acceptable dépend du fabricant et du procédé, il faut donc le lui demander avant de dessiner." },
      { type: "p", text: "Si un trait est trop fin, deux solutions : l'épaissir dans le dessin d'origine avant de vectoriser, ou dilater le tracé après coup dans un logiciel de dessin (la commande « Dilater » d'Inkscape est détaillée dans [nettoyer un vecteur avant la découpe vinyle](/vectofix/blog/nettoyer-un-vecteur-avant-la-decoupe-vinyle)). Dans les deux cas, gardez un œil sur les petits creux des lettres comme le e ou le a : épaissir les referme. Sur l'effet du curseur « Anti-parasites », [pourquoi les petits détails disparaissent](/vectofix/blog/pourquoi-les-petits-details-disparaissent-en-convertissant-png-en-svg) donne les mesures." },
      { type: "h2", text: "Jusqu'à quelle taille de texte le tracé reste-t-il lisible ?" },
      { type: "p", text: "Nous avons tracé la mention « LYON 2026 Atelier » à huit tailles de police sur une image de 600 pixels, puis comparé le SVG redessiné à la source. Le score va de 0 (rien en commun) à 1 (identique) :" },
      { type: "ul", items: ["Corps de 8 pixels : 0,20. De 10 pixels : 0,42. De 12 pixels : 0,69.", "Corps de 14 pixels : 0,82. De 18 pixels : 0,85. De 24 pixels : 0,88.", "Corps de 32 pixels : 0,91. De 40 pixels : 0,93, le maximum de notre essai."] },
      { type: "p", text: "Sous 12 pixels de corps, soit 2 % de la largeur de l'image, les lettres s'empâtent ou se perdent. À partir de 14 pixels, le texte est correct. La parade est la résolution de la source, pas l'agrandissement : en redessinant la même page à deux fois la taille (1 200 pixels, texte deux fois plus grand en pixels), les lignes équivalentes à 8-14 pixels passent de 0,20-0,82 à 0,83-0,90. VectorPop travaille sur une image de 2 048 pixels au plus (au-delà, elle est réduite avant le tracé) : inutile d'aller plus loin." },
      { type: "p", text: "Attention, agrandir un petit PNG flou ne crée aucune information. Il faut une source plus définie : l'export du fichier d'origine, ou une nouvelle photo. Pour les cas extrêmes, voyez [vectoriser un logo basse résolution sans perdre les détails](/vectofix/blog/vectoriser-un-logo-basse-resolution-sans-perdre-les-details) et [logo flou à l'agrandissement](/blog/logo-flou-a-l-agrandissement)." },
      { type: "h2", text: "Comment contrôler le tracé avant d'envoyer le fichier ?" },
      { type: "ul", items: ["Superposez avec « Comparer » : la glissière avant/après de VectorPop montre les lettres bouchées, les traits perdus et les creux refermés. Regardez surtout les petits textes.", "Cherchez les défauts sur les cercles. Dans nos essais, le rayon extérieur d'un anneau tracé s'écarte parfois du cercle d'origine : de 0,2 % à 1,4 % de la largeur de l'image sur des sources lissées de 600 à 2 400 pixels, et jusqu'à 5,8 % sur un cas (anneau non lissé de 600 pixels, qui bombait d'un côté). Nous n'avons pas trouvé de règle : les curseurs « Coins », « Anti-parasites » et « Netteté » n'y changeaient presque rien, et une source plus grande n'améliorait pas toujours (1,4 % en 1 200 pixels). Un anneau est donc le premier endroit où chercher un défaut.", "Imprimez le SVG à la taille réelle du tampon et lisez-le : tout doit rester lisible, les petits textes en particulier."] },
      { type: "p", text: "Reste l'envoi. VectorPop exporte du SVG (5 exports gratuits au total sur une installation récente, puis 39 € une seule fois pour la version Pro) et, avec Pro, un PDF vectoriel ; il ne produit ni EPS ni AI. À l'export SVG, il demande la taille du fichier (côté long) : donnez celle que le fabricant attend. Demandez-lui aussi le format qu'il accepte, la taille de texte minimale et l'épaisseur de trait minimale : ce sont ses chiffres qui comptent, pas les nôtres." },
      { type: "h2", text: "Conclusion" },
      { type: "p", text: "Un bon fichier de tampon se résume à trois vérifications : une encre assez foncée pour franchir le seuil de 128, des traits et des textes assez gros à la taille réelle, et un tracé contrôlé à l'écran, anneaux compris. Si le même logo doit aussi servir à la broderie ou à la découpe de vinyle, les contraintes sont voisines mais pas identiques : voyez [logo pour la broderie](/blog/logo-pour-la-broderie) et [logo pour la découpe vinyle](/blog/logo-pour-decoupe-vinyle-cricut). [VectorPop](/) fait ce tracé sur votre ordinateur, sans envoyer le logo en ligne, comme l'explique [vectoriser sans envoyer sur Internet](/blog/vectoriser-sans-envoyer-sur-internet)." },
      { type: "p", text: "Pour aller plus loin : toute la conversion en cinq étapes ordonnées, avec des mesures sur quatre types d'image, est dans [PNG vers SVG : la méthode complète](/blog/png-vers-svg-methode-complete)." },
      {"type": "p", "text": "Pour aller plus loin : un laser peut aussi graver un tampon ou un tampon-bois. Ce que contient le SVG (contours fermés, fond, îlots des lettres) est mesuré dans [SVG pour la découpe laser et la gravure](/blog/logo-pour-gravure-laser)."},
    ],
    faq: [
      { q: "Quel préréglage choisir pour un tampon ?", a: "« Noir & blanc / trait », qui convertit l'image en deux couleurs avant le tracé. Si le logo contient des couleurs ou des gris, le résultat dépend de leur luminosité : un gris plus clair que 128 sur 255 disparaît." },
      { q: "Peut-on régler le seuil entre noir et blanc ?", a: "Non, il est fixé à 128 sur 255. Pour l'influencer, utilisez le curseur « Contraste » (de −50 à +50) ou reprenez l'image de départ avec une encre plus foncée." },
      { q: "Un dégradé passe-t-il sur un tampon ?", a: "Non : une zone est encrée ou non. Le seuil ramène chaque pixel au noir ou au blanc ; vérifiez le résultat avec « Comparer »." },
      { q: "Quelle taille de texte minimale pour un tampon ?", a: "Elle dépend du fabricant, à qui il faut la demander. Dans notre essai sur une image de 600 pixels, les textes de moins de 12 pixels de corps (2 % de la largeur) s'abîment ; une source plus grande aide." },
      { q: "Quel format envoyer au fabricant ?", a: "Celui qu'il accepte. VectorPop exporte du SVG (gratuit dans la limite de 5 exports au total) et un PDF vectoriel avec la version Pro ; il ne produit ni EPS ni AI." },
    ],
  },
  {
    slug: "png-vers-svg-methode-complete",
    title: "PNG vers SVG : la méthode complète, de l'image au fichier propre",
    metaTitle: "PNG vers SVG : la méthode complète pour un fichier propre — VectorPop",
    description: "Comment transformer un PNG en SVG exploitable : quelles images s'y prêtent, les cinq étapes (source, préréglage, réglages, fond, contrôle) et nos mesures sur quatre types d'image.",
    image: {
      src: "/images/blog/vectorpop-png-vers-svg-fr.jpg",
      alt: "Tableau de résultats mesurés : quatre images PNG (logo, dessin au trait, icône, photo) vectorisées avec VectorPop, avec le poids avant et après et le nombre de tracés",
    },
    date: "2026-12-04",
    author: "VectorPop Team",
    lang: "fr",
    content: [
      { type: "p", text: "Pour transformer un PNG en SVG propre, suivez cinq étapes : partez de la meilleure source possible, choisissez le préréglage qui correspond au type d'image, ajustez les couleurs et le filtre anti-parasites, réglez le fond, puis comparez le résultat à l'original avant d'exporter. Le SVG obtenu est une approximation redessinée du PNG : excellente pour les logos, les icônes et les dessins en aplats, décevante pour les photos." },
      { type: "p", text: "Cet article donne la méthode, dans l'ordre. Pour les principes d'abord, lisez [le guide complet pour vectoriser une image](/blog/comment-vectoriser-une-image-guide-complet) ; si vous n'avez qu'un logo, [vectoriser un logo PNG pas à pas](/blog/vectoriser-un-logo-png-pas-a-pas) approfondit ce cas. Ici, on commence par une question que les guides sautent : quels PNG valent la peine d'être convertis ? Pour y répondre, nous avons passé quatre types d'image dans VectorPop et mesuré le résultat." },
      { type: "h2", text: "Quelles images PNG se convertissent bien en SVG ?" },
      { type: "p", text: "Le 4 décembre 2026, nous avons vectorisé quatre sources avec chacun des trois préréglages de VectorPop, sur un PC ordinaire : un logo plat à trois couleurs (600 px, 19,7 Ko), un dessin noir avec un anneau, un zigzag et du texte (600 px, 8,9 Ko), une icône d'application à deux couleurs (256 px, 1,4 Ko) et un fond d'écran photographique fourni avec Windows, réduit à 1 000 px (463 Ko). Pour chaque résultat, nous avons mesuré le poids du SVG, le nombre de formes (tracés) et l'écart moyen avec la source, de 0 (identique) à 255, une fois le SVG redessiné à la taille de la source." },
      { type: "ul", items: [
        "Logo plat, préréglage « Logo plat (couleur) » : 18,7 Ko, 4 tracés, 3 couleurs, écart de 0,4. C'est le cas où la conversion est presque invisible.",
        "Dessin au trait, préréglage « Noir & blanc / trait » : 13,7 Ko, 5 tracés, une seule couleur, écart de 2,4. Le préréglage « Logo plat » y a trouvé 3 couleurs au lieu d'une, parce que les pixels gris du bord du PNG comptent comme des couleurs.",
        "Petite icône : le SVG pèse 5,4 Ko, près de quatre fois plus que le PNG de 1,4 Ko, pour 3 tracés. Un fichier vectoriel n'est pas toujours plus léger que l'image dont il vient.",
        "Photo : 564 Ko et 494 tracés avec « Logo plat » (274 couleurs), 782 Ko et 935 tracés avec « Logo couleur détaillé » (580 couleurs), et un écart de 7,7 et 6,9, le plus élevé de tous. Le SVG est plus lourd que le PNG de 463 Ko et a l'allure d'une affiche.",
      ] },
      { type: "p", text: "La règle est simple : une image faite d'aplats de couleur et de bords nets se convertit bien ; une image faite de dégradés, de textures et de bruit photographique non, quel que soit l'outil. Pour une photo à conserver, gardez le PNG ou le JPG. Si c'est un JPG que vous avez, voyez [convertir un JPG en SVG](/blog/convertir-jpg-en-svg)." },
      { type: "h2", text: "Comment préparer la source avant de convertir ?" },
      { type: "p", text: "Tout dépend de la source, alors prenez-y une minute. Choisissez la plus grande version, la moins compressée : un PNG net donne des bords nets, alors qu'un JPG agrandi à partir d'une vignette donne des formes en taches, et aucun réglage n'y change rien. Si le logo n'existe qu'en tout petit, [pourquoi un logo devient flou à l'agrandissement](/blog/logo-flou-a-l-agrandissement) explique ce que vous pouvez attendre ou non." },
      { type: "p", text: "Rognez ensuite l'image à ce qui vous sert, avec le bouton « Rogner la sélection » : un cadre, une ombre ou un coin de capture d'écran seraient sinon tracés aussi. VectorPop accepte aussi l'image glissée sur la fenêtre ou collée depuis le presse-papiers." },
      { type: "h2", text: "Étape 1 : quel préréglage choisir ?" },
      { type: "p", text: "VectorPop propose trois préréglages, et ce choix est la décision la plus importante de la méthode. « Logo plat (couleur) » convient aux logos, icônes et badges en aplats. « Logo couleur détaillé » garde plus de nuances pour une illustration, au prix de plus de formes. « Noir & blanc / trait » ramène l'image à deux tons avant le tracé : il est fait pour les dessins, les signatures et les tampons." },
      { type: "p", text: "Ne prenez pas le dernier sur un logo en couleur, sauf si vous voulez une silhouette : dans notre test, le logo tracé en noir et blanc est devenu une seule forme avec un écart de 121 sur 255, car chaque pixel est forcé en noir ou en blanc. Le même préréglage sur le dessin au trait a donné le meilleur résultat du tableau. L'aperçu en direct montre l'effet d'un préréglage tout de suite : essayer les trois prend quelques secondes." },
      { type: "h2", text: "Étape 2 : quels réglages valent la peine d'être ajustés ?" },
      { type: "p", text: "Partez du préréglage et touchez le moins de curseurs possible. Les quatre qui comptent :" },
      { type: "ul", items: [
        "Couleurs : moins de couleurs donnent un fichier plus léger et plus propre, trop peu écrasent de vraies nuances. Vérifiez que les couleurs de marque restent justes.",
        "Anti-parasites : il retire les petites poussières qui apparaissent avec les images compressées. Montez-le si le SVG contient des points parasites, baissez-le s'il mange de petits détails.",
        "Seuil fusion : il regroupe les teintes proches. Un JPG à 99 formes peut retomber sur ses trois vraies couleurs quand ce seuil monte.",
        "Contraste et Netteté : ils préparent l'image avant le tracé et aident avec une source pâle ou molle.",
      ] },
      { type: "p", text: "Changez un réglage à la fois et regardez l'aperçu. Le but n'est pas d'avoir le moins de formes possible, mais le moins de formes qui ressemblent encore à l'original." },
      { type: "h2", text: "Étape 3 : que faire du fond ?" },
      { type: "p", text: "Un PNG porte souvent un fond blanc ou coloré dont vous ne voulez pas dans le SVG. L'option « Enlever le fond » détecte un fond uni à partir des quatre coins et le rend transparent, et « Tol. fond » règle à quel point un pixel doit être proche de cette couleur pour disparaître. Cela ne marche que sur un fond uni ; une photo ou un dégradé demande un détourage manuel en amont. Attention : le retrait est global, donc un blanc à l'intérieur du logo peut disparaître aussi. Le cas est détaillé dans [retirer le fond blanc d'un logo](/blog/retirer-le-fond-blanc-d-un-logo)." },
      { type: "h2", text: "Étape 4 : comment contrôler le résultat ?" },
      { type: "p", text: "Ouvrez « Comparer » : un curseur avant/après superpose l'original et le SVG. Regardez les lettres, les angles, les traits fins et les taches parasites, et zoomez sur les détails. Un défaut local (un trou manquant, une tache) se règle plus vite en supprimant une forme avec « Supprimer une forme » qu'en changeant un réglage global. Pour des réparations plus sérieuses sur un SVG existant, VectoFix est l'outil dédié, voyez [comment corriger un SVG après vectorisation automatique](/vectofix/blog/corriger-un-svg-apres-vectorisation-automatique)." },
      { type: "h2", text: "Étape 5 : comment exporter, et est-ce gratuit ?" },
      { type: "p", text: "« Exporter… » propose SVG, PNG et PDF. Sur une installation récente, la version gratuite inclut 5 exports SVG au total ; le PDF vectoriel et le PNG haute définition relèvent de la version Pro, à 39 € en une fois. VectorPop ne produit ni EPS ni AI. À l'export SVG, il demande la taille, le côté long en pixels : choisissez celle qu'attend votre destinataire. Ouvrez ensuite le fichier dans le logiciel où vous allez l'utiliser, pour vérifier qu'il se comporte bien : ce dernier contrôle attrape plus de problèmes que n'importe quel réglage." },
      { type: "h2", text: "Convertisseur en ligne, Inkscape ou application locale : la méthode change-t-elle ?" },
      { type: "p", text: "Les cinq étapes sont les mêmes avec n'importe quel outil de tracé : seuls les noms des réglages changent. Ce qui diffère, c'est où va l'image et le contrôle dont vous disposez. VectorPop traite le fichier sur votre ordinateur, rien n'est envoyé (voir [vectoriser sans envoyer sur internet](/blog/vectoriser-sans-envoyer-sur-internet)) ; les outils en ligne l'envoient à un serveur, ce qui compte pour des logos de clients. Pour une comparaison, lisez [vectoriser en ligne ou sur ordinateur](/blog/vectoriser-en-ligne-ou-sur-ordinateur)." },
      { type: "h2", text: "Conclusion : cinq étapes et une limite honnête" },
      { type: "p", text: "Source, préréglage, réglages, fond, contrôle : dix minutes pour un logo, et un résultat fiable. La limite à retenir est celle que montrent nos mesures : le SVG est une approximation redessinée, excellente sur les aplats, lourde et d'allure d'affiche sur les photos. Une fois votre fichier prêt, [SVG ou PNG : lequel choisir](/blog/svg-vs-png-lequel-choisir) vous aide à choisir le bon format pour chaque usage. [VectorPop](/) s'essaie gratuitement, et tout se passe sur votre ordinateur." },
      {"type": "p", "text": "Pour aller plus loin : si le SVG part vers une machine laser, voyez [préparer un logo pour la gravure et la découpe laser](/blog/logo-pour-gravure-laser)."},
      {"type": "p", "text": "Pour aller plus loin : une IA redessine désormais les images en SVG au lieu de les tracer. Nous l'avons comparée au tracé sur deux images dans [IA image vers SVG contre vectorisation classique](/blog/ia-image-vers-svg-vs-vectorisation-classique)."},
      {"type": "p", "text": "À lire aussi : un carré blanc autour du SVG une fois sur votre site ? Voyez [pourquoi un SVG affiche un fond](/blog/fond-transparent-svg)."},
    ],
    faq: [
      { q: "Comment convertir un PNG en SVG ?", a: "En le vectorisant : choisissez le préréglage qui correspond à l'image, ajustez couleurs et filtre anti-parasites, retirez le fond si besoin, comparez avec l'original, puis exportez. Un convertisseur ne retrouve pas le détail manquant, il redessine les formes qu'il trouve." },
      { q: "Un SVG est-il plus léger qu'un PNG ?", a: "Pas toujours. Dans notre test, un logo de 600 pixels passe de 19,7 Ko à 18,7 Ko, une icône de 256 pixels de 1,4 Ko à 5,4 Ko, et une photo de 1 000 pixels de 463 Ko à 564 Ko ou plus." },
      { q: "Quel préréglage choisir ?", a: "« Logo plat (couleur) » pour les logos et icônes, « Logo couleur détaillé » pour les illustrations, « Noir & blanc / trait » pour les dessins, signatures et tampons. Sur un logo en couleur, ce dernier donne une silhouette." },
      { q: "Une photo peut-elle donner un bon SVG ?", a: "Pas vraiment. Une photo tracée en SVG donne des centaines de formes, un fichier plus lourd et un rendu d'affiche. Gardez la photo en PNG ou JPG et réservez le SVG aux aplats." },
      { q: "Combien d'exports sont gratuits dans VectorPop ?", a: "5 exports SVG au total sur une installation récente. La version Pro, 39 € en une fois, ajoute le PDF vectoriel et le PNG haute définition. Les images sont traitées sur votre ordinateur, pas envoyées en ligne." },
    ],
  },
  {
    slug: "logo-pour-gravure-laser",
    title: "SVG pour la découpe laser et la gravure : préparer un logo",
    metaTitle: "SVG pour découpe laser et gravure : préparer un logo — VectorPop",
    description: "Gravure ou découpe laser : ce que contient vraiment le SVG d'un logo vectorisé (calques empilés, fond blanc, nœuds, lettres à îlots) et comment le préparer.",
    date: "2026-12-07",
    author: "Équipe VectorPop",
    lang: "fr",
    content: [
      {"type": "p", "text": "Un laser exécute les tracés du fichier tels quels : pour la gravure comme pour la découpe, il lui faut un SVG fait de formes fermées, sans fond parasite ni doublons. Le piège vient de la façon dont un logo vectorisé en couleurs est construit : les formes sont empilées les unes sur les autres, et le fond blanc est lui-même une forme. Pour un travail au laser, le plus simple est souvent le préréglage « Noir & blanc / trait », qui sort des contours sans recouvrement."},
      {"type": "p", "text": "Plutôt que de répéter des conseils génériques, nous avons vectorisé avec VectorPop un logo de démonstration (un carré arrondi violet avec un éclair blanc cerné de cyan, 600 pixels) et un mot en lettres grasses, puis nous avons ouvert les SVG obtenus pour compter ce qu'ils contiennent. Nous n'avons pas de machine laser : ce qui suit décrit le fichier, pas le résultat sur un matériau. Pour la préparation côté logiciel de découpe, nos articles VectoFix détaillent les contrôles : [préparer un SVG pour la découpe laser (LightBurn)](/vectofix/blog/comment-preparer-un-svg-pour-la-decoupe-laser-lightburn) et [la checklist avant l'envoi](/vectofix/blog/checklist-corriger-un-svg-avant-de-l-envoyer-a-la-decoupe-laser)."},
      {"type": "h2", "text": "Que contient le SVG qu'exporte VectorPop ?"},
      {"type": "p", "text": "Sur tous nos essais, le fichier ne contient que des formes remplies : aucun trait (contour) n'est écrit, et chaque sous-chemin est fermé. Le logo en aplats donne 4 tracés et 5 contours fermés, pour 259 nœuds et 18,7 Ko. Les dimensions sont déclarées en pixels sans unité (par exemple width=\"600\" height=\"300\") : le fichier ne dit pas « 100 mm »."},
      {"type": "p", "text": "Cela compte parce que les logiciels de découpe distinguent deux façons de travailler une forme. D'après la documentation de LightBurn sur les [modes de calque](https://docs.lightburnsoftware.com/2.1/Explainers/LayerModes/), le mode Ligne suit le contour des formes et le mode Remplissage balaie l'intérieur des formes fermées. Une forme remplie, comme celles de VectorPop, peut donc servir aux deux : le contour pour couper, l'intérieur pour graver. C'est à vous de choisir, dans votre logiciel, ce qui est coupé et ce qui est gravé."},
      {"type": "h2", "text": "Gravure ou découpe : quel préréglage choisir ?"},
      {"type": "p", "text": "Sur notre logo de démonstration, les deux préréglages donnent des fichiers très différents :"},
      {"type": "ul", "items": ["« Logo plat (couleur) » : 4 tracés (violet, deux blancs, cyan), 5 contours, 259 nœuds, 18,7 Ko.", "« Noir & blanc / trait » : 1 seul tracé, 2 contours (la silhouette du carré et l'éclair évidé), 137 nœuds, 10,9 Ko."]},
      {"type": "p", "text": "Ce second réglage convertit d'abord l'image en deux teintes avec un seuil fixe à 128 sur 255 (voir [logo pour un tampon](/blog/logo-pour-tampon) pour ses limites : une teinte claire disparaît). Ici, le cyan et le blanc passent du côté clair, donc l'éclair entier devient un trou. C'est ce qu'on veut pour une silhouette à découper ou à graver en une seule passe ; ce n'est pas ce qu'on veut si les trois couleurs doivent être traitées séparément, par exemple trois profondeurs de gravure ou trois matériaux. Dans ce cas, gardez « Logo plat (couleur) » et lisez la section suivante."},
      {"type": "h2", "text": "Pourquoi le fond blanc est-il une forme à supprimer ?"},
      {"type": "p", "text": "Le moteur de VectorPop écrit les couleurs en couches empilées. Sur notre logo, la couche violette est un carré plein de 600 × 600 pixels, y compris sous le fond et sous l'éclair ; les deux couches blanches (le fond autour du carré, l'intérieur de l'éclair) et la cyan sont posées par-dessus. À l'écran, le résultat est parfait. Pour un laser, cela fait deux conséquences que nous avons mesurées :"},
      {"type": "ul", "items": ["Les aires se recouvrent : en rendant chaque tracé seul, la somme des aires vaut 436 312 pixels contre 360 000 pour l'ensemble, soit 21 % de surface comptée deux fois. Gravées calque par calque, ces zones passent deux fois.", "Le fond est un vrai objet : si vous découpez les contours, vous découpez aussi le carré du fond et les formes blanches, alors que vous ne les vouliez pas."]},
      {"type": "p", "text": "La documentation de LightBurn précise justement que des formes qui se recouvrent sont gravées deux fois lorsqu'elles sont sur des calques de remplissage différents, et que des doublons peuvent faire couper une ligne plusieurs fois. Avant de lancer : supprimez le fond blanc, supprimez ou séparez les formes qui ne doivent pas être travaillées, et gardez un seul exemplaire de chaque contour. Dans VectorPop, « Supprimer un aplat » retire une couleur du résultat ; l'option de suppression du fond uni, elle, est expliquée dans [retirer le fond blanc d'un logo](/blog/retirer-le-fond-blanc-d-un-logo)."},
      {"type": "p", "text": "Le préréglage noir et blanc évite le problème à la source : 1 tracé, aucun recouvrement (somme des aires = union, rapport 1,00)."},
      {"type": "h2", "text": "Combien de nœuds, et une source abîmée change-t-elle quelque chose ?"},
      {"type": "p", "text": "Moins il y a de nœuds, plus le tracé est facile à suivre pour la machine ; nos articles sur les [trop nombreux nœuds](/vectofix/blog/trop-de-noeuds-svg-probleme-machines-de-decoupe) expliquent pourquoi. Nous avons enregistré le même logo en JPEG de qualité 15 puis vectorisé : 374 nœuds au lieu de 259, soit 44 % de plus, avec toujours 4 tracés et 5 contours. Passer « Anti-parasites » à 10 et « Seuil fusion » à 40 n'a pas fait baisser ce total sur cet exemple (383 nœuds)."},
      {"type": "p", "text": "La meilleure parade reste donc la source : un PNG net, ou une exportation propre du fichier d'origine, vaut mieux qu'un JPEG très compressé. Pour un logo flou, voir [vectoriser un logo basse résolution](/vectofix/blog/vectoriser-un-logo-basse-resolution-sans-perdre-les-details)."},
      {"type": "h2", "text": "Les lettres ont-elles besoin de ponts ?"},
      {"type": "p", "text": "Pour une découpe traversante, une forme fermée à l'intérieur d'une autre tombe. Nous avons vectorisé le mot BOAT en gras (Arial Bold, 200 pixels) avec le préréglage noir et blanc : 4 tracés (un par lettre), 8 contours dont 4 sont à l'intérieur d'un autre, soit les deux trous du B, celui du O et celui du A, pour 128 nœuds. Si vous découpez ce mot dans un panneau, ces quatre îlots se détachent. Pour un pochoir, il faut donc des ponts, ce que VectorPop ne fait pas : à ajouter dans un logiciel de dessin. Pour une gravure, cela ne pose aucun problème."},
      {"type": "p", "text": "Le texte est déjà converti en tracés dans le SVG exporté : une police absente de l'ordinateur de découpe ne pose pas de souci."},
      {"type": "h2", "text": "À quelle taille sort le fichier, et que vérifier avant de lancer ?"},
      {"type": "p", "text": "L'export demande une « Taille du SVG » en pixels pour le côté long. Sur notre fichier de 600 × 300, choisir 1 200 donne width=\"1200\" height=\"600\" avec un viewBox qui garde les tracés intacts : seules les dimensions déclarées changent, et aucune unité (mm, pouces) n'est écrite. La taille réelle dépend donc de la façon dont votre logiciel lit les pixels : importez le fichier, mesurez-le, et redimensionnez-le à la taille voulue dans le logiciel. Ne vous fiez pas au nombre de pixels."},
      {"type": "ul", "items": ["Fond blanc et formes inutiles supprimés, un seul exemplaire de chaque contour.", "Silhouette ou calques choisis (noir et blanc, ou couleurs séparées).", "Taille mesurée dans le logiciel de découpe, pas déduite du fichier.", "Îlots des lettres repérés (pochoir : ponts à ajouter).", "Essai sur une chute du même matériau avant la pièce définitive."]},
      {"type": "p", "text": "Côté export, VectorPop écrit du SVG (5 exports gratuits au total sur une installation récente, puis 39 € une fois pour la version Pro) et, avec Pro, un PDF vectoriel à la taille intrinsèque du SVG. Il n'exporte ni DXF ni EPS : si votre machine ou votre logiciel n'accepte que le DXF, il faudra convertir le SVG ailleurs."},
      {"type": "h2", "text": "Conclusion"},
      {"type": "p", "text": "Pour le laser, un bon fichier se résume à ceci : des formes fermées, sans fond ni doublon, une taille vérifiée dans le logiciel et un essai sur chute. Le préréglage noir et blanc donne la silhouette la plus propre ; les couleurs en couches demandent de retirer le fond et de séparer les formes. Si le même logo doit servir ailleurs, voyez [la découpe de vinyle avec une Cricut](/blog/logo-pour-decoupe-vinyle-cricut), qui pose les mêmes questions de calques."},
      {"type": "p", "text": "Pour aller plus loin : la conversion complète en cinq étapes, avec des mesures sur quatre types d'images, est dans [PNG vers SVG : la méthode complète](/blog/png-vers-svg-methode-complete)."},
    ],
    faq: [
      {"q": "Quel préréglage VectorPop choisir pour un laser ?", "a": "« Noir & blanc / trait » pour une silhouette à graver ou à découper en une passe : sur notre test, 1 tracé et 2 contours sans recouvrement. « Logo plat (couleur) » si les couleurs doivent être traitées séparément, en retirant le fond blanc."},
      {"q": "Le SVG de VectorPop contient-il des traits ou seulement des formes remplies ?", "a": "Seulement des formes remplies et fermées, aucun trait. Votre logiciel de découpe décide s'il suit le contour (couper) ou balaie l'intérieur (graver)."},
      {"q": "Pourquoi une forme est-elle gravée ou coupée deux fois ?", "a": "Parce que les couleurs sont écrites en couches empilées : sur notre logo, 21 % de la surface est recouverte deux fois. Supprimez le fond et les formes en trop, ou utilisez le préréglage noir et blanc."},
      {"q": "VectorPop ajoute-t-il des ponts aux lettres d'un pochoir ?", "a": "Non. Les contre-formes (trous du B, du O, du A) sont des contours fermés qui tombent à la découpe : les ponts se dessinent dans un logiciel de dessin."},
      {"q": "VectorPop exporte-t-il du DXF ?", "a": "Non : SVG, et PDF vectoriel avec la version Pro. Ni DXF ni EPS."},
    ],
  },
  {
    slug: "ia-image-vers-svg-vs-vectorisation-classique",
    title: "IA image vers SVG (Baidu Unlimited-SVG) contre vectorisation classique : ce que nous avons mesuré",
    metaTitle: "IA image vers SVG ou tracé classique : test réel — VectorPop",
    description: "Baidu vient de publier Unlimited-SVG, une IA open source qui redessine une image en SVG éditable. Nous l'avons comparée à un traceur classique sur les mêmes images : poids, éditabilité, et ce qu'elle perd.",
    image: {
      "src": "/images/blog/vectorpop-ia-vs-vectorisation-classique.jpg",
      "alt": "Comparaison sur deux images : original, SVG redessiné par l'IA Unlimited-SVG et SVG tracé par VectorPop. Le fichier de l'IA fait environ 600 octets ; le texte devient des cases vides."
    },
    date: "2026-12-15",
    author: "Équipe VectorPop",
    lang: "fr",
    content: [
      {
        "type": "p",
        "text": "Début décembre 2026, Baidu a publié Unlimited-SVG, un modèle open source qui prend une image et écrit le code SVG qui la redessine. Nous l'avons comparé à un traceur classique (le moteur de VectorPop) sur les mêmes images. En bref : l'IA produit des fichiers remarquablement légers et bien organisés, 20 à 30 fois plus petits qu'un SVG tracé sur nos quatre images, mais elle redessine au lieu de copier : elle peut perdre votre texte sans prévenir et réinventer la composition d'une photo. Un traceur classique est plus lourd, mais il suit ce qui est réellement sur la page."
      },
      {
        "type": "p",
        "text": "C'est un petit test, quatre images, pas un banc d'essai. Nous précisons plus bas ce que nous avons mesuré et ce que nous n'avons pas mesuré."
      },
      {
        "type": "h2",
        "text": "Qu'est-ce qu'Unlimited-SVG, et en quoi diffère-t-il du tracé ?"
      },
      {
        "type": "p",
        "text": "Unlimited-SVG vient de l'équipe ERNIE de Baidu et est publié sous licence MIT, avec le code sur GitHub et les poids sur Hugging Face. Baidu décrit un modèle multimodal d'environ 0,5 milliard de paramètres actifs qui analyse une image (objets, contours, couleurs, relations entre éléments) puis écrit le SVG qui reconstruit la scène, avec des calques séparés et des formes groupées."
      },
      {
        "type": "p",
        "text": "Un traceur classique fait l'inverse. Il suit les frontières entre zones de couleur dans les pixels et les redessine en courbes. Il ne sait pas qu'une forme est un éclair : il voit seulement une région colorée. C'est pourquoi le tracé est fidèle mais anonyme, alors que l'approche IA est sémantique mais générative. Nous détaillons le tracé dans notre [guide complet pour vectoriser une image](/blog/comment-vectoriser-une-image-guide-complet)."
      },
      {
        "type": "h2",
        "text": "Qu'avons-nous testé, et comment ?"
      },
      {
        "type": "p",
        "text": "Nous avons pris quatre images de nos propres articles : un logo plat (un éclair blanc cerclé de cyan sur une tuile violette aux coins arrondis) et un dessin au trait (un cercle, un angle en forme de toit et le mot ATELIER), plus deux photos : un paysage de lac et une forme 3D bleue en ruban. Les deux images simples ont tourné sur la démo publique de Hugging Face ; les deux photos sur un site tiers qui héberge le même modèle de Baidu, car le quota gratuit de la démo s'est épuisé et notre ordinateur de test n'a pas de carte graphique NVIDIA. Le traceur était le moteur de VectorPop avec ses réglages par défaut."
      },
      {
        "type": "ul",
        "items": [
          "Mesuré : le poids de chaque SVG, le nombre de formes et une comparaison visuelle avec l'original.",
          "Non mesuré : les autres traceurs ou modèles d'IA, et tout score de qualité (la comparaison est visuelle). La vitesse n'est qu'une impression sur des services en ligne partagés : quelques secondes pour un logo, plusieurs minutes pour une photo."
        ]
      },
      {
        "type": "h2",
        "text": "Comment le logo plat s'en est-il sorti ?"
      },
      {
        "type": "p",
        "text": "Très bien des deux côtés. Le fichier de l'IA pèse 598 octets et contient quatre formes, chacune dans un groupe nommé : fond, tuile arrondie, contour de l'éclair, cœur de l'éclair. Le fichier VectorPop pèse 18,7 Ko et contient aussi quatre tracés. Les deux ressemblent à l'original en taille normale."
      },
      {
        "type": "p",
        "text": "La différence se joue après. Comme le fichier de l'IA est un court code lisible avec des noms parlants, le modifier à la main, recolorer un calque ou animer l'éclair est facile. Le fichier tracé est correct mais fait de longues courbes anonymes avec beaucoup de points : il est fait pour être ouvert dans un éditeur vectoriel, pas lu. Si vous retouchez vos logos à la main ou voulez un SVG minuscule pour le web, le résultat de l'IA est réellement séduisant."
      },
      {
        "type": "h2",
        "text": "Qu'est-il arrivé au texte ?"
      },
      {
        "type": "p",
        "text": "C'est la découverte qui compte. Sur le dessin au trait, l'IA a bien redessiné le cercle et l'angle, mais le mot ATELIER est devenu sept cases vides alignées. Le fichier fait 821 octets, minuscule, propre, et faux : le seul élément qu'un client lirait a disparu. La version tracée, 20,5 Ko, a gardé le mot. Elle présente un défaut à elle, un trait un peu épaissi en haut du cercle, que les réglages du logiciel permettent généralement de corriger."
      },
      {
        "type": "p",
        "text": "La cause tient au fonctionnement même de l'IA. Elle écrit un code plausible pour ce qu'elle comprend de l'image : elle peut donc simplifier une forme, omettre un petit élément ou inventer un substitut. Un traceur ne peut pas : il ne sait pas ce qu'est une lettre, il reproduit simplement le contour des pixels, courbe par courbe. Pour un logo qui contient un nom, un slogan ou un tampon, cette différence est décisive. D'autres testeurs rapportent un comportement différent sur le texte : voyez notre résultat comme un point de mesure, pas comme une règle."
      },
      {
        "type": "h2",
        "text": "Et sur des photos ?"
      },
      {
        "type": "p",
        "text": "C'est là que l'IA nous a surpris. Sur le paysage de lac, elle a produit un fichier de 34 Ko avec 88 formes, 15 dégradés et 13 groupes, contre 968 Ko et 934 tracés pour VectorPop. Sur le ruban 3D bleu, 24 Ko et 79 formes contre 564 Ko et 494 tracés. C'est 20 à 30 fois plus léger, et la version de l'IA ressemble à une illustration plate et propre."
      },
      {
        "type": "p",
        "text": "Mais ce n'est pas la même image. Sur le paysage, les arbres sont devenus une rangée régulière de conifères, et les reflets et le banc de sable ont été simplifiés. Sur le ruban, l'IA a inventé une autre composition : les plis ne correspondent pas à l'original. Le traceur, lourd et légèrement posterisé (bandes visibles dans le ciel et le fond), suit les vrais contours. Pour une illustration légère et stylisée inspirée d'une photo, l'IA est impressionnante. Pour la photo elle-même en vecteurs, ce n'est pas ce que vous obtenez."
      },
      {
        "type": "p",
        "text": "Le traceur peut-il faire mieux avec d'autres réglages ? Nous avons essayé. Un réglage plus léger (5 niveaux de couleur, filtre de petits fragments plus fort) divise le poids par deux, à 731 Ko pour le paysage et 304 Ko pour le ruban, mais le ciel et la forêt tombent en gros blocs. Le préréglage « Photo » (dégradés et affinage des couleurs) a fait moins bien sur ces deux images : plus lourd (2,8 Mo et 1,3 Mo) et un ruban déformé. Ce ne sont que deux photos, donc une tendance, pas une règle. L'écart avec l'IA reste de 10 à 30 fois."
      },
      {
        "type": "h2",
        "text": "Peut-on la faire tourner sur son propre ordinateur ?"
      },
      {
        "type": "p",
        "text": "Pas sur un ordinateur ordinaire. D'après les instructions du projet, les scripts officiels demandent Linux, Python 3.12 et une carte graphique NVIDIA compatible BF16. Notre machine de test, comme beaucoup de portables de bureau, n'a qu'un circuit graphique Intel intégré : impossible de la lancer en local, et il a fallu passer par la démo partagée, dont le quota gratuit s'est vite épuisé."
      },
      {
        "type": "p",
        "text": "Deux conséquences. D'abord, la voie IA suppose aujourd'hui de posséder un GPU adapté ou d'utiliser un service en ligne, ce qui est l'inverse de garder un fichier confidentiel sur sa machine (voir [vectoriser sans envoyer sur internet](/blog/vectoriser-sans-envoyer-sur-internet)). Ensuite, une application de bureau qui doit fonctionner pour tout le monde, hors ligne, sur n'importe quel PC, ne peut pas en dépendre. C'est l'une des raisons pour lesquelles VectorPop reste un traceur local ; le choix entre [outil en ligne et outil sur ordinateur](/blog/vectoriser-en-ligne-ou-sur-ordinateur) compte plus qu'il n'y paraît."
      },
      {
        "type": "h2",
        "text": "Alors, lequel utiliser ?"
      },
      {
        "type": "ul",
        "items": [
          "Un logo plat simple, sans texte, que vous voulez léger et modifiable à la main : l'IA vaut l'essai, si vous avez le matériel ou acceptez une démo en ligne.",
          "Une photo que vous voulez en illustration légère et stylisée : l'IA vaut l'essai, en sachant qu'elle ne copiera pas la scène. Pour une version fidèle, utilisez un traceur et acceptez un fichier plus lourd.",
          "Tout ce qui contient du texte, un slogan ou un tampon : utilisez un traceur, et vérifiez le résultat contre l'original, lettre par lettre.",
          "Un fichier confidentiel ou le logo d'un client : restez en local (voir [ce qu'est un fichier vectoriel](/blog/qu-est-ce-qu-un-fichier-vectoriel) pour vérifier ce que vous obtenez).",
          "Un fichier pour un laser, une découpeuse ou une brodeuse : il faut des formes fermées et prévisibles, ce que donne un traceur ; voir [préparer un logo pour la gravure laser](/blog/logo-pour-gravure-laser)."
        ]
      },
      {
        "type": "p",
        "text": "Quel que soit votre choix, comparez le SVG à l'original avant de l'envoyer à un imprimeur. Un fichier d'IA peut sembler juste et manquer d'un détail ; un fichier tracé peut sembler juste et être trop lourd. Ouvrir les deux à 400 % de zoom prend une minute et évite bien des ennuis."
      },
      {
        "type": "h2",
        "text": "Qu'est-ce que cela change pour la vectorisation ?"
      },
      {
        "type": "p",
        "text": "C'est un vrai progrès pour un usage : obtenir un SVG compact et structuré à partir d'un graphisme simple. Ce n'est pas, aujourd'hui, un remplaçant du tracé pour les logos avec du texte, pour tout ce qui doit être reproduit à l'identique, ou quand vous voulez la photo elle-même en vecteurs. Nous gardons un œil dessus et referons le test quand le modèle, les exigences matérielles ou les outils autour évolueront. Pour voir ce que fait un traceur sur votre propre image, VectorPop tourne sur votre ordinateur, la version gratuite inclut 5 exports SVG et la version Pro coûte 39 € une fois."
      },
      {
        "type": "p",
        "text": "Pour aller plus loin : tout le processus de tracé en cinq étapes, avec des mesures sur quatre types d'image, est dans [PNG vers SVG : la méthode complète](/blog/png-vers-svg-methode-complete)."
      }
    ],
    faq: [
      {
        "q": "Unlimited-SVG de Baidu est-il gratuit ?",
        "a": "Oui. Il est publié sous licence MIT, avec le code sur GitHub et les poids sur Hugging Face. Le faire tourner soi-même demande du matériel adapté ; la démo publique a un quota gratuit limité."
      },
      {
        "q": "L'IA image vers SVG conserve-t-elle le texte ?",
        "a": "Pas de façon fiable. Dans notre test sur un dessin au trait, le mot ATELIER est devenu sept cases vides, alors que la version tracée l'a gardé. Comparez toujours le résultat à l'original."
      },
      {
        "q": "Le SVG d'une photo par l'IA est-il fidèle ?",
        "a": "Non. Dans nos tests sur un paysage et une forme 3D, le fichier de l'IA était 20 à 30 fois plus léger mais redessinait la scène à sa façon : arbres différents, autre composition. Un traceur est plus lourd mais suit les vrais contours."
      },
      {
        "q": "Pourquoi le SVG de l'IA est-il bien plus petit ?",
        "a": "Elle écrit quelques formes aux coordonnées nettes au lieu de suivre chaque frontière de pixels. Sur notre logo plat : 598 octets contre 18,7 Ko pour le fichier tracé."
      },
      {
        "q": "Peut-on la lancer sur un portable sans carte NVIDIA ?",
        "a": "D'après les instructions du projet, les scripts officiels demandent Linux et un GPU NVIDIA compatible BF16. Nous n'avons pas pu la lancer en local avec un circuit graphique intégré."
      },
      {
        "q": "Cela remplace-t-il la vectorisation classique ?",
        "a": "Pas encore. C'est prometteur pour les graphismes simples, mais le tracé reste plus fidèle sur le texte, les photos et les fichiers à reproduire à l'identique."
      }
    ],
  },
  {
    slug: "fond-transparent-svg",
    title: "Fond transparent en SVG : pourquoi le vôtre est blanc ou noir, et comment le corriger",
    metaTitle: "Fond transparent en SVG : l'obtenir et le vérifier — VectorPop",
    description: "Un SVG est transparent par défaut. S'il s'affiche sur du blanc ou du noir, voici comment trouver la cause et la corriger : 8 fichiers testés.",
    image: {"src": "/images/blog/vectorpop-svg-fond-transparent-fr.jpg", "alt": "Le même logo SVG sur une page orange, avec quatre fonds : aucun fond (orange visible), rectangle blanc, fond en CSS (blanc dans Chrome, transparent dans le moteur Qt), rectangle sans fill (noir)"},
    date: "2026-12-30",
    author: "Équipe VectorPop",
    lang: "fr",
    content: [
      {"type": "p", "text": "Un SVG n'a pas de fond : tant qu'aucune forme ne remplit la zone, on voit ce qu'il y a derrière. Si le vôtre s'affiche sur du blanc ou du noir, il n'y a rien à « rendre transparent ». Il faut trouver ce qui peint ce fond : une forme dans le fichier, une ligne de CSS, la page qui l'affiche, ou une conversion en JPG."},
      {"type": "p", "text": "Pour les distinguer, nous avons pris le logo de démonstration de VectorPop et nous en avons fait huit fichiers SVG, chacun avec une façon différente d'avoir (ou non) un fond. Nous les avons ensuite affichées dans Chrome et dans un second moteur de rendu, celui de Qt, qu'utilise VectorPop. Les résultats ne sont pas toujours les mêmes."},
      {"type": "h2", "text": "Comment savoir si un SVG est vraiment transparent ?"},
      {"type": "p", "text": "Posez-le sur une couleur franche, jamais sur du blanc. Ouvrir le fichier seul dans un navigateur ne prouve rien : dans notre test, Chrome affiche un SVG parfaitement transparent sur une page blanche. Le blanc vient alors du navigateur, pas du fichier."},
      {"type": "p", "text": "Le test le plus simple tient en une ligne. Créez un fichier texte nommé test.html à côté de votre logo, avec ce contenu, puis ouvrez-le dans le navigateur :"},
      {"type": "ul", "items": ["<body style=\"background:orange\"><img src=\"logo.svg\" width=\"400\">"]},
      {"type": "p", "text": "Si l'orange touche les bords du logo, le SVG est transparent. Si vous voyez un rectangle, le fond est dans le fichier : passez à la section suivante. Regardez aussi l'intérieur du dessin : une zone blanche devenue orange est un trou, et c'est peut-être un blanc que vous vouliez garder."},
      {"type": "h2", "text": "D'où vient le fond blanc dans le fichier ?"},
      {"type": "p", "text": "Un SVG est du texte : ouvrez-le dans le Bloc-notes et regardez le début. Voici les quatre causes que nous avons reproduites, avec leur correction :"},
      {"type": "ul", "items": ["Un rectangle blanc : une balise « rect » de la taille du dessin, juste après la balise « svg ». Supprimez cette balise. C'est ce qu'ajoute la case « Fond blanc à l'export » de VectorPop ; une fois la ligne effacée, notre fichier est redevenu identique, au caractère près, à la version transparente.", "Une forme blanche tracée : le logo a été vectorisé avec son fond. Il n'y a pas de rectangle, mais une ou plusieurs balises « path » blanches. Effacer ces formes ne suffit pas toujours (voir plus bas).", "Un fond en CSS : « style=\"background:#ffffff\" » dans la balise « svg » elle-même. Supprimez cet attribut.", "Une image collée : le fichier contient une balise « image » suivie d'une très longue suite de caractères. C'est un PNG ou un JPG emballé dans un SVG : aucun tracé à corriger, il faut repartir de l'image et la vectoriser."]},
      {"type": "p", "text": "Le troisième cas est le plus trompeur. Avec un fond en CSS, notre logo est blanc dans Chrome et transparent dans le moteur Qt. Le même fichier peut donc sembler correct dans un logiciel et afficher un carré blanc une fois en ligne. D'où l'intérêt de tester là où le logo servira."},
      {"type": "h2", "text": "Pourquoi mon SVG a-t-il un fond noir ?"},
      {"type": "p", "text": "Parce qu'une forme n'a pas de couleur indiquée. En SVG, la couleur de remplissage par défaut est le noir ([spécification SVG 2](https://www.w3.org/TR/SVG2/painting.html)). Un rectangle de fond auquel on a retiré son attribut « fill », en pensant le rendre invisible, devient donc un rectangle noir : c'est le résultat obtenu dans les deux moteurs."},
      {"type": "p", "text": "Pour rendre une forme invisible, écrivez « fill=\"none\" », ou supprimez la balise entière. « fill=\"transparent\" » a aussi fonctionné dans nos deux moteurs, mais « none » est la valeur prévue par SVG depuis l'origine : c'est le choix le plus sûr si le fichier doit passer par d'autres logiciels."},
      {"type": "p", "text": "Autre cause fréquente : la conversion en JPG. Ce format ne connaît pas la transparence, il faut donc bien mettre quelque chose à la place. Dans nos deux essais, la conversion par le navigateur et celle par une bibliothèque d'images courante (Pillow, en Python) ont rempli le vide en noir. Exportez en PNG pour garder la transparence, ou choisissez vous-même un fond blanc avant de convertir en JPG."},
      {"type": "h2", "text": "Pourquoi le fond redevient-il blanc sur un site en mode sombre ?"},
      {"type": "p", "text": "Ce cas-là surprend, car le fichier est bon. Nous avons placé le même SVG transparent sur une page déclarée en thème sombre (« color-scheme: dark »), de deux façons : avec la balise « img », il reste transparent ; avec la balise « object », il apparaît dans un carré blanc. Sur la même page en thème clair, les deux sont transparents."},
      {"type": "p", "text": "Le fichier n'y est pour rien. Un SVG chargé par « object » est un document à part entière, avec son propre thème, clair par défaut. Quand le thème d'un document intégré diffère de celui de la page, la [spécification CSS sur les thèmes de couleur](https://www.w3.org/TR/css-color-adjust-1/) demande au navigateur de peindre un fond opaque, pour préserver les contrastes. Elle en dispense les SVG affichés avec « img » ; Chrome 159, lui, applique bien la règle à « object »."},
      {"type": "p", "text": "Deux corrections : utiliser « img » si le logo n'est pas interactif, ou ajouter « style=\"color-scheme: light\" » sur la balise « object ». La seconde a rendu le fond transparent dans notre essai. Pensez aussi à la lisibilité : un logo noir sans fond disparaît sur une page noire. Prévoyez alors une version claire."},
      {"type": "h2", "text": "Peut-on simplement supprimer les formes blanches ?"},
      {"type": "p", "text": "Pas toujours. Vectorisé sans retirer le fond, notre logo compte 4 tracés : un violet, deux blancs et un cyan. Nous avons effacé les deux blancs, et le coin de l'image est devenu… violet. Les couleurs sont empilées comme des feuilles de papier : sous le blanc, le tracé violet couvrait toute la surface."},
      {"type": "p", "text": "La bonne méthode est de retirer le fond avant le tracé. Dans VectorPop, cochez « Enlever le fond » : le même logo donne alors 2 tracés, et des coins vides. Le réglage de la tolérance et la façon de protéger un blanc voulu à l'intérieur du logo sont détaillés dans [retirer le fond blanc d'un logo](/blog/retirer-le-fond-blanc-d-un-logo)."},
      {"type": "p", "text": "Si votre PNG est déjà transparent, il n'y a rien à cocher : la transparence est conservée. Une réserve, tout de même, pour les ombres douces. VectorPop ne garde pas les pixels à moitié transparents : au-dessous de 50 % d'opacité ils disparaissent, au-dessus ils deviennent pleins. Une ombre légère a donc disparu proprement de notre essai (2 tracés), tandis qu'une ombre soutenue est devenue une forme noire à bord net (6 tracés). Retirez l'ombre avant de vectoriser, et rajoutez-la ensuite en CSS ou dans votre logiciel de mise en page."},
      {"type": "h2", "text": "Que faut-il vérifier avant d'envoyer le fichier ?"},
      {"type": "ul", "items": ["Le logo est posé sur une couleur franche, puis sur du noir, sans rectangle ni liseré.", "Les blancs voulus sont toujours blancs, et non des trous.", "Le code ne contient ni « rect » de la taille du dessin, ni « background », ni balise « image ».", "Le test est fait dans l'outil final : navigateur, logiciel de découpe, mise en page.", "Une version PNG transparente est prête pour les services qui refusent le SVG."]},
      {"type": "p", "text": "Pour une machine, un fond oublié coûte plus cher qu'à l'écran : c'est une forme de plus à découper ou à graver, comme nous l'avons mesuré pour la [découpe laser et la gravure](/blog/logo-pour-gravure-laser). Pour un contrôle complet (nœuds, tracés ouverts, petites formes), voyez [comment contrôler un SVG avant production](/vectofix/blog/comment-controler-un-svg-avant-production)."},
      {"type": "h2", "text": "Conclusion"},
      {"type": "p", "text": "Un SVG transparent est un SVG où rien n'est peint derrière le dessin. Testez-le sur une couleur, puis cherchez la cause dans l'ordre : un rectangle, une forme blanche, un fond en CSS, une image collée. Si le fichier est bon, regardez la page qui l'affiche. Et si le fond a été tracé avec le logo, ne le grattez pas forme par forme : repartez de l'image et retirez-le avant de vectoriser. [VectorPop](/) le fait sur votre ordinateur, sans envoyer l'image sur Internet, et ce réglage est dans la version gratuite (5 exports SVG au total)."},
    ],
    faq: [
      {"q": "Un SVG a-t-il un fond transparent par défaut ?", "a": "Oui. Sans forme ni CSS pour le remplir, le fond est vide et laisse voir ce qu'il y a derrière. Le blanc affiché quand on ouvre le fichier seul est celui de la page du navigateur."},
      {"q": "Comment enlever le fond blanc d'un SVG existant ?", "a": "Ouvrez-le dans un éditeur de texte. Supprimez la balise « rect » de la taille du dessin ou l'attribut « background » de la balise « svg ». Si le blanc est un tracé issu d'une vectorisation, repartez plutôt de l'image d'origine et retirez le fond avant de vectoriser."},
      {"q": "Pourquoi mon SVG transparent devient-il noir en JPG ?", "a": "Parce que le JPG ne gère pas la transparence : dans nos essais, le vide a été rempli en noir. Exportez en PNG, ou ajoutez un fond blanc avant la conversion."},
      {"q": "Faut-il écrire fill=\"none\" ou fill=\"transparent\" ?", "a": "Les deux ont donné un fond transparent dans Chrome et dans Qt. « none » est la valeur d'origine de SVG, donc la plus sûre. Ne supprimez pas simplement « fill » : la forme deviendrait noire."},
      {"q": "Un SVG garde-t-il l'ombre transparente de mon PNG ?", "a": "Pas avec VectorPop : au-dessous de 50 % d'opacité, l'ombre disparaît, au-dessus elle devient une forme pleine. Retirez-la avant, puis ajoutez-la en CSS ou dans votre logiciel de mise en page."},
    ],
  },
];
