import type { BlogPost } from "./blog-posts";

// English versions of the "vectorize an image" cluster (FR originals live in
// blog-posts-seo-fr.ts). Internal links are written [anchor](/path) and turned
// into <a> by blog.$slug.tsx.
type Draft = Omit<BlogPost, "readingTime">;

export const seoEnDrafts: Draft[] = [
  {
    slug: "how-to-vectorize-an-image-complete-guide",
    title: "How to Vectorize an Image: A Complete Guide to Getting a Clean SVG",
    metaTitle:
      "How to Vectorize an Image: 4 Methods Compared — VectorPop",
    description:
      "Vectorizing turns pixels into scalable curves. Compare 4 ways to do it (Illustrator, Inkscape, online tools, a local app), the settings that matter, and which images work best.",
    date: "2026-10-01",
    author: "VectorPop Team",
    lang: "en",
    content: [
      {
        type: "p",
        text: "Vectorizing an image means converting a pixel-based image (PNG, JPG) into a vector file (SVG, PDF, EPS) described by curves and mathematical shapes. The result scales to any size without losing sharpness, prints cleanly on any medium and stays editable colour by colour.",
      },
      {
        type: "p",
        text: "The question always shows up at the same moment: a printer, an embroiderer or a sign maker asks for \"the vector file\", and all you have is an image grabbed from a website, an email or an old folder. This guide explains what vectorization really does, which images suit it, which methods exist and how to get a clean SVG instead of a file full of useless points.",
      },
      { type: "h2", text: "What happens when you vectorize an image?" },
      {
        type: "p",
        text: "A PNG or JPG is a grid of pixels: each cell has a position and a colour, and there is only a fixed number of them. When you enlarge the image, the software does not create extra detail, it just makes the squares bigger or blurs between them. That is why an enlarged logo turns soft or stair-stepped. We covered this in detail in our article on [converting a PNG logo to SVG](/blog/how-to-convert-a-png-logo-to-svg).",
      },
      {
        type: "p",
        text: "A [vector file](/blog/what-is-a-vector-file) does not store pixels but instructions: draw this curve, fill this shape with this colour. When you scale it, those instructions are simply recalculated at the new size. The same SVG stays sharp on a business card and on a four-metre banner.",
      },
      {
        type: "p",
        text: "Vectorizing, or \"tracing\", means rebuilding those instructions from the pixels. The software finds the boundaries between colour areas, then redraws them as curves. It is important to understand that this is an estimate, not a recovery: the original file no longer exists, so the software guesses what it looked like. The cleaner the starting image, the better the guess.",
      },
      { type: "h2", text: "Which images vectorize well, and which don't?" },
      {
        type: "p",
        text: "Automatic vectorization is not magic. It works brilliantly on some images and disappoints on others. Knowing which side yours falls on saves you an hour spent chasing an impossible setting.",
      },
      {
        type: "ul",
        items: [
          "Very well: flat-colour logos, icons, pictograms, stamps, signatures, line drawings, simple illustrations, lettering.",
          "Reasonably: logos with soft gradients or subtle shadows, provided you allow more colours in the trace.",
          "Poorly: photographs. Tracing a photo gives a poster effect and a file that is often much heavier than the original, with no practical benefit.",
        ],
      },
      {
        type: "p",
        text: "The deciding factor is source quality. A 200-pixel logo saved as a heavily compressed JPG contains tiny halos around the letters: the trace will faithfully reproduce them and you will get wobbly outlines. Always start from the largest, sharpest version you have, preferably a PNG rather than a JPG, as our guide to [converting a JPG to SVG](/blog/convert-jpg-to-svg) explains.",
      },
      {
        type: "p",
        text: "Format names often cause confusion. SVG is an open format that browsers and most drawing or cutting software can read. Vector PDF is widely used in print, and EPS is still requested by some professionals who prefer it. All three describe paths. By contrast, a PDF that merely contains an embedded picture is not vector, even if its extension suggests so.",
      },
      {
        type: "p",
        text: "Another misconception: vectorizing does not improve an image. The trace reproduces what it sees, flaws included. A slightly crooked letter in the PNG will be crooked in the SVG, and a noisy outline stays noisy unless you clean it. Vectorization gives you freedom of size and editing, not quality that was never there. That is why preparation matters as much as the tracing itself.",
      },
      {
        type: "p",
        text: "One last precaution concerns the background. A white background is not transparent: if you leave it, it will be traced as a large white rectangle behind your logo. Remove it before or during vectorization, especially if the logo will end up on a coloured surface.",
      },
      { type: "h2", text: "The four ways to vectorize an image" },
      { type: "h3", text: "1. Inkscape: free but demanding" },
      {
        type: "p",
        text: "Inkscape offers Path > Trace Bitmap. It is free and powerful, and lets you tune thresholds and the number of scans. The price is the learning curve: the interface is dense, and you need to understand what the edge-detection modes do before getting a clean result. For regular use and if you have time, it is an excellent option.",
      },
      { type: "h3", text: "2. Illustrator and Image Trace" },
      {
        type: "p",
        text: "Adobe Illustrator includes Image Trace with presets (logo, line art, photo). The quality is good, but it requires a Creative Cloud subscription, which is out of proportion when you need to vectorize a logo two or three times a year.",
      },
      { type: "h3", text: "3. An online converter" },
      {
        type: "p",
        text: "Dozens of sites let you drop in a PNG or JPG and get an SVG back in seconds. It is quick and needs no installation. In exchange, your image goes to a third-party server, settings are often limited and free results sometimes carry restrictions. We come back to this below.",
      },
      { type: "h3", text: "4. Dedicated local software" },
      {
        type: "p",
        text: "A tool installed on your computer processes the image without sending it to anyone and works offline. [VectorPop](/) belongs to this category: you drop in a PNG or JPG, pick a preset (flat logo, detailed logo, black-and-white line art), the preview updates live as you move the sliders, then you export an SVG. It is available for Windows, Linux and [Android](/blog/vectorpop-now-available-on-android).",
      },
      { type: "h2", text: "The settings that make a clean SVG" },
      {
        type: "p",
        text: "Whatever the tool, four settings decide the quality. Understanding them takes five minutes and prevents most failures.",
      },
      {
        type: "ul",
        items: [
          "Number of colours: too few and gradients turn into visible bands; too many and the file fills with nearly identical shapes.",
          "Denoising: it erases the small defects left by JPG compression. If your trace looks \"dusty\", raise it.",
          "Corner smoothing: a low value gives softer curves, a high value keeps sharp corners, useful for angular lettering.",
          "Minimum detail: it ignores specks smaller than a given size, which removes stray points.",
        ],
      },
      {
        type: "p",
        text: "A few concrete situations help you choose. For a scanned stamp or signature, black-and-white mode gives the best result: a single colour, crisp outlines, a light file. For a three-colour logo, a flat preset is almost always enough. For a logo with a gradient or relief effect, allow more colours and accept a heavier file. In every case, it is better to test two or three settings than to hunt for the perfect one straight away.",
      },
      {
        type: "p",
        text: "The real time saver is seeing the result before you export. A tool that makes you save the file to discover the setting was wrong turns two minutes of work into twenty. A live preview lets you adjust, compare and stop at the right moment, without producing a 50,000-node SVG that nobody can edit.",
      },
      {
        type: "p",
        text: "Finally, check the result by zooming to 400% on letters and corners. If the outlines stay sharp, flat areas are uniform and the number of shapes is reasonable, the SVG is ready for printing, cutting or embroidery. If not, another pass with fewer colours fixes most cases.",
      },
      { type: "h2", text: "Online or local vectorization: which should you choose?" },
      {
        type: "p",
        text: "For an unimportant image, an online converter does the job. The question changes for a client's logo, an unreleased brand or a confidential visual: you are sending it to a server whose location, retention period and terms of use you do not control. Many professionals prefer to avoid that conversation with their clients.",
      },
      {
        type: "p",
        text: "Local processing removes the problem at its root: the image never leaves your computer. It also brings practical comfort, since it works without a connection and without a queue. Pricing differs too: online services often run on monthly subscriptions, while most vectorization needs are occasional. VectorPop is free to start, with 5 SVG exports included, and the Pro version costs €39 as a one-time payment, with no subscription.",
      },
      {
        type: "p",
        text: "One last criterion deserves weighing: frequency. A designer who vectorizes every day will recoup an Illustrator subscription or training. A craftsperson, shop owner, event organiser or freelancer who needs a vector logo once or twice a year is better served by a simple tool that is quick to learn and paid for once. That reasoning, more than the technology, points to the right choice.",
      },
      {
        type: "p",
        text: "And if your vectorization is for print, our article on [why printers ask for vector files](/blog/why-printers-ask-for-vector-files) explains which formats to supply.",
      },
      { type: "h2", text: "After vectorizing: what if the result is wrong?" },
      {
        type: "p",
        text: "Even a good trace can lose a thin letter, fill in a small counter or leave jagged edges. Before you start again, find out what kind of problem you have. [How to fix an SVG after automatic vectorization](/vectofix/blog/how-to-fix-an-svg-after-automatic-vectorization) gives the order of checks, and [jagged edges after vectorization](/vectofix/blog/how-to-fix-jagged-edges-after-image-vectorization) shows how much the source file matters. If the SVG is headed for a cutter, run the [10-point laser cutting checklist](/vectofix/blog/how-to-fix-an-svg-before-sending-it-to-a-laser-cutter) first.",
      },
      {
        type: "p",
        text: "When only some zones are damaged, [VectoFix](/vectofix/en), from the same team, shows where the trace drifted from the source and re-traces just those zones locally, instead of redoing the whole file.",
      },
      { type: "h2", text: "Conclusion: where to start" },
      {
        type: "p",
        text: "Vectorizing an image means rebuilding curves from pixels, with a very good result on logos, icons and simple drawings, and limited value on photos. Start from the best source possible, remove the background, limit the number of colours, check by zooming, and pick a tool that matches how often you need it: Inkscape if you have time, an Adobe subscription if you already have one, a local tool if you simply want a clean SVG without uploading your file.",
      },
      {
        type: "p",
        text: "To sum up the decision logic: confirm your image is a logo or simple drawing, find the best source, remove the background, trace with few colours, check by zooming, then test the file in the final software (printer, cutter, website). This five-step routine works with any tool.",
      },
      {
        type: "p",
        text: "Got a logo to convert right now? [Try VectorPop for free](/): the first 5 SVG exports are included and everything happens on your machine.",
      },
      { type: "p", text: "Still torn between a web service and software? Our comparison of [online and offline vectorizing on your computer](/blog/vectorize-online-or-on-your-computer) goes through the criteria case by case." },
      { type: "p", text: "Going further: the whole conversion in five ordered steps, with measured results on four types of image, is in [PNG to SVG: the complete method](/blog/png-to-svg-complete-method)." },
    ],
    faq: [
      {
        q: "What does it mean to vectorize an image?",
        a: "It means converting a pixel-based image such as a PNG or JPG into a vector file described by curves and shapes, so that it can be scaled to any size without losing sharpness.",
      },
      {
        q: "Can any image be vectorized?",
        a: "Not equally well. Logos, icons and simple illustrations with flat colours give clean results. Photos and images with many gradients are harder, and the result is an approximation rather than an exact copy.",
      },
      {
        q: "Is it better to vectorize online or on my computer?",
        a: "Online tools are quick for a one-off job. A tool installed on your computer processes the image without sending it to anyone and works offline, which matters for client logos and confidential files.",
      },
      {
        q: "Which settings matter most for a clean SVG?",
        a: "The type of preset (flat logo or detailed image), the number of colours and the filtering of small specks. A live preview lets you check the result before you export.",
      },
      {
        q: "Is VectorPop free?",
        a: "You can try it for free: the first 5 SVG exports are included on recent installations and everything is processed on your own machine. The Pro version is a one-time payment of €39.",
      },
    ],
  },
  {
    slug: "convert-jpg-to-svg",
    title: "How to Convert a JPG to SVG Without Losing Quality",
    metaTitle:
      "Convert JPG to SVG: Step-by-Step, Clean Results — VectorPop",
    description:
      "JPG compression adds noise that ruins a trace. Learn how to reduce artifacts, pick the right preset and convert a JPG to a clean, scalable SVG (what works, and where it has limits).",
    date: "2026-10-01",
    author: "VectorPop Team",
    lang: "en",
    content: [
      {
        type: "p",
        text: "Converting a JPG to SVG means turning an image made of compressed pixels into a vector file made of curves. It is possible and gives excellent results on logos, icons and simple drawings, as long as you compensate for one flaw specific to JPG: compression that damages outlines.",
      },
      {
        type: "p",
        text: "In practice, a JPG is often the only file available: a logo received by email, saved from a website, photographed from a document. Converting it takes a bit of method. This article explains why JPG is a problem, how to prepare it, which settings to use and how to check the result is usable for printing or cutting.",
      },
      { type: "h2", text: "Which JPG images can become a usable SVG?" },
      {
        type: "p",
        text: "Any JPG can be converted, but not every JPG gives a usable SVG. Logos, icons and drawings with flat colours are good candidates. Photographs are not. To put figures on it, we ran one five-colour drawing and three photos through VectorPop's engine.",
      },
      { type: "h3", text: "Can a multicolor JPG be converted into separate SVG shapes?" },
      {
        type: "p",
        text: "Yes, if the colours are flat. Our 800-pixel test drawing had five colours, but once saved as a JPG it contained 13,993 different shades because of smoothed edges and compression. With the “Detailed color logo” preset, the SVG came out with five shapes, one per colour. With the “Flat logo (color)” preset, the same image gave 16 shapes in 9 colours. Try both and compare the previews.",
      },
      {
        type: "p",
        text: "One point to know before cutting: these shapes are separate objects, but they are stacked, not fitted side by side like a jigsaw. In our test, the white background covers the whole image and the blue disc continues under the other colours. That is fine for a screen or for print. For layered vinyl, you may need to hollow out the lower colours in Inkscape, as explained in [cleaning up a vector before vinyl cutting](/vectofix/blog/how-to-clean-up-a-vector-before-vinyl-cutting).",
      },
      { type: "h3", text: "Can a JPG photograph be converted into a detailed SVG?" },
      {
        type: "p",
        text: "Technically yes, but the result is a stylized picture made of colour patches, and a heavy one. Our three photos, resized to 1,000 pixels at most, gave SVG files about 10 to 16 times heavier than the JPG. One of them went from 67 KB to 1,072 KB, with 1,185 shapes. Keep the JPG if you want a faithful photo; vectorize it only for a poster effect, or cut out a silhouette first.",
      },
      { type: "h2", text: "Why is a JPG harder to vectorize than a PNG?" },
      {
        type: "p",
        text: "JPG compresses an image by discarding information considered barely visible. This is called lossy compression: every save leaves small defects, halos and colour variations around outlines, known as artifacts. On a screen, you hardly see them. A tracing program sees them very well.",
      },
      {
        type: "p",
        text: "For a flat-colour logo, say a red letter on white, the JPG actually contains dozens of shades of red and pink around the letter. A naive trace turns each shade into a distinct shape: you get a heavy SVG with wobbly outlines and hundreds of tiny fragments, invisible to the eye but painful to edit.",
      },
      {
        type: "p",
        text: "PNG is lossless: its outlines are crisp and its colours exact. If you have the choice between a PNG and a JPG of the same logo, take the PNG. For a detailed comparison of the two formats, our article on [SVG vs PNG](/blog/svg-vs-png-when-to-use-which) lays out the basics. And if all you have is a PNG, the guide to [converting a PNG logo to SVG](/blog/how-to-convert-a-png-logo-to-svg) applies directly.",
      },
      { type: "h2", text: "Preparing the JPG before converting" },
      {
        type: "p",
        text: "A good part of the result is decided before the trace. Every minute spent improving the source saves several minutes of cleanup afterwards.",
      },
      {
        type: "ul",
        items: [
          "Look for the largest version: a 2,000-pixel-wide file traces far cleaner than a 300-pixel file scaled up.",
          "Do not re-save the JPG: each save adds compression. Work on a copy of the original.",
          "Crop tightly: remove useless margins, but keep a small gap around the logo so you do not cut the outlines.",
          "Avoid screenshots of screenshots: an image resized several times has lost its crisp edges.",
        ],
      },
      {
        type: "p",
        text: "If the logo has a plain background, note its colour. In most cases you will want to remove it so the SVG has a transparent background, otherwise the background is traced as a shape in its own right. Automatic cut-out or a dedicated setting does this in one click.",
      },
      { type: "h2", text: "Settings that compensate for compression" },
      {
        type: "p",
        text: "With a JPG, three settings make the difference, and they are easier to grasp with an example. Imagine a blue and white logo, 600 pixels wide, with compression halos around the letters.",
      },
      { type: "h3", text: "Denoising" },
      {
        type: "p",
        text: "It smooths small variations before tracing. It is the most important setting for a JPG: raise it until the halos disappear, without going so far that letter corners get rounded. If the trace looks \"dusty\", this slider is your first lever.",
      },
      { type: "h3", text: "Number of colours" },
      {
        type: "p",
        text: "For a two-colour logo, limiting the trace to two or three colours merges all the stray shades. Conversely, a logo with a gradient needs more colours, otherwise the gradient breaks into bands. The trick is to start low and climb gradually while watching the preview.",
      },
      { type: "h3", text: "Minimum detail" },
      {
        type: "p",
        text: "This setting ignores specks below a certain size. It removes the small isolated dots compression scattered around the shape, and noticeably lightens the final file. A clean SVG of a simple logo usually weighs a few kilobytes; if it weighs several hundred, it contains useless fragments.",
      },
      {
        type: "p",
        text: "A worked example shows the stakes. A two-colour logo saved as a medium-quality JPG can contain more than two hundred different shades once analysed pixel by pixel. Without denoising, a faithful trace produces as many shapes as shades; with denoising and colour count set properly, the same logo shrinks to two or three main shapes. The file goes from several hundred kilobytes to a few, and becomes editable again.",
      },
      {
        type: "p",
        text: "Remember that these settings depend on the image. There is no universal value: a thin, angular logo tolerates strong denoising poorly, because it rounds the points, while a logo with round shapes accepts it readily. That is why a live preview is valuable: you immediately see each slider's effect on your own letters.",
      },
      {
        type: "p",
        text: "Sometimes no better version exists. In that case, two fallback solutions: slightly enlarge the image with smoothing before the trace, which gives the software more reference points, or touch up the most damaged letters after vectorizing. Neither is ideal, but both beat tracing a tiny image directly. Keep in mind that a logo vectorized from a very poor source remains an approximation: proofread letters and digits carefully, as they are the first to distort.",
      },
      {
        type: "p",
        text: "Also check corner consistency. On a compressed JPG, the corners of a square or a capital E tend to round off. If your logo has sharp angles, set corner smoothing higher and check by zooming that corners stay crisp. A corner rounded by mistake is obvious once printed large.",
      },
      { type: "h2", text: "Converting a JPG to SVG: the step-by-step method" },
      {
        type: "p",
        text: "Here is the approach that works with any vectorization tool, whether Inkscape, Illustrator or dedicated software.",
      },
      {
        type: "ul",
        items: [
          "1. Open the largest version of the JPG and choose the suitable preset: flat logo, detailed logo or line art.",
          "2. Turn on background removal if the logo should be transparent.",
          "3. Set denoising and colour count while watching the preview, not by guessing.",
          "4. Zoom to 400% on letters and corners to check the outlines.",
          "5. Export to SVG, then open the file in a browser to confirm it displays correctly.",
        ],
      },
      {
        type: "p",
        text: "In [VectorPop](/), this takes a few gestures: drop the JPG, pick a preset, the preview updates live and you export an SVG. All processing happens on your computer, which matters when the logo belongs to a client. The general workflow is described in our [guide to vectorizing an image](/blog/how-to-vectorize-an-image-complete-guide).",
      },
      {
        type: "p",
        text: "Why not simply rename the file to .svg? Because an SVG is not a disguised JPG: changing the extension does not change the content. Some free converters merely wrap the JPG in an SVG envelope: the file opens fine, but the image is still made of pixels and turns blurry when enlarged. A real vector SVG is recognised by its modest weight and by the fact that you can select each shape separately in a drawing program.",
      },
      { type: "h2", text: "Photo JPG, logo JPG: don't confuse them" },
      {
        type: "p",
        text: "A JPG can contain a logo, but also a photograph. The two cases have nothing in common. A logo vectorizes well because it is made of crisp colour areas. A photo contains thousands of continuous shades: vectorizing it produces a poster effect, a file often several times heavier than the original JPG and, most of the time, no practical benefit.",
      },
      {
        type: "p",
        text: "If your goal is to print a photo large, the right answer is not vectorization but a high-resolution source image. If your goal is to extract a motif from a photo, such as an object's silhouette, cut it out first then vectorize the silhouette alone, which becomes a simple shape again.",
      },
      {
        type: "p",
        text: "To quickly check whether your JPG is a good candidate, ask three questions. Are the colours flat rather than continuous gradients? Are the outlines sharp when you zoom? Does the motif fit in a handful of colours? If you answer yes three times, vectorization will give a clean result. If not, look for a better source or consider redrawing the element.",
      },
      {
        type: "p",
        text: "For a logo that was photographed or scanned, such as a sign or a paper document, first straighten and crop the image, raise the contrast, then vectorize in black-and-white mode or with two or three colours. These preparatory steps do more for quality than any tracing setting.",
      },
      {
        type: "p",
        text: "Once you have the SVG, two checks avoid bad surprises: look at the number of shapes (a simple logo needs only a few dozen) and test the file in your printer's or cutting machine's software. Where a trace lost detail, see [how to fix an SVG after automatic vectorization](/vectofix/blog/how-to-fix-an-svg-after-automatic-vectorization), or repair it locally with [VectoFix](/vectofix/en).",
      },
      { type: "h2", text: "Conclusion: a clean JPG beats a miracle setting" },
      {
        type: "p",
        text: "Converting a JPG to SVG works very well for logos and simple drawings, provided you start from the best source, denoise to erase compression artifacts, limit the number of colours and check the trace by zooming. For a photo, keep the raster.",
      },
      {
        type: "p",
        text: "A SVG made from a JPG drops easily into a website, a document, cutting software or a quote. It stays light, scalable and recolourable by changing a single value. That justifies the initial effort: once you have a clean file, you no longer worry about size or resolution, whatever the medium.",
      },
      {
        type: "p",
        text: "Ready to act? [Download VectorPop](/): 5 free SVG exports, a live preview and no file sent over the internet. If your printer asks for something specific, also read [why printers ask for vector files](/blog/why-printers-ask-for-vector-files).",
      },
      { type: "p", text: "Going further: the whole conversion in five ordered steps, with measured results on four types of image, is in [PNG to SVG: the complete method](/blog/png-to-svg-complete-method)." },
    ],
    faq: [
      {
        q: "Why is a JPG harder to vectorize than a PNG?",
        a: "JPG compression adds artefacts around edges and blurs colours. A tracing tool treats those artefacts as real shapes, so the result can look noisy unless you prepare the image or adjust the settings.",
      },
      {
        q: "Can I convert a photo saved as JPG into a clean SVG?",
        a: "You can convert it, but the result is an approximation made of colour zones, not a photograph. A JPG of a logo or an icon converts far better than a JPG of a photo.",
      },
      {
        q: "Can a multicolor JPG be converted into separate SVG shapes?",
        a: "Yes, when the colours are flat. In our test, a five-colour drawing saved as a JPG gave five shapes, one per colour, with the right preset. The shapes are stacked on top of each other, so lower colours may need hollowing out before vinyl cutting.",
      },
      {
        q: "Does converting a JPG to SVG improve its quality?",
        a: "No. Vectorizing traces what is already in the image. A clean, high-resolution source gives a clean SVG, and a blurry source gives a blurry one.",
      },
      {
        q: "How do I get the best result from a JPG?",
        a: "Start with the largest and cleanest version you have, then adjust the settings that compensate for compression, and check the preview before exporting.",
      },
      {
        q: "Do I need to upload my JPG to a website?",
        a: "Not necessarily. A tool that runs on your computer, such as VectorPop, converts the file locally, so the image never leaves your machine.",
      },
    ],
  },
  {
    slug: "why-printers-ask-for-vector-files",
    title: "Why Do Printers Ask for a Vector File?",
    metaTitle:
      "Why Printers Ask for Vector Files (and What to Send) — VectorPop",
    description:
      "Printer rejected your PNG? Screen printing, embroidery and signs need vectors. See why, which formats to send (SVG, PDF, EPS) and how to get a vector file from a logo you only have as an image.",
    date: "2026-10-01",
    author: "VectorPop Team",
    lang: "en",
    content: [
      {
        type: "p",
        text: "Printers ask for a vector file because it scales to any size without losing sharpness, because their machines (printing, cutting, engraving, embroidery) read it directly, and because it lets them control colours precisely. A PNG or JPG, made of pixels, guarantees none of that.",
      },
      {
        type: "p",
        text: "If you have ever received the answer \"please send us the vector file\", you probably felt a simple order was being complicated. It is not: it is a technical constraint, not a matter of principle. Here is what it covers depending on the medium, and how to meet it quickly when all you have is the image.",
      },
      { type: "h2", text: "Sharpness: a logo must survive every size" },
      {
        type: "p",
        text: "A logo ends up on a business card, then a polo shirt, then a window decal, then a banner. A pixel-based image has a fixed resolution: at 5 centimetres it is fine, at 2 metres it is blurry or stair-stepped. That is the core reason for the request, which we detail in the article on [converting a PNG logo to SVG](/blog/how-to-convert-a-png-logo-to-svg).",
      },
      {
        type: "p",
        text: "A [vector file](/blog/what-is-a-vector-file) is described by curves: the printer sizes it to the final dimensions and the outlines are recalculated. The same file therefore serves all your orders, with no need to ask for a \"large size\" version each time. A single clean file saves you back-and-forth for years.",
      },
      {
        type: "p",
        text: "There is a workaround: supplying a very high-resolution PNG. It works for modest sizes, but it makes files heavy and settles nothing for large-format use or for machines that require paths. To understand the difference between the two families in detail, see [SVG vs PNG](/blog/svg-vs-png-when-to-use-which).",
      },
      { type: "h2", text: "Machines need paths, not pixels" },
      {
        type: "p",
        text: "Part of the trade does not work with images but with trajectories. A vinyl cutter follows an outline with a blade; a laser engraver follows a path; an embroidery machine converts shapes into stitches. None of these machines can follow \"a group of pixels\".",
      },
      {
        type: "ul",
        items: [
          "Vinyl cutting and signage: the blade follows the file's curves directly. Without paths, vectorizing has to come first.",
          "Laser engraving and cutting: the vector path sets the beam trajectory, with controlled stroke widths.",
          "Embroidery: solid shapes become stitch areas, outlines become stitch lines. A clean trace limits stray threads.",
          "Textile marking and screen printing: each colour is a separate shape that becomes a screen or film, hence the value of a limited colour count.",
        ],
      },
      {
        type: "p",
        text: "In all these cases, if you supply a PNG, the professional must vectorize it. They sometimes do, but they bill that time, and the result is not always the one you would have chosen. You are better off arriving with a clean file.",
      },
      {
        type: "p",
        text: "Take a common case: an association orders embroidered polo shirts with its logo. The embroiderer receives a 400-pixel PNG. To program the machine, they must rebuild the motif shape by shape, which takes time and can alter proportions. With a clean SVG, they load the file, adjust the size and start the stitch conversion. The lead time shortens, the result is faithful and the quote is often lower.",
      },
      {
        type: "p",
        text: "The subject often comes up with craftspeople and small businesses, who discover the constraint at ordering time. A logo created on a free online tool, a visual generated by AI or an image taken from social media is almost never delivered as vector: these are PNGs or JPGs. The professional's request is therefore not a whim, it simply reveals a gap between what you own and what the machine can read.",
      },
      { type: "h2", text: "Colours and formats: vector avoids nasty surprises" },
      {
        type: "p",
        text: "A vector file contains defined flat colours, which the printer can swap for a precise shade from a swatch book (a Pantone, for instance), whereas a PNG holds hundreds of approximate shades. For screen printing, embroidery or marking, this control prevents one logo colour from looking slightly different from one medium to the next.",
      },
      {
        type: "p",
        text: "As for formats, you will mostly meet three acronyms. SVG is the open format, readable by browsers, Inkscape and most cutting software. Vector PDF is very common in print. EPS is still requested by some older-school professionals. What they share is that they are path-based formats: if your PDF simply contains a pasted image, it is not vector at all, a frequent trap.",
      },
      {
        type: "p",
        text: "Always check with your printer which exact format they expect. In most cases a clean SVG or a vector PDF will do. Our article on [vectorizing an image](/blog/how-to-vectorize-an-image-complete-guide) describes common export formats.",
      },
      {
        type: "p",
        text: "The background deserves a mention. Many logos supplied as PNG have a solid white background, which would become a printed rectangle if the printer kept it. A clean vector file is transparent by default: only the logo's shapes exist and the surface shows through around them. This transparency lets you place the same logo on black textile, a shop window or kraft cardboard with no retouching.",
      },
      { type: "h2", text: "How do you get a vector file when you only have a PNG?" },
      {
        type: "p",
        text: "Three solutions are open to you. The first is to track down the original file from the designer or agency who created the logo: it is the best option, but it is often impossible. The second is to redraw the logo by hand in a drawing program, which is slow and costly. The third is automatic vectorization: software analyses the image and redraws its outlines as curves.",
      },
      {
        type: "p",
        text: "This third route works very well for flat-colour logos, icons, stamps or line drawings, because these images have crisp boundaries. It is less suited to photos. Start from the best version available, remove the background, limit the number of colours and check the result by zooming.",
      },
      {
        type: "p",
        text: "With [VectorPop](/), you drop in the PNG or JPG, pick a preset, see the live preview and export an SVG, with the Pro version also offering vector PDF. Processing happens on your computer: your client's logo never passes through any server. If your source is a JPG, first read how to [convert a JPG to SVG](/blog/convert-jpg-to-svg).",
      },
      {
        type: "p",
        text: "One point of caution concerns ownership of the logo. If it was designed by a third party, check that you have the right to modify and reproduce it before vectorizing. In the vast majority of cases your own company's logo belongs to you, but some design commissions provide for a limited transfer of rights. A quick exchange with the creator avoids unpleasant surprises.",
      },
      { type: "h2", text: "What to check before sending the file" },
      {
        type: "p",
        text: "A vector file is not automatically a good file. A few two-minute checks avoid a round trip with the printer, and sometimes a reprint.",
      },
      {
        type: "ul",
        items: [
          "Background: the SVG should be transparent, with no stray white rectangle behind the logo.",
          "Number of shapes: a simple logo has a few dozen shapes, not thousands. A heavy file signals a trace to redo with fewer colours.",
          "Outlines: zoom to 400%; edges should stay crisp, with no wobble or isolated dots.",
          "Colours: a three-colour logo should contain three, not fifteen neighbouring shades.",
          "Text: if the logo contains letters, they should be converted to paths, not left as a font, otherwise the printer's machine may substitute them.",
        ],
      },
      {
        type: "p",
        text: "If the trace lost detail in places, [VectoFix](/vectofix/en) lets you repair damaged areas locally without starting over. When in doubt, send the printer a preview of the SVG and ask them to confirm before production starts.",
      },
      {
        type: "p",
        text: "Finally, plan two variants of your logo: a colour version and a monochrome one (black or white). Printers often need them for media that accept only one colour, such as engraving, stamps or flocking. Producing them once and for all, at the same time as the main file, will save you time on every future order. Name your files clearly too: logo-name-colour.svg, logo-name-black.svg, logo-name-white.svg. A printer who receives several well-labelled versions works faster and makes fewer mistakes.",
      },
      { type: "h2", text: "Conclusion: a good vector file is prepared once" },
      {
        type: "p",
        text: "Printers ask for vector for three very concrete reasons: sharpness at every size, compatibility with their machines and control over colours. The right reflex is to have, once and for all, a clean SVG version of your logo that you can hand to any provider, from business card to shop sign.",
      },
      {
        type: "p",
        text: "At bottom, your printer's request is a service: it guarantees the logo will be reproduced faithfully, at the right size and on time. By preparing your file in advance, you keep control of the result and avoid logo-rework surcharges.",
      },
      {
        type: "p",
        text: "Only have a PNG? [Try VectorPop for free](/): 5 SVG exports included, nothing uploaded online, and a Pro version at €39 as a one-time payment if you need it more often. A confidential logo? See how to [vectorize a logo without uploading it to the internet](/blog/vectorize-without-uploading-to-the-internet). Does your logo get blurry when enlarged? Read [why, and how to get a sharp logo](/blog/blurry-logo-when-enlarged).",
      },
      { type: "p", text: "Going further: for a logo headed for a banner or a sign, see [how to convert a logo from PNG to SVG for large-format print](/vectofix/blog/how-to-convert-a-logo-from-png-to-svg-for-high-end-print) and the checks to run before sending it." },
      { type: "p", text: "Going further: if the file is headed for a banner or another large format, see [logo for a banner or large format: preparing the file](/blog/logo-for-a-large-format-banner)." },
    ],
    faq: [
      {
        q: "Why do printers ask for a vector file?",
        a: "A vector file scales to any size without losing sharpness, and cutting, engraving or embroidery machines follow its paths. A pixel image blurs when enlarged.",
      },
      {
        q: "Is SVG accepted by every printer?",
        a: "Not always. Printers differ in the formats they expect, so ask which exact format they want. In most cases a clean SVG or a vector PDF will do.",
      },
      {
        q: "Can I send a PNG instead of a vector file?",
        a: "Sometimes, for small prints at high resolution, but a PNG cannot be enlarged cleanly. If the printer asks for vector, a PNG will usually be refused or require rework.",
      },
      {
        q: "How do I get a vector file when I only have a PNG?",
        a: "Vectorize it: a tracing tool converts the PNG into an SVG. The cleaner and larger the PNG, the better the result.",
      },
      {
        q: "Is my client's logo safe if I convert it with VectorPop?",
        a: "VectorPop processes the file on your computer and does not send it over the internet, so a confidential logo stays on your machine.",
      },
    ],
  },
  {
    slug: "vectorize-without-uploading-to-the-internet",
    title: "Vectorize a Logo Without Uploading It to the Internet",
    metaTitle:
      "Vectorize a Logo Without Uploading It — VectorPop",
    description:
      "Why some logos should not leave your computer, how to check that a tool works locally and how to vectorize offline.",
    image: { src: "/images/blog/vectorpop-vectoriser-sans-envoyer-en.png", alt: "Diagram: a pixel-based PNG image becomes a smooth SVG on your computer, with nothing uploaded to the internet" },
    date: "2026-10-14",
    author: "VectorPop Team",
    lang: "en",
    content: [
      {
        type: "p",
        text: "To vectorize without sending the file over the internet, use installed software that processes the image on your computer. VectorPop works this way: no account, no upload of your images, and it works offline. Always check the privacy policy of whichever tool you choose.",
      },
      { type: "h2", text: "Why avoid uploading?" },
      {
        type: "p",
        text: "A client's logo not yet launched, an internal document, a mock-up: sending the file to a third-party service means entrusting it. Even a serious service sometimes keeps files for a while: read its terms.",
      },
      { type: "h2", text: "How do you check that a tool is local?" },
      {
        type: "ul",
        items: [
          "It installs and works without a connection",
          "Its privacy policy says where files are processed",
          "You can test it by cutting the network",
        ],
      },
      { type: "h2", text: "How to do it with VectorPop?" },
      {
        type: "p",
        text: "Install it, open the logo, vectorize, export: it all happens on the machine. If you start from a PNG, the [complete guide to vectorizing an image](/blog/how-to-vectorize-an-image-complete-guide) covers the method. For personal data, see the [CNIL](https://www.cnil.fr) if you are in France.",
      },
      { type: "h2", text: "Limits" },
      {
        type: "p",
        text: "A local tool does not protect against a leak from your own computer: protect your files.",
      },
      { type: "h2", text: "Conclusion" },
      {
        type: "p",
        text: "For a sensitive file, local avoids the question. To prepare the file for your printer, read [why printers ask for vector files](/blog/why-printers-ask-for-vector-files).",
      },
      {
        type: "p",
        text: "Only have a PNG? [Try VectorPop for free](/): 5 SVG exports included, nothing uploaded online, and a Pro version at €39 as a one-time payment if you need it more often.",
      },
      { type: "p", text: "Related reading: [vectorizing online or on your computer, which to choose?](/blog/vectorize-online-or-on-your-computer), with the decision criteria and a test to check that an SVG is a real vector." },
    ],
    faq: [
      {
        q: "Does VectorPop send my images?",
        a: "No, processing is local.",
      },
      {
        q: "Does it work offline?",
        a: "Yes.",
      },
      {
        q: "Do I need an account?",
        a: "No.",
      },
    ],
  },
  {
    slug: "blurry-logo-when-enlarged",
    title: "Blurry Logo When Enlarged: Why, and How to Get a Sharp Logo",
    metaTitle:
      "Why Your Logo Gets Blurry When Enlarged (and the Fix) — VectorPop",
    description:
      "Does your logo turn blurry or pixelated as soon as you enlarge it? Why a PNG cannot grow, how to check your file, and the 3 ways to get a sharp logo.",
    image: { src: "/images/blog/vectorpop-logo-flou-agrandissement-en.jpg", alt: "The same logo enlarged 15 times: on the left a 28 × 28 pixel PNG that has turned blurry, on the right its vector SVG version that stays sharp" },
    date: "2026-10-21",
    author: "VectorPop Team",
    lang: "en",
    content: [
      {
        type: "p",
        text: "A logo turns blurry when enlarged because it is stored as pixels (PNG, JPG): an image 300 pixels wide contains 300 pixels, not one more. When you enlarge it, the software stretches those pixels and invents in-between colours, which gives soft or jagged edges. To get a logo that is sharp at any size you need a vector file (SVG, AI, EPS or vector PDF): either the designer's original, or a vectorized version of the PNG.",
      },
      {
        type: "p",
        text: "The problem nearly always shows up at the worst moment: the logo looks perfect on the website, then the printer, the embroiderer or the banner maker replies that it is \"unusable\". This article explains where the blur comes from, how to find out in two minutes which file you really have, and which fix to choose for your situation.",
      },
      { type: "h2", text: "Why does a logo get blurry when you enlarge it?" },
      {
        type: "p",
        text: "A PNG or JPG image is a grid of small coloured squares, the pixels. Each has a fixed position and colour. At the original size the eye cannot tell them apart. But if you double the size, each pixel has to cover four times the area: the software has no new information, so it calculates transition colours between neighbouring pixels. This is called interpolation, and it is what makes edges blurry.",
      },
      {
        type: "p",
        text: "An order of magnitude helps. Printed 10 cm wide at standard quality (300 dots per inch), a logo needs about 1,200 pixels across. The same 300-pixel logo stretched over a 2-metre banner means one pixel for almost 7 millimetres: every square becomes visible to the naked eye.",
      },
      {
        type: "p",
        text: "JPG adds one more defect: its compression creates small blotches and halos around sharp edges, exactly where a logo has the most. Enlarged, a JPG logo combines blur and artefacts. For the difference between formats, see [SVG vs PNG: which one do you actually need](/blog/svg-vs-png-when-to-use-which).",
      },
      { type: "h2", text: "How can you tell whether your logo is a real vector file?" },
      {
        type: "p",
        text: "A vector file does not contain pixels but shapes described by points and curves. The software redraws them at every size, which is why the edge stays sharp at 2 cm and at 2 metres. Three simple checks:",
      },
      {
        type: "ul",
        items: [
          "The extension: .svg, .ai, .eps or .pdf can be vector; .png, .jpg, .webp and .gif never are.",
          "The zoom test: open the file and zoom to 800%. If the edges stay smooth it is vector; if they turn into stair steps or blur, they are pixels.",
          "The fake SVG trap: an .svg file can simply contain a PNG image. Open it in a text editor: if you see an <image> tag followed by a long string of characters, it is a wrapped PNG, not a real vector. The same goes for a PDF that only contains a picture of the logo.",
        ],
      },
      {
        type: "p",
        text: "Renaming a PNG to .svg changes nothing inside: it is the most common mistake, and printers spot it immediately. It is also why they insist, as explained in [why printers ask for vector files](/blog/why-printers-ask-for-vector-files).",
      },
      { type: "h2", text: "What are the ways to get a sharp logo?" },
      {
        type: "p",
        text: "There are three, from the most reliable to the fastest. The right choice depends on what you have at hand.",
      },
      { type: "h3", text: "1. Get the source file" },
      {
        type: "p",
        text: "If the logo was created by a designer, an agency or a printer, there is almost always a vector original (.ai, .eps, .svg or .pdf). Ask for it: it is free, immediate and perfectly faithful. Also check old email threads and the designer's delivery folders.",
      },
      { type: "h3", text: "2. Vectorize the PNG" },
      {
        type: "p",
        text: "If all you have is the image, vectorization software automatically re-traces the edges as curves. On a simple logo (flat colours, readable text, clean shapes) the result is usually good within seconds. The full method is in [how to convert a PNG logo to SVG](/blog/how-to-convert-a-png-logo-to-svg).",
      },
      { type: "h3", text: "3. Have the logo redrawn" },
      {
        type: "p",
        text: "If the logo is tiny, heavily compressed or full of fine detail, a designer can redraw it by hand. It takes longer and costs money, but it is the only way to recover details the file no longer contains.",
      },
      { type: "h2", text: "How do you vectorize a logo so it stays sharp?" },
      {
        type: "p",
        text: "A few habits make the difference between a clean SVG and an approximate one:",
      },
      {
        type: "ul",
        items: [
          "Start from the largest version available: a logo recovered at 1,000 pixels will always trace better than its 100-pixel thumbnail.",
          "Remove the background if it is a solid colour, so you do not vectorize a white rectangle around the logo.",
          "Pick the setting that matches the logo: flat colours, detailed colour or black and white. A photo setting on a simple logo produces thousands of useless shapes.",
          "Check the result zoomed in, especially thin letters, small text and corners.",
          "Export to SVG, then to PDF or EPS only if your supplier asks for it.",
        ],
      },
      {
        type: "p",
        text: "VectorPop was built for exactly this. You drop the PNG, pick \"Flat logo (color)\", \"Detailed color logo\" or \"Black & white / line art\", a solid background can be removed automatically, and the preview shows the result before export. Everything happens on your computer, without uploading the logo: see [vectorize a logo without uploading it to the internet](/blog/vectorize-without-uploading-to-the-internet).",
      },
      { type: "h2", text: "What about AI image upscalers?" },
      {
        type: "p",
        text: "AI upscaling tools produce a bigger PNG by inventing plausible details. For a photo shown on a screen the result can be impressive. For a logo it is riskier: letters can be slightly distorted, colours changed, corners rounded. Above all, the result is still a pixel image: bigger, but still limited to its size, and still rejected for cutting, embroidery or screen printing, which need outlines.",
      },
      {
        type: "p",
        text: "An upscaler can help for a one-off use on screen. For a logo that will be printed, cut or used at several sizes, vector remains the right answer.",
      },
      { type: "h2", text: "What if the logo is tiny or heavily compressed?" },
      {
        type: "p",
        text: "This is the real limit of vectorization: it redraws what it sees, it does not invent what is missing. A logo 50 pixels wide does not hold enough information for thin letters to stay separate. Expect merged letters, uneven edges or small details that disappear.",
      },
      {
        type: "ul",
        items: [
          "First look for a bigger version: the company website, an email signature, a PDF document, social media profiles.",
          "Vectorize anyway to get a base, then have the damaged areas fixed.",
          "If the logo must be faithful down to the detail (registered trademark, premium printing), have a designer redraw it.",
        ],
      },
      {
        type: "p",
        text: "For damaged areas of a trace, [VectoFix](/vectofix/en), from the same team, compares the SVG with the original image, shows what was lost in red and re-traces only the areas you paint over.",
      },
      { type: "h2", text: "Conclusion: blur comes from pixels, sharpness comes from shapes" },
      {
        type: "p",
        text: "A blurry logo is not a failed logo: it is a logo saved in a format that cannot grow. First check what you really have, ask for the original if it exists, otherwise vectorize from the largest version you can find. For an overview of the method, the [complete guide to vectorizing an image](/blog/how-to-vectorize-an-image-complete-guide) covers every step, and the tutorial [vectorize a PNG logo step by step](/blog/vectorize-a-png-logo-step-by-step) walks through the settings one by one.",
      },
      {
        type: "p",
        text: "Only have a PNG? [Try VectorPop for free](/): 5 SVG exports included, local processing on Windows, Linux or Android, and a Pro version at a one-time €39 if you need it more often.",
      },
      {
        type: "p",
        text: "A white box around the logo getting in the way of your layout? See [how to remove the white background from a logo](/blog/remove-the-white-background-from-a-logo) and get a transparent SVG.",
      },
      {
        type: "p",
        text: "Only have that small file and need an SVG? See [how to vectorize a low-resolution logo without losing details](/vectofix/blog/how-to-vectorize-a-low-resolution-logo-without-losing-details), with our measurements from 64 to 400 pixels."
      },
      { type: "p", text: "Going further: if the file is headed for a banner or another large format, see [logo for a banner or large format: preparing the file](/blog/logo-for-a-large-format-banner)." },
    ],
    faq: [
      {
        q: "Why is my logo blurry when I enlarge it?",
        a: "Because it is stored as pixels (PNG, JPG). Enlarging stretches those pixels without creating detail, which makes edges blurry or jagged.",
      },
      {
        q: "How do I make a logo sharp at every size?",
        a: "Use a vector file (SVG, AI, EPS or vector PDF): get the original from its creator, or vectorize the PNG.",
      },
      {
        q: "Is renaming my PNG to .svg enough?",
        a: "No. The content is still a pixel image; only vectorization turns pixels into shapes.",
      },
      {
        q: "Can an AI image upscaler replace vectorization?",
        a: "For a one-off use on screen, sometimes. For printing, cutting or embroidery, no: the result is still pixels and can distort letters.",
      },
      {
        q: "Can you vectorize a very small logo?",
        a: "Yes, with limits: vectorization does not recover missing details. Start from the largest version possible, or have the logo redrawn.",
      },
    ],
  },
  {
    slug: "vectorize-a-png-logo-step-by-step",
    title: "Vectorize a PNG Logo Step by Step: the Settings That Matter",
    metaTitle:
      "Vectorize a PNG Logo Step by Step (Tutorial) — VectorPop",
    description:
      "A hands-on tutorial for turning a PNG logo into a clean SVG: pick the file, the preset, the colours and the background, check the letters at high zoom, then export and verify.",
    date: "2026-10-28",
    author: "VectorPop Team",
    lang: "en",
    content: [
      {
        type: "p",
        text: "To vectorize a PNG logo: start from the largest version of the file, open it in a vectorizer, pick a flat logo preset, lower the colour count while the logo stays faithful, remove the white background, check the letters and corners at high zoom, then export as SVG and open the file in a drawing program to check it. For a simple logo, it takes a few minutes.",
      },
      {
        type: "p",
        text: "Most tutorials online either describe one specific program (Inkscape, Illustrator, Canva) or point you to a designer. This guide follows the steps in VectorPop, with the exact names of the settings, but the logic works with any tool: a good source file, few colours, a visual check at high zoom. If you first want to understand what vectorization does, read [how to convert a PNG logo to SVG](/blog/how-to-convert-a-png-logo-to-svg).",
      },
      { type: "h2", text: "Which file should you start from?" },
      {
        type: "p",
        text: "The quality of the SVG depends first on the source image. A vectorizer redraws the colour boundaries it sees: if the edges are blurry or surrounded by compression specks, it redraws those too. So take the time to find the best version of the logo.",
      },
      {
        type: "ul",
        items: [
          "The largest you can find: the company website, a brochure PDF, an email signature, a social media page. A 150-pixel screenshot will give a rough trace.",
          "Preferably a PNG rather than a JPG: JPG adds halos around edges, exactly where a logo is most demanding.",
          "The logo alone: if the image includes surrounding text or a photo, crop it before vectorizing (the 'Crop selection' button in VectorPop: draw a rectangle on the original image).",
        ],
      },
      {
        type: "p",
        text: "There is no need to hunt for a huge file, though: VectorPop works at 2,048 pixels at most on the longest side and scales larger images down before tracing. For a logo, that is plenty. If all you have is a tiny, blurry version, start with [why a logo gets blurry when enlarged](/blog/blurry-logo-when-enlarged): it explains what can and cannot be recovered.",
      },
      { type: "h2", text: "How do you open the image and pick the right preset?" },
      {
        type: "p",
        text: "Drag the file into the window, click the welcome area to choose it, or paste a copied image with Ctrl+V. VectorPop accepts PNG, JPEG, BMP and WebP. Tracing starts on its own and the SVG preview appears next to the original.",
      },
      {
        type: "p",
        text: "Then choose the preset, which gives every slider a starting point:",
      },
      {
        type: "ul",
        items: [
          "'Flat logo (color)': for a logo with a few solid colours, the most common case. Colours at 6, denoise at 4, corners at 60.",
          "'Detailed color logo': for a logo with gradients, shadows or small details. More colours (8), lighter filtering (2) and softer curves (corners at 40).",
          "'Black & white / line art': for a single-colour logo, a stamp or a signature. The image is thresholded into two clean colours.",
        ],
      },
      {
        type: "p",
        text: "If in doubt, the 'Settings help' button offers recipes by situation (flat logo, glossy icon, logo on a plain background to remove…) and applies them in one click. After that, every slider move refreshes the preview automatically, about half a second after you let go: you see the effect of each setting before exporting anything.",
      },
      { type: "h2", text: "How do you set the colours and remove the background?" },
      {
        type: "p",
        text: "This is the step that decides whether the SVG will be clean or cluttered. A three-colour logo should not come out with forty nearly identical shades, each one a separate shape to handle.",
      },
      {
        type: "ul",
        items: [
          "'Colors' (1 to 8): this is a precision level, not an exact number of shades. Lower it while the logo stays faithful; raise it if shades disappear or a gradient turns into bands.",
          "'Merge colors' and 'Merge thresh.': group very close shades into clean flat areas and a lighter file. Raise the threshold if you still see variants of the same colour.",
          "'Clean edges': removes the fringes of in-between pixels along edges (anti-aliasing), which otherwise become thin colour bands around every letter.",
          "'Refine colors': snaps each flat area back to the real colour of the original, useful when the brand blue comes out slightly off.",
        ],
      },
      {
        type: "p",
        text: "For the background, tick 'Remove background': VectorPop detects the plain colour in the four corners of the image and makes it transparent. If white edges remain around the logo, raise 'Bg tol.'; if light parts of the logo disappear, lower it. A photo or gradient background needs 'AI background removal', which is slower and requires Pro to export. And if you want a white background in the final file, the 'White background on export' option adds it when saving.",
      },
      { type: "h2", text: "How do you check the letters and details?" },
      {
        type: "p",
        text: "An SVG can look perfect when small and disappoint once printed. So the check happens at high zoom: mouse wheel to zoom, drag to move around, double-click to fit the whole image again, and the full-screen button to inspect closely. Look first at:",
      },
      {
        type: "ul",
        items: [
          "The letters: the insides of 'a', 'e' and 'o' clearly open, serifs and the dots on the 'i' present.",
          "The corners: a corner that should be sharp must not be rounded, a curve must not look like a staircase.",
          "Thin strokes: a fine line or outline must stay continuous.",
        ],
      },
      {
        type: "p",
        text: "Three sliders fix most defects. Small stray dots? Raise 'Denoise'. A fine detail is gone? Lower it, or switch to the detailed preset. Jagged edges? Lower 'Corners' to around 20 to 40 for softer curves; raise it instead if sharp corners get rounded. Finally, the 'Compare' button opens a before/after slider view that overlays the original and the SVG: it is the quickest way to spot a distorted letter.",
      },
      {
        type: "p",
        text: "Below the preview, VectorPop also shows the number of paths and the SVG file size. If the file is very heavy for a simple logo, lower 'Colors', tick 'Merge colors' and raise 'Merge thresh.': a clean logo usually fits in few shapes.",
      },
      { type: "h2", text: "How do you export the SVG and check it?" },
      {
        type: "p",
        text: "Click 'Export…' and choose SVG. The SVG stays sharp at any size; VectorPop only asks for its 'native' size, the one it opens at by default. The free version gives you 5 SVG exports in total to try it, and copying the SVG code to the clipboard counts as an export. Vector PDF and high-resolution PNG export are part of Pro.",
      },
      {
        type: "p",
        text: "Then open the file in a drawing program, for example [Inkscape](https://inkscape.org), which is free. Click a letter or an element: it should be a shape you can select, move or recolour, not an embedded image. Zoom in a lot: the edges must stay sharp. If they do, the file is ready for the printer, the embroiderer or the website. To see what professionals expect exactly, read [why printers ask for a vector file](/blog/why-printers-ask-for-vector-files).",
      },
      { type: "h2", text: "What if the result is not perfect?" },
      {
        type: "p",
        text: "A blurry or heavily compressed source will always give an imperfect SVG: vectorization rebuilds shapes, it does not recover missing detail. You have a few options before starting over.",
      },
      {
        type: "ul",
        items: [
          "'AI finishing (×4)' redraws a small image or a compressed JPG at four times the size before tracing, for crisper edges.",
          "'Optimize (slower)' tries several settings, compares each result with the original and keeps the most faithful one.",
          "'Remove a shape' removes an element of the SVG in one click, for example a background circle.",
        ],
      },
      {
        type: "p",
        text: "These three features can be tried for free in the preview; exporting a result that uses them requires Pro, but you can always export a version without them. If only a few areas are damaged, [VectoFix](/vectofix/en), from the same team, compares the SVG with the original image, shows what was lost and retraces only the areas you paint; see also [how to fix tiny shapes and artifacts in an SVG](/vectofix/blog/how-to-fix-tiny-shapes-and-artifacts-in-an-svg). And for a logo that must be faithful down to the last detail, having a designer redraw it remains the safest option.",
      },
      { type: "h2", text: "Conclusion: a good file, few colours, a check at high zoom" },
      {
        type: "p",
        text: "Vectorizing a PNG logo comes down to five moves: pick the best source, start from the right preset, reduce the colours and remove the background, check the letters at high zoom, then export and open the SVG to check it. Processing happens on your computer, which matters for a client logo, as explained in [vectorize a logo without uploading it to the internet](/blog/vectorize-without-uploading-to-the-internet). For other kinds of images, the [complete guide to vectorizing an image](/blog/how-to-vectorize-an-image-complete-guide) covers the method.",
      },
      {
        type: "p",
        text: "Got a logo to convert? [Try VectorPop for free](/): 5 SVG exports included, on Windows, Linux or Android, and a Pro version at €39, paid once, if you need it more often.",
      },
      { type: "p", text: "Going further: [how to choose between an online converter and installed software](/blog/vectorize-online-or-on-your-computer) depending on confidentiality and how often you convert." },
      { type: "p", text: "Is your logo headed for a cutting machine? The vinyl-specific settings (number of colors, stacked layers, small pieces) are in [logo for vinyl cutting with a Cricut](/blog/logo-for-vinyl-cutting-cricut)." },
      { type: "p", text: "Does your logo have a white background to remove? The 'Remove background' option, its tolerance and its trap (white you want to keep inside the logo disappears too) are covered in [remove the white background from a logo](/blog/remove-the-white-background-from-a-logo)." },
      { type: "p", text: "Going further: if the file is headed for a banner or another large format, see [logo for a banner or large format: preparing the file](/blog/logo-for-a-large-format-banner)." },
      { type: "p", text: "Going further: the whole conversion in five ordered steps, with measured results on four types of image, is in [PNG to SVG: the complete method](/blog/png-to-svg-complete-method)." },
      {"type": "p", "text": "Related reading: to know whether the background is really gone, and where a white or black box comes from, see [how to get and check a transparent SVG background](/blog/transparent-background-svg)."},
    ],
    faq: [
      {
        q: "Which preset should I use for a logo?",
        a: "'Flat logo (color)' for a logo with a few solid colours, 'Detailed color logo' if it has gradients or shadows, 'Black & white / line art' for a single-colour logo or a stamp.",
      },
      {
        q: "How many colours should I keep?",
        a: "As few as possible while the logo stays faithful. Fewer colours give a lighter SVG with fewer shapes to handle.",
      },
      {
        q: "How do I remove the logo's white background?",
        a: "Tick 'Remove background': the plain background detected in the corners becomes transparent. Adjust 'Bg tol.' if white edges remain.",
      },
      {
        q: "Does the logo stay on my computer?",
        a: "Yes. All processing is done locally; no image is sent to a server.",
      },
      {
        q: "Can I edit the SVG afterwards?",
        a: "Yes, in Inkscape, Illustrator or Figma: each colour area is a shape you can select, move or recolour.",
      },
    ],
  },
  {
    slug: "vectorize-online-or-on-your-computer",
    title: "Vectorize PNG to SVG Online vs Offline on Your Computer (Without Illustrator): Which to Choose?",
    metaTitle: "PNG to SVG: Online Converter or Offline Software? — VectorPop",
    description: "Confidentiality, color, frequency, real vectors: the criteria for choosing between an online PNG to SVG converter and installed software, without Illustrator.",
    image: {
      src: "/images/blog/vectorpop-online-or-on-your-computer-en.jpg",
      alt: "Three questions to decide: is the file confidential, do you vectorize often, do you need settings? If yes, installed software; if no to all three, an online converter is enough"
    },
    date: "2026-11-06",
    author: "VectorPop Team",
    lang: "en",
    content: [
      {
        type: "p",
        text: "To convert a PNG to SVG, in color or black and white, without Adobe Illustrator: choose an online converter for a low-sensitivity file and a one-off need, and installed software for confidential logos, regular use or working without a connection. The deciding criterion is often confidentiality: with most online services, the file leaves your computer."
      },
      {
        type: "p",
        text: "Neither option is better in absolute terms. Converting an icon for a talk does not carry the same demands as a client's logo going to a printer. This article gives you the criteria to decide, and two checks that almost nobody runs before trusting a converter."
      },
      {
        type: "h2",
        text: "What really happens with an online converter?"
      },
      {
        type: "p",
        text: "'Online' covers two very different setups. In the first and most common, your image is sent to a server, processed there, and the SVG comes back to you. So the file has been copied elsewhere, at least for the time of the conversion. Some services announce deletion after an hour, others say nothing precise."
      },
      {
        type: "p",
        text: "In the second, the processing happens in your browser: the page loads the program, and the image stays on your machine. That is good news for confidentiality, provided you check it rather than take it on trust. The test is simple: load the page, cut your connection, then run the conversion on an unimportant file. If it completes, the processing is local. If you are comfortable with it, you can also open the Network tab of the developer tools and see whether the file goes out."
      },
      {
        type: "h2",
        text: "What are the strengths and limits of an online tool?"
      },
      {
        type: "ul",
        items: [
          "Strengths: nothing to install, a result in seconds, usable from any computer, often free for a trial.",
          "Limits: the file goes to a third party in most cases, caps on size or number of conversions, few settings, a connection is required, and a service can change its terms or disappear."
        ]
      },
      {
        type: "p",
        text: "For an icon, a pictogram or an image of no value, these limits do not matter. They become real when you start over ten times to adjust a result, or when the file belongs to someone else."
      },
      {
        type: "h2",
        text: "What are the strengths and limits of installed software?"
      },
      {
        type: "ul",
        items: [
          "Strengths: the file stays with you, the software works offline, you can run as many trials as you need without resending anything, and you keep control of the settings.",
          "Limits: an installation, updates, a learning curve that varies, and sometimes paid features."
        ]
      },
      {
        type: "p",
        text: "Doing without Illustrator is no problem at all. Inkscape is free and traces images; it is a full editor, so it is powerful, but you have to learn where the settings live. [VectorPop](/) does one thing: you drop the image, choose a preset and export the SVG. Our [step-by-step tutorial](/blog/vectorize-a-png-logo-step-by-step) shows the whole process, and the [complete guide to vectorizing an image](/blog/how-to-vectorize-an-image-complete-guide) compares the methods."
      },
      {
        type: "p",
        text: "A word of honesty about 'offline': local software is not necessarily cut off from the internet 100% of the time. In VectorPop, vectorizing needs no connection and does not send your images, but activating a Pro license goes through the internet, as does the first download of the optional AI module. Look at this point with any vendor: what matters is that the image itself does not leave."
      },
      {
        type: "h2",
        text: "Which criteria should decide?"
      },
      {
        type: "h3",
        text: "Confidentiality"
      },
      {
        type: "p",
        text: "A client's logo, an unannounced brand, an internal document: these files do not always belong to you, and a contract may forbid handing them to a third party. In that case local settles the question, as detailed in our article on how to [vectorize without uploading the file to the internet](/blog/vectorize-without-uploading-to-the-internet). If you prefer an online service, read its privacy policy before uploading: where do files go, for how long, and what are they used for?"
      },
      {
        type: "h3",
        text: "Frequency"
      },
      {
        type: "p",
        text: "One conversion a year justifies installing nothing. If you vectorize every week, the limits of free tools and the back-and-forth end up costing more time than a single installation."
      },
      {
        type: "h3",
        text: "The result you expect"
      },
      {
        type: "p",
        text: "Tools are not equal on color: some produce only black and white, others cut the palette sharply. Check this if your logo has several shades. Also see whether you can act on the number of colors and on cleaning up small specks, because a perfect trace at the first attempt is rare."
      },
      {
        type: "h3",
        text: "Cost over time"
      },
      {
        type: "p",
        text: "Compare the right models: a monthly or per-use service against a one-time purchase. A subscription makes sense for heavy use, less so for a need that comes in waves. VectorPop, for example, includes 5 free SVG exports, then costs €39 once, with no subscription."
      },
      {
        type: "h2",
        text: "How do you check the SVG is a real vector?"
      },
      {
        type: "p",
        text: "This is the least known trap, and it mostly affects the simplest converters: a file can carry the .svg extension and contain a plain pixel image wrapped in code. It is heavy, stays blurry when enlarged, and your printer will reject it. Two checks take a minute:"
      },
      {
        type: "ul",
        items: [
          "Zoom to 800%: edges must stay sharp. If they turn into steps or blur, it is not vector.",
          "Open the file in a text editor such as Notepad: you should see path tags. An image tag followed by a long run of characters means a hidden PNG."
        ]
      },
      {
        type: "p",
        text: "The same test applies to a conversion from a JPG, with its own defects, covered in our guide to [converting a JPG to SVG](/blog/convert-jpg-to-svg)."
      },
      {
        type: "h2",
        text: "How do you compare without taking a risk?"
      },
      {
        type: "p",
        text: "Take a non-sensitive logo, or a test version, and run it through the online tool and through installed software. Then look at the same points: how faithful the curves are when zoomed, the colors kept, the number of small stray shapes, and the time it took to get a usable result. You will then know which tool to keep for your real files."
      },
      {
        type: "p",
        text: "Here is what we would suggest in each case:"
      },
      {
        type: "ul",
        items: [
          "An icon for a presentation, just once: an online tool.",
          "A client's logo or an unpublished brand: installed software, no question.",
          "Logos every week: installed software, for the settings and the cost.",
          "A PC without installation rights and a file with nothing at stake: an online tool, checking the result.",
          "A job site with no connection: installed software, the only option."
        ]
      },
      {
        type: "h2",
        text: "Conclusion: confidentiality first"
      },
      {
        type: "p",
        text: "Ask the questions in this order: can the file leave my computer, how often will I do this again, then what is the budget. If you want an installed solution without going through Illustrator, [try VectorPop for free](/): 5 SVG exports included, local processing on Windows, Linux or Android, and a Pro version at €39 as a one-time payment."
      },
      {"type": "p", "text": "Going further: running an AI vectorizer locally needs an NVIDIA graphics card, which is why most people end up on an online demo. See what we measured in [AI image-to-SVG vs classic vectorization](/blog/ai-image-to-svg-vs-classic-vectorization)."},
    ],
    faq: [
      {
        q: "Is an online PNG to SVG converter safe?",
        a: "For a file with nothing at stake, yes in most cases. For a sensitive file, read the privacy policy, or test whether the processing happens in the browser by cutting the connection after the page loads."
      },
      {
        q: "Can I vectorize a PNG without Illustrator?",
        a: "Yes. Inkscape does it for free, VectorPop does it in a few clicks, and many online converters offer the same operation."
      },
      {
        q: "Can I vectorize offline?",
        a: "Yes, with installed software. Some browser tools also keep working once the page has loaded, but you need to check."
      },
      {
        q: "Can I get a color SVG?",
        a: "Yes, provided the tool handles color: some produce only black and white. VectorPop offers color presets and a black and white preset."
      },
      {
        q: "How do I know if my SVG contains a hidden image?",
        a: "Open it in a text editor. An image tag with a long run of characters indicates a wrapped PNG, while real path tags indicate vector data."
      }
    ]
  },
  {
    slug: "logo-for-vinyl-cutting-cricut",
    title: "Logo for Vinyl Cutting (Cricut and Others): Vectorizing to Cut",
    metaTitle: "Logo for Cricut Vinyl Cutting: How to Vectorize It — VectorPop",
    description: "Few colors, few shapes, parts thick enough: how to vectorize a logo for a Cricut or Silhouette, with real measurements on the settings that matter.",
    image: {
      src: "/images/blog/vectorpop-logo-vinyl-cutting-en.jpg",
      alt: "The same 3-color logo vectorized three times: damaged JPEG with default settings, 9 colors and 99 shapes; damaged JPEG with Merge thresh. 40 and Denoise 10, 3 colors and 70 shapes; clean 600-pixel PNG, 3 colors and 3 shapes"
    },
    date: "2026-11-09",
    author: "VectorPop Team",
    lang: "en",
    content: [
      { type: "p", text: "To cut a logo in vinyl with a Cricut, a Silhouette or another machine, you need a simple SVG: as many colors as vinyl sheets, as few shapes as possible, and parts thick enough to survive weeding. The best setting is still the source: a sharp, large enough PNG gives a clean file right away, while a compressed JPEG multiplies stray colors and small pieces. Vectorize in flat colors, merge close shades, filter out specks, then cut a small test." },
      { type: "p", text: "This article goes from the logo to the cut-ready file. The numbers come from a real test: VectorPop's demo logo (a lightning bolt on a purple background, 3 colors) vectorized under several conditions. If your SVG already exists and causes cutting problems, [SVG for Cricut: common vectorization problems](/vectofix/blog/svg-for-cricut-common-vectorization-problems) is a better fit." },
      { type: "h2", text: "Why does a cutting machine need an SVG?" },
      { type: "p", text: "A cutting machine does not read pixels: it moves a blade along outlines. A vector file gives it exactly that, closed paths it follows one by one. A PNG imported as is forces the machine's software to guess the outlines itself, with far less control than you have when vectorizing." },
      { type: "p", text: "SVG has a second advantage: it stays equally sharp at every size. The same file works for a 5 cm sticker and a 60 cm shop window lettering, which an enlarged PNG cannot do, as the [blurry logo example](/blog/blurry-logo-when-enlarged) shows. For the formats your software accepts, check [Cricut help](https://help.cricut.com) or your machine's documentation: they vary between programs and versions." },
      { type: "h2", text: "How many colors should you keep, and how?" },
      { type: "p", text: "In vinyl cutting, one color equals one sheet, and usually one layer in the machine's software. A 3-color logo should therefore give a 3-color SVG, not 9. This is where source quality matters most. In our test, with the 'Flat logo (color)' preset and default settings:" },
      { type: "ul", items: ["Sharp 600-pixel PNG: 3 colors, 3 shapes. The file is ready to cut.", "The same logo saved as a heavily compressed JPEG: 9 colors and 99 shapes. Compression created in-between shades (pale mauves around the bolt) that the vectorization faithfully kept."] },
      { type: "p", text: "The reflex would be to lower the 'Colors' slider. Bad idea: it sets detection precision, not the exact number of colors in the result. At 2 or 3 on the sharp PNG, the white and cyan of the bolt merged into a single light blue: the logo lost a real color. The right tool is 'Merge colors' with the 'Merge thresh.' slider: raised from 24 (the default) to 40 on the damaged JPEG, it brought the result back to the logo's 3 real colors without sacrificing any. Going further, to 60, changed nothing." },
      { type: "p", text: "For a single-color logo, the simplest option is the 'Black & white / line art' preset: it produces a single layer, whatever the source. On our damaged JPEG, it gave one color where the color preset found 9." },
      { type: "h2", text: "How do you avoid dozens of small pieces?" },
      { type: "p", text: "Once colors are sorted, the number of shapes remains. On the damaged JPEG, even brought back to 3 colors, the SVG still had 85 shapes: fragments along the edges, isolated dots in the background. Each one is a piece the blade cuts and you have to pick out with a weeding hook. The 'Denoise' slider removes shapes below a size threshold: raised from 4 to 10, it brought the file down to 70 shapes. Better, but still far from the 3 shapes a good source gives." },
      { type: "p", text: "The test's conclusion: no setting fully rescues a bad image. Before touching the sliders, look for the largest version of the logo you have, as a PNG rather than a JPEG; our guide to [converting a JPG to SVG](/blog/convert-jpg-to-svg) explains why. Settings then finish the job; they do not save it." },
      { type: "p", text: "If a few unwanted shapes remain, VectorPop Pro lets you click a flat area to delete it ('Remove a shape'). For deeper cleanup, merging pieces, thickening, simplifying, the step-by-step Inkscape method is in [how to clean up a vector before vinyl cutting](/vectofix/blog/how-to-clean-up-a-vector-before-vinyl-cutting)." },
      { type: "h2", text: "What should you do with stacked colors?" },
      { type: "p", text: "This is the point almost nobody explains. VectorPop, like many vectorizers, produces 'stacked' colors: the background color is a solid shape and the other colors sit on top of it. In our test, the purple shape runs entirely under the white bolt and its cyan outline. On screen, you see no difference. When cutting, the purple sheet is cut as a single block, with no hole where the bolt goes." },
      { type: "p", text: "That is not necessarily a flaw. For layered vinyl, where colors are placed on top of each other, it is exactly what you want: the slight overlap prevents gaps between two colors. If, however, you want the colors side by side without extra thickness, you need to hollow out the lower layer with your machine software's shape cutting tool (Slice in Cricut Design Space). Both approaches are compared in [the article on SVGs for Cricut](/vectofix/blog/svg-for-cricut-common-vectorization-problems)." },
      { type: "h2", text: "How should you prepare the file before the first cut?" },
      { type: "p", text: "Once the SVG is exported, a few checks avoid wasting a sheet of vinyl:" },
      { type: "ul", items: ["Count the layers on import: there should be as many as planned colors. If there are more, go back to 'Merge thresh.'.", "Set the logo to its final size before judging details. A line that looks fine on screen can be too thin once reduced to 4 cm wide, and tear during weeding.", "Spot small letters and thin points: at a small size, thickening them or simplifying the logo beats hoping the blade will spare them.", "Cut a small test on a vinyl offcut before the final piece."] },
      { type: "p", text: "For the vectorization steps themselves, with the exact interface labels, see [vectorize a PNG logo step by step](/blog/vectorize-a-png-logo-step-by-step). One last point, not a technical one: if the logo is not yours, a registered trademark cannot be freely reproduced for sale. For commercial use, ask the owner's permission." },
      { type: "h2", text: "Which tool should you use to vectorize a logo for cutting?" },
      { type: "p", text: "Your machine's software can often turn an image into outlines, and that is enough for a well-contrasted single-color shape. For a multi-color logo, a dedicated vectorizer gives more control over the number of colors, shade merging and speck filtering, which are precisely the three settings that matter for cutting." },
      { type: "p", text: "[VectorPop](/) does this on your computer, without uploading the image: 5 free SVG exports, then €39 once for Pro, no subscription. The test in this article was run with the current version and the demo logo bundled with the software; your numbers will vary with your logo, but the takeaway, a good source beats every setting, holds every time." },
      { type: "h2", text: "Conclusion" },
      { type: "p", text: "A good vinyl cutting file comes down to three steps: start from the best possible source, adjust color merging rather than the number of colors, filter out specks. Then check stacked layers and detail size, and cut a test. Simple, thick, tested: that is the rule that saves the most vinyl. Does the same logo also need embroidering? The constraints change: see [logo for embroidery](/blog/logo-for-embroidery)." },
      { type: "p", text: "Going further: if your logo must also become a stamp, the pure black-and-white case, with its pitfalls of pale ink and small text, is covered in [logo for a stamp](/blog/logo-for-a-stamp)." },
      {"type": "p", "text": "Going further: for a laser, which engraves or cuts depending on your software, the same stacked layers raise the question of the background and duplicates. The measurements are in [SVG for laser cutting and engraving](/blog/logo-for-laser-engraving)."},
    ],
    faq: [
      { q: "Which file format should I use for a Cricut?", a: "SVG is the most common vector format for cutting. Accepted formats depend on the machine's software and its version: check them in your manufacturer's help." },
      { q: "Why does my SVG have more colors than my logo?", a: "Often because the source is a compressed JPEG: compression creates in-between shades that vectorization keeps. Start from a sharp PNG or merge close shades ('Merge colors', 'Merge thresh.')." },
      { q: "Should I lower the number of colors to get fewer layers?", a: "Not first. In our test, lowering the 'Colors' slider merged two real colors of the logo. Raising the merge threshold removed the false shades and kept the real ones." },
      { q: "Why is the background color cut as a single block?", a: "Because colors are stacked: the lower shape runs under the others. That suits layered vinyl; to place colors side by side, hollow it out in the machine's software." },
      { q: "Can a photo be cut in vinyl?", a: "Not as is: a photo contains thousands of shades. It must first be simplified into a few flat areas, and the result will be a graphic interpretation, not a faithful reproduction." },
    ]
  },
  {
    slug: "logo-for-embroidery",
    title: "Logo for Embroidery: Preparing a Simple Vector File",
    metaTitle: "Logo for Embroidery: Prepare a Simple Vector File — VectorPop",
    description: "Few colors, bold shapes, details big enough: how to simplify and vectorize a logo before handing it to an embroiderer, with a real measurement of the colors a soft shadow creates.",
    image: {
      src: "/images/blog/vectorpop-logo-embroidery-en.jpg",
      alt: "The same logo with a left-to-right shading vectorized twice: default settings, 14 colors and 18 shapes; Merge thresh. 40, 7 colors and 9 shapes. Each color is a thread change"
    },
    date: "2026-11-13",
    author: "VectorPop Team",
    lang: "en",
    content: [
      { type: "p", text: "For embroidery, simplify: as few colors as possible, bold shapes, no stroke finer than a thread. Vectorize the logo in flat colors, merge neighboring shades, remove specks, then send the SVG to your embroiderer, who digitizes it with their own software. VectorPop prepares the drawing; it does not produce the file the machine reads." },
      { type: "p", text: "A clean SVG does not do the embroidery for you, but it spares the embroiderer from cleaning your file before starting. This article explains what to simplify, what the embroiderer really does, and what a soft shadow or gradient does to the number of colors, with a measurement made on VectorPop's demo logo." },
      { type: "h2", text: "Why does a logo need simplifying for embroidery?" },
      { type: "p", text: "A printer lays down tiny dots; a needle lays a thread that has width and thickness. A detail finer than the thread cannot be embroidered, however sharp it looks on screen. And each color is in principle a thread change, so machine time, which is why many shops limit the number of colors or price accordingly." },
      { type: "p", text: "Shops publish minimums. [Custom Ink](https://www.customink.com/help_center/embroidery-design-tips), for instance, recommends text at least 0.25 inch tall (about 6.35 mm) and strokes at least 0.05 inch (about 1.27 mm), and states that gradients cannot be embroidered. Other shops give slightly different figures: they are orders of magnitude, not a standard. Ask your embroiderer for their guidelines before simplifying." },
      { type: "h2", text: "What does the embroiderer do with your file?" },
      { type: "p", text: "They digitize the logo: they convert it into a stitch file by choosing the stitch type for each area, the embroidery order, the density and the thread direction. This is done in embroidery software, often by hand for a detailed logo, sometimes partly automatically for simple shapes. The result is a machine-specific file in an embroidery format, which VectorPop does not produce." },
      { type: "p", text: "Your SVG is the model. The simpler it is, the faster and more faithful the digitizing. A file full of small specks forces them to be deleted one by one; a logo in three clean flat areas digitizes almost as is. Also state the final size and the item (polo, cap, bag): a cap tolerates less detail than a sweatshirt." },
      { type: "h2", text: "How many colors should you keep, and what does a shadow change?" },
      { type: "p", text: "As few as possible. We measured it on VectorPop's demo logo (a lightning bolt on a purple background, 3 colors), rendered at 600 pixels, with the \"Flat logo (color)\" preset and default settings:" },
      { type: "ul", items: ["Clean source: 3 colors, 4 shapes. Nothing to clean.", "Same logo with a shading (progressively darkened from left to right, like a soft shadow effect): 14 colors and 18 shapes. The purple, the white and the cyan were cut into bands of nearly identical shades.", "Same source, \"Merge thresh.\" raised from 24 to 40: 7 colors and 9 shapes.", "\"Merge thresh.\" at 60: 7 colors and 8 shapes, almost no further gain.", "\"Black & white / line art\" preset: one color, one path."] },
      { type: "p", text: "Two lessons. A gradient, even a discreet one, turns into a series of colors the embroiderer will have to group, and \"Merge thresh.\" helps a lot without fixing everything: 7 colors remain for a logo that really has 3. It is better to remove the shading at the source, going back to the original flat-color logo, than to count on the settings. If your logo exists in a one-color or two-color version, that is the best base for embroidery." },
      { type: "p", text: "Do not lower the \"Colors\" slider to reduce the number of threads: it sets detection precision, not the number of colors in the result, and can merge two real colors, as we saw on the same logo in [the vinyl cutting article](/blog/logo-for-vinyl-cutting-cricut)." },
      { type: "h2", text: "How do you vectorize the logo in practice?" },
      { type: "ul", items: ["Start from the best source: a sharp, large enough PNG, not a screenshot or a compressed JPEG. Compression creates stray shades that the trace faithfully reproduces, see [converting a JPG to SVG](/blog/convert-jpg-to-svg).", "Pick the \"Flat logo (color)\" preset, or \"Black & white / line art\" for a one-color logo.", "Tick \"Merge colors\" and raise \"Merge thresh.\" until you recover the logo's real colors.", "Raise \"Denoise\" to remove small specks; in Pro, \"Remove a shape\" lets you click a shape to delete it.", "Look at the result at the embroidery's final size: a stroke that looks fine on screen may be too thin once reduced to a few centimeters."] },
      { type: "p", text: "The detailed steps, with the exact interface labels, are in [vectorize a PNG logo step by step](/blog/vectorize-a-png-logo-step-by-step). For a precise measurement of shapes too thin at a given size, the VectoFix article [preparing an SVG for embroidery](/vectofix/blog/preparing-an-svg-for-embroidery-avoiding-micro-shapes) counts, on a real trace, the areas narrower than 1.27 mm." },
      { type: "h2", text: "What should you simplify in the drawing itself?" },
      { type: "ul", items: ["Very fine strokes: thicken or remove them, in a vector editor.", "Small text: enlarge it or drop it; a line of lowercase text cannot be embroidered at 6 cm wide.", "Gradients and shadows: replace them with flat colors.", "Details that touch: a small gap between two shapes can vanish under the stitches."] },
      { type: "p", text: "If needed, plan a simplified version of the logo reserved for embroidery, next to the full version used for printing. To understand why professionals ask for a vector file rather than an image, read [why printers ask for vector files](/blog/why-printers-ask-for-vector-files)." },
      { type: "h2", text: "Which tool should you use to prepare the logo?" },
      { type: "p", text: "A vector editor can do everything, but takes practice. To quickly turn a PNG into clean flat areas and control color merging, [VectorPop](/) runs on your computer, without uploading the logo: 5 free SVG exports, then 39 € once for the Pro version, no subscription. It does not digitize for embroidery: that step happens at the embroiderer, with their software." },
      { type: "h2", text: "Conclusion" },
      { type: "p", text: "For embroidery, the right file is a simple one: few colors, bold shapes, details big enough. Vectorize in flat colors from a clean source, merge shades, remove specks, check at final size, then ask the embroiderer for their guidelines before sending the SVG." },
      { type: "p", text: "Going further: a stamp has a single ink, just as embroidery has its fineness limits. The measurements for the black-and-white preset (pale ink, small text, rings) are in [logo for a stamp](/blog/logo-for-a-stamp)." },
    ],
    faq: [
      { q: "Does VectorPop digitize for embroidery?", a: "No. It produces a clean SVG; digitizing, which produces the stitch file the machine reads, is done by the embroiderer with their software." },
      { q: "How many colors for an embroidered logo?", a: "As few as possible: each color is in principle a thread change. In our test, a light shadow took a logo from 3 to 14 colors with default settings." },
      { q: "Can a gradient be embroidered?", a: "Not faithfully: shops advise flat colors. Replace the gradient with a few bold colors before vectorizing." },
      { q: "Can small text be embroidered?", a: "Only if big and bold enough: one shop recommends at least 6 mm tall. Ask your embroiderer for their limit." },
      { q: "Which format should I send the embroiderer?", a: "SVG is a good starting point, but ask for their guidelines: some also accept a sharp PNG, EPS or PDF." },
    ]
  },
  {
    slug: "remove-the-white-background-from-a-logo",
    title: "Remove the White Background From a Logo (and Get a Transparent Background)",
    metaTitle: "Remove the White Background From a Logo: Transparent SVG — VectorPop",
    description: "A logo on a white background placed on a colour leaves a white box. How to remove a plain background, which tolerance to pick (real measurements) and what happens to the white inside the logo.",
    image: {
      src: "/images/blog/vectorpop-remove-white-background-en.jpg",
      alt: "The same logo on an orange background, three times: PNG with no removal (white box), quality-30 JPEG at tolerance 8 (white leftovers), same JPEG at tolerance 60 (clean edge, but the white bolt became a hole)"
    },
    date: "2026-11-16",
    author: "VectorPop Team",
    lang: "en",
    content: [
      { type: "p", text: "To remove a white background, tick 'Remove background' in VectorPop and adjust 'Bg tol.': everything close to the colour of the four corners becomes transparent before vectorizing. The feature is in the free version. One limit to know: it erases that colour everywhere in the image, including a white you want to keep inside the logo." },
      { type: "p", text: "This article explains what to set, what the feature really does (we measured it on VectorPop's demo logo) and what to do when the background is not plain." },
      { type: "h2", text: "Why is a white background a problem?" },
      { type: "p", text: "A logo saved as a PNG or JPEG on a white background has no transparency: white is a colour like any other. Placed on a photo, a T-shirt, a coloured website or a document, it shows up inside a white rectangle." },
      { type: "p", text: "Vectorizing the logo without removing the background fixes nothing: the white is traced as one more flat shape. On our demo logo, the result has 4 paths, 2 of them white; with the background removed, only 2 remain, the purple and the cyan. An SVG handles transparency very well: an area with no path is simply empty, and the browser or layout software shows whatever is behind it." },
      { type: "h2", text: "How do you remove a plain background in VectorPop?" },
      { type: "ul", items: ["Open the logo in VectorPop and pick the 'Flat logo (color)' preset. The app also offers a 'Logo on a flat background to remove' recipe that sets these options for you.", "Tick 'Remove background'.", "Adjust 'Bg tol.' (0 to 120, 32 by default) while watching the preview, which updates by itself.", "Export as SVG."] },
      { type: "p", text: "Colour-based background removal is part of what the free tier keeps, within its SVG export quota. The general vectorizing steps, with the exact interface labels, are in [vectorize a PNG logo step by step](/blog/vectorize-a-png-logo-step-by-step)." },
      { type: "h2", text: "How does the feature decide what is background?" },
      { type: "p", text: "It takes the colour of the image's four corners (their median value), then makes transparent every pixel whose colour lies within the tolerance of that colour, the distance being computed over the red, green and blue channels. All of this happens before tracing. Two practical consequences:" },
      { type: "ul", items: ["The four corners must be background. If the logo touches a corner (a tightly cropped image) or the background is a gradient, the estimated colour is wrong.", "The test is global: any pixel close to the background colour disappears, whether or not it touches the image edge."] },
      { type: "h2", text: "Which tolerance should you choose?" },
      { type: "p", text: "We measured on the demo logo (a white bolt outlined in cyan on a purple square, rendered at 600 pixels on a white background), with the 'Flat logo (color)' preset:" },
      { type: "ul", items: ["Clean PNG: from 0 to 120 the result is the same, 2 paths and transparent corners. No special tolerance is needed.", "The same logo saved as a quality-30 JPEG: tolerance 8, 182 paths and white leftovers around the logo; tolerance 32 (the default), 47 paths; tolerance 60, 4 paths and a clean edge."] },
      { type: "p", text: "JPEG compression scatters off-white and grey shades along the edges; the tolerance exists to catch them. Start at 32, raise it if leftovers remain, lower it if the logo loses its light tones." },
      { type: "p", text: "Mind the opposite direction: a light colour in the logo, close to the background, disappears too. A very light grey (235, 235, 235) lies about 35 away from pure white: it survives at 32 and disappears at 60." },
      { type: "h2", text: "What about white you want to keep inside the logo?" },
      { type: "p", text: "This is the main trap. In our logo the bolt is white: 4.75% of the image is white surrounded by colour, against 11.1% of background white. With 'Remove background', the bolt leaves with the background and leaves a hole, through which you see whatever is behind (orange on our image). The feature has no option to protect that white, and even a tolerance of 0 erases pure white." },
      { type: "p", text: "A workaround we tested: give that white a very slightly different shade in the source file, for example (250, 250, 250) instead of (255, 255, 255), then lower the tolerance to 8 or less. In our test, at 4 and at 8 the bolt stayed (4.7% of the image still light and opaque) and the background went (11% transparent); at 32 it disappeared. The price: editing the source in an image editor, and only on a clean source, because on a compressed JPEG such a low tolerance leaves leftovers (see above)." },
      { type: "h2", text: "What if the background is not plain?" },
      { type: "p", text: "Photo, gradient, drop shadow: the colour method is not enough. VectorPop then offers 'AI background removal', designed for complex backgrounds. It needs a module of about 120 MB (downloaded once), it is slower and left out of the automatic preview: you have to hit 'Vectorize' yourself. It is a Pro feature that you can still try in the preview; the lock only comes down at export." },
      { type: "p", text: "Another Pro tool, 'Remove a shape': you click a shape in the SVG to remove it, which suits a background that is a separate shape. Check the result: because colours are stacked, a solid shape can remain underneath. On our logo, one click on the background removed both white areas (background and bolt) but did not make the corners transparent, because the purple square fills the whole image. It is therefore not a substitute for 'Remove background' for a logo on white." },
      { type: "h2", text: "How do you check the result?" },
      { type: "p", text: "Place the logo on a bold colour, not on white: a white viewer background hides white leftovers. Zoom in on the edges and on light areas inside the logo. If you instead want a deliberate white background for printing, the 'White background on export' option adds a white background to SVG, PNG and PDF files instead of transparency." },
      { type: "p", text: "For other uses where an extra background is costly, see [logo for vinyl cutting](/blog/logo-for-vinyl-cutting-cricut) (one more shape to cut) and [logo for embroidery](/blog/logo-for-embroidery). If the source is blurry or too small, start with [blurry logo when enlarged](/blog/blurry-logo-when-enlarged), and for the general method, the [complete vectorizing guide](/blog/how-to-vectorize-an-image-complete-guide)." },
      { type: "h2", text: "Conclusion" },
      { type: "p", text: "Plain background: 'Remove background' with a tolerance around 32, higher for a JPEG, lower if the logo has light tones. White to keep inside: tint it slightly in the source and lower the tolerance. Complex background: Pro tools. Always check on a bold colour. To try it on your logo, [VectorPop](/) runs on your computer, without sending the image over the Internet." },
      { type: "p", text: "Going further: for a stamp, the background is not erased, the black-and-white threshold sorts it out. See [logo for a stamp](/blog/logo-for-a-stamp)." },
      {"type": "p", "text": "Is your SVG already made and still showing white or black? The possible causes, tested one by one, are in [transparent background SVG](/blog/transparent-background-svg)."},
    ],
    faq: [
      { q: "Can I remove a white background for free?", a: "Yes: 'Remove background' is part of VectorPop's free version, within the free tier's SVG export quota." },
      { q: "Why do white leftovers remain around the logo?", a: "Because of the shades created by JPEG compression and anti-aliasing. Raise 'Bg tol.': in our test, 8 leaves leftovers, 32 leaves few and 60 removes them." },
      { q: "Why does the white inside my logo disappear too?", a: "Because the test is global: any pixel close to the background colour becomes transparent, even in the middle of the logo. Tint that white slightly in the source and lower the tolerance." },
      { q: "Does SVG support transparency?", a: "Yes. An area with no path is empty: the browser or layout software shows whatever is behind it." },
      { q: "What about a photo or gradient background?", a: "Use 'AI background removal' (a Pro feature you can try in the preview): the colour method only suits plain backgrounds." },
    ]
  },
  {
    slug: "logo-for-a-large-format-banner",
    title: "Logo for a Banner or Large Format: Preparing the File",
    metaTitle: "Logo for a Banner or Large Format: Preparing the File — VectorPop",
    description: "Banner, roll-up, signage: why a PNG fails at large format, what to ask the printer, and how to export a clean vector file from VectorPop.",
    date: "2026-11-23",
    author: "VectorPop Team",
    lang: "en",
    content: [
      { type: "p", text: "For a banner or any other large format, start from the largest logo you have, vectorize it in flat colors, check the curves at high zoom, export an SVG (or a vector PDF with the Pro version) and ask the printer, before sending anything, which format, color mode and size they expect. A vector file is redrawn at whatever size you need; the rest is settled with the printer." },
      { type: "p", text: "This article follows the order of the work: why a PNG is not enough (with a calculation you can redo), what to ask the printer, how to prepare the logo, what VectorPop exports exactly, and how to check the file before sending it." },
      { type: "h2", text: "Why does a PNG not hold up on a banner?" },
      { type: "p", text: "A PNG is a grid of pixels: how sharp it looks depends on how many pixels there are per unit of length once printed, the resolution (pixels or dots per inch, 'ppi'). The calculation is simple: image pixels ÷ printed width in inches. Take a logo 600 pixels wide (a common size for a PNG grabbed from a website) printed on a 3-metre banner, about 118 inches: that gives a little over 5 ppi. Each pixel is then 5 millimetres wide, and the edges of the logo look like a staircase." },
      { type: "p", text: "Conversely, to reach 100 ppi over 3 metres you would need an image about 11,800 pixels wide. The 100 ppi figure is only a worked example, not a requirement: the resolution expected depends on the material and the reading distance, and the printer sets it. Keep the order of magnitude: large format needs dozens of times more pixels than a website logo contains." },
      { type: "p", text: "A vector file sidesteps the problem. It holds no pixels but curves described by coordinates: the printer can draw them at any size and the edge stays sharp. To understand why printers require it, read [why printers ask for vector files](/blog/why-printers-ask-for-vector-files); to see what enlarging does wrong, [blurry logo when enlarged](/blog/blurry-logo-when-enlarged)." },
      { type: "h2", text: "What should you ask the printer before you start?" },
      { type: "p", text: "Requirements vary from one printer and one material to the next: do not assume them, ask. Five questions cover the essentials:" },
      { type: "ul", items: ["Which file format do you accept? SVG, vector PDF, EPS or something else. A printer that only takes EPS or AI will not read an SVG directly.", "Which color mode? Many printers work in CMYK (cyan, magenta, yellow, black), while screen logos are RGB. Printed colors can differ from what you see on screen: ask how they want brand colors specified (reference, values).", "What final size, and is a bleed needed? The bleed is the margin of artwork extending past the trim to avoid a white edge when cutting; its value depends on the material.", "Must the text be converted to outlines? In a logo vectorized from an image, the letters are already paths: there is no font to supply. Still keep the original font in case you ever need to edit the text.", "Can you provide a proof? For a large print run, a sample or a color proof avoids discovering a flaw on the finished banner."] },
      { type: "p", text: "Write the answers down: they decide the export format and how you check the file." },
      { type: "h2", text: "How do you prepare the logo before vectorizing?" },
      { type: "ul", items: ["Start from the largest source. The original logo (the designer's file, an old document) beats a website screenshot. A PNG beats a JPEG, whose compression scatters stray shades around the edges.", "Vectorize in flat colors. For a logo, the 'Flat logo (color)' preset gives few colors and clean shapes. The steps, with the exact interface labels, are in [vectorize a PNG logo step by step](/blog/vectorize-a-png-logo-step-by-step).", "Handle the background. A banner is often on a colored background: a logo with a white background dropped on it would show a white rectangle. See [remove the white background from a logo](/blog/remove-the-white-background-from-a-logo) to make the background transparent without losing the white you want inside the logo.", "Keep the brand colors. Check that the SVG shades match the original logo; matching them to the printer's references is settled with the printer afterwards."] },
      { type: "h2", text: "What does VectorPop do at export, and what does it not do?" },
      { type: "p", text: "Here is what the software produces, based on how it works:" },
      { type: "ul", items: ["SVG: at export, VectorPop asks for the 'SVG size' (longest side, with presets or a custom value, or 'Original size'). That size only changes the dimensions declared in the file: the tracing is not redone, and sharpness is the same whatever the value.", "Vector PDF: a Pro feature. The PDF is written at the SVG's intrinsic size, expressed in points (1 point = 1/72 of an inch), that is, not at your banner's real scale: the printer scales it, which loses nothing since the paths are curves.", "High-definition PNG: also Pro, up to the size you choose; it remains a pixel image, so poorly suited to large format.", "No CMYK: VectorPop works in screen colors (RGB). If the printer requires CMYK or spot colors, the conversion happens on their side or in layout software.", "No bleed and no layout: VectorPop vectorizes the logo, it does not compose the banner. Place the logo in the template the printer gives you."] },
      { type: "p", text: "On pricing: SVG export is free within 5 exports in total for new installs (3 per day for installs that predate version 2.0.0); vector PDF and high-definition PNG need the Pro version, €39 once, no subscription. If the printer accepts SVG, the free tier is enough for a first file; otherwise the preview lets you try the tracing before you decide." },
      { type: "h2", text: "How do you check the file before sending it?" },
      { type: "ul", items: ["Zoom in hard: 400% or more on corners, thin letters and curves. A flaw invisible at normal screen size spreads over several millimetres on a 2 or 3 metre banner.", "Compare with the original: VectorPop's 'Compare' button opens a before/after slider (original versus SVG); look for lost details or stray fragments.", "Open the SVG elsewhere: in a browser or another drawing program, to check it looks the same outside VectorPop.", "Count the colors: a 3-color logo should give a 3-color file; more points to stray shades, often from a JPEG.", "Ask for a proof: for a large run, it is the only check that includes the real colors."] },
      { type: "p", text: "To see how far an enlarged tracing drifts from the original, we measured the case of a demo logo blown up to 2 metres: the article [how to convert a logo from PNG to SVG for high-end print](/vectofix/blog/how-to-convert-a-logo-from-png-to-svg-for-high-end-print) gives the deviations by starting PNG resolution. The maximum deviation goes from about 17.5 mm with a 150-pixel PNG to about 2 mm with a 2,400-pixel PNG: starting from a good source matters more than any setting." },
      { type: "h2", text: "Conclusion" },
      { type: "p", text: "In large format, two things decide the result: a vector file made from the best possible source, and an agreement with the printer beforehand on format, color mode and size. Do the pixel calculation if you still hesitate, vectorize in flat colors, export as SVG or vector PDF, check at high zoom, and ask for a proof on a big run. To try it, [VectorPop](/) vectorizes on your computer, without uploading the image." },
    ],
    faq: [
      { q: "Is a PNG enough for a banner?", a: "Generally not. A 600-pixel-wide PNG printed over 3 metres drops to about 5 pixels per inch: the edges look stair-stepped. A vector file is redrawn at whatever size you need." },
      { q: "Which file format should I send to the printer?", a: "The one they ask for. SVG and vector PDF are common, but some printers want EPS or AI: ask before exporting." },
      { q: "Does VectorPop export in CMYK?", a: "No, VectorPop works in screen colors (RGB). If the printer requires CMYK or spot colors, the conversion is done on their side or in layout software." },
      { q: "Is VectorPop's PDF at the banner's scale?", a: "No: it is written at the SVG's intrinsic size, in points. Because it is vector, the printer can enlarge it to the size needed without losing sharpness." },
      { q: "Can I export for large format on the free tier?", a: "SVG export is free within 5 exports in total (new installs). Vector PDF and high-definition PNG need the Pro version, €39 once." },
    ]
  },
  {
    slug: "what-is-a-vector-file",
    title: "What Is a Vector File? A Simple Explanation",
    metaTitle: "What Is a Vector File? Simple Definition and Test — VectorPop",
    description: "What a vector file (SVG, PDF, EPS, AI) really contains, how it differs from a PNG, and how to check in one minute that yours is truly vector.",
    image: {
      src: "/images/blog/vectorpop-vector-file-en.jpg",
      alt: "The same drawing saved two ways: on the left a grid of 24 × 24 coloured cells, on the right a circle and a triangle defined by their points, with the two matching lines of SVG code",
    },
    date: "2026-11-25",
    author: "VectorPop Team",
    lang: "en",
    content: [
      { type: "p", text: "A vector file describes an image with shapes (points, lines, curves, colours) instead of a grid of pixels. The software that opens it redraws those shapes at the size you ask for, so the result stays sharp on a business card and on a shop sign alike. The most common formats are SVG, PDF, EPS and AI, but the extension is not enough: a .svg or .pdf file may contain nothing but a picture." },
      { type: "p", text: "Rather than stay with theory, this article opens a real vector file to show what is inside, gives measured file sizes, then explains how to check that yours is truly vector before sending it to a supplier." },
      { type: "h2", text: "What does a vector file actually contain?" },
      { type: "p", text: "Text, in the case of SVG. Here is the drawing shown above, a white triangle inside a purple disc. It takes two instructions:" },
      { type: "ul", items: ["<circle cx=\"50\" cy=\"50\" r=\"45\" fill=\"#6D28D9\"/>", "<path d=\"M35 30 L75 50 L35 70 Z\" fill=\"#FFFFFF\"/>"] },
      { type: "p", text: "The first one says: a circle centred on point (50, 50), radius 45, filled with purple. The second: go to point (35, 30), draw a line to (75, 50), then to (35, 70), close the shape, fill it with white. With the header tag around them, the whole file weighs 172 bytes. Replace 45 with 30 in a text editor, save, and the disc shrinks: that is what people mean when they say a vector stays editable." },
      { type: "p", text: "A real logo follows the same principle with more points. Our demo logo, traced by VectorPop from a 600-pixel PNG (the flat logo preset), gives 4 paths in 3 colours, described by about 260 segments. The whole image is there: the file holds no pixels at all." },
      { type: "h2", text: "How is it different from a pixel image?" },
      { type: "p", text: "A raster image (PNG, JPG, WebP) is a grid. At 24 × 24 pixels, our drawing becomes 576 cells, each with its own colour; the circle and the triangle no longer exist as such, only purple, white and in-between cells remain. Enlarging the image means enlarging the cells, hence the blur or staircase effect explained in [blurry logo when enlarged](/blog/blurry-logo-when-enlarged)." },
      { type: "p", text: "For a vector, changing size leaves the shapes alone. We checked by asking VectorPop to resize the traced logo to 10,000 pixels: the paths stayed strictly identical, only the dimensions declared at the top of the file changed, for 26 extra bytes." },
      { type: "p", text: "File size deserves some nuance, because 'a vector is always lighter' is false. Our measurements:" },
      { type: "ul", items: ["Simple drawing (disc and triangle): 172 bytes as SVG, against about 29 KB as a 1,000-pixel PNG and 165 KB as a 4,000-pixel PNG.", "Automatically traced logo: 18.7 KB as SVG, against 19.7 KB for the 600-pixel PNG it came from. Almost a tie; the gap widens at large sizes, since the same logo as a 4,000-pixel PNG weighs 193 KB.", "Detailed landscape (a wallpaper reduced to 1,000 pixels): 81 KB as JPG, but 968 KB once vectorized, with 934 paths and 459 colours. Twelve times heavier, for a less faithful result."] },
      { type: "p", text: "So vector wins when the image boils down to a few shapes, and loses when it is made of subtle shades. To choose by use case, see [SVG vs PNG: when to use which](/blog/svg-vs-png-when-to-use-which)." },
      { type: "h2", text: "Which file formats are vector?" },
      { type: "ul", items: ["SVG: the vector format of the web, written in XML, so readable in a text editor. Browsers, Inkscape, Figma and Illustrator open it.", "PDF: a container. It can hold paths, text, images, or all three on the same page. Very common in printing.", "EPS: older, still requested by some printers and workshops.", "AI: Adobe Illustrator's working format."] },
      { type: "p", text: "Conversely, PNG, JPG, WebP, GIF and BMP are raster. VectorPop exports SVG, and vector PDF with the Pro version; it produces neither EPS nor AI. If a supplier insists on those, the conversion happens in drawing software starting from the SVG or PDF. The simplest is still to ask what they accept: we explain their reasons in [why printers ask for vector files](/blog/why-printers-ask-for-vector-files)." },
      { type: "h2", text: "How can you check that a file is truly vector?" },
      { type: "p", text: "Renaming logo.png to logo.svg converts nothing, and some converters merely wrap the picture inside an SVG file. The makers of CorelDRAW point it out: an EPS, SVG or PDF extension [does not guarantee vector content](https://learn.corel.com/tutorials/what-is-a-vector-file/). The format itself allows it: SVG has an image tag meant to [display raster files](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/image). Three quick tests:" },
      { type: "ul", items: ["Zoom, for every format: enlarge to 800% or more on a curved edge. An edge that stays sharp is a path; an edge that blurs or shows squares is a picture. At 100%, both look alike.", "Text editor, for an SVG: open it in Notepad. path, circle, rect or polygon tags mean shapes; an image tag followed by a long run of characters means a hidden PNG.", "Selection, for a PDF, EPS or SVG: open the file in drawing software such as Inkscape and click one letter of the logo. If you can select it and change its colour, it is a path; if the whole logo selects as a single rectangle, try ungrouping first, and if there is nothing to ungroup, it is probably a picture."] },
      { type: "p", text: "We built the fake to compare. The 600-pixel PNG of our logo, wrapped in an SVG: 0 paths, 1 image, and 26.4 KB, a third more than the PNG itself. It opens everywhere and carries the right extension, but it blurs just like the original. Same experiment with PDF: the pasted PNG gives 1 image and 0 vector drawings, whereas the PDF exported by VectorPop contains 0 images and 8 vector drawings." },
      { type: "p", text: "A file can also be mixed: letters as paths and an icon as a picture, for example. So zoom in on each element, not just the first one you see." },
      { type: "h2", text: "When is a vector file the wrong choice?" },
      { type: "p", text: "For a photo, a screenshot, a texture or a painted illustration, keep a pixel format. The landscape measurement shows it: hundreds of shapes are needed to approximate the shades, and the file balloons. Another case is platforms that refuse SVG: export a PNG at the right size from your vector file, which remains the original to keep." },
      { type: "p", text: "And a vector file is not automatically a good file. A path can be sharp and still be riddled with stray pieces or useless points; [why too many SVG nodes are a problem](/vectofix/blog/why-too-many-svg-nodes-are-a-problem-for-cutting-machines) shows why cutting machines struggle with that." },
      { type: "h2", text: "How do you get a vector file?" },
      { type: "ul", items: ["Find the original: ask the designer or agency for the source file (AI, EPS, SVG, PDF). It is always the best version, because nothing was guessed.", "Draw it: in Inkscape, Illustrator or other vector software. Fine for simple shapes, slow for a complex logo.", "Vectorize an existing image: the software finds the outlines and redraws them as curves. It is a reconstruction, not a recovery: the cleaner the starting image, the more accurate it is."] },
      { type: "p", text: "For the third route, the [complete guide to vectorizing an image](/blog/how-to-vectorize-an-image-complete-guide) compares the methods, and [vectorize a PNG logo step by step](/blog/vectorize-a-png-logo-step-by-step) walks through the settings. [VectorPop](/) does this work on your computer, without uploading the image: 5 free SVG exports in total, then €39 once for the Pro version." },
      { type: "h2", text: "Conclusion" },
      { type: "p", text: "A vector file contains shapes, a raster image contains coloured cells: everything else follows, from sharpness to cutting. Above all, remember that the extension proves nothing. Before sending a 'vector file', zoom to 800% and, for an SVG, glance at the text: one minute is enough to avoid a round trip with the printer." },
    ],
    faq: [
      { q: "Is an SVG always vector?", a: "No. SVG is a vector format, but it can contain a wrapped PNG or JPG picture. Open it in a text editor: path, circle or rect tags mean shapes, an image tag means pixels." },
      { q: "Is a PDF a vector file?", a: "It can be. A PDF is a container that accepts paths, text and images. Zoom to 800%: if the edges stay sharp, the element is vector; if they blur, it is a picture." },
      { q: "Can a JPG or PNG be vector?", a: "No, they are pixel formats. Renaming the file changes nothing: it has to be vectorized, meaning its outlines are redrawn as curves." },
      { q: "Is a vector file always lighter?", a: "No. A simple drawing weighs very little (172 bytes in our example), but a vectorized landscape went from 81 KB as JPG to 968 KB as SVG." },
      { q: "How do I open a vector file without Illustrator?", a: "An SVG displays in any recent browser and can be edited for free with Inkscape, which also opens PDFs." },
    ],
  },
  {
    slug: "logo-for-a-stamp",
    title: "Logo for a Stamp: Preparing a Sharp Black-and-White File",
    metaTitle: "Logo for a Stamp: Sharp Black-and-White SVG — VectorPop",
    description: "A stamp prints one colour: how to vectorize a logo in black and white, avoid pale ink that vanishes, and check small text and thin strokes.",
    image: {
      src: "/images/blog/vectorpop-logo-stamp-en.jpg",
      alt: "The same round stamp vectorized with the Black and white preset: pale ink as the source, an empty SVG with contrast at 0, the stamp recovered with contrast at +50",
    },
    date: "2026-12-02",
    author: "VectorPop Team",
    lang: "en",
    content: [
      { type: "p", text: "A stamp prints a single colour, with no gradients or halftones: the file you need is a sharp black-and-white drawing without tiny details. In VectorPop, you use the ‘Black & white / line art’ preset. But its limits matter more than its settings: the black/white boundary is fixed, thin strokes are not thickened, and small text breaks down when the starting image is too small." },
      { type: "p", text: "Rather than repeating generic advice, we ran a round test stamp through the preset (600 pixels, a double ring, two lines of text, a hairline and a small caption) and measured what holds, what vanishes and what to check before sending the SVG to a stamp maker." },
      { type: "h2", text: "Why does a stamp need pure black and white?" },
      { type: "p", text: "A stamp deposits one shade of ink: an area is inked or it is not. A gradient, a shadow or a light grey therefore means nothing, and a colour logo has to be reduced to a single colour before manufacturing. The ink colour is usually chosen separately, through the ink pad or at ordering (confirm with your maker): the file itself is black." },
      { type: "p", text: "The ‘Black & white / line art’ preset is built for this. It traces in binary mode: the image is first converted to greyscale, then each pixel becomes black or white before tracing. On our test stamp, the resulting SVG holds a single colour (#000000), 25 paths and weighs about 23 KB. If your logo is in colour or very detailed, the [guide to vectorizing an image](/blog/how-to-vectorize-an-image-complete-guide) covers the general approach; here we deal with the single-ink case." },
      { type: "h2", text: "Why does pale ink produce an empty SVG?" },
      { type: "p", text: "The black/white threshold is fixed at 128 out of 255 and has no slider. A darker pixel becomes black, a lighter pixel disappears. Only the lightness of the colour counts, not its hue: a strong red (200, 30, 30, a grey of about 81) passes without trouble, so does a light blue (80, 120, 255, grey of about 123), but a bright orange (255, 140, 0, grey of about 158) gave an empty SVG with no paths at all." },
      { type: "p", text: "The switch is abrupt. We redrew the same stamp with ever paler ink on a paper-grey background (level 235):" },
      { type: "ul", items: ["Ink at level 60, 120 or 128: 25 paths, the stamp is complete.", "Ink at level 140 or 170: 0 paths, a 174-byte file that contains nothing."] },
      { type: "p", text: "This is not theoretical: a photo of a stamp in pale blue ink, or an overly light scan, easily lands on the wrong side. The ‘Contrast’ slider (−50 to +50, under the image adjustments) can rescue it: with ink at level 140, +50 brings back 24 paths and the stamp returns, as in the image above. The rescue has limits, though. On a test text page, +50 recovered ink at level 150 (16 paths), only 5 paths at level 160, and nothing at 170. And in our stamp test, the small hyphen in ‘LYON - 2026’ had vanished at +50. If the ink really is pale, retaking the photo or the scan with more contrast beats relying on the slider." },
      { type: "p", text: "Conversely, the threshold protects against noise. A heavily compressed JPEG source (quality 30) on a paper-grey background with dark ink gave 25 paths, the same as the clean source, whether ‘Denoise’ was at 0, 4 or 10. Light grain is absorbed before tracing even starts." },
      { type: "h2", text: "What stroke thickness is needed, and can VectorPop thicken?" },
      { type: "p", text: "The trace reproduces the source's thickness, it does not increase it. On a page of lines 1 to 8 pixels thick (600-pixel image), every line came out with exactly its original width, with ‘Denoise’ at 0, 2, 4 or 8: that slider removes small specks, not thin strokes. There is no ‘thicken’ setting in VectorPop." },
      { type: "p", text: "What matters to the stamp maker is the real thickness on the stamp, not in pixels. You can compute it: stamp width in millimetres, divided by image width in pixels, multiplied by stroke thickness in pixels. Example: a 2-pixel stroke in a 600-pixel image, for a 40 mm wide stamp, is about 0.13 mm. That figure illustrates the calculation, it is not a threshold: the acceptable minimum depends on the maker and the process, so ask before drawing." },
      { type: "p", text: "If a stroke is too thin, there are two fixes: thicken it in the original drawing before vectorizing, or expand the trace afterwards in a drawing program (Inkscape's ‘Outset’ command is covered in [how to clean up a vector before vinyl cutting](/vectofix/blog/how-to-clean-up-a-vector-before-vinyl-cutting)). Either way, watch the small counters in letters like e or a: thickening closes them. For the effect of the ‘Denoise’ slider, [why small details disappear](/vectofix/blog/why-small-details-disappear-when-you-convert-png-to-svg) gives the measurements." },
      { type: "h2", text: "How small can text be before the trace breaks down?" },
      { type: "p", text: "We traced the caption ‘LYON 2026 Atelier’ at eight font sizes on a 600-pixel image, then compared the redrawn SVG with the source. The score runs from 0 (nothing in common) to 1 (identical):" },
      { type: "ul", items: ["8-pixel type: 0.20. 10 pixels: 0.42. 12 pixels: 0.69.", "14-pixel type: 0.82. 18 pixels: 0.85. 24 pixels: 0.88.", "32-pixel type: 0.91. 40 pixels: 0.93, the maximum of our test."] },
      { type: "p", text: "Below 12 pixels of type size, 2% of the image width, letters clog or get lost. From 14 pixels, the text is acceptable. The remedy is source resolution, not enlargement: redrawing the same page at twice the size (1,200 pixels, text twice as large in pixels), the lines equivalent to 8-14 pixels went from 0.20-0.82 to 0.83-0.90. VectorPop works on an image of 2,048 pixels at most (larger images are reduced before tracing): no point going beyond that." },
      { type: "p", text: "Note that enlarging a small blurry PNG creates no information. You need a sharper source: an export of the original file, or a new photo. For extreme cases, see [how to vectorize a low-resolution logo without losing details](/vectofix/blog/how-to-vectorize-a-low-resolution-logo-without-losing-details) and [blurry logo when enlarged](/blog/blurry-logo-when-enlarged)." },
      { type: "h2", text: "How do you check the trace before sending the file?" },
      { type: "ul", items: ["Overlay with ‘Compare’: VectorPop's before/after slider shows clogged letters, lost strokes and closed counters. Look mostly at the small text.", "Look for defects on circles. In our tests, the outer radius of a traced ring sometimes drifts from the original circle: from 0.2% to 1.4% of the image width on smooth sources of 600 to 2,400 pixels, and up to 5.8% in one case (a non-smoothed 600-pixel ring that bulged on one side). We found no rule: the ‘Corners’, ‘Denoise’ and ‘Sharpness’ sliders barely changed it, and a larger source did not always help (1.4% at 1,200 pixels). A ring is therefore the first place to look for a flaw.", "Print the SVG at the stamp's real size and read it: everything must stay legible, small text above all."] },
      { type: "p", text: "That leaves sending it. VectorPop exports SVG (5 free exports in total on a recent install, then €39 once for the Pro version) and, with Pro, a vector PDF; it produces neither EPS nor AI. On SVG export it asks for the file size (long side): give the one the maker expects. Also ask them which format they accept, the minimum text size and the minimum stroke thickness: their figures count, not ours." },
      { type: "h2", text: "Conclusion" },
      { type: "p", text: "A good stamp file boils down to three checks: ink dark enough to clear the 128 threshold, strokes and text big enough at real size, and a trace verified on screen, rings included. If the same logo must also serve for embroidery or vinyl cutting, the constraints are close but not identical: see [logo for embroidery](/blog/logo-for-embroidery) and [logo for vinyl cutting](/blog/logo-for-vinyl-cutting-cricut). [VectorPop](/) does this tracing on your computer, without sending the logo online, as explained in [vectorize without uploading to the internet](/blog/vectorize-without-uploading-to-the-internet)." },
      { type: "p", text: "Going further: the whole conversion in five ordered steps, with measured results on four types of image, is in [PNG to SVG: the complete method](/blog/png-to-svg-complete-method)." },
      {"type": "p", "text": "Going further: a laser can also engrave a stamp. What the SVG contains (closed contours, background, letter islands) is measured in [SVG for laser cutting and engraving](/blog/logo-for-laser-engraving)."},
    ],
    faq: [
      { q: "Which preset should I choose for a stamp?", a: "‘Black & white / line art’, which converts the image to two colours before tracing. If the logo contains colours or greys, the result depends on their lightness: a grey lighter than 128 out of 255 disappears." },
      { q: "Can I adjust the black/white threshold?", a: "No, it is fixed at 128 out of 255. To influence it, use the ‘Contrast’ slider (−50 to +50) or go back to the source image with darker ink." },
      { q: "Do gradients work on a stamp?", a: "No: an area is inked or it is not. The threshold reduces each pixel to black or white; check the result with ‘Compare’." },
      { q: "What is the minimum text size for a stamp?", a: "It depends on the maker, who must be asked. In our test on a 600-pixel image, text under 12 pixels of type size (2% of the width) breaks down; a larger source helps." },
      { q: "Which format should I send to the maker?", a: "The one they accept. VectorPop exports SVG (free up to 5 exports in total) and a vector PDF with the Pro version; it produces neither EPS nor AI." },
    ],
  },
  {
    slug: "png-to-svg-complete-method",
    title: "PNG to SVG: The Complete Method, From Image to Clean File",
    metaTitle: "PNG to SVG: The Complete Method for a Clean File — VectorPop",
    description: "How to turn a PNG into a usable SVG: which images convert well, the five steps (source, preset, settings, background, check), and what we measured on four types of image.",
    image: {
      src: "/images/blog/vectorpop-png-to-svg-en.jpg",
      alt: "Table of measured results: four PNG images (logo, line drawing, icon, photo) vectorized with VectorPop, with file size before and after and number of paths",
    },
    date: "2026-12-04",
    author: "VectorPop Team",
    lang: "en",
    content: [
      { type: "p", text: "To turn a PNG into a clean SVG, follow five steps: start from the best source you have, pick the preset that matches the kind of image, adjust the colours and the noise filter, deal with the background, then check the result against the original before exporting. The SVG you get is a redrawn approximation of the PNG: excellent for logos, icons and flat drawings, disappointing for photos." },
      { type: "p", text: "This article is the method, in order. If you want the principles first, read [the complete guide to vectorizing an image](/blog/how-to-vectorize-an-image-complete-guide); if you only have a logo, [vectorize a PNG logo step by step](/blog/vectorize-a-png-logo-step-by-step) goes deeper on that case. Here we start with a question the guides skip: which PNGs are worth converting at all? To answer it, we ran four kinds of image through VectorPop and measured the result." },
      { type: "h2", text: "Which PNG images convert well to SVG?" },
      { type: "p", text: "On 4 December 2026 we vectorized four sources with each of the three presets of VectorPop, on a regular PC: a flat three-colour logo (600 px, 19.7 KB), a black line drawing with a ring, a zigzag and some text (600 px, 8.9 KB), a two-colour app icon (256 px, 1.4 KB) and a photographic wallpaper supplied with Windows, reduced to 1,000 px (463 KB). For each result we measured the SVG weight, the number of shapes (paths) and the average gap with the source, from 0 (identical) to 255, once the SVG is redrawn at the source size." },
      { type: "ul", items: [
        "Flat logo, ‘Flat logo (color)’ preset: 18.7 KB, 4 paths, 3 colours, gap of 0.4. It is the case where the conversion is almost invisible.",
        "Line drawing, ‘Black & white / line art’ preset: 13.7 KB, 5 paths, a single colour, gap of 2.4. The ‘Flat logo’ preset found 3 colours instead of one, because the grey edge pixels of the PNG count as colours.",
        "Small icon: the SVG is 5.4 KB, nearly four times heavier than the 1.4 KB PNG, with 3 paths. A vector file is not always lighter than the image it comes from.",
        "Photo: 564 KB and 494 paths with ‘Flat logo’ (274 colours), 782 KB and 935 paths with ‘Detailed color logo’ (580 colours), and a gap of 7.7 and 6.9, the highest of all. The SVG is heavier than the 463 KB PNG and looks like a poster.",
      ] },
      { type: "p", text: "The rule is simple: an image made of areas of flat colour and clean edges converts well; an image made of gradients, textures and photographic noise does not, whatever the tool. For a photo you want to keep, keep the PNG or JPG. If it is a JPG you have, see [convert JPG to SVG](/blog/convert-jpg-to-svg)." },
      { type: "h2", text: "How should you prepare the source before converting?" },
      { type: "p", text: "Everything downstream depends on the source, so spend a minute on it. Take the largest and least compressed version you can find: a clean PNG gives clean edges, whereas a JPG enlarged from a thumbnail gives blotchy shapes, and no setting repairs that. If the logo only exists as a tiny file, [why a logo gets blurry when enlarged](/blog/blurry-logo-when-enlarged) explains what you can and cannot expect." },
      { type: "p", text: "Then crop the image to what you need, with the ‘Crop selection’ button: a frame, a shadow or a stray corner of the screenshot would otherwise be traced too. VectorPop also lets you drop the image straight on the window or paste it from the clipboard." },
      { type: "h2", text: "Step 1: which preset should you choose?" },
      { type: "p", text: "VectorPop offers three presets, and the choice is the most important decision of the method. ‘Flat logo (color)’ suits logos, icons and badges made of flat colours. ‘Detailed color logo’ keeps more nuances for an illustration, at the cost of more shapes. ‘Black & white / line art’ turns the image into two tones before tracing: it is made for drawings, signatures and stamps." },
      { type: "p", text: "Do not use the last one on a colour logo unless you want a silhouette: in our test, the logo traced in black and white became a single shape with a gap of 121 out of 255, because each pixel is forced to black or white. The same preset on the line drawing gave the best result of the table. On the live preview you see the effect of a preset immediately, so trying the three costs a few seconds." },
      { type: "h2", text: "Step 2: which settings are worth adjusting?" },
      { type: "p", text: "Start from the preset and touch as few sliders as possible. The four that matter:" },
      { type: "ul", items: [
        "Colors: fewer colours give a lighter and cleaner file, too few flatten real nuances. Check that the brand colours stay right.",
        "Denoise: it removes the small specks that appear with compressed images. Raise it if the SVG contains dust, lower it if it eats small details.",
        "Merge thresh.: it groups close shades. A JPG with 99 shapes can fall back to its three true colours when this threshold goes up.",
        "Contrast and Sharpness: they prepare the image before tracing and help with pale or soft sources.",
      ] },
      { type: "p", text: "Change one setting at a time and look at the preview. The goal is not the fewest shapes, it is the fewest shapes that still look like the original." },
      { type: "h2", text: "Step 3: what about the background?" },
      { type: "p", text: "A PNG often carries a white or coloured background you do not want in the SVG. The ‘Remove background’ option detects a flat background from the four corners and makes it transparent, and ‘Bg tol.’ sets how close to that colour a pixel must be to disappear. It works on a flat background only; a photo or a gradient needs a manual cut-out beforehand. Be careful: the removal is global, so a white area inside the logo can disappear too. The case is detailed in [remove the white background from a logo](/blog/remove-the-white-background-from-a-logo)." },
      { type: "h2", text: "Step 4: how do you check the result?" },
      { type: "p", text: "Open ‘Compare’: a before/after slider overlays the original and the SVG. Look at the letters, the corners, the thin strokes and the stray specks, and zoom in on the details. A local flaw (a missing hole, a blob) is quicker to fix by removing a shape with ‘Remove a shape’ than by changing a global setting. For more serious repairs on an existing SVG, VectoFix is the dedicated tool, see [how to fix an SVG after automatic vectorization](/vectofix/blog/how-to-fix-an-svg-after-automatic-vectorization)." },
      { type: "h2", text: "Step 5: how do you export, and is it free?" },
      { type: "p", text: "‘Export…’ offers SVG, PNG and PDF. On a recent install, the free version includes 5 SVG exports in total; vector PDF and high-definition PNG belong to the Pro version, which costs €39 once. VectorPop produces neither EPS nor AI. When exporting an SVG it asks for the size, the long side in pixels: choose the one your recipient expects. Then open the file in the software where you will use it, to check that it behaves: that final check catches more problems than any setting." },
      { type: "h2", text: "Online converter, Inkscape or a local app: does the method change?" },
      { type: "p", text: "The five steps are the same with any tool that traces: only the names of the settings change. What differs is where the image goes and how much control you get. VectorPop processes the file on your computer, nothing is uploaded (see [vectorize without uploading to the internet](/blog/vectorize-without-uploading-to-the-internet)); online tools send it to a server, which matters for client logos. For a comparison, read [vectorize online or on your computer](/blog/vectorize-online-or-on-your-computer)." },
      { type: "h2", text: "Conclusion: five steps and one honest limit" },
      { type: "p", text: "Source, preset, settings, background, check: ten minutes for a logo, and a result you can trust. The limit to remember is the one our measures show: the SVG is a redrawn approximation, great on flat areas, heavy and poster-like on photos. Once you have your file, [SVG or PNG: which to use](/blog/svg-vs-png-when-to-use-which) helps you pick the right format for each use. [VectorPop](/) is free to try, and everything runs on your computer." },
      {"type": "p", "text": "Going further: if the SVG is headed for a laser machine, see [preparing a logo for laser engraving and cutting](/blog/logo-for-laser-engraving)."},
      {"type": "p", "text": "Going further: an AI model now redraws images as SVG instead of tracing them. We tested it against tracing on two images in [AI image-to-SVG vs classic vectorization](/blog/ai-image-to-svg-vs-classic-vectorization)."},
      {"type": "p", "text": "Related reading: a white box around the SVG once it is on your site? See [why an SVG shows a background](/blog/transparent-background-svg)."},
    ],
    faq: [
      { q: "How do I convert a PNG to SVG?", a: "By tracing it: choose the preset that matches the image, adjust colours and noise filter, remove the background if needed, compare with the original and export. A converter does not recover missing detail, it redraws the shapes it finds." },
      { q: "Is an SVG lighter than a PNG?", a: "Not always. In our test, a 600-pixel logo went from 19.7 KB to 18.7 KB, a 256-pixel icon from 1.4 KB to 5.4 KB, and a 1,000-pixel photo from 463 KB to 564 KB or more." },
      { q: "Which preset should I choose?", a: "‘Flat logo (color)’ for logos and icons, ‘Detailed color logo’ for illustrations, ‘Black & white / line art’ for drawings, signatures and stamps. On a colour logo, the last one gives a silhouette." },
      { q: "Can a photo become a good SVG?", a: "Not really. A photo traced to SVG gives hundreds of shapes, a heavier file and a poster look. Keep the photo as PNG or JPG and use SVG for flat artwork." },
      { q: "How many exports are free in VectorPop?", a: "5 SVG exports in total on a recent install. The Pro version, €39 once, adds vector PDF and high-definition PNG. Images are processed on your computer, not uploaded." },
    ],
  },
  {
    slug: "logo-for-laser-engraving",
    title: "SVG for Laser Cutting and Engraving: Preparing a Logo",
    metaTitle: "SVG for Laser Cutting and Engraving: Preparing a Logo — VectorPop",
    description: "Laser engraving or cutting: what a vectorized logo's SVG really contains (stacked layers, white background, nodes, letter islands) and how to prepare it.",
    date: "2026-12-07",
    author: "VectorPop Team",
    lang: "en",
    content: [
      {"type": "p", "text": "A laser runs the paths in the file exactly as they are: for engraving as for cutting, it needs an SVG made of closed shapes, with no stray background and no duplicates. The trap comes from how a colour-vectorized logo is built: shapes are stacked on top of one another, and the white background is itself a shape. For laser work, the simplest route is often the ‘Black & white / line art’ preset, which outputs outlines with no overlap."},
      {"type": "p", "text": "Rather than repeating generic advice, we vectorized a demo logo with VectorPop (a purple rounded square with a white lightning bolt outlined in cyan, 600 pixels) and a word in bold letters, then opened the resulting SVGs to count what they contain. We have no laser machine: what follows describes the file, not the result on a material. For the cutting-software side, our VectoFix articles detail the checks: [preparing an SVG for laser cutting (LightBurn)](/vectofix/blog/how-to-check-and-prepare-svg-for-laser-cutting-lightburn) and [the pre-send checklist](/vectofix/blog/how-to-fix-an-svg-before-sending-it-to-a-laser-cutter)."},
      {"type": "h2", "text": "What does the SVG exported by VectorPop contain?"},
      {"type": "p", "text": "In all our tests, the file contains only filled shapes: no stroke (outline) is written, and every subpath is closed. The flat-colour logo gives 4 paths and 5 closed contours, for 259 nodes and 18.7 KB. Dimensions are declared in pixels with no unit (for example width=\"600\" height=\"300\"): the file does not say ‘100 mm’."},
      {"type": "p", "text": "This matters because cutting software has two ways of working a shape. According to LightBurn's documentation on [layer modes](https://docs.lightburnsoftware.com/2.1/Explainers/LayerModes/), Line mode follows the outline of shapes and Fill mode scans the inside of closed shapes. A filled shape, like those VectorPop writes, can therefore serve both: the outline to cut, the inside to engrave. You choose, in your software, what is cut and what is engraved."},
      {"type": "h2", "text": "Engraving or cutting: which preset?"},
      {"type": "p", "text": "On our demo logo, the two presets give very different files:"},
      {"type": "ul", "items": ["‘Flat logo (color)’: 4 paths (purple, two whites, cyan), 5 contours, 259 nodes, 18.7 KB.", "‘Black & white / line art’: a single path, 2 contours (the square's silhouette and the hollowed bolt), 137 nodes, 10.9 KB."]},
      {"type": "p", "text": "The second preset first converts the image to two tones with a fixed threshold at 128 out of 255 (see [logo for a stamp](/blog/logo-for-a-stamp) for its limits: a pale tone vanishes). Here, cyan and white fall on the light side, so the whole bolt becomes a hole. That is what you want for a silhouette cut or engraved in one pass; it is not what you want if the three colours must be handled separately, for instance three engraving depths or three materials. In that case keep ‘Flat logo (color)’ and read the next section."},
      {"type": "h2", "text": "Why is the white background a shape to delete?"},
      {"type": "p", "text": "VectorPop's engine writes colours as stacked layers. On our logo, the purple layer is a solid 600 × 600 pixel square, including under the background and under the bolt; the two white layers (the background around the square, the inside of the bolt) and the cyan one sit on top. On screen, the result is perfect. For a laser, there are two consequences we measured:"},
      {"type": "ul", "items": ["Areas overlap: rendering each path alone, the sum of areas is 436,312 pixels against 360,000 for the whole, so 21% of the surface is counted twice. Engraved layer by layer, those zones get two passes.", "The background is a real object: if you cut the outlines, you also cut the background square and the white shapes you did not want."]},
      {"type": "p", "text": "LightBurn's documentation says precisely that overlapping shapes are engraved twice when they sit on different Fill layers, and that duplicates can make a line cut several times. Before starting: delete the white background, delete or separate shapes that should not be worked, and keep one copy of each contour. In VectorPop, ‘Remove a shape’ removes a colour from the result; the plain-background removal option is covered in [remove the white background from a logo](/blog/remove-the-white-background-from-a-logo)."},
      {"type": "p", "text": "The black-and-white preset avoids the problem at the source: 1 path, no overlap (sum of areas = union, ratio 1.00)."},
      {"type": "h2", "text": "How many nodes, and does a damaged source change anything?"},
      {"type": "p", "text": "The fewer the nodes, the easier the path is for the machine to follow; our article on [too many nodes](/vectofix/blog/why-too-many-svg-nodes-are-a-problem-for-cutting-machines) explains why. We saved the same logo as a quality-15 JPEG and vectorized it: 374 nodes instead of 259, 44% more, still with 4 paths and 5 contours. Raising ‘Denoise’ to 10 and ‘Merge thresh.’ to 40 did not lower that total on this example (383 nodes)."},
      {"type": "p", "text": "The best remedy is therefore the source: a sharp PNG, or a clean export of the original file, beats a heavily compressed JPEG. For a blurry logo, see [vectorize a low-resolution logo](/vectofix/blog/how-to-vectorize-a-low-resolution-logo-without-losing-details)."},
      {"type": "h2", "text": "Do letters need bridges?"},
      {"type": "p", "text": "For a through cut, a closed shape inside another one falls out. We vectorized the word BOAT in bold (Arial Bold, 200 pixels) with the black-and-white preset: 4 paths (one per letter), 8 contours of which 4 lie inside another, namely the two holes of the B, the one in the O and the one in the A, for 128 nodes. If you cut this word out of a panel, those four islands drop out. For a stencil you therefore need bridges, which VectorPop does not add: do that in a drawing program. For engraving, there is no problem."},
      {"type": "p", "text": "Text is already converted to paths in the exported SVG: a font missing from the cutting computer is not an issue."},
      {"type": "h2", "text": "At what size does the file come out, and what should you check before starting?"},
      {"type": "p", "text": "The export asks for an ‘SVG size’ in pixels for the long side. On our 600 × 300 file, choosing 1,200 gives width=\"1200\" height=\"600\" with a viewBox that keeps the paths intact: only the declared dimensions change, and no unit (mm, inches) is written. The real size therefore depends on how your software reads pixels: import the file, measure it, and resize it to the size you want in the software. Do not rely on the pixel count."},
      {"type": "ul", "items": ["White background and unneeded shapes deleted, one copy of each contour.", "Silhouette or layers chosen (black and white, or separate colours).", "Size measured in the cutting software, not deduced from the file.", "Letter islands spotted (stencil: bridges to add).", "Test on a scrap of the same material before the final piece."]},
      {"type": "p", "text": "On the export side, VectorPop writes SVG (5 free exports in total on a recent install, then €39 once for the Pro version) and, with Pro, a vector PDF at the SVG's intrinsic size. It exports neither DXF nor EPS: if your machine or software only accepts DXF, you will have to convert the SVG elsewhere."},
      {"type": "h2", "text": "Conclusion"},
      {"type": "p", "text": "For a laser, a good file boils down to this: closed shapes, no background or duplicates, a size checked in the software and a test on scrap. The black-and-white preset gives the cleanest silhouette; colours in layers require removing the background and separating shapes. If the same logo must serve elsewhere, see [vinyl cutting with a Cricut](/blog/logo-for-vinyl-cutting-cricut), which raises the same layer questions."},
      {"type": "p", "text": "Going further: the whole conversion in five steps, with measurements on four types of image, is in [PNG to SVG: the complete method](/blog/png-to-svg-complete-method)."},
    ],
    faq: [
      {"q": "Which VectorPop preset should I choose for a laser?", "a": "‘Black & white / line art’ for a silhouette to engrave or cut in one pass: in our test, 1 path and 2 contours with no overlap. ‘Flat logo (color)’ if colours must be handled separately, after removing the white background."},
      {"q": "Does VectorPop's SVG contain strokes or only filled shapes?", "a": "Only filled, closed shapes, no strokes. Your cutting software decides whether to follow the outline (cut) or scan the inside (engrave)."},
      {"q": "Why is a shape engraved or cut twice?", "a": "Because colours are written as stacked layers: on our logo, 21% of the surface is covered twice. Delete the background and extra shapes, or use the black-and-white preset."},
      {"q": "Does VectorPop add bridges to stencil letters?", "a": "No. Counters (the holes of B, O, A) are closed contours that drop out when cut: bridges are drawn in a drawing program."},
      {"q": "Does VectorPop export DXF?", "a": "No: SVG, and a vector PDF with the Pro version. Neither DXF nor EPS."},
    ],
  },
  {
    slug: "ai-image-to-svg-vs-classic-vectorization",
    title: "AI Image-to-SVG (Baidu Unlimited-SVG) vs Classic Vectorization: What We Measured",
    metaTitle: "AI Image to SVG vs Classic Tracing: Real Test — VectorPop",
    description: "Baidu released Unlimited-SVG, an open-source AI that redraws an image as editable SVG. We ran it against a classic tracer on the same images: file size, editability, and what it loses.",
    image: {
      "src": "/images/blog/vectorpop-ia-vs-vectorisation-classique.jpg",
      "alt": "Comparison on two images: original, SVG redrawn by the Unlimited-SVG AI, and SVG traced by VectorPop. The AI file is about 600 bytes; the lettering becomes empty boxes."
    },
    date: "2026-12-15",
    author: "VectorPop Team",
    lang: "en",
    content: [
      {
        "type": "p",
        "text": "In early December 2026, Baidu released Unlimited-SVG, an open-source model that takes an image and writes the SVG code that redraws it. We ran it against a classic tracer (the engine behind VectorPop) on the same images. Short version: the AI produces remarkably light, well-organised files, 20 to 30 times smaller than a traced SVG on our four images, but it redraws instead of copying: it can silently lose your lettering and reinvent the composition of a photo. A classic tracer is heavier but follows what is actually on the page."
      },
      {
        "type": "p",
        "text": "This is a small test, four images, not a benchmark. We say below exactly what we measured and what we did not."
      },
      {
        "type": "h2",
        "text": "What is Unlimited-SVG, and how is it different from tracing?"
      },
      {
        "type": "p",
        "text": "Unlimited-SVG comes from Baidu's ERNIE team and is published under the MIT licence, with the code on GitHub and the weights on Hugging Face. Baidu describes a multimodal model with about 0.5 billion active parameters that analyses an image (objects, outlines, colours, how elements relate) and then writes the SVG that rebuilds the scene, with separate layers and grouped shapes."
      },
      {
        "type": "p",
        "text": "A classic tracer works the other way round. It follows the boundaries between colour areas in the pixels and redraws them as curves. It does not know that a shape is a lightning bolt; it only sees a coloured region. That is why tracing is faithful but anonymous, while the AI approach is semantic but generative. We explain the tracing side in our [complete guide to vectorizing an image](/blog/how-to-vectorize-an-image-complete-guide)."
      },
      {
        "type": "h2",
        "text": "What did we test, and how?"
      },
      {
        "type": "p",
        "text": "We used four images from our own articles: a flat logo (a white lightning bolt with a cyan outline on a violet rounded tile) and a line drawing (a circle, a roof-shaped angle and the word ATELIER), plus two photos: a lake landscape and a blue 3D ribbon shape. The two simple images ran on the public Hugging Face demo; the two photos ran on a third-party website hosting the same Baidu model, because the free demo quota ran out and our test computer has no NVIDIA graphics card. The tracer was VectorPop's engine with its default settings."
      },
      {
        "type": "ul",
        "items": [
          "Measured: the size of each SVG, the number of shapes, and a visual comparison with the original.",
          "Not measured: other tracers or AI models, and any quality score (the comparison is visual). Speed is only an impression on shared online services: a logo took seconds, a photo several minutes."
        ]
      },
      {
        "type": "h2",
        "text": "How did the flat logo come out?"
      },
      {
        "type": "p",
        "text": "Very well on both sides. The AI file weighs 598 bytes and contains four shapes, each in a named group: background, rounded tile, lightning-border, lightning-core. The VectorPop file weighs 18.7 KB and also holds four paths. Both look like the original at normal size."
      },
      {
        "type": "p",
        "text": "The difference is in what you can do afterwards. Because the AI file is a few lines of readable code with meaningful names, editing it by hand, recolouring a layer or animating the bolt is easy. The traced file is correct but made of long, anonymous curves with many points; it is meant to be opened in a vector editor, not read. If you edit logos by hand or want a tiny SVG for the web, the AI result is genuinely attractive."
      },
      {
        "type": "h2",
        "text": "What happened to the lettering?"
      },
      {
        "type": "p",
        "text": "This is the finding that matters. On the line drawing, the AI redrew the circle and the angle correctly, but the word ATELIER became seven empty boxes in a row. The file is 821 bytes, tiny, clean, and wrong: the one element a customer would read is gone. The traced version, 20.5 KB, kept the word. It showed one flaw of its own, a slightly thickened stroke at the top of the circle, which the software's settings can usually correct."
      },
      {
        "type": "p",
        "text": "The cause is built into how the AI works. It writes plausible code for what it understands of the image, so it can simplify a shape, drop a small element or invent a placeholder. A tracer cannot do that: it has no idea what a letter is, so it simply reproduces the pixels' outline, curve by curve. For a logo that includes a name, a slogan or a stamp, that difference decides everything. Other testers have reported different behaviour on text, so treat our result as one data point rather than a rule."
      },
      {
        "type": "h2",
        "text": "How did it do on photos?"
      },
      {
        "type": "p",
        "text": "This is where the AI surprised us. On the lake landscape, it produced a 34 KB file with 88 shapes, 15 gradients and 13 groups, against 968 KB and 934 paths for VectorPop. On the blue 3D ribbon, 24 KB and 79 shapes against 564 KB and 494 paths. That is 20 to 30 times lighter, and the AI version looks like a clean, flat illustration."
      },
      {
        "type": "p",
        "text": "But it is not the same picture. On the landscape, the trees became a regular row of conifers, and the reflections and the sand bar were simplified. On the ribbon, the AI invented a different composition: the folds do not match the original. The tracer, heavy and slightly posterised (visible bands in the sky and the background), follows the real outlines. If you want a light, stylised illustration inspired by a photo, the AI is impressive. If you need the photo itself as vectors, it is not what you get."
      },
      {
        "type": "p",
        "text": "Can the tracer do better with other settings? We tried. A lighter setting (5 color levels, stronger speckle filter) halves the weight, to 731 KB for the landscape and 304 KB for the ribbon, but the sky and the forest turn into large blocks. The ‘Photo’ preset (gradients and color refinement) did worse on these two images: heavier (2.8 MB and 1.3 MB) and the ribbon came out distorted. That is only two photos, so treat it as a trend. The gap with the AI stays between 10 and 30 times."
      },
      {
        "type": "h2",
        "text": "Can you run it on your own computer?"
      },
      {
        "type": "p",
        "text": "Not on an ordinary one. According to the project's instructions, the official scripts expect Linux, Python 3.12 and an NVIDIA graphics card that supports BF16. Our test machine, like many office laptops, has only integrated Intel graphics, so we could not run it locally at all and had to use the shared demo, whose free quota ran out quickly."
      },
      {
        "type": "p",
        "text": "That has two consequences. First, the AI route today means either owning a suitable GPU or using an online service, which is the opposite of keeping a confidential file on your machine (see [vectorizing without uploading to the internet](/blog/vectorize-without-uploading-to-the-internet)). Second, a desktop application that must work for everyone, offline, on any PC, cannot depend on it. That is one of the reasons VectorPop stays a local tracer; the choice between [online and on-computer tools](/blog/vectorize-online-or-on-your-computer) matters more than it seems."
      },
      {
        "type": "h2",
        "text": "So which one should you use?"
      },
      {
        "type": "ul",
        "items": [
          "A simple flat logo, no text, that you want light and editable by hand: the AI is worth trying, if you have the hardware or accept an online demo.",
          "A photo you want as a light, stylised illustration: the AI is worth trying, knowing it will not copy the scene. For a faithful rendition, use a tracer and accept a heavier file.",
          "Anything with lettering, a slogan or a stamp: use a tracer, and check the result against the original, letter by letter.",
          "A confidential file or a client logo: stay local (see [what a vector file is](/blog/what-is-a-vector-file) to check what you end up with).",
          "A file for a laser, a cutter or embroidery: you need closed, predictable shapes, which a tracer gives; see [preparing a logo for laser engraving](/blog/logo-for-laser-engraving)."
        ]
      },
      {
        "type": "p",
        "text": "Whichever you choose, compare the SVG with the original before sending it to a printer. An AI file can look right and be missing a detail; a traced file can look right and be too heavy. Opening both at 400 % zoom takes one minute and avoids a lot of trouble."
      },
      {
        "type": "h2",
        "text": "What does this change for vectorization?"
      },
      {
        "type": "p",
        "text": "It is a real step forward for one use: getting a compact, structured SVG from a simple graphic. It is not, today, a replacement for tracing on logos with text, on anything that must be reproduced exactly, or when you need the photo itself as vectors. We will keep an eye on it and re-test when the model, the hardware requirements or the tools around it evolve. If you want to see what a tracer does on your own image, VectorPop runs on your computer, the free version includes 5 SVG exports, and Pro is 39 € once."
      },
      {
        "type": "p",
        "text": "Going further: the whole tracing process in five steps, with measurements on four types of image, is in [PNG to SVG: the complete method](/blog/png-to-svg-complete-method)."
      }
    ],
    faq: [
      {
        "q": "Is Baidu's Unlimited-SVG free?",
        "a": "Yes. It is published under the MIT licence, with code on GitHub and weights on Hugging Face. Running it yourself requires suitable hardware; the public demo has a limited free quota."
      },
      {
        "q": "Does AI image-to-SVG keep the text?",
        "a": "Not reliably. In our test on a line drawing, the word ATELIER became seven empty boxes, while the traced version kept it. Always compare the result with the original."
      },
      {
        "q": "Is the AI's SVG of a photo faithful?",
        "a": "No. In our tests on a landscape and a 3D shape, the AI file was 20 to 30 times lighter but redrew the scene in its own style: different trees, a different composition. A tracer is heavier but follows the real outlines."
      },
      {
        "q": "Why is the AI's SVG so much smaller?",
        "a": "It writes a few shapes with clean coordinates instead of following every pixel boundary. On our flat logo that meant 598 bytes against 18.7 KB for the traced file."
      },
      {
        "q": "Can I run it on a laptop without an NVIDIA card?",
        "a": "According to the project's instructions, the official scripts need Linux and an NVIDIA GPU with BF16 support. We could not run it locally on integrated graphics."
      },
      {
        "q": "Does this replace classic vectorization?",
        "a": "Not yet. It is promising for simple graphics, but tracing remains more faithful on text, photos and files that must be reproduced exactly."
      }
    ],
  },
  {
    slug: "transparent-background-svg",
    title: "Transparent Background SVG: Why Yours Shows White or Black, and How to Fix It",
    metaTitle: "Transparent Background SVG: How to Get It and Check It — VectorPop",
    description: "An SVG is transparent by default. If it shows on white or black, the cause is in the file, the page or the conversion: 8 files tested, with the fix for each.",
    image: {"src": "/images/blog/vectorpop-transparent-background-svg-en.jpg", "alt": "The same SVG logo on an orange page with four backgrounds: none (orange shows through), white rectangle, CSS background (white in Chrome, transparent in the Qt engine), rectangle with no fill (black)"},
    date: "2026-12-30",
    author: "VectorPop Team",
    lang: "en",
    content: [
      {"type": "p", "text": "An SVG has no background: as long as no shape fills the area, you see whatever is behind it. If yours shows on white or black, there is nothing to ‘make transparent’. You need to find what is painting that background: a shape in the file, a line of CSS, the page displaying it, or a conversion to JPG."},
      {"type": "p", "text": "To tell them apart, we took VectorPop's demo logo and made eight SVG files from it, each with a different way of having (or not having) a background. We then displayed them in Chrome and in a second rendering engine, Qt's, which VectorPop uses. The results are not always the same."},
      {"type": "h2", "text": "How can you tell whether an SVG is really transparent?"},
      {"type": "p", "text": "Place it on a bold colour, never on white. Opening the file on its own in a browser proves nothing: in our test, Chrome shows a perfectly transparent SVG on a white page. That white comes from the browser, not from the file."},
      {"type": "p", "text": "The simplest test takes one line. Create a text file named test.html next to your logo, with this content, then open it in the browser:"},
      {"type": "ul", "items": ["<body style=\"background:orange\"><img src=\"logo.svg\" width=\"400\">"]},
      {"type": "p", "text": "If the orange touches the edges of the logo, the SVG is transparent. If you see a rectangle, the background is in the file: go to the next section. Look inside the drawing too: a white area that turned orange is a hole, and it may be a white you wanted to keep."},
      {"type": "h2", "text": "Where does the white background in the file come from?"},
      {"type": "p", "text": "An SVG is text: open it in Notepad and look at the beginning. Here are the four causes we reproduced, each with its fix:"},
      {"type": "ul", "items": ["A white rectangle: a ‘rect’ tag the size of the drawing, right after the ‘svg’ tag. Delete that tag. This is what VectorPop's ‘White background on export’ option adds; once the line was deleted, our file was identical, character for character, to the transparent version.", "A traced white shape: the logo was vectorized with its background. There is no rectangle, but one or more white ‘path’ tags. Deleting those shapes is not always enough (see below).", "A CSS background: ‘style=\"background:#ffffff\"’ in the ‘svg’ tag itself. Delete that attribute.", "An embedded picture: the file contains an ‘image’ tag followed by a very long run of characters. It is a PNG or JPG wrapped in an SVG: there is no path to fix, so go back to the image and vectorize it."]},
      {"type": "p", "text": "The third case is the most misleading. With a CSS background, our logo is white in Chrome and transparent in the Qt engine. The same file can therefore look right in one program and show a white box once online. That is why you should test where the logo will be used."},
      {"type": "h2", "text": "Why does my SVG have a black background?"},
      {"type": "p", "text": "Because a shape has no colour specified. In SVG, the default fill colour is black ([SVG 2 specification](https://www.w3.org/TR/SVG2/painting.html)). A background rectangle whose ‘fill’ attribute was removed, in the hope of hiding it, therefore becomes a black rectangle: that is what we got in both engines."},
      {"type": "p", "text": "To make a shape invisible, write ‘fill=\"none\"’ or delete the whole tag. ‘fill=\"transparent\"’ also worked in our two engines, but ‘none’ is the value SVG has had from the start: it is the safest choice if the file has to go through other software."},
      {"type": "p", "text": "Another common cause: converting to JPG. That format knows nothing about transparency, so something has to take its place. In our two tests, converting through the browser and through a common image library (Pillow, in Python) filled the empty area with black. Export as PNG to keep the transparency, or choose a white background yourself before converting to JPG."},
      {"type": "h2", "text": "Why does the background turn white again on a dark mode site?"},
      {"type": "p", "text": "This one is surprising, because the file is fine. We placed the same transparent SVG on a page declared as dark (‘color-scheme: dark’) in two ways: with the ‘img’ tag it stays transparent; with the ‘object’ tag it appears in a white box. On the same page with a light theme, both are transparent."},
      {"type": "p", "text": "The file is not to blame. An SVG loaded through ‘object’ is a document of its own, with its own theme, light by default. When an embedded document's theme differs from the page's, the [CSS specification on colour schemes](https://www.w3.org/TR/css-color-adjust-1/) asks the browser to paint an opaque background, to preserve contrast. It exempts SVGs displayed with ‘img’; Chrome 159 does apply the rule to ‘object’."},
      {"type": "p", "text": "Two fixes: use ‘img’ if the logo is not interactive, or add ‘style=\"color-scheme: light\"’ to the ‘object’ tag. The second one made the background transparent in our test. Think about legibility too: a black logo with no background vanishes on a black page. In that case, prepare a light version."},
      {"type": "h2", "text": "Can you simply delete the white shapes?"},
      {"type": "p", "text": "Not always. Vectorized without removing the background, our logo has 4 paths: one purple, two white and one cyan. We deleted the two white ones, and the corner of the image turned… purple. The colours are stacked like sheets of paper: under the white, the purple path covered the whole area."},
      {"type": "p", "text": "The right method is to remove the background before tracing. In VectorPop, tick ‘Remove background’: the same logo then gives 2 paths, and empty corners. The tolerance setting, and how to protect a white you want to keep inside the logo, are covered in [how to remove the white background from a logo](/blog/remove-the-white-background-from-a-logo)."},
      {"type": "p", "text": "If your PNG is already transparent, there is nothing to tick: the transparency is kept. One caveat, though, about soft shadows. VectorPop does not keep half-transparent pixels: below 50% opacity they disappear, above it they become solid. So a light shadow vanished cleanly in our test (2 paths), while a strong one became a black shape with a hard edge (6 paths). Remove the shadow before vectorizing, then add it back in CSS or in your layout software."},
      {"type": "h2", "text": "What should you check before sending the file?"},
      {"type": "ul", "items": ["The logo sits on a bold colour, then on black, with no box and no fringe.", "The whites you want are still white, not holes.", "The code contains no ‘rect’ the size of the drawing, no ‘background’ and no ‘image’ tag.", "The test was done in the final tool: browser, cutting software, layout.", "A transparent PNG version is ready for services that refuse SVG."]},
      {"type": "p", "text": "For a machine, a forgotten background costs more than on a screen: it is one more shape to cut or engrave, as we measured for [laser cutting and engraving](/blog/logo-for-laser-engraving). For a full check (nodes, open paths, tiny shapes), see [how to check an SVG before production](/vectofix/blog/how-to-check-an-svg-before-production)."},
      {"type": "h2", "text": "Conclusion"},
      {"type": "p", "text": "A transparent SVG is an SVG where nothing is painted behind the drawing. Test it on a colour, then look for the cause in this order: a rectangle, a white shape, a CSS background, an embedded picture. If the file is fine, look at the page displaying it. And if the background was traced along with the logo, do not scrape it off shape by shape: go back to the image and remove it before vectorizing. [VectorPop](/) does this on your computer, without sending the image over the Internet, and the setting is in the free version (5 SVG exports in total)."},
    ],
    faq: [
      {"q": "Does an SVG have a transparent background by default?", "a": "Yes. With no shape or CSS to fill it, the background is empty and shows whatever is behind. The white you see when opening the file on its own is the browser's page."},
      {"q": "How do I remove the white background from an existing SVG?", "a": "Open it in a text editor. Delete the ‘rect’ tag the size of the drawing, or the ‘background’ attribute in the ‘svg’ tag. If the white is a path created by vectorizing, go back to the original image instead and remove the background before vectorizing."},
      {"q": "Why does my transparent SVG turn black as a JPG?", "a": "Because JPG does not support transparency: in our tests, the empty area was filled with black. Export as PNG, or add a white background before converting."},
      {"q": "Should I write fill=\"none\" or fill=\"transparent\"?", "a": "Both gave a transparent background in Chrome and in Qt. ‘none’ is SVG's original value, so it is the safest. Do not simply delete ‘fill’: the shape would turn black."},
      {"q": "Does an SVG keep my PNG's transparent shadow?", "a": "Not with VectorPop: below 50% opacity the shadow disappears, above it the shadow becomes a solid shape. Remove it first, then add it in CSS or in your layout software."},
    ],
  },
];
