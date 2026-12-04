import { vectofixNewPosts } from "./blog-posts-vectofix-new";
import { seoFrDrafts } from "./blog-posts-seo-fr";
import { seoEnDrafts } from "./blog-posts-seo-en";

export type BlogPost = {
  slug: string;
  title: string;
  metaTitle?: string;
  description: string;
  // Image de couverture : affichee sous le titre et utilisee comme image de
  // partage (og:image) a la place de l'image generique du site.
  image?: { src: string; alt: string };
  date: string;
  author: string;
  lang: "en" | "fr";
  // Quel produit l'article promeut en pied de page. Par defaut "vectorpop"
  // (compat les articles existants) -- un article VectoFix ne doit pas finir
  // sur un CTA VectorPop hors sujet.
  app?: "vectorpop" | "vectofix";
  faq?: Array<{ q: string; a: string }>; // section FAQ visible + JSON-LD FAQPage
  readingTime: number; // minutes
  // Content as array of blocks for simple rendering
  content: Array<
    | { type: "p"; text: string }
    | { type: "h2"; text: string }
    | { type: "h3"; text: string }
    | { type: "ul"; items: string[] }
  >;
};

const wordsOf = (post: Omit<BlogPost, "readingTime">): number => {
  let n = 0;
  for (const b of post.content) {
    if (b.type === "p" || b.type === "h2" || b.type === "h3") n += b.text.split(/\s+/).length;
    else n += b.items.join(" ").split(/\s+/).length;
  }
  return n;
};

const make = (p: Omit<BlogPost, "readingTime">): BlogPost => ({
  ...p,
  readingTime: Math.max(1, Math.round(wordsOf(p) / 220)),
});

export const posts: BlogPost[] = [
  make({
    slug: "how-to-convert-a-png-logo-to-svg",
    title: "How to Convert a PNG Logo to SVG (and Why Your Printer Keeps Asking)",
    metaTitle:
      "Convert PNG Logo to SVG: Complete Guide — VectorPop",
    description:
      "Need a clean SVG from a PNG logo for print? Learn how vectorization works, when tracing succeeds, and how to convert locally without uploading files.",
    date: "2026-07-17",
    author: "VectorPop Team",
    lang: "en",
    content: [
      {
        type: "p",
        text: "Vectorization converts a pixel image (PNG/JPEG) into a vector file (SVG) made of mathematical curves, which can be resized to any dimension without losing sharpness.",
      },
      {
        type: "p",
        text: "It starts the same way every time. You send your logo to a printer, an embroiderer or a sign maker, and the answer comes back: \"Can you send us the vector file?\" You dig through your folders and find a PNG. Maybe a JPEG. The designer who made it three years ago isn't answering emails. So you open the PNG, scale it up to the size of a shop window, and watch it dissolve into a staircase of coloured squares.",
      },
      { type: "h2", text: "Why can't a PNG be enlarged without going blurry?" },
      {
        type: "p",
        text: "A PNG is a grid of pixels. Each one has a fixed position and a fixed colour, and there are only so many of them. When you enlarge the image, the software doesn't invent new detail — it just makes each existing pixel bigger, or blurs between them. That's why an enlarged logo looks either blocky or soft, but never sharp.",
      },
      {
        type: "p",
        text: "A vector file works differently. It doesn't store pixels; it stores instructions — this curve, that colour, this straight line. When you scale it, the instructions are simply redrawn at the new size. The same SVG prints crisp on a business card and on a four-metre banner. That's the whole reason your printer asks for it, and it isn't them being difficult.",
      },
      { type: "h2", text: "What does vectorization actually do?" },
      {
        type: "p",
        text: "Converting a PNG to SVG is called tracing, or vectorization. The software looks at the pixel grid, works out where the colour boundaries are, and redraws those boundaries as curves. It's a reconstruction, not a recovery: the original vector file is gone, and tracing makes an educated guess at what it looked like.",
      },
      {
        type: "p",
        text: "That guess is excellent on some images and poor on others. It's worth knowing which is which before you start.",
      },
      {
        type: "ul",
        items: [
          "Works beautifully: logos with flat colours, icons, line art, stamps, signatures, simple illustrations",
          "Works reasonably: logos with soft gradients or a few shadows, if you allow more colours",
          "Works badly: photographs — you'll get a file often 5 to 10 times heavier than the source PNG, that looks like a poster filter, not a photo",
        ],
      },
      {
        type: "p",
        text: "The rule of thumb: the flatter and cleaner the source, the closer the trace gets to the original. A 200-pixel-wide logo screenshotted from a website will trace, but every JPEG artefact around the letters gets traced too. Start from the largest, cleanest version you have.",
      },
      { type: "h2", text: "Why shouldn't you upload your logo to an online converter?" },
      {
        type: "p",
        text: "Search for a converter and you'll find dozens of websites that do this in your browser. They work. But look at what you're doing: you're uploading a client's logo — or your own unreleased brand — to a server you know nothing about, run by a company whose terms you didn't read, in a country you didn't check. For a personal side project, fine. For client work, that's a conversation you don't want to have.",
      },
      {
        type: "p",
        text: "The alternative is to do it on your own machine. Nothing gets uploaded, nothing gets stored, and it works on a train with no signal.",
      },
      { type: "h2", text: "How do you get a clean SVG result?" },
      {
        type: "p",
        text: "Whichever tool you use, the same handful of settings decide whether your SVG is usable or a mess. Understanding them takes five minutes and saves a lot of frustration.",
      },
      {
        type: "ul",
        items: [
          "Number of colours: too few and your gradients turn to banding, too many and the file balloons with near-identical shapes",
          "Denoise: removes the stray specks that JPEG compression leaves behind — raise it if your trace looks like it has dust on it",
          "Corner threshold: lower it for softer curves, raise it to keep sharp angles crisp",
          "Background removal: a white background isn't transparent, and it will trace as a big white rectangle behind your logo if you let it",
        ],
      },
      {
        type: "p",
        text: "The single biggest quality gain, though, is being able to see the trace before you commit. A tool that makes you export the file to find out whether the settings were right turns a two-minute job into twenty.",
      },
      { type: "h2", text: "Where does VectorPop fit in?" },
      {
        type: "p",
        text: "VectorPop is a small Windows app that does exactly this job and nothing else. You drop a PNG or JPEG, pick one of three presets — flat logo, detailed logo, or black-and-white line art — and the preview updates as you move the sliders. When you're happy, you export an SVG. Everything runs on your computer; not a single pixel leaves it.",
      },
      {
        type: "p",
        text: "It's free to try, with 5 SVG exports included. Pro is €39, paid once, and adds unlimited exports, vector PDF and high-resolution PNG export, AI background removal for photo backgrounds, one-click auto-tune, and batch processing. No subscription — because needing a vectorizer three times a year shouldn't cost you every month.",
      },
      { type: "h2", text: "Going further" },
      {
        type: "p",
        text: "Vectorization is not limited to logos. Our [complete guide to vectorizing an image](/blog/how-to-vectorize-an-image-complete-guide) covers the four methods and the settings that matter, and if your source is a JPG, read how to [convert a JPG to SVG](/blog/convert-jpg-to-svg). Wondering why your printer insists on vector? See [why printers ask for a vector file](/blog/why-printers-ask-for-vector-files). A confidential logo? See how to [vectorize a logo without uploading it to the internet](/blog/vectorize-without-uploading-to-the-internet). And if your logo turns blurry as soon as you enlarge it, read [why a logo gets blurry when enlarged](/blog/blurry-logo-when-enlarged). Ready to do it? Follow our tutorial to [vectorize a PNG logo step by step](/blog/vectorize-a-png-logo-step-by-step), with the exact settings to use.",
      },
      { type: "p", text: "Going further: the whole conversion in five ordered steps, with measured results on four types of image, is in [PNG to SVG: the complete method](/blog/png-to-svg-complete-method)." },
    ],
  }),
  make({
    slug: "svg-vs-png-when-to-use-which",
    title: "SVG vs PNG: Which One Do You Actually Need?",
    metaTitle:
      "SVG vs PNG: Which Format Do You Need? — VectorPop",
    description:
      "SVG scales infinitely while PNG is pixel-based. Understand key differences, ideal use cases, and how to choose the right format for web, print and logos.",
    date: "2026-07-17",
    author: "VectorPop Team",
    lang: "en",
    content: [
      {
        type: "p",
        text: "An SVG is a vector file: resolution-independent curves that redraw cleanly at any size. A PNG is a fixed grid of pixels, sharp only at the size it was saved for.",
      },
      {
        type: "p",
        text: "SVG and PNG both show images, both support transparency, and both open on every modern device. That's where the similarity ends. Choosing wrong doesn't break anything immediately — it just means your logo looks fuzzy on a banner, or your website takes four seconds to load a photo it didn't need to.",
      },
      { type: "h2", text: "What's the one difference that actually matters?" },
      {
        type: "p",
        text: "A PNG stores pixels: a fixed grid of coloured dots. An SVG stores instructions: draw this curve, fill it with that colour. Everything else follows from that.",
      },
      {
        type: "p",
        text: "Because an SVG is instructions, it has no resolution. It's redrawn at whatever size you ask for, so it's equally sharp on a favicon and on a lorry. Because a PNG is pixels, it has exactly one native size — enlarge it and you're stretching dots.",
      },
      {
        type: "p",
        text: "The flip side: instructions only work for things you can describe geometrically. A logo is a few dozen shapes. A photograph of a beach is millions of subtly different pixels, and no sane set of instructions describes it. That's why PNG isn't obsolete and never will be.",
      },
      { type: "h2", text: "Use SVG for" },
      {
        type: "ul",
        items: [
          "Logos and wordmarks — the whole point is that they turn up at every size",
          "Icons, especially on the web, where they stay sharp on high-density screens",
          "Line art, diagrams, charts, maps, stamps and signatures",
          "Anything going to a printer, an embroidery machine, a laser cutter or a vinyl cutter",
        ],
      },
      { type: "h2", text: "Use PNG for" },
      {
        type: "ul",
        items: [
          "Photographs and anything photographic",
          "Screenshots — text and interface antialiasing are pixel data, not shapes",
          "Complex artwork with fine texture, grain or painterly detail",
          "Anywhere a platform simply refuses SVG, which is still most social networks and many marketplaces",
        ],
      },
      { type: "h2", text: "What do people get wrong about SVG and PNG?" },
      {
        type: "p",
        text: "The first is assuming that saving a PNG as .svg makes it a vector. It doesn't. Some tools will happily wrap your pixel grid inside an SVG file — the extension changes, the file is still pixels, and it still turns to mush when enlarged. If your \"SVG\" contains a tag starting with <image, that's what happened, and your printer will notice.",
      },
      {
        type: "p",
        text: "The second is thinking SVG is always lighter. For a logo, the gap depends on the size of the PNG: our demo logo, traced automatically, weighs 18.7 KB as SVG, against 19.7 KB as a 600-pixel PNG (almost a tie) and 193 KB as a 4,000-pixel PNG — there, a real win ([our measurements](/blog/what-is-a-vector-file)). For a photo, tracing it into vector can easily produce a file several times larger than the PNG, because you've replaced a compact pixel grid with thousands of individual shapes. Lighter isn't a property of the format; it's a property of the match between format and content.",
      },
      { type: "h2", text: "So what if you only have a PNG?" },
      {
        type: "p",
        text: "That's the common case, and it's fixable when the content suits it. If your logo is flat colours or line art, tracing reconstructs it as real curves and you get a genuine SVG out the other end. If it's a photo, no tool will turn it into good vector — and any tool claiming otherwise is selling you a poster filter.",
      },
      {
        type: "p",
        text: "VectorPop does the tracing part on your own machine: drop the PNG, pick a preset, watch the preview, export the SVG. It's free to try with exports included, and your images never leave your computer — which matters more than people admit when the logo belongs to a client.",
      },
      { type: "h2", text: "Going further" },
      {
        type: "p",
        text: "Once you know which format you need, the next step is getting it. Our [guide to vectorizing an image](/blog/how-to-vectorize-an-image-complete-guide) explains how to turn a PNG or JPG into a clean SVG, and [why printers ask for vector files](/blog/why-printers-ask-for-vector-files) explains which formats to supply. Is your logo already blurry when enlarged? See [how to get a sharp logo](/blog/blurry-logo-when-enlarged). Not sure about your file? See [what a vector file is and how to check yours](/blog/what-is-a-vector-file).",
      },
    ],
  }),
  make({
    slug: "vectorpop-now-available-on-android",
    title: "VectorPop Is Now Available on Android",
    metaTitle:
      "VectorPop Vectorizer on Android — VectorPop",
    description:
      "VectorPop's local PNG/JPEG to SVG vectorization is now on Android: convert your logos and drawings directly on phone or tablet via Google Play Store.",
    date: "2026-08-08",
    author: "VectorPop Team",
    lang: "en",
    content: [
      {
        type: "p",
        text: "VectorPop converts PNG and JPEG images into editable SVG vector files directly on your device, without uploading anything.",
      },
      {
        type: "p",
        text: "VectorPop started as a Windows and Linux desktop app. It's now also on Android, available on the Google Play Store — the same PNG/JPEG-to-SVG tracing, now in your pocket.",
      },
      { type: "h2", text: "Why build an Android version?" },
      {
        type: "p",
        text: "A logo often needs vectorizing right when you're away from your computer — a client sends a PNG over chat, or you spot a print job that needs an SVG on the spot. The Android app covers that: drop an image, pick a preset, preview the result, export the SVG, all from your device.",
      },
      { type: "h2", text: "What stays the same as on desktop?" },
      {
        type: "ul",
        items: [
          "Tracing runs on your own device: your images never leave your phone",
          "The same presets and preview workflow as the desktop version",
          "Free exports included to start, same as on desktop",
        ],
      },
      { type: "h2", text: "Download VectorPop on Android" },
      {
        type: "p",
        text: "The app is available now, for free, on the Google Play Store: search for \"VectorPop\" or follow the direct link from this site's homepage.",
      },
      { type: "h2", text: "Going further" },
      {
        type: "p",
        text: "New to vectorization? Start with our [complete guide to vectorizing an image](/blog/how-to-vectorize-an-image-complete-guide), then learn how to [convert a JPG to SVG](/blog/convert-jpg-to-svg) from your phone or your PC.",
      },
    ],
  }),
  make({
    slug: "convertir-logo-png-en-svg",
    title: "Comment convertir un logo PNG en SVG (et pourquoi votre imprimeur insiste)",
    metaTitle:
      "Convertir un logo PNG en SVG : Guide — VectorPop",
    description:
      "Votre imprimeur réclame du vectoriel ? Découvrez comment vectoriser un logo PNG en SVG net et éditable sur votre ordinateur, sans aucun upload en ligne.",
    date: "2026-07-17",
    author: "Équipe VectorPop",
    lang: "fr",
    content: [
      {
        type: "p",
        text: "La vectorisation convertit une image pixel (PNG/JPEG) en fichier vectoriel (SVG) composé de courbes mathématiques, redimensionnables sans perte de netteté.",
      },
      {
        type: "p",
        text: "Ça commence toujours de la même façon. Vous envoyez votre logo à un imprimeur, un brodeur ou un enseigniste, et la réponse tombe : « Pouvez-vous nous envoyer le fichier vectoriel ? » Vous fouillez vos dossiers et retrouvez un PNG. Peut-être un JPEG. Le graphiste qui l'a créé il y a trois ans ne répond plus aux emails. Vous ouvrez donc le PNG, l'agrandissez à la taille d'une vitrine, et le regardez se dissoudre en un escalier de carrés colorés.",
      },
      { type: "h2", text: "Pourquoi un PNG ne peut-il pas s'agrandir sans devenir flou ?" },
      {
        type: "p",
        text: "Un PNG est une grille de pixels. Chacun a une position et une couleur fixes, et il y en a un nombre limité. Quand vous agrandissez l'image, le logiciel n'invente pas de nouveau détail — il grossit simplement chaque pixel existant, ou floute entre eux. C'est pourquoi un logo agrandi paraît soit pixelisé, soit flou, mais jamais net.",
      },
      {
        type: "p",
        text: "Un fichier vectoriel fonctionne différemment. Il ne stocke pas des pixels, mais des instructions — cette courbe, cette couleur, cette ligne droite. Quand vous le redimensionnez, les instructions sont simplement redessinées à la nouvelle taille. Le même SVG s'imprime net sur une carte de visite et sur une banderole de quatre mètres. C'est exactement pour ça que votre imprimeur le réclame, et ce n'est pas pour vous compliquer la vie.",
      },
      { type: "h2", text: "Que fait vraiment la vectorisation ?" },
      {
        type: "p",
        text: "Convertir un PNG en SVG s'appelle le tracé, ou la vectorisation. Le logiciel analyse la grille de pixels, détermine où se situent les frontières de couleur, et redessine ces frontières sous forme de courbes. C'est une reconstruction, pas une récupération : le fichier vectoriel original a disparu, et le tracé fait une estimation éclairée de ce à quoi il ressemblait.",
      },
      {
        type: "p",
        text: "Cette estimation est excellente sur certaines images, mauvaise sur d'autres. Autant savoir laquelle avant de commencer.",
      },
      {
        type: "ul",
        items: [
          "Fonctionne très bien : logos en aplats de couleur, icônes, dessins au trait, tampons, signatures, illustrations simples",
          "Fonctionne raisonnablement : logos avec dégradés doux ou quelques ombres, si vous autorisez plus de couleurs",
          "Fonctionne mal : les photographies — vous obtiendrez un fichier souvent 5 à 10 fois plus lourd que le PNG source, qui ressemble à un effet d'affiche, pas à une photo",
        ],
      },
      {
        type: "p",
        text: "La règle de base : plus la source est plate et propre, plus le tracé se rapproche de l'original. Un logo de 200 pixels de large capturé depuis un site web se tracera, mais chaque artefact JPEG autour des lettres sera tracé aussi. Partez toujours de la version la plus grande et la plus propre que vous ayez.",
      },
      { type: "h2", text: "Pourquoi ne pas envoyer son logo à un convertisseur en ligne ?" },
      {
        type: "p",
        text: "Cherchez un convertisseur et vous trouverez des dizaines de sites qui font ça dans votre navigateur. Ils fonctionnent. Mais regardez ce que vous faites réellement : vous envoyez le logo d'un client — ou votre propre marque pas encore dévoilée — sur un serveur dont vous ne savez rien, géré par une société dont vous n'avez pas lu les conditions, dans un pays que vous n'avez pas vérifié. Pour un petit projet perso, aucun souci. Pour du travail client, c'est une conversation que vous préférez éviter.",
      },
      {
        type: "p",
        text: "L'alternative consiste à tout faire sur votre propre machine. Rien n'est envoyé, rien n'est stocké, et ça marche même dans un train sans réseau.",
      },
      { type: "h2", text: "Comment obtenir un résultat SVG propre ?" },
      {
        type: "p",
        text: "Quel que soit l'outil utilisé, quelques réglages décident si votre SVG sera exploitable ou raté. Les comprendre prend cinq minutes et évite beaucoup de frustration.",
      },
      {
        type: "ul",
        items: [
          "Nombre de couleurs : trop peu et vos dégradés se transforment en bandes visibles, trop et le fichier gonfle avec des formes quasi identiques",
          "Débruitage : élimine les petits artefacts laissés par la compression JPEG — augmentez-le si votre tracé semble « poussiéreux »",
          "Seuil d'angle : abaissez-le pour des courbes plus douces, augmentez-le pour garder des angles nets",
          "Suppression du fond : un fond blanc n'est pas transparent, il se tracera comme un grand rectangle blanc derrière votre logo si vous le laissez faire",
        ],
      },
      {
        type: "p",
        text: "Le gain de qualité le plus important reste toutefois de pouvoir voir le tracé avant de valider. Un outil qui vous oblige à exporter le fichier pour savoir si les réglages étaient bons transforme un travail de deux minutes en vingt.",
      },
      { type: "h2", text: "Où se situe VectorPop dans tout ça ?" },
      {
        type: "p",
        text: "VectorPop est une petite application Windows qui fait exactement ce travail, et rien d'autre. Vous déposez un PNG ou un JPEG, choisissez l'un des trois presets — logo plat, logo détaillé, ou dessin au trait noir et blanc — et l'aperçu se met à jour pendant que vous déplacez les curseurs. Une fois satisfait, vous exportez un SVG. Tout tourne sur votre ordinateur ; pas un seul pixel n'en sort.",
      },
      {
        type: "p",
        text: "Gratuit pour démarrer, avec 5 exports SVG inclus. La version Pro coûte 39 €, en paiement unique, et ajoute les exports illimités, l'export PDF vectoriel et PNG haute définition, le détourage IA pour les fonds photo, le réglage automatique en un clic, et le traitement par lot. Aucun abonnement — parce qu'avoir besoin d'un vectoriseur trois fois par an ne devrait pas vous coûter tous les mois.",
      },
      { type: "h2", text: "Pour aller plus loin" },
      {
        type: "p",
        text: "La vectorisation ne se limite pas aux logos. Notre [guide complet pour vectoriser une image](/blog/comment-vectoriser-une-image-guide-complet) détaille les quatre méthodes et les réglages qui comptent, et si votre source est un JPG, voyez comment [convertir un JPG en SVG](/blog/convertir-jpg-en-svg). Vous vous demandez pourquoi votre imprimeur insiste ? Lisez [pourquoi les imprimeurs demandent un fichier vectoriel](/blog/pourquoi-imprimeurs-demandent-fichier-vectoriel). Un logo confidentiel ? Voyez comment [vectoriser un logo sans l'envoyer sur Internet](/blog/vectoriser-sans-envoyer-sur-internet). Et si votre logo devient flou dès qu'on l'agrandit, lisez [pourquoi un logo devient flou à l'agrandissement](/blog/logo-flou-a-l-agrandissement). Prêt à vous lancer ? Suivez notre tutoriel pour [vectoriser un logo PNG pas à pas](/blog/vectoriser-un-logo-png-pas-a-pas), avec les réglages exacts à utiliser.",
      },
      { type: "p", text: "Pour aller plus loin : toute la conversion en cinq étapes ordonnées, avec des mesures sur quatre types d'image, est dans [PNG vers SVG : la méthode complète](/blog/png-vers-svg-methode-complete)." },
    ],
  }),
  make({
    slug: "svg-vs-png-lequel-choisir",
    title: "SVG ou PNG : de quel format avez-vous vraiment besoin ?",
    metaTitle:
      "SVG ou PNG : quel format choisir ? — VectorPop",
    description:
      "Le SVG s'agrandit à l'infini, le PNG reste figé en pixels. Découvrez les différences clés et choisissez le format adapté pour l'impression et le web.",
    date: "2026-07-17",
    author: "Équipe VectorPop",
    lang: "fr",
    content: [
      {
        type: "p",
        text: "Un SVG est un fichier vectoriel : des courbes indépendantes de la résolution, redessinées nettement à n'importe quelle taille. Un PNG est une grille de pixels figée, nette seulement à la taille pour laquelle elle a été enregistrée.",
      },
      {
        type: "p",
        text: "Le SVG et le PNG affichent tous deux des images, gèrent tous deux la transparence, et s'ouvrent tous deux sur n'importe quel appareil récent. La ressemblance s'arrête là. Un mauvais choix ne casse rien dans l'immédiat — ça veut juste dire que votre logo paraît flou sur une banderole, ou que votre site met quatre secondes à charger une photo qui n'en avait pas besoin.",
      },
      { type: "h2", text: "Quelle est la seule différence qui compte vraiment ?" },
      {
        type: "p",
        text: "Un PNG stocke des pixels : une grille fixe de points colorés. Un SVG stocke des instructions : dessine cette courbe, remplis-la de cette couleur. Tout le reste en découle.",
      },
      {
        type: "p",
        text: "Parce qu'un SVG est fait d'instructions, il n'a pas de résolution. Il est redessiné à la taille demandée, donc il est tout aussi net sur un favicon que sur un camion. Parce qu'un PNG est fait de pixels, il n'a qu'une seule taille native — l'agrandir revient à étirer des points.",
      },
      {
        type: "p",
        text: "Le revers de la médaille : les instructions ne fonctionnent que pour ce qui peut se décrire géométriquement. Un logo, c'est quelques dizaines de formes. Une photo de plage, ce sont des millions de pixels subtilement différents, et aucun ensemble d'instructions sensé ne peut la décrire. C'est pourquoi le PNG n'est pas obsolète, et ne le sera jamais.",
      },
      { type: "h2", text: "Utilisez le SVG pour" },
      {
        type: "ul",
        items: [
          "Les logos et logotypes — tout l'intérêt est qu'ils apparaissent à toutes les tailles",
          "Les icônes, surtout sur le web, où elles restent nettes sur les écrans haute densité",
          "Les dessins au trait, diagrammes, graphiques, cartes, tampons et signatures",
          "Tout ce qui part vers un imprimeur, une brodeuse, une découpe laser ou un plotter de découpe",
        ],
      },
      { type: "h2", text: "Utilisez le PNG pour" },
      {
        type: "ul",
        items: [
          "Les photographies et tout contenu photographique",
          "Les captures d'écran — le texte et l'anticrénelage de l'interface sont des données de pixels, pas des formes",
          "Les illustrations complexes avec texture fine, grain ou détail peint",
          "Partout où une plateforme refuse simplement le SVG, ce qui reste le cas de la plupart des réseaux sociaux et de nombreuses marketplaces",
        ],
      },
      { type: "h2", text: "Quelles sont les erreurs fréquentes sur SVG et PNG ?" },
      {
        type: "p",
        text: "La première consiste à croire qu'enregistrer un PNG en .svg en fait un vectoriel. Ce n'est pas le cas. Certains outils enveloppent votre grille de pixels dans un fichier SVG sans broncher — l'extension change, le fichier reste des pixels, et il se dégrade toujours à l'agrandissement. Si votre « SVG » contient une balise commençant par <image, c'est exactement ce qui s'est passé, et votre imprimeur le remarquera.",
      },
      {
        type: "p",
        text: "La seconde consiste à croire que le SVG est toujours plus léger. Pour un logo, l'écart dépend de la taille du PNG : notre logo de démonstration, tracé automatiquement, pèse 18,7 Ko en SVG, contre 19,7 Ko en PNG de 600 pixels (presque égalité) et 193 Ko en PNG de 4 000 pixels — là, un vrai gain ([nos mesures](/blog/qu-est-ce-qu-un-fichier-vectoriel)). Pour une photo, la vectoriser peut facilement produire un fichier plusieurs fois plus lourd que le PNG, car vous remplacez une grille de pixels compacte par des milliers de formes individuelles. La légèreté n'est pas une propriété du format ; c'est une propriété de l'adéquation entre le format et le contenu.",
      },
      { type: "h2", text: "Et si vous n'avez qu'un PNG ?" },
      {
        type: "p",
        text: "C'est le cas le plus fréquent, et c'est réparable quand le contenu s'y prête. Si votre logo est en aplats de couleur ou en dessin au trait, le tracé le reconstruit en vraies courbes et vous obtenez un authentique SVG à la sortie. S'il s'agit d'une photo, aucun outil n'en fera un bon vectoriel — et tout outil qui prétend le contraire vous vend un effet d'affiche.",
      },
      {
        type: "p",
        text: "VectorPop réalise le tracé directement sur votre machine : déposez le PNG, choisissez un preset, observez l'aperçu, exportez le SVG. C'est gratuit pour démarrer avec exports inclus, et vos images ne quittent jamais votre ordinateur — ce qui compte plus qu'on ne l'admet quand le logo appartient à un client.",
      },
      { type: "h2", text: "Pour aller plus loin" },
      {
        type: "p",
        text: "Une fois le bon format identifié, reste à l'obtenir. Notre [guide pour vectoriser une image](/blog/comment-vectoriser-une-image-guide-complet) explique comment transformer un PNG ou un JPG en SVG propre, et [pourquoi les imprimeurs demandent du vectoriel](/blog/pourquoi-imprimeurs-demandent-fichier-vectoriel) précise les formats à fournir. Votre logo est déjà flou dès qu'on l'agrandit ? Voyez [comment obtenir un logo net](/blog/logo-flou-a-l-agrandissement). Un doute sur votre fichier ? Voyez [ce qu'est un fichier vectoriel et comment le vérifier](/blog/qu-est-ce-qu-un-fichier-vectoriel).",
      },
    ],
  }),
  make({
    slug: "vectorpop-disponible-sur-android",
    title: "VectorPop est maintenant disponible sur Android",
    metaTitle:
      "VectorPop est disponible sur Android — VectorPop",
    description:
      "VectorPop arrive sur mobile Android : vectorisez vos logos et images en SVG pur directement depuis votre smartphone ou tablette, 100% hors-ligne.",
    date: "2026-08-08",
    author: "Équipe VectorPop",
    lang: "fr",
    content: [
      {
        type: "p",
        text: "VectorPop convertit vos images PNG et JPEG en fichiers vectoriels SVG éditables, directement sur votre appareil, sans rien envoyer sur internet.",
      },
      {
        type: "p",
        text: "VectorPop était jusqu'ici une application de bureau, pour Windows et Linux. C'est maintenant aussi une application Android, disponible sur le Google Play Store — la même vectorisation PNG/JPEG vers SVG, désormais dans votre poche.",
      },
      { type: "h2", text: "Pourquoi une version Android ?" },
      {
        type: "p",
        text: "Un logo a souvent besoin d'être vectorisé au moment précis où vous n'êtes pas devant votre ordinateur — un client envoie un PNG par message, ou vous repérez un travail d'impression qui nécessite un SVG sur-le-champ. L'application Android répond à ce besoin : déposez une image, choisissez un preset, prévisualisez le résultat, exportez le SVG, le tout depuis votre appareil.",
      },
      { type: "h2", text: "Qu'est-ce qui ne change pas par rapport au bureau ?" },
      {
        type: "ul",
        items: [
          "Le tracé s'exécute sur votre appareil : vos images ne quittent jamais votre téléphone",
          "Les mêmes presets et le même flux d'aperçu que la version bureau",
          "Gratuit avec exports inclus pour démarrer, comme sur ordinateur",
        ],
      },
      { type: "h2", text: "Télécharger VectorPop sur Android" },
      {
        type: "p",
        text: "L'application est disponible dès maintenant, gratuitement, sur le Google Play Store : cherchez « VectorPop » ou suivez le lien direct depuis la page d'accueil de ce site.",
      },
      { type: "h2", text: "Pour aller plus loin" },
      {
        type: "p",
        text: "Nouveau dans la vectorisation ? Commencez par notre [guide complet pour vectoriser une image](/blog/comment-vectoriser-une-image-guide-complet), puis découvrez comment [convertir un JPG en SVG](/blog/convertir-jpg-en-svg) depuis votre téléphone ou votre PC.",
      },
    ],
  }),

  // --- VectoFix -----------------------------------------------------------

  make({
    slug: "why-your-vectorized-svg-lost-detail",
    title: "Why Your Vectorized SVG Lost Detail (And Why No Converter Tells You)",
    metaTitle:
      "Why Vectorized SVGs Lose Detail — VectoFix",
    description:
      "Raster-to-SVG tracing simplifies curves, causing distorted letters. Learn why converters drift and how local vector repair restores sharpness and accuracy.",
    date: "2026-08-12",
    author: "VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "Vector repair means comparing a traced SVG back to its source image, pixel by pixel, to locate exactly where detail was lost during vectorization — and fixing only that zone instead of the whole file.",
      },
      {
        type: "p",
        text: "You traced a customer logo, or received an SVG exported by another tool, and immediately noticed that something went wrong. A sharp typography serifs turned into rounded blobs. A smooth corporate gradient collapsed into stark, stepped color bands. Fine lines either vanished or took on an unsightly wobble.",
      },
      {
        type: "p",
        text: "That frustration is completely justified. Vectorization is inherently a simplification process: discrete pixel grids are converted into continuous mathematical Bézier curves. While some degree of geometric approximation is inevitable, working blind without knowing what was compromised is not.",
      },
      {
        type: "h2",
        text: "Why does vectorization distort fine details in logos and graphics?",
      },
      {
        type: "h3",
        text: "What actually happens when software converts pixels into Bézier curves?",
      },
      {
        type: "p",
        text: "A bitmap image (PNG, JPEG, WebP) stores color values at rigid coordinate points on a grid. In contrast, an SVG file stores geometric instructions — curve endpoints, control handles, fills, and strokes. To generate these curves, tracing algorithms must guess where a boundary begins and ends.",
      },
      {
        type: "p",
        text: "When pixels are slightly blurred or antialiased, the algorithm calculates an average threshold. In high-contrast flat shapes, this works well. But in fine lettering, micro-textures, or subtle shadows, the math rounds off corners, smoothing away distinctive artistic details.",
      },
      {
        type: "h3",
        text: "Why do JPEG compression artefacts ruin automatic vector traces?",
      },
      {
        type: "p",
        text: "When clients download logos from websites or send screenshots over WhatsApp, JPEG compression injects faint ringing noise and checkerboard pixel blocks around sharp borders. Standard vectorizers cannot distinguish intended artwork from compression noise.",
      },
      {
        type: "p",
        text: "The result is disastrous: the converter faithfully traces every single compression artifact, producing wavy outlines, jagged contours, and thousands of unnecessary anchor points that ruin laser cutters and vinyl plotters.",
      },
      {
        type: "h2",
        text: "Why do online and desktop converters fail to verify their own output?",
      },
      {
        type: "h3",
        text: "What is the blind spot behind conventional image-to-SVG converters?",
      },
      {
        type: "p",
        text: "Here is the critical design flaw in almost every converter on the market today: not a single tool rasterizes its own generated SVG back into pixels to measure discrepancy against your source bitmap. They run a forward pass, dump an SVG file onto your desktop, and immediately close the file.",
      },
      {
        type: "p",
        text: "Whether the vector looks identical to your source or lost 40% of its fidelity is left entirely to manual guesswork. You are forced to toggle between windows, squinting at overlapping layers in Illustrator or CorelDraw to spot what broke.",
      },
      {
        type: "h3",
        text: "Why are global settings the worst way to fix a local tracing defect?",
      },
      {
        type: "p",
        text: "Conventional vectorizers offer only global sliders: color precision, corner threshold, and noise reduction. These controls apply across 100% of the canvas. Yet, in real-world graphic files, defects are almost always localized — an illegible slogan under an otherwise perfect brand emblem.",
      },
      {
        type: "p",
        text: "Adjusting a global slider to fix one troubled corner forces the algorithm to re-trace the entire canvas. You end up bloating clean flat areas with thousands of extra nodes just to rescue one tiny detail, trading file weight against localized accuracy.",
      },
      {
        type: "h2",
        text: "How does pixel-by-pixel fidelity measurement solve the problem?",
      },
      {
        type: "h3",
        text: "How does objective error mapping eliminate guesswork?",
      },
      {
        type: "p",
        text: "Rather than guessing, VectoFix renders its newly calculated vector paths back into raw pixels and computes a pixel-by-pixel mathematical delta against the original bitmap. Any divergence beyond acceptable tolerance is instantly rendered on screen as a vibrant damage heatmap.",
      },
      {
        type: "p",
        text: "You immediately see highlighted red zones exactly where typography, shadows, or lines lost definition. By pressing the Space bar, you can instantly toggle back to the original image for instant visual verification.",
      },
      {
        type: "h3",
        text: "How does local brush repair and AI selection restore lost fidelity?",
      },
      {
        type: "p",
        text: "Once the damaged areas are visible, you simply paint over the red highlight with the magic brush, or click once with the embedded MobileSAM AI selector. VectoFix re-traces only the selected bounding box with maximum resolution and seamlessly stitches the refined curves back into the SVG structure.",
      },
      {
        type: "p",
        text: "Because neighboring strokes automatically fuse geometrically, the SVG never suffers from layered mask accumulation. You consistently achieve a 60% to 80% error reduction in under a second.",
      },
      {
        type: "h2",
        text: "Frequently Asked Questions About Vectorization Loss (FAQ)",
      },
      {
        type: "h3",
        text: "Why do straight lines wobble after vectorizing a low-resolution logo?",
      },
      {
        type: "p",
        text: "Wobbling occurs when tracing algorithms encounter antialiased stair-stepping on low-resolution edges. Instead of drawing a straight vector segment, the software creates multiple curves following individual pixel corners. In VectoFix, retouching the line with the magic brush recalculates straight geometric paths without distorting surrounding shapes.",
      },
      {
        type: "h3",
        text: "Can VectoFix restore tiny customer logos sent over WhatsApp or email?",
      },
      {
        type: "p",
        text: "Yes. You can paste graphics straight from your clipboard (Ctrl+V) or drag and drop files directly. The in-memory processing engine traces the file in RAM (+38% faster) and lets you isolate and re-render damaged text, crests, or emblems at Ultra-HD resolutions exceeding 2400 px / 4K.",
      },
      {
        type: "h3",
        text: "How does the free trial work before buying VectoFix?",
      },
      {
        type: "p",
        text: "VectoFix provides 3 full-resolution HD exports with zero watermark so you can test real cut files or print outputs in production. Once the trial quota is reached, you can continue exploring the tool in watermarked mode until you activate a lifetime €39 license without subscription.",
      },
      { type: "h2", text: "Going further" },
      {
        type: "p",
        text: "If you are still choosing how to trace in the first place, our [complete guide to vectorizing an image](/blog/how-to-vectorize-an-image-complete-guide) covers the methods and settings, and [how to convert a JPG to SVG](/blog/convert-jpg-to-svg) shows how to limit compression artifacts before the trace.",
      },
      {
        type: "p",
        text: "Related reading: [how to fix a bad vectorization without starting over](/vectofix/blog/how-to-fix-a-bad-vectorization-without-starting-over); [why one slider cannot fix a whole trace](/vectofix/blog/one-slider-cant-fix-a-whole-image); [what vector repair is](/vectofix/blog/what-is-vector-repair-guide-to-vector-qa).",
      },
      {
        type: "p",
        text: "Going further: next, read [how to fix an SVG after automatic vectorization](/vectofix/blog/how-to-fix-an-svg-after-automatic-vectorization) and [why your PNG to SVG conversion does not look like the original](/vectofix/blog/why-png-to-svg-conversion-doesnt-look-like-the-original).",
      },
      {
        type: "p",
        text: "Related reading: the opposite problem, when a trace adds specks instead of losing detail, is covered in [how to fix tiny shapes and artifacts in an SVG](/vectofix/blog/how-to-fix-tiny-shapes-and-artifacts-in-an-svg).",
      },
      { type: "p", text: "Related reading: how small a dot, hole or stroke must be before it disappears, with measurements, is covered in [why small details disappear when you convert PNG to SVG](/vectofix/blog/why-small-details-disappear-when-you-convert-png-to-svg)." },
    ],
  }),

  make({
    slug: "one-slider-cant-fix-a-whole-image",
    title: "Why One Slider Can't Fix a Vector Trace: The Case for Local SVG Repair",
    metaTitle:
      "Why One Slider Can't Fix an SVG Trace — VectoFix",
    description:
      "Global vectorizer settings bloat node count when fixing fine corners. Discover why localized SVG path repair is essential for laser and vinyl cutting.",
    date: "2026-08-12",
    author: "VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "Local vector repair means fixing only the specific zone of an SVG where detail was lost, instead of moving a single global setting that redraws the entire image.",
      },
      {
        type: "p",
        text: "Open any standard vectorization program — whether Adobe Illustrator Image Trace, Corel PowerTRACE, or an online conversion site — and you are greeted by the same handful of sliders: color count, path threshold, corner precision, and noise filtering.",
      },
      {
        type: "p",
        text: "Every time you drag one of these sliders, the software re-traces the entire image from scratch. If your goal was to clarify three tiny letters in a corner banner, you just forced every flat background, circle, and border across the canvas to be recalculated.",
      },
      {
        type: "h2",
        text: "Why do global tracing settings inevitably compromise vector quality?",
      },
      {
        type: "h3",
        text: "What is the hidden cost of turning up global curve precision?",
      },
      {
        type: "p",
        text: "Imagine a company crest featuring bold lettering over a solid background shield. The shield traces perfectly with 50 vector nodes. But the crest's ribbon has delicate shading that collapsed into an indistinct smudge.",
      },
      {
        type: "p",
        text: "To fix the ribbon, you turn the global precision slider up. The ribbon recovers its delicate folds, but the simple shield background now explodes from 50 nodes to 1,200 jagged points. By attempting to solve a local issue globally, you degraded clean geometry into heavy vector clutter.",
      },
      {
        type: "h3",
        text: "Why are vector defects almost always localized?",
      },
      {
        type: "p",
        text: "Graphic designs and branding files are fundamentally heterogeneous: they combine large, flat geometric expanses with intricate typographic details, drop shadows, or fine mascots. A single mathematical parameter cannot simultaneously serve a 500-pixel flat circle and a 12-pixel font serif.",
      },
      {
        type: "p",
        text: "Treating the file uniformly guarantees compromise: either your fine details blur away, or your flat shapes become bloated with microscopic nodes.",
      },
      {
        type: "h2",
        text: "Why is node count just as important as visual fidelity?",
      },
      {
        type: "h3",
        text: "How do excessive nodes sabotage laser cutters and CNC machines?",
      },
      {
        type: "p",
        text: "In software like LightBurn, RDWorks, or Vectric Aspire, every single anchor point represents a physical deceleration instruction for the stepper motors. When an SVG contains thousands of micro-nodes, the laser head stutters, vibrates, and slows down dramatically.",
      },
      {
        type: "p",
        text: "These mechanical pauses cause localized over-burning on delicate materials like acrylic, plywood, or leather. A clean vector path with minimal nodes ensures continuous, high-speed head movement and immaculate cut edges.",
      },
      {
        type: "h3",
        text: "Why does uncontrolled node density crash commercial embroidery machines?",
      },
      {
        type: "p",
        text: "Industrial embroidery digitizers (such as Wilcom or Tajima Pulse) translate vector vertices into needle penetrations and thread trim commands. Bloated vector traces lead to needle deflection, repeated thread snaps, and stiff fabric bunching that ruins garments.",
      },
      {
        type: "p",
        text: "Controlling the exact trade-off between fidelity and node count is the only way to deliver production-ready vector assets.",
      },
      {
        type: "h2",
        text: "How does VectoFix achieve surgical local vector repair?",
      },
      {
        type: "h3",
        text: "How does localized brush re-tracing preserve pristine regions?",
      },
      {
        type: "p",
        text: "VectoFix inspects the vectorization and highlights only drifted regions on a live fidelity map. You adjust your brush radius with the [ and ] shortcut keys and paint exclusively over the affected zone.",
      },
      {
        type: "p",
        text: "The software isolates that bounding region, recalculates precise curves at native resolution, and splices the patch into your SVG. The remainder of your vector graphic remains 100% untouched.",
      },
      {
        type: "h3",
        text: "What is automatic stroke fusion and why does it prevent file bloat?",
      },
      {
        type: "p",
        text: "Traditional graphic editors stack overlapping clip-paths and masks when you edit repeatedly. In VectoFix, when consecutive brush strokes overlap by 70% or more, the geometric engine automatically merges them into a unified boundary.",
      },
      {
        type: "p",
        text: "This prevents the multiplication of redundant tags and ensures that your exported SVG remains lightweight, clean, and immediately editable in Illustrator or CAD software.",
      },
      {
        type: "h2",
        text: "Frequently Asked Questions About Vector Nodes and Sliders (FAQ)",
      },
      {
        type: "h3",
        text: "How many nodes should a clean, professional logo have?",
      },
      {
        type: "p",
        text: "A well-optimized logo typically contains between 150 and 800 nodes depending on typography complexity. Automated converters frequently output 5,000 to 15,000 nodes. VectoFix displays live node count and fidelity indicators side-by-side so you can maintain optimal efficiency.",
      },
      {
        type: "h3",
        text: "What is the difference between Faithful and Light repair modes in VectoFix?",
      },
      {
        type: "p",
        text: "Faithful mode prioritizes maximum detail recovery, making it ideal for emblems, mascots, and script fonts. Light mode prioritizes minimal node generation, making it perfect for straight text, borders, and silhouettes where cutting speed matters most.",
      },
      {
        type: "h3",
        text: "Can I test VectoFix on my laser or CNC machine before purchasing?",
      },
      {
        type: "p",
        text: "Yes. VectoFix provides 3 free, full-quality HD exports without watermarks. You can take your exported SVG directly into LightBurn or your vinyl plotter to verify cut smoothness and path closure in real production.",
      },
      { type: "h2", text: "Going further" },
      {
        type: "p",
        text: "To understand what each tracing setting does before repairing, read our [guide to vectorizing an image](/blog/how-to-vectorize-an-image-complete-guide).",
      },
      {
        type: "p",
        text: "Related reading: [why a vectorized SVG loses detail](/vectofix/blog/why-your-vectorized-svg-lost-detail); [how to fix a bad vectorization without starting over](/vectofix/blog/how-to-fix-a-bad-vectorization-without-starting-over); [what VectoFix is and what it repairs](/vectofix/blog/introducing-vectofix).",
      },
      {
        type: "p",
        text: "Related reading: [how to fix an SVG after automatic vectorization](/vectofix/blog/how-to-fix-an-svg-after-automatic-vectorization).",
      },
      {
        type: "p",
        text: "To repair only the damaged zone without redoing everything, read [how to repair a vector trace without re-tracing the entire image](/vectofix/blog/how-to-repair-a-vector-trace-without-re-tracing-the-entire-image).",
      },
    ],
  }),

  make({
    slug: "introducing-vectofix",
    title: "Introducing VectoFix: The First Local Vector Repair Tool with AI Precision",
    metaTitle:
      "Introducing VectoFix: AI Vector Repair — VectoFix",
    description:
      "VectoFix is a local Windows app measuring tracing defects pixel by pixel. Repair damaged SVG paths surgically with a precision brush and MobileSAM AI.",
    date: "2026-08-12",
    author: "VectoFix Team",
    lang: "en",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "VectoFix is a Windows desktop application that measures, pixel by pixel, where a vectorized SVG lost detail compared to its source image, and lets you repair just that zone with a brush stroke or 1-click AI selection.",
      },
      {
        type: "p",
        text: "Converting raster bitmaps into crisp vectors has always been a painful bottleneck for sign makers, engravers, textile customizers, and graphic studios. Automated converters either over-smooth important artwork or generate noisy, unworkable files.",
      },
      {
        type: "p",
        text: "VectoFix changes the paradigm completely: instead of forcing you to accept an all-or-nothing conversion, it acts as a high-precision repair bench, identifying defects and restoring perfection where conventional tools give up.",
      },
      {
        type: "h2",
        text: "What makes VectoFix fundamentally different from ordinary vectorizers?",
      },
      {
        type: "h3",
        text: "How does VectoFix verify its own tracing accuracy?",
      },
      {
        type: "p",
        text: "Ordinary vectorizers trace blindly and immediately exit. VectoFix rasterizes its vector output into memory, compares every single pixel with the source bitmap, and calculates a rigorous mathematical fidelity score.",
      },
      {
        type: "p",
        text: "Defects, lost curves, and color bandings are pinpointed on an intuitive damage heatmap. You no longer have to spend 20 minutes inspecting artwork under a magnifying glass.",
      },
      {
        type: "h3",
        text: "Why is 100% offline, in-memory execution essential for professionals?",
      },
      {
        type: "p",
        text: "Web-based conversion platforms require uploading client logos to third-party servers, creating compliance risks under GDPR and violating non-disclosure agreements (NDAs).",
      },
      {
        type: "p",
        text: "VectoFix executes 100% locally on your Windows PC. Operating entirely in RAM without temporary disk writes, the tracing engine achieves a +38% speed boost, processing complex graphics in fractions of a second with total confidentiality.",
      },
      {
        type: "h2",
        text: "How does the four-step VectoFix workflow operate in practice?",
      },
      {
        type: "h3",
        text: "Step 1: Rapid ingestion via drag-and-drop and clipboard paste",
      },
      {
        type: "p",
        text: "There is no tedious file dialog requirement. Simply drag PNG, JPG, WebP, or SVG files into the window, or press Ctrl+V to paste screenshots directly from WhatsApp Web or your browser. The file opens and traces instantly.",
      },
      {
        type: "h3",
        text: "Step 2: Damage visualization and instant comparison",
      },
      {
        type: "p",
        text: "The damage heatmap illuminates problematic edges in vivid red. Hold down the Space bar or D key to instantly switch between the original bitmap and the vector trace, verifying accuracy at a glance.",
      },
      {
        type: "h3",
        text: "Step 3: Magic brush retouching and 1-click MobileSAM AI",
      },
      {
        type: "p",
        text: "Paint over flawed lines using keyboard brush resizing ([ and ]). Alternatively, click once with the integrated MobileSAM AI tool to isolate intricate shapes in under 35 milliseconds. Consecutive strokes fuse automatically to keep vector structure clean.",
      },
      {
        type: "h3",
        text: "Step 4: Ultra-HD export for professional fabrication",
      },
      {
        type: "p",
        text: "Export clean vector SVG files compatible with LightBurn, Cricut, Roland CutStudio, and Illustrator, or export Ultra-HD PNGs (> 2400 px / 4K) with pixel-perfect resolution for large-format print proofing.",
      },
      {
        type: "h2",
        text: "Frequently Asked Questions About VectoFix (FAQ)",
      },
      {
        type: "h3",
        text: "What are the computer requirements for running VectoFix?",
      },
      {
        type: "p",
        text: "VectoFix runs on Windows 10 and Windows 11 (64-bit). It is engineered as a lightweight, native desktop application that does not require heavy GPU hardware or an internet connection.",
      },
      {
        type: "h3",
        text: "How much does VectoFix cost and how does licensing work?",
      },
      {
        type: "p",
        text: "VectoFix Pro is available for a one-time payment of €39. There are zero recurring monthly subscriptions. Your purchase grants lifetime access, free version updates, and offline license validation with a 14-day grace period.",
      },
      {
        type: "h3",
        text: "What features are included in the free download?",
      },
      {
        type: "p",
        text: "The free trial provides unrestricted access to vectorization, damage heatmaps, the magic brush, AI selection, and 3 full-resolution HD exports without any watermark. After 3 exports, saving switches to a watermarked mode until you choose to unlock the full license.",
      },
      { type: "h2", text: "Going further" },
      {
        type: "p",
        text: "VectoFix repairs a trace; to create one from scratch, see our [complete guide to vectorizing an image](/blog/how-to-vectorize-an-image-complete-guide) and [how to convert a JPG to SVG](/blog/convert-jpg-to-svg).",
      },
      {
        type: "p",
        text: "Related reading: [what vector repair is](/vectofix/blog/what-is-vector-repair-guide-to-vector-qa); [why a vectorized SVG loses detail](/vectofix/blog/why-your-vectorized-svg-lost-detail); [why one slider cannot fix a whole trace](/vectofix/blog/one-slider-cant-fix-a-whole-image).",
      },
    ],
  }),

  make({
    slug: "pourquoi-votre-svg-vectorise-a-perdu-du-detail",
    title: "Pourquoi votre SVG vectorisé a perdu du détail (et pourquoi aucun convertisseur ne vous le dit)",
    metaTitle:
      "Pourquoi un SVG perd du détail — VectoFix",
    description:
      "La vectorisation simplifie les pixels en courbes, déformant lettrages et finesses. Découvrez pourquoi les traceurs dérivent et comment réparer le SVG.",
    date: "2026-08-12",
    author: "Équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "La réparation vectorielle consiste à comparer un tracé SVG à son image source, pixel par pixel, pour localiser exactement où le détail a été perdu lors de la vectorisation — et à ne corriger que cette zone plutôt que tout le fichier.",
      },
      {
        type: "p",
        text: "La scène se répète quotidiennement dans les ateliers de marquage, de gravure et les agences : vous vectorisez le logo d'un client ou récupérez un SVG généré automatiquement, et le constat est sans appel. Les empattements de typographie sont arrondis, les lignes droites ondulent, et les dégradés subtils se sont transformés en marches d'escalier disgracieuses.",
      },
      {
        type: "p",
        text: "Cette déception est parfaitement normale. Vectoriser consiste par définition à simplifier : remplacer une grille de pixels par des équations géométriques de Bézier. Mais si une part de simplification est inévitable, accepter de travailler à l'aveugle sans savoir où les dégâts se sont produits ne l'est pas.",
      },
      {
        type: "h2",
        text: "Pourquoi la vectorisation déforme-t-elle les détails fins et les typographies ?",
      },
      {
        type: "h3",
        text: "Que se passe-t-il réellement quand un pixel devient une courbe de Bézier ?",
      },
      {
        type: "p",
        text: "Une image matricielle (PNG, JPEG, WebP) enregistre des couleurs fixes dans une grille rigide. Un fichier SVG enregistre des formules mathématiques décrivant des formes, des points d'ancrage et des tangentes. Pour tracer un vecteur, le logiciel calcule une moyenne des transitions de contraste.",
      },
      {
        type: "p",
        text: "Sur des contours flous ou des lissages d'anticrénelage, l'algorithme tranche arbitrairement. Les angles vifs sont gommés, les espaces négatifs fins (comme le centre d'un « e » ou d'un « a ») se bouchent, et l'identité visuelle de la marque se dégrade.",
      },
      {
        type: "h3",
        text: "Pourquoi les artefacts JPEG de WhatsApp détruisent-ils les tracés automatiques ?",
      },
      {
        type: "p",
        text: "Les logos envoyés par les clients finaux proviennent presque toujours de captures d'écran ou de partages WhatsApp compressés. La compression JPEG injecte du bruit et des micro-blocs de pixels autour du lettrage.",
      },
      {
        type: "p",
        text: "Un vectoriseur standard ne sait pas distinguer le dessin authentique du bruit de compression : il trace fidèlement chaque imperfection, produisant des contours bosselés et des centaines de micro-nœuds inutiles qui bloquent les découpeuses vinyle et les lasers.",
      },
      {
        type: "h2",
        text: "Pourquoi aucun convertisseur en ligne ne vérifie-t-il son propre résultat ?",
      },
      {
        type: "h3",
        text: "L'angle mort des convertisseurs : l'absence totale de boucle de contrôle",
      },
      {
        type: "p",
        text: "Voici le paradoxe des outils de conversion actuels : aucun outil image-vers-SVG — qu'il soit gratuit, payant ou en ligne — ne re-rasterise son propre fichier SVG pour le comparer pixel par pixel à votre image de départ. Ils appliquent leur algorithme, génèrent un fichier, et s'arrêtent là.",
      },
      {
        type: "p",
        text: "L'outil ignore totalement s'il a réussi ou massacré votre visuel. La corvée d'inspection visuelle vous est entièrement déléguée, à comparer deux fenêtres côte à côte en plissant les yeux dans Illustrator.",
      },
      {
        type: "h3",
        text: "Pourquoi les curseurs de réglage globaux sont-ils inadaptés aux défauts locaux ?",
      },
      {
        type: "p",
        text: "Face à un tracé décevant, les logiciels traditionnels n'offrent que des curseurs globaux (seuil de détail, lissage, nombre de couleurs). Or, un défaut graphique est presque toujours localisé : un texte secondaire illisible alors que le blason principal est parfait.",
      },
      {
        type: "p",
        text: "Pousser un curseur global pour sauver un mot oblige l'algorithme à redessiner toute l'image : vous alourdissez inutilement les zones saines avec des milliers de nœuds supplémentaires, créant un fichier trop lourd et inexploitable.",
      },
      {
        type: "h2",
        text: "Comment la mesure d'écart et la réparation locale résolvent-elles l'impasse ?",
      },
      {
        type: "h3",
        text: "Comment la carte d'écart objective supprime-t-elle le doute ?",
      },
      {
        type: "p",
        text: "Au lieu d'avancer à l'aveugle, VectoFix recalcule le rendu matriciel de son tracé et effectue une soustraction pixel par pixel avec l'image source. Les zones divergentes s'affichent immédiatement sous forme d'une carte thermique rouge vif.",
      },
      {
        type: "p",
        text: "Vous voyez instantanément où se situent les pertes. Une pression sur la touche Espace affiche l'image originale en surimpression immédiate pour comparer sans quitter votre zone de travail.",
      },
      {
        type: "h3",
        text: "Comment le pinceau magique et l'IA MobileSAM rétablissent-ils la netteté ?",
      },
      {
        type: "p",
        text: "Il vous suffit de peindre sur la zone en rouge avec le pinceau magique (taille ajustable via les touches [ et ]) ou de cliquer pour détourer avec l'IA MobileSAM embarquée. VectoFix retrace localement avec une précision chirurgicale et recolle les courbes dans le document SVG sans créer de calques parasites.",
      },
      {
        type: "p",
        text: "Le résultat est sans appel : un gain immédiat de 60 à 80% de fidélité en moins d'une seconde, sans altérer les éléments déjà réussis.",
      },
      {
        type: "h2",
        text: "Questions fréquentes sur la perte de détail en vectorisation (FAQ)",
      },
      {
        type: "h3",
        text: "Pourquoi les textes d'un logo deviennent-ils illisibles après vectorisation ?",
      },
      {
        type: "p",
        text: "Les caractères typographiques comportent des courbes précises et des contreformes minuscules. Lorsque l'image source manque de résolution, le vectoriseur global fusionne les lettres entre elles. Dans VectoFix, peindre localement sur le texte force un calcul haute définition qui redéfinit les pleins et les déliés.",
      },
      {
        type: "h3",
        text: "Peut-on récupérer un logo client basse définition pour une impression grand format ?",
      },
      {
        type: "p",
        text: "Absolument. Grâce à l'ingestion directe par Ctrl+V ou glisser-déposer et au moteur d'export Ultra-HD (> 2400 px / 4K), vous pouvez vectoriser et corriger un logo basse définition pour l'exporter en SVG vectoriel pur, agrandissable à l'infini pour une banderole ou une enseigne sans pixellisation.",
      },
      {
        type: "h3",
        text: "Comment tester VectoFix gratuitement en conditions réelles de production ?",
      },
      {
        type: "p",
        text: "VectoFix propose un essai complet offrant 3 exports HD sans aucun filigrane ni carte bancaire. Vous pouvez tester directement vos fichiers de découpe ou d'impression. Au-delà, l'export reste accessible en mode dégradé avec filigrane jusqu'à l'acquisition de la licence à 39 € à vie.",
      },
      { type: "h2", text: "Pour aller plus loin" },
      {
        type: "p",
        text: "Si vous hésitez encore sur la manière de tracer, notre [guide complet pour vectoriser une image](/blog/comment-vectoriser-une-image-guide-complet) détaille les méthodes et les réglages, et [convertir un JPG en SVG](/blog/convertir-jpg-en-svg) montre comment limiter les artefacts de compression avant le tracé.",
      },
      {
        type: "p",
        text: "À lire aussi : [comment réparer une mauvaise vectorisation sans tout recommencer](/vectofix/blog/comment-reparer-une-mauvaise-vectorisation-sans-tout-recommencer) ; [pourquoi un seul curseur ne peut pas tout réparer](/vectofix/blog/un-seul-curseur-ne-peut-pas-tout-reparer) ; [ce qu'est la réparation vectorielle](/vectofix/blog/qu-est-ce-que-la-reparation-vectorielle-guide-vector-qa).",
      },
      {
        type: "p",
        text: "Pour aller plus loin : lisez ensuite [comment corriger un SVG après une vectorisation automatique](/vectofix/blog/corriger-un-svg-apres-vectorisation-automatique) et [pourquoi votre conversion PNG en SVG ne ressemble pas à l'original](/vectofix/blog/pourquoi-conversion-png-svg-ne-ressemble-pas-a-l-original).",
      },
      {
        type: "p",
        text: "À lire aussi : le problème inverse, quand la vectorisation ajoute des taches au lieu d'en perdre, est traité dans [comment corriger les petites formes et les artefacts dans un SVG](/vectofix/blog/corriger-les-petites-formes-et-artefacts-dans-un-svg).",
      },
      { type: "p", text: "À lire aussi : pour savoir à partir de quelle taille un point, un trou ou un trait disparaît, avec des mesures, lisez [pourquoi les petits détails disparaissent quand on convertit un PNG en SVG](/vectofix/blog/pourquoi-les-petits-details-disparaissent-en-convertissant-png-en-svg)." },
    ],
  }),

  make({
    slug: "un-seul-curseur-ne-peut-pas-tout-reparer",
    title: "Pourquoi un seul curseur ne peut pas réparer un tracé : l'impératif de la retouche vectorielle locale",
    metaTitle:
      "Retouche vectorielle locale vs curseur — VectoFix",
    description:
      "Pousser un réglage global dégrade tout le fichier SVG. Découvrez pourquoi le contrôle des nœuds et la réparation chirurgicale locale sauvent vos tracés.",
    date: "2026-08-12",
    author: "Équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "La réparation vectorielle locale consiste à corriger uniquement la zone précise d'un SVG où le détail a été perdu, plutôt que de déplacer un réglage global unique qui redessine toute l'image.",
      },
      {
        type: "p",
        text: "Dans tous les convertisseurs conventionnels, le panneau de configuration impose les mêmes curseurs : précision du tracé, seuil d'angle, réduction du bruit et lissage. Chacun de ces contrôles agit de manière monolithique sur l'intégralité du visuel.",
      },
      {
        type: "p",
        text: "Cette approche part du principe erroné qu'une image présente des caractéristiques uniformes. En pratique, une illustration ou un logo commercial est toujours hétérogène, mêlant grands aplats épurés et lettrages délicats.",
      },
      {
        type: "h2",
        text: "Pourquoi les réglages globaux aggravent-ils les défauts d'un tracé vectoriel ?",
      },
      {
        type: "h3",
        text: "Le piège de la précision globale : réparer un détail au détriment du poids",
      },
      {
        type: "p",
        text: "Imaginons un écusson d'artisan avec un fond uni et un outil finement gravé au centre. Le fond uni se vectorise parfaitement avec 30 nœuds. En revanche, les rainures de l'outil ont disparu.",
      },
      {
        type: "p",
        text: "Si vous augmentez la précision globale pour faire réapparaître les rainures, le réglage s'applique aussi au fond uni. Ce dernier se retrouve subitement découpé en centaines de micro-facettes et 1 500 nœuds. Vous avez corrigé un détail en sabotant la légèreté de tout le fichier.",
      },
      {
        type: "h3",
        text: "Pourquoi les défauts de vectorisation sont-ils systématiquement localisés ?",
      },
      {
        type: "p",
        text: "Dans un logo d'entreprise, les anomalies de conversion se concentrent presque toujours dans les dégradés doux, les petites majuscules d'un slogan ou les croisements de lignes fines. Le contour principal et les formes géométriques de base sont déjà impeccables dès la première passe.",
      },
      {
        type: "p",
        text: "Vouloir réparer un problème local avec un outil global revient à utiliser un rouleau de peintre en bâtiment pour restaurer une enluminure : c'est un outil grossier pour une tâche de haute précision.",
      },
      {
        type: "h2",
        text: "Pourquoi le nombre de nœuds est-il aussi crucial que la fidélité visuelle ?",
      },
      {
        type: "h3",
        text: "Comment l'explosion du nombre de nœuds handicape-t-elle les machines laser ?",
      },
      {
        type: "p",
        text: "Dans les ateliers équipés de logiciels comme LightBurn ou RDWorks, chaque nœud vectoriel impose une consigne de calcul de trajectoire pour la tête laser. Un tracé surchargé de milliers de points microscopiques provoque des saccades mécaniques et des micro-pauses.",
      },
      {
        type: "p",
        text: "Ces arrêts infinitésimaux créent des brûlures sur les bords du bois ou de l'acrylique et réduisent considérablement la vitesse de coupe. Un vecteur professionnel doit être net mais sobre en points d'ancrage.",
      },
      {
        type: "h3",
        text: "Pourquoi les brodeuses professionnelles rejettent-elles les fichiers surchargés ?",
      },
      {
        type: "p",
        text: "En broderie industrielle (Wilcom, Tajima Pulse), les nœuds vectoriels déterminent les points de pénétration de l'aiguille et les changements de direction du fil. Un vecteur mal optimisé entraîne des casses de fil à répétition, une surépaisseur de tissu rigide et des bourrages machines coûteux.",
      },
      {
        type: "p",
        text: "Le ratio fidélité / nombre de nœuds doit être visible et maîtrisé en permanence pour garantir la fabricabilité du projet.",
      },
      {
        type: "h2",
        text: "Comment VectoFix réconcilie-t-il fidélité maximale et sobriété technique ?",
      },
      {
        type: "h3",
        text: "La retouche ciblée au pinceau : réparer sans toucher au reste",
      },
      {
        type: "p",
        text: "VectoFix affiche en temps réel la fidélité globale et le compteur exact de nœuds. Lorsque vous passez un coup de pinceau magique sur un détail flou, seule la zone couverte est recalculée à haute précision.",
      },
      {
        type: "p",
        text: "Les aplats et contours sains ne bougent pas d'un cheveu. Vous améliorez la lisibilité là où c'est nécessaire, sans ajouter un seul nœud superflu sur le reste du document.",
      },
      {
        type: "h3",
        text: "Qu'est-ce que la fusion automatique des tracés dans VectoFix ?",
      },
      {
        type: "p",
        text: "Si vous passez plusieurs coups de pinceau successifs pour peaufiner une zone, les vectoriseurs classiques superposent des calques et des masques de découpe. VectoFix intègre un moteur de fusion géométrique qui réunit automatiquement les coups se chevauchant à plus de 70%.",
      },
      {
        type: "p",
        text: "Le tracé reste unifié, sans empilement de calques ni balises XML redondantes, garantissant un SVG propre et immédiatement utilisable en CAO/DAO.",
      },
      {
        type: "h2",
        text: "Questions fréquentes sur les nœuds et la retouche locale (FAQ)",
      },
      {
        type: "h3",
        text: "Qu'apportent les modes « Fidèle » et « Léger » dans VectoFix ?",
      },
      {
        type: "p",
        text: "Le mode Fidèle privilégie la restitution maximale des micro-détails (idéal pour un blason ou une signature). Le mode Léger génère un tracé simplifié avec un minimum de nœuds (parfait pour le vinyle de découpe et le laser). Vous pouvez combiner les deux modes sur des zones distinctes d'un même fichier.",
      },
      {
        type: "h3",
        text: "Comment éviter que le laser ne passe deux fois sur la même ligne ?",
      },
      {
        type: "p",
        text: "Les doubles lignes apparaissent quand des calques vectoriels se superposent sans fusion. La fusion géométrique automatique de VectoFix supprime les tracés dupliqués sous-jacents, produisant des courbes fermées uniques prêtes pour LightBurn.",
      },
      {
        type: "h3",
        text: "Puis-je exporter un fichier de test pour ma machine avant de payer ?",
      },
      {
        type: "p",
        text: "Oui. L'essai gratuit de VectoFix inclut 3 exports HD complets et sans filigrane. Vous pouvez les charger directement dans votre traceur de découpe ou logiciel laser pour valider la fluidité du tracé avant tout engagement.",
      },
      { type: "h2", text: "Pour aller plus loin" },
      {
        type: "p",
        text: "Pour comprendre ce que fait chaque réglage de tracé avant de réparer, lisez notre [guide pour vectoriser une image](/blog/comment-vectoriser-une-image-guide-complet).",
      },
      {
        type: "p",
        text: "À lire aussi : [pourquoi un SVG vectorisé perd du détail](/vectofix/blog/pourquoi-votre-svg-vectorise-a-perdu-du-detail) ; [comment réparer une mauvaise vectorisation sans tout recommencer](/vectofix/blog/comment-reparer-une-mauvaise-vectorisation-sans-tout-recommencer) ; [ce qu'est VectoFix et ce qu'il répare](/vectofix/blog/presentation-vectofix).",
      },
      {
        type: "p",
        text: "À lire aussi : [comment corriger un SVG après une vectorisation automatique](/vectofix/blog/corriger-un-svg-apres-vectorisation-automatique).",
      },
      {
        type: "p",
        text: "Pour ne réparer que la zone abîmée sans tout refaire, lisez [comment réparer un tracé vectoriel sans retracer toute l'image](/vectofix/blog/reparer-un-trace-vectoriel-sans-retracer-toute-l-image).",
      },
    ],
  }),

  make({
    slug: "presentation-vectofix",
    title: "Présentation de VectoFix : Le premier outil de réparation vectorielle locale assisté par IA",
    metaTitle:
      "Présentation de VectoFix : Réparation SVG — VectoFix",
    description:
      "VectoFix mesure les défauts d'un tracé vectoriel au pixel près. Réparez les zones abîmées d'un coup de pinceau magique ou à l'IA MobileSAM sur Windows.",
    date: "2026-08-12",
    author: "Équipe VectoFix",
    lang: "fr",
    app: "vectofix",
    content: [
      {
        type: "p",
        text: "VectoFix est une application de bureau pour Windows qui mesure, pixel par pixel, où un SVG vectorisé a perdu du détail par rapport à son image source, et vous permet de réparer cette seule zone d'un coup de pinceau magique ou d'un clic assisté par IA.",
      },
      {
        type: "p",
        text: "Pour les professionnels du marquage, de l'enseigne, de la gravure laser et du design graphique, la vectorisation d'images clients basse définition est souvent une corvée interminable. Les outils automatiques déforment les lettres et les contours, obligeant les graphistes à redessiner à la plume pendant 45 minutes par fichier.",
      },
      {
        type: "p",
        text: "VectoFix a été créé pour combler précisément ce vide : offrir un établi de retouche vectorielle ultra-rapide capable de transformer un logo imparfait en un tracé de production irréprochable en moins de deux minutes.",
      },
      {
        type: "h2",
        text: "En quoi VectoFix est-il fondamentalement différent des autres vectoriseurs ?",
      },
      {
        type: "h3",
        text: "La mesure objective de fidélité : la fin de l'inspection à l'aveugle",
      },
      {
        type: "p",
        text: "Les vectoriseurs traditionnels ne comparent jamais leur résultat à l'image originale. VectoFix recalcule en mémoire vive le rendu exact de son vecteur, le compare à l'image source et génère un indice de fidélité objectif.",
      },
      {
        type: "p",
        text: "Les écarts de tracé apparaissent en surbrillance rouge sous forme d'une carte thermique interactive. Vous savez exactement où intervenir sans perdre de temps à inspecter chaque recoin.",
      },
      {
        type: "h3",
        text: "Pourquoi le traitement 100% local en mémoire vive est-il indispensable ?",
      },
      {
        type: "p",
        text: "Les convertisseurs web exigent de téléverser les fichiers de vos clients sur des serveurs distants non sécurisés, posant un risque majeur de non-conformité RGPD et de violation du secret d'affaires.",
      },
      {
        type: "p",
        text: "VectoFix s'exécute à 100% en local sur votre PC Windows. Son moteur optimisé travaille directement en mémoire vive sans écriture de fichiers temporaires sur disque (+38% de rapidité), garantissant une réactivité fluide et une confidentialité absolue de vos créations.",
      },
      {
        type: "h2",
        text: "Comment se déroule le workflow pas-à-pas dans VectoFix ?",
      },
      {
        type: "h3",
        text: "1. Ingestion instantanée par glisser-déposer ou Ctrl+V",
      },
      {
        type: "p",
        text: "Inutile d'enregistrer préalablement le fichier sur votre bureau : faites simplement glisser une image dans la fenêtre ou collez directement une capture d'écran du presse-papier avec Ctrl+V (depuis WhatsApp Web, un mail ou un navigateur). Le tracé s'effectue automatiquement.",
      },
      {
        type: "h3",
        text: "2. Visualisation des défauts et comparaison instantanée",
      },
      {
        type: "p",
        text: "La carte des écarts vous montre en rouge les zones à retoucher. Maintenez la touche Espace ou D enfoncée pour afficher immédiatement l'image originale et comparer le vecteur avec la source en un coup d'œil.",
      },
      {
        type: "h3",
        text: "3. Retouche au pinceau magique et détourage 1-clic par IA",
      },
      {
        type: "p",
        text: "Ajustez la taille du pinceau avec les touches [ et ] et peignez sur les détails dégradés : la zone est recalculée avec un gain immédiat de 60 à 80% de précision. Pour isoler un symbole ou une silhouette extérieure, cliquez simplement pour activer le détourage intelligent MobileSAM en 35 millisecondes.",
      },
      {
        type: "h3",
        text: "4. Export haute définition prêt pour la fabrication",
      },
      {
        type: "p",
        text: "Exportez en SVG vectoriel pur pour vos traceurs de découpe (Roland, Cricut), lasers (LightBurn) ou brodeuses (Wilcom), ou générez un PNG Ultra-HD (> 2400 px / 4K) pour vos BAT d'impression grand format.",
      },
      {
        type: "h2",
        text: "Questions fréquentes sur VectoFix (FAQ)",
      },
      {
        type: "h3",
        text: "Quelle est la configuration minimale requise pour utiliser VectoFix ?",
      },
      {
        type: "p",
        text: "VectoFix fonctionne sur tout PC équipé de Windows 10 ou Windows 11 (64 bits). L'application est native, légère et n'exige ni carte graphique haut de gamme ni connexion Internet permanente.",
      },
      {
        type: "h3",
        text: "Combien coûte VectoFix et comment fonctionne la licence ?",
      },
      {
        type: "p",
        text: "VectoFix Pro est proposé en achat unique à 39 €, sans aucun abonnement récurrent. Vous bénéficiez d'une utilisation à vie, de toutes les mises à jour futures et d'une activation flexible tolérant l'usage hors-ligne.",
      },
      {
        type: "h3",
        text: "Que contient la version d'essai gratuite ?",
      },
      {
        type: "p",
        text: "La version d'essai donne accès à l'ensemble des outils (vectorisation, carte thermique, pinceau magique, détourage IA) et inclut 3 exports HD complets sans filigrane pour tester la production sur vos propres machines. Ensuite, les exports continuent de fonctionner avec un filigrane de prévisualisation jusqu'à l'activation.",
      },
      { type: "h2", text: "Pour aller plus loin" },
      {
        type: "p",
        text: "VectoFix répare un tracé ; pour en créer un depuis zéro, voyez notre [guide complet pour vectoriser une image](/blog/comment-vectoriser-une-image-guide-complet) et [comment convertir un JPG en SVG](/blog/convertir-jpg-en-svg).",
      },
      {
        type: "p",
        text: "À lire aussi : [ce qu'est la réparation vectorielle](/vectofix/blog/qu-est-ce-que-la-reparation-vectorielle-guide-vector-qa) ; [pourquoi un SVG vectorisé perd du détail](/vectofix/blog/pourquoi-votre-svg-vectorise-a-perdu-du-detail) ; [pourquoi un seul curseur ne peut pas tout réparer](/vectofix/blog/un-seul-curseur-ne-peut-pas-tout-reparer).",
      },
    ],
  }),

  ...vectofixNewPosts,

  ...seoFrDrafts.map(make),
  ...seoEnDrafts.map(make),
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
